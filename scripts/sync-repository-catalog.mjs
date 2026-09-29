import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mockData } from '../src/mock/user_data/pyiy_agent_nav.js'

const rootDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outputPath = resolve(rootDirectory, 'public/data/repository-catalog.json')
const githubToken = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''

const sites = mockData.categories
  .flatMap((category) => category.sites || [])
  .filter((site) => site.githubRepo)

const sitesByRepository = new Map(sites.map((site) => [site.githubRepo.toLowerCase(), site]))

const readExistingCatalog = async () => {
  try {
    return JSON.parse(await readFile(outputPath, 'utf8'))
  } catch {
    return { generatedAt: '', repositories: {} }
  }
}

const githubHeaders = (accept = 'application/vnd.github+json') => ({
  Accept: accept,
  'User-Agent': 'agent-nav-catalog-sync',
  ...(githubToken ? { Authorization: 'Bearer ' + githubToken } : {}),
  'X-GitHub-Api-Version': '2022-11-28',
})

const fetchGitHub = async (path, accept) => {
  const response = await fetch('https://api.github.com/' + path, {
    headers: githubHeaders(accept),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || 'GitHub API request failed with ' + response.status)
  }

  return response
}

const sanitizeReadme = (value) => value
  .replace(/```[\s\S]*?```/g, ' ')
  .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/<[^>]+>/g, ' ')
  .replace(/https?:\/\/\S+/g, ' ')
  .replace(/[ \t]+/g, ' ')
  .replace(/\n{3,}/g, '\n\n')
  .trim()
  .slice(0, 20000)

const cleanFeatureText = (str) =>
  str.replace(/^【[^】]+】/, '')
    .replace(/^[\d+.\s*✓\-]+/, '')
    .replace(/[。；;]+$/, '')
    .trim()

const formatNaturalDescription = ({ name, shortDescription, features = [], existingDetailed }) => {
  if (existingDetailed && !existingDetailed.includes('该项目核心实现的功能与特性涵盖') && !existingDetailed.includes('根据最新 GitHub 描述')) {
    return existingDetailed
  }

  const rawShort = (shortDescription || '开源 AI Agent 项目').trim().replace(/[。！!.]+$/, '')
  let opening = ''
  if (name && rawShort.startsWith(name)) {
    opening = rawShort + '。'
  } else if (/^由|^基于|^面向|^专为|^针对|^覆盖|^用于|^支持/.test(rawShort)) {
    opening = name ? `${name} 是一款${rawShort}。` : `${rawShort}。`
  } else if (/系统$|工具$|框架$|助手$|平台$|Agent$|工作台$|工作区$|插件$|工作室$|智能机构$/.test(rawShort)) {
    opening = name ? `${name} 是一套${rawShort}。` : `${rawShort}。`
  } else {
    opening = name ? `${name} 专注于${rawShort}。` : `${rawShort}。`
  }

  if (!features.length) return opening

  const expKeywords = /桌面应用|web|终端|命令行|自托管|本地优先|私有化|跨平台|移动端|跨设备|协同|mcp|多 agent|插件|扩展/i
  const coreList = []
  const expList = []

  features.map(cleanFeatureText).filter(Boolean).forEach(f => {
    if (expKeywords.test(f)) {
      expList.push(f)
    } else {
      coreList.push(f)
    }
  })

  const narrativeParts = []
  if (coreList.length === 1) {
    narrativeParts.push(`在核心功能上，系统支持${coreList[0].replace(/^[支持|提供|具备|包含|能够|实现]/, '')}。`)
  } else if (coreList.length === 2) {
    narrativeParts.push(`在具体应用场景中，不仅支持${coreList[0].replace(/^[支持|提供|具备|包含|能够|实现]/, '')}，还可协同完成${coreList[1].replace(/^[支持|提供|具备|包含|能够|实现]/, '')}。`)
  } else if (coreList.length >= 3) {
    narrativeParts.push(`在核心能力方面，系统能够高效支持${coreList[0].replace(/^[支持|提供|具备|包含|能够|实现]/, '')}与${coreList[1].replace(/^[支持|提供|具备|包含|能够|实现]/, '')}，并针对${coreList[2].replace(/^[支持|提供|具备|包含|能够|实现]/, '')}进行了深度打磨。`)
  }

  if (expList.length === 1) {
    narrativeParts.push(`在交互与运行形态上，${expList[0]}。`)
  } else if (expList.length >= 2) {
    narrativeParts.push(`在运行环境与生态集成方面，${expList[0]}，同时${expList[1]}，便于融入多样化的工作流。`)
  }

  const closing = '无论是应对日常复杂的研发探索，还是嵌入团队现有的自动化生产链路，都能发挥出色的增效价值。'
  return [opening, ...narrativeParts, closing].filter(Boolean).join(' ')
}

const buildFallbackContent = (site, existingRecord, metadata) => {
  const shortDescription = site.description || existingRecord?.shortDescription || metadata.description || '开源 AI Agent 项目。'
  const cleanShort = shortDescription.trim().replace(/[。！!.]+$/, '') + '。'
  const features = existingRecord?.features?.length ? existingRecord.features : (site.features || [])
  const detailedDescription = formatNaturalDescription({
    name: site.name || metadata.name || '',
    shortDescription: cleanShort,
    features,
    existingDetailed: existingRecord?.detailedDescription,
  })

  return { shortDescription: cleanShort, detailedDescription, features }
}

const featureRules = [
  { pattern: /multi[- ]agent|agent team|agent fleet|parallel agent|agent orchestrat/i, feature: '支持多 Agent 并行协作与任务编排' },
  { pattern: /local[- ]first|local memory|offline/i, feature: '采用本地优先设计并保留用户数据控制权' },
  { pattern: /desktop (?:app|application|client)|electron|tauri|cross[- ]platform desktop/i, feature: '提供桌面应用体验' },
  { pattern: /mobile|android|ios|phone/i, feature: '支持移动端访问与跨设备协同' },
  { pattern: /webui|web ui|browser interface|web interface/i, feature: '提供可从浏览器访问的 Web 界面' },
  { pattern: /terminal|\btui\b|\bcli\b|command line/i, feature: '支持终端与命令行工作流' },
  { pattern: /model rout|provider|byok|openrouter|ollama|any llm/i, feature: '支持多模型接入与自定义模型路由' },
  { pattern: /\bmcp\b|model context protocol|plugin|extension|skills/i, feature: '可通过 MCP、插件或技能扩展能力' },
  { pattern: /git worktree|worktrees|git workflow|review diff|code review/i, feature: '集成 Git、worktree 与代码审查工作流' },
  { pattern: /workflow|visual flow|automation|pipeline/i, feature: '支持可复用工作流与任务自动化' },
  { pattern: /long[- ]term memory|knowledge base|\brag\b|research/i, feature: '具备知识库、长期记忆或研究能力' },
  { pattern: /computer[- ]use|browser[- ]use|computer use|browser use/i, feature: '支持浏览器或桌面操作自动化' },
  { pattern: /self[- ]host|self host|docker|on-prem/i, feature: '支持自托管部署与私有化运行' },
  { pattern: /data analys|analytics|data source|data workbench/i, feature: '面向数据连接与交互式分析场景' },
]

const platformDefinitions = [
  {
    id: 'windows',
    patterns: [
      /\bwindows(?:\s*(?:10|11))?\b/i,
      /\bwin(?:32|64|[-_](?:x64|arm64))\b/i,
      /\.(?:exe|msi)(?:\b|$)/i,
    ],
  },
  {
    id: 'macos',
    patterns: [
      /\bmacos\b|\bmac\s*os\b|\bmacintosh\b|\bfor mac\b/i,
      /\bhomebrew\b|\bdarwin[-_](?:x64|arm64)\b/i,
      /\.dmg(?:\b|$)/i,
    ],
  },
  {
    id: 'android',
    patterns: [
      /\bandroid\b|\bgoogle play\b/i,
      /\.(?:apk|aab)(?:\b|$)/i,
    ],
  },
  {
    id: 'ios',
    patterns: [
      /\bios\b|\biphone\b|\bipad(?:os)?\b|\bapp store\b/i,
      /\.ipa(?:\b|$)/i,
    ],
  },
  {
    id: 'web',
    patterns: [
      /\bweb[- ]?(?:app|application|interface|client)\b/i,
      /^webui$/i,
      /\bweb\s*ui access\b|\bwebui access\b/i,
      /\bbrowser[- ]based\b|\bprogressive web app\b|\bpwa\b/i,
      /\bopen (?:it )?in (?:your )?browser\b|\bhosted version\b/i,
      /\bsurfaces?\b.{0,60}\bweb\s*ui\b|\bweb\s*ui\b.{0,60}\bsurfaces?\b/i,
      /\bnext\.js.{0,40}workspace(?:\s+ui)?\b|\bnpm run dev:web\b/i,
    ],
  },
]

const verifiedPlatformEvidence = {
  'hkuds/agentspace': {
    web: ['README：提供 Next.js Web 工作区与自托管部署模式'],
  },
  'lsdefine/genericagent': {
    android: ['README：支持通过 ADB 控制 Android 移动设备'],
  },
  'tioners/openficm': {
    android: ['README：提供 Android 移动写作工作区'],
  },
  'multica-ai/multica': {
    web: ['README：提供 multica.ai 托管 Web 工作区与自托管部署'],
  },
  'hpbrn/creed': {
    web: ['README：自托管 Next.js 应用，通过浏览器访问编辑器'],
  },
  'caicaicai/agentpod': {
    web: ['README：内置 Vue 3 对话界面，通过浏览器访问服务'],
  },
  'different-ai/openwork': {
    // The README's web references describe local browser callbacks, not a user-facing Web product.
    web: [],
  },
  'jetbrains/thinkrail': {
    web: ['README：CLI 可在浏览器中打开与桌面版相同的 Pi Worktree IDE'],
  },
  'wibus-wee/cradle-app': {
    windows: ['README：提供 Windows 桌面版下载'],
    macos: ['README：提供 macOS 桌面版下载'],
    web: ['README：提供公开 Web 应用入口'],
  },
}

const verifiedPlatformEvidenceRakazo = { windows: ['README：提供 Electron Windows 桌面应用'], macos: ['README：提供 Electron macOS 桌面应用'], android: ['README：提供 Expo Android 移动应用'], ios: ['README：提供 Expo iOS 移动应用'], web: ['README：提供 Web 应用访问'] }
const verifiedUnsupportedPlatforms = {
  // Windows and Web are listed under Termio's roadmap, not current releases.
  'termio-sh/termio': ['windows', 'web'],
  // The web mention only points at a parity matrix comparing against the web client.
  'luochenw/deepseek-harness-macos': ['web'],
  // Mobile remote control is badged 即将推出 in the README, not shipped.
  'anywhere-labs/deepseek-harness-desktop': ['android', 'ios'],
  // Cradle documents a mobile controller package, but its public downloads currently cover desktop and Web only.
  'wibus-wee/cradle-app': ['android', 'ios'],
  // The Windows executable is built but not yet uploaded or release-verified; the current preview is macOS-only.
  'aitabby/dockyard-dsh': ['windows', 'android', 'ios', 'web'],
  // Minke's phone and tablet experience is its responsive Web client/PWA, not a native mobile release.
  'lencx/minke': ['android', 'ios'],
  // OpenWork's Web references describe local OAuth and MCP browser callbacks rather than a standalone Web client.
  'different-ai/openwork': ['web'],
  // Agency Agents mentions mobile roles in its prompt roster; the repository's shipped app is desktop-only.
  'msitarzewski/agency-agents': ['android', 'ios'],
}

const cleanEvidence = (value) => value
  .replace(/[#*_>|~\x60]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()
  .slice(0, 180)

const hasPlatformContext = (id, value, sourceLabel) => {
  if (sourceLabel === 'Release') return true

  const normalized = value.toLowerCase()
  if (sourceLabel === 'GitHub Topics') {
    const acceptedTopics = {
      windows: ['windows'],
      macos: ['macos', 'mac-os', 'osx'],
      android: ['android'],
      ios: ['ios'],
      web: ['webapp', 'web-app', 'webui', 'pwa'],
    }
    return acceptedTopics[id]?.includes(normalized) || false
  }

  if (['windows', 'macos'].includes(id)) {
    if (/remote desktop|remote machines?|target machines?|connected machines?/i.test(value)) return false
    if (/calendar|integration|connector|provider|environment variable/i.test(value)
      && !/desktop (?:app|application|client)|native (?:app|install)|platform|download|release/i.test(value)) return false
    return /^(?:windows|macos|mac os)(?:\s*\([^)]*\))?:?$/i.test(value)
      || /support|platform|desktop (?:app|application|client)|native (?:app|install)|cross[- ]platform|download|install|setup|release|requirement|available|runs? on|builds?|homebrew|winget|scoop|powershell|\.dmg|\.exe|\.msi|arm64|aarch64|x64|universal|manual npm/i.test(value)
  }

  if (['android', 'ios'].includes(id)) {
    return /mobile|phone|client|companion|app store|google play|testflight|\.apk|\.aab|\.ipa|support|platform|download|install|available|cross[- ]device|remote connect|手机|移动|远程连接|支持|下载|客户端/i.test(value)
      || (/\bios\b/i.test(value) && /\bandroid\b/i.test(value))
  }

  if (id === 'web') {
    if (/provided by|come from|respectively|thanks/i.test(value)) return false
    return sourceLabel === 'GitHub Topics'
      || /access|browser|remote|surface|interface|client|hosted|available|open|connect|访问|浏览器|远程/i.test(value)
  }

  return false
}

const getPlatformEvidence = (item) => {
  const sources = [
    { label: 'GitHub 描述', lines: [item.metadata.description || ''] },
    { label: 'GitHub Topics', lines: item.metadata.topics || [] },
    { label: 'README', lines: item.readme.split('\n') },
    {
      label: 'Release',
      lines: [
        item.latestRelease?.name || '',
        item.latestRelease?.tag_name || '',
        ...(item.latestRelease?.assets || []).map((asset) => asset.name || ''),
      ],
    },
  ]

  const evidence = Object.fromEntries(platformDefinitions.map(({ id, patterns }) => {
    const matches = []

    for (const source of sources) {
      for (const line of source.lines) {
        const cleanedLine = cleanEvidence(line)
        if (
          !cleanedLine
          || !patterns.some((pattern) => pattern.test(cleanedLine))
          || !hasPlatformContext(id, cleanedLine, source.label)
        ) continue
        matches.push(source.label + '：' + cleanedLine)
        if (matches.length === 2) break
      }
      if (matches.length === 2) break
    }

    return [id, matches]
  }))

  const desktopEvidence = [
    item.metadata.description || '',
    ...(item.metadata.topics || []),
    item.readme,
  ].join('\n')

  if (/cross[- ]platform|跨平台/i.test(desktopEvidence) && /desktop (?:app|application|client)|\belectron\b|\btauri\b/i.test(desktopEvidence)) {
    for (const id of ['windows', 'macos']) {
      if (!evidence[id].length) evidence[id].push('README：跨平台桌面应用')
    }
  }

  const repositoryKeys = [...new Set([item.repository, item.requestedRepository]
    .filter(Boolean)
    .map((repository) => repository.toLowerCase()))]
  const verifiedEvidence = Object.assign(
    {},
    ...repositoryKeys.map((repository) => repository === 'elie222/rakazo' ? verifiedPlatformEvidenceRakazo : (verifiedPlatformEvidence[repository] || {}))
  )
  for (const [id, matches] of Object.entries(verifiedEvidence)) {
    evidence[id] = [...new Set([...(evidence[id] || []), ...matches])].slice(0, 2)
  }

  const unsupportedPlatforms = new Set(repositoryKeys
    .flatMap((repository) => verifiedUnsupportedPlatforms[repository] || []))
  for (const id of unsupportedPlatforms) {
    evidence[id] = []
  }

  return evidence
}

const buildReadmeContent = (item) => {
  const site = item.site || sitesByRepository.get(item.repository.toLowerCase())
  const evidenceText = [
    item.metadata.description || '',
    ...(item.metadata.topics || []),
    item.readme,
  ].join('\n')

  const detectedFeatures = featureRules
    .filter((rule) => rule.pattern.test(evidenceText))
    .map((rule) => rule.feature)

  const refreshedFeatures = [
    ...(site.features || []),
    ...detectedFeatures,
  ]
  const features = [...new Set(refreshedFeatures.length
    ? refreshedFeatures
    : (item.existingRecord?.features || []))].slice(0, 5)

  const shortDescription = site.description || item.existingRecord?.shortDescription || '开源 AI Agent 项目。'
  const cleanShort = shortDescription.trim().replace(/[。！!.]+$/, '') + '。'
  const detailedDescription = formatNaturalDescription({
    name: site.name || item.metadata.name || '',
    shortDescription: cleanShort,
    features,
    existingDetailed: item.existingRecord?.detailedDescription,
  })

  return { shortDescription: cleanShort, detailedDescription, features }
}

const fetchRepositoryEvidence = async (repository, existingRecord) => {
  const metadata = await (await fetchGitHub('repos/' + repository)).json()
  let readme = ''
  let latestRelease = null

  try {
    readme = sanitizeReadme(await (await fetchGitHub(
      'repos/' + repository + '/readme',
      'application/vnd.github.raw+json'
    )).text())
  } catch (error) {
    console.warn(repository + ': README unavailable: ' + error.message)
  }

  try {
    latestRelease = await (await fetchGitHub('repos/' + repository + '/releases/latest')).json()
  } catch {
    // Releases are optional; README and repository metadata remain authoritative.
  }

  const site = sitesByRepository.get(repository.toLowerCase())
  const fallback = buildFallbackContent(site, existingRecord, metadata)

  return {
    repository: metadata.full_name,
    requestedRepository: repository,
    site,
    metadata,
    readme,
    latestRelease,
    fallback,
    existingRecord,
  }
}

const mapWithConcurrency = async (items, concurrency, mapper) => {
  const results = new Array(items.length)
  let cursor = 0

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor
      cursor += 1
      results[index] = await mapper(items[index], index)
    }
  })

  await Promise.all(workers)
  return results
}

const existingCatalog = await readExistingCatalog()
const repositories = [...new Set(sites.map((site) => site.githubRepo))]
const failures = []

const evidenceResults = await mapWithConcurrency(repositories, 5, async (repository) => {
  try {
    const existingKey = Object.keys(existingCatalog.repositories || {})
      .find((key) => key.toLowerCase() === repository.toLowerCase())
    const existingRecord = existingKey ? existingCatalog.repositories[existingKey] : null
    return await fetchRepositoryEvidence(repository, existingRecord)
  } catch (error) {
    failures.push({ repository, error: error.message })
    console.error(repository + ': ' + error.message)
    return null
  }
})

const evidence = evidenceResults.filter(Boolean)

const fetchedAt = new Date().toISOString()
const nextRepositories = { ...(existingCatalog.repositories || {}) }

for (const item of evidence) {
  // Preserve the navigation source key so renamed repositories remain addressable
  // by the frontend while still recording GitHub's canonical name in the value.
  const repositoryKey = item.requestedRepository
  const content = buildReadmeContent(item)
  const platformEvidence = getPlatformEvidence(item)
  const platforms = platformDefinitions
    .map(({ id }) => id)
    .filter((id) => platformEvidence[id].length)

  nextRepositories[repositoryKey] = {
    repository: item.repository,
    htmlUrl: item.metadata.html_url,
    homepage: item.metadata.homepage || '',
    pushedAt: item.metadata.pushed_at,
    fetchedAt,
    stars: typeof item.metadata.stargazers_count === 'number' ? item.metadata.stargazers_count : (item.existingRecord?.stars || 0),
    repositoryStatus: item.metadata.archived ? 'archived' : (item.metadata.disabled ? 'disabled' : 'active'),
    archived: Boolean(item.metadata.archived),
    disabled: Boolean(item.metadata.disabled),
    language: item.metadata.language || '',
    topics: item.metadata.topics || [],
    latestRelease: item.latestRelease ? {
      tagName: item.latestRelease.tag_name || '',
      name: item.latestRelease.name || item.latestRelease.tag_name || '',
      publishedAt: item.latestRelease.published_at || '',
      htmlUrl: item.latestRelease.html_url || '',
    } : (item.existingRecord?.latestRelease || null),
    shortDescription: content.shortDescription,
    detailedDescription: content.detailedDescription,
    features: content.features,
    platforms,
    platformEvidence,
    sourcePushedAt: item.metadata.pushed_at,
    contentSource: 'github-readme',
  }
}

const output = {
  generatedAt: fetchedAt,
  repositoryCount: repositories.length,
  successfulCount: evidence.length,
  failedRepositories: failures,
  repositories: Object.fromEntries(
    Object.entries(nextRepositories)
      .filter(([repository]) => repositories.some((item) => item.toLowerCase() === repository.toLowerCase()))
      .sort(([left], [right]) => left.localeCompare(right))
  ),
}

await mkdir(dirname(outputPath), { recursive: true })
await writeFile(outputPath, JSON.stringify(output, null, 2) + '\n')

console.log('Repository catalog updated: ' + evidence.length + '/' + repositories.length)
console.log('Chinese README feature summaries refreshed: ' + evidence.length)
if (failures.length) console.log('Failed repositories: ' + failures.map((item) => item.repository).join(', '))

// 重新按 Star 从高到低排序各个分类的 sites，并写回 pyiy_agent_nav.js
const pyiyAgentNavPath = resolve(rootDirectory, 'src/mock/user_data/pyiy_agent_nav.js')
const updateHistoryPath = resolve(rootDirectory, 'public/data/update-history.json')

const catalogRepos = output.repositories
const getStars = (site) => {
  if (!site.githubRepo) return -1
  const key = Object.keys(catalogRepos).find((k) => k.toLowerCase() === site.githubRepo.toLowerCase())
  return key && typeof catalogRepos[key].stars === 'number' ? catalogRepos[key].stars : 0
}

const isArchived = (site) => {
  if (site.name?.includes('只读')) return true
  if (!site.githubRepo) return false
  const key = Object.keys(catalogRepos).find((k) => k.toLowerCase() === site.githubRepo.toLowerCase())
  return key && (catalogRepos[key].archived === true || catalogRepos[key].repositoryStatus === 'archived')
}

for (const category of mockData.categories) {
  if (Array.isArray(category.sites)) {
    category.sites.sort((a, b) => {
      const archA = isArchived(a) ? 1 : 0
      const archB = isArchived(b) ? 1 : 0
      if (archA !== archB) return archA - archB
      const diff = getStars(b) - getStars(a)
      if (diff !== 0) return diff
      return (a.name || '').localeCompare(b.name || '')
    })
  }
}

await writeFile(pyiyAgentNavPath, `export const mockData = ${JSON.stringify(mockData, null, 2)}\n`, 'utf8')
console.log('Categories sorted by stars and written to pyiy_agent_nav.js')

// 维护 public/data/update-history.json
try {
  let history = []
  try {
    history = JSON.parse(await readFile(updateHistoryPath, 'utf8'))
  } catch {
    history = []
  }

  const todayStr = fetchedAt.slice(0, 10)
  const existingTodayIndex = history.findIndex((entry) => entry.date === todayStr)

  if (existingTodayIndex >= 0) {
    const entry = history[existingTodayIndex]
    entry.timestamp = fetchedAt
    if (!entry.stats) entry.stats = {}
    entry.stats.totalProjects = repositories.length
    entry.stats.synced = evidence.length
    entry.stats.starsRanked = true
  } else {
    history.unshift({
      id: `update-${todayStr}`,
      date: todayStr,
      timestamp: fetchedAt,
      type: 'sync',
      title: 'GitHub 每日仓库全量数据例行同步',
      summary: `自动同步全站 ${evidence.length} 个开源项目仓库的最新提交动态、Star 关注数与元数据，并保持各子分类按 Star 降序排列。`,
      stats: {
        totalProjects: repositories.length,
        synced: evidence.length,
        starsRanked: true,
      },
    })
  }

  await writeFile(updateHistoryPath, JSON.stringify(history, null, 2) + '\n', 'utf8')
  console.log('Update history synced at: ' + updateHistoryPath)
} catch (historyErr) {
  console.warn('Failed to update history log:', historyErr.message)
}
