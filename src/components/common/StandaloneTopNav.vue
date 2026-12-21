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
      <nav class="nav-segmented-tabs" aria-label="板块导航">
        <router-link
          to="/"
          class="tab-link"
          :class="{ 'is-active': activeSection === 'agent' }"
        >
          <MdiIcon :path="mdiRobotOutline" :size="15" class="tab-icon" />
          <span>AI Agents</span>
        </router-link>

        <router-link
          to="/skills"
          class="tab-link"
          :class="{ 'is-active': activeSection === 'skill' }"
        >
          <MdiIcon :path="mdiLightningBolt" :size="15" class="tab-icon" />
          <span>Agent Skills</span>
          <span class="tab-badge skill-badge">{{ totalSkillsCount }}款</span>
        </router-link>

        <router-link
          to="/mcp"
          class="tab-link"
          :class="{ 'is-active': activeSection === 'mcp' }"
        >
          <MdiIcon :path="mdiPowerPlug" :size="15" class="tab-icon" />
          <span>MCP Servers</span>
          <span class="tab-badge mcp-badge">{{ totalMcpCount }}款</span>
        </router-link>

        <router-link
          to="/updates"
          class="tab-link"
          :class="{ 'is-active': activeSection === 'updates' }"
        >
          <MdiIcon :path="mdiClockOutline" :size="15" class="tab-icon" />
          <span>更新记录</span>
        </router-link>
      </nav>

      <!-- 右侧：快捷操作 (Cmd+K 搜索 + 返回首页 + 主题切换) -->
      <div class="nav-right-actions">
        <!-- Cmd + K 快捷搜索按钮 -->
        <button
          type="button"
          class="search-trigger-btn"
          title="打开全局指令搜索 (Cmd+K / Ctrl+K)"
          @click="openCommandPalette"
        >
          <MdiIcon :path="mdiMagnify" :size="13" class="search-btn-icon" />
          <span class="search-btn-text">全局搜索</span>
          <kbd class="kbd-badge">⌘K</kbd>
        </button>

        <!-- 返回首页按钮 -->
        <router-link to="/" class="back-home-btn" title="返回首页 Agent 大厅">
          <MdiIcon :path="mdiArrowLeft" :size="13" />
          <span>Agents 大厅</span>
        </router-link>

        <!-- 主题切换 -->
        <button
          type="button"
          class="action-icon-btn"
          :aria-label="themeStore.isDarkMode ? '切换为亮色模式' : '切换为暗色模式'"
          :title="themeStore.isDarkMode ? '切换为亮色模式' : '切换为暗色模式'"
          @click="themeStore.toggleTheme"
        >
          <MdiIcon :path="themeStore.isDarkMode ? mdiWeatherSunny : mdiWeatherNight" :size="16" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import {
  mdiArrowLeft,
  mdiClockOutline,
  mdiLightningBolt,
  mdiMagnify,
  mdiPowerPlug,
  mdiRobotOutline,
  mdiWeatherNight,
  mdiWeatherSunny,
} from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import { useThemeStore } from '@/stores/theme.js'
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
  color: var(--color-accent);
  box-shadow: var(--shadow-card);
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
  background: var(--color-domain-ui-bg);
  color: var(--color-domain-ui);
}

.mcp-badge {
  background: var(--color-domain-dev-bg);
  color: var(--color-domain-dev);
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
  border-color: var(--color-accent);
  color: var(--color-accent);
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
  color: var(--color-accent);
  border-color: var(--color-accent);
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
  .nav-container {
    flex-wrap: wrap;
    padding: 8px 12px;
    gap: 8px;
  }

  .nav-segmented-tabs {
    order: 3;
    width: 100%;
    overflow-x: auto;
    flex-wrap: nowrap;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding: 3px;
  }

  .nav-segmented-tabs::-webkit-scrollbar {
    display: none;
  }

  .tab-link {
    flex-shrink: 0;
    padding: 5px 10px;
    font-size: 12px;
  }

  .tab-badge {
    display: none;
  }

  .back-home-btn {
    font-size: 12px;
    padding: 4px 8px;
  }
}
</style>
