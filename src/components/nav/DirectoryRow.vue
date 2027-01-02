<template>
  <article class="directory-row" :class="{ selected }" :data-entry="row.key">
    <button class="select-row" data-select :aria-pressed="selected" :aria-label="'预览 ' + row.site.name"
      @click="$emit('select')" @keydown.enter.prevent="$emit('details')">
      <img :src="row.site.icon" alt="" loading="lazy" width="36" height="36" @error="$event.target.src = '/logo.png'" />
      <span class="identity">
        <span class="heading">
          <strong>{{ row.site.name }}</strong>
          <span v-if="row.site.tag" class="badge">{{ row.site.tag }}</span>
          <span v-else-if="row.category.id === 'featured-agents'" class="badge">旗舰</span>
          <span v-if="merged" class="category">{{ row.category.name }}</span>
        </span>
        <span class="summary"><span v-if="row.match" class="match">匹配 · {{ row.match }} </span>{{ row.site.description }}</span>
      </span>
    </button>
    <div class="metrics" @click="$emit('select')">
      <span class="stars" :title="row.info?.stars != null ? 'GitHub Stars · ' + row.info.stars : '暂无 Stars 数据'">{{ formatStars(row.info?.stars) }}</span>
      <MobileSupport compact :support="row.mobileSupport" />
      <time :datetime="row.info?.pushedAt" title="仓库最近更新">{{ formatIsoDate(row.info?.pushedAt) || '—' }}</time>
    </div>
    <div class="actions">
      <a v-if="row.homepage" :href="row.homepage" target="_blank" rel="noopener noreferrer" :title="'访问 ' + row.site.name + ' 官网'"><MdiIcon :path="mdiOpenInNew" :size="17" /></a>
      <a v-if="row.repoUrl" :href="row.repoUrl" target="_blank" rel="noopener noreferrer" :title="'打开 ' + row.site.name + ' GitHub'"><MdiIcon :path="mdiGithub" :size="18" /></a>
      <button class="pin" :title="pinned ? '取消收藏' : '加入收藏'" :aria-pressed="pinned" @click="$emit('pin')"><MdiIcon :path="pinned ? mdiStar : mdiStarOutline" :size="18" /></button>
      <button :title="compared ? '移出对比' : '加入对比'" :aria-pressed="compared" @click="$emit('compare')"><MdiIcon :path="mdiCompare" :size="17" /></button>
    </div>
  </article>
</template>

<script setup>
import { mdiOpenInNew, mdiStar, mdiStarOutline, mdiCompare, mdiGithub } from '@mdi/js'
import { formatStars } from '@/utils/catalogHelpers.js'
import { formatIsoDate } from '@/utils/formatDate.js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import MobileSupport from '@/components/MobileSupport.vue'

defineProps({ row: { type: Object, required: true }, selected: Boolean, merged: Boolean, compared: Boolean, pinned: Boolean })
defineEmits(['select', 'details', 'pin', 'compare'])
</script>

<style scoped>
.directory-row, .select-row, .actions, .metrics, .heading, .actions > * { display: flex; align-items: center; }
.directory-row { height: 64px; gap: 12px; padding: 0 12px 0 16px; border-bottom: 1px solid var(--color-border); }
.directory-row:hover { background: var(--color-background-soft); }
.directory-row.selected { background: var(--color-accent-bg); box-shadow: inset 3px 0 var(--color-accent); }
button, a, .metrics { background: none; color: inherit; border: 0; padding: 0; cursor: pointer; font: inherit; }
.select-row { flex: 1; min-width: 0; gap: 12px; text-align: left; height: 100%; }
img { border-radius: var(--radius-md); object-fit: contain; }
.identity { min-width: 0; flex: 1; }
.heading { gap: 7px; }
strong, .summary, .category, .badge { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
strong { font-weight: 600; font-size: var(--text-body-md); color: var(--color-heading); }
.selected strong, .match { color: var(--color-accent); }
.badge, .category, .summary, .metrics { font-size: var(--text-label-sm); color: var(--color-text-meta); }
.badge { flex-shrink: 0; max-width: 42%; padding: 0 5px; color: var(--color-accent); background: var(--color-accent-bg); border-radius: var(--radius-sm); }
.summary { display: block; margin-top: 2px; }
.metrics { gap: 10px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.metrics :deep(.platform-support) { gap: 4px; }
.stars, time { width: 60px; text-align: right; }
time { width: 76px; }
.stars { font-weight: 500; color: var(--color-text-body); }
.actions { justify-content: end; width: 128px; }
.actions > * { width: 32px; height: 32px; justify-content: center; border-radius: var(--radius-md); color: var(--color-text-meta); }
.actions > :hover, .actions > [aria-pressed=true] { background: var(--color-accent-bg); color: var(--color-accent); }
.actions .pin[aria-pressed=true] { color: var(--color-pin); background: var(--color-pin-bg); }
@container (max-width: 735px) {
  .directory-row { gap: 6px; padding-inline: 10px; }
  .metrics { gap: 4px; }
  time { display: none; }
}
@container (max-width: 599px) {
  .directory-row { height: 84px; display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: 44px 32px; gap: 0; align-content: center; }
  .select-row { grid-column: 1 / -1; gap: 8px; }
  .metrics { gap: 6px; }
  .stars { width: auto; }
  .actions { width: auto; }
  .actions > * { width: 36px; }
  time { display: inline; font-size: var(--text-label-xs); width: auto; }
  .metrics :deep(.platform-support) { max-width: 78px; gap: 1px; }
}
@container (max-width: 392px) { time { display: none; } }
</style>
