<template>
  <Teleport to="body">
    <Transition name="palette-fade">
      <div
        v-if="isOpen"
        class="command-palette-backdrop"
        @click.self="closePalette"
        @keydown.esc="closePalette"
      >
        <div class="command-palette-modal" role="dialog" aria-modal="true" aria-label="全局指令搜索面板">
          <!-- 搜索输入栏 -->
          <div class="palette-input-row">
            <span class="palette-search-icon">🔍</span>
            <input
              ref="inputRef"
              v-model="searchQuery"
              type="text"
              class="palette-input"
              placeholder="快速搜索 Agent、Skill、MCP 或系统指令... (支持拼音/英文)"
              @keydown.down.prevent="navigateDown"
              @keydown.up.prevent="navigateUp"
              @keydown.enter.prevent="executeActiveItem"
            />
            <kbd class="palette-esc-kbd" @click="closePalette">ESC</kbd>
          </div>

          <!-- 分类过滤筛选胶囊 -->
          <div class="palette-filter-row">
            <button
              v-for="filter in typeFilters"
              :key="filter.id"
              type="button"
              class="filter-pill"
              :class="{ 'is-active': activeFilter === filter.id }"
              @click="activeFilter = filter.id"
            >
              <span>{{ filter.icon }}</span>
              <span>{{ filter.label }}</span>
            </button>
          </div>

          <!-- 搜索结果列表 -->
          <div ref="listRef" class="palette-results-list">
            <template v-if="groupedResults.length">
              <div v-for="group in groupedResults" :key="group.title" class="result-group">
                <div class="group-header">
                  <span>{{ group.icon }}</span>
                  <span class="group-title">{{ group.title }}</span>
                  <span class="group-count">{{ group.items.length }}</span>
                </div>

                <div
                  v-for="item in group.items"
                  :key="item.uniqueKey"
                  class="result-item"
                  :class="{ 'is-selected': activeIndex === item.globalIndex }"
                  @mouseenter="activeIndex = item.globalIndex"
                  @click="handleItemClick(item)"
                >
                  <span class="item-icon">{{ item.icon }}</span>
                  <div class="item-content">
                    <div class="item-title-row">
                      <span class="item-title">{{ item.name }}</span>
                      <span v-if="item.tag" class="item-tag-badge" :class="'tag-' + item.tag.toLowerCase()">{{ item.tag }}</span>
                      <span v-if="item.badge" class="item-badge" :class="`badge-${item.type}`">
                        {{ item.badge }}
                      </span>
                    </div>
                    <span class="item-desc">{{ item.description }}</span>
                  </div>

                  <div class="item-action-hint">
                    <span class="action-text">{{ item.actionText }}</span>
                    <kbd class="enter-kbd">↵</kbd>
                  </div>
                </div>
              </div>
            </template>

            <!-- 无匹配提示 -->
            <div v-else class="palette-empty-state">
              <span class="empty-icon">🪐</span>
              <p class="empty-title">未找到与 "{{ searchQuery }}" 相关的内容</p>
              <p class="empty-sub">尝试搜索其它 Agent 智能体、Skill SOP 或 MCP 协议</p>
            </div>
          </div>

          <!-- 底部快捷键提示栏 -->
          <footer class="palette-footer">
            <div class="footer-tips">
              <span class="tip-item"><kbd>↑</kbd><kbd>↓</kbd> 导航</span>
              <span class="tip-item"><kbd>↵</kbd> 确认执行</span>
              <span class="tip-item"><kbd>Esc</kbd> 关闭</span>
            </div>
            <div class="footer-brand">
              <span>AI Agent 导航 Command Hub</span>
            </div>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme.js'
import { mockData } from '@/mock/user_data/pyiy_agent_nav.js'
import { skillCategories, mcpCategories } from '@/mock/skills_and_mcp_seeds.js'

const router = useRouter()
const themeStore = useThemeStore()

const isOpen = ref(false)
const searchQuery = ref('')
const activeFilter = ref('all')
const activeIndex = ref(0)
const inputRef = ref(null)
const listRef = ref(null)

const typeFilters = [
  { id: 'all', label: '全部', icon: '🌐' },
  { id: 'agent', label: 'AI Agents', icon: '🤖' },
  { id: 'skill', label: 'Agent Skills', icon: '⚡' },
  { id: 'mcp', label: 'MCP Servers', icon: '🔌' },
  { id: 'action', label: '系统指令', icon: '⚙️' },
]

// 扁平化所有 Agents 数据
const allAgents = computed(() => {
  const list = []
  mockData.categories.forEach((cat) => {
    (cat.sites || []).forEach((site) => {
      list.push({
        uniqueKey: `agent-${cat.id}-${site.id}`,
        id: site.id,
        categoryId: cat.id,
        name: site.name,
        description: site.description,
        icon: site.icon || '🤖',
        type: 'agent',
        badge: cat.name,
        tag: site.tag || '',
        actionText: '查看产品详情',
        url: site.url,
      })
    })
  })
  return list
})

// 扁平化所有 Skills 数据
const allSkills = computed(() => {
  const list = []
  skillCategories.forEach((cat) => {
    (cat.sites || []).forEach((skill) => {
      list.push({
        uniqueKey: `skill-${skill.id}`,
        id: skill.id,
        name: skill.name,
        description: skill.description,
        icon: skill.icon || '⚡',
        type: 'skill',
        badge: skill.categoryTag || 'Skill',
        actionText: '打开技能工作台',
        promptSnippet: skill.promptSnippet,
      })
    })
  })
  return list
})

// 扁平化所有 MCP 数据
const allMcps = computed(() => {
  const list = []
  mcpCategories.forEach((cat) => {
    (cat.sites || []).forEach((mcp) => {
      list.push({
        uniqueKey: `mcp-${mcp.id}`,
        id: mcp.id,
        name: mcp.name,
        description: mcp.description,
        icon: mcp.icon || '🔌',
        type: 'mcp',
        badge: mcp.protocol ? `Protocol: ${mcp.protocol}` : 'MCP',
        actionText: '配置生成器',
      })
    })
  })
  return list
})

// 系统指令集合
const systemActions = computed(() => [
  {
    uniqueKey: 'action-theme',
    name: themeStore.isDarkMode ? '切换到亮色模式 (Light Theme)' : '切换到暗色模式 (Dark Theme)',
    description: '快速切换全站明暗主题视觉风格',
    icon: themeStore.isDarkMode ? '☀️' : '🌙',
    type: 'action',
    badge: '系统控制',
    actionText: '立即切换',
    handler: () => themeStore.toggleTheme(),
  },
  {
    uniqueKey: 'action-home',
    name: '返回 AI Agents 导航首页',
    description: '浏览全网 130+ 款开源自主智能体与工作台',
    icon: '🤖',
    type: 'action',
    badge: '页面直达',
    actionText: '跳转首页',
    handler: () => router.push('/'),
  },
  {
    uniqueKey: 'action-skills',
    name: '打开精选 Agent Skills 技能库',
    description: '查看 UI/设计、深度搜索、研发与架构 4 大分类 Prompt 工作台',
    icon: '⚡',
    type: 'action',
    badge: '页面直达',
    actionText: '跳转 Skills',
    handler: () => router.push('/skills'),
  },
  {
    uniqueKey: 'action-mcp',
    name: '打开精选 MCP Servers 协议中心',
    description: '多客户端 JSON 配置生成器与 stdio/SSE 协议中心',
    icon: '🔌',
    type: 'action',
    badge: '页面直达',
    actionText: '跳转 MCP',
    handler: () => router.push('/mcp'),
  },
])

// 过滤与聚合
const flatFilteredResults = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  const filter = activeFilter.value

  let pool = []
  if (filter === 'all' || filter === 'agent') pool = pool.concat(allAgents.value)
  if (filter === 'all' || filter === 'skill') pool = pool.concat(allSkills.value)
  if (filter === 'all' || filter === 'mcp') pool = pool.concat(allMcps.value)
  if (filter === 'all' || filter === 'action') pool = pool.concat(systemActions.value)

  if (!q) {
    // 默认展示部分精选内容
    return pool.slice(0, 30)
  }

  return pool.filter((item) => {
    const text = `${item.name} ${item.description} ${item.badge || ''} ${item.tag || ''}`.toLowerCase()
    return text.includes(q)
  })
})

// 分组渲染
const groupedResults = computed(() => {
  const groups = []
  const items = flatFilteredResults.value

  let currentIndex = 0
  const agentItems = items.filter((i) => i.type === 'agent').map((i) => ({ ...i, globalIndex: currentIndex++ }))
  const skillItems = items.filter((i) => i.type === 'skill').map((i) => ({ ...i, globalIndex: currentIndex++ }))
  const mcpItems = items.filter((i) => i.type === 'mcp').map((i) => ({ ...i, globalIndex: currentIndex++ }))
  const actionItems = items.filter((i) => i.type === 'action').map((i) => ({ ...i, globalIndex: currentIndex++ }))

  if (actionItems.length) groups.push({ title: '系统快捷指令', icon: '⚙️', items: actionItems })
  if (agentItems.length) groups.push({ title: 'AI Agents 智能体', icon: '🤖', items: agentItems })
  if (skillItems.length) groups.push({ title: 'Agent Skills 技能库', icon: '⚡', items: skillItems })
  if (mcpItems.length) groups.push({ title: 'MCP Servers 协议中心', icon: '🔌', items: mcpItems })

  return groups
})

const totalCount = computed(() => flatFilteredResults.value.length)

// 键盘导航
const navigateDown = () => {
  if (totalCount.value === 0) return
  activeIndex.value = (activeIndex.value + 1) % totalCount.value
  scrollToActive()
}

const navigateUp = () => {
  if (totalCount.value === 0) return
  activeIndex.value = (activeIndex.value - 1 + totalCount.value) % totalCount.value
  scrollToActive()
}

const scrollToActive = () => {
  nextTick(() => {
    const selectedEl = listRef.value?.querySelector('.result-item.is-selected')
    if (selectedEl) {
      selectedEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  })
}

// 执行选择
const handleItemClick = (item) => {
  closePalette()
  if (item.type === 'agent') {
    router.push(`/product/${item.categoryId}/${item.id}`)
  } else if (item.type === 'skill') {
    router.push('/skills')
  } else if (item.type === 'mcp') {
    router.push('/mcp')
  } else if (item.type === 'action' && item.handler) {
    item.handler()
  }
}

const executeActiveItem = () => {
  const current = flatFilteredResults.value[activeIndex.value]
  if (current) {
    handleItemClick(current)
  }
}

// 打开/关闭
const openPalette = () => {
  isOpen.value = true
  searchQuery.value = ''
  activeIndex.value = 0
  nextTick(() => {
    inputRef.value?.focus()
  })
}

const closePalette = () => {
  isOpen.value = false
}

// 快捷键全局监听
const handleKeyDown = (e) => {
  // Cmd + K or Ctrl + K
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (isOpen.value) {
      closePalette()
    } else {
      openPalette()
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('open-command-palette', openPalette)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('open-command-palette', openPalette)
})

defineExpose({
  open: openPalette,
  close: closePalette,
})
</script>

<style scoped>
.command-palette-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 10vh 16px 20px;
}

.command-palette-modal {
  width: 100%;
  max-width: 680px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  box-shadow: 0 20px 50px -10px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-height: 75vh;
  animation: modalPop 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalPop {
  from {
    opacity: 0;
    transform: scale(0.96) translateY(-10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

/* 输入框 */
.palette-input-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-background);
}

.palette-search-icon {
  font-size: 18px;
  color: var(--color-text-subtle);
}

.palette-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 15px;
  color: var(--color-heading);
  outline: none;
  font-weight: 500;
}

.palette-input::placeholder {
  color: var(--color-text-subtle);
}

.palette-esc-kbd {
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  color: var(--color-text-subtle);
  font-family: inherit;
  cursor: pointer;
}

/* 过滤胶囊 */
.palette-filter-row {
  display: flex;
  gap: 6px;
  padding: 10px 18px;
  background: var(--color-background-soft);
  border-bottom: 1px solid var(--color-border);
  overflow-x: auto;
}

.filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: var(--color-background);
  color: var(--color-text-meta);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
}

.filter-pill:hover {
  color: var(--color-heading);
}

.filter-pill.is-active {
  background: rgba(30, 102, 209, 0.12);
  color: #1e66d1;
  border-color: rgba(30, 102, 209, 0.3);
}

/* 结果列表 */
.palette-results-list {
  flex: 1;
  overflow-y: auto;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.result-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.group-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--color-text-subtle);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.group-count {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 10px;
  background: var(--color-background-soft);
}

.result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.12s ease;
  border: 1px solid transparent;
}

.result-item:hover,
.result-item.is-selected {
  background: var(--color-background-soft);
  border-color: var(--color-border);
}

.item-icon {
  font-size: 18px;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--color-background);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid var(--color-border);
}

.item-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.item-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.item-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--color-heading);
}

.item-tag-badge {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 4px;
  background: rgba(99, 102, 241, 0.12);
  color: #6366f1;
  font-weight: 600;
  line-height: 1.2;
  border: 1px solid rgba(99, 102, 241, 0.25);
}

.item-tag-badge.tag-bot {
  background: var(--tag-bot-bg, rgba(16, 185, 129, 0.12));
  color: var(--tag-bot-text, #059669);
  border-color: var(--tag-bot-border, rgba(16, 185, 129, 0.28));
}

.item-badge {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 4px;
  font-weight: 600;
}

.badge-agent { background: rgba(30, 102, 209, 0.1); color: #1e66d1; }
.badge-skill { background: rgba(139, 92, 246, 0.1); color: #8b5cf6; }
.badge-mcp { background: rgba(16, 185, 129, 0.1); color: #10b981; }
.badge-action { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }

.item-desc {
  font-size: 12px;
  color: var(--color-text-meta);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-action-hint {
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: 0;
  transition: opacity 0.12s ease;
}

.result-item:hover .item-action-hint,
.result-item.is-selected .item-action-hint {
  opacity: 1;
}

.action-text {
  font-size: 11.5px;
  color: var(--color-text-subtle);
}

.enter-kbd {
  font-size: 11px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  color: var(--color-text-meta);
}

/* 空状态 */
.palette-empty-state {
  text-align: center;
  padding: 50px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.empty-icon {
  font-size: 32px;
}

.empty-title {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: var(--color-heading);
}

.empty-sub {
  margin: 0;
  font-size: 12px;
  color: var(--color-text-meta);
}

/* 底部 */
.palette-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 18px;
  border-top: 1px solid var(--color-border);
  background: var(--color-background-soft);
  font-size: 11.5px;
  color: var(--color-text-subtle);
}

.footer-tips {
  display: flex;
  gap: 12px;
}

.tip-item kbd {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  padding: 1px 4px;
  border-radius: 3px;
  font-size: 10px;
  margin-right: 2px;
}

.palette-fade-enter-active,
.palette-fade-leave-active {
  transition: opacity 0.18s ease;
}

.palette-fade-enter-from,
.palette-fade-leave-to {
  opacity: 0;
}
</style>
