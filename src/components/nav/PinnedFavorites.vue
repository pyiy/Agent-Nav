<template>
  <section v-if="pinnedSites.length" class="pinned-favorites-section" aria-labelledby="pinned-title">
    <div class="pinned-header">
      <div class="pinned-title-wrapper">
        <svg class="star-icon" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
        <h2 id="pinned-title" class="pinned-title">常用置顶</h2>
        <span class="pinned-count">{{ pinnedSites.length }}</span>
      </div>
      <button
        type="button"
        class="clear-pinned-btn"
        aria-label="清空所有置顶"
        title="清空所有置顶"
        @click="$emit('clear-pinned')"
      >
        清空
      </button>
    </div>

    <div class="pinned-grid">
      <div
        v-for="item in pinnedSites"
        :key="item.key"
        class="pinned-card"
        role="button"
        tabindex="0"
        :aria-label="`查看 ${item.site.name} 详情`"
        @click="$emit('open-details', item.site, item.category)"
        @keydown.enter="handleCardActivate($event, item)"
        @keydown.space.prevent="handleCardActivate($event, item)"
      >
        <div class="pinned-card-left">
          <img
            :src="item.site.icon"
            :alt="item.site.name"
            class="pinned-icon"
            @error="handleImageError"
          />
          <div class="pinned-info">
            <h3 class="pinned-name">{{ item.site.name }}</h3>
            <span class="pinned-cat">{{ item.category?.name }}</span>
          </div>
        </div>

        <div class="pinned-card-actions" @click.stop @keydown.enter.stop @keydown.space.stop>
          <a
            :href="item.site.url"
            target="_blank"
            rel="noopener noreferrer"
            class="pinned-visit-link"
            :aria-label="`访问 ${item.site.name} 主页`"
            title="直达主页"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
          <button
            type="button"
            class="unpin-btn"
            :aria-label="`取消置顶 ${item.site.name}`"
            title="取消置顶"
            @click="$emit('remove-pin', item.key)"
          >
            <MdiIcon :path="mdiClose" :size="13" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { mdiClose } from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'

defineProps({
  pinnedSites: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['open-details', 'remove-pin', 'clear-pinned'])

const handleCardActivate = (event, item) => {
  if (event.target !== event.currentTarget) return
  emit('open-details', item.site, item.category)
}

const handleImageError = (e) => {
  e.target.src = '/logo.png'
}
</script>

<style scoped>
.pinned-favorites-section {
  margin-bottom: 24px;
  padding: 16px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-pin-border);
  border-radius: 14px;
  box-shadow: var(--shadow-card);
}

.pinned-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.pinned-title-wrapper {
  display: flex;
  align-items: center;
  gap: 6px;
}

.star-icon {
  font-size: 15px;
  fill: var(--color-pin-fill);
}

.pinned-title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--color-heading);
}

.pinned-count {
  font-size: 11px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 10px;
  background: var(--color-pin-bg);
  color: var(--color-pin);
}

.clear-pinned-btn {
  background: transparent;
  border: none;
  font-size: 12px;
  color: var(--color-text-subtle);
  cursor: pointer;
}

.clear-pinned-btn:hover {
  color: var(--color-danger);
}

.pinned-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px;
}

.pinned-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.pinned-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-border-hover);
  box-shadow: var(--shadow-card);
}

.pinned-card:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.pinned-card-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.pinned-icon {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  object-fit: contain;
  flex-shrink: 0;
}

.pinned-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.pinned-name {
  margin: 0;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-heading);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pinned-cat {
  font-size: 11px;
  color: var(--color-text-subtle);
}

.pinned-card-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.pinned-visit-link,
.unpin-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  font-size: 12px;
  color: var(--color-text-meta);
  text-decoration: none;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.12s ease;
}

.pinned-visit-link:hover {
  background: var(--color-background-mute);
  color: var(--color-accent);
}

.unpin-btn:hover {
  background: var(--color-danger-bg);
  color: var(--color-danger);
}

@media (max-width: 640px) {
  .pinned-favorites-section {
    padding: 12px;
    margin-bottom: 16px;
  }
  .pinned-grid {
    grid-template-columns: 1fr;
    gap: 8px;
  }
}
</style>
