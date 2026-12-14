<template>
  <aside
    class="shadcn-sidebar"
    :class="{ 'is-collapsed': isCollapsed }"
  >
    <!-- Brand Header -->
    <div class="sidebar-header">
      <router-link to="/" class="sidebar-brand" :title="isCollapsed ? 'Agent-Nav 控制台' : ''" aria-label="返回 Agent-Nav 首页">
        <div class="brand-logo">🤖</div>
        <div v-if="!isCollapsed" class="brand-text">
          <span class="brand-name">Agent-Nav</span>
          <span class="brand-badge">v2.0</span>
        </div>
      </router-link>

      <!-- Collapse Toggle Button -->
      <button
        type="button"
        class="collapse-btn"
        :aria-label="isCollapsed ? '展开侧边栏' : '收起侧边栏'"
        :title="isCollapsed ? '展开侧边栏' : '收起侧边栏'"
        @click="toggleCollapse"
      >
        <svg
          class="collapse-icon"
          :class="{ 'rotate-180': isCollapsed }"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>
    </div>

    <!-- Navigation List -->
    <div class="sidebar-nav">
      <!-- Group 1: 概览 -->
      <div class="nav-group">
        <div v-if="!isCollapsed" class="nav-group-title">概览与分析</div>
        <div class="nav-items">
          <button
            type="button"
            class="nav-item"
            :class="{ active: currentTab === 'dashboard' }"
            @click="selectTab('dashboard')"
            aria-label="控制台看板"
            :title="isCollapsed ? '控制台看板' : ''"
          >
            <span class="nav-icon">📊</span>
            <span v-if="!isCollapsed" class="nav-label">控制台看板</span>
          </button>
        </div>
      </div>

      <!-- Group 2: 内容管理 -->
      <div class="nav-group">
        <div v-if="!isCollapsed" class="nav-group-title">内容目录</div>
        <div class="nav-items">
          <button
            type="button"
            class="nav-item"
            :class="{ active: currentTab === 'sites' }"
            @click="selectTab('sites')"
            aria-label="Agent 智能体"
            :title="isCollapsed ? 'Agent 智能体' : ''"
          >
            <span class="nav-icon">🤖</span>
            <span v-if="!isCollapsed" class="nav-label">Agent 智能体</span>
            <span v-if="!isCollapsed && totalSites" class="nav-count-badge">{{ totalSites }}</span>
          </button>

          <button
            type="button"
            class="nav-item"
            :class="{ active: currentTab === 'categories' }"
            @click="selectTab('categories')"
            aria-label="分类矩阵"
            :title="isCollapsed ? '分类矩阵' : ''"
          >
            <span class="nav-icon">📁</span>
            <span v-if="!isCollapsed" class="nav-label">分类矩阵</span>
            <span v-if="!isCollapsed && totalCategories" class="nav-count-badge">{{ totalCategories }}</span>
          </button>
        </div>
      </div>

      <!-- Group 3: 数据流水线 -->
      <div class="nav-group">
        <div v-if="!isCollapsed" class="nav-group-title">自动化流水线</div>
        <div class="nav-items">
          <button
            type="button"
            class="nav-item"
            :class="{ active: currentTab === 'sync' }"
            @click="selectTab('sync')"
            aria-label="GitHub 同步中枢"
            :title="isCollapsed ? 'GitHub 同步中枢' : ''"
          >
            <span class="nav-icon">🔄</span>
            <span v-if="!isCollapsed" class="nav-label">GitHub 同步中枢</span>
          </button>
        </div>
      </div>

      <!-- Group 4: 系统设置 -->
      <div class="nav-group">
        <div v-if="!isCollapsed" class="nav-group-title">系统与偏好</div>
        <div class="nav-items">
          <button
            type="button"
            class="nav-item"
            :class="{ active: currentTab === 'settings' }"
            @click="selectTab('settings')"
            aria-label="系统设置"
            :title="isCollapsed ? '系统设置' : ''"
          >
            <span class="nav-icon">⚙️</span>
            <span v-if="!isCollapsed" class="nav-label">系统设置</span>
          </button>

          <router-link
            to="/"
            target="_blank"
            class="nav-item external"
            aria-label="访问前台首页"
            :title="isCollapsed ? '访问前台首页' : ''"
          >
            <span class="nav-icon">🌐</span>
            <span v-if="!isCollapsed" class="nav-label">访问前台首页</span>
            <svg v-if="!isCollapsed" class="nav-ext-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </router-link>
        </div>
      </div>
    </div>

    <!-- User Profile & Logout Footer -->
    <div class="sidebar-footer">
      <div class="user-card" :title="isCollapsed ? '管理员 (在线)' : ''">
        <div class="user-avatar">🛡️</div>
        <div v-if="!isCollapsed" class="user-info">
          <span class="user-name">超级管理员</span>
          <span class="user-role">Cloudflare Edge</span>
        </div>
      </div>

      <button
        type="button"
        class="logout-icon-btn"
        aria-label="安全退出"
        title="安全退出"
        @click="$emit('logout')"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
          <polyline points="16 17 21 12 16 7"></polyline>
          <line x1="21" y1="12" x2="9" y2="12"></line>
        </svg>
      </button>
    </div>
  </aside>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  currentTab: { type: String, default: 'dashboard' },
  totalSites: { type: Number, default: 0 },
  totalCategories: { type: Number, default: 0 }
})

const emit = defineEmits(['update:tab', 'logout'])

const isCollapsed = ref(false)

const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}

const selectTab = (tab) => {
  emit('update:tab', tab)
}
</script>

<style scoped>
.shadcn-sidebar {
  width: 250px;
  background: var(--surface, var(--text-muted));
  border-right: 1px solid var(--surface-border, var(--color-border));
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: sticky;
  top: 0;
  z-index: 40;
  transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  user-select: none;
}

.shadcn-sidebar.is-collapsed {
  width: 72px;
}

/* Header */
.sidebar-header {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  border-bottom: 1px solid var(--surface-border, var(--color-border));
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  overflow: hidden;
}

.brand-logo {
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: var(--color-info-bg);
  border: 1px solid var(--color-info-border);
  border-radius: 10px;
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.brand-name {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.3px;
  color: var(--text-main, var(--bg));
}

.brand-badge {
  font-size: 10px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--text-muted), var(--color-tag-indigo));
  color: var(--color-on-primary);
  padding: 1px 6px;
  border-radius: 999px;
}

.collapse-btn {
  background: transparent;
  border: 1px solid var(--surface-border, var(--color-border));
  color: var(--text-muted, var(--color-text-meta));
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s;
}

.collapse-btn:hover {
  background: var(--surface-hover, rgba(255, 255, 255, 0.06));
  color: var(--text-main, var(--bg));
  border-color: var(--primary, var(--color-accent));
}

.collapse-icon {
  transition: transform 0.25s;
}

.collapse-icon.rotate-180 {
  transform: rotate(180deg);
}

/* Nav Body */
.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.nav-group-title {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: var(--text-muted, var(--color-text-meta));
  padding: 4px 10px 8px;
}

.nav-items {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 12px;
  border-radius: 8px;
  background: transparent;
  border: none;
  color: var(--text-muted, var(--color-text-meta));
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  width: 100%;
  text-align: left;
  transition: all 0.15s ease;
  position: relative;
  text-decoration: none;
}

.nav-item:hover {
  background: var(--surface-hover, rgba(255, 255, 255, 0.05));
  color: var(--text-main, var(--bg));
}

.nav-item.active {
  background: var(--tag-bg, color-mix(in srgb, var(--color-accent) 15%, transparent));
  color: var(--tag-text, var(--primary));
  font-weight: 600;
}

.nav-item.active::before {
  content: "";
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 3px;
  background: var(--primary, var(--color-accent));
  border-radius: 0 4px 4px 0;
}

.nav-icon {
  font-size: 17px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  flex-shrink: 0;
}

.nav-label {
  white-space: nowrap;
  flex: 1;
}

.nav-count-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--surface-subtle, rgba(255, 255, 255, 0.08));
  color: var(--text-muted, var(--color-text-meta));
}

.nav-item.active .nav-count-badge {
  background: var(--tag-bg, color-mix(in srgb, var(--color-accent) 25%, transparent));
  color: var(--tag-text, var(--primary));
}

.nav-ext-icon {
  color: var(--text-muted, var(--color-text-meta));
  margin-left: auto;
}

/* Footer */
.sidebar-footer {
  height: 64px;
  padding: 0 12px;
  border-top: 1px solid var(--surface-border, var(--color-border));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.user-card {
  display: flex;
  align-items: center;
  gap: 10px;
  overflow: hidden;
  flex: 1;
}

.user-avatar {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: var(--color-success-bg);
  border: 1px solid var(--color-success-border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.user-info {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  white-space: nowrap;
}

.user-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-main, var(--bg));
}

.user-role {
  font-size: 11px;
  color: var(--text-muted, var(--color-text-meta));
}

.logout-icon-btn {
  background: transparent;
  border: none;
  color: var(--text-muted, var(--color-text-meta));
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s;
  flex-shrink: 0;
}

.logout-icon-btn:hover {
  background: color-mix(in srgb, var(--color-danger) 15%, transparent);
  color: var(--color-danger);
}

.nav-count-badge {
  font-variant-numeric: tabular-nums;
}
</style>
