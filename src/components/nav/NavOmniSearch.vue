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
            <MdiIcon class="dropdown-arrow" :path="mdiMenuDown" :size="12" />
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
          <MdiIcon class="search-lens-icon" :path="mdiMagnify" :size="16" />
          <input
            ref="searchInputRef"
            type="text"
            :value="modelValue"
            @input="$emit('update:modelValue', $event.target.value)"
            :placeholder="`搜索工具或能力，回车用 ${currentEngineConfig.label} 搜索…`"
            aria-label="站内检索或外部搜索"
            class="omni-input"
            @focus="isInputFocused = true"
            @blur="isInputFocused = false"
            :aria-activedescendant="activeSuggestionId"
            @keydown="handleInputKeydown"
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
      <div v-if="showSuggestions" class="search-suggestions" role="listbox" aria-label="站内搜索建议">
        <button
          v-for="(suggestion, index) in searchSuggestions"
          :id="suggestionId(index)"
          :key="suggestion.key"
          type="button"
          role="option"
          class="search-suggestion"
          :class="{ 'is-active': index === activeSuggestionIndex }"
          :aria-selected="index === activeSuggestionIndex"
          @mousedown.prevent
          @click="selectSuggestion(suggestion)"
        >
          <span class="suggestion-name">{{ suggestion.name }}</span>
          <span class="suggestion-meta">{{ suggestion.categoryName }}</span>
        </button>
        <p v-if="!searchSuggestions.length" class="search-suggestions-empty">按 Enter 查看站内搜索结果</p>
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
          <MdiIcon class="history-clock-icon" :path="mdiClockOutline" :size="13" />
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
        <MdiIcon :path="mdiLightningBolt" :size="12" />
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
        <MdiIcon v-if="!themeStore.isDarkMode" :path="mdiWhiteBalanceSunny" :size="18" />
        <MdiIcon v-else :path="mdiWeatherNight" :size="18" />
      </button>

      <!-- 移动端分类菜单按钮 -->
      <button
        type="button"
        class="mobile-menu-btn"
        @click="showMobileMenu = !showMobileMenu"
        aria-label="打开分类菜单"
        title="打开分类菜单"
      >
        <MdiIcon :path="mdiMenu" :size="22" />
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
              <MdiIcon :path="categoryIconPath(cat.id)" :size="16" class="drawer-icon" />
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
  mdiMenuDown,
  mdiMagnify,
  mdiClockOutline,
  mdiWhiteBalanceSunny,
  mdiWeatherNight,
  mdiMenu,
} from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import { categoryIconPath } from '@/utils/categoryIcons.js'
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
  searchSuggestions: {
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

const emit = defineEmits(['update:modelValue', 'select-category', 'submit-search'])

const themeStore = useThemeStore()
const searchInputRef = ref(null)
const isInputFocused = ref(false)
const showEngineMenu = ref(false)
const showMobileMenu = ref(false)
const activeSuggestionIndex = ref(-1)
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
const showSuggestions = computed(() => isInputFocused.value && Boolean(props.modelValue.trim()))
const suggestionId = (index) => 'nav-search-suggestion-' + index
const activeSuggestionId = computed(() => (
  activeSuggestionIndex.value >= 0 ? suggestionId(activeSuggestionIndex.value) : undefined
))

watch(() => props.modelValue, () => {
  activeSuggestionIndex.value = -1
})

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

const selectSuggestion = (suggestion) => {
  emit('update:modelValue', suggestion.name)
  activeSuggestionIndex.value = -1
  emit('submit-search', {
    query: suggestion.name,
    suggestion,
    externalUrl: currentEngineConfig.value.url + encodeURIComponent(suggestion.name),
  })
  searchInputRef.value?.blur()
}

const handleInputKeydown = (e) => {
  if (e.isComposing) return
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (!showSuggestions.value || !props.searchSuggestions.length) return
    e.preventDefault()
    const offset = e.key === 'ArrowDown' ? 1 : -1
    const count = props.searchSuggestions.length
    let nextIndex = activeSuggestionIndex.value + offset
    if (nextIndex >= count) nextIndex = -1
    if (nextIndex < -1) nextIndex = count - 1
    activeSuggestionIndex.value = nextIndex
    return
  }
  if (e.key !== 'Enter') return
  const query = props.modelValue.trim()
  if (!query) return
  e.preventDefault()
  const suggestion = props.searchSuggestions[activeSuggestionIndex.value]
  if (suggestion) {
    selectSuggestion(suggestion)
    return
  }
  emit('submit-search', {
    query,
    externalUrl: currentEngineConfig.value.url + encodeURIComponent(query),
  })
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
  position: relative;
}

.search-suggestions {
  position: absolute;
  z-index: 80;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  padding: 5px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
}

.search-suggestion {
  width: 100%;
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 9px 10px;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-heading);
  text-align: left;
  font: inherit;
  cursor: pointer;
}

.search-suggestion:hover,
.search-suggestion.is-active {
  background: var(--color-accent-bg);
}

.suggestion-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}

.suggestion-meta {
  margin-left: auto;
  color: var(--color-text-meta);
  font-size: var(--text-label-sm);
  white-space: nowrap;
}

.search-suggestions-empty {
  margin: 0;
  padding: 10px;
  color: var(--color-text-meta);
  font-size: var(--text-label-sm);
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
.omni-header { z-index: 30; }
@media (max-width: 768px) {
  .omni-header { position: static; }
  .search-box-wrapper { min-width: 0; }
}
</style>
