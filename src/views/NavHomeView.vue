<template>
  <!-- 锁定状态 -->
  <LockOverlay
    v-if="isLocked && !isUnlocked"
    :unlocking="unlocking"
    :error="unlockError"
    @unlock="handleUnlock"
  />

  <!-- 正常导航界面 -->
  <div v-else class="nav-layout" :class="{ compact: collapsed }">
    <!-- 左侧独立侧边栏 -->
    <NavSidebar
      :title="title"
      :categories="categories"
      :active-category-id="activeCategoryId"
      :highlight-category-id="favoritesOnly ? 'saved' : spyCategoryId"
      :collapsed="collapsed"
      @toggle-sidebar="toggleSidebar"
      @select-category="handleCategorySelect"
    />

    <!-- 右侧主内容区 -->
    <main id="main-content" class="main-content">
      <!-- 顶部聚合 Omnibox 搜索栏 -->
      <NavOmniSearch
        v-model="directoryQuery"
        :title="title"
        :categories="categories"
        :catalog-last-fetched-label="catalogLastFetchedLabel"
        :default-engine="defaultSearchEngine"
        :search-suggestions="searchSuggestions"
        @select-category="handleCategorySelect"
        @submit-search="submitDirectorySearch"
      />

      <!-- 核心内容滚动区 -->
      <div
        ref="contentAreaRef"
        class="content-scroll-area"
        :class="{ 'has-compare-drawer': compareEntries.length > 0 || Boolean(compareNotice) }"
        @pointermove="handleSpotlightMove"
        @pointerleave="resetSpotlight"
        @scroll.passive="resetSpotlight"
      >
        <!-- 加载中 -->
        <div v-if="loading" class="state-container">
          <div class="spinner"></div>
          <p>加载导航数据中...</p>
        </div>

        <!-- 错误提示 -->
        <div v-else-if="error" class="state-container error-state">
          <p>{{ error }}</p>
          <button @click="fetchCategories" class="retry-btn">重新加载</button>
        </div>

        <!-- 目录内容 -->
        <div v-else class="directory-container">
          <DirectoryToolbar
            v-model:active-category-id="activeCategoryId"
            v-model:active-quick-filter="activeQuickFilter"
            v-model:active-capability="activeCapability"
            v-model:favorites-only="favoritesOnly"
            :filtered-site-count="filteredSiteCount"
            :visible-category-count="visibleCategoryCount"
            :total-site-count="totalSitesCount"
            :pinned-count="pinnedKeys.length"
            :last-updated-label="catalogLastFetchedLabel"
            :categories="categories"
            :sort-mode="sortMode"
            :direction="direction"
            :view-mode="viewMode"
            :query="directoryQuery.trim()"
            :quick-filters="quickFilters"
            :capability-filters="capabilityFilters"
            @view="changeView"
            @sort="changeSort"
            @clear-query="directoryQuery = ''"
            @clear-pinned="clearAllPinned"
            @clear-filters="clearFilters"
          />
          <div v-if="directorySearchLoading || directorySearchError" role="status" class="search-result-hint">
            <span v-if="directorySearchLoading">正在准备搜索索引…</span>
            <button v-else @click="ensureDirectorySearchFactory().catch(() => {})">搜索索引加载失败，点击重试</button>
          </div>
          <div v-if="!filteredSiteCount && !directorySearchLoading && !directorySearchError" class="empty-state">
            <div class="empty-icon-wrap"><MdiIcon :path="mdiMagnify" :size="32" /></div>
            <h3>{{ favoritesOnly && !pinnedKeys.length ? '还没有收藏的工具' : '未找到匹配的工具' }}</h3>
            <p>{{ favoritesOnly && !pinnedKeys.length ? '点击项目旁的星标，即可保存到这里。' : '尝试调整搜索关键词或清除部分筛选条件' }}</p>
            <button class="clear-btn" @click="clearFilters">查看全部工具</button>
          </div>
          <div v-else class="directory-content" :class="{ 'with-preview': inlinePreview && previewVisible }" @keydown="moveSelection">
            <DirectoryMatrix
              v-if="viewMode === 'matrix'"
              :sections="displayedCategories"
              :sort="sortMode"
              :direction="direction"
              :width="directoryWidth"
              :mounted="isBatchMounted"
              :compare-keys="compareSelection"
              :selected-key="previewVisible ? selectedRow.key : selectedKey"
              @ready="observeBatches"
              @sort="changeSort"
              @select="selectRow"
              @compare="toggleCompare"
              @mount-next="mountNextBatch"
            />
            <div v-else class="sections" :class="{ 'list-mode': viewMode === 'list' }">
              <section v-for="(category, categoryIndex) in displayedCategories" :key="category.id"
                :id="'category-' + category.id" class="category-section">
                <div class="category-section-header">
                  <MdiIcon :path="categoryIconPath(category.id)" :size="18" />
                  <h2>{{ category.name }}</h2>
                  <span class="cat-counter">{{ category.sites.length }}</span>
                  <span v-if="viewMode === 'list' && inlinePreview && categoryIndex === 0" class="preview-toggle">
                    <button @click="previewOpen = !previewOpen">{{ previewOpen ? '收起预览' : '显示预览' }}</button>
                  </span>
                </div>
                <div class="site-batches">
                  <div v-for="batch in category.batches" :key="batch.start" class="site-batch"
                    :data-batch-key="getBatchKey(category.id, batch.start)" @keydown.tab="mountNextBatch(category.id, batch.start)">
                    <div v-if="isBatchMounted(category.id, batch.start, categoryIndex)" class="sites-container">
                      <template v-if="viewMode === 'grid'">
                        <SiteCard v-for="row in batch.sites" :key="row.key" :data-entry="row.key"
                          :site="row.site" :category="row.category" :merged="category.merged"
                          :is-pinned="isPinned(row.key)" :is-compare-selected="compareSelection.includes(row.key)"
                          :search-query="directoryQuery" :search-match-label="row.match ? '匹配: ' + row.match : ''"
                          :catalog-info="row.info" :update-info="getUpdateInfo(row.site)"
                          @open-details="openProductDetails" @toggle-pin="togglePin" @toggle-compare="toggleCompare" />
                      </template>
                      <template v-else>
                        <DirectoryRow v-for="row in batch.sites" :key="row.key" :row="row" :merged="category.merged"
                          :selected="Boolean(previewVisible && selectedRow.key === row.key)"
                          :compared="compareSelection.includes(row.key)" :pinned="isPinned(row.key)"
                          @select="selectRow(row)" @details="openProductDetails(row.site, row.category)"
                          @pin="togglePin(row.key)" @compare="toggleCompare(row.category, row.site)" />
                      </template>
                    </div>
                    <div v-else class="sites-placeholder" :style="{ height: placeholderHeight(batch) + 'px' }" aria-hidden="true"></div>
                  </div>
                </div>
              </section>
            </div>
            <DirectoryPreview v-if="previewVisible" :key="inlinePreview ? 'inline' : 'overlay'" :row="selectedRow"
              :inline="inlinePreview" :column="evidenceColumn" :notice="compareNotice" :pinned="isPinned(selectedRow.key)"
              :compared="compareSelection.includes(selectedRow.key)"
              @close="closePreview" @pin="togglePin(selectedRow.key)" @compare="toggleCompare(selectedRow.category, selectedRow.site)"
              @details="openProductDetails(selectedRow.site, selectedRow.category)" />
          </div>

          <!-- 备案信息与信任声明底部：放在滚动区内，随目录一起滚动，
               对比抽屉展开时由滚动区底部余量保证可见 -->
          <footer class="icp-footer">
            <div class="footer-links-row">
              <router-link to="/about">关于本站</router-link>
              <span class="sep">·</span>
              <router-link to="/privacy">隐私政策</router-link>
              <span class="sep">·</span>
              <router-link to="/updates">更新动态</router-link>
              <span class="sep">·</span>
              <a href="https://github.com/pyiy/Agent-Nav" target="_blank" rel="noopener noreferrer">GitHub 仓库</a>
              <span class="sep">·</span>
              <a href="https://github.com/pyiy/Agent-Nav/issues" target="_blank" rel="noopener noreferrer">反馈建议</a>
              <span v-if="icpNumber" class="sep">·</span>
              <a v-if="icpNumber" href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
                {{ icpNumber }}
              </a>
            </div>
          </footer>
        </div>
      </div>

      <!-- 浮动多工具对比抽屉 -->
      <CompareDrawer
        v-if="compareEntries.length || compareNotice"
        :compare-entries="compareEntries"
        :notice="compareNotice"
        @remove-compare="removeCompare"
        @clear-compare="clearCompare"
      />
    </main>
  </div>
</template>

<script>
// Keep resolved chunks across detail-page round trips so placeholders and real rows
// have consistent geometry when restoring the directory scroll position.
import { defineAsyncComponent } from 'vue'
const DirectoryRow = defineAsyncComponent(() => import('@/components/nav/DirectoryRow.vue'))
const DirectoryMatrix = defineAsyncComponent(() => import('@/components/nav/DirectoryMatrix.vue'))
const DirectoryPreview = defineAsyncComponent(() => import('@/components/nav/DirectoryPreview.vue'))
const CompareDrawer = defineAsyncComponent(() => import('@/components/nav/CompareDrawer.vue'))
</script>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { mdiApple, mdiCellphone, mdiMicrosoftWindows, mdiWeb, mdiMagnify } from '@mdi/js'
import { useNavigation } from '@/apis/useNavigation.js'
import { useRepositoryCatalog } from '@/apis/useRepositoryCatalog.js'
import { usePinnedFavorites } from '@/composables/usePinnedFavorites.js'
import {
  CAPABILITY_FILTERS,
  getRepositoryForSite,
  getSiteCapabilities,
  getSiteMobileSupport,
  getSitePlatforms,
  getSiteShortDescription,
  readCompareKeys,
  toggleCompareKey,
  writeCompareKeys,
} from '@/utils/catalogHelpers.js'
import { formatIsoDate } from '@/utils/formatDate.js'
import { categoryIconPath } from '@/utils/categoryIcons.js'
import { directorySections, readPreference, savePreference, DIRECTORY_BATCH_SIZE, estimateBatchHeight, getSectionsWithinPreloadRange, shouldBuildDirectorySearch } from '@/utils/homepageHelpers.js'
import { createCardSpotlightController } from '@/utils/cardSpotlight.js'
import MdiIcon from '@/components/common/MdiIcon.vue'

// 导入重构拆分后的独立子组件
import NavSidebar from '@/components/nav/NavSidebar.vue'
import NavOmniSearch from '@/components/nav/NavOmniSearch.vue'
import DirectoryToolbar from '@/components/nav/DirectoryToolbar.vue'
import { useDirectoryState } from '@/composables/useDirectoryState.js'
import { capabilityEvidence } from '@/utils/capabilityPatterns.js'
import SiteCard from '@/components/nav/SiteCard.vue'
import LockOverlay from '@/components/nav/LockOverlay.vue'

// 路由与 API
const route = useRoute()
const router = useRouter()
const { categories, title, icpNumber, defaultSearchEngine, loading, error, fetchCategories } = useNavigation()
const { lastFetchedAt: catalogLastFetchedAt, fetchRepositoryIndex, getRepositoryRecord } = useRepositoryCatalog()
const { pinnedKeys, isPinned, togglePin, clearAllPinned } = usePinnedFavorites()

// 静态常量定义
const quickFilters = [
  { id: 'all', label: '全部' },
  { id: 'mac', label: 'macOS', icon: mdiApple },
  { id: 'win', label: 'Windows', icon: mdiMicrosoftWindows },
  { id: 'web', label: 'Web/云端', icon: mdiWeb },
  { id: 'mobile', label: '移动端支持', icon: mdiCellphone },
]

const capabilityFilters = CAPABILITY_FILTERS
const { directoryQuery, activeCategoryId, activeQuickFilter, activeCapability, sortMode, direction,
  viewMode, favoritesOnly, changeView, changeSort, clearFilters } = useDirectoryState(quickFilters)
const contentAreaRef = ref(null)
const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
const { handlePointerMove: handleSpotlightMove, reset: resetSpotlight } = createCardSpotlightController({
  requestFrame: (callback) => requestAnimationFrame(callback),
  cancelFrame: (frame) => cancelAnimationFrame(frame),
  prefersReducedMotion: () => reducedMotion?.matches ?? false,
})
const compareSelection = ref(readCompareKeys())
const compareNotice = ref('')
let compareNoticeTimer = null

// Lazy batches preserve category anchors and all result counts without mounting
// a 202-card category at once. Loaded batches stay mounted until results change.
const getInitialDirectoryWidth = () => {
  if (typeof window === 'undefined') return 1380
  const viewport = window.innerWidth
  const sidebar = viewMode.value === 'grid' ? 226 : 72
  const available = viewport > 1024 ? viewport - sidebar - 63 : viewport - (viewport <= 640 ? 24 : 32)
  return Math.max(280, Math.min(1380, available))
}

const mountedBatchKeys = shallowRef(new Set())
const renderAllBatches = ref(typeof IntersectionObserver === 'undefined')
const directoryWidth = ref(getInitialDirectoryWidth())
let batchObserver = null
let controlsObserver = null
let contentResizeObserver = null
let observedContentArea = null
const batchPreloadMargin = 600
const getBatchKey = (categoryId, start) => `${categoryId}:${start}`
const isBatchMounted = (categoryId, start, categoryIndex) =>
  renderAllBatches.value || (categoryIndex === 0 && start === 0) || mountedBatchKeys.value.has(getBatchKey(categoryId, start))

const mountNextBatch = (categoryId, start) => {
  const nextStart = start + DIRECTORY_BATCH_SIZE
  const category = displayedCategories.value.find((item) => item.id === categoryId)
  if (nextStart >= (category?.sites.length || 0)) return
  const key = getBatchKey(categoryId, nextStart)
  if (!mountedBatchKeys.value.has(key)) mountedBatchKeys.value = new Set([...mountedBatchKeys.value, key])
}

const placeholderHeight = (batch) => estimateBatchHeight({
  count: batch.sites.length,
  width: directoryWidth.value - (inlinePreview.value && previewVisible.value ? 336 : 0),
  viewMode: viewMode.value,
})

const observeBatches = () => {
  batchObserver?.disconnect()
  const contentArea = contentAreaRef.value
  if (!contentArea || renderAllBatches.value) return

  // Desktop scrolls inside the content area; mobile scrolls the document.
  const root = getComputedStyle(contentArea).overflowY === 'visible' ? null : contentArea
  const rootBounds = root?.getBoundingClientRect() ?? { top: 0, bottom: document.documentElement.clientHeight }
  const batches = Array.from(contentArea.querySelectorAll('.site-batch'), (element) => ({
    element,
    id: element.dataset.batchKey,
  })).filter(({ element, id }) => !mountedBatchKeys.value.has(id) && !element.querySelector('.sites-container'))

  const nearby = getSectionsWithinPreloadRange(batches.map(({ element, id }) => {
    const { top, bottom } = element.getBoundingClientRect()
    return { id, top, bottom }
  }), rootBounds, batchPreloadMargin)
  if (nearby.length) mountedBatchKeys.value = new Set([...mountedBatchKeys.value, ...nearby.map(({ id }) => id)])

  batchObserver = new IntersectionObserver((entries, observer) => {
    const next = new Set(mountedBatchKeys.value)
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      next.add(entry.target.dataset.batchKey)
      observer.unobserve(entry.target)
    }
    if (next.size !== mountedBatchKeys.value.size) mountedBatchKeys.value = next
  }, { root, rootMargin: `${batchPreloadMargin}px 0px` })
  for (const { element, id } of batches) {
    if (!mountedBatchKeys.value.has(id)) batchObserver.observe(element)
  }
}

// The lock overlay can replace the scroll area after mount; bind to the actual
// element rather than only in onMounted. Also rebind when desktop/mobile resizes.
watch(contentAreaRef, (element) => {
  observedContentArea?.removeEventListener('scroll', scheduleScrollSpy)
  contentResizeObserver?.disconnect()
  observedContentArea = element
  if (!element) return
  element.addEventListener('scroll', scheduleScrollSpy, { passive: true })
  if (typeof ResizeObserver !== 'undefined') {
    contentResizeObserver = new ResizeObserver(([entry]) => {
      directoryWidth.value = Math.min(1380, entry.contentRect.width)
    })
    contentResizeObserver.observe(element)
  } else {
    const style = getComputedStyle(element)
    directoryWidth.value = Math.min(1380, element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight))
  }
}, { flush: 'post' })

// 锁定状态
const isLocked = ref(import.meta.env.VITE_OPEN_LOCK === 'true')
const isUnlocked = ref(false)
const unlocking = ref(false)
const unlockError = ref('')

const searchAliases = {
  macOS: ['mac', 'darwin', 'apple', 'osx'],
  Windows: ['win', 'win10', 'win11', 'exe'],
  Android: ['apk', '安卓'],
  iOS: ['iphone', 'ipad', '苹果手机'],
  Web: ['webui', '网页', 'browser', 'pwa'],
}

const platformSearchLabels = {
  macos: 'macOS',
  windows: 'Windows',
  android: 'Android',
  ios: 'iOS',
  web: 'Web',
}

// 辅助方法 (委托给 catalogHelpers 单一事实来源)
const getProductKey = (category, site) => `${category?.id || 'unknown'}:${site.id}`

const catalogInfoCache = new WeakMap()
const updateInfoCache = new WeakMap()
const getSiteCatalogInfo = (site) => {
  if (!site) return null
  const version = catalogLastFetchedAt.value
  const cached = catalogInfoCache.get(site)
  if (cached?.version === version) return cached.value
  const repo = getRepositoryForSite(site)
  const value = repo ? getRepositoryRecord(repo) : null
  catalogInfoCache.set(site, { version, value })
  return value
}

const getUpdateInfo = (site) => {
  if (!site) return { state: 'unavailable' }
  const version = catalogLastFetchedAt.value
  const cached = updateInfoCache.get(site)
  if (cached?.version === version) return cached.value
  const info = getSiteCatalogInfo(site)
  const value = info?.pushedAt
    ? { state: 'ready', pushedAt: info.pushedAt }
    : { state: getRepositoryForSite(site) ? 'ready' : 'unavailable' }
  updateInfoCache.set(site, { version, value })
  return value
}

const matchesQuickFilter = (site) => {
  if (activeQuickFilter.value === 'all') return true
  const catalogInfo = getSiteCatalogInfo(site)
  const platforms = getSitePlatforms(site, catalogInfo)
  if (activeQuickFilter.value === 'mobile') {
    const mobile = getSiteMobileSupport(site, catalogInfo)
    return ['ios', 'android', 'remoteControl'].some(key => mobile[key]?.status === 'supported')
  }
  const target = activeQuickFilter.value === 'mac' ? 'macos' : activeQuickFilter.value === 'win' ? 'windows' : activeQuickFilter.value
  return platforms.includes(target)
}

// 站内检索索引：无查询/能力筛选时不创建 Fuse，保持目录首屏轻量。
const needsDirectorySearch = computed(() =>
  shouldBuildDirectorySearch({ query: directoryQuery.value, capability: activeCapability.value })
)

const searchableSites = computed(() => {
  if (!needsDirectorySearch.value) return []

  return categories.value.flatMap((category) =>
    (category.sites || []).map((site) => {
      const catalogInfo = getSiteCatalogInfo(site)
      const platforms = getSitePlatforms(site, catalogInfo)
      const mobileSupport = getSiteMobileSupport(site, catalogInfo)
      const capabilities = getSiteCapabilities(site, catalogInfo)
      const platformAliases = Object.entries(searchAliases)
        .filter(([, aliases]) => aliases.some((alias) => platforms.includes(alias)))
        .map(([alias]) => alias)

      return {
        categoryId: String(category.id),
        id: site.id,
        key: getProductKey(category, site),
        name: site.name,
        description: getSiteShortDescription(site, catalogInfo),
        features: site.features || catalogInfo?.features || [],
        category: category.name,
        platforms: platforms.map((platform) => platformSearchLabels[platform] || platform),
        capabilities,
        language: catalogInfo?.language || '',
        topics: catalogInfo?.topics || [],
        searchText: [
          site.url,
          site.githubRepo,
          site.tag,
          catalogInfo?.detailedDescription,
          ...platformAliases,
          mobileSupport.ios?.status === 'supported' ? 'iOS APP iPhone' : '',
          mobileSupport.android?.status === 'supported' ? 'Android APP 安卓' : '',
          mobileSupport.remoteControl?.status === 'supported' ? '手机远控 移动端 远程控制' : '',
        ].filter(Boolean).join(' '),
        site,
        categoryData: category,
      }
    })
  )
})

// 分类状态改用切片并按批挂载后，筛选/排序/搜索结果变化时重置已挂载批次。
// createDirectorySearch 仍按需加载：只有出现文字查询或能力筛选时才下载搜索模块。
const directorySearchFactory = shallowRef(null)
const directorySearchLoading = ref(false)
const directorySearchError = ref('')
let directorySearchPromise = null

const ensureDirectorySearchFactory = () => {
  if (directorySearchFactory.value) return Promise.resolve(directorySearchFactory.value)
  if (!directorySearchPromise) {
    directorySearchLoading.value = true
    directorySearchError.value = ''
    directorySearchPromise = import('@/utils/directorySearch.js')
      .then((module) => {
        directorySearchFactory.value = module.createDirectorySearch
        return directorySearchFactory.value
      })
      .catch((error) => {
        directorySearchError.value = error?.message || '搜索模块加载失败'
        throw error
      })
      .finally(() => {
        directorySearchLoading.value = false
        directorySearchPromise = null
      })
  }
  return directorySearchPromise
}

const directorySearchIndex = computed(() => {
  if (!needsDirectorySearch.value || !directorySearchFactory.value) return null
  return directorySearchFactory.value(searchableSites.value)
})

const directorySearchRank = computed(() => {
  if (!needsDirectorySearch.value) return new Map()
  // Keep the previous page visible until the lazy search module lands.
  if (!directorySearchIndex.value) return new Map()
  const results = directorySearchIndex.value.search(directoryQuery.value, {
    category:
      activeCategoryId.value === 'all'
        ? ''
        : categories.value.find((c) => String(c.id) === String(activeCategoryId.value))?.name,
    capability: activeCapability.value === 'all' ? '' : activeCapability.value,
    platform: activeQuickFilter.value === 'all' ? '' : activeQuickFilter.value,
  })
  return new Map(results.map((result, index) => [result.item.key, { ...result, index }]))
})

const searchSuggestions = computed(() => {
  if (!directoryQuery.value.trim() || !directorySearchRank.value.size) return []
  return [...directorySearchRank.value.values()]
    .sort((a, b) => a.index - b.index)
    .slice(0, 6)
    .map(({ item }) => ({
      key: item.key,
      name: item.name,
      categoryName: item.category,
      site: item.site,
      category: item.categoryData,
    }))
})

const submitDirectorySearch = async ({ query, externalUrl } = {}) => {
  const nextQuery = String(query || directoryQuery.value || '').trim()
  if (!nextQuery) return
  directoryQuery.value = nextQuery
  await ensureDirectorySearchFactory().catch(() => {})
  await nextTick()
  if (!directorySearchRank.value.size && externalUrl) {
    window.open(externalUrl, '_blank', 'noopener,noreferrer')
    return
  }
  contentAreaRef.value?.scrollTo({ top: 0, behavior: 'smooth' })
  if (window.innerWidth <= 1024) window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Use the original category key even when results from several sections are interleaved.
const directoryRows = computed(() => categories.value.flatMap(category => category.sites.map(site => {
  const info = getSiteCatalogInfo(site)
  const repo = getRepositoryForSite(site)
  const repoUrl = repo ? 'https://github.com/' + repo : ''
  const sameLink = repoUrl && site.url.replace(/\/$/, '').toLowerCase() === repoUrl.toLowerCase()
  let evidence
  return {
    key: getProductKey(category, site), site, category, info, repoUrl,
    homepage: sameLink ? '' : site.url,
    platforms: info?.platforms?.length ? info.platforms : site.platforms || [],
    mobileSupport: getSiteMobileSupport(site, info),
    get evidence() {
      return evidence ??= capabilityEvidence(site, info || {})
    },
  }
})))

const displayedCategories = computed(() => {
  const rank = directorySearchRank.value
  const searching = needsDirectorySearch.value && directorySearchFactory.value
  const rows = []
  for (const row of directoryRows.value) {
    if (activeCategoryId.value !== 'all' && row.category.id !== activeCategoryId.value) continue
    if (favoritesOnly.value && !isPinned(row.key)) continue
    if (!matchesQuickFilter(row.site)) continue
    const hit = rank.get(row.key)
    if (searching && !hit) continue
    // Avoid evaluating evidence getters when browsing the default grid.
    rows.push(hit ? { ...row, rank: hit.index, match: hit.matchedField } : row)
  }
  return directorySections(rows, {
    sort: sortMode.value, direction: direction.value, query: directoryQuery.value, category: activeCategoryId.value,
  })
})
const visibleRows = computed(() => displayedCategories.value.flatMap(section => section.sites))
const filteredSiteCount = computed(() => visibleRows.value.length)
const totalSitesCount = computed(() => directoryRows.value.length)
const visibleCategoryCount = computed(() => new Set(visibleRows.value.map(row => row.category.id)).size)
const compareEntries = computed(() => compareSelection.value.map(key => directoryRows.value.find(row => row.key === key)).filter(Boolean))

const showCompareNotice = (message) => {
  compareNotice.value = message
  if (compareNoticeTimer) clearTimeout(compareNoticeTimer)
  compareNoticeTimer = setTimeout(() => {
    compareNotice.value = ''
  }, 3200)
}


const toggleCompare = (category, site) => {
  const key = getProductKey(category, site)
  const res = toggleCompareKey(compareSelection.value, key)
  compareSelection.value = res.keys
  if (res.limitReached) {
    showCompareNotice('最多同时对比 4 个工具，请先移除部分后再添加')
  }
}

const removeCompare = (key) => {
  compareSelection.value = compareSelection.value.filter((k) => k !== key)
  writeCompareKeys(compareSelection.value)
}

const clearCompare = () => {
  compareSelection.value = []
  writeCompareKeys([])
  compareNotice.value = ''
}

const scrollToCategoryAnchor = async (categoryId) => {
  await nextTick()
  if (categoryId && categoryId !== 'all') {
    const el = document.getElementById(`category-${categoryId}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}

const handleCategorySelect = async (categoryId) => {
  favoritesOnly.value = false
  activeCategoryId.value = String(categoryId)
  await scrollToCategoryAnchor(activeCategoryId.value)
}

// 年鉴目录跟随（Scroll-spy）：滚动阅读时，侧栏高亮当前章节，像书的目录页
const spyCategoryId = ref('all')
let spyRafId = 0

const computeScrollSpy = () => {
  // 分类筛选激活时只有一个章节，跟随筛选状态即可
  if (activeCategoryId.value !== 'all') {
    spyCategoryId.value = activeCategoryId.value
    return
  }
  if (displayedCategories.value[0]?.merged) {
    spyCategoryId.value = 'all'
    return
  }
  const root = contentAreaRef.value
  if (!root) return
  const sections = root.querySelectorAll('.category-section')
  if (!sections.length) return
  const rootTop = root.getBoundingClientRect().top
  // 探测线放在吸顶章节头下方：章节头跨过这条线即视为进入本章
  const probe = 96
  let current = 'all'
  for (const section of sections) {
    if (section.getBoundingClientRect().top - rootTop <= probe) {
      current = section.id.replace('category-', '')
    } else {
      break
    }
  }
  spyCategoryId.value = current
}

const scheduleScrollSpy = () => {
  if (spyRafId) return
  spyRafId = requestAnimationFrame(() => {
    spyRafId = 0
    computeScrollSpy()
  })
}

const wideScreen = window.matchMedia('(min-width: 1280px)')
const isWide = ref(wideScreen.matches)
const inlinePreview = computed(() => viewMode.value === 'list' && isWide.value)
const previewOpen = ref(inlinePreview.value)
const selectedKey = ref('')
const selectedRow = computed(() => visibleRows.value.find(row => row.key === selectedKey.value) || visibleRows.value[0])
const evidenceColumn = ref('')
const previewVisible = computed(() => viewMode.value !== 'grid' && previewOpen.value && selectedRow.value)
const sideMode = computed(() => viewMode.value === 'grid' ? 'grid' : 'dense')
const collapsed = ref(false)
watch(sideMode, mode => {
  collapsed.value = readPreference('nav_sidebar_' + mode, mode === 'grid' ? 'open' : 'closed') === 'closed'
}, { immediate: true })
function toggleSidebar() {
  collapsed.value = !collapsed.value
  savePreference('nav_sidebar_' + sideMode.value, collapsed.value ? 'closed' : 'open')
}
function updateScreen() {
  isWide.value = wideScreen.matches
}
watch([viewMode, isWide], () => {
  resetSpotlight()
  evidenceColumn.value = ''
  previewOpen.value = inlinePreview.value
  nextTick(observeBatches)
})
function selectRow(row, column = '') {
  selectedKey.value = row.key
  evidenceColumn.value = column
  previewOpen.value = true
}
function closePreview() {
  if (inlinePreview.value && document.activeElement?.closest('.preview')) {
    rowElement(selectedRow.value.key)?.querySelector('[data-select]')?.focus({ preventScroll: true })
  }
  previewOpen.value = false
  evidenceColumn.value = ''
}
function handleEscape(event) {
  if (event.defaultPrevented || event.key !== 'Escape' || !inlinePreview.value || !previewOpen.value) return
  if (document.querySelector('dialog[open], [role="dialog"]') || event.target.closest('input,select,textarea')) return
  closePreview()
}
function mountRow(key) {
  for (const section of displayedCategories.value) {
    const index = section.sites.findIndex(row => row.key === key)
    if (index < 0) continue
    const start = index - index % DIRECTORY_BATCH_SIZE
    mountedBatchKeys.value = new Set([...mountedBatchKeys.value, getBatchKey(section.id, start)])
    return
  }
}
function rowElement(key) {
  return contentAreaRef.value?.querySelector('[data-entry="' + CSS.escape(key) + '"]')
}
async function moveSelection(event) {
  if (viewMode.value === 'grid' || !['ArrowUp', 'ArrowDown'].includes(event.key) || !event.target.closest('[data-entry]')) return
  event.preventDefault()
  const key = event.target.closest('[data-entry]').dataset.entry
  const current = visibleRows.value.findIndex(row => row.key === key)
  const row = visibleRows.value[current + (event.key === 'ArrowUp' ? -1 : 1)]
  if (!row) return
  selectedKey.value = row.key
  if (inlinePreview.value) selectRow(row)
  mountRow(row.key)
  await nextTick()
  const el = rowElement(row.key)
  el?.querySelector('[data-select]')?.focus({ preventScroll: true })
  el?.scrollIntoView({ block: 'nearest' })
}

const openProductDetails = (site, category) => {
  const key = getProductKey(category, site)
  const row = rowElement(key)
  const directoryPosition = {
    key, top: row?.getBoundingClientRect().top, preview: Boolean(previewVisible.value),
    scroll: contentAreaRef.value?.scrollTop || window.scrollY,
  }
  window.history.replaceState({ ...window.history.state, directoryPosition }, '')
  router.push({ name: 'product-detail', params: { categoryId: category.id, siteId: site.id } })
}

async function restorePosition(position) {
  selectedKey.value = position.key
  previewOpen.value = position.preview && inlinePreview.value
  await nextTick()
  mountRow(position.key)
  await nextTick()
  // Wait for async view chunks on a hard reload, and for ResizeObserver to
  // measure the available column width before correcting the saved anchor.
  if (!rowElement(position.key) && viewMode.value !== 'grid') {
    const view = viewMode.value === 'matrix' ? import('@/components/nav/DirectoryMatrix.vue') : import('@/components/nav/DirectoryRow.vue')
    await view
  }
  await new Promise(resolve => requestAnimationFrame(resolve))
  const area = contentAreaRef.value
  if (!area) return
  const scroller = getComputedStyle(area).overflowY === 'visible' ? window : area
  const row = rowElement(position.key)
  const scrollTop = scroller === window ? window.scrollY : area.scrollTop
  const top = row && position.top != null ? scrollTop + row.getBoundingClientRect().top - position.top : position.scroll
  scroller.scrollTo({ top, behavior: 'instant' })
  observeBatches()
  row?.querySelector('[data-select], [role="button"]')?.focus({ preventScroll: true })
}

const catalogLastFetchedLabel = computed(() => formatIsoDate(catalogLastFetchedAt.value))

// 密码解锁逻辑
const handleUnlock = async (pwd) => {
  unlocking.value = true
  unlockError.value = ''
  try {
    const res = await fetch('/api/verify-lock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pwd }),
    })
    const data = await res.json()
    if (data.valid) {
      isUnlocked.value = true
    } else {
      unlockError.value = '密码错误，请重试'
    }
  } catch {
    unlockError.value = '验证服务暂时不可用'
  } finally {
    unlocking.value = false
  }
}

// 同步锁定状态到全局标记，供 GlobalCommandPalette 阻断交互
watch(
  [isLocked, isUnlocked],
  ([locked, unlocked]) => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.appLocked = locked && !unlocked ? 'true' : ''
    }
  },
  { immediate: true }
)

watch([activeCategoryId, activeQuickFilter, activeCapability, favoritesOnly, directoryQuery, sortMode, direction], () => {
  selectedKey.value = ''
  evidenceColumn.value = ''
  if (!inlinePreview.value) closePreview()
  contentAreaRef.value?.scrollTo({ top: 0, behavior: 'instant' })
  if (window.innerWidth <= 1024) window.scrollTo({ top: 0, behavior: 'instant' })
})

// 筛选状态变化后，目录跟随立即回到筛选分类；布局重排（排序/搜索）后重新计算
watch(activeCategoryId, (categoryId) => {
  spyCategoryId.value = categoryId
  nextTick(computeScrollSpy)
})

watch(needsDirectorySearch, (needs) => {
  if (needs && !directorySearchFactory.value) {
    ensureDirectorySearchFactory().catch((error) => console.error('无法加载站内搜索', error))
  }
}, { immediate: true })

watch(displayedCategories, () => {
  mountedBatchKeys.value = new Set()
  resetSpotlight()
  nextTick(computeScrollSpy)
})

watch([displayedCategories, loading, contentAreaRef, directoryWidth, previewVisible], observeBatches, { flush: 'post' })

watch([contentAreaRef, loading], ([area]) => {
  controlsObserver?.disconnect()
  const controls = area?.querySelector('.controls')
  if (!controls || typeof ResizeObserver === 'undefined') return
  controlsObserver = new ResizeObserver(() => {
    const offset = controls.offsetHeight + (parseFloat(getComputedStyle(controls).top) || 0)
    area.style.setProperty('--sticky-offset', offset + 'px')
  })
  controlsObserver.observe(controls)
}, { flush: 'post' })

onMounted(async () => {
  compareSelection.value = readCompareKeys()
  // Category content is what the page renders; star counts and update badges are
  // decoration. Awaiting the catalog here delayed first paint on a 168KB(gzip) fetch,
  // so it now streams in and re-renders through the computed index when it lands.
  wideScreen.addEventListener('change', updateScreen)
  document.addEventListener('keydown', handleEscape)
  const position = window.history.state?.directoryPosition
  if (position) window.history.replaceState({ ...window.history.state, directoryPosition: null }, '')
  const indexReady = fetchRepositoryIndex()
  await fetchCategories()
  if (position) {
    await Promise.allSettled([indexReady, directorySearchPromise])
    await restorePosition(position)
    return
  }
  if (activeCategoryId.value !== 'all') {
    await scrollToCategoryAnchor(activeCategoryId.value)
  } else if (route.hash && route.hash.startsWith('#category-')) {
    await nextTick()
    const target = document.getElementById(route.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  nextTick(computeScrollSpy)
})

onUnmounted(() => {
  wideScreen.removeEventListener('change', updateScreen)
  document.removeEventListener('keydown', handleEscape)
  controlsObserver?.disconnect()
  resetSpotlight()
  if (compareNoticeTimer) clearTimeout(compareNoticeTimer)
  if (spyRafId) cancelAnimationFrame(spyRafId)
  batchObserver?.disconnect()
  contentResizeObserver?.disconnect()
  observedContentArea?.removeEventListener('scroll', scheduleScrollSpy)
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.appLocked = ''
  }
})
</script>

<style scoped>
.nav-layout {
  --compare-drawer-clearance: 0px;
  --sticky-offset: 54px;
  display: flex;
  min-height: 100vh;
  background: var(--color-background-soft);
}

.nav-layout.compact { --compare-left: 96px; }

.main-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.content-scroll-area {
  flex: 1;
  overflow-y: auto;
  padding: 0 24px 48px;
  scrollbar-gutter: stable;
  overflow-anchor: none;
}

.content-scroll-area.has-compare-drawer {
  padding-bottom: var(--compare-drawer-clearance);
}

.directory-container {
  max-width: 1380px;
  margin: 0 auto;
}

.state-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  color: var(--color-text-meta);
}

.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid var(--color-accent-ring);
  border-top-color: var(--color-accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 16px;
}

.retry-btn, .clear-btn {
  margin-top: 16px;
  padding: 8px 18px;
  border-radius: 8px;
  border: none;
  background: var(--color-accent-fill);
  color: var(--color-on-primary);
  font-weight: 600;
  cursor: pointer;
}

.search-result-hint {
  padding: 10px 16px;
  background: var(--color-accent-bg);
  border: 1px solid var(--color-accent-border);
  border-radius: var(--radius-md);
  margin-bottom: 20px;
  color: var(--color-accent-strong);
  font-size: var(--text-caption);
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: var(--color-background);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-lg);
  margin: 20px 0;
}

.empty-icon-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: var(--radius-lg);
  background: var(--color-background-soft);
  color: var(--color-text-subtle);
  margin-bottom: 14px;
  border: 1px solid var(--color-border);
}

.directory-content { display: grid; grid-template-columns: minmax(0, 1fr); align-items: start; gap: 16px; }
.directory-content.with-preview { grid-template-columns: minmax(0, 1fr) 320px; }
.category-section { margin-bottom: 20px; scroll-margin-top: var(--sticky-offset); }
.category-section-header {
  position: sticky;
  top: var(--sticky-offset);
  z-index: 10;
  display: flex;
  gap: 8px;
  align-items: center;
  height: 44px;
  background: var(--color-background-soft);
  color: var(--color-heading);
}
.category-section-header h2 { font-size: var(--text-title-md); font-weight: 600; }
.category-section-header :deep(svg) { color: var(--color-accent); }
.cat-counter { font-size: var(--text-caption); color: var(--color-text-meta); font-variant-numeric: tabular-nums; }
.preview-toggle { margin-left: auto; }
.preview-toggle button { color: var(--color-accent); cursor: pointer; font-size: var(--text-caption); background: transparent; border: 0; }
.sites-container, .site-batches { display: grid; gap: 16px; grid-template-columns: minmax(0, 1fr); }
.sites-container { grid-template-columns: repeat(auto-fill, minmax(min(100%, 312px), 1fr)); }
.list-mode .sites-container, .list-mode .site-batches { display: block; }
.list-mode .site-batches { background: var(--color-background); border: 1px solid var(--color-border); border-radius: var(--radius-lg); overflow: clip; container-type: inline-size; }
.directory-content :deep([data-entry]) { scroll-margin-block: calc(var(--sticky-offset) + 50px) 80px; }
.icp-footer {
  text-align: center;
  padding: 16px 12px;
  font-size: 12.5px;
  color: var(--color-text-subtle);
  border-top: 1px solid var(--color-border);
  background: var(--color-background);
}

.footer-links-row {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
}

.footer-links-row .sep {
  opacity: 0.35;
}

.icp-footer a {
  color: inherit;
  text-decoration: none;
  transition: color 0.15s ease;
}

.icp-footer a:hover {
  color: var(--color-accent);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 1024px) {
  .nav-layout {
    display: block;
    width: 100%;
    min-height: 100vh;
  }

  /* 移动端顶栏（omni-header）自身吸顶，章节头回归静态书页标题 */
  .category-section-header {
    position: static;
  }

  .main-content {
    width: 100%;
    min-width: 0;
    height: auto;
    min-height: 100vh;
    overflow: visible;
    display: block;
  }

  .content-scroll-area {
    overflow: visible;
    height: auto;
    padding: 0 16px 32px;
  }
  .content-scroll-area.has-compare-drawer {
    padding-bottom: var(--compare-drawer-clearance);
  }
}

@media (max-width: 640px) {
  .content-scroll-area {
    padding: 0 12px calc(24px + env(safe-area-inset-bottom, 0px));
  }
  .content-scroll-area.has-compare-drawer {
    padding-bottom: calc(var(--compare-drawer-clearance) + 20px + env(safe-area-inset-bottom, 0px));
  }
  .sites-container {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .site-batches { gap: 12px; }
  .category-section-header { height: 38px; }
  .category-section-header h2 { font-size: var(--text-body-lg); }
}
</style>
