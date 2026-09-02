<template>
  <header class="standalone-nav-header">
    <div class="nav-container">
      <!-- 左侧：品牌 Logo 与标题 -->
      <router-link to="/" class="brand-link">
        <img src="/logo.png" alt="logo" class="brand-logo" @error="handleLogoError" />
        <div class="brand-text">
          <span class="brand-title">AI Agent 导航</span>
          <span class="brand-subtitle">{{ subtitle || '精选专区' }}</span>
        </div>
      </router-link>

      <!-- 中间：核心三大板块切换分段器 -->
      <div class="nav-segmented-tabs" role="tablist" aria-label="板块导航">
        <router-link
          to="/"
          class="tab-link"
          :class="{ 'is-active': activeSection === 'agent' }"
        >
          <span class="tab-icon">🤖</span>
          <span>AI Agents</span>
        </router-link>

        <router-link
          to="/skills"
          class="tab-link"
          :class="{ 'is-active': activeSection === 'skill' }"
        >
          <span class="tab-icon">⚡</span>
          <span>Agent Skills</span>
          <span class="tab-badge skill-badge">{{ totalSkillsCount }}款</span>
        </router-link>

        <router-link
          to="/mcp"
          class="tab-link"
          :class="{ 'is-active': activeSection === 'mcp' }"
        >
          <span class="tab-icon">🔌</span>
          <span>MCP Servers</span>
          <span class="tab-badge mcp-badge">{{ totalMcpCount }}款</span>
        </router-link>
      </div>

      <!-- 右侧：快捷操作 (Cmd+K 搜索 + 数据备份 + 返回首页 + 主题切换 + GitHub) -->
      <div class="nav-right-actions">
        <!-- Cmd + K 快捷搜索按钮 -->
        <button
          type="button"
          class="search-trigger-btn"
          title="打开全局指令搜索 (Cmd+K / Ctrl+K)"
          @click="openCommandPalette"
        >
          <span class="search-btn-icon">🔍</span>
          <span class="search-btn-text">全局搜索</span>
          <kbd class="kbd-badge">⌘K</kbd>
        </button>

        <!-- 本地数据备份恢复入口 -->
        <button
          type="button"
          class="backup-trigger-btn"
          title="打开本地数据备份与恢复"
          @click="isBackupModalOpen = true"
        >
          <span>📦 备份</span>
        </button>

        <!-- 返回首页按钮 -->
        <router-link to="/" class="back-home-btn" title="返回首页 Agent 大厅">
          <span>← Agents 大厅</span>
        </router-link>

        <!-- 主题切换 -->
        <button
          type="button"
          class="action-icon-btn"
          :title="themeStore.isDarkMode ? '切换为亮色模式' : '切换为暗色模式'"
          @click="themeStore.toggleTheme"
        >
          <span v-if="themeStore.isDarkMode">☀️</span>
          <span v-else>🌙</span>
        </button>

        <!-- GitHub 外链 -->
        <a
          href="https://github.com/maodeyu180/mao_nav"
          target="_blank"
          rel="noopener noreferrer"
          class="action-icon-btn"
          title="GitHub 源码"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>
      </div>
    </div>

    <!-- 数据备份弹窗 -->
    <DataBackupModal :visible="isBackupModalOpen" @close="isBackupModalOpen = false" />
  </header>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useThemeStore } from '@/stores/theme.js'
import DataBackupModal from '@/components/common/DataBackupModal.vue'
import { skillCategories, mcpCategories } from '@/mock/skills_and_mcp_seeds.js'

defineProps({
  subtitle: {
    type: String,
    default: '',
  },
  activeSection: {
    type: String,
    default: 'skill', // 'agent' | 'skill' | 'mcp'
  },
})

const themeStore = useThemeStore()
const isBackupModalOpen = ref(false)

const totalSkillsCount = computed(() => {
  return skillCategories.reduce((total, cat) => total + (cat.sites?.length || 0), 0)
})

const totalMcpCount = computed(() => {
  return mcpCategories.reduce((total, cat) => total + (cat.sites?.length || 0), 0)
})

const openCommandPalette = () => {
  window.dispatchEvent(new CustomEvent('open-command-palette'))
}

const handleLogoError = (e) => {
  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%231e66d1'%3E%3Cpath d='M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'/%3E%3C/svg%3E"
}
</script>

<style scoped>
.standalone-nav-header {
  height: 60px;
  background: var(--color-background);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
  user-select: none;
  backdrop-filter: blur(12px);
}

.nav-container {
  width: 100%;
  max-width: 1600px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

/* 品牌区 */
.brand-link {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
}

.brand-logo {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  object-fit: cover;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-title {
  font-size: 15px;
  font-weight: 800;
  color: var(--color-heading);
  line-height: 1.2;
}

.brand-subtitle {
  font-size: 11px;
  color: var(--color-text-subtle);
  font-weight: 600;
}

/* 核心板块分段器 */
.nav-segmented-tabs {
  display: flex;
  background: var(--color-background-soft);
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  gap: 3px;
}

.tab-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 14px;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-meta);
  text-decoration: none;
  transition: all 0.15s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
}

.tab-link:hover {
  color: var(--color-heading);
}

.tab-link:active {
  transform: scale(0.96);
}

.tab-link.is-active {
  background: var(--color-background);
  color: #1e66d1;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.tab-icon {
  font-size: 14px;
}

.tab-badge {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 10px;
  font-weight: 700;
}

.skill-badge {
  background: rgba(139, 92, 246, 0.15);
  color: #8b5cf6;
}

.mcp-badge {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

/* 右侧操作区 */
.nav-right-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

/* Cmd+K 按钮 */
.search-trigger-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.search-trigger-btn:hover {
  border-color: #1e66d1;
  color: #1e66d1;
}

.search-trigger-btn:active {
  transform: scale(0.96);
}

.search-btn-icon {
  font-size: 12px;
}

.kbd-badge {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  color: var(--color-text-subtle);
  font-family: monospace;
}

/* 备份按钮 */
.backup-trigger-btn {
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.backup-trigger-btn:hover {
  color: var(--color-heading);
  border-color: var(--color-heading);
}

.backup-trigger-btn:active {
  transform: scale(0.96);
}

.back-home-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 12px;
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  color: var(--color-text-meta);
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  transition: all 0.15s ease;
}

.back-home-btn:hover {
  color: #1e66d1;
  border-color: #1e66d1;
}

.back-home-btn:active {
  transform: scale(0.96);
}

.action-icon-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
  text-decoration: none;
  font-size: 14px;
}

.action-icon-btn:hover {
  color: var(--color-heading);
  border-color: var(--color-heading);
}

.action-icon-btn:active {
  transform: scale(0.96);
}

@media (max-width: 900px) {
  .search-btn-text,
  .brand-subtitle {
    display: none;
  }
}

@media (max-width: 680px) {
  .nav-segmented-tabs {
    display: none;
  }
}
</style>
