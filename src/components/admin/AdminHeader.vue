<template>
  <header class="shadcn-header">
    <div class="header-left">
      <!-- Mobile sidebar toggle -->
      <button
        type="button"
        class="mobile-menu-btn"
        aria-label="展开侧边菜单"
        @click="$emit('toggle-mobile-sidebar')"
        title="展开菜单"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <!-- Breadcrumbs -->
      <nav class="breadcrumb-nav" aria-label="面包屑导航">
        <span class="bc-item bc-root">管理控制台</span>
        <span class="bc-sep">/</span>
        <span class="bc-item bc-current">{{ tabTitle }}</span>
      </nav>
    </div>

    <!-- Center/Right Search Bar (Command Palette Trigger) -->
    <div class="header-center">
      <button
        type="button"
        class="cmd-trigger-btn"
        @click="$emit('open-palette')"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <span class="cmd-text">搜索智能体、分类或命令...</span>
        <kbd class="cmd-shortcut">⌘K</kbd>
      </button>
    </div>

    <div class="header-right">
      <!-- Sync Status Indicator -->
      <div class="sync-indicator" title="GitHub 自动化同步工作流就绪">
        <span class="status-dot"></span>
        <span class="status-text">Cloudflare Pages</span>
      </div>

      <!-- Quick Save to GitHub button -->
      <button
        type="button"
        class="save-gh-btn"
        :disabled="isSaving"
        @click="$emit('save-github')"
        title="将当前全量修改直接提交至 GitHub 仓库"
      >
        <svg v-if="!isSaving" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
          <polyline points="17 21 17 13 7 13 7 21"></polyline>
          <polyline points="7 3 7 8 15 8"></polyline>
        </svg>
        <span v-else class="spin-loader"></span>
        <span>{{ isSaving ? '保存中...' : '提交 GitHub' }}</span>
      </button>

      <!-- Theme Switcher -->
      <button
        type="button"
        class="icon-action-btn"
        @click="themeStore.toggleTheme"
        :aria-label="themeStore.isDarkMode ? '切换到浅色模式' : '切换到深色模式'"
        :title="themeStore.isDarkMode ? '切换到浅色模式' : '切换到深色模式'"
      >
        <span v-if="themeStore.isDarkMode">☀️</span>
        <span v-else>🌙</span>
      </button>

      <!-- Return to Front Site -->
      <router-link
        to="/"
        class="icon-action-btn"
        aria-label="返回导航前台"
        title="返回导航前台"
      >
        <span>🏠</span>
      </router-link>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useThemeStore } from '@/stores/theme.js'

const props = defineProps({
  currentTab: { type: String, default: 'dashboard' },
  isSaving: { type: Boolean, default: false }
})

defineEmits(['toggle-mobile-sidebar', 'open-palette', 'save-github'])

const themeStore = useThemeStore()

const tabTitleMap = {
  dashboard: '数据总览与看板',
  sites: 'Agent 智能体管理',
  categories: '分类矩阵配置',
  sync: 'GitHub 自动化同步',
  settings: '系统与环境配置'
}

const tabTitle = computed(() => tabTitleMap[props.currentTab] || '控制台')
</script>

<style scoped>
.shadcn-header {
  height: 60px;
  background: var(--surface, var(--text-muted));
  border-bottom: 1px solid var(--surface-border, var(--color-border));
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  position: sticky;
  top: 0;
  z-index: 30;
  backdrop-filter: blur(8px);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.mobile-menu-btn {
  display: none;
  background: transparent;
  border: none;
  color: var(--text-main, var(--bg));
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
}

@media (max-width: 768px) {
  .mobile-menu-btn {
    display: flex;
  }
}

.breadcrumb-nav {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.bc-root {
  color: var(--text-muted, var(--color-text-meta));
  font-weight: 500;
}

.bc-sep {
  color: var(--surface-border, var(--color-border));
}

.bc-current {
  color: var(--text-main, var(--bg));
  font-weight: 600;
}

/* Center Search */
.header-center {
  flex: 1;
  max-width: 420px;
  margin: 0 20px;
}

@media (max-width: 640px) {
  .header-center {
    display: none;
  }
}

.cmd-trigger-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--surface-subtle, rgba(255, 255, 255, 0.04));
  border: 1px solid var(--surface-border, var(--color-border));
  border-radius: 8px;
  padding: 7px 12px;
  color: var(--text-muted, var(--color-text-meta));
  font-size: 12.5px;
  cursor: pointer;
  transition: all 0.15s;
}

.cmd-trigger-btn:hover {
  border-color: var(--primary, var(--color-accent));
  background: var(--surface-hover, rgba(255, 255, 255, 0.07));
  color: var(--text-main, var(--bg));
}

.cmd-text {
  flex: 1;
  text-align: left;
}

.cmd-shortcut {
  background: var(--surface-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: 4px;
  padding: 1px 6px;
  font-size: 10px;
  font-family: inherit;
  color: var(--text-muted, var(--color-text-meta));
}

/* Header Right Actions */
.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sync-indicator {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-muted, var(--color-text-meta));
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--surface-subtle, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--surface-border, var(--color-border));
}

@media (max-width: 900px) {
  .sync-indicator {
    display: none;
  }
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-success);
  box-shadow: 0 0 8px var(--color-success);
}

.save-gh-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--primary, var(--color-accent));
  color: var(--color-on-primary);
  border: none;
  border-radius: 7px;
  padding: 6px 14px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
}

.save-gh-btn:hover:not(:disabled) {
  background: var(--primary-hover, var(--text-muted));
  box-shadow: 0 0 12px color-mix(in srgb, var(--color-accent) 40%, transparent);
}

.save-gh-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.icon-action-btn {
  width: 32px;
  height: 32px;
  border-radius: 7px;
  background: transparent;
  border: 1px solid var(--surface-border, var(--color-border));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  cursor: pointer;
  color: var(--text-main, var(--bg));
  text-decoration: none;
  transition: all 0.15s;
}

.icon-action-btn:hover {
  background: var(--surface-hover, rgba(255, 255, 255, 0.08));
  border-color: var(--primary, var(--color-accent));
}

.spin-loader {
  width: 12px;
  height: 12px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: var(--surface-border);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
