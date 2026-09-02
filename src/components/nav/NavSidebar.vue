<template>
  <aside class="sidebar">
    <!-- Logo区域 -->
    <div class="logo-section">
      <img src="/logo.png" alt="logo" class="logo" @error="handleLogoError" />
      <div class="site-branding">
        <h1 class="site-title">{{ title || 'AI Agent 导航' }}</h1>
        <span class="site-tag">开源智能体精选</span>
      </div>
    </div>

    <!-- 快捷全局搜索入口 (Cmd+K) -->
    <div class="sidebar-search-trigger" @click="openCommandPalette">
      <span class="search-trigger-icon">🔍</span>
      <span class="search-trigger-text">全站指令搜索</span>
      <kbd class="sidebar-kbd">⌘K</kbd>
    </div>

    <!-- 分类导航滚动区 -->
    <nav class="category-nav" aria-label="分类导航">
      <!-- 全部 All -->
      <div
        class="category-item all-item"
        :class="{ 'is-active': activeCategoryId === 'all' }"
        @click="$emit('select-category', 'all')"
      >
        <span class="category-icon">🌐</span>
        <span class="category-name">全站 Agents 总览</span>
        <span class="category-count">{{ totalSitesCount }}</span>
      </div>

      <!-- AI Agents 分类列表 -->
      <ul class="category-list">
        <li
          v-for="category in categories"
          :key="category.id"
          class="category-item"
          :class="{ 'is-active': activeCategoryId === String(category.id) }"
          @click="$emit('select-category', category.id)"
        >
          <span class="category-icon">{{ category.icon }}</span>
          <span class="category-name">{{ category.name }}</span>
          <span class="category-count">{{ category.sites?.length || 0 }}</span>
        </li>
      </ul>

      <!-- 🌟 精选专区入口 (Boutique Showcase Badges) -->
      <div class="showcase-section">
        <div class="showcase-divider">
          <span class="divider-label">精选特色专区</span>
        </div>

        <!-- ⚡ Skills 独立页面入口 -->
        <router-link
          to="/skills"
          class="showcase-entry-card skill-entry"
        >
          <div class="entry-icon-wrap skill-icon-wrap">⚡</div>
          <div class="entry-text">
            <div class="entry-title-row">
              <span class="entry-title">精选 Skills 专区</span>
              <span class="entry-count-pill skill-pill">{{ totalSkillsCount }}款</span>
            </div>
            <span class="entry-desc">Prompt SOP 与行动规范</span>
          </div>
          <span class="entry-arrow">→</span>
        </router-link>

        <!-- 🔌 MCP 独立页面入口 -->
        <router-link
          to="/mcp"
          class="showcase-entry-card mcp-entry"
        >
          <div class="entry-icon-wrap mcp-icon-wrap">🔌</div>
          <div class="entry-text">
            <div class="entry-title-row">
              <span class="entry-title">精选 MCP 协议中心</span>
              <span class="entry-count-pill mcp-pill">{{ totalMcpCount }}款</span>
            </div>
            <span class="entry-desc">多客户端 JSON 配置生成</span>
          </div>
          <span class="entry-arrow">→</span>
        </router-link>
      </div>
    </nav>

    <!-- 底部信息与后台入口 -->
    <div class="sidebar-footer">
      <a
        href="https://github.com/maodeyu180/mao_nav"
        target="_blank"
        rel="noopener noreferrer"
        class="footer-link github-link"
        title="查看 GitHub 源代码"
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      </a>

      <!-- 紧凑主题切换按钮 -->
      <button
        type="button"
        class="footer-link theme-toggle-link"
        :title="themeStore.isDarkMode ? '切换为亮色模式' : '切换为暗色模式'"
        @click="themeStore.toggleTheme"
      >
        <span v-if="themeStore.isDarkMode">☀️</span>
        <span v-else>🌙</span>
      </button>

      <!-- 本地数据备份恢复入口 -->
      <button
        type="button"
        class="footer-link backup-link"
        title="数据备份与恢复"
        @click="isBackupModalOpen = true"
      >
        <span>📦</span>
      </button>

      <!-- 管理后台入口 -->
      <router-link to="/admin" class="footer-link admin-link" title="管理后台">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
      </router-link>
    </div>

    <!-- 数据备份弹窗 -->
    <DataBackupModal :visible="isBackupModalOpen" @close="isBackupModalOpen = false" />
  </aside>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useThemeStore } from '@/stores/theme.js'
import DataBackupModal from '@/components/common/DataBackupModal.vue'
import { skillCategories, mcpCategories } from '@/mock/skills_and_mcp_seeds.js'

const themeStore = useThemeStore()
const isBackupModalOpen = ref(false)

const totalSkillsCount = computed(() => {
  return skillCategories.reduce((total, cat) => total + (cat.sites?.length || 0), 0)
})

const totalMcpCount = computed(() => {
  return mcpCategories.reduce((total, cat) => total + (cat.sites?.length || 0), 0)
})

const props = defineProps({
  title: {
    type: String,
    default: 'AI Agent 导航',
  },
  categories: {
    type: Array,
    default: () => [],
  },
  activeCategoryId: {
    type: String,
    default: 'all',
  },
})

defineEmits(['select-category'])

const totalSitesCount = computed(() => {
  return props.categories.reduce((total, cat) => total + (cat.sites?.length || 0), 0)
})

const openCommandPalette = () => {
  window.dispatchEvent(new CustomEvent('open-command-palette'))
}

const handleLogoError = (e) => {
  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%231e66d1'%3E%3Cpath d='M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'/%3E%3C/svg%3E"
}
</script>

<style scoped>
.sidebar {
  width: 250px;
  height: 100vh;
  background: var(--color-background);
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  user-select: none;
}

.logo-section {
  padding: 18px 16px 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid var(--color-border);
}

.logo {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}

.site-branding {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.site-title {
  margin: 0;
  font-size: 15px;
  font-weight: 800;
  color: var(--color-heading);
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.site-tag {
  font-size: 11px;
  color: var(--color-text-subtle);
  font-weight: 500;
}

/* 快捷搜索入口 */
.sidebar-search-trigger {
  margin: 10px 14px 4px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 8px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  cursor: pointer;
  transition: all 0.15s ease;
}

.sidebar-search-trigger:hover {
  border-color: #1e66d1;
  color: #1e66d1;
}

.sidebar-search-trigger:active {
  transform: scale(0.96);
}

.search-trigger-icon {
  font-size: 12px;
  color: var(--color-text-subtle);
}

.search-trigger-text {
  flex: 1;
  font-size: 12px;
  color: var(--color-text-meta);
  font-weight: 600;
}

.sidebar-kbd {
  font-size: 10px;
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  color: var(--color-text-subtle);
  font-family: monospace;
}

.category-nav {
  flex: 1;
  overflow-y: auto;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.category-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.category-item {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
  color: var(--color-text-meta);
  font-size: 13px;
  font-weight: 500;
}

.category-item:hover {
  background: var(--color-background-soft);
  color: var(--color-heading);
}

.category-item:active {
  transform: scale(0.97);
}

.category-item.is-active {
  background: rgba(30, 102, 209, 0.1);
  color: #1e66d1;
  font-weight: 700;
}

.category-icon {
  font-size: 15px;
  width: 20px;
  text-align: center;
  flex-shrink: 0;
}

.category-name {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.category-count {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 10px;
  background: var(--color-background-soft);
  color: var(--color-text-subtle);
  font-weight: 600;
}

.category-item.is-active .category-count {
  background: rgba(30, 102, 209, 0.18);
  color: #1e66d1;
}

/* 精选专区入口卡片 */
.showcase-section {
  margin-top: 14px;
  padding-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.showcase-divider {
  display: flex;
  align-items: center;
  padding: 0 4px 4px;
}

.divider-label {
  font-size: 11px;
  font-weight: 700;
  color: var(--color-text-subtle);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.showcase-entry-card {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  cursor: pointer;
  transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
  text-decoration: none;
  color: inherit;
}

.showcase-entry-card:hover {
  transform: translateY(-1px);
}

.showcase-entry-card:active {
  transform: scale(0.96);
}

.skill-entry:hover {
  border-color: #8b5cf6;
  background: rgba(139, 92, 246, 0.08);
}

.mcp-entry:hover {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.08);
}

.entry-icon-wrap {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  flex-shrink: 0;
}

.skill-icon-wrap {
  background: rgba(139, 92, 246, 0.15);
}

.mcp-icon-wrap {
  background: rgba(16, 185, 129, 0.15);
}

.entry-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.entry-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.entry-title {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--color-heading);
}

.entry-count-pill {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 8px;
  font-weight: 700;
}

.skill-pill {
  background: rgba(139, 92, 246, 0.2);
  color: #8b5cf6;
}

.mcp-pill {
  background: rgba(16, 185, 129, 0.2);
  color: #10b981;
}

.entry-desc {
  font-size: 10.5px;
  color: var(--color-text-subtle);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.entry-arrow {
  font-size: 12px;
  color: var(--color-text-subtle);
  transition: transform 0.15s ease;
}

.showcase-entry-card:hover .entry-arrow {
  transform: translateX(2px);
  color: var(--color-heading);
}

/* 底部区域 */
.sidebar-footer {
  padding: 12px 14px;
  border-top: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.footer-link {
  flex: 1;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  color: var(--color-text-meta);
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  text-decoration: none;
  cursor: pointer;
  transition: all 0.15s ease;
}

.footer-link:hover {
  color: var(--color-heading);
  border-color: var(--color-heading);
}

.footer-link:active {
  transform: scale(0.96);
}
</style>
