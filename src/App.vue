<script setup>
import { nextTick, onMounted, onUnmounted, shallowRef } from 'vue'
import { RouterView } from 'vue-router'

// Register the lightweight trigger immediately; only download the palette (and
// Skills/MCP seeds) on first use. Replay that first open after the async mount.
const paletteComponent = shallowRef(null)
const paletteRef = shallowRef(null)
let paletteLoadPromise = null
let disposed = false

const isAppLocked = () => document.documentElement.dataset.appLocked === 'true' ||
  Boolean(document.querySelector('[data-lock-overlay="true"], .lock-container'))

const openPalette = async () => {
  if (isAppLocked()) return
  try {
    if (!paletteComponent.value) {
      paletteLoadPromise ||= import('@/components/common/GlobalCommandPalette.vue')
      const module = await paletteLoadPromise
      if (disposed || isAppLocked()) return
      paletteComponent.value = module.default
    }
    await nextTick()
    if (!disposed && !isAppLocked()) paletteRef.value?.open()
  } catch (error) {
    paletteLoadPromise = null
    console.error('无法加载全局搜索，请重试', error)
  }
}

const handlePaletteKey = (event) => {
  if (event.repeat || event.isComposing) return
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    if (paletteRef.value?.isOpen) paletteRef.value.close()
    else void openPalette()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handlePaletteKey)
  window.addEventListener('open-command-palette', openPalette)
})

onUnmounted(() => {
  disposed = true
  window.removeEventListener('keydown', handlePaletteKey)
  window.removeEventListener('open-command-palette', openPalette)
})
</script>

<template>
  <!-- 键盘用户可跳过重复的侧边栏/顶栏，直达内容区 -->
  <a class="skip-link" href="#main-content">跳到主要内容</a>
  <RouterView />
  <!-- 全局 Cmd+K 指令搜索面板 -->
  <component :is="paletteComponent" v-if="paletteComponent" ref="paletteRef" />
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
