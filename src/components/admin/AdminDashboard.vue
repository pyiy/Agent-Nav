<template>
  <div class="admin-dashboard-view">
    <!-- Page Header Banner -->
    <div class="dashboard-banner">
      <div class="banner-content">
        <h2>👋 欢迎来到 Agent-Nav 管理中枢</h2>
        <p>集中管控全站 {{ totalSites }} 款开源 AI Agent 智能体、{{ totalCategories }} 大核心分类矩阵与自动化流水线</p>
      </div>
      <div class="banner-actions">
        <button type="button" class="btn-primary" @click="$emit('quick-add-site')">
          <span>➕ 录入新 Agent</span>
        </button>
        <button type="button" class="btn-outline" @click="$emit('switch-tab', 'sync')">
          <span>🔄 同步工作流</span>
        </button>
      </div>
    </div>

    <!-- 4 KPI Metric Cards -->
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-header">
          <span class="kpi-title">收录智能体</span>
          <span class="kpi-icon">🤖</span>
        </div>
        <div class="kpi-value">{{ totalSites }}</div>
        <div class="kpi-footer">
          <span class="trend-up">↑ 持续收录</span>
          <span class="kpi-sub">覆盖全域智能体生态</span>
        </div>
      </div>

      <div class="kpi-card">
        <div class="kpi-header">
          <span class="kpi-title">分类矩阵</span>
          <span class="kpi-icon">📁</span>
        </div>
        <div class="kpi-value">{{ totalCategories }}</div>
        <div class="kpi-footer">
          <span class="kpi-pill">{{ totalCategories }} 大垂直方向</span>
          <span class="kpi-sub">{{ categoryPreviewSummary }}</span>
        </div>
      </div>

      <div class="kpi-card">
        <div class="kpi-header">
          <span class="kpi-title">全网 Star 累计关注</span>
          <span class="kpi-icon">⭐</span>
        </div>
        <div class="kpi-value">{{ formattedTotalStars }}</div>
        <div class="kpi-footer">
          <span class="trend-up">★ 权威衡量</span>
          <span class="kpi-sub">每日自动从 GitHub 同步</span>
        </div>
      </div>

      <div class="kpi-card">
        <div class="kpi-header">
          <span class="kpi-title">自动化同步状态</span>
          <span class="kpi-icon">⚡</span>
        </div>
        <div class="kpi-value status-active">{{ syncedRepoCount }}/{{ githubRepoCount || 0 }} 已同步</div>
        <div class="kpi-footer">
          <span class="status-live">● 每日 17:15 UTC</span>
          <span class="kpi-sub">GitHub Actions 定时巡检</span>
        </div>
      </div>
    </div>

    <!-- Main Content 2 Columns -->
    <div class="dashboard-columns">
      <!-- Left: Top 10 Stars Ranking -->
      <div class="dash-panel">
        <div class="panel-header">
          <div class="panel-title">
            <span>🏆 全站 Star 关注 TOP 10</span>
          </div>
          <button type="button" class="panel-link" @click="$emit('switch-tab', 'sites')">
            查看全部 {{ totalSites }} 款 →
          </button>
        </div>

        <div class="top-list">
          <div
            v-for="(site, index) in topSites"
            :key="site.id"
            role="button"
            tabindex="0"
            class="top-item"
            @click="$emit('edit-site', site)"
            @keydown.enter.prevent="$emit('edit-site', site)"
            @keydown.space.prevent="$emit('edit-site', site)"
          >
            <div class="rank-badge" :class="'rank-' + (index + 1)">
              {{ index + 1 }}
            </div>
            <img :src="site.icon" :alt="site.name" class="top-avatar" @error="handleImgErr" />
            <div class="top-info">
              <div class="top-name-row">
                <span class="top-name">{{ site.name }}</span>
                <span class="top-category-badge">{{ site.categoryName }}</span>
              </div>
              <span class="top-repo">{{ site.githubRepo || site.url }}</span>
            </div>
            <div class="top-stars">
              <span class="star-icon">⭐</span>
              <span class="star-num">{{ formatStars(site.stars) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Category Distribution -->
      <div class="dash-panel">
        <div class="panel-header">
          <div class="panel-title">
            <span>📊 分类项目分布</span>
          </div>
          <button type="button" class="panel-link" @click="$emit('switch-tab', 'categories')">
            管理分类 →
          </button>
        </div>

        <div class="category-breakdown">
          <div
            v-for="cat in categoryStats"
            :key="cat.id"
            role="button"
            tabindex="0"
            class="cat-stat-row"
            @click="$emit('filter-category', cat.id)"
            @keydown.enter.prevent="$emit('filter-category', cat.id)"
            @keydown.space.prevent="$emit('filter-category', cat.id)"
          >
            <div class="cat-stat-meta">
              <div class="cat-name-box">
                <span class="cat-icon">{{ cat.icon }}</span>
                <span class="cat-name">{{ cat.name }}</span>
              </div>
              <div class="cat-numbers">
                <span class="cat-count">{{ cat.count }} 款</span>
                <span class="cat-pct">{{ cat.percent }}%</span>
              </div>
            </div>
            <div class="cat-bar-track">
              <div
                class="cat-bar-fill"
                :style="{ width: cat.percent + '%' }"
              ></div>
            </div>
          </div>
        </div>

        <!-- Recent Updates Card inside panel -->
        <div class="recent-updates-box">
          <div class="recent-title">
            <span>📅 实时收录与同步摘要</span>
          </div>
          <p class="recent-summary">
            当前共管理 <strong>{{ totalCategories }} 个分类</strong>、<strong>{{ totalSites }} 款</strong>开源 AI Agent 与工具项目，已关联 <strong>{{ githubRepoCount }}</strong> 个 GitHub 仓库元数据<template v-if="latestSyncDate">（最近同步：{{ latestSyncDate }}）</template>。
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  categories: { type: Array, default: () => [] },
  catalogData: { type: Object, default: () => ({}) }
})

defineEmits(['quick-add-site', 'switch-tab', 'edit-site', 'filter-category'])

const totalCategories = computed(() => props.categories.length)

const categoryPreviewSummary = computed(() => {
  const names = props.categories.slice(0, 3).map((c) => c.name).filter(Boolean)
  return names.length ? names.join(' / ') : '多维智能体领域'
})

const allSites = computed(() => {
  return props.categories.flatMap(c => (c.sites || []).map(s => {
    const key = Object.keys(props.catalogData?.repositories || {}).find(
      k => k.toLowerCase() === (s.githubRepo || '').toLowerCase()
    )
    const stars = key ? (props.catalogData.repositories[key]?.stars || 0) : 0
    return {
      ...s,
      categoryId: c.id,
      categoryName: c.name,
      stars
    }
  }))
})

const totalSites = computed(() => allSites.value.length)

const githubRepoCount = computed(() => allSites.value.filter((s) => Boolean(s.githubRepo)).length)

const syncedRepoCount = computed(() => Object.keys(props.catalogData?.repositories || {}).length)

const latestSyncDate = computed(() => {
  const raw = props.catalogData?.generatedAt
  return typeof raw === 'string' && raw.length >= 10 ? raw.slice(0, 10) : ''
})

const totalStars = computed(() => {
  return allSites.value.reduce((acc, curr) => acc + (curr.stars || 0), 0)
})

const formattedTotalStars = computed(() => {
  const sum = totalStars.value
  if (sum >= 1000000) return (sum / 1000000).toFixed(2) + 'M+'
  if (sum >= 1000) return (sum / 1000).toFixed(1) + 'k+'
  return sum.toString()
})

const topSites = computed(() => {
  return [...allSites.value]
    .sort((a, b) => (b.stars || 0) - (a.stars || 0))
    .slice(0, 10)
})

const categoryStats = computed(() => {
  const total = totalSites.value || 1
  return props.categories.map(c => {
    const count = c.sites?.length || 0
    const percent = Math.round((count / total) * 100)
    return {
      id: c.id,
      name: c.name,
      icon: c.icon,
      count,
      percent
    }
  })
})

const formatStars = (num) => {
  if (!num) return '0'
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k'
  return num.toString()
}

const handleImgErr = (e) => {
  e.target.src = '/logo.png'
  e.target.onerror = null
}
</script>

<style scoped>
.admin-dashboard-view {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Banner */
.dashboard-banner {
  background: var(--banner-bg);
  border: 1px solid var(--color-info-border);
  border-radius: 14px;
  padding: 24px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

@media (max-width: 768px) {
  .dashboard-banner {
    flex-direction: column;
    align-items: flex-start;
  }
}

.banner-content h2 {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-main, var(--bg));
  letter-spacing: -0.3px;
  margin-bottom: 6px;
}

.banner-content p {
  font-size: 13px;
  color: var(--text-muted, var(--color-text-meta));
}

.banner-actions {
  display: flex;
  gap: 12px;
}

.btn-primary {
  background: var(--primary-fill);
  color: var(--color-on-primary);
  border: none;
  border-radius: 8px;
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
}

.btn-primary:hover {
  background: var(--primary-fill-hover);
  box-shadow: 0 4px 12px color-mix(in srgb, var(--color-accent) 35%, transparent);
}

.btn-outline {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--surface-border, var(--color-border));
  color: var(--text-main, var(--bg));
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
}

.btn-outline:hover {
  background: rgba(255, 255, 255, 0.09);
  border-color: var(--primary, var(--color-accent));
}

/* KPI Grid */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

@media (max-width: 1024px) {
  .kpi-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 600px) {
  .kpi-grid { grid-template-columns: 1fr; }
}

.kpi-card {
  background: var(--surface, var(--surface-border));
  border: 1px solid var(--surface-border, var(--color-border));
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  transition: all 0.2s;
}

.kpi-card:hover {
  border-color: var(--primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-card);
}

.kpi-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.kpi-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted, var(--color-text-meta));
}

.kpi-icon {
  font-size: 18px;
}

.kpi-value {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.5px;
  color: var(--text-main, var(--bg));
  margin-bottom: 12px;
  font-variant-numeric: tabular-nums;
}

.kpi-value.status-active {
  color: var(--color-success);
}

.kpi-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
}

.trend-up {
  color: var(--color-success);
  font-weight: 600;
}

.status-live {
  color: var(--primary);
  font-weight: 600;
}

.kpi-pill {
  background: color-mix(in srgb, var(--color-accent) 15%, transparent);
  color: var(--color-tag-indigo);
  padding: 1px 6px;
  border-radius: 4px;
  font-weight: 600;
}

.kpi-sub {
  color: var(--text-muted, var(--color-text-meta));
}

/* Two Columns */
.dashboard-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

@media (max-width: 900px) {
  .dashboard-columns {
    grid-template-columns: 1fr;
  }
}

.dash-panel {
  background: var(--surface, var(--surface-border));
  border: 1px solid var(--surface-border, var(--color-border));
  border-radius: 14px;
  padding: 22px;
  display: flex;
  flex-direction: column;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.panel-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-main, var(--bg));
}

.panel-link {
  background: transparent;
  border: none;
  color: var(--primary);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.panel-link:hover {
  text-decoration: underline;
}

/* Top list */
.top-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.top-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--surface-subtle);
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.15s;
}

.top-item:hover {
  background: var(--surface-hover);
  border-color: var(--color-info-border);
  transform: translateX(2px);
}

.rank-badge {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  background: var(--surface-subtle, rgba(255, 255, 255, 0.07));
  color: var(--text-muted, var(--color-text-meta));
  flex-shrink: 0;
}

.rank-badge.rank-1 { background: var(--color-warning); color: var(--color-warning); }
.rank-badge.rank-2 { background: var(--text-muted); color: var(--surface-border); }
.rank-badge.rank-3 { background: var(--color-warning); color: var(--color-warning-bg); }

.top-avatar {
  width: 30px;
  height: 30px;
  border-radius: 6px;
  object-fit: cover;
  background: var(--text-muted);
  border: 1px solid rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
}

.top-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.top-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.top-name {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text-main, var(--bg));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.top-category-badge {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--color-accent) 12%, transparent);
  color: var(--color-accent);
  white-space: nowrap;
}

.top-repo {
  font-size: 11px;
  color: var(--text-muted, var(--color-text-meta));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.top-stars {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--color-warning);
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}

/* Category breakdown */
.category-breakdown {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.cat-stat-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 6px;
  transition: background 0.15s;
}

.cat-stat-row:hover {
  background: var(--surface-hover);
}

.cat-stat-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cat-name-box {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-main, var(--bg));
}

.cat-numbers {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}

.cat-count {
  color: var(--primary);
  font-weight: 600;
}

.cat-pct {
  color: var(--text-muted, var(--color-text-meta));
}

.cat-bar-track {
  height: 6px;
  background: var(--surface-subtle);
  border-radius: 999px;
  overflow: hidden;
}

.cat-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--text-muted), var(--color-tag-indigo));
  border-radius: 999px;
  transition: width 0.4s ease;
}

.recent-updates-box {
  margin-top: 20px;
  padding: 14px 16px;
  background: rgba(0, 0, 0, 0.2);
  border: 1px dashed var(--surface-border, var(--color-border));
  border-radius: 10px;
}

.recent-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-tag-indigo);
  margin-bottom: 6px;
}

.recent-summary {
  font-size: 12px;
  color: var(--text-muted, var(--color-text-meta));
  line-height: 1.5;
}
</style>
