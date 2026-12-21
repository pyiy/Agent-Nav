<template>
  <div
    v-if="supportedPlatforms.length"
    class="platform-support"
    :class="{ 'is-compact': compact }"
    :aria-label="summaryLabel"
  >
    <span
      v-for="platform in supportedPlatforms"
      :key="platform.id"
      class="platform-support-item"
      :title="platform.label + '：检测到支持'"
    >
      <MdiIcon :path="platform.path" :size="compact ? 14 : 15" />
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
import MdiIcon from '@/components/common/MdiIcon.vue'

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
const supportedPlatforms = computed(() => platformDefinitions
  .filter((platform) => supportedPlatformIds.value.has(platform.id)))
const supportedLabels = computed(() => supportedPlatforms.value.map((platform) => platform.label))

const summaryLabel = computed(() => supportedLabels.value.length
  ? '检测到支持：' + supportedLabels.value.join('、')
  : '尚未检测到明确支持的平台')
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
  border: 1px solid var(--color-chip-border);
  border-radius: 5px;
  background: var(--color-chip-surface);
  color: var(--color-chip-text);
  font-size: 12px;
  line-height: 1;
}

.platform-support-item .mdi-icon {
  flex: 0 0 auto;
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
  border-color: var(--color-chip-compact-border);
  border-radius: 4px;
  background: var(--color-chip-compact-bg);
}

.is-compact .platform-support-item .mdi-icon {
  width: 14px;
  height: 14px;
}
</style>
