<template>
  <div class="skill-card" :class="{ 'is-pinned': isPinned }" @click="$emit('open-drawer', site)">
    <div class="card-header">
      <div class="skill-identity">
        <div class="skill-icon-wrapper">
          <span v-if="isEmojiIcon(site.icon)" class="skill-emoji">{{ site.icon }}</span>
          <img v-else :src="site.icon || defaultIcon" :alt="site.name" class="skill-img" @error="handleImgError" />
        </div>
        <div class="skill-meta">
          <div class="skill-title-row">
            <h3 class="skill-name" v-html="highlight(site.name, highlightQuery)"></h3>
            <span class="skill-kind-badge">Skill</span>
          </div>
          <div v-if="site.ecosystem && site.ecosystem.length" class="ecosystem-badges">
            <span v-for="eco in site.ecosystem" :key="eco" class="eco-badge" :class="getEcoClass(eco)">
              {{ eco }}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        class="pin-btn"
        :class="{ active: isPinned }"
        :title="isPinned ? '取消置顶收藏' : '置顶收藏到首页'"
        @click.stop="$emit('toggle-pin', site)"
      >
        <span class="star-icon">{{ isPinned ? '★' : '☆' }}</span>
      </button>
    </div>

    <p class="skill-description" v-html="highlight(site.description, highlightQuery)"></p>

    <!-- 触发词胶囊 -->
    <div v-if="site.triggers && site.triggers.length" class="triggers-wrap">
      <span class="trigger-label">触发场景:</span>
      <span v-for="trigger in site.triggers.slice(0, 3)" :key="trigger" class="trigger-pill">
        #{{ trigger }}
      </span>
      <span v-if="site.triggers.length > 3" class="trigger-more">+{{ site.triggers.length - 3 }}</span>
    </div>

    <!-- 底部操作区 -->
    <div class="card-footer" @click.stop>
      <button
        v-if="site.installCommand"
        type="button"
        class="action-btn copy-cmd-btn"
        :class="{ copied: isCopied }"
        @click="copyCommand(site.installCommand)"
      >
        <span class="btn-icon">{{ isCopied ? '✓' : '📋' }}</span>
        <span>{{ isCopied ? '已复制命令' : '复制安装指令' }}</span>
      </button>

      <button
        type="button"
        class="action-btn view-detail-btn"
        @click="$emit('open-drawer', site)"
      >
        <span>查看规则</span>
        <span class="arrow-icon">→</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  site: {
    type: Object,
    required: true,
  },
  isPinned: {
    type: Boolean,
    default: false,
  },
  highlightQuery: {
    type: String,
    default: '',
  },
})

defineEmits(['toggle-pin', 'open-drawer'])

const isCopied = ref(false)
const defaultIcon = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%233b82f6" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>'

const isEmojiIcon = (val) => {
  if (!val) return false
  return val.length <= 4 && !val.startsWith('http') && !val.startsWith('/') && !val.startsWith('data:')
}

const handleImgError = (e) => {
  e.target.src = defaultIcon
}

const getEcoClass = (eco) => {
  const norm = eco.toLowerCase()
  if (norm.includes('claude')) return 'eco-claude'
  if (norm.includes('antigravity') || norm.includes('gemini')) return 'eco-agy'
  if (norm.includes('codex') || norm.includes('cursor')) return 'eco-codex'
  return 'eco-default'
}

const highlight = (text, query) => {
  if (!text) return ''
  if (!query || !query.trim()) return text
  const q = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const re = new RegExp(`(${q})`, 'gi')
  return text.replace(re, '<mark class="nav-mark">$1</mark>')
}

const copyCommand = async (cmd) => {
  if (!cmd) return
  try {
    await navigator.clipboard.writeText(cmd)
    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2000)
  } catch (err) {
    console.error('Failed to copy', err)
  }
}
</script>

<style scoped>
.skill-card {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.2s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.2s ease, border-color 0.2s ease;
  position: relative;
  cursor: pointer;
  user-select: none;
}

.skill-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-accent);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.skill-card:active {
  transform: scale(0.99);
}

.skill-card.is-pinned {
  border-color: rgba(234, 179, 8, 0.4);
  background: linear-gradient(180deg, rgba(234, 179, 8, 0.03) 0%, var(--color-background) 100%);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.skill-identity {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
}

.skill-icon-wrapper {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.skill-img {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.skill-meta {
  flex: 1;
  min-width: 0;
}

.skill-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.skill-name {
  margin: 0;
  font-size: 15.5px;
  font-weight: 700;
  color: var(--color-heading);
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.skill-kind-badge {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 4px;
  background: rgba(139, 92, 246, 0.12);
  color: #8b5cf6;
  font-weight: 700;
  text-transform: uppercase;
}

.ecosystem-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 4px;
}

.eco-badge {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
  font-weight: 500;
}

.eco-claude {
  background: rgba(217, 119, 6, 0.12);
  color: #d97706;
}

.eco-agy {
  background: rgba(59, 130, 246, 0.12);
  color: #3b82f6;
}

.eco-codex {
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
}

.eco-default {
  background: var(--color-background-soft);
  color: var(--color-text-meta);
}

.pin-btn {
  background: transparent;
  border: none;
  font-size: 18px;
  color: var(--color-text-subtle);
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  transition: all 0.15s ease;
  line-height: 1;
}

.pin-btn:hover {
  background: var(--color-background-soft);
  color: #eab308;
}

.pin-btn.active {
  color: #eab308;
}

.skill-description {
  margin: 0;
  font-size: 13.5px;
  color: var(--color-text-body);
  line-height: 1.55;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 42px;
}

.triggers-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
}

.trigger-label {
  color: var(--color-text-subtle);
  font-size: 11px;
}

.trigger-pill {
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  padding: 2px 7px;
  border-radius: 4px;
  font-family: monospace;
}

.trigger-more {
  color: var(--color-text-subtle);
  font-size: 11px;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: 4px;
  padding-top: 10px;
  border-top: 1px solid var(--color-border);
}

.action-btn {
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid var(--color-border);
  transition: all 0.15s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  line-height: 1.2;
}

.copy-cmd-btn {
  background: var(--color-background-soft);
  color: var(--color-heading);
}

.copy-cmd-btn:hover {
  background: var(--color-background-mute);
  border-color: var(--color-accent);
}

.copy-cmd-btn.copied {
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
  border-color: #10b981;
}

.view-detail-btn {
  background: transparent;
  color: var(--color-accent);
  border-color: transparent;
}

.view-detail-btn:hover {
  background: var(--color-background-soft);
}

.arrow-icon {
  transition: transform 0.15s ease;
}

.view-detail-btn:hover .arrow-icon {
  transform: translateX(3px);
}
</style>
