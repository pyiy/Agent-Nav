<script setup>
import { RouterView } from 'vue-router'
import GlobalCommandPalette from '@/components/common/GlobalCommandPalette.vue'
</script>

<template>
  <!-- 键盘用户可跳过重复的侧边栏/顶栏，直达内容区 -->
  <a class="skip-link" href="#main-content">跳到主要内容</a>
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
