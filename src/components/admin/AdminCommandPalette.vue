<template>
  <div v-if="isOpen" class="cmd-palette-backdrop" @click="close">
    <div
      class="cmd-palette-dialog"
      role="dialog"
      aria-modal="true"
      aria-label="管理命令面板"
      @click.stop
    >
      <div class="cmd-search-bar">
        <svg class="cmd-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          ref="inputRef"
          v-model="query"
          type="text"
          aria-label="搜索 Agent 智能体、分类或系统指令"
          placeholder="搜索 Agent 智能体、分类或系统指令... (ESC 关闭)"
          @keydown.down.prevent="navigate(1)"
          @keydown.up.prevent="navigate(-1)"
          @keydown.enter.prevent="selectCurrent"
          @keydown.esc="close"
        />
        <button
          type="button"
          class="cmd-esc-badge"
          aria-label="关闭命令面板"
          @click="close"
        >
          ESC
        </button>
      </div>

      <div class="cmd-results">
        <!-- 快捷操作指令 -->
        <div v-if="filteredActions.length" class="cmd-group">
          <div class="cmd-group-title">⚡ 快捷操作</div>
          <div
            v-for="(action, index) in filteredActions"
            :key="action.id"
            role="button"
            tabindex="0"
            class="cmd-item"
            :class="{ active: selectedIndex === index }"
            @mouseenter="selectedIndex = index"
            @click="executeAction(action)"
            @keydown.enter.prevent="executeAction(action)"
            @keydown.space.prevent="executeAction(action)"
          >
            <span class="cmd-item-icon">{{ action.icon }}</span>
            <div class="cmd-item-info">
              <span class="cmd-item-name">{{ action.name }}</span>
              <span class="cmd-item-desc">{{ action.desc }}</span>
            </div>
          </div>
        </div>

        <!-- 分类列表 -->
        <div v-if="filteredCategories.length" class="cmd-group">
          <div class="cmd-group-title">📁 快速跳转分类</div>
          <div
            v-for="(cat, index) in filteredCategories"
            :key="cat.id"
            role="button"
            tabindex="0"
            class="cmd-item"
            :class="{ active: selectedIndex === filteredActions.length + index }"
            @mouseenter="selectedIndex = filteredActions.length + index"
            @click="jumpCategory(cat)"
            @keydown.enter.prevent="jumpCategory(cat)"
            @keydown.space.prevent="jumpCategory(cat)"
          >
            <span class="cmd-item-icon">{{ cat.icon }}</span>
            <div class="cmd-item-info">
              <span class="cmd-item-name">{{ cat.name }}</span>
              <span class="cmd-item-desc">{{ cat.sites?.length || 0 }} 个项目</span>
            </div>
          </div>
        </div>

        <!-- 智能体列表 -->
        <div v-if="filteredSites.length" class="cmd-group">
          <div class="cmd-group-title">🤖 智能体 ({{ filteredSites.length }})</div>
          <div
            v-for="(site, index) in filteredSites"
            :key="site.id"
            role="button"
            tabindex="0"
            class="cmd-item"
            :class="{ active: selectedIndex === filteredActions.length + filteredCategories.length + index }"
            @mouseenter="selectedIndex = filteredActions.length + filteredCategories.length + index"
            @click="selectSite(site)"
            @keydown.enter.prevent="selectSite(site)"
            @keydown.space.prevent="selectSite(site)"
          >
            <img :src="site.icon" :alt="site.name" class="cmd-site-img" @error="handleImgErr" />
            <div class="cmd-item-info">
              <div class="cmd-site-header">
                <span class="cmd-item-name">{{ site.name }}</span>
                <span v-if="site.githubRepo" class="cmd-repo-tag">{{ site.githubRepo }}</span>
              </div>
              <span class="cmd-item-desc truncate">{{ site.description }}</span>
            </div>
          </div>
        </div>

        <div v-if="!filteredActions.length && !filteredCategories.length && !filteredSites.length" class="cmd-empty">
          未找到匹配的内容 “{{ query }}”
        </div>
      </div>

      <div class="cmd-footer">
        <div class="cmd-keys-tip">
          <span><kbd>↑</kbd> <kbd>↓</kbd> 移动</span>
          <span><kbd>↵</kbd> 选择</span>
          <span><kbd>ESC</kbd> 退出</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  categories: { type: Array, default: () => [] }
})

const emit = defineEmits(['close', 'open-palette', 'navigate-tab', 'select-category', 'edit-site'])

const query = ref('')
const selectedIndex = ref(0)
const inputRef = ref(null)

const actions = [
  { id: 'tab-dashboard', name: '控制台概览', desc: '查看统计 KPI 与排行总览', icon: '📊', tab: 'dashboard' },
  { id: 'tab-sites', name: '智能体管理', desc: '浏览、搜索与编辑所有 Agent', icon: '🤖', tab: 'sites' },
  { id: 'tab-categories', name: '分类矩阵管理', desc: '分类重命名、图标与排序', icon: '📁', tab: 'categories' },
  { id: 'tab-sync', name: 'GitHub 同步中枢', desc: '检查同步流水线与版本日志', icon: '🔄', tab: 'sync' },
  { id: 'tab-settings', name: '系统设置', desc: '配置密钥、Token 与备份恢复', icon: '⚙️', tab: 'settings' }
]

const filteredActions = computed(() => {
  if (!query.value.trim()) return actions
  const q = query.value.toLowerCase()
  return actions.filter(a => a.name.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q))
})

const filteredCategories = computed(() => {
  if (!query.value.trim()) return props.categories.slice(0, 5)
  const q = query.value.toLowerCase()
  return props.categories.filter(c => c.name.toLowerCase().includes(q)).slice(0, 5)
})

const allSites = computed(() => {
  return props.categories.flatMap(c => (c.sites || []).map(s => ({ ...s, categoryId: c.id, categoryName: c.name })))
})

const filteredSites = computed(() => {
  if (!query.value.trim()) return allSites.value.slice(0, 8)
  const q = query.value.toLowerCase()
  return allSites.value.filter(s =>
    s.name.toLowerCase().includes(q) ||
    (s.githubRepo && s.githubRepo.toLowerCase().includes(q)) ||
    (s.description && s.description.toLowerCase().includes(q))
  ).slice(0, 10)
})

const totalItems = computed(() => {
  return filteredActions.value.length + filteredCategories.value.length + filteredSites.value.length
})

watch(() => props.isOpen, (open) => {
  if (open) {
    query.value = ''
    selectedIndex.value = 0
    nextTick(() => inputRef.value?.focus())
  }
})

watch(query, () => {
  selectedIndex.value = 0
})

const close = () => {
  emit('close')
}

const navigate = (direction) => {
  if (totalItems.value === 0) return
  selectedIndex.value = (selectedIndex.value + direction + totalItems.value) % totalItems.value
}

const selectCurrent = () => {
  const aLen = filteredActions.value.length
  const cLen = filteredCategories.value.length
  const sLen = filteredSites.value.length

  if (selectedIndex.value < aLen) {
    executeAction(filteredActions.value[selectedIndex.value])
  } else if (selectedIndex.value < aLen + cLen) {
    jumpCategory(filteredCategories.value[selectedIndex.value - aLen])
  } else if (selectedIndex.value < aLen + cLen + sLen) {
    selectSite(filteredSites.value[selectedIndex.value - aLen - cLen])
  }
}

const executeAction = (action) => {
  emit('navigate-tab', action.tab)
  close()
}

const jumpCategory = (category) => {
  emit('select-category', category.id)
  emit('navigate-tab', 'sites')
  close()
}

const selectSite = (site) => {
  emit('edit-site', site)
  close()
}

const handleImgErr = (e) => {
  e.target.src = '/logo.png'
  e.target.onerror = null
}

// Global ⌘K hotkey listener
const handleGlobalKeydown = (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (props.isOpen) {
      close()
    } else {
      emit('open-palette')
    }
  } else if (props.isOpen && e.key === 'Escape') {
    close()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleGlobalKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleGlobalKeydown)
})
</script>

<style scoped>
.cmd-palette-backdrop {
  position: fixed;
  inset: 0;
  background: var(--overlay-backdrop);
  backdrop-filter: blur(6px);
  z-index: 9999;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 10vh;
  animation: fadeIn 0.15s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.cmd-palette-dialog {
  background: var(--surface, var(--surface-border));
  border: 1px solid var(--surface-border, var(--color-border));
  border-radius: 14px;
  width: 100%;
  max-width: 640px;
  box-shadow: var(--shadow-elevated);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.cmd-search-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--surface-border, var(--color-border));
}

.cmd-icon {
  color: var(--text-muted, var(--color-text-meta));
  flex-shrink: 0;
}

.cmd-search-bar input {
  flex: 1;
  background: transparent;
  border: none;
  color: var(--text-main, var(--bg));
  font-size: 15px;
  outline: none;
}

.cmd-search-bar input::placeholder {
  color: var(--text-muted, var(--color-text-meta));
}

.cmd-esc-badge {
  background: var(--surface-subtle);
  border: 1px solid var(--border-subtle);
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 11px;
  color: var(--text-muted, var(--color-text-meta));
  cursor: pointer;
}

.cmd-results {
  max-height: 420px;
  overflow-y: auto;
  padding: 8px;
}

.cmd-group {
  margin-bottom: 12px;
}

.cmd-group-title {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--text-muted, var(--color-text-meta));
  padding: 6px 12px;
}

.cmd-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s;
}

.cmd-item.active, .cmd-item:hover {
  background: var(--tag-bg, color-mix(in srgb, var(--color-accent) 15%, transparent));
  color: var(--tag-text, var(--primary));
}

.cmd-item-icon {
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
}

.cmd-site-img {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  object-fit: cover;
  background: var(--surface, var(--text-muted));
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
}

.cmd-item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.cmd-site-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cmd-item-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main, var(--bg));
}

.cmd-repo-tag {
  font-size: 11px;
  color: var(--tag-text, var(--primary));
  background: var(--tag-bg, color-mix(in srgb, var(--color-accent) 10%, transparent));
  padding: 1px 6px;
  border-radius: 4px;
}

.cmd-item-desc {
  font-size: 12px;
  color: var(--text-muted, var(--color-text-meta));
}

.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cmd-empty {
  text-align: center;
  padding: 32px 16px;
  font-size: 14px;
  color: var(--text-muted, var(--color-text-meta));
}

.cmd-footer {
  border-top: 1px solid var(--surface-border, var(--color-border));
  padding: 10px 16px;
  background: var(--surface-subtle);
}

.cmd-keys-tip {
  display: flex;
  gap: 16px;
  font-size: 11px;
  color: var(--text-muted, var(--color-text-meta));
}

.cmd-keys-tip kbd {
  background: var(--surface-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: 4px;
  padding: 1px 5px;
  font-family: inherit;
}

.cmd-esc-badge {
  font-family: inherit;
}
</style>
