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
    <button
      type="button"
      class="sidebar-search-trigger"
      aria-label="打开全站指令搜索面板"
      @click="openCommandPalette"
    >
      <svg class="search-trigger-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <span class="search-trigger-text">全站指令搜索</span>
      <kbd class="sidebar-kbd">⌘K</kbd>
    </button>

    <!-- 分类导航滚动区 -->
    <nav class="category-nav" aria-label="分类导航">
      <!-- 全部 All -->
      <button
        type="button"
        class="category-item all-item"
        :class="{ 'is-active': highlightId === 'all' }"
        :aria-pressed="highlightId === 'all'"
        @click="$emit('select-category', 'all')"
      >
        <span class="category-icon" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
            <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
          </svg>
        </span>
        <span class="category-name">全站 Agents 总览</span>
        <span class="category-count">{{ totalSitesCount }}</span>
      </button>

      <!-- AI Agents 分类列表 -->
      <ul class="category-list">
        <li
          v-for="category in categories"
          :key="category.id"
          class="category-list-entry"
        >
          <button
            type="button"
            class="category-item"
            :class="{ 'is-active': highlightId === String(category.id) }"
            :aria-pressed="highlightId === String(category.id)"
            @click="$emit('select-category', category.id)"
          >
            <span class="category-icon" aria-hidden="true">{{ category.icon }}</span>
            <span class="category-name">{{ category.name }}</span>
            <span class="category-count">{{ category.sites?.length || 0 }}</span>
          </button>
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
          <div class="entry-icon-wrap skill-icon-wrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <div class="entry-text">
            <div class="entry-title-row">
              <span class="entry-title">精选 Skills 专区</span>
              <span class="entry-count-pill skill-pill">{{ totalSkillsCount }}款</span>
            </div>
            <span class="entry-desc">Prompt SOP 与行动规范</span>
          </div>
          <svg class="entry-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </router-link>

        <!-- 🔌 MCP 独立页面入口 -->
        <router-link
          to="/mcp"
          class="showcase-entry-card mcp-entry"
        >
          <div class="entry-icon-wrap mcp-icon-wrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2v6m0 8v6M2 12h6m8 0h6"/>
              <circle cx="12" cy="12" r="3" fill="currentColor"/>
            </svg>
          </div>
          <div class="entry-text">
            <div class="entry-title-row">
              <span class="entry-title">精选 MCP 协议中心</span>
              <span class="entry-count-pill mcp-pill">{{ totalMcpCount }}款</span>
            </div>
            <span class="entry-desc">多客户端 JSON 配置生成</span>
          </div>
          <svg class="entry-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </router-link>
      </div>
    </nav>

    <!-- 底部信息与后台入口 -->
    <div class="sidebar-footer">
      <!-- 紧凑主题切换按钮 -->
      <button
        type="button"
        class="footer-link theme-toggle-link"
        :aria-label="themeStore.isDarkMode ? '切换为亮色模式' : '切换为暗色模式'"
        :title="themeStore.isDarkMode ? '切换为亮色模式' : '切换为暗色模式'"
        @click="themeStore.toggleTheme"
      >
        <svg v-if="!themeStore.isDarkMode" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6C15.3137 6 18 8.68629 18 12C18 15.3137 15.3137 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16ZM11 1H13V4H11V1ZM11 20H13V23H11V20ZM3.51472 4.92893L4.92893 3.51472L7.05025 5.63604L5.63604 7.05025L3.51472 4.92893ZM16.9497 18.364L18.364 16.9497L20.4853 19.0711L19.0711 20.4853L16.9497 18.364ZM19.0711 3.51472L20.4853 4.92893L18.364 7.05025L16.9497 5.63604L19.0711 3.51472ZM5.63604 16.9497L7.05025 18.364L4.92893 20.4853L3.51472 19.0711L5.63604 16.9497ZM23 11V13H20V11H23ZM4 11V13H1V11H4Z"/>
        </svg>
        <svg v-else width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M10 7C10 10.866 13.134 14 17 14C18.9584 14 20.729 13.1957 21.9995 11.8995C22 11.933 22 11.9665 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C12.0335 2 12.067 2 12.1005 2.00049C10.8043 3.27098 10 5.04157 10 7ZM4 12C4 16.4183 7.58172 20 12 20C15.0583 20 17.7158 18.2839 19.062 15.7621C18.3945 15.9187 17.7035 16 17 16C12.0294 16 8 11.9706 8 7C8 6.29648 8.08133 5.60547 8.2379 4.938C5.71611 6.28423 4 8.9417 4 12Z"/>
        </svg>
      </button>

      <!-- 关于与收录标准入口 -->
      <router-link to="/about" class="footer-link info-link" aria-label="关于本站与收录标准" title="关于本站与收录标准">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="16" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12.01" y2="8"></line>
        </svg>
      </router-link>

      <!-- GitHub 源码与建议入口 -->
      <a href="https://github.com/pyiy/Agent-Nav" target="_blank" rel="noopener noreferrer" class="footer-link github-link" aria-label="GitHub 源码仓库与反馈" title="GitHub 源码仓库与反馈">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
        </svg>
      </a>

      <!-- 管理后台入口 -->
      <router-link to="/admin" class="footer-link admin-link" aria-label="管理后台" title="管理后台">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
      </router-link>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useThemeStore } from '@/stores/theme.js'
import { skillCategories, mcpCategories } from '@/mock/skills_and_mcp_seeds.js'

const themeStore = useThemeStore()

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
  // 目录跟随（Scroll-spy）提供的"当前章节"，优先于点击态用于高亮；
  // 不传入时退化为点击态，行为与之前一致
  highlightCategoryId: {
    type: String,
    default: null,
  },
})

defineEmits(['select-category'])

const highlightId = computed(() => props.highlightCategoryId ?? props.activeCategoryId)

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
  border-radius: var(--radius-md);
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
  font-size: var(--text-body-lg);
  font-weight: 600;
  color: var(--color-heading);
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.site-tag {
  font-size: var(--text-label-sm);
  color: var(--color-text-subtle);
  font-weight: 500;
}

/* 快捷搜索入口 */
.sidebar-search-trigger {
  width: calc(100% - 28px);
  margin: 10px 14px 4px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: var(--radius-md);
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  cursor: pointer;
  font: inherit;
  text-align: left;
  transition: all var(--duration-feedback) ease-out;
}

.sidebar-search-trigger:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.sidebar-search-trigger:active {
  transform: scale(0.96);
}

.search-trigger-icon {
  font-size: var(--text-label-sm);
  color: var(--color-text-subtle);
}

.search-trigger-text {
  flex: 1;
  font-size: var(--text-label-sm);
  color: var(--color-text-meta);
  font-weight: 600;
}

.sidebar-kbd {
  font-size: var(--text-label-xs);
  padding: 1px 4px;
  border-radius: var(--radius-sm);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  color: var(--color-text-subtle);
  font-family: var(--font-mono);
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

.category-list-entry {
  display: flex;
}

.category-item {
  width: 100%;
  border: none;
  background: transparent;
  font: inherit;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--duration-feedback) ease-out;
  color: var(--color-text-meta);
  font-size: var(--text-caption);
  font-weight: 500;
}

.category-item:hover {
  background: var(--color-background-soft);
  color: var(--color-heading);
}

.category-item:active {
  transform: scale(0.97);
}

/* 选中分类做成实心墨块：全站唯一的"黑"，作为年鉴版的视觉锚点 */
.category-item.is-active {
  background: var(--color-heading);
  color: var(--color-background);
  font-weight: 500;
}

.category-item.is-active:hover {
  background: var(--color-heading);
  color: var(--color-background);
}

.category-icon {
  width: 24px;
  height: 24px;
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-caption);
  flex-shrink: 0;
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  transition: all var(--duration-feedback) ease-out;
}

.category-item:hover .category-icon {
  background: var(--color-background-mute);
  color: var(--color-heading);
}

.category-item.is-active .category-icon {
  background: transparent;
  color: var(--color-background);
}

.category-name {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.category-count {
  font-size: var(--text-label-xs);
  padding: 1px 6px;
  border-radius: var(--radius-pill);
  background: var(--color-background-soft);
  color: var(--color-text-subtle);
  font-weight: 600;
}

.category-item.is-active .category-count {
  background: color-mix(in srgb, var(--color-background) 20%, transparent);
  color: var(--color-background);
  font-weight: 500;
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
  font-size: var(--text-label-sm);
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
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  cursor: pointer;
  transition: all var(--duration-feedback) ease-out;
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
  border-color: var(--color-domain-ui);
  background: var(--color-domain-ui-bg);
}

.mcp-entry:hover {
  border-color: var(--color-domain-dev);
  background: var(--color-domain-dev-bg);
}

.entry-icon-wrap {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.skill-icon-wrap {
  background: var(--color-domain-ui-bg);
  color: var(--color-domain-ui);
}

.mcp-icon-wrap {
  background: var(--color-domain-dev-bg);
  color: var(--color-domain-dev);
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
  font-size: var(--text-label-sm);
  font-weight: 700;
  color: var(--color-heading);
}

.entry-count-pill {
  font-size: var(--text-label-xs);
  padding: 1px 5px;
  border-radius: var(--radius-pill);
  font-weight: 700;
}

.skill-pill {
  background: var(--color-domain-ui-bg);
  color: var(--color-domain-ui);
}

.mcp-pill {
  background: var(--color-domain-dev-bg);
  color: var(--color-domain-dev);
}

.entry-desc {
  font-size: var(--text-label-sm);
  color: var(--color-text-subtle);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.entry-arrow {
  font-size: var(--text-label-sm);
  color: var(--color-text-subtle);
  transition: transform var(--duration-feedback) ease-out;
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
  border-radius: var(--radius-md);
  color: var(--color-text-meta);
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  text-decoration: none;
  cursor: pointer;
  transition: all var(--duration-feedback) ease-out;
}

.footer-link:hover {
  color: var(--color-heading);
  border-color: var(--color-heading);
}

.footer-link:active {
  transform: scale(0.96);
}

/* 移动端与平板隐藏侧边栏，由顶部 Omnibox 抽屉接管 */
@media (max-width: 1024px) {
  .sidebar {
    display: none !important;
  }
}
</style>
