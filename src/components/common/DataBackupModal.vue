<template>
  <Teleport to="body">
    <Transition name="backup-fade">
      <div
        v-if="visible"
        class="backup-modal-backdrop"
        @click.self="$emit('close')"
        @keydown.esc="$emit('close')"
      >
        <div class="backup-modal-card" role="dialog" aria-modal="true" aria-label="数据备份与迁移">
          <!-- 弹窗头部 -->
          <header class="modal-header">
            <div class="header-title-block">
              <span class="header-icon">📦</span>
              <div class="header-titles">
                <h2 class="modal-title">本地数据备份与恢复</h2>
                <p class="modal-subtitle">一键导出/导入您的置顶收藏、个性化偏好与精选技能包</p>
              </div>
            </div>
            <button type="button" class="btn-close-modal" aria-label="关闭弹窗" @click="$emit('close')">
              ✕
            </button>
          </header>

          <!-- 选项卡切换 -->
          <div class="backup-tabs">
            <button
              type="button"
              class="backup-tab-btn"
              :class="{ 'is-active': activeTab === 'export' }"
              @click="activeTab = 'export'"
            >
              <span>💾 导出备份</span>
            </button>
            <button
              type="button"
              class="backup-tab-btn"
              :class="{ 'is-active': activeTab === 'import' }"
              @click="activeTab = 'import'"
            >
              <span>📥 导入恢复</span>
            </button>
            <button
              type="button"
              class="backup-tab-btn"
              :class="{ 'is-active': activeTab === 'skills-pack' }"
              @click="activeTab = 'skills-pack'"
            >
              <span>⚡ Skills 规则包</span>
            </button>
          </div>

          <!-- 弹窗主体内容 -->
          <div class="modal-body">
            <!-- Tab 1: 导出备份 -->
            <div v-if="activeTab === 'export'" class="tab-panel">
              <div class="info-banner">
                <span class="info-icon">ℹ️</span>
                <div class="info-text">
                  <p class="info-main">已在本地检测到 <strong>{{ pinnedCount }}</strong> 个置顶收藏项。</p>
                  <p class="info-sub">导出的 JSON 文件将包含您的收藏列表、视图模式与主题偏好设置，方便随时在新设备恢复。</p>
                </div>
              </div>

              <div class="action-card">
                <div class="action-card-info">
                  <span class="card-icon-main">📄</span>
                  <div>
                    <h3 class="card-title-main">导出全量配置 JSON</h3>
                    <p class="card-desc-main">包含置顶 Agent 列表与本地自定义配置</p>
                  </div>
                </div>
                <button type="button" class="btn-primary-action" @click="handleExportBackup">
                  {{ isExporting ? '正在生成...' : '立即下载备份文件' }}
                </button>
              </div>
            </div>

            <!-- Tab 2: 导入恢复 -->
            <div v-if="activeTab === 'import'" class="tab-panel">
              <div class="drop-zone" @dragover.prevent @drop.prevent="handleFileDrop">
                <span class="drop-icon">📂</span>
                <p class="drop-title">拖拽备份 JSON 文件至此处，或点击浏览上传</p>
                <p class="drop-sub">支持由 Mao Nav 导出的备份文件 (*.json)</p>
                <input
                  ref="fileInputRef"
                  type="file"
                  accept=".json"
                  class="hidden-file-input"
                  @change="handleFileSelect"
                />
                <button type="button" class="btn-browse-file" @click="$refs.fileInputRef.click()">
                  选择本地文件
                </button>
              </div>

              <div v-if="importMessage" class="import-status-box" :class="{ 'is-error': importHasError }">
                <span>{{ importHasError ? '❌' : '✓' }}</span>
                <span>{{ importMessage }}</span>
              </div>
            </div>

            <!-- Tab 3: Skills 规则包导出 -->
            <div v-if="activeTab === 'skills-pack'" class="tab-panel">
              <div class="info-banner">
                <span class="info-icon">⚡</span>
                <div class="info-text">
                  <p class="info-main">一键导出全站 <strong>{{ totalSkillsCount }}</strong> 款精选 Prompt SOP 与行动规范。</p>
                  <p class="info-sub">包含 UI 设计、深度搜索、研发与架构规范，方便一键导入本地 Agent 配置文件中。</p>
                </div>
              </div>

              <div class="action-card">
                <div class="action-card-info">
                  <span class="card-icon-main">📚</span>
                  <div>
                    <h3 class="card-title-main">下载 Skills 规则聚合清单</h3>
                    <p class="card-desc-main">包含所有 Prompt 规则、触发场景与 CLI 安装指南 (Markdown 格式)</p>
                  </div>
                </div>
                <button type="button" class="btn-primary-action" @click="handleExportSkillsPack">
                  下载 Skills 清单 (.md)
                </button>
              </div>
            </div>
          </div>

          <!-- 底部关闭按钮 -->
          <footer class="modal-footer">
            <span class="footer-hint">数据均安全保存在浏览器本地，绝不上传至任何服务器</span>
            <button type="button" class="btn-dismiss" @click="$emit('close')">
              完成
            </button>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, ref } from 'vue'
import { usePinnedFavorites } from '@/composables/usePinnedFavorites.js'
import { skillCategories } from '@/mock/skills_and_mcp_seeds.js'

defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['close'])

const activeTab = ref('export')
const isExporting = ref(false)
const importMessage = ref('')
const importHasError = ref(false)
const fileInputRef = ref(null)

const { pinnedKeys } = usePinnedFavorites()

const pinnedCount = computed(() => pinnedKeys.value?.length || 0)

const totalSkillsCount = computed(() => {
  return skillCategories.reduce((sum, c) => sum + (c.sites?.length || 0), 0)
})

// 导出本地备份
const handleExportBackup = () => {
  isExporting.value = true
  try {
    const backupData = {
      app: 'Mao Nav',
      version: '2.0.0',
      exportedAt: new Date().toISOString(),
      pinnedFavorites: JSON.parse(localStorage.getItem('mao_nav_pinned_favorites') || '[]'),
      viewMode: localStorage.getItem('nav_view_mode_v2') || 'grid',
      theme: localStorage.getItem('theme_preference') || 'auto',
    }

    const jsonStr = JSON.stringify(backupData, null, 2)
    const blob = new Blob([jsonStr], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const dateStr = new Date().toISOString().split('T')[0]
    link.href = url
    link.download = `mao-nav-backup-${dateStr}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (err) {
    console.error('Export failed:', err)
  } finally {
    isExporting.value = false
  }
}

// 导入文件解析
const processImportFile = (file) => {
  if (!file) return
  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result)
      if (!data.pinnedFavorites && !Array.isArray(data.pinnedFavorites)) {
        throw new Error('无效的备份文件结构')
      }

      // 恢复收藏
      localStorage.setItem('mao_nav_pinned_favorites', JSON.stringify(data.pinnedFavorites || []))
      if (data.viewMode) localStorage.setItem('nav_view_mode_v2', data.viewMode)

      importHasError.value = false
      importMessage.value = `恢复成功！已导入 ${data.pinnedFavorites.length} 个收藏项目。页面将即刻刷新生效。`

      setTimeout(() => {
        window.location.reload()
      }, 1500)
    } catch (err) {
      importHasError.value = true
      importMessage.value = `导入失败: ${err.message || '文件解析错误'}`
    }
  }
  reader.readAsText(file)
}

const handleFileSelect = (e) => {
  const file = e.target.files?.[0]
  if (file) processImportFile(file)
}

const handleFileDrop = (e) => {
  const file = e.dataTransfer.files?.[0]
  if (file) processImportFile(file)
}

// 导出 Skills 规则包 Markdown
const handleExportSkillsPack = () => {
  let md = `# Mao Nav 精选 Agent Skills 规则合集\n\n`
  md += `导出时间: ${new Date().toLocaleString()}\n`
  md += `包含 ${totalSkillsCount.value} 款高质量 Prompt SOP 规则。\n\n---\n\n`

  skillCategories.forEach((cat) => {
    md += `## ${cat.icon} ${cat.name} (${cat.tag})\n\n`
    const sites = cat.sites || []
    sites.forEach((s) => {
      md += `### ⚡ ${s.name}\n`
      md += `- **类别**: ${s.categoryTag}\n`
      md += `- **描述**: ${s.description}\n`
      md += `- **支持宿主**: ${(s.ecosystem || []).join(', ')}\n`
      md += `- **触发场景**: ${(s.triggers || []).map((t) => `#${t}`).join(' ')}\n`
      md += `- **CLI 指令**: \`${s.installCommand || `agy skill install ${s.name}`}\`\n\n`
      if (s.keyPrinciples?.length) {
        md += `**核心准则**:\n`
        s.keyPrinciples.forEach((p) => {
          md += `1. ${p}\n`
        })
        md += `\n`
      }
      md += `**SKILL.md 规则**:\n\`\`\`markdown\n${s.promptSnippet}\n\`\`\`\n\n---\n\n`
    })
  })

  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `mao-nav-skills-pack-${new Date().toISOString().split('T')[0]}.md`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
</script>

<style scoped>
.backup-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9998;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.backup-modal-card {
  width: 100%;
  max-width: 580px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: modalPop 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalPop {
  from {
    opacity: 0;
    transform: scale(0.96) translateY(-8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px;
  border-bottom: 1px solid var(--color-border);
}

.header-title-block {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-icon {
  font-size: 24px;
}

.modal-title {
  margin: 0;
  font-size: 17px;
  font-weight: 800;
  color: var(--color-heading);
}

.modal-subtitle {
  margin: 2px 0 0;
  font-size: 12px;
  color: var(--color-text-meta);
}

.btn-close-modal {
  border: none;
  background: transparent;
  font-size: 16px;
  color: var(--color-text-subtle);
  cursor: pointer;
  padding: 4px;
}

/* 选项卡 */
.backup-tabs {
  display: flex;
  gap: 6px;
  padding: 10px 20px;
  background: var(--color-background-soft);
  border-bottom: 1px solid var(--color-border);
}

.backup-tab-btn {
  padding: 6px 14px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--color-text-meta);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.backup-tab-btn:hover {
  color: var(--color-heading);
}

.backup-tab-btn.is-active {
  background: var(--color-background);
  color: #1e66d1;
  border-color: var(--color-border);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.modal-body {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tab-panel {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.info-banner {
  display: flex;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(30, 102, 209, 0.08);
  border: 1px solid rgba(30, 102, 209, 0.2);
}

.info-icon {
  font-size: 18px;
  flex-shrink: 0;
}

.info-main {
  margin: 0;
  font-size: 13px;
  color: var(--color-heading);
}

.info-sub {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--color-text-meta);
  line-height: 1.4;
}

.action-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 18px;
  border-radius: 12px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
}

.action-card-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.card-icon-main {
  font-size: 26px;
}

.card-title-main {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: var(--color-heading);
}

.card-desc-main {
  margin: 3px 0 0;
  font-size: 12px;
  color: var(--color-text-meta);
}

.btn-primary-action {
  background: #1e66d1;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease;
  white-space: nowrap;
}

.btn-primary-action:hover {
  opacity: 0.9;
}

/* 拖拽上传 */
.drop-zone {
  border: 2px dashed var(--color-border);
  border-radius: 14px;
  padding: 30px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: var(--color-background-soft);
  cursor: pointer;
}

.drop-icon {
  font-size: 32px;
}

.drop-title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--color-heading);
}

.drop-sub {
  margin: 0;
  font-size: 12px;
  color: var(--color-text-subtle);
}

.hidden-file-input {
  display: none;
}

.btn-browse-file {
  margin-top: 6px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  color: var(--color-heading);
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.import-status-box {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 12.5px;
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
  border: 1px solid rgba(16, 185, 129, 0.2);
}

.import-status-box.is-error {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  border-color: rgba(239, 68, 68, 0.2);
}

/* 底部 */
.modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 22px;
  border-top: 1px solid var(--color-border);
  background: var(--color-background-soft);
}

.footer-hint {
  font-size: 11.5px;
  color: var(--color-text-subtle);
}

.btn-dismiss {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  color: var(--color-heading);
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.backup-fade-enter-active,
.backup-fade-leave-active {
  transition: opacity 0.18s ease;
}

.backup-fade-enter-from,
.backup-fade-leave-to {
  opacity: 0;
}
</style>
