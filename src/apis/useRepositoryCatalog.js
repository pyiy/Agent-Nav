import { computed, ref, shallowRef } from 'vue'
import { normalizeGitHubRepository } from './useRepositoryUpdates.js'

const CATALOG_URL = '/data/repository-catalog.json'
const INDEX_URL = '/data/repository-index.json'

// Parsed snapshots are replaced atomically and never edited in place.
const catalog = shallowRef({ generatedAt: '', repositories: {} })
const index = shallowRef({ generatedAt: '', repositories: {} })
const loading = ref(false)
const error = ref(null)
let catalogLoadPromise = null
let indexLoadPromise = null
let hasLoadedCatalog = false
let hasLoadedIndex = false

// The slim index carries every field the directory, search and command palette read.
// The full catalog only adds platformEvidence/detailedDescription, which /admin and the
// product detail page need - those fetch it on demand instead of on first paint.
const isCatalogLoaded = computed(() => Object.keys(catalog.value.repositories || {}).length > 0)

const effectiveRepositories = computed(() => {
  const full = catalog.value.repositories || {}
  return Object.keys(full).length ? full : (index.value.repositories || {})
})

const repositoryIndex = computed(() => Object.fromEntries(
  Object.entries(effectiveRepositories.value).map(([repository, value]) => [repository.toLowerCase(), value])
))

async function loadJson(url, label) {
  const response = await fetch(url, { cache: 'no-cache' })
  if (!response.ok) throw new Error(label)
  const result = await response.json()
  return {
    generatedAt: result.generatedAt || '',
    repositories: result.repositories || {},
  }
}

export function useRepositoryCatalog() {
  const fetchRepositoryCatalog = async () => {
    if (hasLoadedCatalog) return catalog.value
    if (catalogLoadPromise) return catalogLoadPromise

    catalogLoadPromise = (async () => {
      loading.value = true
      error.value = null
      try {
        catalog.value = await loadJson(CATALOG_URL, '无法读取仓库目录')
        hasLoadedCatalog = true
      } catch (catalogError) {
        error.value = catalogError.message
      } finally {
        loading.value = false
        catalogLoadPromise = null
      }
      return catalog.value
    })()

    return catalogLoadPromise
  }

  const fetchRepositoryIndex = async () => {
    if (hasLoadedIndex || isCatalogLoaded.value) return effectiveRepositories.value
    if (indexLoadPromise) return indexLoadPromise

    indexLoadPromise = (async () => {
      loading.value = true
      error.value = null
      try {
        index.value = await loadJson(INDEX_URL, '无法读取仓库索引')
        hasLoadedIndex = true
      } catch (indexError) {
        error.value = indexError.message
        // Deployments that predate the slim index simply fall back to the full file:
        // the page gets slower, never broken.
        await fetchRepositoryCatalog().catch(() => {})
      } finally {
        loading.value = false
        indexLoadPromise = null
      }
      return effectiveRepositories.value
    })()

    return indexLoadPromise
  }

  const getRepositoryRecord = (repositoryInput) => {
    const repository = normalizeGitHubRepository(repositoryInput)
    if (!repository) return null
    return repositoryIndex.value[repository.toLowerCase()] || null
  }

  return {
    catalog,
    index,
    lastFetchedAt: computed(() => catalog.value.generatedAt || index.value.generatedAt),
    loading,
    error,
    isCatalogLoaded,
    fetchRepositoryIndex,
    fetchRepositoryCatalog,
    getRepositoryRecord,
  }
}
