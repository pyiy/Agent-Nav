<template>
  <div id="main-content" class="updates-page-layout">
    <!-- 专属顶栏 -->
    <StandaloneTopNav subtitle="更新记录" active-section="updates" />

    <!-- 主体内容容器 -->
    <main class="updates-main-content">
      <div class="updates-container">
        <!-- 头部 Hero 展板 -->
        <header class="updates-hero-section">
          <div class="hero-badge">
            <span class="hero-badge-dot"></span>
            <span>每日数据追踪 · 变更履历</span>
          </div>
          <h1 class="hero-title">GitHub 抓取更新记录</h1>
          <p class="hero-description">
            本站全量开源 Agent、技能与工具生态每日与 GitHub 自动化对齐，精确同步最新提交动态、Release 版本与 Star 关注度，并驱动各小类按 Star 数动态降序排列。
          </p>

          <!-- 核心指标摘要看板 -->
          <div class="hero-stats-grid">
            <div class="hero-stat-card">
              <span class="stat-label">追踪记录</span>
              <span class="stat-value">{{ historyList.length }} <small>批次</small></span>
              <span class="stat-hint">持续按日记录同步状态</span>
            </div>
            <div class="hero-stat-card">
              <span class="stat-label">收录开源项目</span>
              <span class="stat-value">{{ latestTotalProjects }} <small>款</small></span>
              <span class="stat-hint">覆盖 {{ totalCategories }} 大核心智能体分类</span>
            </div>
            <div class="hero-stat-card">
              <span class="stat-label">小类序列规则</span>
              <span class="stat-value highlight-gold">★ Star <small>降序</small></span>
              <span class="stat-hint">每日抓取后自动全量重排</span>
            </div>
            <div class="hero-stat-card">
              <span class="stat-label">调度执行通道</span>
              <span class="stat-value highlight-green">CI/CD <small>自动化</small></span>
              <span class="stat-hint">GitHub Actions 每日定点同步</span>
            </div>
          </div>
        </header>

        <!-- 工具栏：筛选与搜索 -->
        <section class="updates-toolbar" aria-label="更新记录筛选与搜索">
          <div class="filter-tabs" role="tablist">
            <button
              v-for="tab in filterTabs"
              :key="tab.value"
              type="button"
              class="filter-tab-btn"
              :class="{ 'is-active': currentFilter === tab.value }"
              @click="currentFilter = tab.value"
            >
              <span>{{ tab.label }}</span>
              <span class="tab-count-pill">{{ getFilterCount(tab.value) }}</span>
            </button>
          </div>

          <div class="search-box">
            <svg class="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              v-model="searchKeyword"
              type="text"
              placeholder="搜索更新标题、新收录项目或描述..."
              class="search-input"
            />
            <button
              v-if="searchKeyword"
              type="button"
              class="clear-search-btn"
              title="清空搜索"
              aria-label="清空搜索"
              @click="searchKeyword = ''"
            >
              <MdiIcon :path="mdiClose" :size="13" />
            </button>
          </div>
        </section>

        <!-- 加载中状态 -->
        <div v-if="isLoading" class="loading-state">
          <div class="loading-spinner"></div>
          <p>正在读取全量更新履历...</p>
        </div>

        <!-- 加载失败状态 -->
        <div v-else-if="loadError" class="error-state">
          <MdiIcon :path="mdiAlertOutline" :size="28" class="empty-icon" />
          <h3>更新记录加载失败</h3>
          <p>{{ loadError }}</p>
          <button type="button" class="retry-btn" @click="loadHistory">重新加载</button>
        </div>

        <!-- 空状态 -->
        <div v-else-if="filteredList.length === 0" class="empty-state">
          <MdiIcon :path="mdiMagnify" :size="28" class="empty-icon" />
          <h3>未找到匹配的更新记录</h3>
          <p>请尝试更换搜索关键词或重置筛选条件。</p>
          <button type="button" class="reset-btn" @click="resetFilters">
            重置筛选条件
          </button>
        </div>

        <!-- 时间轴主体列表 -->
        <div v-else class="timeline-stream">
          <article
            v-for="(entry, index) in filteredList"
            :key="entry.id || entry.date"
            class="timeline-node"
            :class="[`node-type-${entry.type || 'sync'}`]"
          >
            <!-- 时间轴左侧轴线与节点指示器 -->
            <div class="node-axis">
              <div class="node-bullet" :title="entry.type === 'major' ? '重大版本与收录更新' : '例行数据同步'">
                <MdiIcon v-if="entry.type === 'major'" :path="mdiStar" :size="11" />
                <MdiIcon v-else :path="mdiCheck" :size="11" />
              </div>
              <div v-if="index < filteredList.length - 1" class="node-line"></div>
            </div>

            <!-- 时间轴右侧卡片 -->
            <div class="node-content-card">
              <!-- 卡片头部元信息 -->
              <div class="card-header-row">
                <div class="header-date-badge">
                  <span class="date-text">{{ entry.date }}</span>
                  <span class="relative-date">{{ formatRelativeDate(entry.date) }}</span>
                </div>
                <div class="header-type-badge" :class="[`badge-${entry.type || 'sync'}`]">
                  {{ entry.type === 'major' ? '🎉 重大收录与改版' : '🔄 每日例行同步' }}
                </div>
              </div>

              <!-- 标题与摘要 -->
              <h2 class="card-title">{{ entry.title }}</h2>
              <p class="card-summary">{{ entry.summary }}</p>

              <!-- 指标标签组 -->
              <div v-if="entry.stats" class="card-stats-row">
                <span v-if="entry.stats.totalProjects" class="stats-chip">
                  📦 全站项目: <strong>{{ entry.stats.totalProjects }}</strong>
                </span>
                <span v-if="entry.stats.synced" class="stats-chip">
                  ⚡ 已同步仓库: <strong>{{ entry.stats.synced }}</strong>
                </span>
                <span v-if="entry.stats.categories" class="stats-chip">
                  🗂️ 核心分类: <strong>{{ entry.stats.categories }} 大类</strong>
                </span>
                <span v-if="entry.stats.starsRanked" class="stats-chip highlight-chip">
                  ★ Star 降序重排完成
                </span>
              </div>

              <!-- 若包含具体项目明细条目 (如收录的 6 款 Agent) -->
              <div v-if="entry.items && entry.items.length" class="card-items-block">
                <div class="items-block-title">
                  <span>本次新增收录项目 ({{ entry.items.length }})</span>
                </div>
                <div class="items-grid">
                  <div
                    v-for="item in entry.items"
                    :key="item.repo || item.name"
                    class="item-subcard"
                  >
                    <div class="item-subcard-header">
                      <div class="item-name-group">
                        <component
                          :is="findProductLink(item.repo) ? 'router-link' : 'span'"
                          :to="findProductLink(item.repo) || undefined"
                          class="item-name-link"
                          :title="`查看 ${item.name} 详情`"
                        >
                          {{ item.name }}
                        </component>
                        <span class="item-action-pill">{{ item.action || '收录' }}</span>
                      </div>
                      <span class="item-category-pill">{{ item.category }}</span>
                    </div>

                    <p class="item-subcard-detail">{{ item.detail }}</p>

                    <div class="item-subcard-footer">
                      <a
                        :href="`https://github.com/${item.repo}`"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="item-repo-link"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                          <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                        </svg>
                        <span>{{ item.repo }}</span>
                      </a>

                      <router-link
                        v-if="findProductLink(item.repo)"
                        :to="findProductLink(item.repo)"
                        class="item-detail-entry"
                      >
                        详情 ↗
                      </router-link>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 底部小字时间戳 -->
              <div class="card-footer-meta">
                <span>同步时间戳: {{ formatLocalDateTime(entry.timestamp) }}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { mdiAlertOutline, mdiCheck, mdiClose, mdiMagnify, mdiStar } from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import StandaloneTopNav from '@/components/common/StandaloneTopNav.vue'
import { mockData } from '@/mock/user_data/pyiy_agent_nav.js'

const historyList = ref([])
const isLoading = ref(true)
const loadError = ref('')
const currentFilter = ref('all') // 'all' | 'major' | 'sync'
const searchKeyword = ref('')

const filterTabs = [
  { label: '全部记录', value: 'all' },
  { label: '重大收录与改版', value: 'major' },
  { label: '每日例行同步', value: 'sync' },
]

// 建立 repo 到产品内页的快速映射
const repoToProductMap = computed(() => {
  const map = new Map()
  for (const category of (mockData.categories || [])) {
    for (const site of (category.sites || [])) {
      if (site.githubRepo) {
        map.set(site.githubRepo.toLowerCase(), `/product/${category.id}/${site.id}`)
      }
    }
  }
  return map
})

const findProductLink = (repo) => {
  if (!repo) return null
  return repoToProductMap.value.get(repo.toLowerCase()) || null
}

const totalCategories = computed(() => mockData.categories?.length || 0)

const latestTotalProjects = computed(() => {
  const latestWithStats = historyList.value.find((item) => typeof item.stats?.totalProjects === 'number')
  if (latestWithStats) return latestWithStats.stats.totalProjects
  return (mockData.categories || []).reduce((total, category) => total + (category.sites?.length || 0), 0)
})

const loadHistory = async () => {
  isLoading.value = true
  loadError.value = ''
  try {
    const res = await fetch('/data/update-history.json')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    historyList.value = Array.isArray(data) ? data : []
  } catch (error) {
    loadError.value = '暂时无法读取更新记录，请稍后重试。'
    console.warn('Failed to load update history:', error)
  } finally {
    isLoading.value = false
  }
}

const getFilterCount = (type) => {
  if (type === 'all') return historyList.value.length
  return historyList.value.filter((item) => item.type === type).length
}

const filteredList = computed(() => {
  return historyList.value.filter((item) => {
    // 1. 类型过滤
    if (currentFilter.value !== 'all' && item.type !== currentFilter.value) {
      return false
    }

    // 2. 关键词检索
    const kw = searchKeyword.value.trim().toLowerCase()
    if (!kw) return true

    const titleMatch = item.title?.toLowerCase().includes(kw)
    const summaryMatch = item.summary?.toLowerCase().includes(kw)
    const dateMatch = item.date?.includes(kw)
    const itemsMatch = item.items?.some((sub) =>
      sub.name?.toLowerCase().includes(kw) ||
      sub.repo?.toLowerCase().includes(kw) ||
      sub.detail?.toLowerCase().includes(kw) ||
      sub.category?.toLowerCase().includes(kw)
    )

    return titleMatch || summaryMatch || dateMatch || itemsMatch
  })
})

const padDatePart = (value) => String(value).padStart(2, '0')

const parseLocalDate = (value) => {
  if (typeof value !== 'string') return new Date(value)
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (dateOnly) {
    return new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
  }
  return new Date(value)
}

const localDateKey = (date) => `${date.getFullYear()}-${padDatePart(date.getMonth() + 1)}-${padDatePart(date.getDate())}`

const formatLocalDate = (value) => {
  const date = parseLocalDate(value)
  if (Number.isNaN(date.getTime())) return ''
  return `${date.getFullYear()}/${padDatePart(date.getMonth() + 1)}/${padDatePart(date.getDate())}`
}

const formatLocalDateTime = (value) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return `${formatLocalDate(value)} ${padDatePart(date.getHours())}:${padDatePart(date.getMinutes())}`
}

const formatRelativeDate = (dateStr) => {
  const target = parseLocalDate(dateStr)
  if (Number.isNaN(target.getTime())) return ''
  const today = new Date()
  if (localDateKey(target) === localDateKey(today)) return '今天'
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)
  if (localDateKey(target) === localDateKey(yesterday)) return '昨天'
  const startOfLocalDay = (date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  const diffDays = Math.round((startOfLocalDay(today) - startOfLocalDay(target)) / 86400000)
  if (diffDays === 2) return '前天'
  if (diffDays > 0 && diffDays <= 30) return `${diffDays} 天前`
  return formatLocalDate(dateStr)
}

const resetFilters = () => {
  currentFilter.value = 'all'
  searchKeyword.value = ''
}

onMounted(() => {
  loadHistory()
})
</script>

<style scoped>
.updates-page-layout {
  min-height: 100vh;
  background: var(--color-background);
  color: var(--color-text);
}

.updates-main-content {
  padding: 36px 20px 80px;
}

.updates-container {
  max-width: 960px;
  margin: 0 auto;
}

/* 顶部 Hero 展板 */
.updates-hero-section {
  margin-bottom: 36px;
  text-align: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 20px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  font-size: 12px;
  font-weight: 600;
  color: var(--color-accent);
  margin-bottom: 14px;
}

.hero-badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-accent);
}

.hero-title {
  font-size: 28px;
  font-weight: 800;
  color: var(--color-heading);
  margin-bottom: 12px;
  letter-spacing: -0.02em;
}

.hero-description {
  max-width: 680px;
  margin: 0 auto 28px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--color-text-meta);
}

/* 核心指标 4 宫格 */
.hero-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-top: 20px;
}

.hero-stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 12px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  text-align: center;
  transition: transform 0.15s ease, border-color 0.15s ease;
}

.hero-stat-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-border-hover);
}

.stat-label {
  font-size: 11.5px;
  color: var(--color-text-subtle);
  margin-bottom: 4px;
}

.stat-value {
  font-size: 20px;
  font-weight: 800;
  color: var(--color-heading);
  line-height: 1.2;
}

.stat-value small {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-subtle);
}

.stat-value.highlight-gold {
  color: var(--color-domain-strategy);
}

.stat-value.highlight-green {
  color: var(--color-success);
}

.stat-hint {
  font-size: 11px;
  color: var(--color-text-meta);
  margin-top: 4px;
}

/* 工具栏 */
.updates-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--color-border);
}

.filter-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--color-background-soft);
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
}

.filter-tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 7px;
  font-size: 12.5px;
  font-weight: 600;
  background: transparent;
  border: none;
  color: var(--color-text-meta);
  cursor: pointer;
  transition: all 0.15s ease;
}

.filter-tab-btn:hover {
  color: var(--color-heading);
}

.filter-tab-btn.is-active {
  background: var(--color-background);
  color: var(--color-accent);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.tab-count-pill {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 8px;
  background: var(--color-background-mute);
  color: var(--color-text-subtle);
}

.filter-tab-btn.is-active .tab-count-pill {
  background: color-mix(in srgb, var(--color-accent) 12%, transparent);
  color: var(--color-accent);
}

.search-box {
  position: relative;
  width: 260px;
}

.search-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-subtle);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 7px 28px 7px 30px;
  font-size: 12.5px;
  border-radius: 8px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  outline: none;
  transition: all 0.15s ease;
}

.search-input:focus {
  border-color: var(--color-accent);
  background: var(--color-background);
}

.clear-search-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: var(--color-text-subtle);
  cursor: pointer;
  font-size: 11px;
}

/* 时间轴主体 */
.timeline-stream {
  display: flex;
  flex-direction: column;
}

.timeline-node {
  display: flex;
  gap: 20px;
  position: relative;
}

.node-axis {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 32px;
  flex-shrink: 0;
}

.node-bullet {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: bold;
  z-index: 2;
  transition: transform 0.15s ease;
}

.node-type-major .node-bullet {
  background: linear-gradient(135deg, var(--color-domain-ui), var(--primary));
  color: var(--color-on-primary);
  box-shadow: 0 0 10px color-mix(in srgb, var(--color-domain-ui) 40%, transparent);
}

.node-type-sync .node-bullet {
  background: var(--color-background-soft);
  border: 2px solid var(--color-border);
  color: var(--color-success);
}

.node-line {
  flex: 1;
  width: 2px;
  background: var(--color-border);
  margin-top: 4px;
}

.node-content-card {
  flex: 1;
  margin-bottom: 24px;
  padding: 20px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  transition: border-color 0.15s ease;
}

.node-content-card:hover {
  border-color: var(--color-border-hover);
}

.card-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.header-date-badge {
  display: flex;
  align-items: center;
  gap: 8px;
}

.date-text {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-heading);
}

.relative-date {
  font-size: 11.5px;
  padding: 2px 7px;
  border-radius: 12px;
  background: var(--color-background-mute);
  color: var(--color-text-subtle);
}

.header-type-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 14px;
}

.badge-major {
  background: color-mix(in srgb, var(--color-domain-ui) 15%, transparent);
  color: var(--color-domain-ui);
  border: 1px solid color-mix(in srgb, var(--color-domain-ui) 25%, transparent);
}

.badge-sync {
  background: color-mix(in srgb, var(--color-success) 12%, transparent);
  color: var(--color-success);
  border: 1px solid color-mix(in srgb, var(--color-success) 22%, transparent);
}

.card-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-heading);
  margin-bottom: 8px;
}

.card-summary {
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--color-text);
  margin-bottom: 12px;
}

.card-stats-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}

.stats-chip {
  font-size: 11.5px;
  color: var(--color-text-meta);
  background: var(--color-background);
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid var(--color-border);
}

.stats-chip.highlight-chip {
  color: var(--color-domain-strategy);
  border-color: var(--color-domain-strategy-border);
  background: var(--color-domain-strategy-bg);
  font-weight: 600;
}

/* 新增项目卡片列表 */
.card-items-block {
  margin-top: 14px;
  padding: 14px;
  border-radius: 10px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
}

.items-block-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-heading);
  margin-bottom: 10px;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.item-subcard {
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.item-subcard-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 6px;
}

.item-name-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.item-name-link {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--color-heading);
  text-decoration: none;
}

.item-name-link:hover {
  color: var(--color-accent);
}

.item-action-pill {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--color-accent) 15%, transparent);
  color: var(--primary);
  font-weight: 600;
}

.item-category-pill {
  font-size: 10.5px;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--color-background-mute);
  color: var(--color-text-subtle);
}

.item-subcard-detail {
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-text-meta);
  margin-bottom: 8px;
}

.item-subcard-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 6px;
  border-top: 1px solid var(--color-border);
}

.item-repo-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--color-text-subtle);
  text-decoration: none;
}

.item-repo-link:hover {
  color: var(--color-heading);
}

.item-detail-entry {
  font-size: 11px;
  font-weight: 600;
  color: var(--color-accent);
  text-decoration: none;
}

.item-detail-entry:hover {
  text-decoration: underline;
}

.card-footer-meta {
  margin-top: 12px;
  font-size: 11px;
  color: var(--color-text-subtle);
  font-family: monospace;
}

/* 状态展示 */
.loading-state,
.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.empty-icon {
  color: var(--color-text-subtle);
  margin-bottom: 12px;
  display: block;
}

.reset-btn {
  margin-top: 14px;
  padding: 6px 14px;
  border-radius: 8px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  color: var(--color-heading);
  cursor: pointer;
  font-size: 12.5px;
}

.error-state {
  text-align: center;
  padding: 60px 20px;
}

.error-state h3 {
  font-size: 16px;
  color: var(--color-heading);
  margin: 0 0 8px;
}

.error-state p {
  font-size: 13px;
  color: var(--color-text-meta);
  margin: 0;
}

.retry-btn {
  margin-top: 14px;
  padding: 8px 18px;
  border-radius: 8px;
  background: var(--color-accent-fill);
  border: 1px solid var(--color-accent-fill);
  color: var(--color-on-primary);
  font-weight: 600;
  cursor: pointer;
  font-size: 12.5px;
}

@media (max-width: 840px) {
  .hero-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .items-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .updates-toolbar {
    flex-direction: column;
    align-items: stretch;
  }
  .search-box {
    width: 100%;
  }
  .hero-stats-grid {
    grid-template-columns: 1fr;
  }
  .node-axis {
    width: 24px;
  }
  .node-bullet {
    width: 24px;
    height: 24px;
    font-size: 11px;
  }
}
</style>
