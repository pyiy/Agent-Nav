<template>
  <div class="directory-toolbar-wrapper">
    <header class="directory-heading">
      <h1>AI Agent 工具索引</h1>
      <span class="result-count" role="status">{{ filteredSiteCount }} 款 · {{ visibleCategoryCount }} 个分类</span>
      <span v-if="lastUpdatedLabel" class="edition">Vol.2 · {{ lastUpdatedLabel }} 更新</span>
    </header>
    <section class="directory-toolbar" aria-label="工具筛选">
      <div class="toolbar-topline">
        <div class="scope-tabs" role="group" aria-label="浏览范围">
          <button v-for="tab in tabs" :key="tab.id" :aria-pressed="scope === tab.id" @click="chooseScope(tab.id)">
            <MdiIcon v-if="tab.icon" :path="tab.icon" :size="16" />{{ tab.label }} <span>{{ tab.count }}</span>
          </button>
        </div>
        <div class="toolbar-actions">
          <div class="modes" role="group" aria-label="查看方式">
            <button v-for="mode in modes" :key="mode.id" :aria-pressed="viewMode === mode.id" :title="mode.label + '查看'" :aria-label="mode.label + '查看'" @click="emit('view', mode.id)">
              <MdiIcon :path="mode.icon" :size="17" /><span>{{ mode.label }}</span>
            </button>
          </div>
          <button v-if="query" class="query-chip" @click="emit('clear-query')">{{ query }} ×</button>
          <button v-if="chips.length || query || sortMode !== 'default' || favoritesOnly" class="reset-button" @click="emit('clear-filters')">重置</button>
        </div>
      </div>
      <div class="filter-row" role="group" aria-label="平台筛选">
        <span class="filter-label">平台</span>
        <div class="filter-options">
          <button v-for="filter in quickFilters" :key="filter.id" class="filter-pill" :aria-pressed="platform === filter.id" @click="platform = filter.id">
            <MdiIcon v-if="filter.icon" :path="filter.icon" :size="15" />{{ filter.label }}
          </button>
        </div>
      </div>
      <div class="filter-row capability-row" role="group" aria-label="能力标签筛选">
        <span class="filter-label">能力</span>
        <div class="filter-options">
          <button class="filter-pill" :aria-pressed="capability === 'all'" @click="capability = 'all'">全部</button>
          <button v-for="item in capabilityFilters" :key="item" class="filter-pill" :class="{ 'is-bot': item === 'Bot' }" :aria-pressed="capability === item" @click="capability = item">{{ item }}</button>
        </div>
      </div>
      <div class="filter-row bottom-row">
        <label class="select-control"><span class="filter-label">分类</span>
          <select v-model="activeCategory" aria-label="分类筛选"><option value="all">全部分类</option><option v-for="category in categories" :key="category.id" :value="String(category.id)">{{ category.name }}</option></select>
        </label>
        <label class="select-control"><span class="filter-label">排序</span>
          <select :value="sortMode" aria-label="排序方式" @change="emit('sort', $event.target.value)"><option value="default">默认顺序</option><option value="stars">GitHub Stars</option><option value="name">名称</option><option value="updated">最近更新</option><option v-if="capabilityFilters.includes(sortMode)" :value="sortMode">{{ sortMode }}</option></select>
          <button v-if="sortMode !== 'default'" class="direction-button" :title="direction === 'asc' ? '升序，切换降序' : '降序，切换升序'" @click="emit('sort', sortMode)"><MdiIcon :path="direction === 'asc' ? mdiArrowUp : mdiArrowDown" :size="16" /></button>
        </label>
        <span class="filter-summary">显示 {{ filteredSiteCount }} 款工具</span>
      </div>
      <div v-if="chips.length || query || favoritesOnly" class="applied-filters" aria-label="已应用筛选">
        <button v-for="chip in chips" :key="chip.label" @click="chip.clear()">{{ chip.label }} <MdiIcon :path="mdiClose" :size="14" /></button>
        <button v-if="favoritesOnly && pinnedCount" @click="emit('clear-pinned')">清空收藏</button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { mdiArrowDown, mdiArrowUp, mdiBookmarkOutline, mdiClose, mdiStarOutline, mdiTableLarge, mdiViewGridOutline, mdiViewListOutline } from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'

const props = defineProps({ categories: { type: Array, default: () => [] }, filteredSiteCount: { type: Number, default: 0 }, visibleCategoryCount: { type: Number, default: 0 }, totalSiteCount: { type: Number, default: 0 }, pinnedCount: { type: Number, default: 0 }, lastUpdatedLabel: { type: String, default: '' }, quickFilters: { type: Array, default: () => [] }, capabilityFilters: { type: Array, default: () => [] }, sortMode: { type: String, default: 'default' }, direction: { type: String, default: 'desc' }, viewMode: { type: String, default: 'grid' }, query: { type: String, default: '' } })
const activeCategory = defineModel('activeCategoryId', { type: String, default: 'all' })
const platform = defineModel('activeQuickFilter', { type: String, default: 'all' })
const capability = defineModel('activeCapability', { type: String, default: 'all' })
const favoritesOnly = defineModel('favoritesOnly', { type: Boolean, default: false })
const emit = defineEmits(['clear-filters', 'clear-query', 'clear-pinned', 'sort', 'view'])
const modes = [{ id: 'grid', label: '网格', icon: mdiViewGridOutline }, { id: 'list', label: '列表', icon: mdiViewListOutline }, { id: 'matrix', label: '矩阵', icon: mdiTableLarge }]
const tabs = computed(() => [{ id: 'all', label: '全部', count: props.totalSiteCount }, { id: 'featured-agents', label: '头部精选', icon: mdiStarOutline, count: props.categories.find(category => category.id === 'featured-agents')?.sites.length || 0 }, { id: 'saved', label: '我的收藏', icon: mdiBookmarkOutline, count: props.pinnedCount }])
const scope = computed(() => favoritesOnly.value ? 'saved' : activeCategory.value)
const filterGroups = computed(() => [{ value: platform.value, label: props.quickFilters.find(item => item.id === platform.value)?.label || platform.value, clear: () => { platform.value = 'all' } }, { value: capability.value, label: capability.value, clear: () => { capability.value = 'all' } }, { value: activeCategory.value, label: props.categories.find(item => String(item.id) === String(activeCategory.value))?.name || activeCategory.value, clear: () => { activeCategory.value = 'all' } }])
const chips = computed(() => filterGroups.value.filter(group => group.value !== 'all').map(group => ({ label: group.label, clear: group.clear })))
function chooseScope(id) { favoritesOnly.value = id === 'saved'; activeCategory.value = id === 'saved' ? 'all' : id }
</script>

<style scoped>
.directory-toolbar-wrapper { margin-bottom: 16px; }
.directory-heading, .toolbar-topline, .toolbar-actions, .scope-tabs, .modes, .filter-row, .filter-options, .select-control, .applied-filters, button { display: flex; align-items: center; }
.directory-heading { gap: 12px; padding: 14px 0 8px; }
h1 { margin: 0; font-size: var(--text-title-lg); font-weight: 700; letter-spacing: -0.025em; }
.result-count, .edition, .scope-tabs span, .filter-summary { color: var(--color-text-meta); font-size: var(--text-label-sm); font-variant-numeric: tabular-nums; }
.edition { margin-left: auto; font-family: var(--font-mono); }
.directory-toolbar { display: flex; flex-direction: column; gap: 0; padding: 8px 12px; background: var(--color-background); border: 1px solid var(--color-border); border-radius: var(--radius-lg); }
.toolbar-topline { justify-content: space-between; gap: 12px; }
.toolbar-actions { gap: 8px; margin-left: auto; }
.scope-tabs, .modes { gap: 2px; padding: 3px; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-background-soft); }
button, select { font: inherit; font-size: var(--text-caption); color: var(--color-text-body); cursor: pointer; border: 0; background: transparent; }
button { justify-content: center; gap: 5px; min-height: 32px; padding: 0 9px; white-space: nowrap; border-radius: var(--radius-sm); }
button:hover, button[aria-pressed=true] { color: var(--color-accent); background: var(--color-accent-bg); }
button[aria-pressed=true] { font-weight: 600; }
.modes button[aria-pressed=true] { color: var(--color-on-primary); background: var(--color-accent-fill); }
.filter-row { gap: 10px; min-height: 44px; padding: 7px 0; border-top: 1px solid var(--color-border); }
.filter-label { flex: 0 0 42px; font-size: var(--text-label-sm); font-weight: 600; color: var(--color-text-meta); }
.filter-options { flex-wrap: wrap; gap: 5px; }
.filter-pill { min-height: 29px; padding: 0 10px; border: 1px solid var(--color-border); background: var(--color-background-soft); }
.filter-pill.is-bot[aria-pressed=true] { color: var(--tag-bot-text); background: var(--tag-bot-bg); border-color: var(--tag-bot-border); }
.bottom-row { gap: 16px; }
.select-control { gap: 7px; }
.select-control select { min-height: 31px; padding: 0 9px; color: var(--color-heading); border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-background-soft); }
.direction-button { min-width: 31px; border: 1px solid var(--color-border); }
.filter-summary { margin-left: auto; }
.applied-filters { flex-wrap: wrap; gap: 6px; padding-top: 7px; border-top: 1px solid var(--color-border); }
.applied-filters button { min-height: 26px; color: var(--color-accent); background: var(--color-accent-bg); font-size: var(--text-label-sm); }
.query-chip { max-width: 260px; overflow: hidden; text-overflow: ellipsis; }
.reset-button { border: 1px solid var(--color-border); }
@media (max-width: 1024px) { .directory-heading { padding-top: 10px; } .edition { display: none; } }
@media (max-width: 768px) { .directory-heading { flex-wrap: wrap; gap: 4px 8px; } h1 { font-size: var(--text-title-md); } .result-count { margin-left: auto; } .toolbar-topline { align-items: stretch; flex-direction: column; gap: 7px; } .toolbar-actions { justify-content: space-between; margin-left: 0; } .scope-tabs, .modes { flex: 1; } .scope-tabs button, .modes button { flex: 1; padding-inline: 4px; } .filter-row { align-items: flex-start; } .filter-label { padding-top: 6px; } .filter-options { min-width: 0; } .bottom-row { flex-wrap: wrap; gap: 8px 12px; } .filter-summary { margin-left: 0; width: 100%; } }
</style>
