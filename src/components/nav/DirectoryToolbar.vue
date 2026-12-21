<template>
  <div class="directory-toolbar-wrapper">
    <!-- 精炼紧凑的标题与指标区 -->
    <section class="directory-hero" aria-labelledby="directory-title">
      <!-- 卷首版次行：年鉴的刊头，只承载版次、收录数与数据更新日 -->
      <div class="masthead-line">
        <span class="masthead-vol">Vol.{{ editionMajor }} · {{ editionLabel }}</span>
        <span class="masthead-catalog">
          收录 <strong>{{ totalSiteCount }}</strong> 款
          <template v-if="lastUpdatedLabel">
            <span class="masthead-sep">·</span>
            数据更新 <strong>{{ lastUpdatedLabel }}</strong>
          </template>
        </span>
      </div>

      <div class="hero-header-row">
        <h1 id="directory-title" class="hero-title">开源 AI Agent 智能体索引</h1>
        <div class="directory-stats-badge" aria-label="索引数据汇总">
          <span class="stats-dot"></span>
          <span class="stats-text">
            <strong>{{ filteredSiteCount }}</strong> 款已索引
            <span class="stats-sep">·</span>
            <strong>{{ visibleCategoryCount }}</strong> 大分类
          </span>
        </div>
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
            <MdiIcon v-if="filter.icon" :path="filter.icon" :size="15" />
            {{ filter.label }}
          </button>
        </div>

        <!-- 视图切换 (网格/列表) -->
        <div class="view-mode-toggle" role="group" aria-label="查看方式">
          <button
            type="button"
            :class="{ 'is-active': viewMode === 'grid' }"
            :aria-pressed="viewMode === 'grid'"
            aria-label="网格查看"
            title="网格查看"
            @click="$emit('update:viewMode', 'grid')"
          >
            <MdiIcon :path="mdiViewGrid" :size="17" />
          </button>
          <button
            type="button"
            :class="{ 'is-active': viewMode === 'list' }"
            :aria-pressed="viewMode === 'list'"
            aria-label="列表查看"
            title="列表查看"
            @click="$emit('update:viewMode', 'list')"
          >
            <MdiIcon :path="mdiViewList" :size="17" />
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
            <option value="stars">GitHub Stars</option>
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
          <MdiIcon :path="mdiClose" :size="13" />
          清除筛选
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { mdiClose, mdiViewGrid, mdiViewList } from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import pkg from '../../../package.json'

defineProps({
  filteredSiteCount: {
    type: Number,
    default: 0,
  },
  visibleCategoryCount: {
    type: Number,
    default: 0,
  },
  totalSiteCount: {
    type: Number,
    default: 0,
  },
  lastUpdatedLabel: {
    type: String,
    default: '',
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

// 刊头版次：主版本号作为卷号，当前年月作为刊期
const editionMajor = computed(() => {
  const major = Number(String(pkg.version).split('.')[0])
  return Number.isFinite(major) && major > 0 ? major : 1
})

const editionLabel = computed(() => {
  const now = new Date()
  return `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}`
})
</script>

<style scoped>
.directory-toolbar-wrapper {
  margin-bottom: 16px;
}

.directory-hero {
  padding: 10px 0 8px;
}

/* 卷首版次行：年鉴刊头。等宽小字 + 表格数字 + 通栏细线，
   只承载版次与真实数据，不做任何装饰 */
.masthead-line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-xs) var(--space-md);
  padding: var(--space-xs) 2px 10px;
  border-bottom: 1px solid var(--color-border);
  font-family: var(--font-mono);
  font-size: var(--text-label-xs);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-subtle);
  font-variant-numeric: tabular-nums;
}

.masthead-line strong {
  font-weight: 600;
  color: var(--color-text-meta);
}

.masthead-sep {
  color: var(--color-border-hover);
}

.hero-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.hero-title {
  font-size: var(--text-title-lg);
  font-weight: 600;
  color: var(--color-heading);
  margin: 0;
  letter-spacing: -0.015em;
}

.directory-stats-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  font-size: var(--text-label-sm);
  color: var(--color-text-meta);
}

.directory-stats-badge .stats-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-accent);
}

.directory-stats-badge .stats-sep {
  color: var(--color-border-hover);
  margin: 0 2px;
}

.directory-stats-badge strong {
  color: var(--color-heading);
  font-weight: 600;
}

/* 工具条主体 */
.directory-toolbar {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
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
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  padding: 5px 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  font-size: var(--text-label-sm);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--duration-feedback) ease-out;
}

.filter-pill:hover {
  border-color: var(--color-border-hover);
  color: var(--color-heading);
  background: var(--color-background-mute);
}

.filter-pill:active {
  transform: scale(0.97);
}

.filter-pill.is-active {
  background: var(--color-accent-bg);
  border-color: var(--color-accent-border);
  color: var(--color-accent);
  font-weight: 600;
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
  font-size: var(--text-label-sm);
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
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  font-size: var(--text-label-sm);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--duration-feedback) ease-out;
}

.cap-pill:hover {
  color: var(--color-heading);
  background: var(--color-background-mute);
}

.cap-pill.is-active {
  background: var(--color-accent-bg);
  color: var(--color-accent);
  border-color: var(--color-accent-border);
  font-weight: 600;
}

.cap-pill.cap-pill-bot.is-active {
  background: var(--tag-bot-bg);
  color: var(--tag-bot-text);
  border-color: var(--tag-bot-border);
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
  font-size: var(--text-label-sm);
  color: var(--color-text-meta);
}

.toolbar-select-label .label-text {
  flex-shrink: 0;
  white-space: nowrap;
}

.toolbar-select {
  padding: 5px 10px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-heading);
  font-size: var(--text-label-sm);
  font-weight: 500;
  outline: none;
  cursor: pointer;
}

.toolbar-select:focus {
  border-color: var(--color-accent);
}

.clear-filters-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  padding: 4px 10px;
  border-radius: var(--radius-md);
  border: 1px dashed var(--color-border);
  background: transparent;
  color: var(--color-text-subtle);
  font-size: var(--text-label-sm);
  cursor: pointer;
  margin-left: auto;
  transition: all var(--duration-feedback) ease-out;
}

.clear-filters-btn:hover {
  color: var(--color-danger);
  border-color: var(--color-danger);
}

@media (max-width: 768px) {
  .directory-hero {
    padding: 12px 0 10px;
  }

  .hero-header-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .hero-title {
    font-size: var(--text-title-md);
    line-height: 1.3;
  }

  .directory-toolbar {
    padding: 12px;
    gap: 10px;
    border-radius: var(--radius-lg);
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
    min-height: 36px;
    font-size: var(--text-label-sm);
  }

  .view-mode-toggle {
    align-self: flex-start;
  }

  .view-mode-toggle > button {
    min-width: 40px;
    min-height: 36px;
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
    min-height: 36px;
    font-size: var(--text-label-sm);
  }

  .filter-dropdowns-row {
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 8px;
  }

  .toolbar-select-label {
    flex: 1;
    min-width: 0;
    font-size: var(--text-label-sm);
  }

  .toolbar-select {
    width: 100%;
    font-size: var(--text-caption);
    padding: 6px 8px;
    min-height: 36px;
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
