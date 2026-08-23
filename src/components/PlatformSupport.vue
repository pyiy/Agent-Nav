<template>
  <div
    class="platform-support"
    :class="{ 'is-compact': compact }"
    :aria-label="summaryLabel"
  >
    <span
      v-for="platform in platformDefinitions"
      :key="platform.id"
      class="platform-support-item"
      :class="{ 'is-supported': supportedPlatformIds.has(platform.id) }"
      :title="getPlatformTitle(platform)"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path :d="platform.path" />
      </svg>
      <span v-if="!compact">{{ platform.label }}</span>
    </span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import {
  mdiAndroid,
  mdiApple,
  mdiAppleIos,
  mdiMicrosoftWindows,
  mdiWeb,
} from '@mdi/js'

const props = defineProps({
  platforms: {
    type: Array,
    default: () => [],
  },
  compact: {
    type: Boolean,
    default: false,
  },
})

const platformDefinitions = [
  { id: 'windows', label: 'Windows', path: mdiMicrosoftWindows },
  { id: 'macos', label: 'macOS', path: mdiApple },
  { id: 'android', label: 'Android', path: mdiAndroid },
  { id: 'ios', label: 'iOS', path: mdiAppleIos },
  { id: 'web', label: 'Web', path: mdiWeb },
]

const supportedPlatformIds = computed(() => new Set(props.platforms))
const supportedLabels = computed(() => platformDefinitions
  .filter((platform) => supportedPlatformIds.value.has(platform.id))
  .map((platform) => platform.label))

const summaryLabel = computed(() => supportedLabels.value.length
  ? '检测到支持：' + supportedLabels.value.join('、')
  : '尚未检测到明确支持的平台')

const getPlatformTitle = (platform) => supportedPlatformIds.value.has(platform.id)
  ? platform.label + '：检测到支持'
  : platform.label + '：未检测到明确支持'
</script>

<style scoped>
.platform-support {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
}

.platform-support-item {
  display: inline-flex;
  min-height: 28px;
  align-items: center;
  gap: 5px;
  padding: 0 8px;
  border: 1px solid #dfe4e8;
  border-radius: 5px;
  color: #a8afb7;
  font-size: 12px;
  line-height: 1;
}

.platform-support-item svg {
  width: 15px;
  height: 15px;
  flex: 0 0 auto;
  fill: currentColor;
}

.platform-support-item.is-supported {
  border-color: #cad7e5;
  background: #f3f7fa;
  color: #263746;
}

.platform-support.is-compact {
  flex-wrap: nowrap;
  gap: 3px;
}

.is-compact .platform-support-item {
  width: 21px;
  min-height: 21px;
  justify-content: center;
  padding: 0;
  border-color: transparent;
  border-radius: 4px;
}

.is-compact .platform-support-item svg {
  width: 14px;
  height: 14px;
}

.is-compact .platform-support-item.is-supported {
  border-color: #dbe3ea;
  background: #f0f4f7;
}

:global(.dark) .platform-support-item {
  border-color: #31373d;
  color: #606870;
}

:global(.dark) .platform-support-item.is-supported {
  border-color: #3b4650;
  background: #20262b;
  color: #d4dce3;
}
</style>
