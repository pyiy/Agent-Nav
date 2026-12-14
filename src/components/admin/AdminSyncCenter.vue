<template>
  <div class="sync-center-view">
    <!-- Header -->
    <div class="sync-header-banner">
      <div class="banner-info">
        <h3>🔄 GitHub 自动化与数据流水线中心</h3>
        <p>由 GitHub Actions、多路并发爬虫与中文规则引擎驱动，保证全站 {{ totalCatalogLabel }} 开源 Agent 元数据、Star 与发布状态每日自动同步。</p>
      </div>
      <div class="banner-action">
        <button
          type="button"
          class="btn-trigger"
          :disabled="isTriggering"
          @click="triggerSync"
        >
          <span v-if="isTriggering" class="spin-circle"></span>
          <span>{{ isTriggering ? '调度中...' : '⚡ 立即触发全量同步' }}</span>
        </button>
      </div>
    </div>

    <!-- Alert / Message -->
    <div v-if="actionNotice" class="action-alert" :class="actionNotice.type" role="status">
      {{ actionNotice.message }}
    </div>

    <!-- 3 Pipeline Overview Cards -->
    <div class="pipeline-status-grid">
      <div class="pipeline-card">
        <div class="card-icon-box blue">⏰</div>
        <div class="card-meta">
          <span class="card-label">定时调度规则 (Cron)</span>
          <span class="card-val font-mono">15 17 * * * (每天 01:15 UTC+8)</span>
          <span class="card-desc">自动检测上游 Releases、Stars 与提交更新</span>
        </div>
      </div>

      <div class="pipeline-card">
        <div class="card-icon-box green">🌐</div>
        <div class="card-meta">
          <span class="card-label">GitHub 目标基准</span>
          <span class="card-val font-mono">{{ targetRepoLabel }}</span>
          <span class="card-desc">提交至 public/data/repository-catalog.json</span>
        </div>
      </div>

      <div class="pipeline-card">
        <div class="card-icon-box purple">🛡️</div>
        <div class="card-meta">
          <span class="card-label">排序与归档保护</span>
          <span class="card-val">Star 动态降序</span>
          <span class="card-desc">全分类按关注度实时排定，只读项置底保护</span>
        </div>
      </div>
    </div>

    <!-- Update History Timeline Section -->
    <div class="history-section">
      <div class="section-top">
        <h4>📜 全站大版本收录与更新履历</h4>
        <span class="history-count">共 {{ historyList.length }} 次同步记录</span>
      </div>

      <div class="timeline-container">
        <div
          v-for="entry in historyList.slice(0, 10)"
          :key="entry.id"
          class="timeline-card"
        >
          <div class="timeline-badge-column">
            <span class="time-dot" :class="entry.type === 'major' ? 'dot-major' : 'dot-sync'"></span>
            <span class="time-line"></span>
          </div>

          <div class="timeline-content">
            <div class="timeline-header-row">
              <span class="entry-date">{{ entry.date }}</span>
              <span class="entry-badge" :class="'type-' + entry.type">
                {{ entry.type === 'major' ? '重大版本' : (entry.type === 'feature' ? '特性发布' : '常规例行同步') }}
              </span>
              <span v-if="entry.stats?.totalProjects" class="entry-stat-pill">
                总计 {{ entry.stats.totalProjects }} 款
              </span>
            </div>

            <div class="entry-title">{{ entry.title }}</div>
            <p class="entry-summary">{{ entry.summary }}</p>

            <!-- Items preview -->
            <div v-if="entry.items && entry.items.length" class="entry-items-preview">
              <div
                v-for="item in entry.items.slice(0, 6)"
                :key="item.name"
                class="item-chip"
              >
                <span class="chip-name">{{ item.name }}</span>
                <span class="chip-action">{{ item.action }}</span>
              </div>
              <span v-if="entry.items.length > 6" class="chip-more">
                +{{ entry.items.length - 6 }} 更多
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useGitHubAPI } from '@/apis/useGitHubAPI.js'

const isTriggering = ref(false)
const actionNotice = ref(null)
const historyList = ref([])
const catalogCount = ref(0)
const { triggerWorkflowDispatch } = useGitHubAPI()

const targetRepoLabel = computed(() => {
  const owner = import.meta.env.VITE_GITHUB_OWNER || 'pyiy'
  const repo = import.meta.env.VITE_GITHUB_REPO || 'Agent-Nav'
  const branch = import.meta.env.VITE_GITHUB_BRANCH || 'master'
  return `${owner} / ${repo} : ${branch}`
})

const totalCatalogLabel = computed(() => {
  const latestHistoryCount = historyList.value[0]?.stats?.totalProjects || 0
  const count = catalogCount.value || latestHistoryCount
  return count ? `${count} 款` : '收录的'
})

const loadHistory = async () => {
  try {
    const [historyRes, catalogRes] = await Promise.all([
      fetch('/data/update-history.json'),
      fetch('/data/repository-catalog.json'),
    ])
    if (historyRes.ok) {
      historyList.value = await historyRes.json()
    }
    if (catalogRes.ok) {
      const catalog = await catalogRes.json()
      catalogCount.value = Object.keys(catalog?.repositories || {}).length
    }
  } catch (err) {
    console.error('加载历史记录失败:', err)
  }
}

const triggerSync = async () => {
  isTriggering.value = true
  actionNotice.value = {
    type: 'info',
    message: '正在向 GitHub 发送 workflow_dispatch 触发请求...'
  }

  try {
    await triggerWorkflowDispatch('sync-repository-catalog.yml')
    actionNotice.value = {
      type: 'success',
      message: '✓ 同步工作流已成功触发！GitHub Actions 正在运行全量仓库数据同步与 Star 重排。'
    }
  } catch (err) {
    actionNotice.value = {
      type: 'error',
      message: '触发失败：' + (err.message || '请检查 GitHub Token 权限与配置')
    }
  } finally {
    isTriggering.value = false
  }
}

onMounted(() => {
  loadHistory()
})
</script>

<style scoped>
.sync-center-view {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.sync-header-banner {
  background: var(--banner-bg);
  border: 1px solid var(--color-purple-border);
  border-radius: 14px;
  padding: 24px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

@media (max-width: 768px) {
  .sync-header-banner {
    flex-direction: column;
    align-items: flex-start;
  }
}

.banner-info h3 {
  font-size: 19px;
  font-weight: 700;
  color: var(--text-main, var(--bg));
  margin-bottom: 6px;
}

.banner-info p {
  font-size: 13px;
  color: var(--text-muted, var(--color-text-meta));
  line-height: 1.5;
  max-width: 780px;
}

.btn-trigger {
  background: linear-gradient(135deg, var(--color-tag-indigo), var(--text-muted));
  color: var(--color-on-primary);
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: var(--glow-primary);
  transition: all 0.15s;
  white-space: nowrap;
}

.btn-trigger:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: var(--shadow-elevated);
}

.btn-trigger:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.action-alert {
  padding: 12px 18px;
  border-radius: 8px;
  font-size: 13px;
  line-height: 1.5;
}

.action-alert.info {
  background: color-mix(in srgb, var(--color-accent) 15%, transparent);
  color: var(--color-accent);
  border: 1px solid color-mix(in srgb, var(--color-accent) 30%, transparent);
}

.action-alert.success {
  background: color-mix(in srgb, var(--color-success) 15%, transparent);
  color: var(--color-success);
  border: 1px solid color-mix(in srgb, var(--color-success) 30%, transparent);
}

.action-alert.error {
  background: color-mix(in srgb, var(--color-danger) 15%, transparent);
  color: var(--color-danger);
  border: 1px solid color-mix(in srgb, var(--color-danger) 30%, transparent);
}

/* 3 Cards */
.pipeline-status-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

@media (max-width: 900px) {
  .pipeline-status-grid {
    grid-template-columns: 1fr;
  }
}

.pipeline-card {
  background: var(--surface, var(--surface-border));
  border: 1px solid var(--surface-border, var(--color-border));
  border-radius: 12px;
  padding: 18px 20px;
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.card-icon-box {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.card-icon-box.blue { background: var(--color-info-bg); border: 1px solid var(--color-info-border); }
.card-icon-box.green { background: var(--color-success-bg); border: 1px solid var(--color-success-border); }
.card-icon-box.purple { background: var(--color-purple-bg); border: 1px solid var(--color-purple-border); }

.card-meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
  overflow: hidden;
}

.card-label {
  font-size: 11.5px;
  color: var(--text-muted, var(--color-text-meta));
  font-weight: 500;
}

.card-val {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-main, var(--bg));
}

.font-mono {
  font-family: monospace;
}

.card-desc {
  font-size: 11.5px;
  color: var(--text-muted, var(--color-text-meta));
  margin-top: 2px;
}

/* History Section */
.history-section {
  background: var(--surface, var(--surface-border));
  border: 1px solid var(--surface-border, var(--color-border));
  border-radius: 14px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--surface-border, var(--color-border));
}

.section-top h4 {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-main, var(--bg));
}

.history-count {
  font-size: 12px;
  color: var(--text-muted, var(--color-text-meta));
}

.timeline-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 8px;
}

.timeline-card {
  display: flex;
  gap: 16px;
}

.timeline-badge-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 16px;
}

.time-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-top: 4px;
  flex-shrink: 0;
}

.dot-major { background: var(--color-domain-ui-fill); box-shadow: 0 0 8px color-mix(in srgb, var(--color-domain-ui) 60%, transparent); }
.dot-sync { background: var(--text-muted); box-shadow: 0 0 8px color-mix(in srgb, var(--color-accent) 50%, transparent); }

.time-line {
  flex: 1;
  width: 2px;
  background: var(--surface-border, var(--color-border));
  margin-top: 6px;
}

.timeline-content {
  flex: 1;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--surface-border, var(--color-border));
  border-radius: 10px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.timeline-header-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.entry-date {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-main, var(--bg));
}

.entry-badge {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 8px;
  border-radius: 999px;
}

.type-major { background: color-mix(in srgb, var(--color-domain-ui) 15%, transparent); color: var(--color-domain-ui-fill); border: 1px solid color-mix(in srgb, var(--color-domain-ui) 30%, transparent); }
.type-feature { background: color-mix(in srgb, var(--color-accent) 15%, transparent); color: var(--color-accent); border: 1px solid color-mix(in srgb, var(--color-accent) 30%, transparent); }
.type-sync { background: color-mix(in srgb, var(--color-accent) 15%, transparent); color: var(--text-muted); border: 1px solid color-mix(in srgb, var(--color-accent) 25%, transparent); }

.entry-stat-pill {
  font-size: 11px;
  color: var(--text-muted, var(--color-text-meta));
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}

.entry-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main, var(--bg));
}

.entry-summary {
  font-size: 12.5px;
  color: var(--text-muted, var(--color-text-meta));
  line-height: 1.5;
}

.entry-items-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}

.item-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--chip-bg, rgba(255, 255, 255, 0.05));
  border: 1px solid var(--surface-border, var(--color-border));
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 11px;
}

.chip-name {
  font-weight: 600;
  color: var(--text-main, var(--bg));
}

.chip-action {
  color: var(--primary);
}

.chip-more {
  font-size: 11px;
  color: var(--text-muted, var(--color-text-meta));
  align-self: center;
}

.spin-circle {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: var(--surface-border);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  display: inline-block;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.entry-date {
  font-variant-numeric: tabular-nums;
}
</style>
