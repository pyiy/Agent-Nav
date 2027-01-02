import Fuse from 'fuse.js'
import { extractPinyinFields, matchesPinyin, normalizePinyinQuery } from './pinyinSearch.js'

const FIELD_LABELS = {
  name: '名称',
  pinyinNameCompact: '拼音',
  pinyinNameInitials: '拼音首字母',
  description: '简介',
  pinyinDescriptionCompact: '简介拼音',
  pinyinDescriptionInitials: '简介拼音',
  capabilities: '能力',
  features: '特性',
  category: '分类',
  pinyinCategoryCompact: '分类拼音',
  pinyinCategoryInitials: '分类拼音',
  platforms: '平台',
  language: '技术栈',
  topics: '标签',
  searchText: '关键词',
}

const fuseOptions = {
  includeScore: true,
  includeMatches: true,
  shouldSort: true,
  threshold: 0.38,
  ignoreLocation: true,
  minMatchCharLength: 1,
  keys: [
    { name: 'name', weight: 0.34 },
    { name: 'pinyinNameCompact', weight: 0.22 },
    { name: 'pinyinNameInitials', weight: 0.18 },
    { name: 'description', weight: 0.18 },
    { name: 'capabilities', weight: 0.14 },
    { name: 'features', weight: 0.12 },
    { name: 'category', weight: 0.1 },
    { name: 'platforms', weight: 0.08 },
    { name: 'pinyinDescriptionCompact', weight: 0.06 },
    { name: 'pinyinDescriptionInitials', weight: 0.04 },
    { name: 'pinyinCategoryCompact', weight: 0.04 },
    { name: 'pinyinCategoryInitials', weight: 0.03 },
    { name: 'language', weight: 0.04 },
    { name: 'topics', weight: 0.04 },
    { name: 'searchText', weight: 0.04 },
  ],
}

const normalize = (value) => String(value || '').trim().toLowerCase()

const PLATFORM_FILTER_ALIASES = {
  mac: 'macos',
  macos: 'macos',
  darwin: 'macos',
  win: 'windows',
  windows: 'windows',
  web: 'web',
  webui: 'web',
  android: 'android',
  ios: 'ios',
}

const matchesPlatform = (item, platformFilter) => {
  const target = normalize(platformFilter)
  if (!target || target === 'all') return true
  const itemPlatforms = (item.platforms || []).map((p) => PLATFORM_FILTER_ALIASES[normalize(p)] || normalize(p))
  if (target === 'mobile') {
    return itemPlatforms.includes('android') || itemPlatforms.includes('ios')
  }
  const canonical = PLATFORM_FILTER_ALIASES[target] || target
  return itemPlatforms.includes(canonical)
}

const matchesFilter = (item, filters = {}) => {
  const category = normalize(filters.category)
  const capability = normalize(filters.capability)
  const platform = normalize(filters.platform)

  if (category && category !== 'all' && normalize(item.category) !== category && normalize(item.categoryId) !== category) {
    return false
  }
  if (capability && capability !== 'all' && !(item.capabilities || []).some((value) => normalize(value) === capability)) {
    return false
  }
  if (platform && !matchesPlatform(item, platform)) {
    return false
  }
  return true
}

const resolveMatchedField = (matches = [], fallbackField = '') => {
  if (!Array.isArray(matches) || !matches.length) return fallbackField
  // Prefer key order in fuseOptions (highest weight first) or first matched key.
  for (const keyConfig of fuseOptions.keys) {
    const hit = matches.find((m) => m.key === keyConfig.name)
    if (hit) return FIELD_LABELS[hit.key] || hit.key
  }
  const firstKey = matches[0]?.key
  return FIELD_LABELS[firstKey] || firstKey || fallbackField
}

const enrichEntry = (item) => {
  const namePinyin = extractPinyinFields(item.name)
  const descPinyin = extractPinyinFields(item.description)
  const catPinyin = extractPinyinFields(item.category)
  const featureText = Array.isArray(item.features) ? item.features.join(' ') : ''
  const featPinyin = extractPinyinFields(featureText)

  return {
    original: item,
    searchable: {
      ...item,
      features: Array.isArray(item.features) ? item.features : [],
      pinyinNameCompact: namePinyin.compact,
      pinyinNameInitials: namePinyin.initials,
      pinyinDescriptionCompact: descPinyin.compact,
      pinyinDescriptionInitials: descPinyin.initials,
      pinyinCategoryCompact: catPinyin.compact,
      pinyinCategoryInitials: catPinyin.initials,
      searchText: [item.searchText, featPinyin.compact, featPinyin.initials].filter(Boolean).join(' '),
    },
  }
}

const matchesPinyinFallback = (entry, term) => {
  const q = normalizePinyinQuery(term)
  if (!q) return ''
  const item = entry.original
  if (matchesPinyin(item.name, q)) return '拼音'
  if (matchesPinyin(item.category, q)) return '分类拼音'
  if (matchesPinyin(item.description, q)) return '简介拼音'
  if (Array.isArray(item.features) && item.features.some((f) => matchesPinyin(f, q))) return '特性拼音'
  if (Array.isArray(item.capabilities) && item.capabilities.some((c) => matchesPinyin(c, q))) return '能力拼音'
  if (Array.isArray(item.topics) && item.topics.some((t) => matchesPinyin(t, q))) return '标签拼音'
  if (matchesPinyin(item.searchText, q)) return '关键词拼音'
  return ''
}

const matchesDirectSubstring = (entry, term) => {
  const q = normalize(term)
  if (!q) return ''
  const item = entry.original
  if (normalize(item.name).includes(q)) return '名称'
  if (normalize(item.description).includes(q)) return '简介'
  if ((item.capabilities || []).some((c) => normalize(c).includes(q))) return '能力'
  if ((item.features || []).some((f) => normalize(f).includes(q))) return '特性'
  if (normalize(item.category).includes(q)) return '分类'
  if ((item.platforms || []).some((p) => normalize(p).includes(q))) return '平台'
  if (normalize(item.language).includes(q)) return '技术栈'
  if ((item.topics || []).some((t) => normalize(t).includes(q))) return '标签'
  if (normalize(item.searchText).includes(q)) return '关键词'
  return ''
}

export function createDirectorySearch(items = []) {
  const source = Array.isArray(items) ? items : []
  // Empty queries only need filtering. Defer pinyin enrichment and Fuse indexing
  // until the first text query, then reuse them for every subsequent query.
  let byOriginal
  let searchableToOriginal
  let fuse
  const ensureIndex = () => {
    if (fuse) return
    const enriched = source.map(enrichEntry)
    byOriginal = new Map(enriched.map((entry) => [entry.original, entry]))
    searchableToOriginal = new Map(enriched.map((entry) => [entry.searchable, entry.original]))
    fuse = new Fuse(enriched.map((entry) => entry.searchable), fuseOptions)
  }

  const searchSingleTerm = (term, allowedSearchableSet, allowedOriginals) => {
    const fuseResults = fuse.search(term).filter((result) => allowedSearchableSet.has(result.item))
    const hitMap = new Map()

    for (const res of fuseResults) {
      const orig = byOriginalForSearchable(res.item)
      if (!orig) continue
      hitMap.set(orig, {
        item: orig,
        score: typeof res.score === 'number' ? res.score : 0.3,
        matches: res.matches || [],
        matchedField: resolveMatchedField(res.matches),
      })
    }

    // Supplement with direct substring / polyphonic pinyin matching if Fuse missed it.
    for (const orig of allowedOriginals) {
      if (hitMap.has(orig)) continue
      const entry = byOriginal.get(orig)
      const directField = matchesDirectSubstring(entry, term)
      if (directField) {
        hitMap.set(orig, {
          item: orig,
          score: directField === '名称' ? 0.08 : 0.28,
          matches: [],
          matchedField: directField,
        })
        continue
      }
      const pinyinField = matchesPinyinFallback(entry, term)
      if (pinyinField) {
        hitMap.set(orig, {
          item: orig,
          score: pinyinField === '拼音' ? 0.12 : 0.3,
          matches: [],
          matchedField: pinyinField,
        })
      }
    }

    return hitMap
  }

  const byOriginalForSearchable = (searchableItem) => searchableToOriginal.get(searchableItem)

  const search = (query = '', filters = {}) => {
    const filteredOriginals = source.filter((item) => matchesFilter(item, filters))
    const trimmed = String(query || '').trim()

    if (!trimmed) {
      return filteredOriginals.map((item) => ({
        item,
        score: 0,
        matchedField: '',
        matches: [],
      }))
    }

    if (!filteredOriginals.length) return []
    ensureIndex()
    const allowedSearchableSet = new Set(
      filteredOriginals.map((orig) => byOriginal.get(orig)?.searchable).filter(Boolean)
    )

    const terms = trimmed.split(/\s+/).filter(Boolean)
    if (terms.length <= 1) {
      const singleMap = searchSingleTerm(trimmed, allowedSearchableSet, filteredOriginals)
      return [...singleMap.values()].sort((a, b) => {
        const nameBoostA = normalize(a.item.name).includes(normalize(trimmed)) ? -0.15 : 0
        const nameBoostB = normalize(b.item.name).includes(normalize(trimmed)) ? -0.15 : 0
        return (a.score + nameBoostA) - (b.score + nameBoostB)
      })
    }

    // Multi-term intersection: every whitespace-separated term must match, ranked by combined score.
    const termMaps = terms.map((term) => searchSingleTerm(term, allowedSearchableSet, filteredOriginals))
    const combined = []

    for (const orig of filteredOriginals) {
      const hits = termMaps.map((m) => m.get(orig))
      if (hits.some((h) => !h)) continue

      const avgScore = hits.reduce((sum, h) => sum + h.score, 0) / hits.length
      const nameHit = hits.find((h) => h.matchedField === '名称' || h.matchedField === '拼音') || hits[0]
      combined.push({
        item: orig,
        score: avgScore,
        matchedField: nameHit.matchedField,
        matches: hits.flatMap((h) => h.matches || []),
      })
    }

    return combined.sort((a, b) => a.score - b.score)
  }

  return { search }
}
