<template>
  <div class="mcp-card" :class="{ 'is-pinned': isPinned }">
    <!-- Header -->
    <div class="card-header">
      <div class="mcp-identity">
        <div class="mcp-icon-wrapper">
          <span v-if="isEmojiIcon(site.icon)" class="mcp-emoji">{{ site.icon }}</span>
          <img v-else :src="site.icon || defaultIcon" :alt="site.name" class="mcp-img" @error="handleImgError" />
        </div>
        <div class="mcp-meta">
          <div class="mcp-title-row">
            <h3 class="mcp-name" v-html="highlight(site.name, highlightQuery)"></h3>
            <span class="mcp-status-dot" title="标准 MCP 协议支持">
              <span class="dot-inner"></span>
              MCP
            </span>
          </div>
          <div class="mcp-pills-row">
            <span class="proto-badge" :class="getProtoClass(site.protocol)">
              {{ site.protocol || 'stdio' }}
            </span>
            <span v-if="site.toolsCount" class="count-badge">
              ⚡ {{ site.toolsCount }} Tools
            </span>
            <span v-if="site.runtime" class="runtime-badge">
              {{ site.runtime }}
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

    <!-- 简介 -->
    <p class="mcp-description" v-html="highlight(site.description, highlightQuery)"></p>

    <!-- 配置生成器代码块 -->
    <div class="config-snippet-box">
      <div class="snippet-header">
        <div class="client-tabs">
          <button
            type="button"
            class="tab-btn"
            :class="{ active: activeClient === 'claude' }"
            @click="activeClient = 'claude'"
          >
            Claude
          </button>
          <button
            type="button"
            class="tab-btn"
            :class="{ active: activeClient === 'antigravity' }"
            @click="activeClient = 'antigravity'"
          >
            Antigravity
          </button>
          <button
            type="button"
            class="tab-btn"
            :class="{ active: activeClient === 'cursor' }"
            @click="activeClient = 'cursor'"
          >
            Cursor
          </button>
        </div>

        <button
          type="button"
          class="toggle-expand-btn"
          @click="isExpanded = !isExpanded"
          :title="isExpanded ? '收起配置' : '展开配置'"
        >
          {{ isExpanded ? '收起 ▴' : '展开 ▾' }}
        </button>
      </div>

      <div v-show="isExpanded" class="snippet-body">
        <pre class="json-code"><code>{{ activeConfigJson }}</code></pre>
      </div>
    </div>

    <!-- 底部操作栏 -->
    <div class="card-footer">
      <div class="footer-left">
        <a v-if="site.url" :href="site.url" target="_blank" rel="noopener noreferrer" class="link-doc">
          <span>文档</span>
          <span class="ext-arrow">↗</span>
        </a>
        <a
          v-if="site.githubRepo"
          :href="`https://github.com/${site.githubRepo}`"
          target="_blank"
          rel="noopener noreferrer"
          class="link-repo"
        >
          <span>GitHub</span>
          <span class="ext-arrow">↗</span>
        </a>
      </div>

      <button
        type="button"
        class="copy-config-btn"
        :class="{ copied: isCopied }"
        @click="copyConfigJson"
      >
        <span class="btn-icon">{{ isCopied ? '✓' : '📋' }}</span>
        <span>{{ isCopied ? '已复制 JSON' : '一键复制配置' }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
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

defineEmits(['toggle-pin'])

const activeClient = ref('claude')
const isExpanded = ref(true)
const isCopied = ref(false)

const defaultIcon = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%238b5cf6" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 8 6 4-6 4"/></svg>'

const isEmojiIcon = (val) => {
  if (!val) return false
  return val.length <= 4 && !val.startsWith('http') && !val.startsWith('/') && !val.startsWith('data:')
}

const handleImgError = (e) => {
  e.target.src = defaultIcon
}

const getProtoClass = (proto) => {
  const norm = (proto || '').toLowerCase()
  if (norm.includes('sse')) return 'proto-sse'
  if (norm.includes('http')) return 'proto-http'
  return 'proto-stdio'
}

const activeConfigJson = computed(() => {
  const configs = props.site.configs || {}
  const target = configs[activeClient.value]
  if (target) {
    return JSON.stringify(target, null, 2)
  }
  // 默认智能构造
  const serverKey = (props.site.name || 'mcp_server').toLowerCase().replace(/[^a-z0-9]/g, '_')
  const defaultObj = {
    [serverKey]: {
      command: props.site.runtime === 'Python' ? 'uvx' : 'npx',
      args: ['-y', `@modelcontextprotocol/server-${serverKey}`],
    },
  }
  return JSON.stringify(defaultObj, null, 2)
})

const highlight = (text, query) => {
  if (!text) return ''
  if (!query || !query.trim()) return text
  const q = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const re = new RegExp(`(${q})`, 'gi')
  return text.replace(re, '<mark class="nav-mark">$1</mark>')
}

const copyConfigJson = async () => {
  try {
    await navigator.clipboard.writeText(activeConfigJson.value)
    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2000)
  } catch (err) {
    console.error('Copy failed', err)
  }
}
</script>

<style scoped>
.mcp-card {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.2s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.2s ease, border-color 0.2s ease;
  position: relative;
}

.mcp-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-accent);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.mcp-card.is-pinned {
  border-color: rgba(234, 179, 8, 0.4);
  background: linear-gradient(180deg, rgba(234, 179, 8, 0.03) 0%, var(--color-background) 100%);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.mcp-identity {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
}

.mcp-icon-wrapper {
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

.mcp-img {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.mcp-meta {
  flex: 1;
  min-width: 0;
}

.mcp-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.mcp-name {
  margin: 0;
  font-size: 15.5px;
  font-weight: 700;
  color: var(--color-heading);
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mcp-status-dot {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  font-weight: 700;
  color: #10b981;
  background: rgba(16, 185, 129, 0.1);
  padding: 1px 6px;
  border-radius: 4px;
}

.dot-inner {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
}

.mcp-pills-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  margin-top: 4px;
}

.proto-badge {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
  font-family: monospace;
  font-weight: 600;
}

.proto-stdio {
  background: rgba(99, 102, 241, 0.12);
  color: #6366f1;
}

.proto-sse {
  background: rgba(236, 72, 153, 0.12);
  color: #ec4899;
}

.proto-http {
  background: rgba(14, 165, 233, 0.12);
  color: #0ea5e9;
}

.count-badge, .runtime-badge {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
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

.mcp-description {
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

/* 代码配置块 */
.config-snippet-box {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  overflow: hidden;
}

.snippet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 10px;
  background: rgba(0, 0, 0, 0.03);
  border-bottom: 1px solid var(--color-border);
}

:global(.dark) .snippet-header {
  background: rgba(255, 255, 255, 0.03);
}

.client-tabs {
  display: flex;
  gap: 4px;
}

.tab-btn {
  background: transparent;
  border: none;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--color-text-meta);
  padding: 3px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.tab-btn:hover {
  color: var(--color-heading);
}

.tab-btn.active {
  background: var(--color-background);
  color: var(--color-accent);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.toggle-expand-btn {
  background: transparent;
  border: none;
  font-size: 11.5px;
  color: var(--color-text-subtle);
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
}

.toggle-expand-btn:hover {
  color: var(--color-heading);
}

.snippet-body {
  padding: 8px 10px;
  max-height: 120px;
  overflow-y: auto;
}

.json-code {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--color-heading);
}

/* 底部操作区 */
.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: 4px;
  padding-top: 10px;
  border-top: 1px solid var(--color-border);
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.link-doc, .link-repo {
  font-size: 12.5px;
  color: var(--color-text-meta);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  transition: color 0.15s ease;
}

.link-doc:hover, .link-repo:hover {
  color: var(--color-accent);
}

.ext-arrow {
  font-size: 11px;
}

.copy-config-btn {
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid var(--color-border);
  background: var(--color-accent-fill);
  color: white;
  transition: all 0.15s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  line-height: 1.2;
}

.copy-config-btn:hover {
  opacity: 0.9;
}

.copy-config-btn.copied {
  background: #10b981;
  border-color: #10b981;
}
</style>
