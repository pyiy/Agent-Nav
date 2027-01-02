import { normalizeGitHubRepository } from '@/apis/useRepositoryUpdates.js'
import { mockData } from '@/mock/navigation_data.js'
import { capabilityEvidence, CAPABILITY_PATTERNS, deriveMobileSupport } from '@/utils/capabilityPatterns.js'

export const CAPABILITY_FILTERS = Object.keys(CAPABILITY_PATTERNS)

export const MAX_COMPARE_ITEMS = 4
const COMPARE_STORAGE_KEY = 'agent_nav_compare_keys_v1'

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

export function getSiteMobileSupport(site = {}, catalogInfo = null) {
  const source = catalogInfo || site || {}
  return deriveMobileSupport(source)
}

export function getSiteShortDescription(site = {}, catalogInfo = null, fallback = '') {
  return site?.description || catalogInfo?.shortDescription || fallback
}

export function getSiteCapabilities(site = {}, catalogInfo = null) {
  return Object.keys(capabilityEvidence(site, catalogInfo || {}))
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

// 收藏和对比用“分类:条目”存储。条目换分类后按唯一 ID 找回，已下架的条目释放名额。
export function resolveSavedProductKeys(keys) {
  if (!Array.isArray(keys)) return []
  const resolved = new Set()
  for (const key of keys) {
    if (typeof key !== 'string') continue
    const [categoryId, siteId] = key.split(':')
    const matches = mockData.categories.filter((category) =>
      category.sites.some((site) => String(site.id) === siteId),
    )
    const category = matches.length === 1 ? matches[0] : matches.find((item) => String(item.id) === categoryId)
    if (category) resolved.add(getCompareKey(category.id, siteId))
  }
  return [...resolved]
}

export function readCompareKeys() {
  if (typeof window === 'undefined' || !window.localStorage) return []
  try {
    const raw = window.localStorage.getItem(COMPARE_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return resolveSavedProductKeys(parsed)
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
