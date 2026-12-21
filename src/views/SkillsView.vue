<template>
  <div id="main-content" class="skills-page-layout">
    <!-- 专属全宽顶栏 -->
    <StandaloneTopNav subtitle="精选 Agent Skills 技能库" active-section="skill" />

    <!-- 极简高信噪比筛选与视图工具条 -->
    <header class="skills-toolbar-section">
      <div class="skills-toolbar-container">
        <div class="toolbar-primary-row">
          <!-- 大领域分类 Tabs -->
          <div class="category-tabs-group" role="tablist" aria-label="技能领域分类">
            <button
              v-for="cat in categoryTabOptions"
              :key="cat.id"
              type="button"
              class="category-tab-btn"
              :class="{
                'is-active': activeCategory === cat.id,
                [`theme-${cat.theme}`]: true,
              }"
              @click="activeCategory = cat.id"
            >
              <span class="cat-tab-icon">{{ cat.icon }}</span>
              <span>{{ cat.label }}</span>
            </button>
          </div>

          <!-- 搜索输入框 -->
          <div class="search-box">
            <MdiIcon :path="mdiMagnify" :size="14" class="search-icon" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="检索技能名称、核心准则或 Prompt 关键词..."
              class="search-input"
            />
            <button v-if="searchQuery" class="clear-search" aria-label="清空搜索" @click="searchQuery = ''">
              <MdiIcon :path="mdiClose" :size="13" />
            </button>
          </div>

          <!-- 右侧统计与视图模式切换器 -->
          <div class="toolbar-right-actions">
            <span class="results-count-text">共 <strong>{{ filteredSkills.length }}</strong> 款</span>

            <div class="view-mode-toggle" role="group" aria-label="视图模式切换">
              <button
                type="button"
                :class="{ 'is-active': viewMode === 'grid' }"
                title="全景 Bento 网格画廊模式"
                @click="setViewMode('grid')"
              >
                <MdiIcon :path="mdiViewGridOutline" :size="15" class="view-icon" />
                <span class="view-text">全景网格</span>
              </button>
              <button
                type="button"
                :class="{ 'is-active': viewMode === 'split' }"
                title="左右分栏对比工作台模式"
                @click="setViewMode('split')"
              >
                <MdiIcon :path="mdiViewAgendaOutline" :size="15" class="view-icon" />
                <span class="view-text">分栏工作台</span>
              </button>
            </div>
          </div>
        </div>
      </div>
        <div class="filter-row" role="group" aria-label="来源筛选">
          <span class="filter-row-label">来源</span>
          <button
            type="button"
            class="filter-tag"
            :class="{ 'is-active': activeHost === 'all' }"
            :aria-pressed="activeHost === 'all'"
            @click="activeHost = 'all'"
          >
            全部来源
          </button>
          <button
            v-for="host in visibleHostOptions"
            :key="host"
            type="button"
            class="filter-tag"
            :class="{ 'is-active': activeHost === host }"
            :aria-pressed="activeHost === host"
            @click="activeHost = host"
          >
            {{ host }}
          </button>
          <button
            v-if="hiddenHostCount > 0"
            type="button"
            class="filter-tag is-more"
            :aria-expanded="showAllHosts"
            @click="showAllHosts = !showAllHosts"
          >
            {{ showAllHosts ? '收起' : `更多 ${hiddenHostCount} 个` }}
          </button>
        </div>
    </header>

    <!-- 模式 A：全景 Bento 网格画廊模式 (默认首选) -->
    <main v-if="viewMode === 'grid'" class="grid-view-main">
      <div class="grid-view-container">
        <div v-if="filteredSkills.length" class="bento-gallery-grid">
          <article
            v-for="skill in filteredSkills"
            :key="skill.id"
            class="gallery-bento-card"
            :class="`theme-${skill.categoryTheme || 'ui'}`"
            @click="openSkillDrawer(skill)"
          >
            <!-- 卡片头部：图标 + 标题 + 分类胶囊 -->
            <div class="card-header-bar">
              <div class="card-icon-box">
                <span class="skill-big-emoji">{{ skill.icon }}</span>
              </div>
              <div class="card-header-meta">
                <div class="card-title-line">
                  <h3 class="card-name">{{ skill.name }}</h3>
                  <span class="category-badge" :class="`badge-${skill.categoryTheme || 'ui'}`">
                    {{ skill.categoryTag || 'Skill' }}
                  </span>
                </div>
              </div>
            </div>

            <!-- 卡片主体：精准定位描述 -->
            <p class="card-summary">{{ skill.description }}</p>

            <!-- 核心执行准则前瞻 (Key Principles Preview) -->
            <div v-if="skill.keyPrinciples?.length" class="card-principles-preview">
              <div class="principles-badge-title">
                <MdiIcon :path="mdiLightbulbOutline" :size="12" />
                核心准则精要:
              </div>
              <ul class="principles-mini-list">
                <li v-for="(p, idx) in skill.keyPrinciples.slice(0, 2)" :key="idx" class="mini-principle-item">
                  <span class="bullet-dot">▸</span>
                  <span class="bullet-text">{{ p }}</span>
                </li>
              </ul>
            </div>

            <!-- 卡片底部即时操作区 -->
            <div class="card-actions-footer" @click.stop>
              <!-- 终端 CLI 安装命令条 (点击一键复制指令) -->
              <div
                class="cmd-snippet-bar"
                :class="{ 'is-copied': copiedTarget === `cmd-${skill.id}` }"
                :title="`点击复制安装指令: ${skill.installCommand || `npx skills add ${skill.name}`}`"
                @click="copyText(skill.installCommand || `npx skills add ${skill.name}`, `cmd-${skill.id}`)"
              >
                <div class="cmd-code-content">
                  <span class="cmd-prompt-symbol">$</span>
                  <code class="cmd-text">{{ skill.installCommand || `npx skills add ${skill.name}` }}</code>
                </div>
                <span class="cmd-copy-btn">
                  <MdiIcon :path="copiedTarget === `cmd-${skill.id}` ? mdiCheck : mdiClipboardTextOutline" :size="13" />
                  {{ copiedTarget === `cmd-${skill.id}` ? '已复制' : '复制' }}
                </span>
              </div>

              <!-- 快捷操作按钮组 (Prompt + 详情) -->
              <div class="footer-btn-row">
                <button
                  type="button"
                  class="action-btn action-copy-prompt"
                  :class="{ 'is-copied': copiedTarget === `prompt-${skill.id}` }"
                  title="一键复制完整 Prompt SOP 规则"
                  @click="copyText(skill.promptSnippet, `prompt-${skill.id}`)"
                >
                  <MdiIcon :path="copiedTarget === `prompt-${skill.id}` ? mdiCheck : mdiClipboardTextOutline" :size="14" class="btn-icon" />
                  <span>{{ copiedTarget === `prompt-${skill.id}` ? '已复制 Prompt' : '复制 Prompt' }}</span>
                </button>

                <button
                  type="button"
                  class="action-btn action-view-detail"
                  title="展开查看完整 SOP 规则与参数"
                  @click="openSkillDrawer(skill)"
                >
                  <span>SOP 详情</span>
                  <MdiIcon :path="mdiChevronRight" :size="13" />
                </button>
              </div>
            </div>
          </article>
        </div>

        <!-- 空状态提示 -->
        <div v-else class="empty-state-card">
          <MdiIcon :path="mdiMagnify" :size="30" class="empty-emoji" />
          <h3 class="empty-title">未找到匹配的 Agent Skill</h3>
          <p class="empty-desc">请尝试调整搜索关键词或选择其它领域分类。</p>
          <button type="button" class="btn-empty-reset" @click="clearAllFilters">重置全部筛选条件</button>
        </div>
      </div>
    </main>

    <!-- 模式 B：左右分栏对比工作台模式 (经典深度研读) -->
    <main v-else class="workbench-main">
      <div class="workbench-container">
        <!-- 左栏：技能列表 (36%) -->
        <section class="left-pane" aria-label="技能列表">
          <div class="pane-stats-row">
            <span class="pane-stats-title">精选技能列表</span>
            <span class="count-pill">{{ filteredSkills.length }} 款技能</span>
          </div>

          <div class="skills-scroll-list">
            <div
              v-for="skill in filteredSkills"
              :key="skill.id"
              class="skill-bento-card"
              :class="[
                `theme-${skill.categoryTheme || 'ui'}`,
                { 'is-selected': selectedSkill?.id === skill.id },
              ]"
              @click="selectedSkill = skill"
            >
              <div class="card-top-row">
                <span class="card-icon">{{ skill.icon }}</span>
                <div class="card-meta-right">
                  <div class="card-title-row">
                    <h3 class="card-title">{{ skill.name }}</h3>
                    <span class="category-tag-pill" :class="`pill-${skill.categoryTheme || 'ui'}`">
                      {{ skill.categoryTag || 'Skill' }}
                    </span>
                  </div>
                </div>
              </div>

              <p class="card-desc">{{ skill.description }}</p>
            </div>

            <div v-if="!filteredSkills.length" class="empty-hint">
              <span>未找到符合条件的 Skill 技能</span>
            </div>
          </div>
        </section>

        <!-- 右栏：常驻全景规则工作台 (64%) -->
        <section class="right-pane" aria-label="技能规则工作台">
          <template v-if="selectedSkill">
            <!-- 头部概览卡片 -->
            <div class="workbench-header-card" :class="`theme-border-${selectedSkill.categoryTheme || 'ui'}`">
              <div class="header-main-info">
                <span class="workbench-big-icon" :class="`icon-bg-${selectedSkill.categoryTheme || 'ui'}`">
                  {{ selectedSkill.icon }}
                </span>
                <div class="header-text-block">
                  <div class="title-and-badge">
                    <h1 class="workbench-skill-name">{{ selectedSkill.name }}</h1>
                    <span class="badge-category-main" :class="`badge-${selectedSkill.categoryTheme || 'ui'}`">
                      {{ selectedSkill.categoryTag || 'Skill SOP' }}
                    </span>
                    <span class="badge-sop">规范标准</span>
                  </div>
                  <p class="workbench-skill-desc">{{ selectedSkill.description }}</p>
                </div>
              </div>
            </div>

            <!-- 核心执行准则清单 (Key Principles) -->
            <div v-if="selectedSkill.keyPrinciples?.length" class="workbench-box-card principles-box">
              <div class="box-header-row">
                <span class="box-heading">
                  <MdiIcon :path="mdiLightbulbOutline" :size="14" />
                  核心执行准则 & 规范要求
                </span>
              </div>
              <ul class="principles-list">
                <li v-for="(p, idx) in selectedSkill.keyPrinciples" :key="idx" class="principle-item">
                  <span class="principle-bullet">▸</span>
                  <span>{{ p }}</span>
                </li>
              </ul>
            </div>

            <!-- CLI 命令卡片 -->
            <div class="workbench-box-card">
              <div class="box-header-row">
                <span class="box-heading">CLI 安装与调用指令</span>
                <button
                  type="button"
                  class="btn-copy-action"
                  :class="`btn-color-${selectedSkill.categoryTheme || 'ui'}`"
                  @click="copyText(selectedSkill.installCommand || `npx skills add ${selectedSkill.name}`, 'cmd')"
                >
                  <MdiIcon :path="copiedTarget === 'cmd' ? mdiCheck : mdiClipboardTextOutline" :size="13" />
                  {{ copiedTarget === 'cmd' ? '已复制命令' : '复制安装指令' }}
                </button>
              </div>
              <div class="code-box-single">
                <code>{{ selectedSkill.installCommand || `npx skills add ${selectedSkill.name}` }}</code>
              </div>
            </div>

            <!-- 核心 Prompt 规则预览器 -->
            <div class="workbench-box-card flex-grow-box">
              <div class="box-header-row">
                <span class="box-heading">核心 Prompt 规则 / SKILL.md 指南</span>
                <button
                  type="button"
                  class="btn-copy-action"
                  :class="`btn-color-${selectedSkill.categoryTheme || 'ui'}`"
                  @click="copyText(selectedSkill.promptSnippet, 'prompt')"
                >
                  <MdiIcon :path="copiedTarget === 'prompt' ? mdiCheck : mdiClipboardTextOutline" :size="13" />
                  {{ copiedTarget === 'prompt' ? '已复制 Prompt' : '一键复制完整 Prompt' }}
                </button>
              </div>
              <div class="code-box-editor">
                <pre><code>{{ selectedSkill.promptSnippet }}</code></pre>
              </div>
            </div>

            <!-- 底部操作与外部链接 -->
            <div class="workbench-footer-actions">
              <div class="footer-links">
                <a
                  v-if="selectedSkill.githubRepo"
                  :href="`https://github.com/${selectedSkill.githubRepo}`"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="action-link-btn"
                >
                  <MdiIcon :path="mdiGithub" :size="14" />
                  <span>GitHub 源码</span>
                  <MdiIcon :path="mdiOpenInNew" :size="12" />
                </a>
                <a
                  v-if="selectedSkill.url"
                  :href="selectedSkill.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="action-link-btn"
                >
                  <MdiIcon :path="mdiBookOpenVariant" :size="14" />
                  <span>官方指南</span>
                  <MdiIcon :path="mdiOpenInNew" :size="12" />
                </a>
              </div>

              <button
                type="button"
                class="btn-hero-primary"
                :class="`btn-bg-${selectedSkill.categoryTheme || 'ui'}`"
                @click="copyText(selectedSkill.promptSnippet, 'full')"
              >
                <MdiIcon :path="copiedTarget === 'full' ? mdiCheck : mdiClipboardTextOutline" :size="14" />
                {{ copiedTarget === 'full' ? '规则已复制到剪贴板' : '一键复制完整 Skill 规则' }}
              </button>
            </div>
          </template>
        </section>
      </div>
    </main>

    <!-- 滑出式抽屉全景工作台 (Drawer Workbench for Grid View) -->
    <Teleport to="body">
      <Transition name="drawer-fade">
        <div v-if="isDrawerOpen && drawerSkill" class="drawer-overlay-backdrop" @click="closeSkillDrawer">
          <div class="drawer-slide-content" role="dialog" aria-modal="true" aria-label="技能详情" tabindex="-1" ref="drawerContentRef" @click.stop>
            <!-- 抽屉顶栏控制器 -->
            <div class="drawer-header-controls">
              <div class="drawer-nav-switches">
                <button
                  type="button"
                  class="btn-nav-switch"
                  :disabled="currentSkillIndex <= 0"
                  title="查看上一个技能"
                  @click="navigateSkill(-1)"
                >
                  <MdiIcon :path="mdiChevronLeft" :size="13" />
                  上一个
                </button>
                <button
                  type="button"
                  class="btn-nav-switch"
                  :disabled="currentSkillIndex >= filteredSkills.length - 1"
                  title="查看下一个技能"
                  @click="navigateSkill(1)"
                >
                  下一个
                  <MdiIcon :path="mdiChevronRight" :size="13" />
                </button>
              </div>

              <div class="drawer-right-controls">
                <kbd class="esc-kbd-hint">ESC 退出</kbd>
                <button type="button" class="btn-drawer-close" aria-label="关闭抽屉" @click="closeSkillDrawer">
                  <MdiIcon :path="mdiClose" :size="16" />
                </button>
              </div>
            </div>

            <!-- 抽屉滚动主体 -->
            <div class="drawer-scroll-body">
              <!-- 头部概览卡片 -->
              <div class="workbench-header-card" :class="`theme-border-${drawerSkill.categoryTheme || 'ui'}`">
                <div class="header-main-info">
                  <span class="workbench-big-icon" :class="`icon-bg-${drawerSkill.categoryTheme || 'ui'}`">
                    {{ drawerSkill.icon }}
                  </span>
                  <div class="header-text-block">
                    <div class="title-and-badge">
                      <h1 class="workbench-skill-name">{{ drawerSkill.name }}</h1>
                      <span class="badge-category-main" :class="`badge-${drawerSkill.categoryTheme || 'ui'}`">
                        {{ drawerSkill.categoryTag || 'Skill SOP' }}
                      </span>
                    </div>
                    <p class="workbench-skill-desc">{{ drawerSkill.description }}</p>
                  </div>
                </div>
              </div>

              <!-- 适用场景：这些词回答的是「什么时候该用它」，
                   做成顶部筛选时每个都只通向一条结果，放到详情里才成立 -->
              <div v-if="drawerSkill.triggers?.length" class="drawer-scenario">
                <span class="drawer-scenario-label">适用场景</span>
                <div class="drawer-scenario-tags">
                  <span v-for="trigger in drawerSkill.triggers" :key="trigger" class="scenario-tag">{{ trigger }}</span>
                </div>
              </div>

              <!-- 核心准则清单 -->
              <div v-if="drawerSkill.keyPrinciples?.length" class="workbench-box-card principles-box">
                <div class="box-header-row">
                  <span class="box-heading">
                    <MdiIcon :path="mdiLightbulbOutline" :size="14" />
                    核心执行准则 & 规范要求
                  </span>
                </div>
                <ul class="principles-list">
                  <li v-for="(p, idx) in drawerSkill.keyPrinciples" :key="idx" class="principle-item">
                    <span class="principle-bullet">▸</span>
                    <span>{{ p }}</span>
                  </li>
                </ul>
              </div>

              <!-- CLI 命令卡片 -->
              <div class="workbench-box-card">
                <div class="box-header-row">
                  <span class="box-heading">CLI 安装与调用指令</span>
                  <button
                    type="button"
                    class="btn-copy-action"
                    :class="`btn-color-${drawerSkill.categoryTheme || 'ui'}`"
                    @click="copyText(drawerSkill.installCommand || `npx skills add ${drawerSkill.name}`, 'drawer-cmd')"
                  >
                    <MdiIcon :path="copiedTarget === 'drawer-cmd' ? mdiCheck : mdiClipboardTextOutline" :size="13" />
                    {{ copiedTarget === 'drawer-cmd' ? '已复制命令' : '复制安装指令' }}
                  </button>
                </div>
                <div class="code-box-single">
                  <code>{{ drawerSkill.installCommand || `npx skills add ${drawerSkill.name}` }}</code>
                </div>
              </div>

              <!-- Prompt 规则代码块 -->
              <div class="workbench-box-card flex-grow-box">
                <div class="box-header-row">
                  <span class="box-heading">核心 Prompt 规则 / SKILL.md 指南</span>
                  <button
                    type="button"
                    class="btn-copy-action"
                    :class="`btn-color-${drawerSkill.categoryTheme || 'ui'}`"
                    @click="copyText(drawerSkill.promptSnippet, 'drawer-prompt')"
                  >
                    <MdiIcon :path="copiedTarget === 'drawer-prompt' ? mdiCheck : mdiClipboardTextOutline" :size="13" />
                    {{ copiedTarget === 'drawer-prompt' ? '已复制 Prompt' : '一键复制完整 Prompt' }}
                  </button>
                </div>
                <div class="code-box-editor">
                  <pre><code>{{ drawerSkill.promptSnippet }}</code></pre>
                </div>
              </div>
            </div>

            <!-- 抽屉底部操作条 -->
            <div class="drawer-footer-actions">
              <div class="footer-links">
                <a
                  v-if="drawerSkill.githubRepo"
                  :href="`https://github.com/${drawerSkill.githubRepo}`"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="action-link-btn"
                >
                  <MdiIcon :path="mdiGithub" :size="14" />
                  <span>GitHub 源码</span>
                  <MdiIcon :path="mdiOpenInNew" :size="12" />
                </a>
                <a
                  v-if="drawerSkill.url"
                  :href="drawerSkill.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="action-link-btn"
                >
                  <MdiIcon :path="mdiBookOpenVariant" :size="14" />
                  <span>官方指南</span>
                  <MdiIcon :path="mdiOpenInNew" :size="12" />
                </a>
              </div>

              <button
                type="button"
                class="btn-hero-primary"
                :class="`btn-bg-${drawerSkill.categoryTheme || 'ui'}`"
                @click="copyText(drawerSkill.promptSnippet, 'drawer-full')"
              >
                <MdiIcon :path="copiedTarget === 'drawer-full' ? mdiCheck : mdiClipboardTextOutline" :size="14" />
                {{ copiedTarget === 'drawer-full' ? '规则已复制到剪贴板' : '一键复制完整 Skill 规则' }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  mdiBookOpenVariant,
  mdiCheck,
  mdiChevronLeft,
  mdiChevronRight,
  mdiClipboardTextOutline,
  mdiClose,
  mdiGithub,
  mdiLightbulbOutline,
  mdiMagnify,
  mdiOpenInNew,
  mdiViewAgendaOutline,
  mdiViewGridOutline,
} from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import StandaloneTopNav from '@/components/common/StandaloneTopNav.vue'
import { mcpCategories, skillCategories } from '@/mock/skills_and_mcp_seeds.js'

const allSkills = computed(() => {
  return skillCategories.flatMap((cat) => cat.sites || [])
})

// 视图模式: 'grid' (全景网格) | 'split' (分栏工作台)
const viewMode = ref('grid')
const activeCategory = ref('all')
const searchQuery = ref('')
const selectedSkill = ref(null)
const copiedTarget = ref('')

// 抽屉状态
const isDrawerOpen = ref(false)
const drawerSkill = ref(null)
const drawerContentRef = ref(null)
let elementFocusedBeforeDrawer = null

const route = useRoute()
const router = useRouter()

const CATEGORY_THEME_BY_ID = {
  'skills-design-ui': 'ui',
  'skills-search-research': 'search',
  'skills-dev-workflow': 'dev',
  'skills-brainstorm-strategy': 'strategy',
}

// 领域 Tab、宿主/来源与触发词均从数据推导，避免硬编码后与种子数据脱节
const categoryTabOptions = computed(() => [
  { id: 'all', label: '全部领域', icon: '✨', theme: 'all' },
  ...skillCategories.map((cat) => ({
    id: cat.id,
    label: cat.name || cat.tag || cat.id,
    icon: cat.icon || '✨',
    theme: CATEGORY_THEME_BY_ID[cat.id] || 'ui',
  })),
])

const activeHost = ref('all')
const showAllHosts = ref(false)
// 来源按覆盖面排序：Antigravity / Claude Code / Codex / Cursor 各覆盖 12–15 个技能，
// 其余八个来源各自只对应 1 个技能。全部摊开会把首屏内容推下去，所以默认只露前四个。
const hostOptions = computed(() => {
  const counter = new Map()
  allSkills.value.forEach((skill) => {
    ;(skill.ecosystem || []).forEach((host) => counter.set(host, (counter.get(host) || 0) + 1))
  })
  return [...counter.entries()].sort((a, b) => b[1] - a[1]).map(([host]) => host)
})
const visibleHostOptions = computed(() => {
  if (showAllHosts.value) return hostOptions.value
  const top = hostOptions.value.slice(0, 4)
  // 当前选中的来源必须始终可见，否则收起后看不到自己筛了什么
  if (activeHost.value !== 'all' && !top.includes(activeHost.value)) top.push(activeHost.value)
  return top
})
const hiddenHostCount = computed(() => Math.max(0, hostOptions.value.length - visibleHostOptions.value.length))

// 支持 ?skill / ?mcp / ?id 深链：进入页面或 query 变化时打开对应详情
const applyDeepLink = () => {
  const { skill, mcp, id } = route.query
  const skillTarget = skill || id
  if (skillTarget) {
    const target = String(skillTarget).toLowerCase()
    const match = allSkills.value.find(
      (item) =>
        item.id === skillTarget ||
        String(item.name || '').toLowerCase() === target,
    )
    if (match) {
      activeCategory.value = 'all'
      activeHost.value = 'all'
      searchQuery.value = ''
      drawerSkill.value = match
      isDrawerOpen.value = true
      return
    }
  }
  if (mcp) {
    const target = String(mcp).toLowerCase()
    const allMcps = mcpCategories.flatMap((cat) => cat.sites || [])
    const match = allMcps.find(
      (item) => item.id === mcp || String(item.name || '').toLowerCase() === target,
    )
    if (match) router.push({ name: 'mcp', query: { mcp: match.id } })
  }
}
watch(() => route.query, applyDeepLink, { immediate: true, flush: 'post' })

// 打开抽屉时把焦点移入对话框，关闭后还原到触发元素，满足键盘/读屏访问需求
watch(isDrawerOpen, (open) => {
  if (open) {
    elementFocusedBeforeDrawer = document.activeElement
    nextTick(() => drawerContentRef.value?.focus())
  } else {
    elementFocusedBeforeDrawer?.focus?.()
    elementFocusedBeforeDrawer = null
  }
})

const filteredSkills = computed(() => {
  const catId = activeCategory.value
  const query = searchQuery.value.trim().toLowerCase()

  return allSkills.value.filter((skill) => {
    // 1. 分类过滤
    if (catId !== 'all') {
      const parentCat = skillCategories.find((c) => c.sites?.some((s) => s.id === skill.id))
      if (parentCat?.id !== catId) return false
    }
    if (activeHost.value !== 'all' && !(skill.ecosystem || []).includes(activeHost.value)) return false

    // 2. 搜索关键字过滤 (技能名、描述、分类标签、核心准则、GitHub 仓库、Prompt 全文)
    if (!query) return true
    const searchString = [
      skill.name,
      skill.description,
      skill.categoryTag,
      ...(skill.keyPrinciples || []),
      skill.githubRepo || '',
      skill.promptSnippet || '',
    ]
      .join(' ')
      .toLowerCase()

    return searchString.includes(query)
  })
})

// 当前抽屉在列表中的索引
const currentSkillIndex = computed(() => {
  if (!drawerSkill.value) return -1
  return filteredSkills.value.findIndex((s) => s.id === drawerSkill.value.id)
})

const navigateSkill = (direction) => {
  const newIndex = currentSkillIndex.value + direction
  if (newIndex >= 0 && newIndex < filteredSkills.value.length) {
    drawerSkill.value = filteredSkills.value[newIndex]
  }
}

// 默认选中
watch(
  filteredSkills,
  (skills) => {
    if (skills.length && (!selectedSkill.value || !skills.some((s) => s.id === selectedSkill.value.id))) {
      selectedSkill.value = skills[0]
    }
  },
  { immediate: true }
)

const SKILLS_VIEW_MODE_KEY = 'agent_nav_skills_view_mode'
const LEGACY_SKILLS_VIEW_MODE_KEY = 'mao_nav_skills_view_mode'

const setViewMode = (mode) => {
  viewMode.value = mode
  try {
    localStorage.setItem(SKILLS_VIEW_MODE_KEY, mode)
  } catch {
    // ignore
  }
}

const clearAllFilters = () => {
  activeCategory.value = 'all'
  activeHost.value = 'all'
  searchQuery.value = ''
}

const openSkillDrawer = (skill) => {
  drawerSkill.value = skill
  isDrawerOpen.value = true
}

const closeSkillDrawer = () => {
  isDrawerOpen.value = false
}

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

// 键盘监听 ESC 关闭抽屉
const handleKeyDown = (e) => {
  if (e.key === 'Escape' && isDrawerOpen.value) {
    closeSkillDrawer()
  }
}

onMounted(() => {
  try {
    const saved = localStorage.getItem(SKILLS_VIEW_MODE_KEY) || localStorage.getItem(LEGACY_SKILLS_VIEW_MODE_KEY)
    if (saved === 'grid' || saved === 'split') {
      viewMode.value = saved
    }
  } catch {
    // ignore
  }
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
})
</script>

<style scoped>
.skills-page-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-background-soft);
}

/* 顶部极简单行工具栏 */
.skills-toolbar-section {
  background: var(--color-background);
  border-bottom: 1px solid var(--color-border);
  padding: 12px 24px;
  position: sticky;
  top: 60px;
  z-index: 80;
  backdrop-filter: blur(12px);
}

.skills-toolbar-container {
  max-width: 1600px;
  margin: 0 auto;
}

.toolbar-primary-row {
  display: flex;
  align-items: center;
  gap: 16px;
  justify-content: space-between;
  flex-wrap: wrap;
}

/* 大领域分类 Tabs */
.category-tabs-group {
  display: flex;
  gap: 6px;
  background: var(--color-background-soft);
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
}

.category-tab-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 7px;
  border: none;
  background: transparent;
  color: var(--color-text-meta);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s cubic-bezier(0.16, 1, 0.3, 1);
}

.category-tab-btn:hover {
  color: var(--color-heading);
}

.category-tab-btn:active {
  transform: scale(0.96);
}

.category-tab-btn.is-active {
  background: var(--color-background);
  color: var(--color-heading);
  font-weight: 700;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.category-tab-btn.is-active.theme-ui { color: var(--color-domain-ui); }
.category-tab-btn.is-active.theme-search { color: var(--color-domain-search); }
.category-tab-btn.is-active.theme-dev { color: var(--color-success); }
.category-tab-btn.is-active.theme-strategy { color: var(--color-warning); }

/* 搜索框 */
.search-box {
  flex: 1;
  min-width: 260px;
  max-width: 480px;
  display: flex;
  align-items: center;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 9px;
  padding: 6px 12px;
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

/* 右侧操作区 */
.toolbar-right-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.results-count-text {
  color: var(--color-text-subtle);
  font-size: 13px;
}

.results-count-text strong {
  color: var(--color-domain-ui);
}

/* 筛选行。此前这里用的是 Tailwind 工具类（flex / gap-2 / px-3 …），
   但项目并未安装 Tailwind，布局完全没生效：标签无间距、无内边距，
   在窄行里挤成一片。这里补上真正的实现。 */
.filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-xs);
  margin-top: var(--space-sm);
}

.filter-row-label {
  margin-right: var(--space-xs);
  color: var(--color-text-subtle);
  font-size: var(--text-label-sm);
  letter-spacing: 0.02em;
}

.filter-tag {
  display: inline-flex;
  align-items: center;
  padding: 3px var(--space-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-background);
  color: var(--color-text-meta);
  font-size: var(--text-label-sm);
  font-weight: 500;
  line-height: 1.5;
  cursor: pointer;
  transition: color var(--duration-feedback) ease-out,
              background-color var(--duration-feedback) ease-out,
              border-color var(--duration-feedback) ease-out;
}

.filter-tag:hover {
  background: var(--color-background-mute);
  border-color: var(--color-border-hover);
  color: var(--color-heading);
}

.filter-tag.is-active {
  background: var(--color-accent-bg);
  border-color: var(--color-accent-border);
  color: var(--color-accent);
  font-weight: 600;
}

/* 「更多 N 个」是展开动作，不是筛选条件，用虚线区分开 */
.filter-tag.is-more {
  background: transparent;
  border-style: dashed;
  border-color: var(--color-border);
  color: var(--color-text-subtle);
}

.filter-tag.is-more:hover {
  background: transparent;
  border-color: var(--color-border-hover);
  color: var(--color-heading);
}

/* 详情抽屉：适用场景 */
.drawer-scenario {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  margin: 0 0 var(--space-md);
}

.drawer-scenario-label {
  flex-shrink: 0;
  padding-top: 3px;
  color: var(--color-text-subtle);
  font-size: var(--text-label-sm);
  letter-spacing: 0.02em;
}

.drawer-scenario-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.scenario-tag {
  padding: 2px var(--space-sm);
  border-radius: var(--radius-pill);
  background: var(--color-background-mute);
  color: var(--color-text-meta);
  font-size: var(--text-label-sm);
  line-height: 1.5;
}

/* ==========================================================================
   模式 A：全景 Bento 网格画廊模式 (Gallery Grid)
   ========================================================================== */
.grid-view-main {
  flex: 1;
  padding: 24px 24px 40px;
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
}

.bento-gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 18px;
}

.gallery-bento-card {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
}

.gallery-bento-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
}

.gallery-bento-card.theme-ui:hover { border-color: var(--color-domain-ui); box-shadow: 0 8px 24px color-mix(in srgb, var(--color-domain-ui) 12%, transparent); }
.gallery-bento-card.theme-search:hover { border-color: var(--color-domain-search); box-shadow: 0 8px 24px color-mix(in srgb, var(--color-domain-search) 12%, transparent); }
.gallery-bento-card.theme-dev:hover { border-color: var(--color-success); box-shadow: 0 8px 24px color-mix(in srgb, var(--color-success) 12%, transparent); }
.gallery-bento-card.theme-strategy:hover { border-color: var(--color-warning); box-shadow: 0 8px 24px var(--color-domain-strategy-bg); }

.card-header-bar {
  display: flex;
  align-items: center;
  gap: 12px;
}

.card-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.card-header-meta {
  flex: 1;
  min-width: 0;
}

.card-title-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.card-name {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--color-heading);
}

.category-badge {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
}

.category-badge.badge-ui { background: color-mix(in srgb, var(--color-domain-ui) 12%, transparent); color: var(--color-domain-ui); }
.category-badge.badge-search { background: color-mix(in srgb, var(--color-domain-search) 12%, transparent); color: var(--color-domain-search); }
.category-badge.badge-dev { background: color-mix(in srgb, var(--color-success) 12%, transparent); color: var(--color-success); }
.category-badge.badge-strategy { background: var(--color-domain-strategy-bg); color: var(--color-warning); }

.card-summary {
  margin: 0;
  font-size: 13px;
  color: var(--color-text-body);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 准则前瞻 */
.card-principles-preview {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.principles-badge-title {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--color-heading);
}

.principles-mini-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mini-principle-item {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 11.5px;
  color: var(--color-text-meta);
  line-height: 1.4;
}

.bullet-dot {
  color: var(--color-success);
  font-size: 10px;
}

.bullet-text {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 卡片操作区 */
.card-actions-footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid var(--color-border);
  margin-top: auto;
}

/* 终端 CLI 安装命令条 */
.cmd-snippet-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11.5px;
  cursor: pointer;
  transition: all 0.15s ease;
  user-select: none;
}

.cmd-snippet-bar:hover {
  background: var(--color-background-mute);
  border-color: color-mix(in srgb, var(--color-domain-ui) 40%, transparent);
}

.cmd-snippet-bar:active {
  transform: scale(0.985);
}

.cmd-snippet-bar.is-copied {
  background: color-mix(in srgb, var(--color-success) 12%, transparent);
  border-color: var(--color-success);
}

.cmd-code-content {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
  overflow: hidden;
}

.cmd-prompt-symbol {
  color: var(--color-domain-ui);
  font-weight: 700;
  flex-shrink: 0;
}

.cmd-snippet-bar.is-copied .cmd-prompt-symbol {
  color: var(--color-success);
}

.cmd-text {
  font-family: inherit;
  color: var(--color-heading);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 500;
}

.cmd-copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 600;
  color: var(--color-text-subtle);
  padding: 2px 7px;
  border-radius: 4px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  flex-shrink: 0;
  margin-left: 8px;
  transition: all 0.15s ease;
}

.cmd-snippet-bar:hover .cmd-copy-btn {
  color: var(--color-domain-ui);
  border-color: color-mix(in srgb, var(--color-domain-ui) 30%, transparent);
}

.cmd-snippet-bar.is-copied .cmd-copy-btn {
  color: var(--color-success);
  border-color: var(--color-success);
  background: color-mix(in srgb, var(--color-success) 15%, transparent);
}

/* 底部操作按钮行 */
.footer-btn-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-heading);
}

.action-btn:hover {
  background: var(--color-background-mute);
  border-color: var(--color-domain-ui);
  color: var(--color-domain-ui);
}

.action-btn:active {
  transform: scale(0.96);
}

.action-copy-prompt {
  flex: 1;
}

.action-copy-prompt.is-copied {
  background: color-mix(in srgb, var(--color-success) 15%, transparent);
  color: var(--color-success);
  border-color: var(--color-success);
}

.action-view-detail {
  flex: 1;
  color: var(--color-text-meta);
}

/* 空状态 */
.empty-state-card {
  text-align: center;
  padding: 80px 20px;
  background: var(--color-background);
  border: 1px dashed var(--color-border);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.empty-emoji {
  color: var(--color-text-subtle);
}

.empty-title {
  margin: 0;
  font-size: 17px;
  color: var(--color-heading);
}

.empty-desc {
  margin: 0;
  font-size: 13px;
  color: var(--color-text-subtle);
}

.btn-empty-reset {
  margin-top: 8px;
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  background: var(--color-domain-ui);
  color: white;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

/* ==========================================================================
   模式 B：左右分栏对比工作台模式 (Split View)
   ========================================================================== */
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
  height: calc(100vh - 180px);
}

.left-pane {
  width: 36%;
  min-width: 340px;
  max-width: 440px;
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  background: var(--color-background-soft);
}

.pane-stats-row {
  padding: 14px 18px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pane-stats-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-heading);
}

.count-pill {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--color-domain-ui) 15%, transparent);
  color: var(--color-domain-ui);
  font-weight: 700;
}

.skills-scroll-list {
  flex: 1;
  overflow-y: auto;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skill-bento-card {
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

.skill-bento-card:hover {
  transform: translateY(-1px);
}

.skill-bento-card:active {
  transform: scale(0.98);
}

.skill-bento-card.theme-ui.is-selected {
  border-color: var(--color-domain-ui);
  background: color-mix(in srgb, var(--color-domain-ui) 5%, transparent);
  box-shadow: 0 0 0 1.5px var(--color-domain-ui);
}
.skill-bento-card.theme-search.is-selected {
  border-color: var(--color-domain-search);
  background: color-mix(in srgb, var(--color-domain-search) 5%, transparent);
  box-shadow: 0 0 0 1.5px var(--color-domain-search);
}
.skill-bento-card.theme-dev.is-selected {
  border-color: var(--color-success);
  background: color-mix(in srgb, var(--color-success) 5%, transparent);
  box-shadow: 0 0 0 1.5px var(--color-success);
}
.skill-bento-card.theme-strategy.is-selected {
  border-color: var(--color-warning);
  background: color-mix(in srgb, var(--color-domain-strategy) 5%, transparent);
  box-shadow: 0 0 0 1.5px var(--color-warning);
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

.card-meta-right {
  flex: 1;
  min-width: 0;
}

.card-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-title {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: var(--color-heading);
}

.category-tag-pill {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 4px;
  font-weight: 600;
}

.pill-ui { background: color-mix(in srgb, var(--color-domain-ui) 12%, transparent); color: var(--color-domain-ui); }
.pill-search { background: color-mix(in srgb, var(--color-domain-search) 12%, transparent); color: var(--color-domain-search); }
.pill-dev { background: color-mix(in srgb, var(--color-success) 12%, transparent); color: var(--color-success); }
.pill-strategy { background: var(--color-domain-strategy-bg); color: var(--color-warning); }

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

.empty-hint {
  text-align: center;
  padding: 60px 10px;
  color: var(--color-text-subtle);
  font-size: 13px;
}

/* 右侧全景工作台 */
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
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-bg-ui { background: color-mix(in srgb, var(--color-domain-ui) 10%, transparent); border: 1px solid color-mix(in srgb, var(--color-domain-ui) 20%, transparent); }
.icon-bg-search { background: color-mix(in srgb, var(--color-domain-search) 10%, transparent); border: 1px solid color-mix(in srgb, var(--color-domain-search) 20%, transparent); }
.icon-bg-dev { background: color-mix(in srgb, var(--color-success) 10%, transparent); border: 1px solid color-mix(in srgb, var(--color-success) 20%, transparent); }
.icon-bg-strategy { background: color-mix(in srgb, var(--color-domain-strategy) 10%, transparent); border: 1px solid color-mix(in srgb, var(--color-domain-strategy) 20%, transparent); }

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

.badge-category-main {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 700;
}

.badge-ui { background: color-mix(in srgb, var(--color-domain-ui) 15%, transparent); color: var(--color-domain-ui); }
.badge-search { background: color-mix(in srgb, var(--color-domain-search) 15%, transparent); color: var(--color-domain-search); }
.badge-dev { background: color-mix(in srgb, var(--color-success) 15%, transparent); color: var(--color-success); }
.badge-strategy { background: color-mix(in srgb, var(--color-domain-strategy) 15%, transparent); color: var(--color-warning); }

.badge-sop {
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

/* 核心准则卡片 */
.principles-box {
  background: color-mix(in srgb, var(--color-success) 4%, transparent);
  border-color: color-mix(in srgb, var(--color-success) 25%, transparent);
}

.principles-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.principle-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  color: var(--color-heading);
  line-height: 1.5;
}

.principle-bullet {
  color: var(--color-success);
  font-weight: 700;
}

/* 通用 Workbench 盒子 */
.workbench-box-card {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.box-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.box-heading {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--color-heading);
}

.btn-copy-action {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: none;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  padding: 3px 8px;
  border-radius: 6px;
  transition: all 0.15s ease;
}

.btn-color-ui { color: var(--color-domain-ui); }
.btn-color-search { color: var(--color-domain-search); }
.btn-color-dev { color: var(--color-success); }
.btn-color-strategy { color: var(--color-warning); }

.btn-copy-action:hover {
  background: color-mix(in srgb, var(--color-domain-ui) 12%, transparent);
}

.code-box-single {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 10px 14px;
}

.code-box-single code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 13px;
  color: var(--color-heading);
}

.flex-grow-box {
  flex: 1;
  min-height: 220px;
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
  color: var(--color-domain-ui);
  border-color: var(--color-domain-ui);
}

.btn-hero-primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: white;
  border: none;
  padding: 9px 20px;
  border-radius: 9px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.btn-hero-primary:hover { opacity: 0.9; }
.btn-hero-primary:active { transform: scale(0.96); }

.btn-bg-ui { background: var(--color-domain-ui); }
.btn-bg-search { background: var(--color-domain-search); }
.btn-bg-dev { background: var(--color-success); }
.btn-bg-strategy { background: var(--color-warning); }

/* ==========================================================================
   抽屉式工作台 (Slide-Over Drawer)
   ========================================================================== */
.drawer-overlay-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
}

.drawer-slide-content {
  width: 100%;
  max-width: 680px;
  height: 100vh;
  background: var(--color-background);
  border-left: 1px solid var(--color-border);
  box-shadow: -8px 0 32px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.drawer-header-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-background-soft);
}

.drawer-nav-switches {
  display: flex;
  gap: 8px;
}

.btn-nav-switch {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-heading);
  cursor: pointer;
}

.btn-nav-switch:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.drawer-right-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.esc-kbd-hint {
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  color: var(--color-text-subtle);
  font-family: monospace;
}

.btn-drawer-close {
  background: transparent;
  border: none;
  font-size: 16px;
  color: var(--color-text-meta);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
}

.btn-drawer-close:hover {
  background: var(--color-background-mute);
  color: var(--color-heading);
}

.drawer-scroll-body {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.drawer-footer-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 16px 24px;
  border-top: 1px solid var(--color-border);
  background: var(--color-background-soft);
}

/* 抽屉过渡动画 */
.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 0.25s ease;
}

.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}

.drawer-fade-enter-active .drawer-slide-content,
.drawer-fade-leave-active .drawer-slide-content {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.drawer-fade-enter-from .drawer-slide-content {
  transform: translateX(100%);
}

.drawer-fade-leave-to .drawer-slide-content {
  transform: translateX(100%);
}

@media (max-width: 900px) {
  .skills-toolbar-section {
    padding: 10px 12px;
    top: 50px;
  }
  .toolbar-primary-row {
    gap: 10px;
  }
  .category-tabs-group {
    width: 100%;
    overflow-x: auto;
    flex-wrap: nowrap;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .category-tabs-group::-webkit-scrollbar {
    display: none;
  }
  .category-tab-btn {
    flex-shrink: 0;
    white-space: nowrap;
  }
  .search-box {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }
  .toolbar-right-actions {
    width: 100%;
    justify-content: space-between;
  }
  .grid-view-main {
    padding: 16px 12px 32px;
  }
  .workbench-container {
    flex-direction: column;
    height: auto;
  }
  .left-pane {
    width: 100%;
    max-width: none;
  }
  .bento-gallery-grid {
    grid-template-columns: 1fr;
  }
}
</style>
