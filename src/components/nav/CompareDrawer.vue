<template>
  <aside ref="drawerRef" class="compare-drawer" aria-label="产品对比" @keydown.esc="expanded = false">
    <div v-if="notice" class="compare-notice-banner" role="status">{{ notice }}</div>
    <div v-if="compareEntries.length" class="compare-drawer-inner">
      <div class="compare-drawer-header">
        <div class="compare-chips-row">
          <span v-for="entry in compareEntries" :key="entry.key" class="compare-chip" :title="entry.site.name">
            <img :src="entry.site.icon" :alt="entry.site.name" class="chip-icon" @error="handleImageError" />
            <span class="chip-name">{{ entry.site.name }}</span>
            <button class="chip-remove-btn" :aria-label="'移除 ' + entry.site.name" @click="$emit('remove-compare', entry.key)">
              <MdiIcon :path="mdiClose" :size="14" />
            </button>
          </span>
        </div>
        <button class="compare-clear-btn" aria-label="清空对比清单" @click="$emit('clear-compare')">清空</button>
        <button class="expand" :aria-expanded="expanded" @click="expanded = !expanded">
          {{ expanded ? '收起' : '对比' }} {{ compareEntries.length }}/4
          <MdiIcon :path="expanded ? mdiChevronDown : mdiChevronUp" :size="16" />
        </button>
      </div>
      <template v-if="expanded">
        <label class="diff"><input v-model="differencesOnly" type="checkbox" />只看差异</label>
        <div class="compare-table-wrapper">
          <table class="compare-table">
            <thead><tr>
              <th scope="col" class="dimension-col">对比维度</th>
              <th v-for="entry in compareEntries" :key="entry.key" scope="col" class="tool-col">
                <a :href="entry.site.url" target="_blank" rel="noopener noreferrer" class="th-link">
                  {{ entry.site.name }} <MdiIcon :path="mdiOpenInNew" :size="13" />
                </a>
              </th>
            </tr></thead>
            <tbody>
              <tr v-for="dimension in dimensions" :key="dimension.name">
                <th scope="row" class="dimension-col">{{ dimension.name }}</th>
                <td v-for="(value, index) in dimension.values" :key="compareEntries[index].key" :class="{ 'numeric-cell': dimension.numeric }">{{ value }}</td>
              </tr>
              <tr v-if="!dimensions.length"><td :colspan="1 + compareEntries.length">当前项目没有可显示的差异</td></tr>
            </tbody>
          </table>
        </div>
      </template>
    </div>
  </aside>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch, nextTick } from 'vue'
import { mdiClose, mdiOpenInNew, mdiChevronUp, mdiChevronDown } from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import { CAPABILITY_FILTERS } from '@/utils/catalogHelpers.js'
import { evidenceLabels } from '@/utils/capabilityPatterns.js'
import { formatIsoDate } from '@/utils/formatDate.js'

const props = defineProps({ compareEntries: Array, notice: String })
defineEmits(['remove-compare', 'clear-compare'])
const expanded = ref(false)
const differencesOnly = ref(false)
const platformNames = { macos: 'macOS', windows: 'Windows', android: 'Android', ios: 'iOS', web: 'Web' }
const fields = [
  { name: '所属分类', get: row => row.category.name },
  { name: '功能摘要', get: row => row.site.description },
  { name: 'GitHub Stars', get: row => row.info?.stars?.toLocaleString('en-US'), numeric: true },
  { name: '最近更新', get: row => formatIsoDate(row.info?.pushedAt), numeric: true },
  { name: '开发语言', get: row => row.info?.language },
  { name: '适用平台', get: row => row.platforms.map(id => platformNames[id] || id).sort().join('、') },
  ...CAPABILITY_FILTERS.map(name => ({ name, get: row => evidenceLabels[row.evidence[name]?.level || 0] })),
]
const dimensions = computed(() => fields.map(({ name, get, numeric }) => ({
  name, numeric, values: props.compareEntries.map(entry => get(entry) || '暂无资料'),
})).filter(field => !differencesOnly.value || new Set(field.values).size > 1))

const drawerRef = ref(null)
let resizeObserver = null

const syncClearance = () => {
  const el = drawerRef.value
  const layout = el?.closest('.nav-layout')
  if (!el || !layout) return
  const height = Math.ceil(el.getBoundingClientRect().height)
  layout.style.setProperty('--compare-drawer-clearance', `${height + 32}px`)
}

onMounted(() => {
  syncClearance()
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => syncClearance())
    if (drawerRef.value) resizeObserver.observe(drawerRef.value)
  }
})

watch(() => [props.compareEntries.length, props.notice], async () => {
  await nextTick()
  if (drawerRef.value && resizeObserver) resizeObserver.observe(drawerRef.value)
  syncClearance()
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  drawerRef.value?.closest('.nav-layout')?.style.removeProperty('--compare-drawer-clearance')
})


const handleImageError = (e) => {
  e.target.src = '/logo.png'
}
</script>

<style scoped>
.compare-drawer {
  position: fixed;
  bottom: 20px;
  right: 24px;
  left: var(--compare-left, 250px);
  max-width: 1000px;
  margin: 0 auto;
  z-index: 1000;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-elevated);
  backdrop-filter: blur(16px);
  animation: slideUp 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
}

.compare-notice-banner {
  padding: 8px 18px;
  background: var(--color-warning-bg);
  color: var(--color-warning);
  border-bottom: 1px solid var(--color-warning-border);
  font-size: 12.5px;
  font-weight: 600;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.compare-drawer-inner { padding: 10px 14px; max-height: 65dvh; overflow-y: auto; }
.compare-drawer-header { display: flex; align-items: center; gap: 8px; }
.expand { display: flex; align-items: center; color: var(--color-on-primary); background: var(--color-accent-fill); border: 0; padding: 8px 10px; gap: 4px; border-radius: var(--radius-md); font-size: var(--text-caption); cursor: pointer; white-space: nowrap; }
.diff { display: inline-flex; align-items: center; gap: 6px; margin-top: 10px; font-size: var(--text-caption); cursor: pointer; }
.compare-clear-btn {
  white-space: nowrap;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 12px;
  color: var(--color-text-meta);
  cursor: pointer;
}

.compare-clear-btn:hover {
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border-color: var(--color-danger-border);
}

.compare-chips-row { display: flex; flex: 1; min-width: 0; gap: 5px; }
.compare-chip {
  min-width: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 8px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  font-size: 12px;
}

.chip-icon {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}

.chip-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
  color: var(--color-heading);
}

.chip-remove-btn {
  background: transparent;
  border: none;
  font-size: 11px;
  color: var(--color-text-subtle);
  cursor: pointer;
  padding: 0 2px;
}

.chip-remove-btn:hover {
  color: var(--color-danger);
}

.compare-table-wrapper {
  max-height: 44dvh;
  overflow: auto;
  margin-top: 6px;
}

.compare-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  text-align: left;
}

.compare-table th,
.compare-table td {
  padding: 8px 12px;
  border: 1px solid var(--color-border);
}

.numeric-cell {
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum";
}

.dimension-col {
  width: 120px;
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  font-weight: 600;
}

.tool-col {
  min-width: 160px;
  background: var(--color-background-soft);
}

.compare-table thead { position: sticky; top: 0; z-index: 1; }
.dimension-col { position: sticky; left: 0; min-width: 90px; }
.th-link { color: var(--color-accent); font-weight: 600; }
@media (max-width: 760px) {
  .chip-name { display: none; }
  .compare-chip { padding: 4px 2px; gap: 1px; }
  .compare-chip img { width: 15px; height: 15px; }
  .compare-drawer-inner { padding: 8px; }
  .compare-drawer-header { flex-wrap: wrap; gap: 4px; }
  .compare-chips-row { flex-wrap: wrap; }
}
@media (max-width: 1024px) {
  .compare-drawer {
    left: 16px;
    right: 16px;
    bottom: 16px;
  }
}
</style>
