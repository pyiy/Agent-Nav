<template>
  <main id="main-content" class="product-detail-view" :data-transition-mode="supportsViewTransition ? 'native' : 'fallback'">
    <!-- 加载中 -->
    <div v-if="loading" class="product-detail-state">
      <div class="product-detail-spinner" aria-hidden="true"></div>
      <p>正在加载产品详情...</p>
    </div>

    <!-- 404状态 -->
    <div v-else-if="!product || !category" class="product-detail-state">
      <MdiIcon :path="mdiMagnify" :size="28" class="error-icon" />
      <p>找不到该产品或分类已不存在。</p>
      <button type="button" class="product-detail-back-button" @click="goHome">返回导航首页</button>
    </div>

    <!-- 详情主内容 -->
    <template v-else>
      <header class="product-detail-header">
        <div class="header-left">
          <button type="button" class="product-detail-back-button" aria-label="返回导航" title="返回导航" @click="goBack">
            <span aria-hidden="true">←</span>
            <span>返回导航</span>
          </button>
          <nav class="detail-breadcrumb" aria-label="面包屑导航">
            <router-link
              class="crumb-category"
              :to="{ name: 'home', query: { cat: routeCategoryId } }"
            >{{ category.name }}</router-link>
            <span class="crumb-separator">/</span>
            <span class="crumb-product">{{ product.name }}</span>
          </nav>
        </div>

        <div class="product-detail-header-actions">
          <!-- 收藏按钮 -->
          <button
            type="button"
            class="product-detail-action-button"
            :class="{ 'is-pinned': isProductPinned }"
            :title="isProductPinned ? '取消置顶收藏' : '置顶收藏到首页'"
            @click="toggleProductPin"
          >
            <MdiIcon :path="isProductPinned ? mdiStar : mdiStarOutline" :size="15" />
            <span>{{ isProductPinned ? '已收藏' : '收藏' }}</span>
          </button>

          <!-- 加入对比按钮 -->
          <button
            type="button"
            class="product-detail-action-button"
            :class="{ 'is-compared': isCompared }"
            :aria-label="isCompared ? '从对比中移除' : '加入对比'"
            :title="isCompared ? '从对比中移除' : '加入对比'"
            @click="toggleProductCompare"
          >
            <MdiIcon :path="mdiScaleBalance" :size="15" class="compare-icon" />
            <span>{{ isCompared ? '已对比' : '加入对比' }}</span>
          </button>

          <!-- 复制链接按钮 -->
          <button
            type="button"
            class="product-detail-action-button"
            title="复制本页链接"
            @click="copyCurrentUrl"
          >
            <MdiIcon :path="copied ? mdiCheck : mdiShareVariant" :size="13" />
            <span>{{ copied ? '已复制' : '分享' }}</span>
          </button>

          <!-- 全局搜索 -->
          <button
            type="button"
            class="product-detail-action-button"
            title="全局指令搜索 (Cmd+K / Ctrl+K)"
            @click="openCommandPalette"
          >
            <MdiIcon :path="mdiMagnify" :size="14" />
            <span>搜索</span>
            <kbd class="detail-kbd">⌘K</kbd>
          </button>

          <!-- 主题切换 -->
          <button
            type="button"
            class="product-detail-icon-button"
            :aria-label="themeStore.isDarkMode ? '切换到日间模式' : '切换到夜间模式'"
            :title="themeStore.isDarkMode ? '切换到日间模式' : '切换到夜间模式'"
            @click="themeStore.toggleTheme"
          >
            <MdiIcon :path="themeStore.isDarkMode ? mdiWeatherSunny : mdiWeatherNight" :size="15" />
          </button>

          <!-- 直达官网 -->
          <a
            class="product-detail-primary-btn"
            :href="product.url"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="打开产品官网"
            title="打开产品官网"
          >
            <span>访问官网</span>
            <MdiIcon :path="mdiOpenInNew" :size="13" />
          </a>
        </div>
      </header>

      <div class="product-detail-scroll">
        <!-- Hero 区域：年鉴书页式，左对齐，与首页同一套字阶与分隔线 -->
        <section class="product-detail-hero" aria-labelledby="product-detail-title">
          <div class="hero-title-line">
            <div class="product-detail-icon">
              <img :src="product.icon" :alt="product.name" @error="handleImageError" />
            </div>
            <div class="hero-title-text">
              <p class="product-detail-category">
                <MdiIcon :path="categoryIconPath(category.id)" :size="13" />
                <span>{{ category.name }}</span>
              </p>
              <div class="product-title-row">
                <h1 id="product-detail-title">{{ product.name }}</h1>
                <span v-if="product.tag" class="product-tag-badge" :class="'tag-' + product.tag.toLowerCase()">{{ product.tag }}</span>
              </div>
            </div>
          </div>
          <p class="product-detail-summary">{{ displayDescription }}</p>

          <div v-if="displayTopics.length || displayCapabilities.length" class="detail-tags">
            <div v-if="displayCapabilities.length" class="detail-tag-row">
              <span v-for="capability in displayCapabilities" :key="capability" class="detail-tag is-capability">
                {{ capability }}
              </span>
            </div>
            <div v-if="displayTopics.length" class="detail-tag-row">
              <span v-for="topic in displayTopics" :key="topic" class="detail-tag"># {{ topic }}</span>
            </div>
          </div>

          <p v-if="compareNotice" class="compare-inline-notice" role="status" aria-live="polite">{{ compareNotice }}</p>

          <div class="hero-actions">
            <a :href="product.url" target="_blank" rel="noopener noreferrer" class="hero-primary-link">
              访问产品官网
              <MdiIcon :path="mdiOpenInNew" :size="13" />
            </a>
            <a v-if="updateInfo.htmlUrl || repository" :href="updateInfo.htmlUrl || `https://github.com/${repository}`" target="_blank" rel="noopener noreferrer" class="hero-github-link">
              <MdiIcon :path="mdiGithub" :size="16" />
              <span>GitHub 仓库</span>
              <MdiIcon :path="mdiOpenInNew" :size="13" />
            </a>
          </div>
        </section>

        <!-- 左右分栏内容 -->
        <div class="product-detail-content">
          <!-- 左侧：产品介绍与特性 -->
          <div class="detail-left-column">
            <section class="detail-card-box" aria-labelledby="product-intro-title">
              <h2 id="product-intro-title" class="section-card-title">
                <MdiIcon :path="mdiBookOpenVariant" :size="16" class="section-title-icon" />
                产品介绍
              </h2>
              <div class="product-detail-description">
                <p v-for="(para, idx) in descriptionParagraphs" :key="idx">{{ para }}</p>
              </div>
            </section>

            <section v-if="displayFeatures.length" class="detail-card-box" aria-labelledby="product-features-title">
              <h2 id="product-features-title" class="section-card-title">
                <MdiIcon :path="mdiLightningBolt" :size="16" class="section-title-icon" />
                主要特性
              </h2>
              <ul class="product-detail-features">
                <li v-for="feature in displayFeatures" :key="feature">
                  <MdiIcon :path="mdiCheck" :size="14" class="feature-bullet" />
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </section>
          </div>

          <!-- 右侧：产品信息卡 -->
          <aside class="detail-right-column" aria-labelledby="product-facts-title">
            <div class="detail-card-box facts-card">
              <h2 id="product-facts-title" class="section-card-title">
                <MdiIcon :path="mdiInformationOutline" :size="16" class="section-title-icon" />
                产品信息
              </h2>
              <dl class="product-detail-facts">
                <div class="fact-row">
                  <dt>所属分类</dt>
                  <dd>{{ category.name }}</dd>
                </div>
                <div v-if="displayStars !== null" class="fact-row">
                  <dt>GitHub Stars</dt>
                  <dd class="numeric-cell">{{ formatStars(displayStars) }}</dd>
                </div>
                <div class="fact-row">
                  <dt>Last Update</dt>
                  <dd>
                    <time v-if="updateInfo.state === 'ready'" :datetime="updateInfo.pushedAt">
                      {{ formatLastUpdate(updateInfo.pushedAt) }}
                    </time>
                    <span v-else>{{ lastUpdateLabel }}</span>
                  </dd>
                </div>
                <div class="fact-row">
                  <dt>适用平台</dt>
                  <dd>
                    <PlatformSupport :platforms="displayPlatforms" />
                  </dd>
                </div>
                <div v-if="displayLanguage" class="fact-row">
                  <dt>技术栈</dt>
                  <dd><span class="lang-badge">{{ displayLanguage }}</span></dd>
                </div>
                <div v-if="latestRelease" class="fact-row">
                  <dt>最新 Release</dt>
                  <dd class="product-detail-release">
                    <a v-if="latestRelease.htmlUrl" :href="latestRelease.htmlUrl" target="_blank" rel="noopener noreferrer">
                      {{ latestRelease.name || latestRelease.tagName }} ↗
                    </a>
                    <span v-else>{{ latestRelease.name || latestRelease.tagName }}</span>
                  </dd>
                </div>
                <div v-if="repository" class="fact-row">
                  <dt>维护状态</dt>
                  <dd>
                    <span class="repository-status" :class="`is-${repositoryStatus.id}`">
                      {{ repositoryStatus.label }}
                    </span>
                  </dd>
                </div>
                <div v-if="catalogInfo?.fetchedAt" class="fact-row">
                  <dt>数据来源</dt>
                  <dd class="source-hint">{{ contentSourceLabel }}</dd>
                </div>
              </dl>

              <!-- 平台判定依据 -->
              <div v-if="platformEvidenceRows.length" class="platform-evidence-box">
                <h3 class="evidence-title">平台判断依据</h3>
                <dl class="evidence-list">
                  <div v-for="item in platformEvidenceRows" :key="item.id" class="evidence-row">
                    <dt>{{ item.label }}</dt>
                    <dd>
                      <span v-for="ev in item.evidence" :key="ev" class="evidence-tag">{{ ev }}</span>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </aside>
        </div>

        <!-- 年鉴翻页导航：同一分类内上一款 / 下一款，像书的页码 -->
        <nav
          v-if="prevSite || nextSite"
          class="detail-page-nav"
          aria-label="同类产品翻页"
        >
          <router-link
            v-if="prevSite"
            :to="`/product/${category.id}/${prevSite.id}`"
            class="page-nav-link page-nav-prev"
            :title="`上一款：${prevSite.name}`"
          >
            <MdiIcon :path="mdiChevronLeft" :size="16" />
            <span class="page-nav-body">
              <span class="page-nav-label">上一款</span>
              <span class="page-nav-name">{{ prevSite.name }}</span>
            </span>
          </router-link>
          <span v-else class="page-nav-link is-empty" aria-hidden="true"></span>

          <span class="page-nav-counter">
            {{ String(siteIndex + 1).padStart(2, '0') }} / {{ String(siblingSites.length).padStart(2, '0') }}
          </span>

          <router-link
            v-if="nextSite"
            :to="`/product/${category.id}/${nextSite.id}`"
            class="page-nav-link page-nav-next"
            :title="`下一款：${nextSite.name}`"
          >
            <span class="page-nav-body">
              <span class="page-nav-label">下一款</span>
              <span class="page-nav-name">{{ nextSite.name }}</span>
            </span>
            <MdiIcon :path="mdiChevronRight" :size="16" />
          </router-link>
          <span v-else class="page-nav-link is-empty" aria-hidden="true"></span>
        </nav>
      </div>
    </template>
  </main>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  mdiBookOpenVariant,
  mdiCheck,
  mdiChevronLeft,
  mdiChevronRight,
  mdiInformationOutline,
  mdiLightningBolt,
  mdiMagnify,
  mdiOpenInNew,
  mdiScaleBalance,
  mdiShareVariant,
  mdiStar,
  mdiStarOutline,
  mdiWeatherNight,
  mdiWeatherSunny,
  mdiGithub,
} from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import { useThemeStore } from '@/stores/theme.js'
import { fetchRepositoryUpdate } from '@/apis/useRepositoryUpdates.js'
import { useRepositoryCatalog } from '@/apis/useRepositoryCatalog.js'
import { useNavigation } from '@/apis/useNavigation.js'
import { usePinnedFavorites } from '@/composables/usePinnedFavorites.js'
import PlatformSupport from '@/components/PlatformSupport.vue'
import {
  formatStars,
  getCompareKey,
  MAX_COMPARE_ITEMS,
  getRepositoryForSite,
  getSiteCapabilities,
  getSitePlatforms,
  getSiteShortDescription,
  getSiteStars,
  getSiteTopics,
  readCompareKeys,
  toggleCompareKey,
} from '@/utils/catalogHelpers.js'
import { formatIsoDate } from '@/utils/formatDate.js'
import { categoryIconPath } from '@/utils/categoryIcons.js'

const route = useRoute()
const router = useRouter()
const themeStore = useThemeStore()
const { categories, fetchCategories } = useNavigation()
const { fetchRepositoryCatalog, getRepositoryRecord } = useRepositoryCatalog()
const { isPinned, togglePin } = usePinnedFavorites()

const loading = ref(!categories.value.length)
const updateInfo = ref({ state: 'unavailable' })
const isLeaving = ref(false)
const copied = ref(false)
const supportsViewTransition = typeof document !== 'undefined' && typeof document.startViewTransition === 'function'

const routeCategoryId = computed(() => String(route.params.categoryId || ''))
const routeSiteId = computed(() => String(route.params.siteId || ''))
const productKey = computed(() => getCompareKey(routeCategoryId.value, routeSiteId.value))

const category = computed(() => categories.value.find((item) => String(item.id) === routeCategoryId.value) || null)
const product = computed(() => category.value?.sites?.find((item) =>
  String(item.id) === routeSiteId.value ||
  (routeSiteId.value === 'hermes-studio' && item.id === 'ekko-studio') ||
  (routeSiteId.value === 'bitfun' && item.id === 'openbitfun')
) || null)

// 年鉴翻页：同一分类内的上一款 / 下一款，按目录顺序翻页
const siblingSites = computed(() => category.value?.sites || [])
const siteIndex = computed(() => siblingSites.value.findIndex((item) =>
  String(item.id) === routeSiteId.value ||
  (routeSiteId.value === 'hermes-studio' && item.id === 'ekko-studio') ||
  (routeSiteId.value === 'bitfun' && item.id === 'openbitfun')
))
const prevSite = computed(() => {
  const index = siteIndex.value
  return index > 0 ? siblingSites.value[index - 1] : null
})
const nextSite = computed(() => {
  const index = siteIndex.value
  return index >= 0 && index < siblingSites.value.length - 1 ? siblingSites.value[index + 1] : null
})
const repository = computed(() => getRepositoryForSite(product.value))
const catalogInfo = computed(() => getRepositoryRecord(repository.value))
const displayDescription = computed(() => getSiteShortDescription(product.value, catalogInfo.value, '暂未提供产品介绍。'))
const detailedDescription = computed(() => catalogInfo.value?.detailedDescription || displayDescription.value)
// 介绍按语义分段：优先用数据里的换行；单段长文按句号切分后每 2–3 句一段，
// 避免 596 字一整块压在同一段里（年鉴书页的行宽与呼吸感）。
const descriptionParagraphs = computed(() => {
  const text = String(detailedDescription.value || '').trim()
  if (!text) return []
  if (text.includes('\n')) return text.split(/\n+/).map((s) => s.trim()).filter(Boolean)
  const sentences = text.split(/(?<=[。！？；])/).map((s) => s.trim()).filter(Boolean)
  if (sentences.length <= 3) return [text]
  const paragraphs = []
  for (let i = 0; i < sentences.length; i += 2) {
    paragraphs.push(sentences.slice(i, i + 2).join(''))
  }
  return paragraphs
})
const displayFeatures = computed(() => (catalogInfo.value?.features?.length ? catalogInfo.value.features : (product.value?.features || [])))
const displayPlatforms = computed(() => getSitePlatforms(product.value, catalogInfo.value))
const displayCapabilities = computed(() => getSiteCapabilities(product.value, catalogInfo.value))
const displayTopics = computed(() => getSiteTopics(product.value, catalogInfo.value))
const displayStars = computed(() => getSiteStars(catalogInfo.value))
const displayLanguage = computed(() => catalogInfo.value?.language || '')
const latestRelease = computed(() => {
  const release = catalogInfo.value?.latestRelease
  if (!release || (!release.name && !release.tagName)) return null
  return release
})

const isProductPinned = computed(() => isPinned(productKey.value))

const toggleProductPin = () => {
  togglePin(productKey.value)
}

const compareSelection = ref(readCompareKeys())
const isCompared = computed(() => Boolean(productKey.value) && compareSelection.value.includes(productKey.value))
const compareNotice = ref('')
let compareNoticeTimer = null

const toggleProductCompare = () => {
  if (!productKey.value) return
  const result = toggleCompareKey(compareSelection.value, productKey.value)
  compareSelection.value = result.keys
  if (compareNoticeTimer) clearTimeout(compareNoticeTimer)
  compareNotice.value = result.limitReached ? `最多同时对比 ${MAX_COMPARE_ITEMS} 个工具，请先移除部分后再添加` : ''
  if (result.limitReached) {
    compareNoticeTimer = setTimeout(() => { compareNotice.value = '' }, 3200)
  }
}

const copyCurrentUrl = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  } catch {
    copied.value = false
  }
}

const openCommandPalette = () => {
  window.dispatchEvent(new CustomEvent('open-command-palette'))
}

const repositoryStatus = computed(() => {
  if (catalogInfo.value?.archived || catalogInfo.value?.repositoryStatus === 'archived') {
    return { id: 'archived', label: '已归档' }
  }
  if (catalogInfo.value?.disabled || catalogInfo.value?.repositoryStatus === 'disabled') {
    return { id: 'disabled', label: '已停用' }
  }
  if (updateInfo.value.state === 'error') return { id: 'unknown', label: '暂时无法确认' }
  return { id: 'active', label: '活跃维护' }
})

const contentSourceLabel = computed(() => {
  const labels = {
    'github-readme': 'GitHub README、仓库信息与 Release',
    'navigation-data': '导航数据',
  }
  return labels[catalogInfo.value?.contentSource] || 'GitHub 仓库信息'
})

const platformLabels = { windows: 'Windows', macos: 'macOS', android: 'Android', ios: 'iOS', web: 'Web' }
const platformEvidenceRows = computed(() =>
  displayPlatforms.value
    .map((platform) => ({
      id: platform,
      label: platformLabels[platform] || platform,
      evidence: (catalogInfo.value?.platformEvidence?.[platform] || []).filter(Boolean),
    }))
    .filter((item) => item.evidence.length)
)

const lastUpdateLabel = computed(() => {
  if (updateInfo.value.state === 'loading') return '读取中'
  if (updateInfo.value.state === 'error') return '暂时无法获取'
  return '未关联 GitHub'
})

const formatLastUpdate = (value) => formatIsoDate(value) || '暂无记录'

const handleImageError = (event) => {
  event.target.src = '/logo.png'
  event.target.onerror = null
}

const loadUpdateInfo = async (site) => {
  const repositoryName = getRepositoryForSite(site)
  if (!repositoryName) {
    updateInfo.value = { state: 'unavailable' }
    return
  }

  const cachedInfo = getRepositoryRecord(repositoryName)
  if (cachedInfo?.pushedAt) {
    updateInfo.value = {
      state: 'ready',
      repository: cachedInfo.repository || repositoryName,
      pushedAt: cachedInfo.pushedAt,
      htmlUrl: cachedInfo.htmlUrl || `https://github.com/${repositoryName}`,
    }
    return
  }

  updateInfo.value = { state: 'loading' }
  try {
    const result = await fetchRepositoryUpdate(repositoryName)
    if (product.value === site) updateInfo.value = { state: 'ready', ...result }
  } catch (error) {
    if (product.value === site) updateInfo.value = { state: 'error', error: error.message }
  }
}

const loadProduct = async () => {
  const key = productKey.value
  await Promise.all([
    categories.value.length ? Promise.resolve() : fetchCategories(),
    fetchRepositoryCatalog(),
  ])
  if (key !== productKey.value) return
  loading.value = false
  const site = product.value
  if (!site) return
  document.title = `${site.name} - AI Agent 导航`
  loadUpdateInfo(site)
}

let leaveResetTimer = null
const resetLeaving = () => {
  isLeaving.value = false
  if (leaveResetTimer) {
    clearTimeout(leaveResetTimer)
    leaveResetTimer = null
  }
}

const goHome = () => {
  const navigation = router.push({ name: 'home' })
  if (navigation && typeof navigation.catch === 'function') {
    navigation.catch(resetLeaving)
  }
  return navigation
}

const goBack = () => {
  if (isLeaving.value) return
  isLeaving.value = true
  if (window.history.state?.back) {
    router.back()
    leaveResetTimer = setTimeout(resetLeaving, 1200)
  } else {
    goHome()
  }
}

// 键盘翻页：← / → 在无输入焦点时翻阅同分类的上一款 / 下一款
const handlePageTurnKeydown = (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  const activeElement = document.activeElement
  if (activeElement && activeElement !== document.body && activeElement !== document.documentElement) return
  if (document.querySelector('.command-palette-backdrop, .drawer-overlay-backdrop')) return
  const target = event.key === 'ArrowLeft' ? prevSite.value : nextSite.value
  if (!target || !category.value) return
  event.preventDefault()
  router.push(`/product/${category.value.id}/${target.id}`)
}

// 翻页后回到页首，阅读从卷头开始
watch(productKey, async () => {
  await nextTick()
  const scroller = document.querySelector('.product-detail-scroll')
  if (scroller) scroller.scrollTop = 0
})

onMounted(() => {
  loadProduct()
  window.addEventListener('keydown', handlePageTurnKeydown)
})
onUnmounted(() => {
  resetLeaving()
  if (compareNoticeTimer) clearTimeout(compareNoticeTimer)
  window.removeEventListener('keydown', handlePageTurnKeydown)
})
watch(productKey, loadProduct)
</script>

<style scoped>
.product-detail-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-background);
  color: var(--color-text);
}

.product-detail-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 16px;
  color: var(--color-text-meta);
}

.error-icon {
  color: var(--color-text-subtle);
}

.product-detail-spinner {
  width: 36px;
  height: 36px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.product-detail-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 64px;
  padding: 10px 24px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-background-soft);
  backdrop-filter: blur(16px);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.detail-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--color-text-meta);
}

.crumb-separator {
  color: var(--color-border);
}

.crumb-product {
  color: var(--color-heading);
  font-weight: 600;
}

.product-detail-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.product-detail-back-button,
.product-detail-action-button,
.product-detail-icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
  color: var(--color-text);
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.15s ease;
}

.product-detail-action-button.is-pinned {
  border-color: var(--color-pin-fill);
  color: var(--color-pin);
  background: color-mix(in srgb, var(--color-pin-fill) 10%, transparent);
}

.product-detail-back-button:active,
.product-detail-action-button:active,
.product-detail-icon-button:active,
.product-detail-primary-btn:active {
  transform: scale(0.96);
}

.detail-kbd {
  font-size: 10px;
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  color: var(--color-text-subtle);
  font-family: monospace;
}

.product-detail-primary-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  padding: 0 16px;
  border-radius: 8px;
  background: var(--color-accent-fill);
  color: var(--color-on-primary);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: opacity 0.15s ease;
}

.product-detail-primary-btn:hover {
  opacity: 0.9;
}

.product-detail-scroll {
  flex: 1;
  overflow-y: auto;
}

/* 年鉴书页式 hero：左对齐，与首页同一套字阶、分隔线与留白 */
.product-detail-hero {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: 1100px;
  margin: 0 auto;
  padding: var(--space-lg) var(--space-lg) var(--space-md);
  text-align: left;
  border-bottom: 1px solid var(--color-border);
}

.hero-title-line {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin-bottom: var(--space-md);
}

.hero-title-text {
  min-width: 0;
}

.product-detail-icon {
  width: 48px;
  height: 48px;
  min-width: 48px;
  border-radius: var(--radius-md);
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.product-detail-icon img {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.product-detail-category {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 var(--space-xs);
  font-size: var(--text-label-sm);
  color: var(--color-text-meta);
}

.product-title-row {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
}

.product-detail-hero h1 {
  margin: 0;
  font-size: var(--text-title-lg);
  font-weight: 600;
  line-height: 32px;
  color: var(--color-heading);
  letter-spacing: -0.015em;
}

.product-tag-badge {
  display: inline-flex;
  align-items: center;
  font-size: var(--text-label-xs);
  font-weight: 500;
  line-height: 16px;
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-sm);
  background: var(--color-tag-indigo-bg);
  color: var(--color-tag-indigo);
  border: 1px solid var(--color-tag-indigo-border);
}

.product-tag-badge.tag-bot {
  background: var(--tag-bot-bg, color-mix(in srgb, var(--color-success) 12%, transparent));
  color: var(--tag-bot-text, var(--color-success));
  border-color: var(--tag-bot-border, color-mix(in srgb, var(--color-success) 28%, transparent));
}

.product-detail-summary {
  margin: 0 0 var(--space-md);
  font-size: var(--text-body-lg);
  color: var(--color-text-body);
  max-width: 720px;
  line-height: 26px;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.hero-primary-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-md);
  background: var(--color-accent-fill);
  color: var(--color-on-primary);
  font-weight: 500;
  font-size: var(--text-label-sm);
  text-decoration: none;
}

.hero-github-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-heading);
  font-weight: 500;
  font-size: var(--text-label-sm);
  text-decoration: none;
}

.product-detail-content {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(320px, 0.8fr);
  gap: var(--space-xl);
  max-width: 1100px;
  margin: 0 auto;
  padding: var(--space-lg) var(--space-lg) 80px;
}

/* 右侧信息栏：年鉴的「版权页」，软底平铺、无外框 */
.detail-right-column .detail-card-box {
  background: var(--color-background-soft);
  border-radius: var(--radius-lg);
  padding: var(--space-md);
}

/* 年鉴翻页导航：上一款 / 下一款 + 等宽页码，像书页脚 */
.detail-page-nav {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: stretch;
  gap: var(--space-md);
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px 64px;
}

.page-nav-link {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  min-width: 0;
  padding: 12px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-background-soft);
  color: var(--color-heading);
  text-decoration: none;
  transition: all var(--duration-feedback) ease-out;
}

.page-nav-link:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.page-nav-link.is-empty {
  background: transparent;
  border-style: dashed;
  pointer-events: none;
}

.page-nav-next {
  justify-content: flex-end;
  text-align: right;
}

.page-nav-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.page-nav-label {
  font-size: var(--text-label-xs);
  color: var(--color-text-subtle);
}

.page-nav-name {
  font-size: var(--text-caption);
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.page-nav-counter {
  align-self: center;
  font-family: var(--font-mono);
  font-size: var(--text-label-sm);
  letter-spacing: 0.05em;
  color: var(--color-text-subtle);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  padding: 0 var(--space-xs);
}

/* 书页正文：纸面平铺，靠细分隔线划分章节，不嵌套带边框的小卡片 */
.detail-card-box {
  background: transparent;
  border: 0;
  border-radius: 0;
  padding: 0;
  margin-bottom: var(--space-lg);
}

.detail-left-column .detail-card-box + .detail-card-box {
  border-top: 1px solid var(--color-border);
  padding-top: var(--space-lg);
}

.section-card-title {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  margin: 0 0 var(--space-md);
  font-size: var(--text-title-md);
  font-weight: 600;
  line-height: 26px;
  letter-spacing: -0.01em;
  color: var(--color-heading);
}

.section-title-icon {
  color: var(--color-accent);
  flex-shrink: 0;
}

.product-detail-description {
  margin: 0;
  font-size: var(--text-body-md);
  line-height: 22px;
  color: var(--color-text-body);
}

.product-detail-description p {
  margin: 0 0 var(--space-sm);
}

.product-detail-description p:last-child {
  margin-bottom: 0;
}

.product-detail-features {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.product-detail-features li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: var(--text-body-md);
  color: var(--color-text-body);
  line-height: 22px;
}

.feature-bullet {
  color: var(--color-success);
  flex-shrink: 0;
  margin-top: 4px;
}

.product-detail-facts {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
}

.fact-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-border);
  font-size: var(--text-caption);
}

.fact-row dt {
  color: var(--color-text-meta);
  font-weight: 500;
}

.fact-row dd {
  margin: 0;
  font-weight: 600;
  color: var(--color-heading);
}

.lang-badge {
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--color-background-mute);
  font-size: 12px;
}

.repository-status {
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 12px;
  background: color-mix(in srgb, var(--color-success) 10%, transparent);
  color: var(--color-success);
}

.repository-status.is-archived {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}

.platform-evidence-box {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border);
}

.evidence-title {
  margin: 0 0 10px;
  font-size: 13px;
  color: var(--color-text-meta);
}

.evidence-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
}

.evidence-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
}

.evidence-row dt {
  color: var(--color-text-meta);
  font-weight: 600;
}

.evidence-row dd {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.evidence-tag {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--color-background-mute);
  color: var(--color-text-subtle);
  font-size: 11px;
}

.crumb-category {
  color: var(--color-text-meta);
  text-decoration: none;
}

.crumb-category:hover {
  color: var(--color-accent);
  text-decoration: underline;
}

.product-detail-action-button.is-compared {
  border-color: var(--color-accent);
  background: var(--color-accent-bg);
  color: var(--color-accent);
}

.detail-tags {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  margin: 0 0 var(--space-md);
}

.detail-tag-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: var(--space-sm);
}

.detail-tag {
  padding: 2px 9px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  font-size: var(--text-label-sm);
}

.detail-tag.is-capability {
  border-color: var(--color-accent-border);
  background: var(--color-accent-bg);
  color: var(--color-accent);
}

.compare-inline-notice {
  margin: 0 0 var(--space-md);
  padding: 6px 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-warning-border);
  background: var(--color-warning-bg);
  color: var(--color-warning);
  font-size: var(--text-label-sm);
}

.product-detail-facts .numeric-cell {
  font-variant-numeric: tabular-nums;
}

@media (max-width: 860px) {
  .product-detail-content {
    grid-template-columns: 1fr;
  }
  .detail-breadcrumb {
    display: none;
  }
}

@media (max-width: 640px) {
  .product-detail-hero {
    padding: var(--space-md) var(--space-md);
  }

  .product-detail-hero h1 {
    font-size: var(--text-title-md);
    line-height: 26px;
  }

  .hero-actions {
    flex-direction: column;
    width: 100%;
    gap: 10px;
  }

  .hero-primary-link,
  .hero-github-link {
    width: 100%;
    justify-content: center;
    min-height: 44px;
    padding: 12px 18px;
    font-size: 15px;
  }

  .product-detail-content {
    padding: 0 16px calc(32px + env(safe-area-inset-bottom, 0px));
    gap: 20px;
  }

  /* 窄屏翻页只保留左右按钮与名称，页码居中于上方 */
  .detail-page-nav {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 10px;
    padding: 0 16px calc(32px + env(safe-area-inset-bottom, 0px));
  }

  .page-nav-counter {
    display: none;
  }

  .page-nav-link {
    padding: 10px 12px;
  }
}
</style>
