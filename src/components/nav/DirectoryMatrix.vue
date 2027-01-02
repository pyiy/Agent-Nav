<template>
  <div class="matrix">
    <div class="matrix-bar">
      <div class="legend">
        <span v-for="level in [2, 1, 0]" :key="level"><b :class="'level-' + level">{{ symbols[level] }}</b>{{ evidenceLabels[level] }}</span>
      </div>
      <div class="pagination">
        <template v-if="pages > 1">
          <button title="上一组列" :disabled="!page" @click="page--"><MdiIcon :path="mdiChevronLeft" :size="18" /></button>
          <span>{{ page + 1 }}/{{ pages }}</span>
          <button title="下一组列" :disabled="page + 1 === pages" @click="page++"><MdiIcon :path="mdiChevronRight" :size="18" /></button>
        </template>
        <button title="自定义矩阵列" @click="panel.showModal()"><MdiIcon :path="mdiTableColumn" :size="17" /><span>选列</span></button>
      </div>
    </div>
    <dialog ref="panel" aria-label="自定义矩阵列" @click.self="panel.close()">
      <div class="settings">
        <h2>显示列</h2>
        <label v-for="name in options" :key="name">
          <input v-model="columns" type="checkbox" :value="name" :disabled="columns.length === 1 && columns[0] === name" />{{ labels[name] || name }}
        </label>
        <button @click="columns = [...defaults]">恢复默认</button><button class="done" @click="panel.close()">完成</button>
      </div>
    </dialog>
    <table>
      <caption>工具能力与仓库数据</caption>
      <colgroup><col class="name-col" /><col v-for="name in visible" :key="name" /><col class="compare-col" /></colgroup>
      <thead>
        <tr>
          <th v-for="name in ['name', ...visible]" :key="name" scope="col" :aria-sort="sortState(name)" :class="{ numeric: isNumber(name) }">
            <button v-if="sortable(name)" :class="{ active: sort === name }" :title="'按' + (labels[name] || name) + '排序'" @click="$emit('sort', name)">
              {{ labels[name] || name }}<span aria-hidden="true">{{ sort === name ? (direction === 'asc' ? '↑' : '↓') : '↕' }}</span>
            </button>
            <template v-else>{{ labels[name] }}</template>
          </th>
          <th scope="col">对比</th>
        </tr>
      </thead>
      <tbody v-for="(section, index) in sections" :id="'category-' + section.id" :key="section.id" class="category-section">
        <tr class="group"><th scope="rowgroup" :colspan="visible.length + 2">{{ section.name }} <span>{{ section.sites.length }}</span></th></tr>
        <template v-for="batch in section.batches" :key="batch.start">
          <template v-if="mounted(section.id, batch.start, index)">
            <tr v-for="row in batch.sites" :key="row.key" class="data" :class="{ selected: selectedKey === row.key }"
              :data-entry="row.key" @keydown.tab="$emit('mount-next', section.id, batch.start)">
              <th scope="row">
                <button class="name" data-select :title="'预览 ' + row.site.name" @click="$emit('select', row)">
                  <img :src="row.site.icon" alt="" loading="lazy" width="26" height="26" @error="$event.target.src = '/logo.png'" />
                  <span>{{ row.site.name }}<small v-if="section.merged">{{ row.category.name }}</small></span>
                </button>
              </th>
              <td v-for="name in visible" :key="name" :class="{ numeric: isNumber(name) }">
                <template v-if="name === 'stars'">{{ formatStars(row.info?.stars) }}</template>
                <template v-else-if="name === 'updated'">{{ formatIsoDate(row.info?.pushedAt) || '—' }}</template>
                <template v-else-if="name === 'language'">{{ row.info?.language || '—' }}</template>
                <template v-else-if="name === 'mobileSupport'">
                  <MobileSupport :support="row.mobileSupport" compact />
                </template>
                <button v-else class="evidence" :class="'level-' + level(row, name)"
                  :title="row.site.name + ' · ' + name + ' · ' + evidenceLabels[level(row, name)]"
                  :aria-label="row.site.name + ' · ' + name + ' · ' + evidenceLabels[level(row, name)] + '，查看依据'"
                  @click="$emit('select', row, name)">{{ symbols[level(row, name)] }}</button>
              </td>
              <td><button class="compare" :aria-pressed="compareKeys.includes(row.key)" :title="compareKeys.includes(row.key) ? '移出对比' : '加入对比'"
                @click="$emit('compare', row.category, row.site)"><MdiIcon :path="mdiCompare" :size="17" /></button></td>
            </tr>
          </template>
          <tr v-else class="site-batch" :data-batch-key="section.id + ':' + batch.start" aria-hidden="true">
            <td :colspan="visible.length + 2" :style="{ height: estimateBatchHeight({ count: batch.sites.length, viewMode: 'matrix' }) + 'px' }"></td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { mdiChevronLeft, mdiChevronRight, mdiTableColumn, mdiCompare } from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import MobileSupport from '@/components/MobileSupport.vue'
import { formatStars } from '@/utils/catalogHelpers.js'
import { evidenceLabels } from '@/utils/capabilityPatterns.js'
import { estimateBatchHeight, readPreference, savePreference } from '@/utils/homepageHelpers.js'
import { formatIsoDate } from '@/utils/formatDate.js'

const props = defineProps({ sections: Array, width: Number, sort: String, direction: String, mounted: Function, selectedKey: String, compareKeys: Array })
const emit = defineEmits(['select', 'compare', 'sort', 'ready', 'mount-next'])
const panel = ref(null)
const storageKey = 'nav_matrix_columns_v2'
const labels = { name: '工具', stars: 'Stars', mobileSupport: '移动端支持', '多 Agent': '多 Agent', '本地部署': '本地部署', '终端工作流': '终端工作流', Bot: 'Bot', language: '开发语言', updated: '最近更新' }
const options = ['stars', 'mobileSupport', '多 Agent', '本地部署', '终端工作流', 'Bot', 'language', 'updated']
const defaults = [...options]
const symbols = ['—', '◐', '●']
const level = (row, name) => row.evidence[name]?.level || 0
const sortable = name => !['language', 'mobileSupport'].includes(name)
const isNumber = name => name === 'stars' || name === 'updated'
function sortState(name) {
  if (name !== props.sort) return undefined
  return props.direction === 'asc' ? 'ascending' : 'descending'
}
function loadColumns() {
  const saved = readPreference(storageKey, '').split(',')
  const valid = options.filter(name => saved.includes(name))
  return valid.length ? valid : [...defaults]
}
const columns = ref(loadColumns())
const page = ref(0)
const capacity = computed(() => Math.max(2, Math.floor((props.width - 281) / 105)))
const pages = computed(() => Math.ceil(columns.value.length / capacity.value))
const visible = computed(() => options.filter(name => columns.value.includes(name)).slice(page.value * capacity.value, (page.value + 1) * capacity.value))
watch(columns, value => {
  savePreference(storageKey, value.join(','))
  page.value = 0
})
watch(pages, count => { page.value = Math.min(page.value, count - 1) })
onMounted(() => emit('ready'))
</script>

<style scoped>
.matrix { min-width: 0; color: var(--color-text-body); font-size: var(--text-caption); --bar-height: 48px; }
.matrix-bar, .pagination, .legend, button, label { display: flex; align-items: center; gap: 6px; }
.matrix-bar { justify-content: space-between; background: var(--color-background-soft); position: sticky; z-index: 6; top: var(--sticky-offset); height: var(--bar-height); }
.legend { font-size: var(--text-label-sm); gap: 14px; }
.legend b { margin-right: 5px; }
button { color: inherit; background: transparent; border: none; font: inherit; cursor: pointer; padding: 0; justify-content: center; min-height: 34px; }
.pagination button, .settings button { border: 1px solid var(--color-border); background: var(--color-background); border-radius: var(--radius-md); padding-inline: 8px; }
button:disabled { opacity: .45; cursor: default; }
button:enabled:hover, [aria-pressed=true], .active { color: var(--color-accent); background: var(--color-accent-bg); }
.level-2 { color: var(--color-success); }
.level-1 { color: var(--color-warning); }
.level-0 { color: var(--color-text-meta); }
table { width: 100%; table-layout: fixed; border-spacing: 0; background: var(--color-background); border: 1px solid var(--color-border); border-radius: var(--radius-lg); }
caption { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.name-col { width: clamp(150px, 24%, 252px); }
.compare-col { width: 56px; }
thead { position: sticky; top: calc(var(--sticky-offset) + var(--bar-height)); z-index: 5; background: var(--color-background-mute); }
th, td { text-align: center; padding: 0; border-bottom: 1px solid var(--color-border); font-weight: 500; }
thead th { height: 46px; font-size: var(--text-label-sm); }
thead button { width: 100%; min-height: 46px; gap: 3px; }
thead button span { color: var(--color-text-meta); }
thead th:first-child button, .name { justify-content: flex-start; padding-left: 14px; }
.numeric { text-align: right; font-variant-numeric: tabular-nums; padding-right: 10px; }
.numeric button { justify-content: end; }
.group th { text-align: left; background: var(--color-background-soft); padding: 6px 14px; color: var(--color-heading); font-weight: 600; }
.group span, small { color: var(--color-text-meta); font-size: var(--text-label-sm); }
.group span { margin-left: 6px; }
.category-section { scroll-margin-top: calc(var(--sticky-offset) + var(--bar-height) + 46px); }
.data { height: 52px; }
.data:hover { background: var(--color-background-soft); }
.data.selected { background: var(--color-accent-bg); }
.data th { border-right: 1px solid var(--color-border); }
.data td { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.name { width: 100%; text-align: left; gap: 9px; height: 51px; padding-right: 6px; color: var(--color-heading); }
.name img { border-radius: var(--radius-sm); object-fit: contain; }
.name span, small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.name span { font-weight: 600; }
.evidence, .compare { width: 100%; height: 51px; font-size: var(--text-body-lg); }
.data :deep(.platform-support) { justify-content: center; gap: 3px; }
dialog { margin: auto; width: min(92vw, 400px); padding: 0; background: var(--color-background); color: var(--color-heading); border: 1px solid var(--color-border); border-radius: var(--radius-lg); }
dialog::backdrop { background: var(--overlay-backdrop); }
.settings { display: grid; grid-template-columns: 1fr 1fr; padding: 20px; gap: 10px; }
.settings h2 { grid-column: 1/-1; font-size: var(--text-title-md); }
.settings label { min-height: 32px; cursor: pointer; }
.settings input { accent-color: var(--color-accent); }
.settings button { grid-row: 9; }
.settings .done { background: var(--color-accent-fill); color: var(--color-on-primary); }
@media (max-width: 560px) {
  .matrix { --bar-height: 76px; }
  .matrix-bar { flex-wrap: wrap; align-content: center; gap: 2px; }
  .legend { width: 100%; justify-content: space-between; }
  .pagination { margin-left: auto; }
  .name-col { width: 37%; }
  .compare-col { width: 36px; }
  .name { padding-left: 6px; gap: 4px; }
  .name img { width: 20px; height: 20px; }
  .numeric { padding-right: 2px; font-size: var(--text-label-xs); }
  .data :deep(.platform-support) { gap: 1px; }
}
</style>
