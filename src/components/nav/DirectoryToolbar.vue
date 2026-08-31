<template>
  <div class="directory-toolbar-wrapper">
    <!-- Hero 横幅区 -->
    <section class="directory-hero" aria-labelledby="directory-title">
      <div class="hero-content">
        <p class="directory-eyebrow">
          <span class="count-highlight">{{ filteredSiteCount }}</span> tools across
          <span class="count-highlight">{{ visibleCategoryCount }}</span> categories
        </p>
        <h1 id="directory-title" class="hero-title">发现值得收藏的 AI Agent 与开源工具</h1>
        <p class="directory-intro">按能力与平台精准检索你的数字工作台，快速找到下一件趁手的开源神器。</p>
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
        <span class="pills-label">能力特性:</span>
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
            :class="{ 'is-active': activeCapability === capability }"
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
  padding: 32px 0 20px;
}

.directory-eyebrow {
  margin: 0 0 8px;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-meta);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.count-highlight {
  color: var(--color-accent);
  font-weight: 700;
}

.hero-title {
  margin: 0 0 10px;
  font-size: 28px;
  font-weight: 800;
  color: var(--color-heading);
  letter-spacing: -0.03em;
  line-height: 1.25;
}

.directory-intro {
  margin: 0;
  font-size: 15px;
  color: var(--color-text-body);
}

.directory-toolbar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
}

.quick-filters-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.directory-quick-filters {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.filter-pill {
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  border: 1px solid var(--color-border);
  background: var(--color-background);
  color: var(--color-text);
  cursor: pointer;
  transition: all 0.15s ease;
}

.filter-pill:hover {
  border-color: var(--color-border-hover);
  color: var(--color-heading);
}

.filter-pill.is-active {
  background: var(--color-accent-fill);
  border-color: var(--color-accent-fill);
  color: #ffffff;
}

.directory-view-toggle {
  display: flex;
  align-items: center;
  gap: 2px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 2px;
}

.view-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--color-text-meta);
  cursor: pointer;
  transition: all 0.15s ease;
}

.view-btn.is-active {
  background: var(--color-background-mute);
  color: var(--color-accent);
}

.capability-pills-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 4px;
}

.pills-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--color-text-subtle);
  flex-shrink: 0;
}

.pills-container {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.cap-pill {
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  border: 1px dashed var(--color-border);
  background: var(--color-background);
  color: var(--color-text-body);
  cursor: pointer;
  transition: all 0.15s ease;
}

.cap-pill:hover {
  border-style: solid;
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.cap-pill.is-active {
  border-style: solid;
  border-color: var(--color-accent);
  background: rgba(30, 102, 209, 0.08);
  color: var(--color-accent);
  font-weight: 600;
}

.filter-dropdowns-row {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  padding-top: 4px;
  border-top: 1px solid var(--color-border);
  margin-top: 4px;
}

.toolbar-select-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}

.label-text {
  color: var(--color-text-meta);
  font-weight: 500;
}

.toolbar-select {
  padding: 5px 10px;
  border-radius: 6px;
  border: 1px solid var(--color-border);
  background: var(--color-background);
  color: var(--color-text);
  font-size: 13px;
  outline: none;
  cursor: pointer;
}

.toolbar-select:focus {
  border-color: var(--color-accent);
}

.clear-filters-btn {
  margin-left: auto;
  padding: 5px 12px;
  border-radius: 6px;
  border: 1px solid rgba(255, 77, 79, 0.3);
  background: rgba(255, 77, 79, 0.06);
  color: #ff4d4f;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.clear-filters-btn:hover {
  background: rgba(255, 77, 79, 0.12);
  border-color: #ff4d4f;
}
</style>
