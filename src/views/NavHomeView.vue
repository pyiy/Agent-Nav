<template>
  <!-- 锁定界面 -->
  <div v-if="isLocked && !isUnlocked" class="lock-container">
    <div class="lock-box">
      <p class="lock-title">🔐 访问验证</p>
      <p class="lock-description">此导航站已启用访问保护</p>
      <form @submit.prevent="handleUnlock">
        <div class="form-group">
          <label for="unlock-password">请输入访问密钥:</label>
          <input
            id="unlock-password"
            type="password"
            v-model="unlockPassword"
            placeholder="请输入访问密钥"
            required
            class="form-input"
          />
        </div>
        <button type="submit" class="unlock-btn" :disabled="unlocking">
          {{ unlocking ? '验证中...' : '进入导航' }}
        </button>
      </form>
      <div v-if="unlockError" class="error-message">
        {{ unlockError }}
      </div>
    </div>
  </div>

  <!-- 正常导航界面 -->
  <div v-else class="nav-home">
    <!-- 左侧边栏 -->
    <aside class="sidebar">
      <!-- Logo区域 -->
      <div class="logo-section">
        <img src="/logo.png" alt="logo" class="logo" />
        <p class="site-title">{{ title || 'away Nav' }}</p>
      </div>

      <!-- 分类导航 -->
      <nav class="category-nav">
        <h2 class="nav-title">Categories</h2>
                <ul class="category-list">
          <li
            v-for="category in categories"
            :key="category.id"
            class="category-item"
            @click="scrollToCategory(category.id)"
          >
            <span class="category-icon">{{ category.icon }}</span>
            <span class="category-name">{{ category.name }}</span>
            <span class="category-count">{{ category.sites?.length || 0 }}</span>
          </li>
        </ul>
      </nav>

      <!-- 左侧边栏底部信息 -->
      <div class="sidebar-footer">
        <a
          href="https://github.com/maodeyu180/mao_nav"
          target="_blank"
          rel="noopener noreferrer"
          class="github-link"
          title="查看源代码"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          <span>开源程序⭐</span>
        </a>
      </div>
    </aside>

    <!-- 右侧主内容区 -->
    <main class="main-content">
                  <!-- 顶部搜索栏 -->
      <header class="search-header">
        <div class="mobile-brand">
          <img src="/logo.png" alt="" class="mobile-brand-logo" />
          <span>{{ title || 'away Nav' }}</span>
        </div>
        <div class="search-container">
          <div class="search-engine-selector">
            <img :src="searchEngines[selectedEngine].icon" :alt="selectedEngine" class="engine-logo" />
            <select v-model="selectedEngine" class="engine-select">
              <option value="google">Google</option>
              <option value="baidu">Baidu</option>
              <option value="bing">Bing</option>
              <option value="duckduckgo">DuckDuckGo</option>
            </select>
          </div>
          <input
            type="text"
            v-model="searchQuery"
            :placeholder="searchEngines[selectedEngine].placeholder"
            class="search-input"
            @keyup.enter="handleSearch"
          />
        </div>

        <p class="catalog-status" :class="{ 'is-pending': !catalogLastFetchedAt }">
          <span class="catalog-status-dot" aria-hidden="true"></span>
          <span>最后抓取更新日期：{{ catalogLastFetchedLabel }}</span>
        </p>

        <!-- 主题切换按钮 -->
        <button class="theme-toggle-btn" @click="themeStore.toggleTheme" :title="themeStore.isDarkMode ? '切换到日间模式' : '切换到夜间模式'">
          <svg v-if="!themeStore.isDarkMode" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6C15.3137 6 18 8.68629 18 12C18 15.3137 15.3137 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16ZM11 1H13V4H11V1ZM11 20H13V23H11V20ZM3.51472 4.92893L4.92893 3.51472L7.05025 5.63604L5.63604 7.05025L3.51472 4.92893ZM16.9497 18.364L18.364 16.9497L20.4853 19.0711L19.0711 20.4853L16.9497 18.364ZM19.0711 3.51472L20.4853 4.92893L18.364 7.05025L16.9497 5.63604L19.0711 3.51472ZM5.63604 16.9497L7.05025 18.364L4.92893 20.4853L3.51472 19.0711L5.63604 16.9497ZM23 11V13H20V11H23ZM4 11V13H1V11H4Z"/>
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 7C10 10.866 13.134 14 17 14C18.9584 14 20.729 13.1957 21.9995 11.8995C22 11.933 22 11.9665 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C12.0335 2 12.067 2 12.1005 2.00049C10.8043 3.27098 10 5.04157 10 7ZM4 12C4 16.4183 7.58172 20 12 20C15.0583 20 17.7158 18.2839 19.062 15.7621C18.3945 15.9187 17.7035 16 17 16C12.0294 16 8 11.9706 8 7C8 6.29648 8.08133 5.60547 8.2379 4.938C5.71611 6.28423 4 8.9417 4 12Z"/>
          </svg>
        </button>

        <!-- 移动端菜单按钮 -->
        <button class="mobile-menu-btn" @click="toggleMobileMenu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>

        <!-- 移动端分类菜单 -->
        <div class="mobile-menu" :class="{ active: showMobileMenu }">
          <div class="mobile-menu-header">
            <div class="header-left">
              <h3>分类导航</h3>
              <img :src="githubLogo" alt="GitHub" class="header-github-icon" @click="openGitHub" />
            </div>
            <button class="close-btn" @click="closeMobileMenu">×</button>
          </div>
                    <ul class="mobile-category-list">
            <li
              v-for="category in categories"
              :key="category.id"
              class="mobile-category-item"
              @click="scrollToCategoryMobile(category.id)"
            >
              <span class="category-icon">{{ category.icon }}</span>
              <span class="category-name">{{ category.name }}</span>
            </li>
          </ul>
        </div>

        <!-- 移动端菜单遮罩 -->
        <div class="mobile-menu-overlay" :class="{ active: showMobileMenu }" @click="closeMobileMenu"></div>
      </header>

      <!-- 导航内容区 -->
      <div ref="contentAreaRef" class="content-area">
        <!-- 加载状态 -->
        <div v-if="loading" class="loading">
          <div class="loading-spinner"></div>
          <p>加载中...</p>
        </div>

        <!-- 错误状态 -->
        <div v-else-if="error" class="error">
          <p>{{ error }}</p>
          <button @click="fetchCategories" class="retry-btn">重试</button>
        </div>

                <!-- 分类内容 -->
        <div v-else class="categories-container">
          <section class="directory-hero" aria-labelledby="directory-title">
            <p class="directory-eyebrow">{{ filteredSiteCount }} tools across {{ visibleCategoryCount }} categories</p>
            <h1 id="directory-title">发现值得收藏的 AI Agent 与开源工具</h1>
            <p class="directory-intro">按分类浏览你的数字工作台，快速找到下一件趁手的工具。</p>
          </section>

          <section class="directory-toolbar" aria-label="工具筛选">
            <div class="directory-quick-filters" role="group" aria-label="快捷筛选">
              <button
                v-for="filter in quickFilters"
                :key="filter.id"
                type="button"
                :class="{ 'is-active': activeQuickFilter === filter.id }"
                :aria-pressed="activeQuickFilter === filter.id"
                @click="activeQuickFilter = filter.id"
              >
                {{ filter.label }}
              </button>
            </div>
            <label class="directory-search">
              <span aria-hidden="true">⌕</span>
              <input v-model="directoryQuery" type="search" placeholder="Search tools..." />
            </label>
            <label class="directory-select">
              <span>分类</span>
              <select v-model="activeCategoryId">
                <option value="all">全部分类</option>
                <option v-for="category in categories" :key="category.id" :value="String(category.id)">{{ category.name }}</option>
              </select>
            </label>
            <label class="directory-select">
              <span>排序</span>
              <select v-model="sortMode">
                <option value="default">默认顺序</option>
                <option value="name">名称 A-Z</option>
                <option value="updated">最近更新</option>
              </select>
            </label>
            <div class="directory-view-toggle" role="group" aria-label="查看方式">
              <button
                type="button"
                :class="{ 'is-active': viewMode === 'grid' }"
                :aria-pressed="viewMode === 'grid'"
                aria-label="网格查看"
                title="网格查看"
                @click="setViewMode('grid')"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path :d="gridViewIcon" />
                </svg>
              </button>
              <button
                type="button"
                :class="{ 'is-active': viewMode === 'list' }"
                :aria-pressed="viewMode === 'list'"
                aria-label="列表查看"
                title="列表查看"
                @click="setViewMode('list')"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path :d="listViewIcon" />
                </svg>
              </button>
            </div>
            <button v-if="hasActiveFilters" type="button" class="clear-filters-button" @click="clearFilters">
              清除筛选
            </button>
          </section>

          <p v-if="!filteredSiteCount" class="directory-empty">没有找到匹配的工具。</p>
          <section
            v-for="category in displayedCategories"
            :key="category.id"
            class="category-section"
            :id="`category-${category.id}`"
          >
            <h2 class="category-title">
              <span class="category-icon">{{ category.icon }}</span>
              <span class="category-name">{{ category.name }}</span>
              <span class="category-count-label">{{ category.sites.length }} 个工具</span>
            </h2>

            <div :id="`category-sites-${category.id}`" class="sites-grid" :class="{ 'is-list-view': viewMode === 'list' }">
              <article v-for="site in getVisibleCategorySites(category)" :key="site.id" class="site-card">
                <button
                  type="button"
                  class="site-detail-trigger"
                  :aria-label="`查看 ${site.name} 的产品详情`"
                  :data-product-key="getProductKey(category, site)"
                  @click="openProductDetails(site, category)"
                >
                  <div class="site-icon" :style="getSharedElementStyle('product-icon', category, site)">
                    <img :src="site.icon" :alt="site.name" width="28" height="28" loading="lazy" decoding="async" @error="handleImageError" />
                  </div>
                  <div class="site-info">
                    <h3 class="site-name" :style="getSharedElementStyle('product-title', category, site)">
                      <template v-for="(segment, index) in getHighlightedTextSegments(site.name)" :key="index">
                        <mark v-if="segment.match">{{ segment.text }}</mark>
                        <template v-else>{{ segment.text }}</template>
                      </template>
                    </h3>
                    <p class="site-description">
                      <template v-for="(segment, index) in getHighlightedTextSegments(getSiteDescription(site))" :key="index">
                        <mark v-if="segment.match">{{ segment.text }}</mark>
                        <template v-else>{{ segment.text }}</template>
                      </template>
                    </p>
                    <p v-if="getSiteMatchLabel(category, site)" class="site-search-match">
                      <template v-for="(segment, index) in getHighlightedTextSegments(getSiteMatchLabel(category, site))" :key="index">
                        <mark v-if="segment.match">{{ segment.text }}</mark>
                        <template v-else>{{ segment.text }}</template>
                      </template>
                    </p>
                    <PlatformSupport
                      class="site-platforms"
                      :platforms="getSitePlatforms(site)"
                      compact
                    />
                  </div>
                </button>

                <footer class="site-card-footer">
                  <a
                    :href="site.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="product-home-link"
                  >
                    产品主页 <span aria-hidden="true">↗</span>
                  </a>
                  <p class="site-update" :class="`is-${getUpdateState(site)}`">
                    <span>Last Update</span>
                    <time v-if="getUpdateState(site) === 'ready'" :datetime="getUpdateInfo(site).pushedAt">
                      {{ formatLastUpdate(getUpdateInfo(site).pushedAt) }}
                    </time>
                    <span v-else>{{ getLastUpdateLabel(site) }}</span>
                  </p>
                </footer>
              </article>
            </div>
            <button
              v-if="shouldShowCategoryToggle(category)"
              type="button"
              class="category-expand-button"
              :aria-expanded="isCategoryExpanded(category)"
              :aria-controls="`category-sites-${category.id}`"
              @click="toggleCategoryExpanded(category)"
            >
              {{ isCategoryExpanded(category) ? '收起' : `展开其余 ${category.sites.length - CATEGORY_INITIAL_LIMIT} 项` }}
            </button>
          </section>

        </div>
      </div>

      <!-- 备案号默认显示在主内容底部，未配置时不占用空间 -->
      <footer v-if="icpNumber" class="icp-footer">
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
          {{ icpNumber }}
        </a>
      </footer>
    </main>

  </div>
</template>

<script setup>
import { computed, ref, nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useNavigation } from '@/apis/useNavigation.js'
import { fetchRepositoryUpdate, normalizeGitHubRepository } from '@/apis/useRepositoryUpdates.js'
import { useRepositoryCatalog } from '@/apis/useRepositoryCatalog.js'
import { useThemeStore } from '@/stores/counter.js'
import { mdiViewGridOutline, mdiViewList } from '@mdi/js'
import PlatformSupport from '@/components/PlatformSupport.vue'
// 导入搜索引擎logo图片
import googleLogo from '@/assets/goolge.png'
import baiduLogo from '@/assets/baidu.png'
import bingLogo from '@/assets/bing.png'
import duckLogo from '@/assets/duck.png'
// 导入GitHub logo
import githubLogo from '@/assets/github.png'

// 使用导航API
const { categories, title, icpNumber, defaultSearchEngine, loading, error, fetchCategories } = useNavigation()
const route = useRoute()
const router = useRouter()

// 使用主题store
const themeStore = useThemeStore()

// 响应式数据
const searchQuery = ref('') // 搜索查询
const directoryQuery = ref('')
const activeCategoryId = ref('all')
const sortMode = ref('default')
const viewMode = ref('list')
const activeQuickFilter = ref('all')
const contentAreaRef = ref(null)
const expandedCategoryIds = ref([])
const gridViewIcon = mdiViewGridOutline
const listViewIcon = mdiViewList
const quickFilters = [
  { id: 'all', label: '全部' },
  { id: 'recent', label: '近 7 天' },
  { id: 'web', label: 'Web' },
  { id: 'windows', label: 'Windows' },
  { id: 'macos', label: 'macOS' },
  { id: 'mobile', label: '移动端' },
]
const CATEGORY_INITIAL_LIMIT = 12
const DIRECTORY_RETURN_KEY = 'product-detail-return'
const FILTER_QUERY_KEYS = ['q', 'category', 'filter', 'sort']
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
let filterUrlSyncTimer = null
let filterUrlSyncMode = 'replace'
let filterUrlStateReady = false
let isWritingFilterUrl = false
let isApplyingFilterUrl = false
const selectedEngine = ref('bing') // 选中的搜索引擎，初始值会在组件挂载后更新
const showMobileMenu = ref(false) // 移动端菜单显示状态
const repositoryUpdates = ref({})
let repositoryUpdateTimer = null
const {
  lastFetchedAt: catalogLastFetchedAt,
  fetchRepositoryCatalog,
  getRepositoryRecord,
} = useRepositoryCatalog()

// 锁定功能相关
const isLocked = ref(false) // 是否启用锁定功能
const isUnlocked = ref(false) // 是否已解锁
const unlockPassword = ref('') // 解锁密码输入
const unlocking = ref(false) // 解锁中状态
const unlockError = ref('') // 解锁错误信息

// 搜索引擎配置
const searchEngines = {
  google: {
    url: 'https://www.google.com/search?q=',
    icon: googleLogo,
    placeholder: 'Google (点logo切换搜索引擎'
  },
  baidu: {
    url: 'https://www.baidu.com/s?wd=',
    icon: baiduLogo,
    placeholder: '百度一下(点logo切换搜索引擎'
  },
  bing: {
    url: 'https://www.bing.com/search?q=',
    icon: bingLogo,
    placeholder: 'Bing (点logo切换搜索引擎)'
  },
  duckduckgo: {
    url: 'https://duckduckgo.com/?q=',
    icon: duckLogo,
    placeholder: 'DuckDuckGo (点logo切换搜索引擎)'
  }
}

const setViewMode = (mode) => {
  if (!['grid', 'list'].includes(mode)) return

  viewMode.value = mode
  localStorage.setItem('nav_view_mode', mode)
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
    const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000)
    return Number.isFinite(updatedAt) && updatedAt >= sevenDaysAgo
  }

  return true
}

const normalizeQueryValue = (value) => String(Array.isArray(value) ? (value[0] || '') : (value || ''))

const getSearchTerms = () => directoryQuery.value
  .trim()
  .toLowerCase()
  .split(/\s+/)
  .filter(Boolean)

const getExpandedSearchTerms = (term) => [term, ...(searchAliases[term] || [])]

const getSiteSearchEntries = (category, site) => {
  const catalogInfo = getSiteCatalogInfo(site) || {}
  const platforms = getSitePlatforms(site)
  return [
    { label: site.name, value: site.name },
    { label: getSiteDescription(site), value: getSiteDescription(site) },
    { label: `分类：${category.name}`, value: category.name },
    { label: `技术栈：${catalogInfo.language}`, value: catalogInfo.language },
    ...platforms.map((platform) => ({
      label: `适用平台：${platformSearchLabels[platform] || platform}`,
      value: `${platform} ${platformSearchLabels[platform] || ''}`,
    })),
    ...(catalogInfo.features || []).map((feature) => ({ label: `主要特性：${feature}`, value: feature })),
    ...(catalogInfo.topics || []).map((topic) => ({ label: `GitHub Topic：${topic}`, value: topic })),
    { label: catalogInfo.detailedDescription, value: catalogInfo.detailedDescription },
    { label: site.url, value: site.url },
    { label: site.githubRepo, value: site.githubRepo },
  ].filter((entry) => entry.value)
}

const entryMatchesTerm = (entry, term) => {
  const value = String(entry.value).toLowerCase()
  return getExpandedSearchTerms(term).some((candidate) => value.includes(candidate))
}

const matchesSiteSearch = (category, site) => {
  const terms = getSearchTerms()
  if (!terms.length) return true
  const entries = getSiteSearchEntries(category, site)
  return terms.every((term) => entries.some((entry) => entryMatchesTerm(entry, term)))
}

const getSiteMatchLabel = (category, site) => {
  const terms = getSearchTerms()
  if (!terms.length) return ''

  const visibleValues = [site.name, getSiteDescription(site)]
    .filter(Boolean)
    .map((value) => String(value).toLowerCase())
  if (terms.every((term) => visibleValues.some((value) => getExpandedSearchTerms(term).some((candidate) => value.includes(candidate))))) return ''

  return getSiteSearchEntries(category, site)
    .slice(2)
    .find((entry) => terms.some((term) => entryMatchesTerm(entry, term)))?.label || ''
}

const getHighlightedTextSegments = (value) => {
  const text = String(value || '')
  const terms = getSearchTerms().filter((term) => text.toLowerCase().includes(term))
  if (!terms.length) {
    const aliasMatch = getSearchTerms().some((term) => (searchAliases[term] || [])
      .some((candidate) => text.toLowerCase().includes(candidate)))
    return [{ text, match: aliasMatch }]
  }

  const pattern = new RegExp(`(${terms
    .sort((a, b) => b.length - a.length)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|')})`, 'ig')
  return text.split(pattern).filter(Boolean).map((segment) => ({
    text: segment,
    match: terms.includes(segment.toLowerCase()),
  }))
}

const displayedCategories = computed(() => {
  const categoryId = String(activeCategoryId.value)

  return categories.value
    .filter((category) => categoryId === 'all' || String(category.id) === categoryId)
    .map((category) => {
      const sites = (category.sites || [])
        .filter((site) => matchesSiteSearch(category, site) && matchesQuickFilter(site))
        .slice()

      if (sortMode.value === 'name') {
        sites.sort((a, b) => String(a.name).localeCompare(String(b.name), 'zh-CN'))
      } else if (sortMode.value === 'updated' || activeQuickFilter.value === 'recent') {
        sites.sort((a, b) => {
          const aPushedAt = getSiteCatalogInfo(a)?.pushedAt || getUpdateInfo(a).pushedAt
          const bPushedAt = getSiteCatalogInfo(b)?.pushedAt || getUpdateInfo(b).pushedAt
          return new Date(bPushedAt || 0).getTime() - new Date(aPushedAt || 0).getTime()
        })
      }

      return { ...category, sites }
    })
    .filter((category) => category.sites.length)
})

const filteredSiteCount = computed(() => displayedCategories.value.reduce((total, category) => total + category.sites.length, 0))
const visibleCategoryCount = computed(() => displayedCategories.value.length)
const hasActiveFilters = computed(() => Boolean(
  directoryQuery.value.trim()
  || activeCategoryId.value !== 'all'
  || sortMode.value !== 'default'
  || activeQuickFilter.value !== 'all'
))

const clearFilters = () => {
  directoryQuery.value = ''
  activeCategoryId.value = 'all'
  sortMode.value = 'default'
  activeQuickFilter.value = 'all'
  expandedCategoryIds.value = []
}

const getFilterQuery = () => ({
  ...(directoryQuery.value.trim() ? { q: directoryQuery.value.trim() } : {}),
  ...(activeCategoryId.value !== 'all' ? { category: activeCategoryId.value } : {}),
  ...(activeQuickFilter.value !== 'all' ? { filter: activeQuickFilter.value } : {}),
  ...(sortMode.value !== 'default' ? { sort: sortMode.value } : {}),
})

const getComparableFilterQuery = (query) => FILTER_QUERY_KEYS
  .map((key) => `${key}=${normalizeQueryValue(query[key])}`)
  .join('&')

const applyFilterQuery = (query) => {
  isApplyingFilterUrl = true
  directoryQuery.value = normalizeQueryValue(query.q)

  const categoryId = normalizeQueryValue(query.category)
  activeCategoryId.value = categories.value.some((category) => String(category.id) === categoryId)
    ? categoryId
    : 'all'

  const quickFilter = normalizeQueryValue(query.filter)
  activeQuickFilter.value = quickFilters.some((filter) => filter.id === quickFilter) ? quickFilter : 'all'

  const nextSortMode = normalizeQueryValue(query.sort)
  sortMode.value = ['name', 'updated'].includes(nextSortMode) ? nextSortMode : 'default'
  expandedCategoryIds.value = []
  isApplyingFilterUrl = false
}

const syncFiltersToUrl = async (mode = 'replace') => {
  if (!filterUrlStateReady || isApplyingFilterUrl || route.name !== 'home') return
  const filterQuery = getFilterQuery()
  if (getComparableFilterQuery(route.query) === getComparableFilterQuery(filterQuery)) return

  isWritingFilterUrl = true
  const preservedQuery = Object.fromEntries(
    Object.entries(route.query).filter(([key]) => !FILTER_QUERY_KEYS.includes(key))
  )
  try {
    await router[mode]({ name: 'home', query: { ...preservedQuery, ...filterQuery } })
  } finally {
    isWritingFilterUrl = false
  }
}

const scheduleFilterUrlSync = (mode = 'replace') => {
  if (!filterUrlStateReady || isApplyingFilterUrl) return
  if (mode === 'push') filterUrlSyncMode = 'push'
  if (filterUrlSyncTimer !== null) window.clearTimeout(filterUrlSyncTimer)
  filterUrlSyncTimer = window.setTimeout(() => {
    filterUrlSyncTimer = null
    const navigationMode = filterUrlSyncMode
    filterUrlSyncMode = 'replace'
    syncFiltersToUrl(navigationMode)
  }, 180)
}

const isCategoryExpanded = (category) => expandedCategoryIds.value.includes(String(category.id))

const toggleCategoryExpanded = (category) => {
  const categoryId = String(category.id)
  expandedCategoryIds.value = isCategoryExpanded(category)
    ? expandedCategoryIds.value.filter((id) => id !== categoryId)
    : [...expandedCategoryIds.value, categoryId]
}

const shouldShowCategoryToggle = (category) => (
  !directoryQuery.value.trim()
  && activeCategoryId.value === 'all'
  && category.sites.length > CATEGORY_INITIAL_LIMIT
)

const getVisibleCategorySites = (category) => {
  if (!shouldShowCategoryToggle(category) || isCategoryExpanded(category)) return category.sites
  return category.sites.slice(0, CATEGORY_INITIAL_LIMIT)
}

const getRepositoryForSite = (site) => normalizeGitHubRepository(site.githubRepo || site.github || site.url)

const getSiteCatalogInfo = (site) => getRepositoryRecord(getRepositoryForSite(site))

const getSiteDescription = (site) => getSiteCatalogInfo(site)?.shortDescription || site.description || '暂无产品介绍'

const getSitePlatforms = (site) => {
  const platforms = getSiteCatalogInfo(site)?.platforms
  if (Array.isArray(platforms)) return platforms
  return getRepositoryForSite(site) ? [] : ['web']
}

const catalogLastFetchedLabel = computed(() => {
  if (!catalogLastFetchedAt.value) return '等待首次同步'

  const date = new Date(catalogLastFetchedAt.value)
  if (Number.isNaN(date.getTime())) return '暂无记录'

  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Shanghai',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
})

const getUpdateInfo = (site) => repositoryUpdates.value[site.id] || { state: getRepositoryForSite(site) ? 'loading' : 'unavailable' }

const getUpdateState = (site) => getUpdateInfo(site).state

const getLastUpdateLabel = (site) => {
  const updateInfo = getUpdateInfo(site)

  if (updateInfo.state === 'loading') return '读取中'
  if (updateInfo.state === 'error') return '暂时无法获取'
  return '未关联 GitHub'
}

const formatLastUpdate = (value) => {
  if (!value) return '暂无记录'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '暂无记录'

  const day = String(date.getUTCDate()).padStart(2, '0')
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const year = String(date.getUTCFullYear())

  return `${day}/${month}/${year}`
}

const loadRepositoryUpdates = async () => {
  await fetchRepositoryCatalog()
  const sitesByRepository = new Map()

  categories.value.forEach((category) => {
    category.sites?.forEach((site) => {
      const repository = getRepositoryForSite(site)
      if (!repository) return

      const sites = sitesByRepository.get(repository) || []
      sites.push(site)
      sitesByRepository.set(repository, sites)
      repositoryUpdates.value[site.id] = { state: 'loading' }
    })
  })

  await Promise.all([...sitesByRepository.entries()].map(async ([repository, sites]) => {
    const catalogInfo = getRepositoryRecord(repository)
    if (catalogInfo?.pushedAt) {
      sites.forEach((site) => {
        repositoryUpdates.value[site.id] = {
          state: 'ready',
          repository: catalogInfo.repository || repository,
          pushedAt: catalogInfo.pushedAt,
          htmlUrl: catalogInfo.htmlUrl || `https://github.com/${repository}`,
        }
      })
      return
    }

    try {
      const update = await fetchRepositoryUpdate(repository)
      sites.forEach((site) => {
        repositoryUpdates.value[site.id] = { state: 'ready', ...update }
      })
    } catch (error) {
      sites.forEach((site) => {
        repositoryUpdates.value[site.id] = { state: 'error', error: error.message }
      })
    }
  }))
}

const getProductKey = (category, site) => `${category.id}:${site.id}`

const createSharedElementName = (part, category, site) => {
  const productKey = getProductKey(category, site).replace(/[^A-Za-z0-9_-]/g, '-')
  return `${part}-${productKey}`
}

const getSharedElementStyle = (part, category, site) => ({
  '--shared-element-transition-name': createSharedElementName(part, category, site),
})

const saveDirectoryState = (category, site) => {
  sessionStorage.setItem(DIRECTORY_RETURN_KEY, JSON.stringify({
    categoryId: category.id,
    siteId: site.id,
    scrollTop: contentAreaRef.value?.scrollTop ?? 0,
    directoryQuery: directoryQuery.value,
    activeCategoryId: activeCategoryId.value,
    sortMode: sortMode.value,
    viewMode: viewMode.value,
    activeQuickFilter: activeQuickFilter.value,
    expandedCategoryIds: expandedCategoryIds.value,
  }))
}

const restoreProductPosition = async () => {
  const restoreData = sessionStorage.getItem(DIRECTORY_RETURN_KEY)
  if (!restoreData) return

  sessionStorage.removeItem(DIRECTORY_RETURN_KEY)

  try {
    const {
      categoryId,
      siteId,
      scrollTop,
      directoryQuery: savedQuery,
      activeCategoryId: savedCategoryId,
      sortMode: savedSortMode,
      viewMode: savedViewMode,
      activeQuickFilter: savedQuickFilter,
      expandedCategoryIds: savedExpandedCategoryIds,
    } = JSON.parse(restoreData)

    directoryQuery.value = typeof savedQuery === 'string' ? savedQuery : ''
    activeCategoryId.value = typeof savedCategoryId === 'string' ? savedCategoryId : 'all'
    if (['default', 'name', 'updated'].includes(savedSortMode)) sortMode.value = savedSortMode
    if (['grid', 'list'].includes(savedViewMode)) viewMode.value = savedViewMode
    if (quickFilters.some((filter) => filter.id === savedQuickFilter)) activeQuickFilter.value = savedQuickFilter
    expandedCategoryIds.value = Array.isArray(savedExpandedCategoryIds)
      ? savedExpandedCategoryIds.filter((id) => typeof id === 'string')
      : []

    await nextTick()
    const productKey = `${categoryId}:${siteId}`
    const contentArea = contentAreaRef.value
    const trigger = document.querySelector(`[data-product-key="${productKey}"]`)

    if (contentArea && Number.isFinite(scrollTop)) contentArea.scrollTop = scrollTop
    trigger?.focus({ preventScroll: true })
  } catch {
    // Ignore stale values left by a previous browser session.
  }
}

const openProductDetails = async (site, category) => {
  if (filterUrlSyncTimer !== null) {
    window.clearTimeout(filterUrlSyncTimer)
    filterUrlSyncTimer = null
  }
  filterUrlSyncMode = 'replace'
  await syncFiltersToUrl('replace')
  saveDirectoryState(category, site)

  const navigateToDetail = async () => {
    await router.push({
      name: 'product-detail',
      params: {
        categoryId: category.id,
        siteId: site.id,
      },
    })
    await nextTick()
  }

  if (typeof document.startViewTransition === 'function') {
    const transition = document.startViewTransition(navigateToDetail)
    transition.finished.catch(() => {})
    return
  }

  await navigateToDetail()
}

// 自定义固定时间滚动函数
const smoothScrollTo = (container, targetTop, duration = 600) => {
  const startTop = container.scrollTop
  const distance = targetTop - startTop
  let startTime = null

  const animateScroll = (currentTime) => {
    if (startTime === null) startTime = currentTime
    const timeElapsed = currentTime - startTime
    const progress = Math.min(timeElapsed / duration, 1)

    // 使用缓动函数 (easeInOutCubic)
    const ease = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2

    container.scrollTop = startTop + distance * ease

    if (progress < 1) {
      requestAnimationFrame(animateScroll)
    }
  }

  requestAnimationFrame(animateScroll)
}

// 滚动到指定分类
const scrollToCategory = (categoryId) => {
  const element = document.getElementById(`category-${categoryId}`)
  const container = document.querySelector('.content-area')

  if (element && container) {
    // 检查是否为移动端
    const isMobile = window.innerWidth <= 768

    let targetTop = 0

    if (isMobile) {
      // 移动端：在 content-area 容器内滚动
      const elementOffsetTop = element.offsetTop
      const searchHeaderHeight = 80 // 固定高度，因为搜索框是fixed定位
      targetTop = elementOffsetTop - searchHeaderHeight
    } else {
      // 桌面端：在容器内滚动
      const searchHeader = document.querySelector('.search-header')
      const elementOffsetTop = element.offsetTop
      const searchHeaderHeight = searchHeader ? searchHeader.offsetHeight + 20 : 100
      targetTop = elementOffsetTop - searchHeaderHeight
    }

    // 使用固定时间滚动（600毫秒）
    smoothScrollTo(container, Math.max(0, targetTop), 600)
  }
}

// 检查是否启用锁定功能
const checkLockStatus = () => {
  const openLock = import.meta.env.VITE_OPEN_LOCK
  if (openLock && openLock.trim() !== '') {
    isLocked.value = true
    // 检查是否已经解锁过
    const savedUnlock = localStorage.getItem('nav_unlocked')
    if (savedUnlock === 'true') {
      isUnlocked.value = true
    }
  } else {
    isLocked.value = false
    isUnlocked.value = true // 如果没有启用锁定，默认为解锁状态
  }
}

// 处理解锁（通过服务端验证）
const handleUnlock = async () => {
  unlocking.value = true
  unlockError.value = ''

  try {
    const response = await fetch('/api/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: unlockPassword.value }),
    })

    const result = await response.json()

    if (!result.success) {
      throw new Error(result.error || '访问密钥错误，请重新输入')
    }

    isUnlocked.value = true
    localStorage.setItem('nav_unlocked', 'true')
    unlockPassword.value = ''
  } catch (error) {
    unlockError.value = error.message
  } finally {
    unlocking.value = false
  }
}

// 处理搜索
const handleSearch = () => {
  if (!searchQuery.value.trim()) return

  const engine = searchEngines[selectedEngine.value]
  const url = engine.url + encodeURIComponent(searchQuery.value)
  window.open(url, '_blank')
}

// 处理图片加载错误
const handleImageError = (event) => {
  // 设置默认的 favicon.ico 作为 fallback 图片
  event.target.src = '/favicon.ico'
  event.target.onerror = null // 防止无限循环
}

// 移动端菜单控制
const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
  // 控制body滚动
  if (showMobileMenu.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

const closeMobileMenu = () => {
  showMobileMenu.value = false
  // 恢复body滚动
  document.body.style.overflow = ''
}

// 移动端分类滚动
const scrollToCategoryMobile = (categoryId) => {
  closeMobileMenu() // 先关闭菜单

  // 稍微延迟一下再滚动，确保菜单关闭动画完成
  setTimeout(() => {
    scrollToCategory(categoryId)
  }, 200)
}

// 打开GitHub项目页面
const openGitHub = () => {
  window.open('https://github.com/maodeyu180/mao_nav', '_blank')
}

watch(directoryQuery, () => scheduleFilterUrlSync('replace'))
watch([activeCategoryId, activeQuickFilter, sortMode], () => scheduleFilterUrlSync('push'))
watch(() => route.query, (query) => {
  if (!filterUrlStateReady || isWritingFilterUrl || route.name !== 'home') return
  if (getComparableFilterQuery(query) === getComparableFilterQuery(getFilterQuery())) return
  applyFilterQuery(query)
}, { deep: true })

// 组件挂载时获取数据
onMounted(async () => {
  checkLockStatus() // 检查锁定状态
  const savedViewMode = localStorage.getItem('nav_view_mode')
  if (['grid', 'list'].includes(savedViewMode)) viewMode.value = savedViewMode
  await fetchCategories()
  await fetchRepositoryCatalog()
  applyFilterQuery(route.query)
  filterUrlStateReady = true
  // 设置默认搜索引擎
  selectedEngine.value = defaultSearchEngine.value
  await nextTick()
  await restoreProductPosition()
  await syncFiltersToUrl()

  const refreshRepositoryUpdates = () => {
    repositoryUpdateTimer = null
    loadRepositoryUpdates()
  }

  if (typeof window.requestIdleCallback === 'function') {
    repositoryUpdateTimer = window.requestIdleCallback(refreshRepositoryUpdates, { timeout: 1200 })
  } else {
    repositoryUpdateTimer = window.setTimeout(refreshRepositoryUpdates, 0)
  }
})

onUnmounted(() => {
  if (filterUrlSyncTimer !== null) {
    window.clearTimeout(filterUrlSyncTimer)
    filterUrlSyncTimer = null
  }
  filterUrlStateReady = false

  if (repositoryUpdateTimer !== null) {
    if (typeof window.cancelIdleCallback === 'function' && typeof repositoryUpdateTimer === 'number') {
      window.cancelIdleCallback(repositoryUpdateTimer)
    } else {
      window.clearTimeout(repositoryUpdateTimer)
    }
    repositoryUpdateTimer = null
  }

  if (route.name !== 'product-detail') sessionStorage.removeItem(DIRECTORY_RETURN_KEY)
})
</script>

<style scoped>
/* 锁定界面样式 */
.lock-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #2c3e50;
  padding: 20px;
  z-index: 9999;
}

.lock-box {
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.lock-box .lock-title {
  color: #2d3748;
  margin-bottom: 8px;
  font-size: 28px;
  font-weight: 600;
}

.lock-description {
  color: #718096;
  margin-bottom: 30px;
  font-size: 16px;
}

.lock-box .form-group {
  margin-bottom: 20px;
  text-align: left;
}

.lock-box .form-group label {
  display: block;
  margin-bottom: 8px;
  color: #4a5568;
  font-weight: 500;
  font-size: 14px;
}

.lock-box .form-input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease, box-shadow 200ms ease;
  background: #fff;
}

.lock-box .form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.unlock-btn {
  width: 100%;
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: box-shadow 200ms ease, transform 200ms ease, opacity 200ms ease;
  margin-top: 10px;
}

.unlock-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
}

.unlock-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.lock-box .error-message {
  margin-top: 15px;
  padding: 12px;
  background: #fed7d7;
  color: #c53030;
  border-radius: 8px;
  font-size: 14px;
  border: 1px solid #feb2b2;
}

.nav-home {
  display: flex;
  min-height: 100vh;
  background-color: #f5f7fa;
}

/* 左侧边栏样式 */
.sidebar {
  width: 280px;
  background-color: #2c3e50;
  color: white;
  padding: 0;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  height: 100vh;
  overflow: hidden;
  flex-shrink: 0;
}

.logo-section {
  display: flex;
  align-items: center;
  padding-left: 20px;
  padding-top: 13px;
  padding-bottom: 13px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo {
  width: 55px;
  height: 55px;
  border-radius: 12px;
  margin-right: 15px;
}

.site-title {
  font-size: 24px;
  font-weight: 600;
  margin: 0;
  color: white;
}

.category-nav {
  padding: 20px 0;
  height: calc(100vh - 180px); /* 为底部留出空间 */
  overflow-y: auto;
}

.nav-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 20px 15px;
  color: #bdc3c7;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.category-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.category-item {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;
  transition: background-color 200ms ease, box-shadow 200ms ease, color 200ms ease;
  position: relative;
}

.category-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
  box-shadow: inset 4px 0 0 var(--color-accent);
}

.category-icon {
  font-size: 18px;
  margin-right: 12px;
  width: 20px;
  text-align: center;
}

.category-name {
  font-size: 15px;
  font-weight: 500;
}

/* 左侧边栏底部 */
.sidebar-footer {
  padding: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: auto;
}

.github-link {
  display: flex;
  align-items: center;
  color: #bdc3c7;
  text-decoration: none;
  padding: 8px 12px;
  border-radius: 6px;
  transition: background-color 200ms ease, color 200ms ease, transform 200ms ease;
  font-size: 14px;
}

.github-link:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  transform: translateY(-1px);
}

.github-link svg {
  margin-right: 8px;
  transition: transform 0.3s ease;
}

.github-link:hover svg {
  transform: scale(1.1);
}

/* 右侧主内容区样式 */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.search-header {
  background: white;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 15px;
}

.search-container {
  display: flex;
  max-width: 600px;
  margin: 0 auto;
  gap: 0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  flex: 1;
}

.catalog-status {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 7px;
  margin: 0;
  color: #66727f;
  font-size: 12px;
  line-height: 1.4;
  white-space: nowrap;
}

.catalog-status-dot {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: #2f9e62;
  box-shadow: 0 0 0 3px rgba(47, 158, 98, 0.12);
}

.catalog-status.is-pending .catalog-status-dot {
  background: var(--color-text-subtle);
  box-shadow: none;
}

@media (max-width: 768px) {
  .search-container {
    margin: 0;
    max-width: none;
  }

  .search-header {
    flex-wrap: wrap;
    row-gap: 9px;
  }

  .catalog-status {
    order: 5;
    width: 100%;
    justify-content: center;
    font-size: 11px;
  }
}

.search-engine-selector {
  position: relative;
  display: flex;
  align-items: center;
  background: #f8f9fa;
  border-right: 1px solid #e9ecef;
  transition: background-color 0.2s ease;
}

.search-engine-selector:hover {
  background: #e9ecef;
}

.engine-logo {
  width: 24px;
  height: 24px;
  margin: 8px;
  object-fit: contain;
  pointer-events: none;
  border-radius: 4px;
}

.engine-select {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  border: none;
  outline: none;
  background: transparent;
}

.search-input {
  flex: 1;
  border: none;
  padding: 12px 16px;
  font-size: 16px;
  outline: none;
  background: white;
}

.search-input::placeholder {
  color: #95a5a6;
}

/* 移动端菜单按钮 */
.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  color: #2c3e50;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  transition: background-color 0.2s ease;
}

.mobile-menu-btn:hover {
  background: #f8f9fa;
}

/* 移动端菜单 */
.mobile-menu {
  position: fixed;
  top: 0;
  right: -100%;
  width: 240px;
  height: 100vh;
  background: white;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
  z-index: 1001;
  transition: right 0.3s ease;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
}

.mobile-menu.active {
  right: 0;
}

.mobile-menu-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #e9ecef;
  background: #2c3e50;
  color: white;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.mobile-menu-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.header-github-icon {
  width: 30px;
  height: 30px;
  cursor: pointer;
  border-radius: 4px;
  transition: opacity 200ms ease, transform 200ms ease;
  opacity: 0.8;
}

.header-github-icon:hover {
  opacity: 1;
  transform: scale(1.1);
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: background-color 0.2s ease;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.mobile-category-list {
  list-style: none;
  padding: 0;
  margin: 0;
  flex: 1;
  overflow-y: auto;
  padding-bottom: 160px; /* 增加底部内边距确保最后一项完全可见 */
}

.mobile-category-item {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-bottom: 1px solid #f8f9fa;
}

.mobile-category-item:hover {
  background: #f8f9fa;
}

.mobile-category-item .category-icon {
  font-size: 20px;
  margin-right: 12px;
  width: 24px;
  text-align: center;
}

.mobile-category-item .category-name {
  font-size: 16px;
  font-weight: 500;
  color: #2c3e50;
}



/* 移动端菜单遮罩 */
.mobile-menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.mobile-menu-overlay.active {
  opacity: 1;
  visibility: visible;
}

/* 内容区域样式 */
.content-area {
  flex: 1;
  padding: 30px;
  padding-bottom: 400px;
  overflow-y: auto;
}

.loading, .error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  color: var(--color-text-meta);
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #ecf0f1;
  border-top: 4px solid var(--color-accent);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.retry-btn {
  margin-top: 10px;
  padding: 8px 16px;
  background: var(--color-accent-fill);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.categories-container {
  max-width: 1200px;
  margin: 0 auto;
}

.category-section {
  margin-bottom: 50px;
}

.category-title {
  font-size: 32px;
  font-weight: 600;
  margin-bottom: 25px;
  color: #2c3e50;
  display: flex;
  align-items: center;
}

.category-title .category-icon {
  font-size: 32px;
  margin-right: 16px;
}

.category-title .category-name {
  margin-left: 10px;
  font-size: 26px;
}

.sites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.site-card {
  background: white;
  border: 1px solid #e1e7ed;
  border-radius: 8px;
  color: inherit;
  overflow: hidden;
}

.site-detail-trigger {
  width: 100%;
  min-height: 104px;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
  transition: background-color 160ms ease, transform 160ms ease;
}

.site-detail-trigger:hover {
  background: #f6f9fc;
}

.site-detail-trigger:active {
  transform: scale(0.96);
}

.site-detail-trigger:focus-visible,
.product-home-link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.site-icon {
  width: 48px;
  height: 48px;
  min-width: 48px;
  flex-shrink: 0;
  margin: 0;
  border-radius: 8px;
  overflow: hidden;
  background: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
  view-transition-name: var(--shared-element-transition-name, none);
}

.site-icon img {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.site-info {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.site-name {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 5px 0;
  color: #2c3e50;
  view-transition-name: var(--shared-element-transition-name, none);
}

.site-description {
  font-size: 14px;
  color: var(--color-text-body);
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.site-platforms {
  margin-top: 9px;
}

.site-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 20px;
  border-top: 1px solid #e8edf2;
}

.product-home-link {
  color: var(--color-accent);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
}

.product-home-link:hover {
  text-decoration: underline;
}

.site-update {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 4px;
  margin: 0;
  color: #66727f;
  font-size: 12px;
  line-height: 1.4;
  text-align: right;
}

.site-update time {
  color: #283644;
  font-variant-numeric: tabular-nums;
}

.site-update.is-loading {
  color: #66727f;
}

.site-update.is-error {
  color: #a34b16;
}

/* 备案信息 */
.icp-footer {
  flex-shrink: 0;
  padding: 10px 20px;
  text-align: center;
  background: white;
  border-top: 1px solid #e9ecef;
  font-size: 13px;
}

.icp-footer a {
  color: var(--color-text-meta);
  text-decoration: none;
  transition: color 0.2s ease;
}

.icp-footer a:hover {
  color: var(--color-accent);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .nav-home {
    flex-direction: column;
    height: 100vh;
    height: 100svh; /* 使用动态视口高度 */
    overflow: hidden;
  }

  .sidebar {
    display: none; /* 在移动端隐藏左侧边栏 */
  }

  .main-content {
    flex: 1;
    height: 100vh;
    height: 100svh; /* 使用动态视口高度，更准确 */
    margin-left: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .search-header {
    padding: 15px 20px;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 500;
    background: white;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  .content-area {
    flex: 1;
    padding: 20px 15px;
    padding-top: 126px; /* 为搜索框与抓取日期留出空间 */
    padding-bottom: 300px; /* 增加底部padding确保内容可以完全滚动 */
    overflow-y: auto;
    -webkit-overflow-scrolling: touch; /* iOS平滑滚动 */
  }

  .mobile-menu-btn {
    display: block; /* 在移动端显示菜单按钮 */
    flex-shrink: 0;
  }

  .sites-grid {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .site-card {
    padding: 0;
  }

  .site-detail-trigger {
    min-height: 0;
    flex-direction: column;
    gap: 8px;
    padding: 12px;
    text-align: center;
  }

  .site-card .site-icon {
    margin: 0;
  }

  .site-card .site-name {
    font-size: 15px;
  }

  .site-card .site-description {
    font-size: 12px;
  }

  .site-card-footer {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
    padding: 10px 12px;
  }

  .site-update {
    justify-content: flex-start;
    text-align: left;
  }

  .category-title {
    font-size: 24px;
    margin-bottom: 20px;
  }

  .category-title .category-icon {
    font-size: 28px;
    margin-right: 12px;
  }

  .category-title .category-name {
    font-size: 22px;
  }

  .icp-footer {
    padding: 8px 15px;
    font-size: 12px;
  }
}

/* 主题切换按钮样式 */
.theme-toggle-btn {
  background: none;
  border: none;
  color: #2c3e50;
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
  transition: background-color 200ms ease, transform 200ms ease;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 10px;
}

.theme-toggle-btn:hover {
  background: #f8f9fa;
  transform: scale(1.1);
}

/* 暗色模式样式 */
.dark .nav-home {
  background-color: #1a1a1a;
}

.dark .sidebar {
  background-color: #1e293b;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.3);
}

.dark .search-header {
  background: #1e293b;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.dark .theme-toggle-btn {
  color: #e2e8f0;
}

.dark .theme-toggle-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.dark .mobile-menu-btn {
  color: #e2e8f0;
}

.dark .mobile-menu-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.dark .search-container {
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.dark .search-engine-selector {
  background: #374151;
  border-right: 1px solid #4b5563;
}

.dark .search-engine-selector:hover {
  background: #4b5563;
}

.dark .search-input {
  background: #374151;
  color: #e2e8f0;
  border: none;
}

.dark .search-input::placeholder {
  color: var(--color-text-meta);
}

.dark .engine-select {
  background: #374151;
  color: #e2e8f0;
}

.dark .engine-select option {
  background: #374151;
  color: #e2e8f0;
}

.dark .content-area {
  background: #1a1a1a;
}

.dark .site-card {
  background: #374151;
  border: 1px solid #4b5563;
  color: #e2e8f0;
}

.dark .site-detail-trigger:hover {
  background: #465468;
}

.dark .site-name {
  color: #e2e8f0;
}

.dark .site-icon {
  background: #4b5563;
}

.dark .site-card-footer {
  border-color: #4b5563;
}

.dark .category-title {
  color: #e2e8f0;
}

.dark .mobile-menu {
  background: #1e293b;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.3);
}

.dark .mobile-category-item {
  border-bottom: 1px solid #374151;
}

.dark .mobile-category-item:hover {
  background: #374151;
}

.dark .mobile-category-item .category-name {
  color: #e2e8f0;
}

.dark .icp-footer {
  background: #1e293b;
  border-top-color: #374151;
}

.dark .icp-footer a {
  color: var(--color-text-meta);
}

.dark .icp-footer a:hover {
  color: #60a5fa;
}

.dark .loading,
.dark .error {
  color: var(--color-text-meta);
}

.dark .retry-btn {
  background: var(--color-accent-fill);
  color: white;
}

.dark .retry-btn:hover {
  background: #2563eb;
}

/* 锁定界面暗色模式 */
.dark .lock-container {
  background: #0f172a;
}

.dark .lock-box {
  background: #1e293b;
  color: #e2e8f0;
}

.dark .lock-box .lock-title {
  color: #e2e8f0;
}

.dark .lock-description {
  color: #94a3b8;
}

.dark .lock-box .form-group label {
  color: #cbd5e1;
}

.dark .lock-box .form-input {
  background: #374151;
  border: 2px solid #4b5563;
  color: #e2e8f0;
}

.dark .lock-box .form-input:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.dark .unlock-btn {
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
}

.dark .unlock-btn:hover:not(:disabled) {
  box-shadow: 0 10px 30px rgba(59, 130, 246, 0.4);
}

/* VibeIndex-inspired directory treatment */
.nav-home {
  background: #f7f8fa;
  color: #20242a;
}

.sidebar {
  width: 248px;
  background: #ffffff;
  color: #20242a;
  border-right: 1px solid #e5e7eb;
  box-shadow: none;
}

.logo-section {
  padding: 22px 20px;
  border-bottom-color: #eef0f2;
}

.logo {
  width: 40px;
  height: 40px;
  margin-right: 12px;
  border-radius: 10px;
}

.site-title {
  color: #17191c;
  font-size: 17px;
  font-weight: 700;
}

.category-nav {
  height: calc(100vh - 138px);
  padding: 24px 12px;
}

.nav-title {
  margin: 0 12px 12px;
  color: #8a9098;
  font-size: 11px;
  letter-spacing: 0.1em;
}

.category-item {
  gap: 8px;
  margin: 2px 0;
  padding: 9px 12px;
  border-radius: 6px;
  color: #5f6670;
}

.category-item:hover {
  background: #f0f2f4;
  box-shadow: none;
  color: #17191c;
}

.category-item .category-icon {
  margin-right: 2px;
  font-size: 16px;
}

.category-item .category-name {
  flex: 1;
  font-size: 13px;
}

.category-count {
  color: #a0a6ae;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.sidebar-footer {
  padding: 16px 20px;
  border-top-color: #eef0f2;
}

.github-link {
  color: #757c85;
  padding: 8px 0;
}

.github-link:hover {
  background: transparent;
  color: #17191c;
  transform: none;
}

.main-content {
  background: #f7f8fa;
}

.search-header {
  min-height: 68px;
  padding: 14px clamp(20px, 4vw, 52px);
  border-bottom: 1px solid #e5e7eb;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: none;
}

.search-container {
  max-width: 560px;
  border: 1px solid #e0e3e7;
  border-radius: 6px;
  box-shadow: none;
}

.search-input {
  background: #ffffff;
  color: #20242a;
}

.theme-toggle-btn {
  margin-right: 0;
  color: #626a74;
}

.theme-toggle-btn:hover {
  background: #f0f2f4;
  transform: none;
}

.mobile-brand {
  display: none;
  align-items: center;
  gap: 8px;
  color: #17191c;
  font-size: 15px;
  font-weight: 700;
}

.mobile-brand-logo {
  width: 28px;
  height: 28px;
  border-radius: 7px;
}

.content-area {
  padding: 0 clamp(20px, 4vw, 52px) 120px;
}

.categories-container {
  max-width: 1280px;
}

.directory-hero {
  padding: 64px 0 34px;
}

.directory-eyebrow {
  margin: 0 0 14px;
  color: var(--color-text-subtle);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.directory-hero h2 {
  max-width: 720px;
  margin: 0;
  color: #17191c;
  font-size: clamp(30px, 4vw, 52px);
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1.08;
}

.directory-intro {
  max-width: 620px;
  margin: 16px 0 0;
  color: #69717b;
  font-size: 16px;
}

.directory-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 0 0 34px;
  border-bottom: 1px solid #e3e6ea;
}

.directory-search {
  display: flex;
  align-items: center;
  flex: 1 1 280px;
  min-height: 42px;
  gap: 8px;
  padding: 0 13px;
  border: 1px solid #dfe3e7;
  border-radius: 6px;
  background: #ffffff;
  color: #8c939c;
}

.directory-search input {
  width: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: #20242a;
  font: inherit;
  font-size: 14px;
}

.directory-select {
  display: flex;
  align-items: center;
  min-height: 42px;
  gap: 8px;
  padding: 0 10px 0 13px;
  border: 1px solid #dfe3e7;
  border-radius: 6px;
  background: #ffffff;
  color: var(--color-text-subtle);
  font-size: 12px;
}

.directory-select select {
  border: 0;
  outline: 0;
  background: transparent;
  color: #343a40;
  font: inherit;
  font-size: 13px;
}

.directory-view-toggle {
  display: inline-flex;
  min-height: 42px;
  padding: 3px;
  border: 1px solid #dfe3e7;
  border-radius: 7px;
  background: #ffffff;
}

.directory-view-toggle button {
  width: 34px;
  min-height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--color-text-subtle);
  cursor: pointer;
}

.directory-view-toggle button:hover {
  background: #f0f2f4;
  color: #343a40;
}

.directory-view-toggle button.is-active {
  background: #e9eef5;
  color: var(--color-accent);
}

.directory-view-toggle button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 1px;
}

.directory-view-toggle svg {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

.directory-empty {
  padding: 56px 0;
  color: var(--color-text-subtle);
  text-align: center;
}

.category-section {
  margin-bottom: 56px;
  content-visibility: auto;
  contain-intrinsic-size: auto 720px;
}

.category-title {
  margin: 0 0 18px;
  color: #20242a;
  font-size: 20px;
  font-weight: 700;
}

.category-title .category-icon {
  margin-right: 8px;
  font-size: 20px;
}

.category-title .category-name {
  margin-left: 0;
  font-size: 20px;
}

.sites-grid {
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
}

.site-card {
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 1px 1px rgba(24, 31, 38, 0.02);
  transition: border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
}

.site-card:hover {
  border-color: #cbd1d8;
  box-shadow: 0 10px 26px rgba(24, 31, 38, 0.07);
  transform: translateY(-2px);
}

.site-card-preview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 74px;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 1px solid #edf0f2;
  background: #f5f7f8;
  color: var(--color-text-subtle);
}

.site-card-preview .preview-category {
  overflow: hidden;
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.site-card-preview strong {
  color: var(--color-text-subtle);
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
}

.site-detail-trigger {
  min-height: 138px;
  align-items: flex-start;
  gap: 13px;
  padding: 17px 16px 15px;
}

.site-detail-trigger:hover {
  background: #fbfcfc;
}

.site-icon {
  width: 42px;
  height: 42px;
  min-width: 42px;
  border: 1px solid #e3e7eb;
  border-radius: 9px;
  background: #ffffff;
}

.site-icon img {
  width: 28px;
  height: 28px;
}

.site-name {
  margin-bottom: 6px;
  color: #20242a;
  font-size: 16px;
  font-weight: 700;
}

.site-description {
  color: var(--color-text-body);
  font-size: 13px;
  line-height: 1.55;
}

.site-name mark,
.site-description mark,
.site-search-match mark {
  padding: 0 1px;
  border-radius: 2px;
  background: #fff0a8;
  color: inherit;
}

.site-search-match {
  margin: 7px 0 0;
  overflow: hidden;
  color: var(--color-text-meta);
  font-size: 11px;
  line-height: 1.45;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.site-card-footer {
  min-height: 48px;
  padding: 11px 16px;
  border-top-color: #edf0f2;
}

.product-home-link {
  color: var(--color-accent);
  font-size: 12px;
}

.site-update {
  color: var(--color-text-meta);
  font-size: 11px;
}

.site-update time {
  color: var(--color-text-body);
}

.site-domain {
  display: none;
}

.sites-grid.is-list-view {
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
}

.is-list-view .site-card {
  display: grid;
  grid-template-columns: 152px minmax(0, 1fr) 190px;
  align-items: stretch;
}

.is-list-view .site-card:hover {
  transform: none;
}

.is-list-view .site-card-preview {
  min-height: 104px;
  align-items: flex-start;
  flex-direction: column;
  justify-content: center;
  padding: 14px 16px;
  border-right: 1px solid #edf0f2;
  border-bottom: 0;
}

.is-list-view .site-card-preview strong {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}

.is-list-view .site-detail-trigger {
  min-height: 104px;
  align-items: center;
  padding: 14px 18px;
}

.is-list-view .site-description {
  -webkit-line-clamp: 1;
}

.is-list-view .site-card-footer {
  min-height: 104px;
  align-items: flex-start;
  flex-direction: column;
  justify-content: center;
  padding: 14px 18px;
  border-top: 0;
  border-left: 1px solid #edf0f2;
}

.is-list-view .site-update {
  justify-content: flex-start;
  text-align: left;
}

.icp-footer {
  background: transparent;
  border-top-color: #e5e7eb;
}

.dark .nav-home,
.dark .main-content {
  background: #111315;
}

.dark .catalog-status {
  color: #b5c0ce;
}

.dark .sidebar,
.dark .search-header {
  border-color: #292d32;
  background: #181b1f;
}

.dark .site-title,
.dark .directory-hero h2,
.dark .category-title,
.dark .site-name,
.dark .mobile-brand {
  color: #f1f3f5;
}

.dark .category-item,
.dark .directory-intro {
  color: #aab2bb;
}

.dark .category-item:hover,
.dark .site-detail-trigger:hover {
  background: #20252a;
}

.dark .site-card,
.dark .directory-search,
.dark .directory-select,
.dark .directory-view-toggle {
  border-color: #30363d;
  background: #1b1f23;
}

.dark .directory-view-toggle button {
  color: var(--color-text-subtle);
}

.dark .directory-view-toggle button:hover {
  background: #272c31;
  color: #f1f3f5;
}

.dark .directory-view-toggle button.is-active {
  background: #303944;
  color: var(--color-accent);
}

.dark .site-card-preview {
  border-color: #30363d;
  background: #20252a;
}

.dark .site-card-footer {
  border-color: #30363d;
}

.dark .is-list-view .site-card-preview {
  border-color: #30363d;
}

.dark .directory-search input,
.dark .directory-select select {
  color: #eef1f4;
}

.dark .site-name mark,
.dark .site-description mark,
.dark .site-search-match mark {
  background: #66551c;
  color: #fff4bd;
}

@media (max-width: 768px) {
  .sidebar {
    display: none;
  }

  .mobile-brand {
    display: inline-flex;
  }

  .search-header {
    gap: 10px;
    padding: 12px 15px;
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    flex: 0 0 auto;
  }

  .search-container {
    min-width: 0;
  }

  .content-area {
    padding: 0 15px 90px;
  }

  .directory-hero {
    padding: 42px 0 26px;
  }

  .directory-hero h2 {
    font-size: 32px;
  }

  .directory-toolbar {
    align-items: stretch;
    padding-bottom: 24px;
  }

  .directory-search {
    flex-basis: 100%;
  }

  .directory-select {
    flex: 1;
    justify-content: space-between;
  }

  .directory-view-toggle {
    flex: 0 0 auto;
  }

  .sites-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .site-card-preview {
    min-height: 58px;
    padding: 11px 12px;
  }

  .site-card-preview strong {
    display: none;
  }

  .site-detail-trigger {
    min-height: 164px;
    flex-direction: column;
    gap: 10px;
    padding: 13px 12px;
  }

  .site-name {
    font-size: 14px;
  }

  .site-description {
    font-size: 12px;
  }

  .site-card-footer {
    align-items: flex-start;
    flex-direction: column;
    gap: 6px;
    padding: 10px 12px;
  }

  .site-update {
    justify-content: flex-start;
    text-align: left;
  }

  .is-list-view .site-card {
    display: block;
  }

  .is-list-view .site-card-preview {
    display: none;
  }

  .is-list-view .site-detail-trigger {
    min-height: 106px;
    align-items: center;
    flex-direction: row;
    gap: 12px;
    padding: 13px 14px;
    text-align: left;
  }

  .is-list-view .site-description {
    -webkit-line-clamp: 2;
  }

  .is-list-view .site-card-footer {
    min-height: 48px;
    align-items: center;
    flex-direction: row;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 14px;
    border-top: 1px solid #edf0f2;
    border-left: 0;
  }

  .dark .is-list-view .site-card-footer {
    border-color: #30363d;
  }
}

@media (max-width: 480px) {
  .search-header {
    flex-wrap: wrap;
    row-gap: 10px;
  }

  .mobile-brand {
    flex: 1 1 auto;
    min-width: 0;
  }

  .search-container {
    order: 5;
    flex: 1 0 100%;
    width: 100%;
    max-width: none;
  }
}

/* 图标描边：纯黑 / 纯白 10%，不用带色中性色以免边缘发脏 */
.site-icon img {
  outline: 1px solid rgba(0, 0, 0, 0.1);
  outline-offset: -1px;
}

.dark .site-icon img {
  outline-color: rgba(255, 255, 255, 0.1);
}

/* 按压反馈：统一 0.96，且颜色或背景变化始终同时存在 */
.site-detail-trigger,
.directory-view-toggle button,
.theme-toggle-btn,
.retry-btn {
  transition: background-color 160ms ease, color 160ms ease, scale 160ms ease;
}

.site-detail-trigger:active,
.directory-view-toggle button:active,
.theme-toggle-btn:active,
.retry-btn:active {
  scale: 0.96;
}

/* 降低动效：去掉位移与缩放，颜色反馈保留 */
@media (prefers-reduced-motion: reduce) {
  .site-card,
  .site-card:hover,
  .github-link:hover,
  .header-github-icon:hover,
  .theme-toggle-btn:hover,
  .unlock-btn:hover:not(:disabled) {
    transform: none;
  }

  .site-detail-trigger:active,
  .directory-view-toggle button:active,
  .theme-toggle-btn:active,
  .retry-btn:active {
    scale: 1;
  }

  .loading-spinner {
    animation-duration: 2.4s;
  }
}
/* Comfort pass: compact scanning, calmer cards, and touch-friendly mobile layout. */
.category-count-label {
  margin-left: 10px;
  color: var(--color-text-meta);
  font-size: 12px;
  font-weight: 500;
}
.site-card:focus-within {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 16%, transparent);
}
.is-list-view .site-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 190px;
  align-items: stretch;
}
.is-list-view .site-card-footer {
  min-height: 104px;
  align-items: flex-start;
  justify-content: center;
  flex-direction: column;
  padding: 14px 18px;
  border-top: 0;
  border-left: 1px solid #edf0f2;
}
@media (max-width: 768px) {
  .sites-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .is-list-view .site-card {
    display: block;
  }
  .is-list-view .site-card-footer {
    min-height: 48px;
    align-items: center;
    flex-direction: row;
    justify-content: space-between;
    border-top: 1px solid #edf0f2;
    border-left: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .site-card,
  .site-detail-trigger {
    transition: none;
  }
}

/* Local discovery controls: platform filters, reset, and progressive disclosure. */
.directory-quick-filters button:focus-visible,
.clear-filters-button:focus-visible,
.category-expand-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.directory-quick-filters {
  display: flex;
  flex: 1 0 100%;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  padding: 0 0 4px;
  scrollbar-width: thin;
}

.directory-quick-filters button {
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  flex: 0 0 auto;
  gap: 6px;
  padding: 0 12px;
  border: 1px solid #dfe3e7;
  border-radius: 17px;
  background: #fff;
  color: #59616b;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, scale 150ms ease;
}

.directory-quick-filters button:hover {
  border-color: #c5ccd3;
  color: #20242a;
}

.directory-quick-filters button.is-active {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: #fff;
}

.directory-quick-filters button:active {
  scale: 0.96;
}

.clear-filters-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 0 13px;
  border: 1px solid #dfe3e7;
  border-radius: 6px;
  background: #fff;
  color: var(--color-accent);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 150ms ease, border-color 150ms ease, scale 150ms ease;
}

.clear-filters-button:hover {
  border-color: #c5ccd3;
  background: #f5f7f8;
}

.clear-filters-button:active,
.category-expand-button:active {
  scale: 0.96;
}

.category-expand-button {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  margin: 12px auto 0;
  padding: 0 16px;
  border: 1px solid #dfe3e7;
  border-radius: 6px;
  background: #fff;
  color: #4d5660;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, scale 150ms ease;
}

.category-expand-button:hover {
  border-color: #c5ccd3;
  background: #f5f7f8;
  color: #20242a;
}

.site-icon {
  position: relative;
  overflow: hidden;
}

.site-icon::before {
  position: absolute;
  inset: 7px;
  border-radius: 5px;
  background: #edf0f2;
  content: '';
}

.site-icon img {
  position: relative;
  z-index: 1;
}

.dark .directory-quick-filters button,
.dark .clear-filters-button,
.dark .category-expand-button {
  border-color: #30363d;
  background: #1b1f23;
  color: #e7eaed;
}

.dark .clear-filters-button:hover,
.dark .category-expand-button:hover {
  border-color: #444b53;
  background: #272c31;
}

.dark .site-icon::before {
  background: #2a3036;
}

.dark .directory-quick-filters button.is-active {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: #fff;
}

@media (max-width: 768px) {
  .directory-quick-filters {
    margin-inline: -15px;
    padding-inline: 15px 31px;
    scrollbar-width: none;
  }

  .directory-quick-filters::-webkit-scrollbar {
    display: none;
  }

  .clear-filters-button {
    flex: 1 1 auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .directory-quick-filters button,
  .clear-filters-button,
  .category-expand-button {
    transition: none;
  }

  .directory-quick-filters button:active,
  .clear-filters-button:active,
  .category-expand-button:active {
    scale: 1;
  }
}
</style>
