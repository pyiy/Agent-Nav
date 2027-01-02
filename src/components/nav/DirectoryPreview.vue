<template>
  <component :is="inline ? 'aside' : 'dialog'" ref="panel" :class="['preview', { inline }]"
    :aria-label="row.site.name + ' 预览'" @cancel.prevent="close" @click.self="!inline && close()">
    <div class="sheet">
      <header>
        <img :src="row.site.icon" width="44" height="44" alt="" @error="$event.target.src = '/logo.png'" />
        <div>
          <h2>{{ row.site.name }}</h2>
          <span>{{ row.category.name }} {{ row.site.tag }}</span>
        </div>
        <button class="close" title="关闭预览" @click="close"><MdiIcon :path="mdiClose" :size="18" /></button>
      </header>
      <p>{{ row.site.description }}</p>
      <section v-if="activeColumn" class="evidence" aria-live="polite">
        <h3>{{ activeColumn }} · {{ evidenceLabels[current?.level || 0] }}</h3>
        <template v-if="current?.text">
          <p>{{ current.text }}</p>
          <small>{{ current.label }} · 匹配「{{ current.keyword }}」</small>
        </template>
        <p v-else-if="!current">现有项目资料中暂无相关记录。</p>
        <p v-else-if="loading">正在读取仓库资料…</p>
        <button v-else-if="error" @click="fetchRepositoryCatalog">资料加载失败，重试</button>
        <p v-else>此条线索来自历史索引，暂缺原文。</p>
      </section>
      <dl>
        <div><dt>GitHub Stars</dt><dd>{{ formatStars(row.info?.stars) }}</dd></div>
        <div><dt>最近更新</dt><dd>{{ formatIsoDate(row.info?.pushedAt) || '—' }}</dd></div>
        <div><dt>开发语言</dt><dd>{{ row.info?.language || '—' }}</dd></div>
        <div><dt>支持平台</dt><dd><PlatformSupport v-if="row.platforms.length" compact :platforms="row.platforms" /><span v-else>暂无资料</span></dd></div>
      </dl>
      <button class="primary" @click="$emit('details')">查看完整详情 <MdiIcon :path="mdiArrowRight" :size="17" /></button>
      <nav aria-label="项目链接">
        <a v-if="row.homepage" :href="row.homepage" target="_blank" rel="noopener noreferrer"><MdiIcon :path="mdiOpenInNew" :size="15" /> 官网</a>
        <a v-if="row.repoUrl" :href="row.repoUrl" target="_blank" rel="noopener noreferrer"><MdiIcon :path="mdiGithub" :size="16" /> GitHub</a>
      </nav>
      <div class="actions">
        <button :aria-pressed="pinned" @click="$emit('pin')"><MdiIcon :path="pinned ? mdiStar : mdiStarOutline" :size="16" />{{ pinned ? '已收藏' : '收藏' }}</button>
        <button :aria-pressed="compared" @click="$emit('compare')"><MdiIcon :path="mdiCompare" :size="16" />{{ compared ? '移出对比' : '加入对比' }}</button>
      </div>
      <p v-if="!inline && notice" role="status">{{ notice }}</p>
      <section v-if="Object.keys(row.evidence).length">
        <h3>能力依据</h3>
        <div class="tags">
          <button v-for="(item, name) in row.evidence" :key="name" :aria-pressed="activeColumn === name"
            :title="evidenceLabels[item.level]" @click="showEvidence(name)">
            <span :class="item.level === 2 ? 'direct' : 'related'">{{ item.level === 2 ? '●' : '◐' }}</span>{{ name }}
          </button>
        </div>
      </section>
      <section v-if="row.site.features?.length">
        <h3>功能亮点</h3>
        <ul><li v-for="feature in row.site.features" :key="feature">{{ feature }}</li></ul>
      </section>
    </div>
  </component>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { mdiClose, mdiStar, mdiStarOutline, mdiArrowRight, mdiOpenInNew, mdiGithub, mdiCompare } from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import PlatformSupport from '@/components/PlatformSupport.vue'
import { formatStars } from '@/utils/catalogHelpers.js'
import { formatIsoDate } from '@/utils/formatDate.js'
import { capabilityEvidence, evidenceLabels } from '@/utils/capabilityPatterns.js'
import { useRepositoryCatalog } from '@/apis/useRepositoryCatalog.js'

const props = defineProps({ row: { type: Object, required: true }, inline: Boolean, notice: String, column: String, compared: Boolean, pinned: Boolean })
const emit = defineEmits(['pin', 'compare', 'details', 'close'])
const panel = ref(null)
const activeColumn = ref('')
const { fetchRepositoryCatalog, getRepositoryRecord, isCatalogLoaded, loading, error } = useRepositoryCatalog()
const current = computed(() => {
  const item = props.row.evidence[activeColumn.value]
  if (!item || item.text || !isCatalogLoaded.value) return item
  const full = getRepositoryRecord(props.row.repoUrl)
  return full ? capabilityEvidence(props.row.site, full)[activeColumn.value] || item : item
})
function showEvidence(name) {
  activeColumn.value = name
  if (current.value && !current.value.text && props.row.repoUrl) fetchRepositoryCatalog()
  panel.value?.scrollTo({ top: 0 })
}
watch(() => [props.row.key, props.column], () => showEvidence(props.column), { immediate: true })
function close() {
  if (!props.inline) panel.value.close()
  emit('close')
}
onMounted(() => {
  if (!props.inline) panel.value.showModal()
})
onBeforeUnmount(() => {
  if (panel.value.open) panel.value.close()
})
</script>

<style scoped>
.preview {
  color: var(--color-heading);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: auto;
  overscroll-behavior: contain;
  padding: 0;
  font-size: var(--text-caption);
  overflow-wrap: anywhere;
}
.inline { position: sticky; top: calc(var(--sticky-offset) + 8px); margin-top: 44px; max-height: calc(100dvh - 96px - var(--sticky-offset) - var(--compare-drawer-clearance)); }
dialog { width: 390px; max-width: 100%; max-height: 100dvh; height: 100dvh; margin: 0 0 0 auto; box-shadow: var(--shadow-elevated); }
dialog::backdrop { background: var(--overlay-backdrop); }
.sheet { padding: 18px; min-height: 100%; }
header, nav, .actions, .tags, a, button { display: flex; align-items: center; gap: 8px; }
header { gap: 12px; }
header img { object-fit: contain; border-radius: var(--radius-md); }
h2, h3, dd { font-weight: 600; }
h2 { font-size: var(--text-title-md); line-height: 1.25; }
header span, dt, small { color: var(--color-text-meta); font-size: var(--text-label-sm); }
p, ul { color: var(--color-text-body); margin-block: 12px; line-height: 1.6; }
dl { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 12px; }
dl div { padding: 8px; background: var(--color-background-soft); border-radius: var(--radius-md); }
dd { font-variant-numeric: tabular-nums; }
a, button { justify-content: center; background: transparent; border: 1px solid var(--color-border); color: var(--color-heading); border-radius: var(--radius-md); min-height: 34px; padding: 0 8px; font: inherit; text-decoration: none; cursor: pointer; }
.close { margin-left: auto; align-self: flex-start; border: none; }
button:hover, a:hover, [aria-pressed=true] { color: var(--color-accent); background: var(--color-accent-bg); }
button.primary { background: var(--color-accent-fill); color: var(--color-on-primary); width: 100%; height: 40px; font-weight: 600; }
nav, .actions, .tags { margin-top: 8px; }
nav a, .actions button { flex: 1; }
section { margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--color-border); }
.tags { flex-wrap: wrap; gap: 6px; }
.tags button { min-height: 28px; font-size: var(--text-label-sm); gap: 5px; }
.direct { color: var(--color-success); }
.related { color: var(--color-warning); }
.evidence { padding: 10px; margin: 12px 0; background: var(--color-accent-bg); border: 1px solid var(--color-accent-border); border-radius: var(--radius-md); }
.evidence p { margin: 4px 0; }
ul { padding-left: 16px; }
li + li { margin-top: 8px; }
@media (max-width: 640px) {
  dialog { width: 100%; height: auto; max-height: 85dvh; margin: auto 0 0; border-radius: var(--radius-lg) var(--radius-lg) 0 0; }
  .sheet { padding-bottom: calc(18px + env(safe-area-inset-bottom)); }
}
</style>
