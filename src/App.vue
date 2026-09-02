<script setup>
import { RouterView } from 'vue-router'
import GlobalCommandPalette from '@/components/common/GlobalCommandPalette.vue'
</script>

<template>
  <RouterView />
  <!-- 全局 Cmd+K 指令搜索面板 -->
  <GlobalCommandPalette />
</template>

<style>
/* App root container */
#app {
  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 0;
}
</style>
