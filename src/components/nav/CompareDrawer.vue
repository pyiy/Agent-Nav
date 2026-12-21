<template>
  <aside v-if="compareEntries.length || notice" ref="drawerRef" class="compare-drawer" aria-label="产品对比">
    <div v-if="notice" class="compare-notice-banner" role="status" aria-live="polite">
      <span>{{ notice }}</span>
    </div>
    <div v-if="compareEntries.length" class="compare-drawer-inner">
      <div class="compare-drawer-header">
        <div class="header-left">
          <span class="compare-badge">对比中</span>
          <h2 class="compare-title">多工具对比 ({{ compareEntries.length }}/4)</h2>
        </div>
        <div class="header-actions">
          <button
            type="button"
            class="compare-clear-btn"
            aria-label="清空对比清单"
            @click="$emit('clear-compare')"
          >
            清空
          </button>
          <button
            type="button"
            class="compare-close-btn"
            aria-label="关闭对比抽屉"
            title="关闭对比抽屉"
            @click="$emit('clear-compare')"
          >
            <MdiIcon :path="mdiClose" :size="14" />
          </button>
        </div>
      </div>

      <!-- 选择标签胶囊 -->
      <div class="compare-chips-row">
        <span
          v-for="entry in compareEntries"
          :key="entry.key"
          class="compare-chip"
        >
          <img :src="entry.site.icon" :alt="entry.site.name" class="chip-icon" @error="handleImageError" />
          <span class="chip-name">{{ entry.site.name }}</span>
          <button
            type="button"
            class="chip-remove-btn"
            :aria-label="`移除 ${entry.site.name}`"
            :title="`移除 ${entry.site.name}`"
            @click="$emit('remove-compare', entry.key)"
          >
            <MdiIcon :path="mdiClose" :size="12" />
          </button>
        </span>
      </div>

      <!-- 对比表格 -->
      <div class="compare-table-wrapper">
        <table class="compare-table">
          <thead>
            <tr>
              <th scope="col" class="dimension-col">对比维度</th>
              <th
                v-for="entry in compareEntries"
                :key="entry.key"
                scope="col"
                class="tool-col"
              >
                <div class="tool-th-inner">
                  <span class="tool-th-name">{{ entry.site.name }}</span>
                  <a :href="entry.site.url" target="_blank" rel="noopener noreferrer" class="th-link">
                    主页
                    <MdiIcon :path="mdiOpenInNew" :size="11" />
                  </a>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">所属分类</th>
              <td v-for="entry in compareEntries" :key="`${entry.key}-cat`">
                <span class="cat-pill">{{ entry.category?.name || '未分类' }}</span>
              </td>
            </tr>
            <tr v-if="compareEntries.some((entry) => typeof entry.catalogInfo?.stars === 'number')">
              <th scope="row">GitHub Stars</th>
              <td v-for="entry in compareEntries" :key="`${entry.key}-stars`" class="numeric-cell">
                {{ formatStars(entry.catalogInfo?.stars) }}
              </td>
            </tr>
            <tr>
              <th scope="row">适用平台</th>
              <td v-for="entry in compareEntries" :key="`${entry.key}-plat`">
                {{ entry.platforms?.length ? entry.platforms.join('、') : 'Web' }}
              </td>
            </tr>
            <tr>
              <th scope="row">核心能力</th>
              <td v-for="entry in compareEntries" :key="`${entry.key}-cap`">
                <div class="caps-cell">
                  <span v-for="cap in entry.capabilities" :key="cap" class="cell-cap-tag">
                    {{ cap }}
                  </span>
                  <span v-if="!entry.capabilities?.length" class="empty-text">基础导航</span>
                </div>
              </td>
            </tr>
            <tr>
              <th scope="row">技术栈</th>
              <td v-for="entry in compareEntries" :key="`${entry.key}-lang`">
                {{ entry.catalogInfo?.language || '暂无记录' }}
              </td>
            </tr>
            <tr>
              <th scope="row">Last Update</th>
              <td v-for="entry in compareEntries" :key="`${entry.key}-update`" class="numeric-cell">
                {{ formatLastUpdate(entry.catalogInfo?.pushedAt) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch, nextTick } from 'vue'
import { mdiClose, mdiOpenInNew } from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import { formatStars } from '@/utils/catalogHelpers.js'
import { formatIsoDate } from '@/utils/formatDate.js'

const props = defineProps({
  compareEntries: {
    type: Array,
    default: () => [],
  },
  notice: {
    type: String,
    default: '',
  },
})

defineEmits(['remove-compare', 'clear-compare'])

// 抽屉实际高度写回 CSS 变量，让滚动区预留的底部余量始终等于抽屉高度，
// 避免固定 340px 余量小于抽屉实际高度时末尾条目被遮挡。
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
})

const formatLastUpdate = (val) => formatIsoDate(val) || '暂无记录'

const handleImageError = (e) => {
  e.target.src = '/logo.png'
}
</script>

<style scoped>
.compare-drawer {
  position: fixed;
  bottom: 20px;
  right: 24px;
  left: 274px;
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

.compare-drawer-inner {
  padding: 16px 20px;
  max-height: 480px;
  overflow-y: auto;
}

.compare-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-border);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.compare-badge {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 4px;
  background: var(--color-accent-fill);
  color: var(--color-on-primary);
}

.compare-title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--color-heading);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.compare-clear-btn {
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

.compare-close-btn {
  background: transparent;
  border: none;
  font-size: 16px;
  color: var(--color-text-meta);
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 6px;
}

.compare-close-btn:hover {
  background: var(--color-background-mute);
  color: var(--color-heading);
}

.compare-chips-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 0;
  flex-wrap: wrap;
}

.compare-chip {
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
  overflow-x: auto;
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

.tool-th-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.tool-th-name {
  font-weight: 700;
  color: var(--color-heading);
}

.th-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  color: var(--color-accent);
  text-decoration: none;
}

.cat-pill {
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--color-background-mute);
}

.caps-cell {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.cell-cap-tag {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--color-accent-bg);
  color: var(--color-accent);
}

.empty-text {
  color: var(--color-text-subtle);
  font-size: 12px;
}

@media (max-width: 1024px) {
  .compare-drawer {
    left: 16px;
    right: 16px;
    bottom: 16px;
  }
}
</style>
