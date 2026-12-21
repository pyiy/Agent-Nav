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
      <MdiIcon class="search-trigger-icon" :path="mdiMagnify" :size="13" />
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
          <MdiIcon :path="mdiViewGrid" :size="14" />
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
            <span class="category-icon" aria-hidden="true">
              <MdiIcon :path="categoryIconPath(category.id)" :size="14" />
            </span>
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
            <MdiIcon :path="mdiLightningBolt" :size="14" />
          </div>
          <div class="entry-text">
            <div class="entry-title-row">
              <span class="entry-title">精选 Skills 专区</span>
              <span class="entry-count-pill skill-pill">{{ totalSkillsCount }}款</span>
            </div>
            <span class="entry-desc">Prompt SOP 与行动规范</span>
          </div>
          <MdiIcon class="entry-arrow" :path="mdiChevronRight" :size="12" />
        </router-link>

        <!-- 🔌 MCP 独立页面入口 -->
        <router-link
          to="/mcp"
          class="showcase-entry-card mcp-entry"
        >
          <div class="entry-icon-wrap mcp-icon-wrap">
            <MdiIcon :path="mdiPlus" :size="14" />
          </div>
          <div class="entry-text">
            <div class="entry-title-row">
              <span class="entry-title">精选 MCP 协议中心</span>
              <span class="entry-count-pill mcp-pill">{{ totalMcpCount }}款</span>
            </div>
            <span class="entry-desc">多客户端 JSON 配置生成</span>
          </div>
          <MdiIcon class="entry-arrow" :path="mdiChevronRight" :size="12" />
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
        <MdiIcon v-if="!themeStore.isDarkMode" :path="mdiWhiteBalanceSunny" :size="15" />
        <MdiIcon v-else :path="mdiWeatherNight" :size="15" />
      </button>

      <!-- 关于与收录标准入口 -->
      <router-link to="/about" class="footer-link info-link" aria-label="关于本站与收录标准" title="关于本站与收录标准">
        <MdiIcon :path="mdiInformationOutline" :size="17" />
      </router-link>

      <!-- GitHub 源码与建议入口 -->
      <a href="https://github.com/pyiy/Agent-Nav" target="_blank" rel="noopener noreferrer" class="footer-link github-link" aria-label="GitHub 源码仓库与反馈" title="GitHub 源码仓库与反馈">
        <MdiIcon :path="mdiGithub" :size="16" />
      </a>

      <!-- 管理后台入口 -->
      <router-link to="/admin" class="footer-link admin-link" aria-label="管理后台" title="管理后台">
        <MdiIcon :path="mdiCog" :size="17" />
      </router-link>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import {
  mdiMagnify,
  mdiViewGrid,
  mdiLightningBolt,
  mdiPlus,
  mdiChevronRight,
  mdiWhiteBalanceSunny,
  mdiWeatherNight,
  mdiInformationOutline,
  mdiGithub,
  mdiCog,
} from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import { useThemeStore } from '@/stores/theme.js'
import { skillCategories, mcpCategories } from '@/mock/skills_and_mcp_seeds.js'
import { categoryIconPath } from '@/utils/categoryIcons.js'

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
