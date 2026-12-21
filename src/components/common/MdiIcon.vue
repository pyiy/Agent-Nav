<template>
  <svg
    class="mdi-icon"
    :viewBox="viewBox"
    :width="size"
    :height="size"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path :d="path" />
  </svg>
</template>

<script setup>
/**
 * MdiIcon — 全站统一图标组件（design.md Components 节）。
 * 路径来自 @mdi/js（tree-shaking 友好），渲染为继承 currentColor 的 SVG，
 * 保证 Windows / macOS / Android / iOS 上渲染完全一致。
 * 所有界面图标（筛选、操作按钮、章节标题、命令面板）一律使用本组件，
 * 禁止在模板中直接写 emoji 作为图标（数据源提供的 emoji 图标除外）。
 */
defineProps({
  path: {
    type: String,
    required: true,
  },
  size: {
    type: [Number, String],
    default: 16,
  },
  viewBox: {
    type: String,
    default: '0 0 24 24',
  },
})
</script>

<style scoped>
.mdi-icon {
  display: inline-block;
  flex-shrink: 0;
  vertical-align: -0.125em;
  pointer-events: none;
}
</style>
