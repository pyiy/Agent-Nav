<template>
  <span class="mobile-support" :class="{ 'is-compact': compact }" :aria-label="summaryLabel">
    <span v-for="item in visibleItems" :key="item.id" class="mobile-support-item" :title="item.title">
      <MdiIcon :path="item.path" :size="compact ? 15 : 16" />
      <span v-if="!compact">{{ item.label }}</span>
    </span>
    <span v-if="!visibleItems.length" class="mobile-support-empty" title="暂无移动端支持资料">—</span>
  </span>
</template>

<script setup>
import { computed } from 'vue'
import { mdiAndroid, mdiAppleIos, mdiCellphoneLink } from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'

const props = defineProps({
  support: { type: Object, default: () => ({}) },
  compact: { type: Boolean, default: false },
})

const definitions = [
  { id: 'ios', label: 'iOS', path: mdiAppleIos },
  { id: 'android', label: 'Android', path: mdiAndroid },
  { id: 'remoteControl', label: '手机远控', path: mdiCellphoneLink },
]

const visibleItems = computed(() => definitions
  .map((definition) => {
    const value = props.support?.[definition.id] || {}
    const evidence = Array.isArray(value.evidence) && value.evidence.length ? ' · ' + value.evidence.join('；') : ''
    const status = value.status || 'unknown'
    return {
      ...definition,
      status,
      title: definition.label + '：' + (status === 'supported' ? '支持' : status === 'unsupported' ? '不支持' : '暂无资料') + evidence,
    }
  })
  .filter((item) => item.status === 'supported'))

const summaryLabel = computed(() => visibleItems.value.length
  ? '移动端支持：' + visibleItems.value.map(item => item.label).join('、')
  : '暂无移动端支持资料')
</script>

<style scoped>
.mobile-support { display: inline-flex; align-items: center; gap: 4px; min-width: 0; }
.mobile-support-item { display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-height: 26px; padding: 0 6px; border: 1px solid var(--color-chip-border); border-radius: var(--radius-sm); background: var(--color-chip-surface); color: var(--color-chip-text); font-size: var(--text-label-xs); white-space: nowrap; }
.mobile-support-item.status-supported { color: var(--color-accent); }
.mobile-support.is-compact { gap: 3px; }
.is-compact .mobile-support-item { width: 23px; height: 23px; padding: 0; border-radius: var(--radius-sm); }
.mobile-support-empty { color: var(--color-text-meta); }
</style>
