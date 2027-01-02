import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CAPABILITY_FILTERS } from '@/utils/catalogHelpers.js'
import { defaultDirection, readPreference, savePreference } from '@/utils/homepageHelpers.js'

const views = ['grid', 'list', 'matrix']
const viewKey = 'nav_view_mode_v2'
const sorts = ['default', 'stars', 'name', 'updated', ...CAPABILITY_FILTERS]
const allowed = (value, options, fallback) => options.includes(value) ? value : fallback
const queryFields = ['q', 'cat', 'sort', 'dir', 'plat', 'cap', 'view', 'saved']

export function useDirectoryState(quickFilters) {
  const route = useRoute()
  const router = useRouter()
  const directoryQuery = ref('')
  const activeCategoryId = ref('all')
  const activeQuickFilter = ref('all')
  const activeCapability = ref('all')
  const sortMode = ref('default')
  const direction = ref('desc')
  const viewMode = ref('grid')
  const favoritesOnly = ref(false)
  const platforms = quickFilters.map(filter => filter.id)

  watch(() => route.query, query => {
    if (route.name !== 'home') return
    directoryQuery.value = typeof query.q === 'string' ? query.q : ''
    activeCategoryId.value = typeof query.cat === 'string' && query.cat ? query.cat : 'all'
    activeQuickFilter.value = allowed(query.plat, platforms, 'all')
    activeCapability.value = allowed(query.cap, CAPABILITY_FILTERS, 'all')
    sortMode.value = allowed(query.sort, sorts, 'default')
    direction.value = allowed(query.dir, ['asc', 'desc'], defaultDirection(sortMode.value))
    favoritesOnly.value = query.saved === '1'
    const preferred = allowed(readPreference(viewKey), views, 'grid')
    viewMode.value = allowed(query.view, views, preferred)
  }, { immediate: true })

  function changeView(view) {
    viewMode.value = view
    savePreference(viewKey, view)
  }

  function changeSort(sort) {
    if (sort === sortMode.value && sort !== 'default') {
      direction.value = direction.value === 'asc' ? 'desc' : 'asc'
    } else {
      sortMode.value = sort
      direction.value = defaultDirection(sort)
    }
  }

  function clearFilters() {
    directoryQuery.value = ''
    activeCategoryId.value = 'all'
    activeQuickFilter.value = 'all'
    activeCapability.value = 'all'
    favoritesOnly.value = false
    changeSort('default')
  }

  watch([directoryQuery, activeCategoryId, activeQuickFilter, activeCapability, sortMode, direction, viewMode, favoritesOnly], () => {
    if (route.name !== 'home') return
    const query = { ...route.query }
    for (const key of queryFields) delete query[key]
    if (directoryQuery.value) query.q = directoryQuery.value
    if (activeCategoryId.value !== 'all') query.cat = activeCategoryId.value
    if (activeQuickFilter.value !== 'all') query.plat = activeQuickFilter.value
    if (activeCapability.value !== 'all') query.cap = activeCapability.value
    if (favoritesOnly.value) query.saved = '1'
    if (sortMode.value !== 'default') {
      query.sort = sortMode.value
      query.dir = direction.value
    }
    if (viewMode.value !== 'grid' || route.query.view) query.view = viewMode.value
    if (queryFields.some(key => route.query[key] !== query[key])) router.replace({ query, hash: route.hash })
  })

  return { directoryQuery, activeCategoryId, activeQuickFilter, activeCapability, sortMode, direction,
    viewMode, favoritesOnly, changeView, changeSort, clearFilters }
}
