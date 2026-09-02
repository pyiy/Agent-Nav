<template>
  <teleport to="body">
    <div v-if="visible" class="showcase-backdrop" @click="handleBackdropClick">
      <div class="showcase-modal" @click.stop>
        <!-- Modal Header -->
        <div class="modal-header">
          <div class="header-title-box">
            <div class="title-icon-badge">⚡</div>
            <div>
              <h2 class="modal-title">精选 Agent Skills 技能展馆</h2>
              <p class="modal-subtitle">精选高质感 Prompt 工作流与行动规范，赋能新一代 AI 智能体</p>
            </div>
          </div>
          <button type="button" class="close-modal-btn" @click="$emit('close')">✕</button>
        </div>

        <!-- Modal Body (左右分栏工作台) -->
        <div class="modal-body-split">
          <!-- 左栏：技能列表与筛选 (40%) -->
          <div class="left-pane">
            <!-- 搜索与生态过滤 -->
            <div class="pane-controls">
              <div class="search-box">
                <span class="search-icon">🔍</span>
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="搜索技能名称、触发场景或关键词..."
                  class="search-input"
                />
                <button v-if="searchQuery" class="clear-search" @click="searchQuery = ''">✕</button>
              </div>

              <!-- 生态筛选胶囊 -->
              <div class="eco-filter-pills">
                <button
                  v-for="eco in ecosystemOptions"
                  :key="eco.id"
                  type="button"
                  class="eco-pill"
                  :class="{ 'is-active': activeEcosystem === eco.id }"
                  @click="activeEcosystem = eco.id"
                >
                  {{ eco.label }}
                </button>
              </div>
            </div>

            <!-- 技能微卡片列表 -->
            <div class="skills-list-scroll">
              <div
                v-for="skill in filteredSkills"
                :key="skill.id"
                class="skill-bento-item"
                :class="{ 'is-selected': selectedSkill?.id === skill.id }"
                @click="selectedSkill = skill"
              >
                <div class="bento-item-header">
                  <span class="bento-icon">{{ skill.icon }}</span>
                  <div class="bento-titles">
                    <h4 class="bento-name">{{ skill.name }}</h4>
                    <div class="bento-ecos">
                      <span v-for="e in skill.ecosystem?.slice(0, 2)" :key="e" class="mini-eco-tag">
                        {{ e }}
                      </span>
                    </div>
                  </div>
                </div>
                <p class="bento-desc">{{ skill.description }}</p>
                <div v-if="skill.triggers?.length" class="bento-triggers">
                  <span v-for="t in skill.triggers.slice(0, 2)" :key="t" class="mini-trig">#{{ t }}</span>
                </div>
              </div>

              <div v-if="!filteredSkills.length" class="no-skills-hint">
                <span>未找到匹配的 Skill 技能</span>
              </div>
            </div>
          </div>

          <!-- 右栏：选中的技能详情与 Prompt 工作台 (60%) -->
          <div class="right-pane">
            <template v-if="selectedSkill">
              <div class="detail-header-card">
                <div class="detail-identity">
                  <span class="detail-big-icon">{{ selectedSkill.icon }}</span>
                  <div>
                    <div class="detail-title-row">
                      <h3 class="detail-name">{{ selectedSkill.name }}</h3>
                      <span class="detail-badge">Skill SOP</span>
                    </div>
                    <p class="detail-desc">{{ selectedSkill.description }}</p>
                  </div>
                </div>

                <div class="detail-meta-tags">
                  <div class="meta-block">
                    <span class="meta-label">支持生态:</span>
                    <div class="meta-tags-row">
                      <span v-for="e in selectedSkill.ecosystem" :key="e" class="tag-eco">✓ {{ e }}</span>
                    </div>
                  </div>
                  <div v-if="selectedSkill.triggers?.length" class="meta-block">
                    <span class="meta-label">触发场景:</span>
                    <div class="meta-tags-row">
                      <span v-for="t in selectedSkill.triggers" :key="t" class="tag-trig">#{{ t }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- CLI 命令 -->
              <div class="section-card">
                <div class="card-title-row">
                  <span class="card-heading">CLI 安装与调用</span>
                  <button
                    type="button"
                    class="btn-copy-small"
                    @click="copyText(selectedSkill.installCommand || `agy skill install ${selectedSkill.name}`, 'cmd')"
                  >
                    {{ copiedTarget === 'cmd' ? '✓ 已复制' : '📋 复制命令' }}
                  </button>
                </div>
                <div class="code-snippet">
                  <code>{{ selectedSkill.installCommand || `agy skill install ${selectedSkill.name}` }}</code>
                </div>
              </div>

              <!-- Prompt 规则预览器 -->
              <div class="section-card flex-1-card">
                <div class="card-title-row">
                  <span class="card-heading">核心 Prompt 规则 / SKILL.md 规范</span>
                  <button
                    type="button"
                    class="btn-copy-small"
                    @click="copyText(selectedSkill.promptSnippet, 'prompt')"
                  >
                    {{ copiedTarget === 'prompt' ? '✓ 已复制 Prompt' : '📋 一键复制完整 Prompt' }}
                  </button>
                </div>
                <div class="prompt-viewer">
                  <pre><code>{{ selectedSkill.promptSnippet }}</code></pre>
                </div>
              </div>

              <!-- 底部操作与外链 -->
              <div class="detail-footer-bar">
                <div class="links-group">
                  <a
                    v-if="selectedSkill.githubRepo"
                    :href="`https://github.com/${selectedSkill.githubRepo}`"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="link-btn"
                  >
                    <span>🐙 GitHub 仓库</span>
                    <span>↗</span>
                  </a>
                  <a
                    v-if="selectedSkill.url"
                    :href="selectedSkill.url"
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
                  class="btn-primary-action"
                  @click="copyText(selectedSkill.promptSnippet, 'full')"
                >
                  {{ copiedTarget === 'full' ? '✓ 规则已复制到剪贴板' : '一键复制完整 Skill 规则' }}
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
import { skillCategories } from '@/mock/skills_and_mcp_seeds.js'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const allSkills = computed(() => {
  return skillCategories.flatMap((cat) => cat.sites || [])
})

const searchQuery = ref('')
const activeEcosystem = ref('all')
const selectedSkill = ref(null)
const copiedTarget = ref('')

const ecosystemOptions = [
  { id: 'all', label: '全部生态' },
  { id: 'antigravity', label: 'Antigravity' },
  { id: 'claude', label: 'Claude Code' },
  { id: 'codex', label: 'Codex' },
  { id: 'cursor', label: 'Cursor' },
]

const filteredSkills = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const eco = activeEcosystem.value.toLowerCase()

  return allSkills.value.filter((skill) => {
    // 生态过滤
    if (eco !== 'all') {
      const matchEco = (skill.ecosystem || []).some((e) => e.toLowerCase().includes(eco))
      if (!matchEco) return false
    }

    // 搜索过滤
    if (!query) return true
    const text = [
      skill.name,
      skill.description,
      ...(skill.triggers || []),
      ...(skill.ecosystem || []),
    ].join(' ').toLowerCase()

    return text.includes(query)
  })
})

// 默认选中第一个
watch(
  [filteredSkills, () => props.visible],
  ([skills, isVis]) => {
    if (isVis && skills.length && (!selectedSkill.value || !skills.some((s) => s.id === selectedSkill.value.id))) {
      selectedSkill.value = skills[0]
    }
  },
  { immediate: true }
)

const handleBackdropClick = () => {
  emit('close')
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
  background: rgba(139, 92, 246, 0.15);
  color: #8b5cf6;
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
  background: rgba(139, 92, 246, 0.15);
  color: #8b5cf6;
  border-color: rgba(139, 92, 246, 0.3);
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
  border-color: #8b5cf6;
  transform: translateY(-1px);
}

.skill-bento-item.is-selected {
  border-color: #8b5cf6;
  background: rgba(139, 92, 246, 0.06);
  box-shadow: 0 0 0 1px #8b5cf6;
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

.bento-ecos {
  display: flex;
  gap: 4px;
}

.mini-eco-tag {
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

.bento-triggers {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.mini-trig {
  font-size: 10.5px;
  color: var(--color-text-subtle);
  font-family: monospace;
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

.detail-badge {
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 4px;
  background: rgba(139, 92, 246, 0.12);
  color: #8b5cf6;
  font-weight: 700;
}

.detail-desc {
  margin: 4px 0 0;
  font-size: 13.5px;
  color: var(--color-text-body);
  line-height: 1.5;
}

.detail-meta-tags {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.meta-block {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

.meta-label {
  color: var(--color-text-subtle);
  font-weight: 600;
  min-width: 60px;
}

.meta-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag-eco {
  background: rgba(139, 92, 246, 0.1);
  color: #8b5cf6;
  padding: 2px 7px;
  border-radius: 4px;
  font-weight: 500;
}

.tag-trig {
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: monospace;
}

.section-card {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.flex-1-card {
  flex: 1;
  min-height: 160px;
}

.card-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-heading {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--color-heading);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn-copy-small {
  background: transparent;
  border: none;
  color: #8b5cf6;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
  transition: all 0.15s ease;
}

.btn-copy-small:hover {
  background: rgba(139, 92, 246, 0.12);
}

.code-snippet {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 8px 12px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12.5px;
  color: var(--color-heading);
}

.prompt-viewer {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 10px 12px;
  flex: 1;
  overflow-y: auto;
}

.prompt-viewer pre {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  line-height: 1.55;
  color: var(--color-heading);
  white-space: pre-wrap;
  word-break: break-word;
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
  color: #8b5cf6;
  background: var(--color-background-soft);
}

.btn-primary-action {
  background: #8b5cf6;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.btn-primary-action:hover {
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
