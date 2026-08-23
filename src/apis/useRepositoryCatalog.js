import { computed, ref } from 'vue'
import { normalizeGitHubRepository } from './useRepositoryUpdates.js'

const catalog = ref({ generatedAt: '', repositories: {} })
const loading = ref(false)
const error = ref(null)
let catalogLoadPromise = null
let hasLoadedCatalog = false

const repositoryIndex = computed(() => Object.fromEntries(
  Object.entries(catalog.value.repositories || {}).map(([repository, value]) => [repository.toLowerCase(), value])
))

export function useRepositoryCatalog() {
  const fetchRepositoryCatalog = async () => {
    if (hasLoadedCatalog) return catalog.value
    if (catalogLoadPromise) return catalogLoadPromise

    catalogLoadPromise = (async () => {
      loading.value = true
      error.value = null

      try {
        const response = await fetch('/data/repository-catalog.json', { cache: 'no-cache' })
        if (!response.ok) throw new Error('无法读取仓库目录')

        const result = await response.json()
        catalog.value = {
          generatedAt: result.generatedAt || '',
          repositories: result.repositories || {},
        }
        hasLoadedCatalog = true
        return catalog.value
      } catch (catalogError) {
        error.value = catalogError.message
        return catalog.value
      } finally {
        loading.value = false
        catalogLoadPromise = null
      }
    })()

    return catalogLoadPromise
  }

  const getRepositoryRecord = (repositoryInput) => {
    const repository = normalizeGitHubRepository(repositoryInput)
    if (!repository) return null
    return repositoryIndex.value[repository.toLowerCase()] || null
  }

  return {
    catalog,
    lastFetchedAt: computed(() => catalog.value.generatedAt),
    loading,
    error,
    fetchRepositoryCatalog,
    getRepositoryRecord,
  }
}
