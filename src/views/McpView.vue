<template>
  <div id="main-content" class="mcp-page-layout">
    <!-- 专属全宽顶栏 -->
    <StandaloneTopNav subtitle="精选 MCP Servers 协议中心" active-section="mcp" />

    <!-- 主体左右分栏全景工作台 -->
    <main class="workbench-main">
      <div class="workbench-container">
        <!-- 左栏：MCP 搜索、协议筛选与精选列表 (35%) -->
        <section class="left-pane" aria-label="MCP 服务列表与筛选">
          <div class="pane-header-box">
            <div class="pane-title-row">
              <h2 class="pane-title">精选协议探索</h2>
              <span class="count-pill">{{ filteredMcps.length }} 个服务</span>
            </div>
            <p class="pane-sub">Model Context Protocol 标准协议服务与配置生成</p>

            <!-- 搜索框 -->
            <div class="search-box">
              <MdiIcon :path="mdiMagnify" :size="14" class="search-icon" />
              <input
                v-model="searchQuery"
                type="text"
                placeholder="搜索 MCP 服务名称、Tools 或关键词..."
                class="search-input"
              />
              <button v-if="searchQuery" class="clear-search" aria-label="清空搜索" @click="searchQuery = ''">
                <MdiIcon :path="mdiClose" :size="13" />
              </button>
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

          <!-- 紧凑 Bento 卡片流 -->
          <div class="skills-scroll-list">
            <div
              v-for="mcp in filteredMcps"
              :key="mcp.id"
              class="mcp-bento-card"
              :class="{ 'is-selected': selectedMcp?.id === mcp.id }"
              @click="selectedMcp = mcp"
            >
              <div class="card-top-row">
                <span class="card-icon">
                  <img
                    v-if="mcp.icon?.startsWith('http') || mcp.icon?.startsWith('/')"
                    :src="mcp.icon"
                    class="mcp-img-icon"
                    alt="icon"
                  />
                  <span v-else>{{ mcp.icon || '🔌' }}</span>
                </span>
                <div class="card-meta-right">
                  <h3 class="card-title">{{ mcp.name }}</h3>
                  <div class="mcp-tags-row">
                    <span class="status-indicator-dot" title="配置示例（未验证连通性）" aria-label="未验证连通性">●</span>
                    <span class="mini-proto-pill">{{ mcp.protocol || 'stdio' }}</span>
                    <span v-if="mcp.toolsCount" class="mini-tools-pill">{{ mcp.toolsCount }} Tools</span>
                  </div>
                </div>
              </div>
              <p class="card-desc">{{ mcp.description }}</p>
              <div class="card-footer-row">
                <span class="runtime-info">Runtime: {{ mcp.runtime || 'Node.js' }}</span>
              </div>
            </div>

            <div v-if="!filteredMcps.length" class="empty-hint">
              <span>未找到匹配的 MCP 服务</span>
            </div>
          </div>
        </section>

        <!-- 右栏：常驻全景配置生成器工作台 (65%) -->
        <section class="right-pane" aria-label="MCP 配置工作台">
          <template v-if="selectedMcp">
            <!-- 头部概览卡片 -->
            <div class="workbench-header-card">
              <div class="header-main-info">
                <span class="workbench-big-icon">
                  <img
                    v-if="selectedMcp.icon?.startsWith('http') || selectedMcp.icon?.startsWith('/')"
                    :src="selectedMcp.icon"
                    class="mcp-img-icon-large"
                    alt="icon"
                  />
                  <span v-else>{{ selectedMcp.icon || '🔌' }}</span>
                </span>
                <div class="header-text-block">
                  <div class="title-and-badge">
                    <h1 class="workbench-skill-name">{{ selectedMcp.name }}</h1>
                    <span class="badge-mcp-proto">{{ selectedMcp.protocol || 'stdio' }}</span>
                    <span class="badge-mcp-tools">{{ selectedMcp.toolsCount || 5 }} Tools</span>
                  </div>
                  <p class="workbench-skill-desc">{{ selectedMcp.description }}</p>
                </div>
              </div>

              <div class="header-tags-grid">
                <div class="meta-row">
                  <span class="meta-label">运行环境:</span>
                  <span class="text-runtime">{{ selectedMcp.runtime || 'Node.js / npx' }}</span>
                </div>
              </div>
            </div>

            <!-- 可视化多客户端 JSON 配置生成器 -->
            <div class="workbench-box-card flex-grow-box">
              <div class="client-tabs-bar">
                <div class="client-tabs" role="tablist" aria-label="选择目标客户端">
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
                  class="btn-copy-action-mcp"
                  @click="copyText(activeClientConfigJson, 'json')"
                >
                  <MdiIcon :path="copiedTarget === 'json' ? mdiCheck : mdiClipboardTextOutline" :size="13" />
                  {{ copiedTarget === 'json' ? '已复制配置' : '复制 JSON 配置' }}
                </button>
              </div>

              <!-- 语法高亮代码块 -->
              <div class="code-box-editor">
                <pre><code>{{ activeClientConfigJson }}</code></pre>
              </div>

              <div class="config-guide-box">
                <MdiIcon :path="mdiLightbulbOutline" :size="16" class="guide-icon" />
                <span class="guide-text">
                  请将上述 JSON 配置直接粘贴至 <code>{{ clientConfigFilePath }}</code> 中并重启宿主应用即可生效。
                </span>
              </div>
            </div>

            <!-- 底部操作与外部链接 -->
            <div class="workbench-footer-actions">
              <div class="footer-links">
                <a
                  v-if="selectedMcp.githubRepo"
                  :href="`https://github.com/${selectedMcp.githubRepo}`"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="action-link-btn"
                >
                  <MdiIcon :path="mdiGithub" :size="14" />
                  <span>GitHub 源码</span>
                  <MdiIcon :path="mdiOpenInNew" :size="12" />
                </a>
                <a
                  v-if="selectedMcp.url"
                  :href="selectedMcp.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="action-link-btn"
                >
                  <MdiIcon :path="mdiBookOpenVariant" :size="14" />
                  <span>协议文档</span>
                  <MdiIcon :path="mdiOpenInNew" :size="12" />
                </a>
              </div>

              <button
                type="button"
                class="btn-hero-primary-mcp"
                @click="copyText(activeClientConfigJson, 'full')"
              >
                <MdiIcon :path="copiedTarget === 'full' ? mdiCheck : mdiClipboardTextOutline" :size="14" />
                {{ copiedTarget === 'full' ? '配置已复制到剪贴板' : '一键复制当前客户端配置' }}
              </button>
            </div>
          </template>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
 import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  mdiBookOpenVariant,
  mdiCheck,
  mdiClipboardTextOutline,
  mdiClose,
  mdiGithub,
  mdiLightbulbOutline,
  mdiMagnify,
  mdiOpenInNew,
} from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import StandaloneTopNav from '@/components/common/StandaloneTopNav.vue'
import { mcpCategories } from '@/mock/skills_and_mcp_seeds.js'

const allMcps = computed(() => {
  return mcpCategories.flatMap((cat) => cat.sites || [])
})

const searchQuery = ref('')
const activeProtocol = ref('all')
const selectedMcp = ref(null)
const activeClient = ref('claude')
const copiedTarget = ref('')

const protocolOptions = [
  { id: 'all', label: '全部协议' },
  { id: 'stdio', label: '标准输入输出 (stdio)' },
  { id: 'sse', label: 'Server-Sent Events (SSE)' },
]

function collectConfigKeywords(value, out = []) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectConfigKeywords(item, out))
    return out
  }
  if (value && typeof value === 'object') {
    Object.entries(value).forEach(([key, item]) => {
      out.push(key)
      collectConfigKeywords(item, out)
    })
    return out
  }
  if (typeof value === 'string') out.push(value)
  return out
}

const filteredMcps = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const proto = activeProtocol.value.toLowerCase()

  return allMcps.value.filter((mcp) => {
    // 协议过滤
    if (proto !== 'all') {
      const matchProto = (mcp.protocol || 'stdio').toLowerCase() === proto
      if (!matchProto) return false
    }

    // 搜索过滤
    if (!query) return true
    const toolNames = Array.isArray(mcp.tools)
      ? mcp.tools.map((t) => (typeof t === 'string' ? t : t && t.name ? t.name : ''))
      : []
      const configKeywords = collectConfigKeywords(mcp.configs || {})
      ? Object.values(mcp.configs).flatMap((c) => (c && typeof c === 'object' ? Object.keys(c) : []))
      : []
    const text = [
      mcp.name,
      mcp.description,
      mcp.runtime,
      mcp.protocol,
      mcp.githubRepo,
      ...(mcp.ecosystem || []),
      ...toolNames,
      ...configKeywords,
    ].join(' ').toLowerCase()

    return text.includes(query)
  })
})

// 默认选中第一个
watch(
  filteredMcps,
  (mcps) => {
    if (mcps.length && (!selectedMcp.value || !mcps.some((m) => m.id === selectedMcp.value.id))) {
      selectedMcp.value = mcps[0]
    }
  },
  { immediate: true }
)

// 当前客户端 JSON 配置字符串
const activeClientConfigJson = computed(() => {
  if (!selectedMcp.value?.configs) return JSON.stringify({ mcpServers: {} }, null, 2)
  const config = selectedMcp.value.configs[activeClient.value] || selectedMcp.value.configs.claude || {}
  if (config.mcpServers) return JSON.stringify(config, null, 2)
  const serverKey = selectedMcp.value.id || selectedMcp.value.name
  return JSON.stringify({ mcpServers: { [serverKey]: config } }, null, 2)
})

// 客户端配置文件路径提示
const clientConfigFilePath = computed(() => {
  if (activeClient.value === 'claude') return 'claude_desktop_config.json'
  if (activeClient.value === 'antigravity') return '~/.gemini/antigravity/mcp.json'
  if (activeClient.value === 'cursor') return '.cursor/mcp.json'
  return 'config.json'
})

const copyText = async (text, target) => {
  if (!text) return
  try {
    await navigator.clipboard.writeText(text)
    copiedTarget.value = target
    setTimeout(() => {
      copiedTarget.value = ''
    }, 2000)
  } catch (err) {
    console.error('Copy failed', err)
  }
}
const route = useRoute()
const router = useRouter()
const applyDeepLink = () => {
  const { skill, mcp, id } = route.query
  const targetId = mcp || id
  if (targetId) {
    const found = allMcps.value.find((item) => item.id === targetId || item.name?.toLowerCase() === String(targetId).toLowerCase())
    if (found) { activeProtocol.value = 'all'; searchQuery.value = ''; selectedMcp.value = found }
  }
  if (skill) router.push({ name: 'skills', query: { skill } })
}
watch(() => route.query, applyDeepLink, { immediate: true, flush: 'post' })
</script>

<style scoped>
.mcp-page-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-background-soft);
}

.workbench-main {
  flex: 1;
  display: flex;
  padding: 16px 24px 24px;
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
  min-height: 0;
}

.workbench-container {
  display: flex;
  width: 100%;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.04);
  overflow: hidden;
  height: calc(100vh - 100px);
}

/* 左侧栏 */
.left-pane {
  width: 35%;
  min-width: 330px;
  max-width: 440px;
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  background: var(--color-background-soft);
}

.pane-header-box {
  padding: 18px 20px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pane-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.pane-title {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  color: var(--color-heading);
}

.count-pill {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--color-success) 15%, transparent);
  color: var(--color-success);
  font-weight: 700;
}

.pane-sub {
  margin: 0;
  font-size: 12px;
  color: var(--color-text-meta);
}

.search-box {
  display: flex;
  align-items: center;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 7px 10px;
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
  font-size: 13px;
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
  gap: 6px;
}

.eco-pill {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: var(--color-background);
  color: var(--color-text-meta);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.eco-pill:hover {
  color: var(--color-heading);
}

.eco-pill:active {
  transform: scale(0.96);
}

.eco-pill.is-active {
  background: color-mix(in srgb, var(--color-success) 15%, transparent);
  color: var(--color-success);
  border-color: color-mix(in srgb, var(--color-success) 30%, transparent);
  font-weight: 600;
}

/* MCP 卡片列表 */
.skills-scroll-list {
  flex: 1;
  overflow-y: auto;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mcp-bento-card {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 14px;
  cursor: pointer;
  transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mcp-bento-card:hover {
  border-color: var(--color-success);
  transform: translateY(-1px);
}

.mcp-bento-card:active {
  transform: scale(0.98);
}

.mcp-bento-card.is-selected {
  border-color: var(--color-success);
  background: color-mix(in srgb, var(--color-success) 5%, transparent);
  box-shadow: 0 0 0 1.5px var(--color-success);
}

.card-top-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.card-icon {
  font-size: 20px;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: var(--color-background-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.mcp-img-icon {
  width: 22px;
  height: 22px;
  object-fit: contain;
}

.card-meta-right {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.card-title {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: var(--color-heading);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mcp-tags-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.status-indicator-dot {
  font-size: 10px;
  color: var(--color-success);
}

.mini-proto-pill {
  font-size: 10.5px;
  padding: 1px 6px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--color-success) 12%, transparent);
  color: var(--color-success);
  font-weight: 600;
}

.mini-tools-pill {
  font-size: 10.5px;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--color-background-soft);
  color: var(--color-text-meta);
}

.card-desc {
  margin: 0;
  font-size: 12px;
  color: var(--color-text-meta);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer-row {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--color-text-subtle);
}

.empty-hint {
  text-align: center;
  padding: 60px 10px;
  color: var(--color-text-subtle);
  font-size: 13px;
}

/* 右侧工作台 */
.right-pane {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 24px 30px;
  overflow-y: auto;
  gap: 18px;
  background: var(--color-background);
}

.workbench-header-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--color-border);
}

.header-main-info {
  display: flex;
  gap: 16px;
  align-items: center;
}

.workbench-big-icon {
  font-size: 36px;
  width: 62px;
  height: 62px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--color-success) 10%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid color-mix(in srgb, var(--color-success) 20%, transparent);
}

.mcp-img-icon-large {
  width: 36px;
  height: 36px;
  object-fit: contain;
}

.header-text-block {
  flex: 1;
}

.title-and-badge {
  display: flex;
  align-items: center;
  gap: 8px;
}

.workbench-skill-name {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  color: var(--color-heading);
}

.badge-mcp-proto {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--color-success) 15%, transparent);
  color: var(--color-success);
  font-weight: 700;
}

.badge-mcp-tools {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  font-weight: 600;
}

.workbench-skill-desc {
  margin: 4px 0 0;
  font-size: 13.5px;
  color: var(--color-text-body);
  line-height: 1.5;
}

.header-tags-grid {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.meta-label {
  color: var(--color-text-subtle);
  font-weight: 600;
}

.text-runtime {
  color: var(--color-heading);
  font-weight: 500;
}

/* JSON 配置区域 */
.workbench-box-card {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.flex-grow-box {
  flex: 1;
  min-height: 300px;
}

.client-tabs-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.client-tabs {
  display: flex;
  background: var(--color-background);
  padding: 3px;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  gap: 2px;
}

.client-tab-btn {
  padding: 5px 12px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--color-text-meta);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.client-tab-btn:hover {
  color: var(--color-heading);
}

.client-tab-btn.is-active {
  background: var(--color-background-soft);
  color: var(--color-success);
  font-weight: 600;
}

.btn-copy-action-mcp {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: none;
  color: var(--color-success);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  padding: 3px 8px;
  border-radius: 6px;
  transition: all 0.15s ease;
}

.btn-copy-action-mcp:hover {
  background: color-mix(in srgb, var(--color-success) 12%, transparent);
}

.code-box-editor {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 14px 16px;
  flex: 1;
  overflow-y: auto;
}

.code-box-editor pre {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--color-heading);
  white-space: pre-wrap;
  word-break: break-word;
}

.config-guide-box {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 12px;
  color: var(--color-text-subtle);
  line-height: 1.5;
}

.config-guide-box code {
  color: var(--color-success);
  font-weight: 600;
}

.workbench-footer-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
}

.footer-links {
  display: flex;
  gap: 12px;
}

.action-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  color: var(--color-text-meta);
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 8px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  transition: all 0.15s ease;
}

.action-link-btn:hover {
  color: var(--color-success);
  border-color: var(--color-success);
}

.btn-hero-primary-mcp {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--color-success);
  color: white;
  border: none;
  padding: 9px 20px;
  border-radius: 9px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.btn-hero-primary-mcp:hover {
  opacity: 0.9;
}

.btn-hero-primary-mcp:active {
  transform: scale(0.96);
}

@media (max-width: 900px) {
  .workbench-container {
    flex-direction: column;
    height: auto;
    margin: 12px 10px 32px;
    border-radius: 12px;
  }
  .left-pane {
    width: 100%;
    min-width: 0;
    max-width: none;
    border-right: none;
    border-bottom: 1px solid var(--color-border);
  }
  .skills-scroll-list {
    max-height: 380px;
  }
}
</style>
