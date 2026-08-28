<template>
  <main class="product-detail-view" :data-transition-mode="supportsViewTransition ? 'native' : 'fallback'">
    <div v-if="loading" class="product-detail-state">
      <div class="product-detail-spinner" aria-hidden="true"></div>
      <p>正在加载产品详情...</p>
    </div>

    <div v-else-if="!product || !category" class="product-detail-state">
      <p>找不到这个产品。</p>
      <button type="button" class="product-detail-back-button" @click="goHome">返回导航</button>
    </div>

    <template v-else>
      <header class="product-detail-header">
        <button type="button" class="product-detail-back-button" aria-label="返回导航" title="返回导航" @click="goBack">
          <span aria-hidden="true">←</span>
          <span>返回导航</span>
        </button>
        <div class="product-detail-header-actions">
          <button
            type="button"
            class="product-detail-icon-button"
            :aria-label="themeStore.isDarkMode ? '切换到日间模式' : '切换到夜间模式'"
            :title="themeStore.isDarkMode ? '切换到日间模式' : '切换到夜间模式'"
            @click="themeStore.toggleTheme"
          >
            <span aria-hidden="true">{{ themeStore.isDarkMode ? '☀' : '☾' }}</span>
          </button>
          <a
            class="product-detail-icon-button"
            :href="product.url"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="打开产品主页"
            title="打开产品主页"
          >
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <div class="product-detail-scroll">
        <section class="product-detail-hero" aria-labelledby="product-detail-title">
          <div
            class="product-detail-icon"
            :style="sharedElementStyle('product-icon')"
          >
            <img :src="product.icon" :alt="product.name" @error="handleImageError" />
          </div>
          <p class="product-detail-category">{{ category.icon }} {{ category.name }}</p>
          <h1 id="product-detail-title" :style="sharedElementStyle('product-title')">{{ product.name }}</h1>
          <p class="product-detail-summary">{{ displayDescription }}</p>
        </section>

        <div class="product-detail-content">
          <section class="product-detail-section" aria-labelledby="product-introduction-title">
            <p class="product-detail-eyebrow" id="product-introduction-title">产品介绍</p>
            <p class="product-detail-description">{{ detailedDescription }}</p>
            <template v-if="displayFeatures.length">
              <p class="product-detail-eyebrow product-detail-feature-title">主要特性</p>
              <ul class="product-detail-features">
                <li v-for="feature in displayFeatures" :key="feature">{{ feature }}</li>
              </ul>
            </template>
          </section>

          <section class="product-detail-section" aria-labelledby="product-facts-title">
            <p class="product-detail-eyebrow" id="product-facts-title">产品信息</p>
            <dl class="product-detail-facts">
              <div>
                <dt>所属分类</dt>
                <dd>{{ category.name }}</dd>
              </div>
              <div>
                <dt>Last Update</dt>
                <dd>
                  <time v-if="updateInfo.state === 'ready'" :datetime="updateInfo.pushedAt">
                    {{ formatLastUpdate(updateInfo.pushedAt) }}
                  </time>
                  <span v-else>{{ lastUpdateLabel }}</span>
                </dd>
              </div>
              <div>
                <dt>适用平台</dt>
                <dd>
                  <PlatformSupport :platforms="displayPlatforms" />
                </dd>
              </div>
              <div v-if="displayLanguage">
                <dt>技术栈</dt>
                <dd>{{ displayLanguage }}</dd>
              </div>
              <div v-if="latestRelease">
                <dt>最新 Release</dt>
                <dd class="product-detail-release">
                  <a v-if="latestRelease.htmlUrl" :href="latestRelease.htmlUrl" target="_blank" rel="noopener noreferrer">
                    {{ latestRelease.name || latestRelease.tagName }} <span aria-hidden="true">↗</span>
                  </a>
                  <span v-else>{{ latestRelease.name || latestRelease.tagName }}</span>
                  <time v-if="latestRelease.publishedAt" :datetime="latestRelease.publishedAt">
                    {{ formatLastUpdate(latestRelease.publishedAt) }}
                  </time>
                </dd>
              </div>
              <div v-if="repository">
                <dt>仓库状态</dt>
                <dd>
                  <span class="repository-status" :class="`is-${repositoryStatus.id}`">{{ repositoryStatus.label }}</span>
                </dd>
              </div>
              <div v-if="updateInfo.htmlUrl">
                <dt>代码仓库</dt>
                <dd>
                  <a :href="updateInfo.htmlUrl" target="_blank" rel="noopener noreferrer">
                    在 GitHub 查看 <span aria-hidden="true">↗</span>
                  </a>
                </dd>
              </div>
              <div v-if="catalogInfo?.fetchedAt">
                <dt>数据来源</dt>
                <dd class="product-detail-source">
                  <span>{{ contentSourceLabel }}</span>
                  <time :datetime="catalogInfo.fetchedAt">抓取于 {{ formatLastUpdate(catalogInfo.fetchedAt) }}</time>
                </dd>
              </div>
            </dl>
            <div v-if="platformEvidenceRows.length" class="platform-evidence">
              <p class="product-detail-eyebrow">平台判断依据</p>
              <dl>
                <div v-for="item in platformEvidenceRows" :key="item.id">
                  <dt>{{ item.label }}</dt>
                  <dd>
                    <span v-for="evidence in item.evidence" :key="evidence">{{ evidence }}</span>
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </div>

      <footer class="product-detail-footer">
        <a :href="product.url" target="_blank" rel="noopener noreferrer" class="product-detail-primary-action">
          打开产品主页 <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </template>
  </main>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/counter.js'
import { fetchRepositoryUpdate, normalizeGitHubRepository } from '@/apis/useRepositoryUpdates.js'
import { useRepositoryCatalog } from '@/apis/useRepositoryCatalog.js'
import { useNavigation } from '@/apis/useNavigation.js'
import PlatformSupport from '@/components/PlatformSupport.vue'

const route = useRoute()
const router = useRouter()
const themeStore = useThemeStore()
const { categories, fetchCategories } = useNavigation()
const {
  lastFetchedAt: catalogLastFetchedAt,
  fetchRepositoryCatalog,
  getRepositoryRecord,
} = useRepositoryCatalog()

const loading = ref(!categories.value.length)
const updateInfo = ref({ state: 'unavailable' })
const isLeaving = ref(false)
const supportsViewTransition = typeof document.startViewTransition === 'function'

const routeCategoryId = computed(() => String(route.params.categoryId || ''))
const routeSiteId = computed(() => String(route.params.siteId || ''))
const productKey = computed(() => `${routeCategoryId.value}:${routeSiteId.value}`)

const category = computed(() => categories.value.find((item) => item.id === routeCategoryId.value) || null)
const product = computed(() => category.value?.sites?.find((item) => item.id === routeSiteId.value) || null)
const repository = computed(() => normalizeGitHubRepository(product.value?.githubRepo || product.value?.github || product.value?.url))
const catalogInfo = computed(() => getRepositoryRecord(repository.value))
const displayDescription = computed(() => catalogInfo.value?.shortDescription || product.value?.description || '暂未提供产品介绍。')
const detailedDescription = computed(() => catalogInfo.value?.detailedDescription || displayDescription.value)
const displayFeatures = computed(() => catalogInfo.value?.features?.length ? catalogInfo.value.features : (product.value?.features || []))
const displayPlatforms = computed(() => {
  const platforms = catalogInfo.value?.platforms
  if (Array.isArray(platforms)) return platforms
  return repository.value ? [] : ['web']
})
const displayLanguage = computed(() => catalogInfo.value?.language || '')
const latestRelease = computed(() => {
  const release = catalogInfo.value?.latestRelease
  if (!release || (!release.name && !release.tagName)) return null
  return release
})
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
const platformEvidenceRows = computed(() => displayPlatforms.value
  .map((platform) => ({
    id: platform,
    label: platformLabels[platform] || platform,
    evidence: (catalogInfo.value?.platformEvidence?.[platform] || []).filter(Boolean),
  }))
  .filter((item) => item.evidence.length))

const sharedElementStyle = (part) => ({
  '--shared-element-transition-name': `${part}-${productKey.value}`,
})

const lastUpdateLabel = computed(() => {
  if (updateInfo.value.state === 'loading') return '读取中'
  if (updateInfo.value.state === 'error') return '暂时无法获取'
  return '未关联 GitHub'
})

const formatLastUpdate = (value) => {
  if (!value) return '暂无记录'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '暂无记录'

  const day = String(date.getUTCDate()).padStart(2, '0')
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const year = String(date.getUTCFullYear())

  return `${day}/${month}/${year}`
}

const handleImageError = (event) => {
  event.target.src = '/favicon.ico'
  event.target.onerror = null
}

const loadUpdateInfo = async (site) => {
  const repositoryName = normalizeGitHubRepository(site?.githubRepo || site?.github || site?.url)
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
    updateInfo.value = { state: 'ready', ...(await fetchRepositoryUpdate(repositoryName)) }
  } catch (error) {
    updateInfo.value = { state: 'error', error: error.message }
  }
}

const loadProduct = async () => {
  await Promise.all([
    categories.value.length ? Promise.resolve() : fetchCategories(),
    fetchRepositoryCatalog(),
  ])
  loading.value = false
}

const goHome = () => router.push({ name: 'home' })

const navigateBack = () => {
  if (window.history.state?.back) {
    router.back()
  } else {
    goHome()
  }
}

const goBack = () => {
  if (isLeaving.value) return
  isLeaving.value = true
  navigateBack()
}

onMounted(loadProduct)
watch(productKey, loadProduct)
watch([product, catalogLastFetchedAt], ([site]) => {
  if (!site) return
  document.title = `${site.name} - 猫猫导航`
  loadUpdateInfo(site)
}, { immediate: true })
</script>

<style>
.product-detail-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
  color: #17212b;
}

.product-detail-view[data-transition-mode='fallback'] {
  animation: product-detail-enter 240ms cubic-bezier(0.2, 0, 0, 1);
}

.product-detail-header {
  position: sticky;
  top: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 72px;
  padding: 14px clamp(20px, 5vw, 72px);
  border-bottom: 1px solid #e1e7ed;
  background: color-mix(in srgb, #f5f7fa 88%, transparent);
  backdrop-filter: blur(18px);
}

.product-detail-back-button,
.product-detail-icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  border: 1px solid #dce3ea;
  border-radius: 6px;
  background: #ffffff;
  color: #344454;
  cursor: pointer;
  font: inherit;
  font-size: 14px;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease, transform 150ms ease;
}

.product-detail-back-button {
  gap: 10px;
  padding: 0 14px;
}

.product-detail-icon-button {
  width: 42px;
  padding: 0;
  font-size: 19px;
}

.product-detail-back-button:hover,
.product-detail-icon-button:hover {
  border-color: #b9c7d5;
  background: #eef3f7;
}

.product-detail-back-button:active,
.product-detail-icon-button:active,
.product-detail-primary-action:active {
  transform: scale(0.96);
}

.product-detail-back-button:focus-visible,
.product-detail-icon-button:focus-visible,
.product-detail-primary-action:focus-visible,
.product-detail-facts a:focus-visible {
  outline: 2px solid #1d66d1;
  outline-offset: 2px;
}

.product-detail-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.product-detail-scroll {
  flex: 1;
  overflow-y: auto;
}

.product-detail-hero {
  display: grid;
  justify-items: center;
  max-width: 880px;
  margin: 0 auto;
  padding: clamp(60px, 12vh, 140px) 24px 72px;
  text-align: center;
}

.product-detail-icon {
  display: grid;
  width: clamp(96px, 13vw, 144px);
  height: clamp(96px, 13vw, 144px);
  place-items: center;
  margin-bottom: 28px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 18px 42px rgba(12, 20, 29, 0.14);
  view-transition-name: var(--shared-element-transition-name, none);
}

.product-detail-icon img {
  width: 68%;
  height: 68%;
  object-fit: contain;
}

.product-detail-category {
  margin: 0 0 10px;
  color: #66727f;
  font-size: 15px;
}

.product-detail-hero h1 {
  max-width: 100%;
  margin: 0;
  overflow-wrap: anywhere;
  color: #17212b;
  font-size: clamp(34px, 6vw, 68px);
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1.08;
  view-transition-name: var(--shared-element-transition-name, none);
}

.product-detail-summary {
  max-width: 620px;
  margin: 22px 0 0;
  color: #4b5b6a;
  font-size: 18px;
  line-height: 1.65;
}

.product-detail-content {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(300px, 0.85fr);
  gap: clamp(40px, 8vw, 120px);
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px 110px;
}

.product-detail-section {
  display: grid;
  align-content: start;
  gap: 14px;
}

.product-detail-eyebrow {
  margin: 0;
  color: #66727f;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.product-detail-description {
  margin: 0;
  color: #344454;
  font-size: 18px;
  line-height: 1.8;
  white-space: pre-wrap;
}

.product-detail-feature-title {
  margin-top: 18px;
}

.product-detail-features {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.product-detail-features li {
  position: relative;
  padding-inline-start: 22px;
  color: #344454;
  font-size: 16px;
  line-height: 1.65;
}

.product-detail-features li::before {
  position: absolute;
  inset-inline-start: 0;
  top: 0.72em;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #1d66d1;
  content: '';
}

.product-detail-facts {
  margin: 0;
  border-top: 1px solid #dce3ea;
}

.product-detail-facts > div {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 20px;
  align-items: baseline;
  padding: 16px 0;
  border-bottom: 1px solid #dce3ea;
}

.product-detail-facts dt,
.product-detail-facts dd {
  margin: 0;
}

.product-detail-facts dt {
  color: #66727f;
  font-size: 13px;
}

.product-detail-facts dd {
  color: #17212b;
  font-size: 15px;
  overflow-wrap: anywhere;
}

.product-detail-facts a {
  color: #1d66d1;
  font-weight: 600;
  text-decoration: none;
}

.product-detail-facts a:hover {
  text-decoration: underline;
}

.product-detail-release,
.product-detail-source {
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  gap: 4px;
}

.product-detail-release time,
.product-detail-source time {
  color: #66727f;
  font-size: 12px;
}

.repository-status {
  display: inline-flex;
  align-items: center;
  min-height: 26px;
  padding: 2px 9px;
  border-radius: 13px;
  background: #e7f5ec;
  color: #247340;
  font-size: 12px;
  font-weight: 700;
}

.repository-status.is-archived,
.repository-status.is-disabled {
  background: #fff0e0;
  color: #9b5318;
}

.repository-status.is-unknown {
  background: #edf0f3;
  color: #66727f;
}

.platform-evidence {
  display: grid;
  gap: 12px;
  margin-top: 20px;
}

.platform-evidence dl {
  display: grid;
  gap: 12px;
  margin: 0;
}

.platform-evidence dl > div {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr);
  gap: 14px;
  align-items: start;
}

.platform-evidence dt {
  color: #66727f;
  font-size: 12px;
  font-weight: 700;
}

.platform-evidence dd {
  display: grid;
  gap: 5px;
  margin: 0;
  color: #4b5b6a;
  font-size: 12px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.product-detail-footer {
  position: sticky;
  bottom: 0;
  z-index: 5;
  display: flex;
  justify-content: center;
  padding: 16px 24px max(16px, env(safe-area-inset-bottom));
  border-top: 1px solid #e1e7ed;
  background: color-mix(in srgb, #f5f7fa 92%, transparent);
  backdrop-filter: blur(18px);
}

.product-detail-primary-action {
  display: inline-flex;
  min-height: 48px;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: min(360px, 100%);
  padding: 0 20px;
  border-radius: 6px;
  background: #1d66d1;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 150ms ease, transform 150ms ease;
}

.product-detail-primary-action:hover {
  background: #1555b3;
}

.product-detail-state {
  display: grid;
  min-height: 100vh;
  place-items: center;
  align-content: center;
  gap: 18px;
  padding: 24px;
  color: #66727f;
  text-align: center;
}

.product-detail-state p {
  margin: 0;
}

.product-detail-spinner {
  width: 28px;
  height: 28px;
  border: 3px solid #dce3ea;
  border-top-color: #1d66d1;
  border-radius: 50%;
  animation: product-detail-spin 700ms linear infinite;
}

@keyframes product-detail-spin {
  to { transform: rotate(360deg); }
}

@keyframes product-detail-enter {
  from {
    opacity: 0;
    transform: translateY(12px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

::view-transition-group(*) {
  animation-duration: 260ms;
  animation-timing-function: cubic-bezier(0.2, 0, 0, 1);
}

.dark .product-detail-view {
  background: #111827;
  color: #eef4fa;
}

.dark .product-detail-header,
.dark .product-detail-footer {
  border-color: #374151;
  background: color-mix(in srgb, #111827 92%, transparent);
}

.dark .product-detail-back-button,
.dark .product-detail-icon-button {
  border-color: #4b5563;
  background: #1e293b;
  color: #e2e8f0;
}

.dark .product-detail-back-button:hover,
.dark .product-detail-icon-button:hover {
  background: #374151;
}

.dark .product-detail-icon {
  border-color: rgba(255, 255, 255, 0.1);
  background: #1e293b;
}

.dark .product-detail-category,
.dark .product-detail-eyebrow,
.dark .product-detail-facts dt,
.dark .product-detail-state {
  color: #b5c0ce;
}

.dark .product-detail-hero h1,
.dark .product-detail-facts dd {
  color: #eef4fa;
}

.dark .product-detail-summary,
.dark .product-detail-description,
.dark .product-detail-features li {
  color: #c5d0dd;
}

.dark .product-detail-facts {
  border-color: #4b5563;
}

.dark .product-detail-facts > div {
  border-color: #4b5563;
}

.dark .product-detail-facts a {
  color: #8bbcff;
}

.dark .product-detail-release time,
.dark .product-detail-source time,
.dark .platform-evidence dt {
  color: #b5c0ce;
}

.dark .platform-evidence dd {
  color: #c5d0dd;
}

.dark .repository-status {
  background: #173c28;
  color: #9ae6b4;
}

.dark .repository-status.is-archived,
.dark .repository-status.is-disabled {
  background: #4a2b16;
  color: #fdba74;
}

.dark .repository-status.is-unknown {
  background: #374151;
  color: #cbd5e1;
}

@media (max-width: 760px) {
  .product-detail-header {
    min-height: 64px;
    padding-inline: 16px;
  }

  .product-detail-back-button {
    padding-inline: 10px;
  }

  .product-detail-back-button span:last-child {
    display: none;
  }

  .product-detail-hero {
    padding: 56px 20px 56px;
  }

  .product-detail-summary {
    font-size: 16px;
  }

  .product-detail-content {
    grid-template-columns: 1fr;
    gap: 44px;
    padding: 0 20px 96px;
  }

  .product-detail-description {
    font-size: 16px;
  }

  .product-detail-facts > div {
    grid-template-columns: minmax(88px, 0.45fr) minmax(0, 1fr);
    gap: 14px;
  }

  .platform-evidence dl > div {
    grid-template-columns: 66px minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .product-detail-view *,
  .product-detail-view *::before,
  .product-detail-view *::after {
    animation-duration: 1ms !important;
    transition-duration: 1ms !important;
  }
}
</style>
