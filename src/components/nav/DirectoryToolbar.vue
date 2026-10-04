<template>
  <div class="directory-toolbar-wrapper">
    <!-- Hero 横幅区 -->
    <section class="directory-hero" aria-labelledby="directory-title">
      <div class="hero-content">
        <p class="directory-eyebrow">
          <span class="count-highlight">{{ filteredSiteCount }}</span> agents across
          <span class="count-highlight">{{ visibleCategoryCount }}</span> categories
        </p>
        <h1 id="directory-title" class="hero-title">发现值得收藏的开源 AI Agent 与自动化神器</h1>
        <p class="directory-intro">一站式精准检索全网开源自主智能体、多 Agent 协同框架与专业生产力工作台。</p>
      </div>

      <!-- 右侧精选专区快捷触发入口 -->
      <div class="showcase-quick-triggers">
        <router-link
          to="/skills"
          class="quick-showcase-btn skill-trigger-btn"
          title="打开精选 Agent Skills 专区"
        >
          <span class="btn-icon">⚡</span>
          <span class="btn-text">精选 Skills 专区</span>
          <span class="badge-count skill-badge">{{ totalSkillsCount }}款</span>
        </router-link>

        <router-link
          to="/mcp"
          class="quick-showcase-btn mcp-trigger-btn"
          title="打开精选 MCP Servers 协议中心"
        >
          <span class="btn-icon">🔌</span>
          <span class="btn-text">精选 MCP 协议中心</span>
          <span class="badge-count mcp-badge">{{ totalMcpCount }}款</span>
        </router-link>
      </div>
    </section>

    <!-- 筛选工具条 -->
    <section class="directory-toolbar" aria-label="工具筛选">
      <!-- 平台快捷筛选 -->
      <div class="quick-filters-row">
        <div class="directory-quick-filters" role="group" aria-label="平台快捷筛选">
          <button
            v-for="filter in quickFilters"
            :key="filter.id"
            type="button"
            class="filter-pill"
            :class="{ 'is-active': activeQuickFilter === filter.id }"
            :aria-pressed="activeQuickFilter === filter.id"
            @click="$emit('update:activeQuickFilter', filter.id)"
          >
            {{ filter.label }}
          </button>
        </div>

        <!-- 视图切换 (网格/列表) -->
        <div class="directory-view-toggle" role="group" aria-label="查看方式">
          <button
            type="button"
            class="view-btn"
            :class="{ 'is-active': viewMode === 'grid' }"
            aria-label="网格查看"
            title="网格查看"
            @click="$emit('update:viewMode', 'grid')"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 3h8v8H3V3zm0 10h8v8H3v-8zM13 3h8v8h-8V3zm0 10h8v8h-8v-8z"/>
            </svg>
          </button>
          <button
            type="button"
            class="view-btn"
            :class="{ 'is-active': viewMode === 'list' }"
            aria-label="列表查看"
            title="列表查看"
            @click="$emit('update:viewMode', 'list')"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 4h18v2H3V4zm0 7h18v2H3v-2zm0 7h18v2H3v-2z"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- 能力胶囊标签行 -->
      <div class="capability-pills-row" aria-label="能力标签">
        <span class="pills-label">能力标签:</span>
        <div class="pills-container">
          <button
            type="button"
            class="cap-pill"
            :class="{ 'is-active': activeCapability === 'all' }"
            @click="$emit('update:activeCapability', 'all')"
          >
            全部
          </button>
          <button
            v-for="capability in capabilityFilters"
            :key="capability"
            type="button"
            class="cap-pill"
            :class="{
              'is-active': activeCapability === capability,
              'cap-pill-bot': capability === 'Bot'
            }"
            @click="$emit('update:activeCapability', capability)"
          >
            {{ capability }}
          </button>
        </div>
      </div>

      <!-- 排序与下拉组合行 -->
      <div class="filter-dropdowns-row">
        <!-- 分类选择 -->
        <label class="toolbar-select-label">
          <span class="label-text">分类:</span>
          <select
            :value="activeCategoryId"
            @change="$emit('update:activeCategoryId', $event.target.value)"
            class="toolbar-select"
          >
            <option value="all">全部分类</option>
            <option
              v-for="category in categories"
              :key="category.id"
              :value="String(category.id)"
            >
              {{ category.name }}
            </option>
          </select>
        </label>

        <!-- 排序选择 -->
        <label class="toolbar-select-label">
          <span class="label-text">排序:</span>
          <select
            :value="sortMode"
            @change="$emit('update:sortMode', $event.target.value)"
            class="toolbar-select"
          >
            <option value="default">默认顺序</option>
            <option value="name">名称 A-Z</option>
            <option value="updated">最近更新</option>
          </select>
        </label>

        <!-- 清除全部筛选 -->
        <button
          v-if="hasActiveFilters"
          type="button"
          class="clear-filters-btn"
          @click="$emit('clear-filters')"
        >
          ✕ 清除筛选
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { skillCategories, mcpCategories } from '@/mock/skills_and_mcp_seeds.js'

const totalSkillsCount = computed(() => {
  return skillCategories.reduce((total, cat) => total + (cat.sites?.length || 0), 0)
})

const totalMcpCount = computed(() => {
  return mcpCategories.reduce((total, cat) => total + (cat.sites?.length || 0), 0)
})

defineProps({
  filteredSiteCount: {
    type: Number,
    default: 0,
  },
  visibleCategoryCount: {
    type: Number,
    default: 0,
  },
  categories: {
    type: Array,
    default: () => [],
  },
  activeCategoryId: {
    type: String,
    default: 'all',
  },
  activeQuickFilter: {
    type: String,
    default: 'all',
  },
  activeCapability: {
    type: String,
    default: 'all',
  },
  sortMode: {
    type: String,
    default: 'default',
  },
  viewMode: {
    type: String,
    default: 'grid',
  },
  hasActiveFilters: {
    type: Boolean,
    default: false,
  },
  quickFilters: {
    type: Array,
    default: () => [],
  },
  capabilityFilters: {
    type: Array,
    default: () => [],
  },
})

defineEmits([
  'update:activeCategoryId',
  'update:activeQuickFilter',
  'update:activeCapability',
  'update:sortMode',
  'update:viewMode',
  'clear-filters',
])
</script>

<style scoped>
.directory-toolbar-wrapper {
  margin-bottom: 24px;
}

.directory-hero {
  padding: 24px 0 16px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
}

.hero-content {
  flex: 1;
  min-width: 280px;
}

.directory-eyebrow {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-accent);
  margin: 0 0 6px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.count-highlight {
  font-weight: 700;
}

.hero-title {
  font-size: 24px;
  font-weight: 800;
  color: var(--color-heading);
  margin: 0 0 8px;
  letter-spacing: -0.5px;
}

.directory-intro {
  font-size: 14px;
  color: var(--color-text-meta);
  margin: 0;
  line-height: 1.5;
}

/* 右侧展馆快捷入口 */
.showcase-quick-triggers {
  display: flex;
  gap: 10px;
}

.quick-showcase-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background: var(--color-background);
  color: var(--color-heading);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
  transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}

.quick-showcase-btn:hover {
  transform: translateY(-1px);
}

.quick-showcase-btn:active {
  transform: scale(0.96);
}

.skill-trigger-btn:hover {
  border-color: #8b5cf6;
  background: rgba(139, 92, 246, 0.08);
}

.mcp-trigger-btn:hover {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.08);
}

.btn-icon {
  font-size: 15px;
}

.badge-count {
  font-size: 10.5px;
  padding: 1px 6px;
  border-radius: 6px;
  font-weight: 700;
}

.skill-badge {
  background: rgba(139, 92, 246, 0.15);
  color: #8b5cf6;
}

.mcp-badge {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

/* 工具条主体 */
.directory-toolbar {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.quick-filters-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.directory-quick-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.filter-pill {
  padding: 6px 12px;
  border-radius: 20px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-text-body);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.filter-pill:hover {
  border-color: var(--color-accent);
  color: var(--color-heading);
}

.filter-pill.is-active {
  background: var(--color-accent-fill);
  border-color: var(--color-accent-fill);
  color: #ffffff;
  font-weight: 600;
}

.directory-view-toggle {
  display: flex;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 2px;
  gap: 2px;
}

.view-btn {
  padding: 5px 8px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--color-text-subtle);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
}

.view-btn:hover {
  color: var(--color-heading);
}

.view-btn.is-active {
  background: var(--color-background);
  color: var(--color-heading);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

/* 能力标签行 */
.capability-pills-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 10px;
  border-top: 1px solid var(--color-border);
}

.pills-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-subtle);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.pills-container {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cap-pill {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.cap-pill:hover {
  color: var(--color-heading);
  background: var(--color-background-mute);
}

.cap-pill.is-active {
  background: rgba(30, 102, 209, 0.12);
  color: var(--color-accent);
  border-color: rgba(30, 102, 209, 0.3);
  font-weight: 600;
}

.cap-pill.cap-pill-bot.is-active {
  background: var(--tag-bot-bg, rgba(16, 185, 129, 0.15));
  color: var(--tag-bot-text, #059669);
  border-color: var(--tag-bot-border, rgba(16, 185, 129, 0.35));
}

/* 下拉与排序行 */
.filter-dropdowns-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--color-border);
}

.toolbar-select-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: var(--color-text-meta);
}

.toolbar-select {
  padding: 5px 10px;
  border-radius: 6px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-heading);
  font-size: 12.5px;
  font-weight: 500;
  outline: none;
  cursor: pointer;
}

.toolbar-select:focus {
  border-color: var(--color-accent);
}

.clear-filters-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px dashed var(--color-border);
  background: transparent;
  color: var(--color-text-subtle);
  font-size: 12px;
  cursor: pointer;
  margin-left: auto;
  transition: all 0.15s ease;
}

.clear-filters-btn:hover {
  color: #ff4d4f;
  border-color: #ff4d4f;
}

@media (max-width: 768px) {
  .directory-hero {
    padding: 16px 0 12px;
    gap: 12px;
  }

  .hero-title {
    font-size: 19px;
    line-height: 1.35;
    margin: 0 0 6px;
  }

  .directory-intro {
    font-size: 13px;
  }

  .showcase-quick-triggers {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .quick-showcase-btn {
    justify-content: center;
    padding: 8px 10px;
    font-size: 12px;
  }

  .directory-toolbar {
    padding: 12px;
    gap: 10px;
    border-radius: 12px;
  }

  .quick-filters-row {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .directory-quick-filters {
    overflow-x: auto;
    flex-wrap: nowrap;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 2px;
    scrollbar-width: none;
  }

  .directory-quick-filters::-webkit-scrollbar {
    display: none;
  }

  .filter-pill {
    flex-shrink: 0;
    padding: 5px 12px;
    font-size: 12px;
  }

  .directory-view-toggle {
    align-self: flex-start;
  }

  .capability-pills-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    padding-top: 8px;
  }

  .pills-container {
    width: 100%;
    overflow-x: auto;
    flex-wrap: nowrap;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 4px;
    scrollbar-width: none;
  }

  .pills-container::-webkit-scrollbar {
    display: none;
  }

  .cap-pill {
    flex-shrink: 0;
    padding: 4px 8px;
    font-size: 11.5px;
  }

  .filter-dropdowns-row {
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 8px;
  }

  .toolbar-select-label {
    flex: 1;
    min-width: 120px;
    font-size: 12px;
  }

  .toolbar-select {
    width: 100%;
    font-size: 13px;
    padding: 6px 8px;
  }

  .clear-filters-btn {
    width: 100%;
    text-align: center;
    margin-left: 0;
    margin-top: 4px;
    padding: 6px;
  }
}
</style>
