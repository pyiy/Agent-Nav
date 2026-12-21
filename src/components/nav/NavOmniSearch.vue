<template>
  <header class="omni-header">
    <!-- 移动端专属 Brand -->
    <div class="mobile-brand">
      <img src="/logo.png" alt="logo" class="mobile-logo" />
      <span v-if="title" class="mobile-title">{{ title }}</span>
    </div>

    <!-- 聚合 Omnibox 搜索容器 -->
    <div class="search-box-wrapper">
      <div class="omni-search-container" :class="{ 'is-focused': isInputFocused }">
        <!-- 搜索引擎选择器 -->
        <div class="engine-dropdown">
          <button
            type="button"
            class="engine-trigger"
            @click="toggleEngineMenu"
            :aria-label="`切换搜索引擎，当前为 ${currentEngineConfig.label}`"
            :aria-expanded="showEngineMenu"
            :title="`当前引擎：${currentEngineConfig.label} (点击切换)`"
          >
            <img :src="currentEngineConfig.icon" :alt="selectedEngine" class="engine-icon" />
            <svg class="dropdown-arrow" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 10l5 5 5-5z" />
            </svg>
          </button>

          <!-- 下拉选择菜单 -->
          <div v-if="showEngineMenu" class="engine-menu" role="menu" @click.stop>
            <button
              v-for="(engine, key) in searchEngines"
              :key="key"
              type="button"
              role="menuitem"
              class="engine-menu-item"
              :class="{ 'is-selected': selectedEngine === key }"
              @click="selectEngine(key)"
            >
              <img :src="engine.icon" :alt="engine.label" class="engine-menu-icon" />
              <span>{{ engine.label }}</span>
            </button>
          </div>
        </div>

        <span class="search-separator"></span>

        <!-- 搜索输入框 -->
        <div class="input-inner">
          <svg class="search-lens-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            ref="searchInputRef"
            type="text"
            :value="modelValue"
            @input="$emit('update:modelValue', $event.target.value)"
            :placeholder="`搜索本页工具、能力，或回车使用 ${currentEngineConfig.label} 搜索…`"
            aria-label="站内检索或外部搜索"
            class="omni-input"
            @focus="isInputFocused = true"
            @blur="isInputFocused = false"
            @keydown.enter="handleEnterKey"
            @keydown.esc="handleEscKey"
          />
          <button
            v-if="modelValue"
            type="button"
            class="clear-input-btn"
            aria-label="清空搜索"
            title="清空搜索 (Esc)"
            @click="$emit('update:modelValue', ''); focusSearch()"
          >
            <MdiIcon :path="mdiClose" :size="14" />
          </button>
        </div>

        <!-- 快捷键徽标 -->
        <kbd class="shortcut-badge" title="按 / 键聚焦站内搜索框">
          /
        </kbd>
      </div>
    </div>

    <!-- 右侧工具栏 -->
    <div class="header-right">
      <!-- 统一更新动态与同步状态区块 -->
      <div class="status-cluster">
        <router-link
          to="/updates"
          class="update-history-link"
          :title="catalogLastFetchedLabel ? `查看更新动态 (最后同步: ${catalogLastFetchedLabel})` : '查看更新动态'"
        >
          <span class="status-dot" :class="{ 'is-pending': !catalogLastFetchedLabel }"></span>
          <svg class="history-clock-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          <span class="update-link-text">动态</span>
          <span v-if="catalogLastFetchedLabel" class="catalog-date-pill">{{ catalogLastFetchedLabel }}</span>
        </router-link>
      </div>

      <!-- 移动端 AMP 极速版快速跳转按钮 -->
      <a
        href="/amp/"
        class="mobile-amp-btn"
        title="切换到 Google AMP 极速浏览模式"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
        <span>AMP</span>
      </a>

      <!-- 主题切换按钮 -->
      <button
        type="button"
        class="theme-toggle-btn"
        @click="themeStore.toggleTheme"
        :aria-label="themeStore.isDarkMode ? '切换为亮色模式' : '切换为暗色模式'"
        :title="themeStore.isDarkMode ? '切换为亮色模式' : '切换为暗色模式'"
      >
        <svg v-if="!themeStore.isDarkMode" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6C15.3137 6 18 8.68629 18 12C18 15.3137 15.3137 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16ZM11 1H13V4H11V1ZM11 20H13V23H11V20ZM3.51472 4.92893L4.92893 3.51472L7.05025 5.63604L5.63604 7.05025L3.51472 4.92893ZM16.9497 18.364L18.364 16.9497L20.4853 19.0711L19.0711 20.4853L16.9497 18.364ZM19.0711 3.51472L20.4853 4.92893L18.364 7.05025L16.9497 5.63604L19.0711 3.51472ZM5.63604 16.9497L7.05025 18.364L4.92893 20.4853L3.51472 19.0711L5.63604 16.9497ZM23 11V13H20V11H23ZM4 11V13H1V11H4Z"/>
        </svg>
        <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M10 7C10 10.866 13.134 14 17 14C18.9584 14 20.729 13.1957 21.9995 11.8995C22 11.933 22 11.9665 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C12.0335 2 12.067 2 12.1005 2.00049C10.8043 3.27098 10 5.04157 10 7ZM4 12C4 16.4183 7.58172 20 12 20C15.0583 20 17.7158 18.2839 19.062 15.7621C18.3945 15.9187 17.7035 16 17 16C12.0294 16 8 11.9706 8 7C8 6.29648 8.08133 5.60547 8.2379 4.938C5.71611 6.28423 4 8.9417 4 12Z"/>
        </svg>
      </button>

      <!-- 移动端分类菜单按钮 -->
      <button
        type="button"
        class="mobile-menu-btn"
        @click="showMobileMenu = !showMobileMenu"
        aria-label="打开分类菜单"
        title="打开分类菜单"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
    </div>

    <!-- 移动端抽屉菜单 -->
    <div v-if="showMobileMenu" class="mobile-drawer-overlay" @click="showMobileMenu = false">
      <div class="mobile-drawer" role="dialog" aria-modal="true" aria-label="全部分类与专区" @click.stop>
        <div class="drawer-header">
          <h3>全部分类与专区</h3>
          <button type="button" class="drawer-close-btn" aria-label="关闭分类菜单" title="关闭分类菜单" @click="showMobileMenu = false">
            <MdiIcon :path="mdiClose" :size="18" />
          </button>
        </div>
        <ul class="drawer-category-list">
          <li class="drawer-category-entry">
            <button
              type="button"
              class="drawer-category-item"
              @click="$emit('select-category', 'all'); showMobileMenu = false"
            >
              <MdiIcon :path="mdiWeb" :size="16" class="drawer-icon" />
              <span class="drawer-name">全站 Agents 总览</span>
            </button>
          </li>
          <li
            v-for="cat in categories"
            :key="cat.id"
            class="drawer-category-entry"
          >
            <button
              type="button"
              class="drawer-category-item"
              @click="$emit('select-category', cat.id); showMobileMenu = false"
            >
              <span class="drawer-icon" aria-hidden="true">{{ cat.icon }}</span>
              <span class="drawer-name">{{ cat.name }}</span>
              <span class="drawer-count">{{ cat.sites?.length || 0 }}</span>
            </button>
          </li>
        </ul>
        <div class="drawer-footer">
          <router-link to="/skills" class="drawer-updates-link" @click="showMobileMenu = false">
            <MdiIcon :path="mdiLightningBolt" :size="15" />
            精选 Skills 专区
          </router-link>
          <router-link to="/mcp" class="drawer-updates-link" @click="showMobileMenu = false">
            <MdiIcon :path="mdiPowerPlug" :size="15" />
            精选 MCP 协议中心
          </router-link>
          <router-link to="/updates" class="drawer-updates-link" @click="showMobileMenu = false">
            <MdiIcon :path="mdiScriptTextOutline" :size="15" />
            抓取更新记录
          </router-link>
          <a href="/amp/" class="drawer-amp-link" @click="showMobileMenu = false">
            <MdiIcon :path="mdiLightningBolt" :size="15" />
            Google AMP 极速版
          </a>
          <router-link to="/admin" class="drawer-admin-link" @click="showMobileMenu = false">
            <MdiIcon :path="mdiCogOutline" :size="15" />
            管理后台
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import {
  mdiClose,
  mdiCogOutline,
  mdiLightningBolt,
  mdiPowerPlug,
  mdiScriptTextOutline,
  mdiWeb,
} from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import { useThemeStore } from '@/stores/theme.js'
import googleLogo from '@/assets/google.png'
import baiduLogo from '@/assets/baidu.png'
import bingLogo from '@/assets/bing.png'
import duckLogo from '@/assets/duck.png'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: '',
  },
  categories: {
    type: Array,
    default: () => [],
  },
  catalogLastFetchedLabel: {
    type: String,
    default: '',
  },
  defaultEngine: {
    type: String,
  default: 'duckduckgo',
  },
})

const emit = defineEmits(['update:modelValue', 'select-category'])

const themeStore = useThemeStore()
const searchInputRef = ref(null)
const isInputFocused = ref(false)
const showEngineMenu = ref(false)
const showMobileMenu = ref(false)
const selectedEngine = ref(props.defaultEngine || 'duckduckgo')
watch(() => props.defaultEngine, (value) => {
  if (value && searchEngines[value]) selectedEngine.value = value
})

const searchEngines = {
  bing: {
    label: 'Bing',
    url: 'https://www.bing.com/search?q=',
    icon: bingLogo,
  },
  google: {
    label: 'Google',
    url: 'https://www.google.com/search?q=',
    icon: googleLogo,
  },
  baidu: {
    label: '百度',
    url: 'https://www.baidu.com/s?wd=',
    icon: baiduLogo,
  },
  duckduckgo: {
    label: 'DuckDuckGo',
    url: 'https://duckduckgo.com/?q=',
    icon: duckLogo,
  },
}

const currentEngineConfig = computed(() => searchEngines[selectedEngine.value] || searchEngines.bing)

const toggleEngineMenu = () => {
  showEngineMenu.value = !showEngineMenu.value
}

const selectEngine = (engineKey) => {
  selectedEngine.value = engineKey
  showEngineMenu.value = false
  focusSearch()
}

const focusSearch = () => {
  if (searchInputRef.value) {
    searchInputRef.value.focus()
  }
}

const handleEnterKey = (e) => {
  if (e.isComposing) return
  const query = props.modelValue.trim()
  if (!query) return
  // If user presses Enter while focused, and no local matches or wants external search
  const engine = currentEngineConfig.value
  const targetUrl = engine.url + encodeURIComponent(query)
  window.open(targetUrl, '_blank')
}

const handleEscKey = () => {
  emit('update:modelValue', '')
  if (searchInputRef.value) {
    searchInputRef.value.blur()
  }
}

// `/` focuses the directory omnibox when not typing in another field; Cmd/Ctrl+K belongs exclusively to GlobalCommandPalette.
const isEditableTarget = (target) => {
  if (!target) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}

const handleGlobalKeydown = (e) => {
  if (e.key === 'Escape') {
    if (showEngineMenu.value) showEngineMenu.value = false
    if (showMobileMenu.value) showMobileMenu.value = false
    return
  }
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !isEditableTarget(e.target)) {
    e.preventDefault()
    focusSearch()
  }
}

const handleDocumentClick = (e) => {
  if (!e.target.closest('.engine-dropdown')) {
    showEngineMenu.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleGlobalKeydown)
  document.addEventListener('click', handleDocumentClick)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleGlobalKeydown)
  document.removeEventListener('click', handleDocumentClick)
})

defineExpose({ focusSearch })
</script>

<style scoped>
.omni-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 64px;
  padding: 10px 24px;
  background: var(--color-background-soft);
  border-bottom: 1px solid var(--color-border);
  backdrop-filter: blur(16px);
  transition: background-color var(--duration-content) ease-out, border-color var(--duration-content) ease-out;
}

.mobile-brand {
  display: none;
  align-items: center;
  gap: 10px;
}

.mobile-logo {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-md);
}

.mobile-title {
  font-size: var(--text-body-lg);
  font-weight: 700;
  color: var(--color-heading);
}

.search-box-wrapper {
  flex: 1;
  max-width: 680px;
}

.omni-search-container {
  display: flex;
  align-items: center;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 4px 12px 4px 8px;
  transition: border-color var(--duration-feedback) ease-out,
              box-shadow var(--duration-feedback) ease-out,
              background-color var(--duration-feedback) ease-out;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
}

.omni-search-container:hover {
  border-color: var(--color-border-hover);
}

.omni-search-container.is-focused {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 14%, transparent), 0 2px 8px rgba(0, 0, 0, 0.04);
}

.engine-dropdown {
  position: relative;
  display: flex;
  align-items: center;
}

.engine-trigger {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  color: var(--color-text-meta);
  transition: background-color var(--duration-feedback) ease-out;
}

.engine-trigger:hover {
  background: var(--color-background-mute);
}

.engine-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.dropdown-arrow {
  opacity: 0.6;
}

.engine-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  width: 140px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 4px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  z-index: 100;
}

.engine-menu-item {
  width: 100%;
  border: none;
  background: transparent;
  font: inherit;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  font-size: var(--text-caption);
  color: var(--color-text);
  cursor: pointer;
  transition: background-color var(--duration-feedback) ease-out;
}

.engine-menu-item:hover {
  background: var(--color-background-mute);
}

.engine-menu-item.is-selected {
  background: var(--color-background-mute);
  color: var(--color-accent);
  font-weight: 600;
}

.engine-menu-icon {
  width: 18px;
  height: 18px;
}

.search-separator {
  width: 1px;
  height: 18px;
  background: var(--color-border);
  margin: 0 6px;
}

.input-inner {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
}

.search-lens-icon {
  color: var(--color-text-subtle);
  flex-shrink: 0;
}

.omni-input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: var(--text-body-md);
  color: var(--color-heading);
  padding: 6px 0;
}

.omni-input::placeholder {
  color: var(--color-text-subtle);
  font-size: var(--text-caption);
}

.clear-input-btn {
  background: transparent;
  border: none;
  color: var(--color-text-subtle);
  cursor: pointer;
  padding: 2px 6px;
  font-size: var(--text-caption);
  border-radius: var(--radius-sm);
}

.clear-input-btn:hover {
  color: var(--color-heading);
}

.shortcut-badge {
  font-family: inherit;
  font-size: var(--text-label-xs);
  font-weight: 600;
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  background: var(--color-background-mute);
  color: var(--color-text-subtle);
  border: 1px solid var(--color-border);
  margin-left: 6px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.status-cluster {
  display: flex;
  align-items: center;
  gap: 8px;
}

.update-history-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-label-sm);
  font-weight: 500;
  color: var(--color-heading);
  padding: 5px 10px;
  border-radius: var(--radius-md);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  text-decoration: none;
  white-space: nowrap;
  transition: all var(--duration-feedback) ease-out;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
}

.update-history-link:hover {
  background: var(--color-background-soft);
  border-color: var(--color-border-hover);
  color: var(--color-accent);
  transform: translateY(-1px);
}

.update-history-link:active {
  transform: scale(0.98);
}

.history-clock-icon {
  flex-shrink: 0;
  color: var(--color-text-meta);
}

.update-history-link:hover .history-clock-icon {
  color: var(--color-accent);
}

.update-link-text {
  font-size: var(--text-label-sm);
}

.catalog-date-pill {
  font-size: var(--text-label-xs);
  font-weight: 600;
  color: var(--color-text-meta);
  background: var(--color-background-soft);
  padding: 1px 6px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  letter-spacing: -0.2px;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-success);
  box-shadow: 0 0 0 2px var(--color-success-bg);
}

.status-dot.is-pending {
  background: var(--color-warning);
  box-shadow: 0 0 0 2px var(--color-warning-bg);
}

.theme-toggle-btn,
.mobile-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-background);
  color: var(--color-text);
  cursor: pointer;
  transition: all var(--duration-feedback) ease-out;
}

.theme-toggle-btn:hover,
.mobile-menu-btn:hover {
  background: var(--color-background-mute);
  color: var(--color-heading);
}

.mobile-menu-btn {
  display: none;
}

/* 移动端菜单抽屉 */
.mobile-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 1000;
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: flex-end;
}

.mobile-drawer {
  width: 280px;
  height: 100%;
  background: var(--color-background);
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  padding: 20px 16px;
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--color-border);
}

.drawer-header h3 {
  margin: 0;
  font-size: var(--text-body-lg);
  color: var(--color-heading);
}

.drawer-close-btn {
  background: transparent;
  border: none;
  font-size: var(--text-body-lg);
  cursor: pointer;
  color: var(--color-text-meta);
}

.drawer-category-list {
  flex: 1;
  overflow-y: auto;
  list-style: none;
  padding: 12px 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.drawer-category-entry {
  display: flex;
}

.drawer-category-item {
  width: 100%;
  border: none;
  background: transparent;
  font: inherit;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  font-size: var(--text-body-md);
  color: var(--color-text);
  cursor: pointer;
}

.drawer-category-item:hover {
  background: var(--color-background-mute);
}

.drawer-count {
  margin-left: auto;
  font-size: var(--text-label-xs);
  padding: 1px 6px;
  border-radius: var(--radius-pill);
  background: var(--color-background-mute);
  color: var(--color-text-meta);
}

.drawer-footer {
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.drawer-updates-link,
.drawer-admin-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  padding: 10px;
  border-radius: var(--radius-md);
  background: var(--color-background-mute);
  color: var(--color-heading);
  text-decoration: none;
  font-size: var(--text-body-md);
  font-weight: 500;
  transition: all var(--duration-feedback) ease-out;
}

.drawer-amp-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  padding: 10px;
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--color-accent) 8%, transparent);
  border: 1px solid color-mix(in srgb, var(--color-accent) 20%, transparent);
  color: var(--color-accent);
  text-decoration: none;
  font-size: var(--text-body-md);
  font-weight: 600;
  transition: all var(--duration-feedback) ease-out;
}

.drawer-amp-link:hover {
  background: var(--color-accent-fill);
  color: var(--color-on-primary);
}

.drawer-updates-link:hover,
.drawer-admin-link:hover {
  background: var(--color-border);
  color: var(--color-accent);
}

.mobile-amp-btn {
  display: none;
}

@media (max-width: 1024px) {
  .mobile-brand {
    display: flex;
  }
  .mobile-menu-btn {
    display: flex;
  }
}

@media (max-width: 768px) {
  .omni-header {
    flex-wrap: wrap;
    padding: 10px 14px 10px;
    gap: 8px;
    min-height: auto;
  }

  .mobile-brand {
    order: 1;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .mobile-logo {
    width: 28px;
    height: 28px;
  }

  .mobile-title {
    font-size: var(--text-body-lg);
    font-weight: 700;
  }

  .header-right {
    order: 2;
    margin-left: auto;
    gap: 8px;
  }

  .status-cluster {
    display: none;
  }

  .mobile-amp-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 5px 9px;
    border-radius: var(--radius-md);
    font-size: var(--text-label-sm);
    font-weight: 600;
    color: var(--color-accent);
    background: color-mix(in srgb, var(--color-accent) 8%, transparent);
    border: 1px solid color-mix(in srgb, var(--color-accent) 22%, transparent);
    text-decoration: none;
    line-height: 1;
    transition: all var(--duration-feedback) ease-out;
  }

  .search-box-wrapper {
    order: 3;
    width: 100%;
    max-width: 100%;
    flex-basis: 100%;
    margin-top: 2px;
  }

  .omni-search-container {
    padding: 4px 10px;
  }

  .shortcut-badge {
    display: none;
  }
}
</style>
