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
            <MdiIcon :path="mdiMagnify" :size="18" class="palette-search-icon" />
            <input
              ref="inputRef"
              v-model="searchQuery"
              type="text"
              class="palette-input"
              aria-label="全局搜索 Agent、Skill、MCP 或系统指令"
              placeholder="快速搜索 Agent、Skill、MCP 或系统指令... (支持拼音/英文)"
              @keydown.down.prevent="navigateDown"
              @keydown.up.prevent="navigateUp"
              @keydown.enter.prevent="executeActiveItem"
            />
            <button
              type="button"
              class="palette-esc-kbd"
              aria-label="关闭命令面板"
              title="关闭命令面板"
              @click="closePalette"
            >
              ESC
            </button>
          </div>

          <!-- 分类过滤筛选胶囊 -->
          <div class="palette-filter-row" role="group" aria-label="结果类型筛选">
            <button
              v-for="filter in typeFilters"
              :key="filter.id"
              type="button"
              class="filter-pill"
              :class="{ 'is-active': activeFilter === filter.id }"
              :aria-pressed="activeFilter === filter.id"
              @click="selectFilter(filter.id)"
            >
              <MdiIcon v-if="filter.iconPath" :path="filter.iconPath" :size="14" />
              <span>{{ filter.label }}</span>
            </button>
          </div>

          <!-- 搜索结果列表 -->
          <div ref="listRef" class="palette-results-list" role="listbox" aria-label="搜索结果">
            <template v-if="groupedResults.length">
              <div v-for="group in groupedResults" :key="group.title" class="result-group">
                <div class="group-header">
                  <MdiIcon v-if="group.iconPath" :path="group.iconPath" :size="14" />
                  <span class="group-title">{{ group.title }}</span>
                  <span class="group-count">{{ group.items.length }}</span>
                </div>

                <div
                  v-for="item in group.items"
                  :key="item.uniqueKey"
                  role="option"
                  :aria-selected="activeIndex === item.globalIndex"
                  class="result-item"
                  :class="{ 'is-selected': activeIndex === item.globalIndex }"
                  @mouseenter="setActiveIndex(item.globalIndex)"
                  @click="handleItemClick(item)"
                >
                  <span class="item-icon">
                    <MdiIcon v-if="item.iconPath" :path="item.iconPath" :size="17" />
                    <img
                      v-else-if="isImageIcon(item.icon) && !brokenIcons[item.uniqueKey]"
                      :src="item.icon"
                      :alt="item.name"
                      class="item-icon-img"
                      @error="markIconBroken(item.uniqueKey)"
                    />
                    <span v-else aria-hidden="true">{{ getIconFallback(item) }}</span>
                  </span>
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
              <MdiIcon :path="mdiTelescope" :size="34" class="empty-icon" />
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
import { computed, nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  mdiClockOutline,
  mdiCogOutline,
  mdiInformationOutline,
  mdiLightningBolt,
  mdiMagnify,
  mdiPowerPlug,
  mdiRobotOutline,
  mdiShieldCheckOutline,
  mdiTelescope,
  mdiWeatherNight,
  mdiWeatherSunny,
  mdiWeb,
} from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import { useThemeStore } from '@/stores/theme.js'
import { useNavigation } from '@/apis/useNavigation.js'
import { useRepositoryCatalog } from '@/apis/useRepositoryCatalog.js'
import { skillCategories, mcpCategories } from '@/mock/skills_and_mcp_seeds.js'
import { createDirectorySearch } from '@/utils/directorySearch.js'
import {
  getRepositoryForSite,
  getSiteCapabilities,
  getSitePlatforms,
  getSiteShortDescription,
} from '@/utils/catalogHelpers.js'

const router = useRouter()
const themeStore = useThemeStore()
const { categories, fetchCategories } = useNavigation()
const { fetchRepositoryIndex, getRepositoryRecord } = useRepositoryCatalog()

const isOpen = ref(false)
const searchQuery = ref('')
const activeFilter = ref('all')
const activeIndex = ref(0)
const inputRef = ref(null)
const listRef = ref(null)
const brokenIcons = reactive({})

const typeFilters = [
  { id: 'all', label: '全部', iconPath: mdiWeb },
  { id: 'agent', label: 'AI Agents', iconPath: mdiRobotOutline },
  { id: 'skill', label: 'Agent Skills', iconPath: mdiLightningBolt },
  { id: 'mcp', label: 'MCP Servers', iconPath: mdiPowerPlug },
  { id: 'action', label: '系统指令', iconPath: mdiCogOutline },
]

// 空查询默认视图必须始终暴露这四个系统指令入口
const REQUIRED_ACTION_KEYS = ['action-updates', 'action-about', 'action-privacy', 'action-admin']

// 只有合法的绝对 HTTPS 地址才使用 <img>；http / 相对路径 / data URI 一律回退到 emoji 或首字母
const isImageIcon = (icon) => {
  if (typeof icon !== 'string' || !icon) return false
  try {
    return new URL(icon).protocol === 'https:'
  } catch {
    return false
  }
}

const TYPE_ICON_FALLBACKS = { agent: '🤖', skill: '⚡', mcp: '🔌', action: '⚙️' }

const getIconFallback = (item) => {
  const icon = item?.icon
  if (typeof icon === 'string' && icon) {
    // 短 emoji / 符号直接展示
    if (icon.length <= 4 && !/^(https?:|\/|data:)/i.test(icon)) return icon
    // URL 型图标（http、相对路径、data URI）或加载失败时回退为名称首字母
    return (item.name || '?').trim().charAt(0).toUpperCase()
  }
  return TYPE_ICON_FALLBACKS[item?.type] || '🤖'
}

const markIconBroken = (key) => {
  brokenIcons[key] = true
}

const isAppLocked = () => {
  if (typeof document === 'undefined') return false
  return Boolean(document.querySelector('[data-lock-overlay="true"], .lock-container')) ||
    document.documentElement.dataset.appLocked === 'true'
}

// 扁平化所有 Agents 数据 (复用 catalogHelpers 作为单一事实来源)
const allAgents = computed(() => {
  const list = []
  ;(categories.value || []).forEach((cat) => {
    ;(cat.sites || []).forEach((site) => {
      const repo = getRepositoryForSite(site)
      const catalogInfo = repo ? getRepositoryRecord(repo) : null
      list.push({
        uniqueKey: `agent-${cat.id}-${site.id}`,
        id: site.id,
        categoryId: cat.id,
        name: site.name,
        description: getSiteShortDescription(site, catalogInfo),
        icon: site.icon || '🤖',
        type: 'agent',
        category: cat.name,
        badge: cat.name,
        tag: site.tag || '',
        platforms: getSitePlatforms(site, catalogInfo),
        capabilities: getSiteCapabilities(site, catalogInfo),
        features: site.features || catalogInfo?.features || [],
        language: catalogInfo?.language || '',
        topics: catalogInfo?.topics || [],
        searchText: [site.url, site.githubRepo, repo].filter(Boolean).join(' '),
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
    ;(cat.sites || []).forEach((skill) => {
      list.push({
        uniqueKey: `skill-${skill.id}`,
        id: skill.id,
        name: skill.name,
        description: skill.description,
        icon: skill.icon || '⚡',
        type: 'skill',
        category: cat.name,
        badge: skill.categoryTag || 'Skill',
        platforms: skill.ecosystem || [],
        capabilities: skill.triggers || [],
        features: skill.keyPrinciples || [],
        searchText: [skill.installCommand, skill.githubRepo, skill.promptSnippet].filter(Boolean).join(' '),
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
    ;(cat.sites || []).forEach((mcp) => {
      list.push({
        uniqueKey: `mcp-${mcp.id}`,
        id: mcp.id,
        name: mcp.name,
        description: mcp.description,
        icon: mcp.icon || '🔌',
        type: 'mcp',
        category: cat.name,
        badge: mcp.protocol ? `Protocol: ${mcp.protocol}` : 'MCP',
        platforms: [mcp.runtime, mcp.protocol].filter(Boolean),
        capabilities: [mcp.toolsCount ? `${mcp.toolsCount} Tools` : ''].filter(Boolean),
        features: [],
        searchText: [mcp.githubRepo, mcp.url, JSON.stringify(mcp.configs || {})].filter(Boolean).join(' '),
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
    iconPath: themeStore.isDarkMode ? mdiWeatherSunny : mdiWeatherNight,
    type: 'action',
    category: '系统控制',
    badge: '系统控制',
    actionText: '立即切换',
    searchText: 'theme dark light 主题 暗黑 亮色 夜间 日间',
    handler: () => themeStore.toggleTheme(),
  },
  {
    uniqueKey: 'action-home',
    name: '返回 AI Agents 导航首页',
    description: `浏览全网 ${allAgents.value.length || ''} 款开源自主智能体与工作台`.trim(),
    icon: '🤖',
    iconPath: mdiRobotOutline,
    type: 'action',
    category: '页面直达',
    badge: '页面直达',
    actionText: '跳转首页',
    searchText: 'home index agents 首页 大厅',
    handler: () => router.push('/'),
  },
  {
    uniqueKey: 'action-skills',
    name: '打开精选 Agent Skills 技能库',
    description: '查看 UI/设计、深度搜索、研发与架构 4 大分类 Prompt 工作台',
    icon: '⚡',
    iconPath: mdiLightningBolt,
    type: 'action',
    category: '页面直达',
    badge: '页面直达',
    actionText: '跳转 Skills',
    searchText: 'skills sop prompt 技能库',
    handler: () => router.push('/skills'),
  },
  {
    uniqueKey: 'action-mcp',
    name: '打开精选 MCP Servers 协议中心',
    description: '多客户端 JSON 配置生成器与 stdio/SSE 协议中心',
    icon: '🔌',
    iconPath: mdiPowerPlug,
    type: 'action',
    category: '页面直达',
    badge: '页面直达',
    actionText: '跳转 MCP',
    searchText: 'mcp server json 协议中心',
    handler: () => router.push('/mcp'),
  },
  {
    uniqueKey: 'action-updates',
    name: '查看 GitHub 更新动态 (/updates)',
    description: '追踪全站开源项目每日同步历史与 Star 排名变动',
    icon: '🕒',
    iconPath: mdiClockOutline,
    type: 'action',
    category: '页面直达',
    badge: '页面直达',
    actionText: '查看更新',
    searchText: 'updates history changelog 更新记录 动态',
    handler: () => router.push('/updates'),
  },
  {
    uniqueKey: 'action-about',
    name: '关于本站与收录标准 (/about)',
    description: '了解开源项目收录原则、同步机制与反馈入口',
    icon: 'ℹ️',
    iconPath: mdiInformationOutline,
    type: 'action',
    category: '页面直达',
    badge: '页面直达',
    actionText: '查看关于',
    searchText: 'about 收录标准 关于本站',
    handler: () => router.push('/about'),
  },
  {
    uniqueKey: 'action-privacy',
    name: '隐私政策与免责声明 (/privacy)',
    description: '查看数据隐私承诺、本地存储说明与开源版权声明',
    icon: '🛡️',
    iconPath: mdiShieldCheckOutline,
    type: 'action',
    category: '页面直达',
    badge: '页面直达',
    actionText: '查看隐私',
    searchText: 'privacy policy 隐私政策 免责声明',
    handler: () => router.push('/privacy'),
  },
  {
    uniqueKey: 'action-admin',
    name: '进入管理控制台 (/admin)',
    description: '管理导航分类、收录项目与 GitHub 数据同步',
    icon: '⚙️',
    iconPath: mdiCogOutline,
    type: 'action',
    category: '系统管理',
    badge: '系统管理',
    actionText: '进入后台',
    searchText: 'admin console 管理后台 控制台',
    handler: () => router.push('/admin'),
  },
])

const searchEngine = computed(() =>
  createDirectorySearch([
    ...systemActions.value,
    ...allAgents.value,
    ...allSkills.value,
    ...allMcps.value,
  ])
)

// 过滤与聚合
const flatFilteredResults = computed(() => {
  const q = searchQuery.value.trim()
  const filter = activeFilter.value

  if (!q) {
    if (filter === 'action') return systemActions.value
    if (filter === 'agent') return allAgents.value.slice(0, 30)
    if (filter === 'skill') return allSkills.value.slice(0, 30)
    if (filter === 'mcp') return allMcps.value.slice(0, 30)

    // 空查询默认展示均衡组合：四个必备系统指令 + 少量其它动作 + Agents + Skills + MCPs
    const requiredActions = systemActions.value.filter((action) =>
      REQUIRED_ACTION_KEYS.includes(action.uniqueKey)
    )
    const extraActions = systemActions.value
      .filter((action) => !REQUIRED_ACTION_KEYS.includes(action.uniqueKey))
      .slice(0, 2)
    return [
      ...requiredActions,
      ...extraActions,
      ...allAgents.value.slice(0, 8),
      ...allSkills.value.slice(0, 6),
      ...allMcps.value.slice(0, 6),
    ]
  }

  return searchEngine.value
    .search(q)
    .map((result) => result.item)
    .filter((item) => filter === 'all' || item.type === filter)
    .slice(0, 40)
})

// 分组渲染 (保持全局索引连贯)
const groupedResults = computed(() => {
  const groups = []
  const items = flatFilteredResults.value

  let currentIndex = 0
  const actionItems = items.filter((i) => i.type === 'action').map((i) => ({ ...i, globalIndex: currentIndex++ }))
  const agentItems = items.filter((i) => i.type === 'agent').map((i) => ({ ...i, globalIndex: currentIndex++ }))
  const skillItems = items.filter((i) => i.type === 'skill').map((i) => ({ ...i, globalIndex: currentIndex++ }))
  const mcpItems = items.filter((i) => i.type === 'mcp').map((i) => ({ ...i, globalIndex: currentIndex++ }))

  if (actionItems.length) groups.push({ title: '系统快捷指令', iconPath: mdiCogOutline, items: actionItems })
  if (agentItems.length) groups.push({ title: 'AI Agents 智能体', iconPath: mdiRobotOutline, items: agentItems })
  if (skillItems.length) groups.push({ title: 'Agent Skills 技能库', iconPath: mdiLightningBolt, items: skillItems })
  if (mcpItems.length) groups.push({ title: 'MCP Servers 协议中心', iconPath: mdiPowerPlug, items: mcpItems })

  return groups
})

const orderedFlatResults = computed(() => groupedResults.value.flatMap((group) => group.items))
const totalCount = computed(() => orderedFlatResults.value.length)

watch([searchQuery, activeFilter], () => {
  activeIndex.value = 0
})

// 结果集缩减时把选中项夹回有效范围，避免高亮丢失
watch(totalCount, (count) => {
  if (activeIndex.value >= count) {
    activeIndex.value = count > 0 ? count - 1 : 0
  }
})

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

// 锁定态禁止任何面板交互（鼠标选中 / 过滤切换）
const setActiveIndex = (index) => {
  if (isAppLocked()) return
  activeIndex.value = index
}

const selectFilter = (filterId) => {
  if (isAppLocked()) return
  activeFilter.value = filterId
}

// 执行选择 (支持深链直达 Skill / MCP)
const handleItemClick = (item) => {
  if (isAppLocked()) {
    closePalette()
    return
  }
  closePalette()
  if (item.type === 'agent') {
    router.push(`/product/${item.categoryId}/${item.id}`)
  } else if (item.type === 'skill') {
    router.push({ path: '/skills', query: { skill: item.id } })
  } else if (item.type === 'mcp') {
    router.push({ path: '/mcp', query: { mcp: item.id } })
  } else if (item.type === 'action' && item.handler) {
    item.handler()
  }
}

const executeActiveItem = () => {
  const current = orderedFlatResults.value[activeIndex.value]
  if (current) {
    handleItemClick(current)
  }
}

// 打开/关闭
const openPalette = () => {
  if (isAppLocked()) {
    isOpen.value = false
    searchQuery.value = ''
    activeIndex.value = 0
    return
  }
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

// 快捷键全局监听 (独占 Cmd+K / Ctrl+K)
const handleKeyDown = (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (isAppLocked()) {
      closePalette()
      return
    }
    if (isOpen.value) {
      closePalette()
    } else {
      openPalette()
    }
  }
}

// 锁定层可能在面板打开后出现，监听 DOM 变化立即关闭面板
let lockObserver = null

onMounted(() => {
  fetchCategories()
  fetchRepositoryIndex()
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('open-command-palette', openPalette)

  if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
    lockObserver = new MutationObserver(() => {
      if (isOpen.value && isAppLocked()) closePalette()
    })
    lockObserver.observe(document.documentElement, {
      attributes: true,
      childList: true,
      subtree: true,
      attributeFilter: ['data-app-locked', 'data-lock-overlay', 'class'],
    })
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('open-command-palette', openPalette)
  lockObserver?.disconnect()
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
  background: var(--overlay-backdrop);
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
  box-shadow: var(--shadow-elevated);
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
  background: var(--color-accent-bg);
  color: var(--color-accent);
  border-color: var(--color-accent-border);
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
  overflow: hidden;
}

.item-icon-img {
  width: 22px;
  height: 22px;
  border-radius: 4px;
  object-fit: contain;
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
  background: var(--color-tag-indigo-bg);
  color: var(--color-tag-indigo);
  font-weight: 600;
  line-height: 1.2;
  border: 1px solid var(--color-tag-indigo-border);
}

.item-tag-badge.tag-bot {
  background: var(--tag-bot-bg);
  color: var(--tag-bot-text);
  border-color: var(--tag-bot-border);
}

.item-badge {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 4px;
  font-weight: 600;
}

.badge-agent { background: var(--color-accent-bg); color: var(--color-accent); }
.badge-skill { background: var(--color-domain-ui-bg); color: var(--color-domain-ui); }
.badge-mcp { background: var(--color-domain-dev-bg); color: var(--color-domain-dev); }
.badge-action { background: var(--color-domain-strategy-bg); color: var(--color-domain-strategy); }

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
  color: var(--color-text-subtle);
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
