import Fuse from 'fuse.js'

const fuseOptions = {
  includeScore: true,
  shouldSort: true,
  threshold: 0.38,
  ignoreLocation: true,
  minMatchCharLength: 1,
  keys: [
    { name: 'name', weight: 0.34 },
    { name: 'description', weight: 0.2 },
    { name: 'capabilities', weight: 0.16 },
    { name: 'category', weight: 0.1 },
    { name: 'platforms', weight: 0.08 },
    { name: 'language', weight: 0.04 },
    { name: 'topics', weight: 0.04 },
    { name: 'searchText', weight: 0.04 },
  ],
}

const normalize = (value) => String(value || '').trim().toLowerCase()

const matchesFilter = (item, filters = {}) => {
  const category = normalize(filters.category)
  const capability = normalize(filters.capability)

  if (category && normalize(item.category) !== category) return false
  if (capability && !(item.capabilities || []).some((value) => normalize(value) === capability)) return false
  return true
}

export function createDirectorySearch(items = []) {
  const source = Array.isArray(items) ? items : []
  const fuse = new Fuse(source, fuseOptions)

  const search = (query = '', filters = {}) => {
    const filteredItems = source.filter((item) => matchesFilter(item, filters))
    if (!normalize(query)) return filteredItems.map((item) => ({ item, score: 0 }))

    const allowed = new Set(filteredItems)
    return fuse.search(String(query).trim()).filter((result) => allowed.has(result.item))
  }

  return { search }
}
