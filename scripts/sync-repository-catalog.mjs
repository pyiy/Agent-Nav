import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { realpathSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mockData } from '../src/mock/user_data/pyiy_agent_nav.js'
import { matchCapabilities } from '../src/utils/capabilityPatterns.js'

const rootDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outputPath = resolve(rootDirectory, 'public/data/repository-catalog.json')
const pyiyAgentNavPath = resolve(rootDirectory, 'src/mock/user_data/pyiy_agent_nav.js')
const updateHistoryPath = resolve(rootDirectory, 'public/data/update-history.json')

const DEFAULT_TIMEOUT_MS = 15000
const DEFAULT_MAX_RETRIES = 3
const DEFAULT_BASE_BACKOFF_MS = 1000
const MAX_BACKOFF_MS = 30000

export function parseCliArgs(argv = []) {
  let repo = ''
  let changedOnly = false

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === '--changed-only') {
      changedOnly = true
    } else if (arg === '--repo') {
      const next = argv[i + 1]
      if (!next || next.startsWith('--')) {
        throw new Error('Missing value for --repo <owner/repo>')
      }
      repo = next.trim()
      i += 1
    } else if (arg.startsWith('--repo=')) {
      repo = arg.slice('--repo='.length).trim()
      if (!repo) {
        throw new Error('Missing value for --repo=<owner/repo>')
      }
    }
  }

  return { repo, changedOnly }
}

const getCatalogSites = (catalogMockData = mockData) =>
  (catalogMockData.categories || [])
    .flatMap((category) => category.sites || [])
    .filter((site) => site.githubRepo)

const readExistingCatalog = async (catalogOutputPath = outputPath) => {
  try {
    return JSON.parse(await readFile(catalogOutputPath, 'utf8'))
  } catch {
    return { generatedAt: '', repositories: {} }
  }
}

const githubHeaders = (accept = 'application/vnd.github+json', token = '') => ({
  Accept: accept,
  'User-Agent': 'agent-nav-catalog-sync',
  ...(token ? { Authorization: 'Bearer ' + token } : {}),
  'X-GitHub-Api-Version': '2022-11-28',
})

const sleep = (ms) => new Promise((resolvePromise) => setTimeout(resolvePromise, ms))

export function computeRetryDelayMs(response, attempt, baseBackoffMs = DEFAULT_BASE_BACKOFF_MS) {
  const retryAfterRaw = response?.headers?.get?.('retry-after')
  if (retryAfterRaw) {
    const seconds = Number(retryAfterRaw)
    if (Number.isFinite(seconds) && seconds > 0) {
      return Math.min(seconds * 1000, MAX_BACKOFF_MS)
    }
  }
  const remaining = response?.headers?.get?.('x-ratelimit-remaining')
  const resetRaw = response?.headers?.get?.('x-ratelimit-reset')
  if (remaining === '0' && resetRaw) {
    const resetSec = Number(resetRaw)
    if (Number.isFinite(resetSec)) {
      const waitMs = resetSec * 1000 - Date.now()
      if (waitMs > 0) {
        return Math.min(waitMs, MAX_BACKOFF_MS)
      }
    }
  }
  return Math.min(baseBackoffMs * (2 ** attempt), MAX_BACKOFF_MS)
}

export async function fetchGitHubWithRetry(path, accept, options = {}) {
  const fetchImpl = options.fetchImpl || fetch
  const token = options.token ?? (process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '')
  const timeoutMs = Number(options.timeoutMs) > 0 ? Number(options.timeoutMs) : DEFAULT_TIMEOUT_MS
  const maxRetries = Number.isInteger(options.maxRetries) && options.maxRetries >= 0 ? options.maxRetries : DEFAULT_MAX_RETRIES
  const baseBackoffMs = Number(options.baseBackoffMs) >= 0 ? Number(options.baseBackoffMs) : DEFAULT_BASE_BACKOFF_MS
  const sleepImpl = options.sleepImpl || sleep

  let lastError = null

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

    try {
      const response = await fetchImpl('https://api.github.com/' + path, {
        headers: githubHeaders(accept, token),
        signal: controller.signal,
      })
      clearTimeout(timeoutId)

      if (response.ok) {
        return response
      }

      const errorPayload = await response.json().catch(() => ({}))
      const message = errorPayload.message || 'GitHub API request failed with ' + response.status
      const remaining = response.headers?.get?.('x-ratelimit-remaining')
      const isRateLimited =
        response.status === 429 ||
        (response.status === 403 && (remaining === '0' || /rate limit/i.test(message)))
      const isRetryableStatus = isRateLimited || response.status >= 500

      if (isRetryableStatus && attempt < maxRetries) {
        const delayMs = computeRetryDelayMs(response, attempt, baseBackoffMs)
        if (delayMs > 0) await sleepImpl(delayMs)
        continue
      }

      const err = new Error(message)
      err.status = response.status
      throw err
    } catch (error) {
      clearTimeout(timeoutId)
      const isTimeout = error.name === 'AbortError'
      const wrapped = isTimeout ? new Error(`GitHub API request timeout after ${timeoutMs}ms: ${path}`) : error
      const isNonRetryableHttp = typeof wrapped.status === 'number' && wrapped.status < 500 && wrapped.status !== 429 && !(wrapped.status === 403 && /rate limit/i.test(wrapped.message))
      if (!isNonRetryableHttp && attempt < maxRetries) {
        const delayMs = Math.min(baseBackoffMs * (2 ** attempt), MAX_BACKOFF_MS)
        if (delayMs > 0) await sleepImpl(delayMs)
        lastError = wrapped
        continue
      }
      throw wrapped
    }
  }

  throw lastError || new Error('GitHub API request failed')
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
    .replace(/^[\d+.\s*✓-]+/, '')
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

  features.map(cleanFeatureText).filter(Boolean).forEach((f) => {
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
  const shortDescription = site?.description || existingRecord?.shortDescription || metadata.description || '开源 AI Agent 项目。'
  const cleanShort = shortDescription.trim().replace(/[。！!.]+$/, '') + '。'
  const features = existingRecord?.features?.length ? existingRecord.features : (site?.features || [])
  const detailedDescription = formatNaturalDescription({
    name: site?.name || metadata.name || '',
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
      /\bios\b|\biphone\b|\bipad(?:os)?\b/i,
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
  'hkuds/agentspace': { web: ['README：提供 Next.js Web 工作区与自托管部署模式'] },
  'lsdefine/genericagent': { android: ['README：支持通过 ADB 控制 Android 移动设备'] },
  'tioners/openficm': { android: ['README：提供 Android 移动写作工作区'] },
  'multica-ai/multica': { web: ['README：提供 multica.ai 托管 Web 工作区与自托管部署'] },
  'hpbrn/creed': { web: ['README：自托管 Next.js 应用，通过浏览器访问编辑器'] },
  'caicaicai/agentpod': { web: ['README：内置 Vue 3 对话界面，通过浏览器访问服务'] },
  'different-ai/openwork': { web: [] },
  'jetbrains/thinkrail': { web: ['README：CLI 可在浏览器中打开与桌面版相同的 Pi Worktree IDE'] },
  'bytepioneer-ai/codex-host': { web: ['README：在响应式 Web 界面查看任务进度、审批命令和回复消息'] },
  'ryensx/opencodex': { web: ['README：用手机、平板或电脑浏览器访问 Codex 桌面会话'] },
  'awoacrim/anonhub': { web: ['README：网页聊天支持同时开启多个对话，分别选择角色和模型'] },
  'kivio-app/kivio': { web: ['README：可启用宿主机网页网关，在手机或电脑浏览器中管理会话'] },
  'lvtomatoj/noob': { web: ['README：电脑和手机可从浏览器访问，支持将网页添加到手机主屏幕'] },
  'razinaleksandr/real-app': { web: ['README：配对后可通过手机浏览器查看会话并回复'] },
  'microsoft/freehand': { web: ['README：freehand web 提供浏览器界面，与终端和桌面版共享会话及设置'] },
  'juliakrivchikova/accordagents-desktop-app': { web: ['README：提供 mobile.accordagents.com 手机 Web 配套入口，用于查看进度与处理审批'] },
  'codeany-ai/codeany': {
    windows: ['README：Linux 与 Windows 构建提供 x64 Windows 安装程序与 ZIP 包'],
    macos: ['README：提供 Apple Silicon 与 Intel 的 macOS 12 及以后版本安装包'],
  },
  'evenworkspace/even': {
    windows: ['README：提供 Windows 桌面版下载'],
    macos: ['README：提供 macOS 桌面版下载'],
  },
  'wibus-wee/cradle-app': {
    windows: ['README：提供 Windows 桌面版下载'],
    macos: ['README：提供 macOS 桌面版下载'],
    web: ['README：提供公开 Web 应用入口'],
  },
}

const verifiedPlatformEvidenceRakazo = {
  windows: ['README：提供 Electron Windows 桌面应用'],
  macos: ['README：提供 Electron macOS 桌面应用'],
  android: ['README：提供 Expo Android 移动应用'],
  ios: ['README：提供 Expo iOS 移动应用'],
  web: ['README：提供 Web 应用访问'],
}

const verifiedUnsupportedPlatforms = {
  'tony-sha/holm': ['windows', 'android'],
  'termio-sh/termio': ['windows', 'web'],
  'luochenw/deepseek-harness-macos': ['web'],
  'anywhere-labs/deepseek-harness-desktop': ['android', 'ios'],
  'wibus-wee/cradle-app': ['android', 'ios'],
  'lencx/minke': ['android', 'ios'],
  'different-ai/openwork': ['web'],
  'msitarzewski/agency-agents': ['android', 'ios'],
  'wangzan101/mika': ['windows', 'macos', 'ios', 'web'],
  'paradevai/paradev': ['windows'],
  'gi-dellav/zerostack': ['windows'],
  'microsoft/freehand': ['windows'],
  'henrykbrzoska/bebok': ['android', 'ios'],
  'juliakrivchikova/accordagents-desktop-app': ['android', 'ios'],
  'evenworkspace/even': ['android', 'ios'],
  'bottomless/agent-duel': ['web'],
  'ryensx/opencodex': ['android'],
  'lvtomatoj/noob': ['android', 'ios'],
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
    ...repositoryKeys.map((repository) => repository === 'elie222/rakazo' ? verifiedPlatformEvidenceRakazo : (verifiedPlatformEvidence[repository] || {})),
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

const buildReadmeContent = (item, sitesByRepository) => {
  const site = item.site || sitesByRepository.get(item.repository.toLowerCase()) || {}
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

export async function fetchRepositoryEvidence(repository, existingRecord, options = {}) {
  const sitesByRepository = options.sitesByRepository || new Map()
  const changedOnly = Boolean(options.changedOnly)
  const metadata = await (await fetchGitHubWithRetry('repos/' + repository, undefined, options)).json()

  if (metadata?.private === true) {
    throw new Error('Private repository rejected: ' + repository)
  }

  const site = sitesByRepository.get(repository.toLowerCase())
  const isUnchanged =
    changedOnly &&
    existingRecord &&
    existingRecord.sourcePushedAt &&
    existingRecord.sourcePushedAt === metadata.pushed_at &&
    existingRecord.detailedDescription &&
    Array.isArray(existingRecord.features) &&
    existingRecord.features.length > 0

  if (isUnchanged) {
    return {
      repository: metadata.full_name,
      requestedRepository: repository,
      site,
      metadata,
      readme: '',
      latestRelease: null,
      existingRecord,
      reusedExistingContent: true,
    }
  }

  let readme = ''
  let latestRelease = null

  try {
    readme = sanitizeReadme(await (await fetchGitHubWithRetry(
      'repos/' + repository + '/readme',
      'application/vnd.github.raw+json',
      options,
    )).text())
  } catch (error) {
    console.warn(repository + ': README unavailable: ' + error.message)
  }

  try {
    latestRelease = await (await fetchGitHubWithRetry('repos/' + repository + '/releases/latest', undefined, options)).json()
  } catch {
    // Releases are optional; README and repository metadata remain authoritative.
  }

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
    reusedExistingContent: false,
  }
}

export function deduplicateCatalogRepositories(repositoriesMap, canonicalRepos = []) {
  const canonicalByLower = new Map(canonicalRepos.map((repo) => [repo.toLowerCase(), repo]))
  const deduped = new Map()

  for (const [key, value] of Object.entries(repositoriesMap || {})) {
    const lower = key.toLowerCase()
    if (canonicalRepos.length > 0 && !canonicalByLower.has(lower)) {
      continue
    }
    const targetKey = canonicalByLower.get(lower) || key
    const existing = deduped.get(lower)
    if (!existing) {
      deduped.set(lower, [targetKey, value])
      continue
    }
    const existingTs = Date.parse(existing[1]?.fetchedAt || existing[1]?.pushedAt || '') || 0
    const nextTs = Date.parse(value?.fetchedAt || value?.pushedAt || '') || 0
    const prefersIncoming = nextTs > existingTs || (nextTs === existingTs && key === targetKey)
    if (prefersIncoming) {
      deduped.set(lower, [targetKey, value])
    }
  }

  return Object.fromEntries(
    Array.from(deduped.values()).sort(([left], [right]) => left.localeCompare(right)),
  )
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

export async function syncCatalog(options = {}) {
  const cli = options.cli || parseCliArgs(process.argv.slice(2))
  const catalogMockData = options.mockData || mockData
  const catalogOutputPath = options.outputPath || outputPath
  const navDataPath = options.pyiyAgentNavPath || pyiyAgentNavPath
  const historyPath = options.updateHistoryPath || updateHistoryPath

  const sites = getCatalogSites(catalogMockData)
  const sitesByRepository = new Map(sites.map((site) => [site.githubRepo.toLowerCase(), site]))
  const allRepositories = [...new Set(sites.map((site) => sitesByRepository.get(site.githubRepo.toLowerCase()).githubRepo))]

  let targetRepositories = allRepositories
  if (cli.repo) {
    const matchedSite = sitesByRepository.get(cli.repo.toLowerCase())
    if (!matchedSite) {
      throw new Error(`Repository not found in catalog: ${cli.repo}`)
    }
    targetRepositories = [matchedSite.githubRepo]
  }

  const existingCatalog = await readExistingCatalog(catalogOutputPath)
  const dedupedExisting = deduplicateCatalogRepositories(existingCatalog.repositories || {}, allRepositories)
  const failures = []

  const evidenceResults = await mapWithConcurrency(targetRepositories, 5, async (repository) => {
    try {
      const existingRecord = dedupedExisting[repository] || null
      return await fetchRepositoryEvidence(repository, existingRecord, {
        ...options,
        changedOnly: cli.changedOnly,
        sitesByRepository,
      })
    } catch (error) {
      failures.push({ repository, error: error.message })
      console.error(repository + ': ' + error.message)
      return null
    }
  })

  const evidence = evidenceResults.filter(Boolean)
  const fetchedAt = new Date().toISOString()
  const nextRepositories = { ...dedupedExisting }

  for (const item of evidence) {
    const repositoryKey = sitesByRepository.get(item.requestedRepository.toLowerCase())?.githubRepo || item.requestedRepository
    if (item.reusedExistingContent && item.existingRecord) {
      nextRepositories[repositoryKey] = {
        ...item.existingRecord,
        repository: item.repository,
        htmlUrl: item.metadata.html_url,
        homepage: item.metadata.homepage || '',
        pushedAt: item.metadata.pushed_at,
        fetchedAt,
        stars: typeof item.metadata.stargazers_count === 'number' ? item.metadata.stargazers_count : (item.existingRecord.stars || 0),
        repositoryStatus: item.metadata.archived ? 'archived' : (item.metadata.disabled ? 'disabled' : 'active'),
        archived: Boolean(item.metadata.archived),
        disabled: Boolean(item.metadata.disabled),
        language: item.metadata.language || '',
        topics: item.metadata.topics || [],
        sourcePushedAt: item.metadata.pushed_at,
      }
      continue
    }

    const content = buildReadmeContent(item, sitesByRepository)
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
    repositoryCount: targetRepositories.length,
    successfulCount: evidence.length,
    failedRepositories: failures,
    repositories: deduplicateCatalogRepositories(nextRepositories, allRepositories),
  }

  await mkdir(dirname(catalogOutputPath), { recursive: true })
  await writeFile(catalogOutputPath, JSON.stringify(output, null, 2) + '\n')

  // Slim index for first paint: only ranking / badge / filter fields the home page,
  // search and command palette actually read. Audit payloads (platformEvidence,
  // detailedDescription, features, topics, latestRelease, …) stay in the full
  // catalog, fetched on demand by /admin and the product detail page.
  // `capabilities` is precomputed with the same patterns the browser uses, so the
  // capability filter works identically on the slim index and the full catalog.
  const indexOutput = {
    generatedAt: output.generatedAt,
    repositoryCount: output.repositoryCount,
    repositories: Object.fromEntries(
      Object.entries(output.repositories).map(([key, record]) => {
        const capabilityText = [
          record.shortDescription,
          ...(record.features || []),
          ...(record.topics || []),
          record.detailedDescription,
        ].filter(Boolean).join(' ').toLowerCase()
        const slim = {
          stars: record.stars,
          pushedAt: record.pushedAt,
          language: record.language,
          platforms: record.platforms,
          capabilities: matchCapabilities(capabilityText),
        }
        return [key, slim]
      }),
    ),
  }
  await writeFile(resolve(dirname(catalogOutputPath), 'repository-index.json'), JSON.stringify(indexOutput, null, 2) + '\n')
  console.log('Repository catalog updated: ' + evidence.length + '/' + targetRepositories.length)
  console.log('Chinese README feature summaries refreshed: ' + evidence.length)
  if (failures.length) console.log('Failed repositories: ' + failures.map((item) => item.repository).join(', '))

  if (!cli.repo && !options.skipNavSort) {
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

    for (const category of catalogMockData.categories) {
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

    await writeFile(navDataPath, `export const mockData = ${JSON.stringify(catalogMockData, null, 2)}\n`, 'utf8')
    console.log('Categories sorted by stars and written to pyiy_agent_nav.js')

    try {
      let history = []
      try {
        history = JSON.parse(await readFile(historyPath, 'utf8'))
      } catch {
        history = []
      }

      const todayStr = fetchedAt.slice(0, 10)
      const existingTodayIndex = history.findIndex((entry) => entry.date === todayStr)

      if (existingTodayIndex >= 0) {
        const entry = history[existingTodayIndex]
        entry.timestamp = fetchedAt
        if (!entry.stats) entry.stats = {}
        entry.stats.totalProjects = targetRepositories.length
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
            totalProjects: targetRepositories.length,
            synced: evidence.length,
            starsRanked: true,
          },
        })
      }

      await writeFile(historyPath, JSON.stringify(history, null, 2) + '\n', 'utf8')
      console.log('Update history synced at: ' + historyPath)
    } catch (historyErr) {
      console.warn('Failed to update history log:', historyErr.message)
    }
  }

  return output
}

function isMainModule() {
  if (!process.argv[1]) return false
  try {
    return realpathSync(fileURLToPath(import.meta.url)) === realpathSync(resolve(process.argv[1]))
  } catch {
    return false
  }
}

if (isMainModule()) {
  syncCatalog().catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
}
