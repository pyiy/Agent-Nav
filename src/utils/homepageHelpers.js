export const shouldBuildDirectorySearch = ({ query = '', capability = 'all' } = {}) =>
  Boolean(String(query).trim()) || (Boolean(capability) && capability !== 'all')

// Multiples of 1/2/3/4/6 columns keep adjacent batches aligned as one grid.
export const DIRECTORY_BATCH_SIZE = 24

export const createSiteBatches = (sites = [], size = DIRECTORY_BATCH_SIZE) => {
  const source = Array.isArray(sites) ? sites : []
  const batchSize = Number.isInteger(size) && size > 0 ? size : DIRECTORY_BATCH_SIZE
  const batches = []
  for (let start = 0; start < source.length; start += batchSize) {
    batches.push({ start, sites: source.slice(start, start + batchSize) })
  }
  return batches
}

export const estimateBatchHeight = ({ count = 0, width = 0, viewMode = 'grid', rowHeight } = {}) => {
  if (count <= 0) return 0
  if (viewMode === 'matrix') return count * (rowHeight || 52)
  if (viewMode === 'list') return count * (rowHeight || (width < 600 ? 84 : 64))
  const columns = Math.max(1, Math.floor((width + 16) / 328))
  return Math.ceil(count / columns) * (rowHeight || 230) - 16
}

export const getSectionsWithinPreloadRange = (sections = [], rootBounds, margin = 0) => {
  if (!rootBounds) return []

  const preloadTop = rootBounds.top - margin
  const preloadBottom = rootBounds.bottom + margin
  return sections.filter(({ top, bottom }) => bottom >= preloadTop && top <= preloadBottom)
}

const collator = new Intl.Collator('zh-Hans-CN', { sensitivity: 'base', numeric: true })

export function defaultDirection(sort) {
  return sort === 'name' ? 'asc' : 'desc'
}

function sortValue(row, sort) {
  if (sort === 'name') return row.site.name
  if (sort === 'stars') return row.info?.stars
  if (sort === 'updated') return Date.parse(row.info?.pushedAt)
  return row.evidence[sort]?.level
}

export function directorySections(rows, { sort, direction, query, category }) {
  const merged = category === 'all' && (query.trim() || sort !== 'default')
  const groups = new Map()
  for (const row of rows) {
    const id = merged ? 'results' : row.category.id
    if (!groups.has(id)) groups.set(id, { id, name: merged ? '全部结果' : row.category.name, merged: Boolean(merged), sites: [] })
    groups.get(id).sites.push(row)
  }
  for (const group of groups.values()) {
    if (sort !== 'default') {
      const factor = direction === 'asc' ? 1 : -1
      group.sites.sort((a, b) => {
        const left = sortValue(a, sort)
        const right = sortValue(b, sort)
        if (sort === 'name') return factor * collator.compare(left, right)
        const missing = Number(!Number.isFinite(left)) - Number(!Number.isFinite(right))
        return missing || factor * (left - right) || collator.compare(a.site.name, b.site.name)
      })
    } else if (query.trim()) {
      group.sites.sort((a, b) => a.rank - b.rank)
    }
    group.batches = createSiteBatches(group.sites)
  }
  return [...groups.values()]
}

export function readPreference(key, fallback) {
  try {
    return localStorage.getItem(key) ?? fallback
  } catch {
    return fallback
  }
}

export function savePreference(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Private browsing may only allow in-memory preferences.
  }
}
