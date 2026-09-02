<template>
  <teleport to="body">
    <div v-if="visible" class="drawer-backdrop" @click="handleBackdropClick">
      <div class="drawer-container" @click.stop>
        <!-- Header -->
        <div class="drawer-header">
          <div class="header-left">
            <div class="skill-icon-box">
              <span v-if="isEmojiIcon(skill?.icon)" class="emoji-text">{{ skill.icon }}</span>
              <img v-else :src="skill?.icon || defaultIcon" :alt="skill?.name" class="icon-img" @error="handleImgError" />
            </div>
            <div>
              <div class="name-row">
                <h2 class="skill-title">{{ skill?.name }}</h2>
                <span class="badge-skill">Skill</span>
              </div>
              <p class="skill-sub">{{ skill?.description }}</p>
            </div>
          </div>
          <button type="button" class="close-btn" @click="$emit('close')">✕</button>
        </div>

        <!-- Body -->
        <div class="drawer-body">
          <!-- 生态宿主支持 -->
          <div v-if="skill?.ecosystem && skill.ecosystem.length" class="section-box">
            <h4 class="section-title">支持的 Agent 生态</h4>
            <div class="ecosystem-list">
              <span v-for="eco in skill.ecosystem" :key="eco" class="eco-tag">
                ✓ {{ eco }}
              </span>
            </div>
          </div>

          <!-- 触发场景与关键词 -->
          <div v-if="skill?.triggers && skill.triggers.length" class="section-box">
            <h4 class="section-title">触发条件与场景 (When to use)</h4>
            <div class="triggers-list">
              <span v-for="trig in skill.triggers" :key="trig" class="trig-badge">
                #{{ trig }}
              </span>
            </div>
          </div>

          <!-- 快速安装与使用指令 -->
          <div class="section-box">
            <div class="section-header-row">
              <h4 class="section-title">CLI 安装与调用指令</h4>
              <button
                v-if="skill?.installCommand"
                type="button"
                class="copy-link-btn"
                @click="copyText(skill.installCommand, 'cmd')"
              >
                {{ copiedType === 'cmd' ? '✓ 已复制' : '复制命令' }}
              </button>
            </div>
            <div class="code-block">
              <code>{{ skill?.installCommand || `agy skill install ${skill?.name}` }}</code>
            </div>
          </div>

          <!-- Prompt 规则与指令片段 -->
          <div class="section-box">
            <div class="section-header-row">
              <h4 class="section-title">核心 Prompt / SKILL.md 指令片段</h4>
              <button
                v-if="skill?.promptSnippet"
                type="button"
                class="copy-link-btn"
                @click="copyText(skill.promptSnippet, 'prompt')"
              >
                {{ copiedType === 'prompt' ? '✓ 已复制 Prompt' : '复制 Prompt 规则' }}
              </button>
            </div>
            <div class="code-block prompt-box">
              <pre>{{ skill?.promptSnippet || '请参阅项目对应 SKILL.md 文件获取完整多步规范。' }}</pre>
            </div>
          </div>

          <!-- 外部链接 -->
          <div v-if="skill?.url || skill?.githubRepo" class="section-box links-box">
            <h4 class="section-title">参考资源与仓库</h4>
            <div class="links-row">
              <a v-if="skill.url" :href="skill.url" target="_blank" rel="noopener noreferrer" class="ext-link">
                <span>🌐 产品/文档主页</span>
                <span class="arrow">↗</span>
              </a>
              <a
                v-if="skill.githubRepo"
                :href="`https://github.com/${skill.githubRepo}`"
                target="_blank"
                rel="noopener noreferrer"
                class="ext-link github"
              >
                <span>🐙 GitHub: {{ skill.githubRepo }}</span>
                <span class="arrow">↗</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="drawer-footer">
          <button type="button" class="btn btn-secondary" @click="$emit('close')">
            关闭
          </button>
          <button
            type="button"
            class="btn btn-primary"
            @click="copyText(skill?.installCommand || skill?.promptSnippet || skill?.name, 'footer')"
          >
            {{ copiedType === 'footer' ? '✓ 已复制配置' : '一键复制 Skill 配置' }}
          </button>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  skill: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close'])

const copiedType = ref('')
const defaultIcon = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%233b82f6" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>'

const isEmojiIcon = (val) => {
  if (!val) return false
  return val.length <= 4 && !val.startsWith('http') && !val.startsWith('/') && !val.startsWith('data:')
}

const handleImgError = (e) => {
  e.target.src = defaultIcon
}

const handleBackdropClick = () => {
  emit('close')
}

const copyText = async (text, type) => {
  if (!text) return
  try {
    await navigator.clipboard.writeText(text)
    copiedType.value = type
    setTimeout(() => {
      copiedType.value = ''
    }, 2000)
  } catch (err) {
    console.error('Copy failed', err)
  }
}
</script>

<style scoped>
.drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 2100;
  display: flex;
  justify-content: flex-end;
  animation: fadeIn 0.2s ease-out;
}

.drawer-container {
  width: 100%;
  max-width: 540px;
  height: 100%;
  background: var(--color-background);
  border-left: 1px solid var(--color-border);
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  animation: slideLeft 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.drawer-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.header-left {
  display: flex;
  gap: 14px;
  align-items: center;
}

.skill-icon-box {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.icon-img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.skill-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--color-heading);
}

.badge-skill {
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 4px;
  background: rgba(139, 92, 246, 0.12);
  color: #8b5cf6;
  font-weight: 700;
}

.skill-sub {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--color-text-meta);
  line-height: 1.4;
}

.close-btn {
  background: transparent;
  border: none;
  font-size: 18px;
  color: var(--color-text-subtle);
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
  transition: all 0.15s ease;
}

.close-btn:hover {
  background: var(--color-background-soft);
  color: var(--color-heading);
}

.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.section-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--color-heading);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.ecosystem-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.eco-tag {
  background: rgba(30, 102, 209, 0.08);
  border: 1px solid rgba(30, 102, 209, 0.2);
  color: var(--color-accent);
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12.5px;
  font-weight: 500;
}

.triggers-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.trig-badge {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  color: var(--color-text-meta);
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 12px;
  font-family: monospace;
}

.code-block {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 12px 14px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 13px;
  color: var(--color-heading);
  overflow-x: auto;
}

.prompt-box pre {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 12.5px;
  line-height: 1.6;
}

.copy-link-btn {
  background: transparent;
  border: none;
  color: var(--color-accent);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
  transition: all 0.15s ease;
}

.copy-link-btn:hover {
  background: rgba(30, 102, 209, 0.1);
}

.links-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ext-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 8px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  color: var(--color-heading);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.15s ease;
}

.ext-link:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.drawer-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--color-border);
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn {
  padding: 9px 18px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.15s ease;
}

.btn-secondary {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  color: var(--color-text-meta);
}

.btn-secondary:hover {
  background: var(--color-background-mute);
  color: var(--color-heading);
}

.btn-primary {
  background: var(--color-accent-fill);
  color: white;
}

.btn-primary:hover {
  opacity: 0.9;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideLeft {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}
</style>
