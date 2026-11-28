<template>
  <article
    class="site-card"
    :class="{
      'is-list-view': viewMode === 'list',
      'is-pinned': isPinned,
      'is-in-compare': isCompareSelected,
      'is-featured': isFeatured,
    }"
  >
    <!-- 卡片主体（点击查看详情） -->
    <div
      class="site-card-body"
      tabindex="0"
      role="button"
      :aria-label="`查看 ${site.name} 的产品详情`"
      @click="$emit('open-details', site, category)"
      @keydown.enter="$emit('open-details', site, category)"
      @keydown.space.prevent="$emit('open-details', site, category)"
    >
      <div class="site-icon-wrapper">
        <img
          :src="site.icon"
          :alt="site.name"
          class="site-icon"
          width="32"
          height="32"
          loading="lazy"
          decoding="async"
          @error="handleImageError"
        />
      </div>

      <div class="site-info">
        <div class="site-header-line">
          <div class="site-title-wrapper">
            <h3 class="site-name">
              <template v-for="(seg, idx) in getNameSegments()" :key="idx">
                <mark v-if="seg.match" class="search-mark">{{ seg.text }}</mark>
                <template v-else>{{ seg.text }}</template>
              </template>
            </h3>
            <span v-if="isFeatured" class="site-featured-badge" title="头部标杆精选 Agent">★ 旗舰</span>
            <span v-if="site.tag" class="site-tag-badge" :class="'tag-' + site.tag.toLowerCase()">{{ site.tag }}</span>
          </div>
          <span v-if="showCategoryBadge" class="site-category-badge">{{ category.name }}</span>
        </div>

        <p class="site-description">
          <template v-for="(seg, idx) in getDescSegments()" :key="idx">
            <mark v-if="seg.match" class="search-mark">{{ seg.text }}</mark>
            <template v-else>{{ seg.text }}</template>
          </template>
        </p>

        <!-- 核心特性亮点 (Feature Highlight Snippet) -->
        <div v-if="featureHighlight" class="site-feature-preview">
          <span class="feature-spark" aria-hidden="true">✦</span>
          <span class="feature-text">{{ featureHighlight }}</span>
        </div>

        <!-- 匹配线索（若通过技术栈、Topic等搜索命中） -->
        <p v-if="searchMatchLabel" class="site-search-match">
          <svg class="match-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <circle cx="12" cy="12" r="6"></circle>
            <circle cx="12" cy="12" r="2"></circle>
          </svg>
          <span>{{ searchMatchLabel }}</span>
        </p>

        <!-- 平台支持 -->
        <PlatformSupport
          v-if="platforms.length"
          class="site-platforms"
          :platforms="platforms"
          compact
        />
      </div>
    </div>

    <!-- 卡片底部独立操作区 -->
    <footer class="site-card-footer">
      <a
        :href="site.url"
        target="_blank"
        rel="noopener noreferrer"
        class="card-action-link"
        title="打开产品主页"
        @click.stop
      >
        <span>访问官网</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" y1="14" x2="21" y2="3"/>
        </svg>
      </a>

      <!-- 仅在有有效维护/更新数据时展示 GitHub 更新徽标，避免无仓库商业产品出现灰色“未关联”报错感 -->
      <div
        v-if="hasValidUpdate"
        class="site-update-badge"
        :class="`is-${updateState}`"
        :title="`最后更新: ${updateTimeLabel}`"
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
        </svg>
        <span>{{ updateTimeLabel }}</span>
      </div>

      <div class="footer-actions-group">
        <!-- ⭐️ 收藏/置顶按钮 -->
        <button
          type="button"
          class="pin-btn"
          :class="{ 'is-pinned': isPinned }"
          :title="isPinned ? '取消置顶收藏' : '置顶收藏到常用'"
          :aria-label="isPinned ? '取消置顶收藏' : '置顶收藏到常用'"
          @click.stop="$emit('toggle-pin', productKey)"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" stroke-width="2" aria-hidden="true">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        </button>

        <!-- 对比按钮 -->
        <button
          type="button"
          class="compare-btn"
          :class="{ 'is-selected': isCompareSelected }"
          :title="isCompareSelected ? '从对比中移除' : '加入多工具对比'"
          :aria-label="isCompareSelected ? '从对比中移除' : '加入多工具对比'"
          @click.stop="$emit('toggle-compare', category, site)"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8 14H7v-2h4v2zm0-4H7v-2h4v2zm0-4H7V7h4v2zm6 8h-4v-2h4v2zm0-4h-4v-2h4v2zm0-4h-4V7h4v2z"/>
          </svg>
          <span class="compare-btn-text">{{ isCompareSelected ? '已对比' : '对比' }}</span>
        </button>
      </div>
    </footer>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import PlatformSupport from '@/components/PlatformSupport.vue'
import { getSitePlatforms, getSiteShortDescription } from '@/utils/catalogHelpers.js'

const props = defineProps({
  site: {
    type: Object,
    required: true,
  },
  category: {
    type: Object,
    default: () => ({}),
  },
  viewMode: {
    type: String,
    default: 'grid',
  },
  isPinned: {
    type: Boolean,
    default: false,
  },
  isCompareSelected: {
    type: Boolean,
    default: false,
  },
  searchQuery: {
    type: String,
    default: '',
  },
  searchMatchLabel: {
    type: String,
    default: '',
  },
  catalogInfo: {
    type: [Object, null],
    default: null,
  },
  updateInfo: {
    type: Object,
    default: () => ({ state: 'unavailable' }),
  },
})

defineEmits(['open-details', 'toggle-pin', 'toggle-compare'])

const productKey = computed(() => `${props.category?.id || 'cat'}:${props.site?.id || 'site'}`)

const isFeatured = computed(() => {
  return props.category?.id === 'featured-agents' || props.site?.featured === true || props.site?.tag === 'Featured'
})

const showCategoryBadge = computed(() => {
  return Boolean(props.category?.name && (props.searchQuery.trim() || props.viewMode === 'list'))
})

const featureHighlight = computed(() => {
  if (!props.site?.features?.length) return ''
  const first = props.site.features[0]
  if (!first) return ''
  return first.length > 46 ? first.slice(0, 45) + '…' : first
})

const platforms = computed(() => getSitePlatforms(props.site, props.catalogInfo))

const updateState = computed(() => props.updateInfo?.state || 'unavailable')

const hasValidUpdate = computed(() => {
  return (updateState.value === 'ready' && Boolean(props.updateInfo?.pushedAt)) ||
         Boolean(props.catalogInfo?.pushedAt) ||
         updateState.value === 'loading'
})

const updateTimeLabel = computed(() => {
  if (updateState.value === 'ready' && props.updateInfo?.pushedAt) {
    return formatDate(props.updateInfo.pushedAt)
  }
  if (props.catalogInfo?.pushedAt) {
    return formatDate(props.catalogInfo.pushedAt)
  }
  if (updateState.value === 'loading') return '读取中'
  if (updateState.value === 'error') return '暂不可用'
  return '未关联'
})

const formatDate = (val) => {
  if (!val) return '暂无记录'
  const date = new Date(val)
  if (Number.isNaN(date.getTime())) return '暂无记录'
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

const handleImageError = (e) => {
  e.target.src = '/logo.png'
}

// 关键词高亮分割
const splitHighlight = (text = '') => {
  const q = props.searchQuery.trim().toLowerCase()
  if (!q || !text) return [{ text, match: false }]
  const lower = text.toLowerCase()
  const idx = lower.indexOf(q)
  if (idx === -1) return [{ text, match: false }]

  const before = text.slice(0, idx)
  const match = text.slice(idx, idx + q.length)
  const after = text.slice(idx + q.length)

  const res = []
  if (before) res.push({ text: before, match: false })
  res.push({ text: match, match: true })
  if (after) res.push({ text: after, match: false })
  return res
}

const getNameSegments = () => splitHighlight(props.site.name)
const getDescSegments = () => splitHighlight(getSiteShortDescription(props.site, props.catalogInfo, '暂无详细介绍'))
</script>

<style scoped>
.site-card {
  display: flex;
  flex-direction: column;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  overflow: hidden;
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.22s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.22s ease;
  position: relative;
  box-shadow: var(--shadow-card);
}

.site-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-accent-border);
  box-shadow: var(--shadow-elevated), 0 0 0 1px var(--color-accent-ring);
}

.site-card:active {
  transform: scale(0.985);
}

/* 旗舰头部标杆卡片专属微质感提升 */
.site-card.is-featured {
  border-color: var(--color-accent-border);
  box-shadow: var(--shadow-card);
}

.site-card.is-featured::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--color-accent), transparent 80%);
  pointer-events: none;
}

.site-card.is-featured:hover {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-elevated), 0 0 0 1px var(--color-accent);
}

.site-card.is-pinned {
  border-color: var(--color-pin-border);
  box-shadow: var(--shadow-card);
}

.site-card.is-in-compare {
  border-color: var(--color-accent);
}

.site-card-body {
  padding: 16px 16px 10px;
  cursor: pointer;
  outline: none;
  display: flex;
  gap: 14px;
  flex: 1;
}

.site-card-body:focus-visible {
  box-shadow: inset 0 0 0 2px var(--color-accent);
}

.site-icon-wrapper {
  width: 48px;
  height: 48px;
  min-width: 48px;
  border-radius: 12px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease;
}

.site-card:hover .site-icon-wrapper {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.site-icon {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.site-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.site-header-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.site-title-wrapper {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.site-name {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--color-heading);
  line-height: 1.3;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.15s ease;
}

.site-card:hover .site-name {
  color: var(--color-accent);
}

.site-featured-badge {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.2;
  padding: 1.5px 6px;
  border-radius: 4px;
  background: rgba(30, 102, 209, 0.1);
  color: var(--color-accent);
  border: 1px solid rgba(30, 102, 209, 0.22);
  flex-shrink: 0;
}

.site-tag-badge {
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.2;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--color-tag-indigo-bg);
  color: var(--color-tag-indigo);
  border: 1px solid var(--color-tag-indigo-border);
  flex-shrink: 0;
}

.site-tag-badge.tag-bot {
  background: var(--tag-bot-bg);
  color: var(--tag-bot-text);
  border-color: var(--tag-bot-border);
}

.site-category-badge {
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--color-background-mute);
  color: var(--color-text-meta);
  font-weight: 500;
  flex-shrink: 0;
}

.site-description {
  margin: 2px 0 0;
  font-size: 13px;
  color: var(--color-text-body);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 核心特性亮点提示 */
.site-feature-preview {
  margin-top: 6px;
  display: flex;
  align-items: flex-start;
  gap: 5px;
  font-size: 11.5px;
  line-height: 1.4;
  color: var(--color-text-meta);
  background: var(--color-background-soft);
  border: 1px dashed var(--color-border);
  padding: 4px 8px;
  border-radius: 6px;
}

.feature-spark {
  color: var(--color-accent);
  font-size: 11px;
  line-height: 1.3;
  flex-shrink: 0;
}

.feature-text {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.site-search-match {
  margin: 4px 0 0;
  font-size: 11.5px;
  color: var(--color-accent);
  background: rgba(30, 102, 209, 0.06);
  padding: 2px 6px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  width: fit-content;
}

.site-platforms {
  margin-top: 6px;
}

.search-mark {
  background: var(--color-mark-bg);
  color: inherit;
  border-radius: 2px;
  padding: 0 1px;
}

/* 底部操作区：整洁、高信噪比、主次分明 */
.site-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 14px 12px;
  background: transparent;
  gap: 8px;
  font-size: 12px;
}

.card-action-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--color-accent);
  text-decoration: none;
  font-weight: 600;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--color-accent-bg);
  border: 1px solid var(--color-accent-border);
  transition: all 0.15s ease;
}

.card-action-link:hover {
  background: var(--color-accent-fill);
  color: var(--color-on-primary);
  border-color: var(--color-accent-fill);
  text-decoration: none;
}

.site-update-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--color-text-subtle);
}

.site-update-badge.is-ready {
  color: var(--color-text-meta);
}

.footer-actions-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.pin-btn,
.compare-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border: 1px solid var(--color-border);
  background: var(--color-background);
  color: var(--color-text-meta);
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 11.5px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.pin-btn {
  padding: 4px 6px;
}

.pin-btn svg {
  fill: none;
  stroke: currentColor;
}

.pin-btn.is-pinned svg {
  fill: var(--color-pin-fill);
  stroke: var(--color-pin);
}

.pin-btn:hover {
  border-color: var(--color-pin-border);
  color: var(--color-pin);
}

.compare-btn:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.compare-btn.is-selected {
  background: var(--color-accent-fill);
  border-color: var(--color-accent-fill);
  color: var(--color-on-primary);
}

/* 列表模式视图 */
.site-card.is-list-view {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.site-card.is-list-view .site-card-body {
  padding: 12px 16px;
}

.site-card.is-list-view .site-icon-wrapper {
  width: 42px;
  height: 42px;
  min-width: 42px;
}

.site-card.is-list-view .site-icon {
  width: 28px;
  height: 28px;
}

.site-card.is-list-view .site-card-footer {
  border-top: none;
  border-left: 1px solid var(--color-border);
  background: transparent;
  padding: 12px 16px;
  flex-shrink: 0;
}

@media (max-width: 640px) {
  .site-card-body {
    padding: 14px 14px 10px;
    gap: 12px;
  }

  .site-icon-wrapper {
    width: 44px;
    height: 44px;
    min-width: 44px;
  }

  .site-icon {
    width: 28px;
    height: 28px;
  }

  .site-card-footer {
    padding: 4px 14px 12px;
  }

  .pin-btn,
  .compare-btn {
    min-height: 32px;
    padding: 6px 10px;
    font-size: 12px;
  }

  .site-card.is-list-view {
    flex-direction: column;
    align-items: stretch;
  }

  .site-card.is-list-view .site-card-footer {
    border-left: none;
    border-top: 1px solid var(--color-border);
  }
}
</style>
