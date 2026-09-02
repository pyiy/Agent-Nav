<template>
  <teleport to="body">
    <div v-if="visible" class="showcase-backdrop" @click="handleBackdropClick">
      <div class="showcase-modal" @click.stop>
        <!-- Modal Header -->
        <div class="modal-header">
          <div class="header-title-box">
            <div class="title-icon-badge">🔌</div>
            <div>
              <h2 class="modal-title">精选 MCP Servers 协议市场</h2>
              <p class="modal-subtitle">Model Context Protocol 标准服务，赋能智能体直连数据库、本地文件与外部 API</p>
            </div>
          </div>
          <button type="button" class="close-modal-btn" @click="$emit('close')">✕</button>
        </div>

        <!-- Modal Body (左右分栏工作台) -->
        <div class="modal-body-split">
          <!-- 左栏：MCP 列表与筛选 (40%) -->
          <div class="left-pane">
            <!-- 搜索与协议过滤 -->
            <div class="pane-controls">
              <div class="search-box">
                <span class="search-icon">🔍</span>
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="搜索 MCP 服务名称、Tools 或关键词..."
                  class="search-input"
                />
                <button v-if="searchQuery" class="clear-search" @click="searchQuery = ''">✕</button>
              </div>

              <!-- 协议筛选胶囊 -->
              <div class="eco-filter-pills">
                <button
                  v-for="proto in protocolOptions"
                  :key="proto.id"
                  type="button"
                  class="eco-pill"
                  :class="{ 'is-active': activeProtocol === proto.id }"
                  @click="activeProtocol = proto.id"
                >
                  {{ proto.label }}
                </button>
              </div>
            </div>

            <!-- MCP 服务微卡片列表 -->
            <div class="skills-list-scroll">
              <div
                v-for="mcp in filteredMcps"
                :key="mcp.id"
                class="skill-bento-item"
                :class="{ 'is-selected': selectedMcp?.id === mcp.id }"
                @click="selectedMcp = mcp"
              >
                <div class="bento-item-header">
                  <span class="bento-icon">{{ mcp.icon }}</span>
                  <div class="bento-titles">
                    <h4 class="bento-name">{{ mcp.name }}</h4>
                    <div class="mcp-badges">
                      <span class="status-indicator-dot" title="Ready">●</span>
                      <span class="mini-proto-tag">{{ mcp.protocol || 'stdio' }}</span>
                      <span v-if="mcp.toolsCount" class="mini-tools-tag">{{ mcp.toolsCount }} Tools</span>
                    </div>
                  </div>
                </div>
                <p class="bento-desc">{{ mcp.description }}</p>
                <div class="mcp-item-footer">
                  <span class="runtime-badge">Runtime: {{ mcp.runtime || 'Node.js' }}</span>
                </div>
              </div>

              <div v-if="!filteredMcps.length" class="no-skills-hint">
                <span>未找到匹配的 MCP 服务</span>
              </div>
            </div>
          </div>

          <!-- 右栏：选中的 MCP 服务与 JSON 配置生成器 (60%) -->
          <div class="right-pane">
            <template v-if="selectedMcp">
              <div class="detail-header-card">
                <div class="detail-identity">
                  <span class="detail-big-icon">{{ selectedMcp.icon }}</span>
                  <div class="detail-identity-text">
                    <div class="detail-title-row">
                      <h3 class="detail-name">{{ selectedMcp.name }}</h3>
                      <span class="detail-badge-mcp">{{ selectedMcp.protocol || 'stdio' }}</span>
                      <span class="detail-badge-tools">{{ selectedMcp.toolsCount || 5 }} Tools</span>
                    </div>
                    <p class="detail-desc">{{ selectedMcp.description }}</p>
                  </div>
                </div>

                <div class="detail-meta-tags">
                  <div class="meta-block">
                    <span class="meta-label">运行环境:</span>
                    <span class="tag-runtime">{{ selectedMcp.runtime || 'Node.js / npx' }}</span>
                  </div>
                </div>
              </div>

              <!-- 客户端切换与 JSON 配置生成器 -->
              <div class="section-card flex-1-card">
                <div class="client-tabs-bar">
                  <div class="client-tabs" role="tablist">
                    <button
                      type="button"
                      class="client-tab-btn"
                      :class="{ 'is-active': activeClient === 'claude' }"
                      @click="activeClient = 'claude'"
                    >
                      <span>Claude Desktop</span>
                    </button>
                    <button
                      type="button"
                      class="client-tab-btn"
                      :class="{ 'is-active': activeClient === 'antigravity' }"
                      @click="activeClient = 'antigravity'"
                    >
                      <span>Antigravity / AGY</span>
                    </button>
                    <button
                      type="button"
                      class="client-tab-btn"
                      :class="{ 'is-active': activeClient === 'cursor' }"
                      @click="activeClient = 'cursor'"
                    >
                      <span>Cursor IDE</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    class="btn-copy-small"
                    @click="copyConfig"
                  >
                    {{ copied ? '✓ 已复制 JSON' : '📋 一键复制配置' }}
                  </button>
                </div>

                <div class="config-code-box">
                  <pre><code>{{ currentClientConfigJson }}</code></pre>
                </div>

                <div class="config-tips">
                  <span class="tips-icon">💡</span>
                  <span class="tips-text">
                    直接复制上述 JSON 粘贴至您的 <code>{{ activeClientConfigFileName }}</code> 中，即可无缝启用该 MCP 服务。
                  </span>
                </div>
              </div>

              <!-- 底部操作与外链 -->
              <div class="detail-footer-bar">
                <div class="links-group">
                  <a
                    v-if="selectedMcp.githubRepo"
                    :href="`https://github.com/${selectedMcp.githubRepo}`"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="link-btn"
                  >
                    <span>🐙 GitHub 源码</span>
                    <span>↗</span>
                  </a>
                  <a
                    v-if="selectedMcp.url"
                    :href="selectedMcp.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="link-btn"
                  >
                    <span>🌐 官方文档</span>
                    <span>↗</span>
                  </a>
                </div>

                <button
                  type="button"
                  class="btn-primary-action-mcp"
                  @click="copyConfig"
                >
                  {{ copied ? '✓ JSON 配置已复制' : '复制即用型配置 JSON' }}
                </button>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import { mcpCategories } from '@/mock/skills_and_mcp_seeds.js'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const allMcps = computed(() => {
  return mcpCategories.flatMap((cat) => cat.sites || [])
})

const searchQuery = ref('')
const activeProtocol = ref('all')
const activeClient = ref('claude')
const selectedMcp = ref(null)
const copied = ref(false)

const protocolOptions = [
  { id: 'all', label: '全部协议' },
  { id: 'stdio', label: 'stdio (本地进程)' },
  { id: 'sse', label: 'SSE (网络流)' },
]

const filteredMcps = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const proto = activeProtocol.value.toLowerCase()

  return allMcps.value.filter((mcp) => {
    // 协议过滤
    if (proto !== 'all') {
      if ((mcp.protocol || 'stdio').toLowerCase() !== proto) return false
    }

    // 搜索过滤
    if (!query) return true
    const text = [
      mcp.name,
      mcp.description,
      mcp.protocol,
      mcp.runtime,
    ].join(' ').toLowerCase()

    return text.includes(query)
  })
})

// 默认选中第一个
watch(
  [filteredMcps, () => props.visible],
  ([mcps, isVis]) => {
    if (isVis && mcps.length && (!selectedMcp.value || !mcps.some((m) => m.id === selectedMcp.value.id))) {
      selectedMcp.value = mcps[0]
    }
  },
  { immediate: true }
)

const currentClientConfigJson = computed(() => {
  if (!selectedMcp.value?.configs) {
    return JSON.stringify(
      {
        mcpServers: {
          [selectedMcp.value?.id || 'mcp-server']: {
            command: 'npx',
            args: ['-y', selectedMcp.value?.name || '@modelcontextprotocol/server'],
          },
        },
      },
      null,
      2
    )
  }
  const config = selectedMcp.value.configs[activeClient.value] || selectedMcp.value.configs.claude
  return JSON.stringify(config, null, 2)
})

const activeClientConfigFileName = computed(() => {
  switch (activeClient.value) {
    case 'claude':
      return 'claude_desktop_config.json'
    case 'antigravity':
      return 'antigravity.mcp.json'
    case 'cursor':
      return '.cursor/mcp.json'
    default:
      return 'mcp_config.json'
  }
})

const handleBackdropClick = () => {
  emit('close')
}

const copyConfig = async () => {
  try {
    await navigator.clipboard.writeText(currentClientConfigJson.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (err) {
    console.error('Copy config failed', err)
  }
}

const handleKeyDown = (e) => {
  if (e.key === 'Escape' && props.visible) {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
})
</script>

<style scoped>
.showcase-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(8px);
  z-index: 2200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: fadeIn 0.2s ease-out;
}

.showcase-modal {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.35);
  width: 100%;
  max-width: 1180px;
  height: 84vh;
  max-height: 860px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: scaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-header {
  padding: 16px 24px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--color-background-soft);
}

.header-title-box {
  display: flex;
  align-items: center;
  gap: 12px;
}

.title-icon-badge {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.modal-title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  color: var(--color-heading);
}

.modal-subtitle {
  margin: 2px 0 0;
  font-size: 12.5px;
  color: var(--color-text-meta);
}

.close-modal-btn {
  background: transparent;
  border: none;
  font-size: 18px;
  color: var(--color-text-subtle);
  cursor: pointer;
  padding: 6px;
  border-radius: 8px;
  transition: all 0.15s ease;
}

.close-modal-btn:hover {
  background: var(--color-background-mute);
  color: var(--color-heading);
}

/* 左右分栏 */
.modal-body-split {
  flex: 1;
  display: flex;
  min-height: 0;
}

.left-pane {
  width: 38%;
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  background: var(--color-background-soft);
}

.pane-controls {
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.search-box {
  display: flex;
  align-items: center;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 6px 10px;
  gap: 8px;
}

.search-icon {
  font-size: 13px;
  color: var(--color-text-subtle);
}

.search-input {
  border: none;
  background: transparent;
  width: 100%;
  font-size: 12.5px;
  color: var(--color-heading);
  outline: none;
}

.clear-search {
  border: none;
  background: transparent;
  color: var(--color-text-subtle);
  cursor: pointer;
  font-size: 12px;
}

.eco-filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.eco-pill {
  padding: 3px 9px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: var(--color-background);
  color: var(--color-text-meta);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.eco-pill:hover {
  color: var(--color-heading);
}

.eco-pill.is-active {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
  border-color: rgba(16, 185, 129, 0.3);
  font-weight: 600;
}

.skills-list-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.skill-bento-item {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 12px;
  cursor: pointer;
  transition: all 0.15s ease;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.skill-bento-item:hover {
  border-color: #10b981;
  transform: translateY(-1px);
}

.skill-bento-item.is-selected {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.06);
  box-shadow: 0 0 0 1px #10b981;
}

.bento-item-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.bento-icon {
  font-size: 18px;
}

.bento-titles {
  flex: 1;
  min-width: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.bento-name {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: var(--color-heading);
}

.mcp-badges {
  display: flex;
  align-items: center;
  gap: 5px;
}

.status-indicator-dot {
  color: #10b981;
  font-size: 9px;
}

.mini-proto-tag {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
  font-family: monospace;
  text-transform: uppercase;
}

.mini-tools-tag {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--color-background-soft);
  color: var(--color-text-meta);
}

.bento-desc {
  margin: 0;
  font-size: 12px;
  color: var(--color-text-meta);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.mcp-item-footer {
  display: flex;
  justify-content: flex-end;
}

.runtime-badge {
  font-size: 10.5px;
  color: var(--color-text-subtle);
}

.no-skills-hint {
  text-align: center;
  padding: 40px 10px;
  color: var(--color-text-subtle);
  font-size: 13px;
}

/* 右栏：详情工作台 */
.right-pane {
  width: 62%;
  display: flex;
  flex-direction: column;
  padding: 20px 24px;
  overflow-y: auto;
  gap: 16px;
  background: var(--color-background);
}

.detail-header-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--color-border);
}

.detail-identity {
  display: flex;
  gap: 14px;
  align-items: center;
}

.detail-big-icon {
  font-size: 32px;
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.detail-identity-text {
  flex: 1;
}

.detail-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.detail-name {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--color-heading);
}

.detail-badge-mcp {
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 4px;
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
  font-weight: 700;
  text-transform: uppercase;
  font-family: monospace;
}

.detail-badge-tools {
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 4px;
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  font-weight: 600;
}

.detail-desc {
  margin: 4px 0 0;
  font-size: 13.5px;
  color: var(--color-text-body);
  line-height: 1.5;
}

.detail-meta-tags {
  display: flex;
  align-items: center;
  gap: 12px;
}

.meta-block {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
}

.meta-label {
  color: var(--color-text-subtle);
  font-weight: 600;
}

.tag-runtime {
  color: var(--color-heading);
  font-weight: 500;
}

.section-card {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.flex-1-card {
  flex: 1;
  min-height: 200px;
}

.client-tabs-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.client-tabs {
  display: flex;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  padding: 2px;
  border-radius: 8px;
  gap: 2px;
}

.client-tab-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--color-text-meta);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.client-tab-btn:hover {
  color: var(--color-heading);
}

.client-tab-btn.is-active {
  background: var(--color-background-soft);
  color: #10b981;
  font-weight: 600;
}

.btn-copy-small {
  background: transparent;
  border: none;
  color: #10b981;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
  transition: all 0.15s ease;
}

.btn-copy-small:hover {
  background: rgba(16, 185, 129, 0.12);
}

.config-code-box {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 12px;
  flex: 1;
  overflow-y: auto;
}

.config-code-box pre {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-heading);
}

.config-tips {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 11.5px;
  color: var(--color-text-subtle);
  line-height: 1.4;
}

.config-tips code {
  color: #10b981;
  font-weight: 600;
}

.detail-footer-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--color-border);
}

.links-group {
  display: flex;
  gap: 10px;
}

.link-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12.5px;
  color: var(--color-text-meta);
  text-decoration: none;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 0.15s ease;
}

.link-btn:hover {
  color: #10b981;
  background: var(--color-background-soft);
}

.btn-primary-action-mcp {
  background: #10b981;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.btn-primary-action-mcp:hover {
  opacity: 0.9;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes scaleUp {
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: scale(1); }
}

@media (max-width: 800px) {
  .modal-body-split {
    flex-direction: column;
  }
  .left-pane, .right-pane {
    width: 100%;
  }
}
</style>
