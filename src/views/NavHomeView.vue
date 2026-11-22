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
            <span>找到 <strong>{{ filteredSiteCount }}</strong> 个匹配 Agent</span>
          </div>

          <!-- 无匹配结果空状态 -->
          <div v-if="!filteredSiteCount" class="empty-state">
            <div class="empty-icon-wrap">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <h3>未找到匹配的 Agent 工具</h3>
            <p>尝试调整搜索关键词或清除部分筛选条件</p>
            <button class="clear-btn" @click="clearFilters">清除所有筛选条件</button>
          </div>

          <!-- AI Agents 分类卡片列表 -->
          <section
            v-for="category in displayedCategories"
            :key="category.id"
            class="category-section"
            :class="{ 'is-featured-section': category.id === 'featured-agents' }"
            :id="`category-${category.id}`"
          >
            <div class="category-section-header">
              <div class="header-left-title">
                <span class="cat-icon">{{ category.icon }}</span>
                <h2 class="cat-name">{{ category.name }}</h2>
                <span v-if="category.id === 'featured-agents'" class="featured-section-pill">
                  全球标杆精选
                </span>
              </div>
              <span class="cat-counter">{{ category.sites.length }} 个 Agent</span>
            </div>

            <!-- 卡片网格/列表 (带平滑 FLIP 布局重排过渡) -->
            <TransitionGroup
              tag="div"
              name="agent-card-grid"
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
            </TransitionGroup>
          </section>
        </div>
      </div>

      <!-- 浮动多工具对比抽屉 -->
      <CompareDrawer
        :compare-entries="compareEntries"
        @remove-compare="removeCompare"
        @clear-compare="clearCompare"
      />

      <!-- 备案信息与信任声明底部 -->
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

// 静态常量定义
const quickFilters = [
  { id: 'all', label: '全部' },
  { id: 'mac', label: '🍎 macOS' },
  { id: 'win', label: '🪟 Windows' },
  { id: 'web', label: '🌐 Web/云端' },
  { id: 'mobile', label: '📱 移动端' },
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
  'Bot',
]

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

// 辅助方法
const getProductKey = (category, site) => `${category?.id || 'unknown'}:${site.id}`

const getRepositoryForSite = (site) => normalizeGitHubRepository(site.githubRepo || site.url || '')

const getSiteCatalogInfo = (site) => {
  const repo = getRepositoryForSite(site)
  return repo ? getRepositoryRecord(repo) : null
}

const getSiteDescription = (site) => {
  const catalog = getSiteCatalogInfo(site)
  return site.description || catalog?.shortDescription || ''
}

const getSitePlatforms = (site) => {
  const catalog = getSiteCatalogInfo(site)
  if (Array.isArray(catalog?.platforms) && catalog.platforms.length) return catalog.platforms
  if (Array.isArray(site.platforms) && site.platforms.length) return site.platforms
  return ['web']
}

const getSiteCapabilities = (site) => {
  const catalogInfo = getSiteCatalogInfo(site) || {}
  const searchableText = [
    site.name,
    site.tag,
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
    'Bot': /\bbot\b|机器人|虚拟同事|virtual coworker/i,
  }

  const matched = capabilityFilters.filter((capability) => patterns[capability]?.test(searchableText))
  if (site.tag && site.tag.toLowerCase() === 'bot' && !matched.includes('Bot')) {
    matched.push('Bot')
  }
  return matched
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
  const target = activeQuickFilter.value === 'mac' ? 'macos' : activeQuickFilter.value === 'win' ? 'windows' : activeQuickFilter.value
  return platforms.includes(target)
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
          site.tag,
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

      if (sortMode.value === 'name') {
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
        result.push({
          key,
          site,
          category,
          catalogInfo: getSiteCatalogInfo(site),
          updateInfo: getUpdateInfo(site),
          platforms: getSitePlatforms(site),
          capabilities: getSiteCapabilities(site),
        })
      }
    }
  }
  return result
})

const isInCompare = (category, site) => compareSelection.value.includes(getProductKey(category, site))

const toggleCompare = (category, site) => {
  const key = getProductKey(category, site)
  if (isInCompare(category, site)) {
    compareSelection.value = compareSelection.value.filter((k) => k !== key)
  } else {
    if (compareSelection.value.length >= 4) {
      alert('最多同时对比 4 个工具')
      return
    }
    compareSelection.value = [...compareSelection.value, key]
  }
}

const removeCompare = (key) => {
  compareSelection.value = compareSelection.value.filter((k) => k !== key)
}

const clearCompare = () => {
  compareSelection.value = []
}

const clearAllPinned = () => {
  pinnedKeys.value.forEach((key) => removePin(key))
}

const clearFilters = () => {
  directoryQuery.value = ''
  activeCategoryId.value = 'all'
  activeQuickFilter.value = 'all'
  activeCapability.value = 'all'
  sortMode.value = 'default'
}

const handleCategorySelect = (categoryId) => {
  activeCategoryId.value = String(categoryId)
  if (categoryId !== 'all') {
    const el = document.getElementById(`category-${categoryId}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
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

const catalogLastFetchedLabel = computed(() => {
  if (!catalogLastFetchedAt.value) return ''
  try {
    const date = new Date(catalogLastFetchedAt.value)
    return date.toLocaleDateString()
  } catch {
    return ''
  }
})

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

watch(viewMode, (newMode) => {
  localStorage.setItem('nav_view_mode_v2', newMode)
})

onMounted(async () => {
  await Promise.all([fetchCategories(), fetchRepositoryCatalog()])
})
</script>

<style scoped>
.nav-layout {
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
  border: 3px solid rgba(30, 102, 209, 0.15);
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
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.search-result-hint {
  padding: 10px 16px;
  background: rgba(30, 102, 209, 0.08);
  border: 1px solid rgba(30, 102, 209, 0.2);
  border-radius: 8px;
  margin-bottom: 20px;
  color: var(--color-accent-strong);
  font-size: 13.5px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: var(--color-background);
  border: 1px dashed var(--color-border);
  border-radius: 16px;
  margin: 20px 0;
}

.empty-icon-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: var(--color-background-soft);
  color: var(--color-text-subtle);
  margin-bottom: 14px;
  border: 1px solid var(--color-border);
}

.category-section {
  margin-bottom: 36px;
  scroll-margin-top: 20px;
}

.category-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-border);
}

.header-left-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.cat-icon {
  font-size: 22px;
}

.cat-name {
  font-size: 19px;
  font-weight: 700;
  color: var(--color-heading);
  margin: 0;
}

.featured-section-pill {
  font-size: 11.5px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 12px;
  background: rgba(30, 102, 209, 0.1);
  color: var(--color-accent);
  border: 1px solid rgba(30, 102, 209, 0.22);
  margin-left: 4px;
}

.category-section.is-featured-section .category-section-header {
  border-bottom-color: rgba(30, 102, 209, 0.35);
}

.cat-counter {
  font-size: 12.5px;
  color: var(--color-text-subtle);
}

.sites-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
}

.sites-container.is-list-layout {
  grid-template-columns: 1fr;
}

/* FLIP 布局重排动效 */
.agent-card-grid-move,
.agent-card-grid-enter-active,
.agent-card-grid-leave-active {
  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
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
}

@media (max-width: 640px) {
  .content-scroll-area {
    padding: 0 12px calc(24px + env(safe-area-inset-bottom, 0px));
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
