<template>
  <!-- 锁定状态 -->
  <LockOverlay
    v-if="isLocked && !isUnlocked"
    :unlocking="unlocking"
    :error="unlockError"
    @unlock="handleUnlock"
  />

  <!-- 正常导航界面 -->
  <div v-else class="nav-layout">
    <!-- 左侧独立侧边栏 -->
    <NavSidebar
      :title="title"
      :categories="categories"
      :active-category-id="activeCategoryId"
      :highlight-category-id="spyCategoryId"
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
        @select-category="handleCategorySelect"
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
          <!-- 筛选与控制工具条 -->
          <DirectoryToolbar
            :filtered-site-count="filteredSiteCount"
            :visible-category-count="visibleCategoryCount"
            :total-site-count="totalSitesCount"
            :last-updated-label="catalogLastFetchedLabel"
            :edition-date="catalogLastFetchedLabel"
            :categories="categories"
            v-model:active-category-id="activeCategoryId"
            v-model:active-quick-filter="activeQuickFilter"
            v-model:active-capability="activeCapability"
            v-model:sort-mode="sortMode"
            v-model:view-mode="viewMode"
            :has-active-filters="hasActiveFilters"
            :quick-filters="quickFilters"
            :capability-filters="capabilityFilters"
            @clear-filters="clearFilters"
          />

          <!-- ⭐️ 本地常用置顶栏 -->
          <PinnedFavorites
            :pinned-sites="pinnedSitesList"
            @open-details="openProductDetails"
            @remove-pin="removePin"
            @clear-pinned="clearAllPinned"
          />

          <!-- 搜索命中状态提示 -->
          <div v-if="directoryQuery.trim()" class="search-result-hint">
            <span>找到 <strong>{{ filteredSiteCount }}</strong> 个匹配 Agent</span>
          </div>

          <!-- 无匹配结果空状态 -->
          <div v-if="!filteredSiteCount" class="empty-state">
            <div class="empty-icon-wrap">
              <MdiIcon :path="mdiMagnify" :size="32" />
            </div>
            <h3>未找到匹配的 Agent 工具</h3>
            <p>尝试调整搜索关键词或清除部分筛选条件</p>
            <button class="clear-btn" @click="clearFilters">清除所有筛选条件</button>
          </div>

          <!-- AI Agents 分类卡片列表 -->
          <section
            v-for="(category, categoryIndex) in displayedCategories"
            :key="category.id"
            class="category-section"
            :class="{ 'is-featured-section': category.id === 'featured-agents' }"
            :id="`category-${category.id}`"
          >
            <div class="category-section-header">
              <div class="header-left-title">
                <span class="cat-ordinal" aria-hidden="true">{{ String(categoryIndex + 1).padStart(2, '0') }}</span>
                <span class="cat-icon" aria-hidden="true">
                  <MdiIcon :path="categoryIconPath(category.id)" :size="20" />
                </span>
                <h2 class="cat-name">{{ category.name }}</h2>
                <span v-if="category.id === 'featured-agents'" class="featured-section-pill">
                  全球标杆精选
                </span>
              </div>
              <span class="cat-counter">{{ category.sites.length }} 个 Agent</span>
            </div>

            <!-- 卡片网格/列表；章节懒渲染避免首屏挂载整个目录。 -->
            <div
              v-if="isCategoryMounted(category.id)"
              class="sites-container"
              :class="{ 'is-list-layout': viewMode === 'list' }"
            >
              <SiteCard
                v-for="(site, siteIndex) in category.sites"
                :key="site.id"
                :site="site"
                :entry-index="siteIndex + 1"
                :category="category"
                :view-mode="viewMode"
                :is-pinned="isPinned(getProductKey(category, site))"
                :is-compare-selected="isInCompare(category, site)"
                :search-query="directoryQuery"
                :search-match-label="getSiteMatchLabel(category, site)"
                :catalog-info="getSiteCatalogInfo(site)"
                :update-info="getUpdateInfo(site)"
                @open-details="openProductDetails"
                @toggle-pin="togglePin"
                @toggle-compare="toggleCompare"
              />
            </div>
            <div
              v-else
              class="sites-placeholder"
              :style="{ height: placeholderHeight(category) + 'px' }"
              aria-hidden="true"
            ></div>
          </section>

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
        :compare-entries="compareEntries"
        :notice="compareNotice"
        @remove-compare="removeCompare"
        @clear-compare="clearCompare"
      />
    </main>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { mdiApple, mdiCellphone, mdiMicrosoftWindows, mdiWeb, mdiMagnify } from '@mdi/js'
import { useNavigation } from '@/apis/useNavigation.js'
import { useRepositoryCatalog } from '@/apis/useRepositoryCatalog.js'
import { usePinnedFavorites } from '@/composables/usePinnedFavorites.js'
import { createDirectorySearch } from '@/utils/directorySearch.js'
import {
  CAPABILITY_FILTERS,
  getRepositoryForSite,
  getSiteCapabilities,
  getSitePlatforms,
  getSiteShortDescription,
  readCompareKeys,
  toggleCompareKey,
  writeCompareKeys,
} from '@/utils/catalogHelpers.js'
import { formatIsoDate } from '@/utils/formatDate.js'
import { categoryIconPath } from '@/utils/categoryIcons.js'
import { getSectionsWithinPreloadRange, shouldBuildDirectorySearch } from '@/utils/homepageHelpers.js'
import { createCardSpotlightController } from '@/utils/cardSpotlight.js'
import MdiIcon from '@/components/common/MdiIcon.vue'

// 导入重构拆分后的独立子组件
import NavSidebar from '@/components/nav/NavSidebar.vue'
import NavOmniSearch from '@/components/nav/NavOmniSearch.vue'
import DirectoryToolbar from '@/components/nav/DirectoryToolbar.vue'
import PinnedFavorites from '@/components/nav/PinnedFavorites.vue'
import SiteCard from '@/components/nav/SiteCard.vue'
import CompareDrawer from '@/components/nav/CompareDrawer.vue'
import LockOverlay from '@/components/nav/LockOverlay.vue'

// 路由与 API
const route = useRoute()
const router = useRouter()
const { categories, title, icpNumber, defaultSearchEngine, loading, error, fetchCategories } = useNavigation()
const { lastFetchedAt: catalogLastFetchedAt, fetchRepositoryIndex, getRepositoryRecord } = useRepositoryCatalog()
const { pinnedKeys, isPinned, togglePin, removePin, clearAllPinned } = usePinnedFavorites()

// 静态常量定义
const quickFilters = [
  { id: 'all', label: '全部' },
  { id: 'mac', label: 'macOS', icon: mdiApple },
  { id: 'win', label: 'Windows', icon: mdiMicrosoftWindows },
  { id: 'web', label: 'Web/云端', icon: mdiWeb },
  { id: 'mobile', label: '移动端', icon: mdiCellphone },
]

const capabilityFilters = CAPABILITY_FILTERS
const validQuickFilterIds = new Set(quickFilters.map((f) => f.id))
const validSortModes = new Set(['default', 'stars', 'name', 'updated'])

// 响应式筛选状态
const directoryQuery = ref(typeof route.query.q === 'string' ? route.query.q : '')
const activeCategoryId = ref(typeof route.query.cat === 'string' && route.query.cat ? route.query.cat : 'all')
const sortMode = ref(typeof route.query.sort === 'string' && validSortModes.has(route.query.sort) ? route.query.sort : 'default')
const viewMode = ref(localStorage.getItem('nav_view_mode_v2') || 'grid')
const activeQuickFilter = ref(typeof route.query.plat === 'string' && validQuickFilterIds.has(route.query.plat) ? route.query.plat : 'all')
const activeCapability = ref(typeof route.query.cap === 'string' && capabilityFilters.includes(route.query.cap) ? route.query.cap : 'all')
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

// 章节懒渲染：只挂载视口附近的章节卡片，其余用估算高度占位。
// 搜索 / 筛选时全部立即挂载以保证结果完整；对比不再强制挂载所有卡片。
const mountedCategoryIds = ref(new Set())
// 已挂载章节的真实高度缓存（按视图模式区分）：再挂载时用真实值占位，避免估算误差引起滚动跳动
const measuredSectionHeights = new Map()
const heightKey = (categoryId) => `${viewMode.value}:${categoryId}`
let sectionObserver = null
const sectionPreloadMargin = 600

const forceMountAll = computed(() =>
  shouldBuildDirectorySearch({ query: directoryQuery.value, capability: activeCapability.value }) ||
  activeQuickFilter.value !== 'all' ||
  activeCategoryId.value !== 'all'
)

const isCategoryMounted = (categoryId) =>
  forceMountAll.value || mountedCategoryIds.value.has(String(categoryId))

// 占位高度：优先用该章节挂载时测得的真实高度；首次按视图模式估算
// （网格每行 3 列约 216px，列表每行 45px）
const placeholderHeight = (category) => {
  const measured = measuredSectionHeights.get(heightKey(category.id))
  if (measured) return measured
  const count = category.sites?.length || 0
  if (viewMode.value === 'list') return count * 45
  return Math.ceil(count / 3) * 216
}

const observeSections = () => {
  sectionObserver?.disconnect()
  const contentArea = contentAreaRef.value
  if (!contentArea || forceMountAll.value) return
  if (typeof IntersectionObserver === 'undefined') {
    // 不支持时退化为全量挂载
    mountedCategoryIds.value = new Set(categories.value.map((c) => String(c.id)))
    return
  }

  // 移动端使用页面滚动，而不是内容区内部滚动。
  const root = getComputedStyle(contentArea).overflowY === 'visible' ? null : contentArea
  const rootBounds = root?.getBoundingClientRect() ?? { top: 0, bottom: document.documentElement.clientHeight }
  const sections = Array.from(contentArea.querySelectorAll('.category-section'), (section) => ({
    section,
    id: section.id.replace('category-', ''),
  })).filter(({ id }) => !mountedCategoryIds.value.has(id))

  // 不等待观察器的首次回调，直接挂载当前预加载范围内的章节。
  const preloadSections = getSectionsWithinPreloadRange(sections.map(({ id, section }) => {
    const { top, bottom } = section.getBoundingClientRect()
    return { id, top, bottom }
  }), rootBounds, sectionPreloadMargin)
  if (preloadSections.length) {
    mountedCategoryIds.value = new Set([...mountedCategoryIds.value, ...preloadSections.map(({ id }) => id)])
  }

  sectionObserver = new IntersectionObserver((entries, observer) => {
    let changed = false
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const id = entry.target.id.replace('category-', '')
      if (!mountedCategoryIds.value.has(id)) {
        mountedCategoryIds.value.add(id)
        changed = true
      }
      observer.unobserve(entry.target)
    }
    if (changed) mountedCategoryIds.value = new Set(mountedCategoryIds.value)
  }, { root, rootMargin: `${sectionPreloadMargin}px 0px` })
  for (const { id, section } of sections) {
    if (!mountedCategoryIds.value.has(id)) sectionObserver.observe(section)
  }
}

// 章节挂载后记录真实高度（减去章节头），供占位使用
watch(mountedCategoryIds, async () => {
  await nextTick()
  if (!contentAreaRef.value) return
  for (const section of contentAreaRef.value.querySelectorAll('.category-section')) {
    const id = section.id.replace('category-', '')
    if (!mountedCategoryIds.value.has(id)) continue
    const container = section.querySelector('.sites-container')
    if (container) measuredSectionHeights.set(heightKey(id), Math.ceil(container.getBoundingClientRect().height))
  }
})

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

const getSiteCatalogInfo = (site) => {
  const repo = getRepositoryForSite(site)
  return repo ? getRepositoryRecord(repo) : null
}

const getUpdateInfo = (site) => {
  const repo = getRepositoryForSite(site)
  const info = getSiteCatalogInfo(site)
  if (info?.pushedAt) {
    return { state: 'ready', pushedAt: info.pushedAt }
  }
  return { state: repo ? 'ready' : 'unavailable' }
}

const matchesQuickFilter = (site) => {
  if (activeQuickFilter.value === 'all') return true
  const platforms = getSitePlatforms(site, getSiteCatalogInfo(site))
  if (activeQuickFilter.value === 'mobile') return platforms.includes('android') || platforms.includes('ios')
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
        ].filter(Boolean).join(' '),
        site,
        categoryData: category,
      }
    })
  )
})

const directorySearchIndex = computed(() =>
  needsDirectorySearch.value ? createDirectorySearch(searchableSites.value) : null
)

const directorySearchRank = computed(() => {
  if (!needsDirectorySearch.value) return new Map()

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

const displayedCategories = computed(() => {
  const catId = String(activeCategoryId.value)
  const searchRank = directorySearchRank.value
  const hasQuery = Boolean(directoryQuery.value.trim())

  return categories.value
    .filter((category) => catId === 'all' || String(category.id) === catId)
    .map((category) => {
      const sites = (category.sites || [])
        .filter((site) => {
          if (!matchesQuickFilter(site)) return false
          if (!hasQuery && activeCapability.value === 'all') return true
          return searchRank.has(getProductKey(category, site))
        })
        .slice()

      if (sortMode.value === 'stars') {
        sites.sort((a, b) => {
          const starsA = getSiteCatalogInfo(a)?.stars ?? -1
          const starsB = getSiteCatalogInfo(b)?.stars ?? -1
          if (starsB !== starsA) return starsB - starsA
          return (a.name || '').localeCompare(b.name || '', 'zh-Hans-CN', { sensitivity: 'base' })
        })
      } else if (sortMode.value === 'name') {
        sites.sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN', { sensitivity: 'base' }))
      } else if (sortMode.value === 'updated') {
        sites.sort((a, b) => {
          const timeA = new Date(getSiteCatalogInfo(a)?.pushedAt || 0).getTime()
          const timeB = new Date(getSiteCatalogInfo(b)?.pushedAt || 0).getTime()
          return timeB - timeA
        })
      } else if (hasQuery) {
        sites.sort((a, b) => {
          const rankA = searchRank.get(getProductKey(category, a))?.index ?? Number.MAX_SAFE_INTEGER
          const rankB = searchRank.get(getProductKey(category, b))?.index ?? Number.MAX_SAFE_INTEGER
          return rankA - rankB
        })
      }

      return { ...category, sites }
    })
    .filter((category) => category.sites.length > 0)
})

const filteredSiteCount = computed(() =>
  displayedCategories.value.reduce((total, category) => total + category.sites.length, 0)
)

const visibleCategoryCount = computed(() => displayedCategories.value.length)

const totalSitesCount = computed(() =>
  categories.value.reduce((total, category) => total + (category.sites?.length || 0), 0)
)

const hasActiveFilters = computed(
  () =>
    Boolean(directoryQuery.value.trim()) ||
    activeCategoryId.value !== 'all' ||
    activeQuickFilter.value !== 'all' ||
    activeCapability.value !== 'all' ||
    sortMode.value !== 'default'
)

// 收藏置顶列表
const pinnedSitesList = computed(() => {
  const result = []
  for (const key of pinnedKeys.value) {
    const [catId, siteId] = key.split(':')
    const category = categories.value.find((c) => String(c.id) === catId)
    if (category) {
      const site = category.sites?.find((s) => String(s.id) === siteId)
      if (site) {
        result.push({
          key,
          site,
          category,
          catalogInfo: getSiteCatalogInfo(site),
          updateInfo: getUpdateInfo(site),
        })
      }
    }
  }
  return result
})

// 对比清单
const compareEntries = computed(() => {
  const result = []
  for (const key of compareSelection.value) {
    const [catId, siteId] = key.split(':')
    const category = categories.value.find((c) => String(c.id) === catId)
    if (category) {
      const site = category.sites?.find((s) => String(s.id) === siteId)
      if (site) {
        const catalogInfo = getSiteCatalogInfo(site)
        result.push({
          key,
          site,
          category,
          catalogInfo,
          updateInfo: getUpdateInfo(site),
          platforms: getSitePlatforms(site, catalogInfo),
          capabilities: getSiteCapabilities(site, catalogInfo),
        })
      }
    }
  }
  return result
})

const showCompareNotice = (message) => {
  compareNotice.value = message
  if (compareNoticeTimer) clearTimeout(compareNoticeTimer)
  compareNoticeTimer = setTimeout(() => {
    compareNotice.value = ''
  }, 3200)
}

const isInCompare = (category, site) => compareSelection.value.includes(getProductKey(category, site))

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

const clearFilters = () => {
  directoryQuery.value = ''
  activeCategoryId.value = 'all'
  activeQuickFilter.value = 'all'
  activeCapability.value = 'all'
  sortMode.value = 'default'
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

const openProductDetails = (siteOrPayload, maybeCategory) => {
  const site = siteOrPayload?.site || siteOrPayload
  const category = maybeCategory || siteOrPayload?.category
  if (category?.id && site?.id) {
    router.push(`/product/${category.id}/${site.id}`)
  }
}

const getSiteMatchLabel = (category, site) => {
  if (!directoryQuery.value.trim()) return ''
  const rank = directorySearchRank.value.get(getProductKey(category, site))
  return rank?.matchedField ? `匹配: ${rank.matchedField}` : ''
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

// 同步筛选状态与 URL 查询参数 (?q=&cat=&plat=&cap=&sort=)
const buildQueryFromState = () => {
  const query = {}
  const q = directoryQuery.value.trim()
  if (q) query.q = q
  if (activeCategoryId.value && activeCategoryId.value !== 'all') query.cat = activeCategoryId.value
  if (activeQuickFilter.value && activeQuickFilter.value !== 'all') query.plat = activeQuickFilter.value
  if (activeCapability.value && activeCapability.value !== 'all') query.cap = activeCapability.value
  if (sortMode.value && sortMode.value !== 'default') query.sort = sortMode.value
  return query
}

const syncQueryToUrl = () => {
  const nextQuery = buildQueryFromState()
  const currentComparable = {
    ...(typeof route.query.q === 'string' && route.query.q.trim() ? { q: route.query.q.trim() } : {}),
    ...(typeof route.query.cat === 'string' && route.query.cat && route.query.cat !== 'all' ? { cat: route.query.cat } : {}),
    ...(typeof route.query.plat === 'string' && validQuickFilterIds.has(route.query.plat) && route.query.plat !== 'all' ? { plat: route.query.plat } : {}),
    ...(typeof route.query.cap === 'string' && capabilityFilters.includes(route.query.cap) ? { cap: route.query.cap } : {}),
    ...(typeof route.query.sort === 'string' && validSortModes.has(route.query.sort) && route.query.sort !== 'default' ? { sort: route.query.sort } : {}),
  }
  if (JSON.stringify(nextQuery) !== JSON.stringify(currentComparable)) {
    router.replace({ query: nextQuery, hash: route.hash })
  }
}

watch(
  [directoryQuery, activeCategoryId, activeQuickFilter, activeCapability, sortMode],
  syncQueryToUrl
)

watch(
  () => route.query,
  (query) => {
    if (route.name !== 'home') return
    const nextQ = typeof query.q === 'string' ? query.q : ''
    const nextCat = typeof query.cat === 'string' && query.cat ? query.cat : 'all'
    const nextPlat = typeof query.plat === 'string' && validQuickFilterIds.has(query.plat) ? query.plat : 'all'
    const nextCap = typeof query.cap === 'string' && capabilityFilters.includes(query.cap) ? query.cap : 'all'
    const nextSort = typeof query.sort === 'string' && validSortModes.has(query.sort) ? query.sort : 'default'

    if (directoryQuery.value !== nextQ) directoryQuery.value = nextQ
    if (activeCategoryId.value !== nextCat) activeCategoryId.value = nextCat
    if (activeQuickFilter.value !== nextPlat) activeQuickFilter.value = nextPlat
    if (activeCapability.value !== nextCap) activeCapability.value = nextCap
    if (sortMode.value !== nextSort) sortMode.value = nextSort
  }
)

watch(viewMode, (newMode) => {
  resetSpotlight()
  localStorage.setItem('nav_view_mode_v2', newMode)
})

// 筛选状态变化后，目录跟随立即回到筛选分类；布局重排（排序/搜索）后重新计算
watch(activeCategoryId, (categoryId) => {
  spyCategoryId.value = categoryId
  nextTick(computeScrollSpy)
})

watch(displayedCategories, () => {
  resetSpotlight()
  nextTick(computeScrollSpy)
})

watch([displayedCategories, loading, contentAreaRef], observeSections, { flush: 'post' })

onMounted(async () => {
  compareSelection.value = readCompareKeys()
  contentAreaRef.value?.addEventListener('scroll', scheduleScrollSpy, { passive: true })
  // Category content is what the page renders; star counts and update badges are
  // decoration. Awaiting the catalog here delayed first paint on a 168KB(gzip) fetch,
  // so it now streams in and re-renders through the computed index when it lands.
  fetchRepositoryIndex()
  await fetchCategories()
  syncQueryToUrl()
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
  resetSpotlight()
  if (compareNoticeTimer) clearTimeout(compareNoticeTimer)
  if (spyRafId) cancelAnimationFrame(spyRafId)
  sectionObserver?.disconnect()
  contentAreaRef.value?.removeEventListener('scroll', scheduleScrollSpy)
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.appLocked = ''
  }
})
</script>

<style scoped>
.nav-layout {
  --compare-drawer-clearance: 340px;
  display: flex;
  min-height: 100vh;
  background: var(--color-background-soft);
}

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
  padding: 0 32px 48px;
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

.category-section {
  margin-bottom: 36px;
  scroll-margin-top: 0;
}

/* 未挂载章节的占位块：高度由脚本按视图模式估算，挂载后自然替换 */
.sites-placeholder {
  width: 100%;
}

/* 章节头吸顶：滚动阅读时像书页眉，始终标明当前章节。
   桌面端在滚动容器内吸顶；移动端顶栏自己吸顶，章节头回归静态 */
.category-section-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  padding: 10px 0 8px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-background);
}

.header-left-title {
  display: flex;
  align-items: baseline;
  gap: var(--space-sm);
}

/* 章节序号：年鉴的栏目编号，纯装饰，不承载信息 */
.cat-ordinal {
  font-family: var(--font-mono);
  font-size: var(--text-display);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--color-border-hover);
  font-variant-numeric: tabular-nums;
}

.cat-icon {
  font-size: 20px;
  align-self: center;
}

.cat-name {
  font-size: var(--text-title-lg);
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-heading);
  margin: 0;
}

.featured-section-pill {
  font-size: var(--text-label-sm);
  font-weight: 600;
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-pill);
  background: color-mix(in srgb, var(--color-accent) 10%, transparent);
  color: var(--color-accent);
  border: 1px solid color-mix(in srgb, var(--color-accent) 22%, transparent);
  margin-left: 4px;
}

.category-section.is-featured-section .category-section-header {
  border-bottom-color: color-mix(in srgb, var(--color-accent) 35%, transparent);
}

.cat-counter {
  font-size: var(--text-label-sm);
  color: var(--color-text-meta);
}

.sites-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: var(--space-md);
}

/* 目录行之间由 1px 分隔线定义节奏，不再用网格间距 */
.sites-container.is-list-layout {
  grid-template-columns: 1fr;
  gap: 0;
  border-top: 1px solid var(--color-border);
}

/* FLIP 布局重排动效 */
.agent-card-grid-move,
.agent-card-grid-enter-active,
.agent-card-grid-leave-active {
  transition: all var(--duration-content) var(--ease-content);
}

.agent-card-grid-enter-from,
.agent-card-grid-leave-to {
  opacity: 0;
  transform: scale(0.97) translateY(4px);
}

.agent-card-grid-leave-active {
  position: absolute;
}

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
  .category-section-header {
    margin-bottom: 12px;
  }
  .category-section {
    margin-bottom: 24px;
  }
  .cat-name {
    font-size: 17px;
  }
}
</style>
