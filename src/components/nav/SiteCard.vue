<template>
  <article
    class="site-card nav-card-shell"
    data-card-spotlight=""
    :class="{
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
              <template v-for="(seg, idx) in nameSegments" :key="idx">
                <mark v-if="seg.match" class="search-mark">{{ seg.text }}</mark>
                <template v-else>{{ seg.text }}</template>
              </template>
            </h3>
            <span v-if="isFeatured" class="site-featured-badge" title="头部标杆精选 Agent">
              <MdiIcon :path="mdiStar" :size="11" />
              旗舰
            </span>
            <span v-if="site.tag" class="site-tag-badge" :class="'tag-' + site.tag.toLowerCase()">{{ site.tag }}</span>
          </div>

        </div>

        <p class="site-description">
          <template v-for="(seg, idx) in descSegments" :key="idx">
            <mark v-if="seg.match" class="search-mark">{{ seg.text }}</mark>
            <template v-else>{{ seg.text }}</template>
          </template>
        </p>

        <!-- 核心特性亮点 (Feature Highlight Snippet) -->
        <div v-if="featureHighlight && !searchMatchLabel" class="site-feature-preview">
          <MdiIcon :path="mdiStarFourPoints" :size="12" class="feature-spark" />
          <span class="feature-text">{{ featureHighlight }}</span>
        </div>

        <!-- 匹配线索（若通过技术栈、Topic等搜索命中） -->
        <p v-if="searchMatchLabel" class="site-search-match">
          <MdiIcon class="match-icon" :path="mdiTarget" :size="12" />
          <span>{{ searchMatchLabel }}</span>
        </p>

        <!-- 平台支持 -->
        <div class="site-platforms">
          <PlatformSupport v-if="platforms.length" :platforms="platforms" compact />
          <span v-if="showCategoryBadge" class="site-category-badge">{{ category.name }}</span>
        </div>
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
        <MdiIcon :path="mdiOpenInNew" :size="12" />
      </a>

      <span v-if="Number.isFinite(catalogInfo?.stars)" class="stars" :title="'GitHub Stars · ' + catalogInfo.stars">
        {{ formatStars(catalogInfo.stars) }}
      </span>
      <!-- 更新徽标：有仓库数据显示日期；无仓库数据用「未关联」占位，保持 footer 三栏对齐 -->
      <div
        class="site-update-badge"
        :class="`is-${updateState}`"
        :title="hasValidUpdate ? `最后更新: ${updateTimeLabel}` : '未关联 GitHub 仓库'"
      >
        <MdiIcon :path="mdiUpdate" :size="12" />
        <span>{{ hasValidUpdate ? updateTimeLabel : '未关联' }}</span>
      </div>

      <div class="footer-actions-group">
        <!-- ⭐️ 收藏/置顶按钮 -->
        <button
          type="button"
          class="pin-btn"
          :aria-pressed="isPinned"
          :class="{ 'is-pinned': isPinned }"
          :title="isPinned ? '取消置顶收藏' : '置顶收藏到常用'"
          :aria-label="isPinned ? '取消置顶收藏' : '置顶收藏到常用'"
          @click.stop="$emit('toggle-pin', productKey)"
        >
          <MdiIcon :path="isPinned ? mdiStar : mdiStarOutline" :size="15" class="pin-star" />
        </button>

        <!-- 对比按钮 -->
        <button
          type="button"
          class="compare-btn"
          :aria-pressed="isCompareSelected"
          :class="{ 'is-selected': isCompareSelected }"
          :title="isCompareSelected ? '从对比中移除' : '加入多工具对比'"
          :aria-label="isCompareSelected ? '从对比中移除' : '加入多工具对比'"
          @click.stop="$emit('toggle-compare', category, site)"
        >
          <MdiIcon :path="mdiCompare" :size="14" />
          <span class="compare-btn-text">{{ isCompareSelected ? '已对比' : '对比' }}</span>
        </button>
      </div>
    </footer>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { mdiStar, mdiStarOutline, mdiStarFourPoints, mdiUpdate, mdiTarget, mdiOpenInNew, mdiCompare } from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'
import PlatformSupport from '@/components/PlatformSupport.vue'
import { getSitePlatforms, getSiteShortDescription, formatStars } from '@/utils/catalogHelpers.js'
import { formatIsoDate } from '@/utils/formatDate.js'

const props = defineProps({
  site: {
    type: Object,
    required: true,
  },
  merged: Boolean,
  category: {
    type: Object,
    default: () => ({}),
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
    type: Object,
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
  return Boolean(props.category?.name && (props.searchQuery.trim() || props.merged))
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

const formatDate = (val) => formatIsoDate(val) || '暂无记录'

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

const nameSegments = computed(() => splitHighlight(props.site.name))
const descSegments = computed(() => splitHighlight(getSiteShortDescription(props.site, props.catalogInfo, '暂无详细介绍')))
</script>

<style scoped>
.site-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}

.site-card:hover {
  border-color: var(--color-accent-border);
}

/* 旗舰头部标杆卡片专属微质感提升 */
.site-card.is-featured {
  border-color: var(--color-accent-border);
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
}

.site-card.is-pinned {
  border-color: var(--color-pin-border);
}

.site-card.is-in-compare {
  border-color: var(--color-accent);
}

.site-card-body {
  padding: var(--space-md);
  cursor: pointer;
  outline: none;
  display: flex;
  gap: var(--space-md);
  flex: 1;
}

.site-card-body:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.site-card[data-card-spotlight]:focus-within {
  border-color: var(--color-accent);
}

.site-icon-wrapper {
  width: 48px;
  height: 48px;
  min-width: 48px;
  border-radius: var(--radius-md);
  background: var(--color-background-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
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
  font-size: var(--text-body-lg);
  font-weight: 600;
  color: var(--color-heading);
  line-height: 1.3;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color var(--duration-feedback) ease-out;
}

.site-card:hover .site-name {
  color: var(--color-accent);
}

.site-featured-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  font-size: var(--text-label-xs);
  font-weight: 500;
  line-height: 16px;
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--color-accent) 10%, transparent);
  color: var(--color-accent);
  border: 1px solid color-mix(in srgb, var(--color-accent) 22%, transparent);
  flex-shrink: 0;
}

.site-tag-badge {
  display: inline-flex;
  align-items: center;
  font-size: var(--text-label-xs);
  font-weight: 500;
  line-height: 16px;
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-sm);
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
  font-size: var(--text-label-sm);
  padding: 0 5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border-radius: var(--radius-sm);
  background: var(--color-background-mute);
  color: var(--color-text-meta);
  font-weight: 500;
  flex-shrink: 0;
}

.site-description {
  margin: 2px 0 0;
  font-size: var(--text-caption);
  color: var(--color-text-body);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 核心特性亮点提示：卡片内不再嵌套带边框的小块，改用细分隔线划分字段 */
.site-feature-preview {
  margin-top: var(--space-sm);
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  font-size: var(--text-label-sm);
  line-height: 1.4;
  color: var(--color-text-meta);
  background: none;
  border: 0;
  border-top: 1px solid var(--color-border);
  padding: var(--space-sm) 0 0;
  border-radius: 0;
}

.feature-spark {
  color: var(--color-accent);
  font-size: var(--text-label-xs);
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
  margin: var(--space-xs) 0 0;
  font-size: var(--text-label-sm);
  color: var(--color-accent);
  background: color-mix(in srgb, var(--color-accent) 6%, transparent);
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  width: fit-content;
}

.site-platforms { display: flex; align-items: center; justify-content: space-between; min-height: 21px; margin-top: auto; gap: 4px; }
.site-platforms :deep(.platform-support) { gap: 3px; }

.search-mark {
  background: var(--color-mark-bg);
  color: inherit;
  border-radius: var(--radius-sm);
  padding: 0 1px;
}

/* 底部操作区：整洁、高信噪比、主次分明 */
.site-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px;
  border-top: 1px solid var(--color-border);
  margin-top: auto;
  gap: 4px;
  font-size: var(--text-label-sm);
}

.card-action-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  color: var(--color-accent);
  text-decoration: none;
  font-weight: 500;
  font-size: var(--text-label-sm);
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-sm);
  background: var(--color-accent-bg);
  border: 1px solid transparent;
  transition: color var(--duration-feedback) ease-out,
              background-color var(--duration-feedback) ease-out;
}

.card-action-link:hover {
  background: color-mix(in srgb, var(--color-accent) 16%, transparent);
  text-decoration: none;
}

.site-update-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  font-size: var(--text-label-xs);
  color: var(--color-text-subtle);
}

.site-update-badge.is-ready {
  color: var(--color-text-meta);
}

.footer-actions-group {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.pin-btn,
.compare-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  border: 1px solid transparent;
  background: transparent;
  color: var(--color-text-meta);
  border-radius: var(--radius-sm);
  padding: var(--space-xs) var(--space-sm);
  font-size: var(--text-label-sm);
  cursor: pointer;
  transition: color var(--duration-feedback) ease-out,
              background-color var(--duration-feedback) ease-out,
              border-color var(--duration-feedback) ease-out;
}

.pin-btn .pin-star {
  color: currentColor;
}

.pin-btn.is-pinned .pin-star {
  color: var(--color-pin);
}

.pin-btn:hover {
  background: var(--color-pin-bg);
  color: var(--color-pin);
}

.compare-btn:hover {
  background: var(--color-accent-bg);
  color: var(--color-accent);
}

.compare-btn.is-selected {
  background: var(--color-accent-bg);
  border-color: var(--color-accent-border);
  color: var(--color-accent);
}

.stars { color: var(--color-text-body); font-variant-numeric: tabular-nums; white-space: nowrap; }
.site-card { container-type: inline-size; min-width: 0; min-height: 214px; }


.footer-actions-group { gap: 0; }
.site-update-badge { white-space: nowrap; }
@container (max-width: 360px) {
  .compare-btn-text { display: none; }
  .pin-btn, .compare-btn { padding-inline: 6px; }
  .site-card-footer { padding-inline: 10px; }
}
@media (max-width: 640px) {
  .site-card-body {
    padding: var(--space-md) var(--space-md) var(--space-sm);
    gap: var(--space-sm);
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
    padding: var(--space-xs) var(--space-md) var(--space-sm);
  }

  .pin-btn,
  .compare-btn {
    min-height: 36px;
    padding: var(--space-xs) var(--space-sm);
    font-size: var(--text-label-sm);
  }

}
</style>
