import { normalizeGitHubRepository } from '@/apis/useRepositoryUpdates.js'

export const CAPABILITY_FILTERS = [
  '多 Agent',
  'MCP 扩展',
  '长期记忆',
  '本地部署',
  '终端工作流',
  '写作/笔记',
  '数据/研究',
  '工作流自动化',
  'Bot',
]

export const MAX_COMPARE_ITEMS = 4
const COMPARE_STORAGE_KEY = 'agent_nav_compare_keys_v1'

const CAPABILITY_PATTERNS = {
  '多 Agent': /multi[- ]?agent|多 Agent|agent team|agent fleet|并行.*agent|多智能体/i,
  'MCP 扩展': /\bmcp\b|model context protocol|插件|plugin|extension|技能|skills/i,
  '长期记忆': /long[- ]term memory|memory|记忆|knowledge base|知识库|rag|研究/i,
  '本地部署': /local[- ]first|local memory|offline|自托管|self[- ]?host|docker|on-prem|本地优先/i,
  '终端工作流': /terminal|\btui\b|\bcli\b|command line|命令行|终端/i,
  '写作/笔记': /writing|writer|novel|note|notebook|写作|小说|笔记/i,
  '数据/研究': /data analys|analytics|research|数据|分析|研究/i,
  '工作流自动化': /workflow|visual flow|automation|pipeline|工作流|自动化/i,
  Bot: /\bbot\b|机器人|虚拟同事|virtual coworker/i,
}

export function getRepositoryForSite(site) {
  return normalizeGitHubRepository(site?.githubRepo || site?.github || site?.url || '')
}

/**
 * Resolve supported platforms with deterministic fallback so empty catalog arrays
 * never hide platform badges or break PlatformSupport rendering.
 */
export function getSitePlatforms(site = {}, catalogInfo = null) {
  if (Array.isArray(catalogInfo?.platforms) && catalogInfo.platforms.length) {
    return catalogInfo.platforms
  }
  if (Array.isArray(site?.platforms) && site.platforms.length) {
    return site.platforms
  }
  return ['web']
}

export function getSiteShortDescription(site = {}, catalogInfo = null, fallback = '') {
  return site?.description || catalogInfo?.shortDescription || fallback
}

export function getSiteCapabilities(site = {}, catalogInfo = null) {
  const info = catalogInfo || {}
  const searchableText = [
    site?.name,
    site?.tag,
    getSiteShortDescription(site, info),
    ...(site?.features || []),
    ...(info.features || []),
    ...(info.topics || []),
    info.detailedDescription,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

  const matched = CAPABILITY_FILTERS.filter((capability) => CAPABILITY_PATTERNS[capability]?.test(searchableText))
  if (site?.tag && String(site.tag).toLowerCase() === 'bot' && !matched.includes('Bot')) {
    matched.push('Bot')
  }
  return matched
}

export function getCompareKey(categoryId, siteId) {
  if (categoryId === null || categoryId === undefined || siteId === null || siteId === undefined) return ''
  return `${categoryId}:${siteId}`
}

export function getSiteTopics(site = {}, catalogInfo = null) {
  const topics = [...(catalogInfo?.topics || []), ...(site?.topics || [])]
  return [...new Set(
    topics
      .filter((topic) => typeof topic === 'string' && topic.trim())
      .map((topic) => topic.trim())
  )]
}

export function getSiteStars(catalogInfo = null) {
  const stars = catalogInfo?.stars
  return typeof stars === 'number' && Number.isFinite(stars) && stars >= 0 ? stars : null
}

export function formatStars(stars) {
  if (typeof stars !== 'number' || !Number.isFinite(stars) || stars < 0) return '—'
  if (stars >= 1000) return `★ ${(stars / 1000).toFixed(1)}k`
  return `★ ${stars}`
}

export function readCompareKeys() {
  if (typeof window === 'undefined' || !window.localStorage) return []
  try {
    const raw = window.localStorage.getItem(COMPARE_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((k) => typeof k === 'string') : []
  } catch {
    return []
  }
}

export function writeCompareKeys(keys = []) {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(keys))
  } catch {
    // Ignore storage quota errors in restricted browsers.
  }
}

export function toggleCompareKey(currentKeys = [], key) {
  if (!key) return { keys: currentKeys, added: false, limitReached: false }
  if (currentKeys.includes(key)) {
    const next = currentKeys.filter((item) => item !== key)
    writeCompareKeys(next)
    return { keys: next, added: false, limitReached: false }
  }
  if (currentKeys.length >= MAX_COMPARE_ITEMS) {
    return { keys: currentKeys, added: false, limitReached: true }
  }
  const next = [...currentKeys, key]
  writeCompareKeys(next)
  return { keys: next, added: true, limitReached: false }
}
