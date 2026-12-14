<template>
  <div v-if="isOpen" class="sheet-backdrop" @click="handleBackdropClick">
    <div
      class="sheet-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="agent-sheet-title"
      @click.stop
    >
      <!-- Sheet Header -->
      <div class="sheet-header">
        <div class="sheet-title-group">
          <h3 id="agent-sheet-title">{{ isEditing ? '编辑 Agent 智能体' : '录入新 Agent 智能体' }}</h3>
          <p class="sheet-subtitle">
            {{ isEditing ? '修改项目元数据、分类归属与特性描述' : '录入新的开源智能体并支持从 GitHub 自动提取元数据' }}
          </p>
        </div>
        <button
          type="button"
          class="sheet-close-btn"
          aria-label="关闭编辑抽屉"
          title="关闭"
          @click="close"
        >
          ✕
        </button>
      </div>

      <!-- Sheet Form Body -->
      <form @submit.prevent="handleSubmit" class="sheet-body">
        <!-- GitHub Auto Fetch Bar -->
        <div class="fetch-card">
          <div class="fetch-input-box">
            <span class="gh-prefix">github.com/</span>
            <input
              v-model="formData.githubRepo"
              type="text"
              placeholder="owner/repo (如 OpenHands/OpenHands)"
              class="fetch-input"
              aria-label="GitHub 仓库路径"
            />
          </div>
          <button
            type="button"
            class="fetch-btn"
            :disabled="isFetchingGh || !formData.githubRepo"
            @click="fetchGitHubMetadata"
          >
            <span v-if="isFetchingGh" class="spin-icon"></span>
            <span>{{ isFetchingGh ? '提取中...' : '⚡ 提取元数据' }}</span>
          </button>
        </div>

        <div v-if="fetchError" class="fetch-alert error" role="alert">
          ⚠️ {{ fetchError }}
        </div>
        <div v-if="fetchSuccessMsg" class="fetch-alert success">
          ✓ {{ fetchSuccessMsg }}
        </div>

        <!-- Basic Info Group -->
        <div class="form-row">
          <div class="form-group flex-1">
            <label for="sheet-agent-name" class="form-label required">Agent 名称</label>
            <input
              id="sheet-agent-name"
              v-model="formData.name"
              type="text"
              required
              placeholder="如：OpenHands"
              class="form-input"
            />
          </div>

          <div class="form-group flex-1">
            <label for="sheet-agent-category" class="form-label required">所属分类</label>
            <select id="sheet-agent-category" v-model="formData.categoryId" required class="form-select">
              <option value="" disabled>请选择分类</option>
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.icon }} {{ cat.name }}
              </option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label for="sheet-agent-url" class="form-label required">官网 / 演示地址 (URL)</label>
          <input
            id="sheet-agent-url"
            v-model="formData.url"
            type="url"
            required
            placeholder="https://..."
            class="form-input"
          />
        </div>

        <!-- Icon URL with preview -->
        <div class="form-group">
          <label for="sheet-agent-icon" class="form-label required">Logo 图标 URL</label>
          <div class="icon-input-wrap">
            <input
              id="sheet-agent-icon"
              v-model="formData.icon"
              type="url"
              required
              placeholder="https://github.com/owner.png?size=128"
              class="form-input"
            />
            <div class="icon-preview-box">
              <img :src="formData.icon" alt="预览" @error="handleImgErr" />
            </div>
          </div>
        </div>

        <!-- One-sentence Description -->
        <div class="form-group">
          <label for="sheet-agent-desc" class="form-label required">一句话简介</label>
          <textarea
            id="sheet-agent-desc"
            v-model="formData.description"
            rows="3"
            required
            placeholder="请简要概括该 Agent 的核心定位与特色（如需突出特性，可在开头添加【突出...】）"
            class="form-textarea"
          ></textarea>
        </div>

        <!-- Features list -->
        <div class="form-group">
          <div class="features-label-row">
            <label class="form-label">核心特性摘要 (Features)</label>
            <button type="button" class="add-feature-btn" @click="addFeature">
              + 添加特性条目
            </button>
          </div>
          <div class="features-list">
            <div
              v-for="(feat, index) in formData.features"
              :key="index"
              class="feature-row"
            >
              <span class="feat-num">{{ index + 1 }}</span>
              <input
                v-model="formData.features[index]"
                type="text"
                placeholder="特性亮点或技术支撑..."
                :aria-label="'特性条目 ' + (index + 1)"
                class="form-input flex-1"
              />
              <button
                type="button"
                class="del-feat-btn"
                aria-label="删除该特性"
                title="删除该特性"
                @click="removeFeature(index)"
              >
                ✕
              </button>
            </div>
            <div v-if="!formData.features.length" class="no-features-tip">
              暂未添加特性条目，点击上方“+ 添加特性条目”即可补充。
            </div>
          </div>
        </div>

        <!-- Sheet Footer -->
        <div class="sheet-footer">
          <button type="button" class="btn-cancel" @click="close">
            取消
          </button>
          <button type="submit" class="btn-submit">
            {{ isEditing ? '保存修改' : '确认录入' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  site: { type: Object, default: null },
  categories: { type: Array, default: () => [] },
  defaultCategoryId: { type: String, default: '' }
})

const emit = defineEmits(['close', 'save'])

const isEditing = ref(false)
const isFetchingGh = ref(false)
const fetchError = ref('')
const fetchSuccessMsg = ref('')

const formData = reactive({
  id: '',
  name: '',
  url: '',
  description: '',
  githubRepo: '',
  icon: '',
  categoryId: '',
  features: []
})

watch(() => props.isOpen, (open) => {
  if (open) {
    fetchError.value = ''
    fetchSuccessMsg.value = ''
    if (props.site) {
      isEditing.value = true
      formData.id = props.site.id || ''
      formData.name = props.site.name || ''
      formData.url = props.site.url || ''
      formData.description = props.site.description || ''
      formData.githubRepo = props.site.githubRepo || ''
      formData.icon = props.site.icon || ''
      formData.categoryId = props.site.categoryId || props.defaultCategoryId || (props.categories[0]?.id || '')
      formData.features = Array.isArray(props.site.features) ? [...props.site.features] : []
    } else {
      isEditing.value = false
      formData.id = 'site-' + Date.now()
      formData.name = ''
      formData.url = ''
      formData.description = ''
      formData.githubRepo = ''
      formData.icon = ''
      formData.categoryId = props.defaultCategoryId || (props.categories[0]?.id || '')
      formData.features = []
    }
  }
})

const addFeature = () => {
  formData.features.push('')
}

const removeFeature = (index) => {
  formData.features.splice(index, 1)
}

const close = () => {
  emit('close')
}

const handleBackdropClick = () => {
  close()
}

const handleKeydown = (event) => {
  if (props.isOpen && event.key === 'Escape') {
    close()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

// Auto fetch GitHub repo info
const fetchGitHubMetadata = async () => {
  const repo = formData.githubRepo.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, '')
  if (!repo || !repo.includes('/')) {
    fetchError.value = '请输入正确的 GitHub 仓库地址，如 owner/repo'
    return
  }

  isFetchingGh.value = true
  fetchError.value = ''
  fetchSuccessMsg.value = ''

  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: 'application/vnd.github+json' }
    })

    if (!res.ok) {
      throw new Error(`GitHub 仓库未找到或 API 受限 (${res.status})`)
    }

    const data = await res.json()
    if (!formData.name) formData.name = data.name
    if (!formData.description && data.description) formData.description = data.description
    if (!formData.url) formData.url = data.homepage || data.html_url
    if (!formData.icon && data.owner?.avatar_url) formData.icon = `${data.owner.avatar_url}&size=128`
    formData.githubRepo = data.full_name

    fetchSuccessMsg.value = `成功提取 ${data.full_name} (${data.stargazers_count}★)`
  } catch (err) {
    fetchError.value = err.message || '获取 GitHub 信息失败'
  } finally {
    isFetchingGh.value = false
  }
}

const handleSubmit = () => {
  if (!formData.id) {
    formData.id = formData.name.toLowerCase().replace(/[^a-z0-9]/g, '-') || ('site-' + Date.now())
  }

  const payload = {
    ...formData,
    features: formData.features.map(f => f.trim()).filter(Boolean)
  }

  emit('save', payload)
  close()
}

const handleImgErr = (e) => {
  e.target.src = '/logo.png'
  e.target.onerror = null
}
</script>

<style scoped>
.sheet-backdrop {
  position: fixed;
  inset: 0;
  background: var(--overlay-backdrop);
  backdrop-filter: blur(4px);
  z-index: 9998;
  display: flex;
  justify-content: flex-end;
  animation: fadeIn 0.15s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.sheet-panel {
  background: var(--surface, var(--text-muted));
  border-left: 1px solid var(--surface-border, var(--color-border));
  width: 100%;
  max-width: 580px;
  height: 100vh;
  box-shadow: var(--shadow-elevated);
  display: flex;
  flex-direction: column;
  animation: slideInRight 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideInRight {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

.sheet-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--surface-border, var(--color-border));
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.sheet-title-group h3 {
  font-size: 17px;
  font-weight: 700;
  color: var(--text-main, var(--bg));
  letter-spacing: -0.3px;
  margin-bottom: 4px;
}

.sheet-subtitle {
  font-size: 12px;
  color: var(--text-muted, var(--color-text-meta));
}

.sheet-close-btn {
  background: transparent;
  border: none;
  color: var(--text-muted, var(--color-text-meta));
  font-size: 16px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 0.15s;
}

.sheet-close-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-main, var(--bg));
}

.sheet-body {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* GitHub auto fetch */
.fetch-card {
  background: var(--color-info-bg);
  border: 1px solid var(--color-info-border);
  border-radius: 10px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.fetch-input-box {
  flex: 1;
  display: flex;
  align-items: center;
  font-size: 13px;
  min-width: 0;
}

.gh-prefix {
  color: var(--text-muted, var(--color-text-meta));
  font-family: monospace;
}

.fetch-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: var(--primary);
  font-size: 13px;
  font-weight: 500;
  min-width: 0;
}

.fetch-btn {
  background: var(--primary-fill);
  color: var(--color-on-primary);
  border: none;
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  transition: all 0.15s;
}

.fetch-btn:hover:not(:disabled) {
  background: var(--primary-fill-hover);
}

.fetch-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.fetch-alert {
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
}

.fetch-alert.error {
  background: color-mix(in srgb, var(--color-danger) 15%, transparent);
  color: var(--color-danger);
  border: 1px solid color-mix(in srgb, var(--color-danger) 30%, transparent);
}

.fetch-alert.success {
  background: color-mix(in srgb, var(--color-success) 15%, transparent);
  color: var(--color-success);
  border: 1px solid color-mix(in srgb, var(--color-success) 30%, transparent);
}

/* Forms */
.form-row {
  display: flex;
  gap: 16px;
}

.flex-1 { flex: 1; }

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text-main, var(--bg));
}

.form-label.required::after {
  content: " *";
  color: var(--color-danger);
}

.form-input, .form-select, .form-textarea {
  background: var(--input-bg, rgba(255, 255, 255, 0.04));
  border: 1px solid var(--surface-border, var(--color-border));
  border-radius: 8px;
  padding: 9px 12px;
  color: var(--text-main, var(--bg));
  font-size: 13.5px;
  outline: none;
  transition: all 0.15s;
}

.form-input:focus, .form-select:focus, .form-textarea:focus {
  border-color: var(--primary, var(--color-accent));
  background: var(--input-bg, rgba(255, 255, 255, 0.07));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-domain-search) 20%, transparent);
}

.icon-input-wrap {
  display: flex;
  gap: 12px;
  align-items: center;
}

.icon-input-wrap .form-input {
  flex: 1;
}

.icon-preview-box {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  border: 1px solid var(--surface-border, var(--color-border));
  background: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.icon-preview-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Features */
.features-label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.add-feature-btn {
  background: transparent;
  border: none;
  color: var(--primary);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.add-feature-btn:hover {
  text-decoration: underline;
}

.features-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 4px;
}

.feature-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.feat-num {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-muted, var(--color-text-meta));
  width: 20px;
  text-align: center;
}

.del-feat-btn {
  background: transparent;
  border: none;
  color: var(--text-muted, var(--color-text-meta));
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 13px;
  transition: all 0.15s;
}

.del-feat-btn:hover {
  background: color-mix(in srgb, var(--color-danger) 15%, transparent);
  color: var(--color-danger);
}

.no-features-tip {
  font-size: 12px;
  color: var(--text-muted, var(--color-text-meta));
  padding: 10px 0;
  text-align: center;
  border: 1px dashed var(--surface-border, var(--color-border));
  border-radius: 8px;
}

/* Footer */
.sheet-footer {
  margin-top: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--surface-border, var(--color-border));
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn-cancel {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--surface-border, var(--color-border));
  color: var(--text-main, var(--bg));
  padding: 8px 18px;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}

.btn-cancel:hover {
  background: var(--surface-hover);
}

.btn-submit {
  background: var(--primary-fill);
  color: var(--color-on-primary);
  border: none;
  padding: 8px 22px;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
}

.btn-submit:hover {
  background: var(--primary-fill-hover);
  box-shadow: 0 4px 12px color-mix(in srgb, var(--color-accent) 35%, transparent);
}

.spin-icon {
  width: 12px;
  height: 12px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: var(--surface-border);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  display: inline-block;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
