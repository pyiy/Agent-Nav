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
      @select-category="handleCategorySelect"
    />

    <!-- 右侧主内容区 -->
    <main class="main-content">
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
      <div ref="contentAreaRef" class="content-scroll-area">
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
            <span>找到 <strong>{{ filteredSiteCount }}</strong> 个匹配工具</span>
          </div>

          <!-- 无匹配结果空状态 -->
          <div v-if="!filteredSiteCount" class="empty-state">
            <div class="empty-icon">🔍</div>
            <h3>未找到匹配的工具</h3>
            <p>尝试调整搜索关键词或清除部分筛选条件</p>
            <button class="clear-btn" @click="clearFilters">清除所有筛选条件</button>
          </div>

          <!-- 分类卡片列表 -->
          <section
            v-for="category in displayedCategories"
            :key="category.id"
            class="category-section"
            :id="`category-${category.id}`"
          >
            <div class="category-section-header">
              <span class="cat-icon">{{ category.icon }}</span>
              <h2 class="cat-name">{{ category.name }}</h2>
              <span class="cat-counter">{{ category.sites.length }} 个工具</span>
            </div>

            <!-- 卡片网格/列表 -->
            <div
              class="sites-container"
              :class="{ 'is-list-layout': viewMode === 'list' }"
            >
              <SiteCard
                v-for="site in category.sites"
                :key="site.id"
                :site="site"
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
          </section>
        </div>
      </div>

      <!-- 浮动多工具对比抽屉 -->
      <CompareDrawer
        :compare-entries="compareEntries"
        @remove-compare="removeCompare"
        @clear-compare="clearCompare"
      />

      <!-- 备案信息底部 -->
      <footer v-if="icpNumber" class="icp-footer">
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
          {{ icpNumber }}
        </a>
      </footer>
    </main>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useNavigation } from '@/apis/useNavigation.js'
import { normalizeGitHubRepository } from '@/apis/useRepositoryUpdates.js'
import { useRepositoryCatalog } from '@/apis/useRepositoryCatalog.js'
import { usePinnedFavorites } from '@/composables/usePinnedFavorites.js'
import { createDirectorySearch } from '@/utils/directorySearch.js'

// 导入重构拆分后的独立子组件
import NavSidebar from '@/components/nav/NavSidebar.vue'
import NavOmniSearch from '@/components/nav/NavOmniSearch.vue'
import DirectoryToolbar from '@/components/nav/DirectoryToolbar.vue'
import PinnedFavorites from '@/components/nav/PinnedFavorites.vue'
import SiteCard from '@/components/nav/SiteCard.vue'
import CompareDrawer from '@/components/nav/CompareDrawer.vue'
import LockOverlay from '@/components/nav/LockOverlay.vue'

// 路由与 API
const router = useRouter()
const { categories, title, icpNumber, defaultSearchEngine, loading, error, fetchCategories } = useNavigation()
const { lastFetchedAt: catalogLastFetchedAt, fetchRepositoryCatalog, getRepositoryRecord } = useRepositoryCatalog()
const { pinnedKeys, isPinned, togglePin, removePin } = usePinnedFavorites()

// 响应式筛选状态
const directoryQuery = ref('')
const activeCategoryId = ref('all')
const sortMode = ref('default')
const viewMode = ref(localStorage.getItem('nav_view_mode_v2') || 'grid')
const activeQuickFilter = ref('all')
const activeCapability = ref('all')
const contentAreaRef = ref(null)
const compareSelection = ref([])

// 锁定状态
const isLocked = ref(import.meta.env.VITE_OPEN_LOCK === 'true')
const isUnlocked = ref(false)
const unlocking = ref(false)
const unlockError = ref('')

const quickFilters = [
  { id: 'all', label: '全部' },
  { id: 'recent', label: '近 7 天' },
  { id: 'web', label: 'Web' },
  { id: 'windows', label: 'Windows' },
  { id: 'macos', label: 'macOS' },
  { id: 'mobile', label: '移动端' },
]

const capabilityFilters = [
  '多 Agent',
  'MCP 扩展',
  '长期记忆',
  '本地部署',
  '终端工作流',
  '写作/笔记',
  '数据/研究',
  '工作流自动化',
]

const platformSearchLabels = {
  windows: 'Windows',
  macos: 'macOS 苹果电脑',
  android: 'Android 安卓',
  ios: 'iOS iPhone iPad 苹果移动端',
  web: 'Web 网页 浏览器',
}

const searchAliases = {
  安卓: ['android'],
  手机: ['android', 'ios', 'mobile'],
  移动端: ['android', 'ios', 'mobile'],
  苹果: ['macos', 'ios', 'iphone', 'ipad'],
  网页: ['web', 'browser'],
  浏览器: ['web', 'browser'],
  终端: ['terminal', 'cli', 'tui'],
  命令行: ['terminal', 'cli', 'tui'],
  写作: ['writing', 'writer', 'novel', 'note'],
  笔记: ['note', 'notebook', 'knowledge'],
  演示: ['ppt', 'presentation', 'slides'],
  幻灯片: ['ppt', 'presentation', 'slides'],
}

// 辅助方法
const getProductKey = (category, site) => `${category.id}:${site.id}`

const getRepositoryForSite = (site) => normalizeGitHubRepository(site.githubRepo || site.github || site.url)

const getSiteCatalogInfo = (site) => getRepositoryRecord(getRepositoryForSite(site))

const getSiteDescription = (site) => getSiteCatalogInfo(site)?.shortDescription || site.description || '暂无产品介绍'

const getSitePlatforms = (site) => {
  const platforms = getSiteCatalogInfo(site)?.platforms
  if (Array.isArray(platforms)) return platforms
  return getRepositoryForSite(site) ? [] : ['web']
}

const getSiteCapabilities = (site) => {
  const catalogInfo = getSiteCatalogInfo(site) || {}
  const searchableText = [
    site.name,
    getSiteDescription(site),
    ...(site.features || []),
    ...(catalogInfo.features || []),
    ...(catalogInfo.topics || []),
    catalogInfo.detailedDescription,
  ].filter(Boolean).join(' ').toLowerCase()

  const patterns = {
    '多 Agent': /multi[- ]?agent|多 Agent|agent team|agent fleet|并行.*agent|多智能体/i,
    'MCP 扩展': /\bmcp\b|model context protocol|插件|plugin|extension|技能|skills/i,
    '长期记忆': /long[- ]term memory|memory|记忆|knowledge base|知识库|rag|研究/i,
    '本地部署': /local[- ]first|local memory|offline|自托管|self[- ]?host|docker|on-prem|本地优先/i,
    '终端工作流': /terminal|\btui\b|\bcli\b|command line|命令行|终端/i,
    '写作/笔记': /writing|writer|novel|note|notebook|写作|小说|笔记/i,
    '数据/研究': /data analys|analytics|research|数据|分析|研究/i,
    '工作流自动化': /workflow|visual flow|automation|pipeline|工作流|自动化/i,
  }

  return capabilityFilters.filter((capability) => patterns[capability]?.test(searchableText))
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
  const platforms = getSitePlatforms(site)
  if (activeQuickFilter.value === 'mobile') return platforms.includes('android') || platforms.includes('ios')
  if (['web', 'windows', 'macos'].includes(activeQuickFilter.value)) return platforms.includes(activeQuickFilter.value)
  if (activeQuickFilter.value === 'recent') {
    const pushedAt = getSiteCatalogInfo(site)?.pushedAt
    if (!pushedAt) return false
    const updatedAt = new Date(pushedAt).getTime()
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
    return Number.isFinite(updatedAt) && updatedAt >= sevenDaysAgo
  }
  return true
}

// 站内检索索引
const searchableSites = computed(() =>
  categories.value.flatMap((category) =>
    (category.sites || []).map((site) => {
      const catalogInfo = getSiteCatalogInfo(site) || {}
      const platforms = getSitePlatforms(site)
      const capabilities = getSiteCapabilities(site)
      const platformAliases = Object.entries(searchAliases)
        .filter(([, aliases]) => aliases.some((alias) => platforms.includes(alias)))
        .map(([alias]) => alias)

      return {
        categoryId: String(category.id),
        id: site.id,
        key: getProductKey(category, site),
        name: site.name,
        description: getSiteDescription(site),
        category: category.name,
        platforms: platforms.map((platform) => platformSearchLabels[platform] || platform),
        capabilities,
        language: catalogInfo.language || '',
        topics: catalogInfo.topics || [],
        searchText: [
          site.url,
          site.githubRepo,
          catalogInfo.detailedDescription,
          ...platformAliases,
        ].filter(Boolean).join(' '),
        site,
        categoryData: category,
      }
    })
  )
)

const directorySearchIndex = computed(() => createDirectorySearch(searchableSites.value))

const directorySearchRank = computed(() => {
  const results = directorySearchIndex.value.search(directoryQuery.value, {
    category:
      activeCategoryId.value === 'all'
        ? ''
        : categories.value.find((c) => String(c.id) === String(activeCategoryId.value))?.name,
    capability: activeCapability.value === 'all' ? '' : activeCapability.value,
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

      if (hasQuery && sortMode.value === 'default') {
        sites.sort(
          (a, b) =>
            (searchRank.get(getProductKey(category, a))?.index ?? 0) -
            (searchRank.get(getProductKey(category, b))?.index ?? 0)
        )
      } else if (sortMode.value === 'name') {
        sites.sort((a, b) => String(a.name).localeCompare(String(b.name), 'zh-CN'))
      } else if (sortMode.value === 'updated' || activeQuickFilter.value === 'recent') {
        sites.sort((a, b) => {
          const aTime = getSiteCatalogInfo(a)?.pushedAt || 0
          const bTime = getSiteCatalogInfo(b)?.pushedAt || 0
          return new Date(bTime).getTime() - new Date(aTime).getTime()
        })
      }

      return { ...category, sites }
    })
    .filter((category) => category.sites.length)
})

const filteredSiteCount = computed(() =>
  displayedCategories.value.reduce((total, cat) => total + cat.sites.length, 0)
)

const visibleCategoryCount = computed(() => displayedCategories.value.length)

const hasActiveFilters = computed(() =>
  Boolean(
    directoryQuery.value.trim() ||
      activeCategoryId.value !== 'all' ||
      sortMode.value !== 'default' ||
      activeQuickFilter.value !== 'all' ||
      activeCapability.value !== 'all'
  )
)

const clearFilters = () => {
  directoryQuery.value = ''
  activeCategoryId.value = 'all'
  sortMode.value = 'default'
  activeQuickFilter.value = 'all'
  activeCapability.value = 'all'
}

// 常用置顶列表
const pinnedSitesList = computed(() => {
  const result = []
  for (const cat of categories.value) {
    for (const site of cat.sites || []) {
      const key = getProductKey(cat, site)
      if (pinnedKeys.value.includes(key)) {
        result.push({ key, site, category: cat })
      }
    }
  }
  return result
})

const clearAllPinned = () => {
  pinnedKeys.value = []
}

// 搜索匹配标签
const getSiteMatchLabel = (category, site) => {
  const q = directoryQuery.value.trim().toLowerCase()
  if (!q) return ''
  const catInfo = getSiteCatalogInfo(site) || {}
  if (catInfo.language && catInfo.language.toLowerCase().includes(q)) {
    return `技术栈: ${catInfo.language}`
  }
  const matchTopic = (catInfo.topics || []).find((t) => t.toLowerCase().includes(q))
  if (matchTopic) {
    return `标签: ${matchTopic}`
  }
  const matchFeat = (catInfo.features || []).find((f) => f.toLowerCase().includes(q))
  if (matchFeat) {
    return `特性: ${matchFeat}`
  }
  return ''
}

// 多工具对比管理
const isInCompare = (category, site) => {
  const key = getProductKey(category, site)
  return compareSelection.value.some((entry) => entry.key === key)
}

const toggleCompare = (category, site) => {
  const key = getProductKey(category, site)
  const idx = compareSelection.value.findIndex((entry) => entry.key === key)
  if (idx !== -1) {
    compareSelection.value.splice(idx, 1)
  } else {
    if (compareSelection.value.length >= 4) {
      alert('最多同时对比 4 个工具')
      return
    }
    compareSelection.value.push({
      key,
      site,
      categoryData: category,
      platforms: getSitePlatforms(site),
      capabilities: getSiteCapabilities(site),
      language: getSiteCatalogInfo(site)?.language || '',
      catalogInfo: getSiteCatalogInfo(site),
    })
  }
}

const removeCompare = (key) => {
  const idx = compareSelection.value.findIndex((entry) => entry.key === key)
  if (idx !== -1) {
    compareSelection.value.splice(idx, 1)
  }
}

const clearCompare = () => {
  compareSelection.value = []
}

const compareEntries = computed(() => compareSelection.value)

// 导航操作
const handleCategorySelect = (categoryId) => {
  activeCategoryId.value = 'all'
  const el = document.getElementById(`category-${categoryId}`)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const openProductDetails = (site, category) => {
  router.push(`/product/${category.id}/${site.id}`)
}

// 访问解锁
const handleUnlock = async (password) => {
  unlocking.value = true
  unlockError.value = ''
  try {
    const response = await fetch('/api/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) })
    const result = await response.json()
    if (!response.ok || !result.success) throw new Error(result.error || '访问密钥错误')
    isUnlocked.value = true
    localStorage.setItem('mao_nav_unlocked', 'true')
  } catch (error) {
    unlockError.value = error.message || '访问密钥错误，请重试'
  } finally {
    unlocking.value = false
  }
}

// 数据更新日期格式化
const catalogLastFetchedLabel = computed(() => {
  if (!catalogLastFetchedAt.value) return '等待更新'
  const d = new Date(catalogLastFetchedAt.value)
  if (Number.isNaN(d.getTime())) return '暂无记录'
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`
})

// 监听视图模式变化持久化
watch(viewMode, (newVal) => {
  localStorage.setItem('nav_view_mode_v2', newVal)
})

onMounted(async () => {
  await Promise.all([fetchCategories(), fetchRepositoryCatalog()])
})
</script>

<style scoped>
.nav-layout {
  display: flex;
  min-height: 100vh;
  background: var(--color-background);
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100vh;
  overflow: hidden;
}

.content-scroll-area {
  flex: 1;
  overflow-y: auto;
  padding: 0 32px 60px;
}

.directory-container {
  max-width: 1400px;
  margin: 0 auto;
}

.state-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  gap: 16px;
  color: var(--color-text-meta);
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.retry-btn,
.clear-btn {
  padding: 8px 18px;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-heading);
  cursor: pointer;
  font-weight: 500;
}

.search-result-hint {
  margin-bottom: 16px;
  font-size: 13px;
  color: var(--color-text-meta);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  background: var(--color-background-soft);
  border: 1px dashed var(--color-border);
  border-radius: 16px;
  text-align: center;
  margin-top: 20px;
}

.empty-icon {
  font-size: 40px;
  margin-bottom: 12px;
}

.empty-state h3 {
  margin: 0 0 8px;
  font-size: 18px;
  color: var(--color-heading);
}

.empty-state p {
  margin: 0 0 20px;
  font-size: 14px;
  color: var(--color-text-body);
}

.category-section {
  margin-bottom: 36px;
  scroll-margin-top: 80px;
}

.category-section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-border);
}

.cat-icon {
  font-size: 20px;
}

.cat-name {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--color-heading);
}

.cat-counter {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 12px;
  background: var(--color-background-mute);
  color: var(--color-text-meta);
  font-weight: 600;
}

.sites-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.sites-container.is-list-layout {
  grid-template-columns: 1fr;
  gap: 10px;
}

.icp-footer {
  padding: 16px;
  text-align: center;
  font-size: 12px;
  border-top: 1px solid var(--color-border);
  background: var(--color-background-soft);
}

.icp-footer a {
  color: var(--color-text-meta);
  text-decoration: none;
}

@media (max-width: 768px) {
  .content-scroll-area {
    padding: 0 16px 60px;
  }
  .sites-container {
    grid-template-columns: 1fr;
  }
}
</style>
