<template>
  <div class="site-manager">
    <div class="manager-header">
      <h2>🤖 Agent 智能体管理</h2>
      <div class="header-actions">
        <select v-model="selectedCategoryId" class="category-filter" aria-label="按分类筛选智能体">
          <option value="">所有分类</option>
          <option v-for="category in localCategories" :key="category.id" :value="category.id">
            {{ category.icon }} {{ category.name }}
          </option>
        </select>
        <button type="button" @click="openAddModal" class="add-btn">
          ➕ 添加 Agent
        </button>
        <button type="button" @click="handleSave" :disabled="loading" class="save-btn">
          {{ loading ? '保存中...' : '💾 保存到GitHub' }}
        </button>
      </div>
    </div>

    <!-- 统计信息 -->
    <div class="stats-bar">
      <div class="stat-item">
        <span class="stat-number">{{ totalSites }}</span>
        <span class="stat-label">总 Agent 数</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ localCategories.length }}</span>
        <span class="stat-label">分类数</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ filteredSites.length }}</span>
        <span class="stat-label">当前显示</span>
      </div>
      <div class="stat-info">
        💡 提示：选择分类后可拖拽排序，拖到页面边缘会自动滚动
      </div>
    </div>

    <!-- 站点列表 -->
    <div class="sites-list">
      <draggable
        v-model="currentPageSites"
        v-bind="dragOptions"
        @end="onDragEnd"
        item-key="id"
        tag="div"
        class="draggable-list"
        :class="{ 'pagination-disabled': !selectedCategoryId }"
      >
        <template #item="{ element: site }">
          <div
            class="site-item"
            :class="{ 'draggable-item': selectedCategoryId }"
          >
            <div class="drag-handle" v-if="selectedCategoryId" title="拖拽排序">
              ⋮⋮
            </div>
            <div class="site-info">
              <div class="site-icon">
                <img :src="getIconDisplayUrl(site.icon)" :alt="site.name" @error="handleImageError">
              </div>
              <div class="site-details">
                <h3>{{ site.name }}</h3>
                <p class="site-description">{{ site.description }}</p>
                <a :href="site.url" target="_blank" rel="noopener noreferrer" class="site-url">
                  {{ site.url }}
                </a>
                <span class="site-category">
                  {{ getCategoryName(site.categoryId) }}
                </span>
              </div>
            </div>
            <div class="site-actions">
              <button type="button" @click="editSite(site)" class="edit-btn">
                ✏️ 编辑
              </button>
              <button type="button" @click="deleteSite(site)" class="delete-btn">
                🗑️ 删除
              </button>
            </div>
          </div>
        </template>
      </draggable>

      <!-- 提示 -->
      <div v-if="!selectedCategoryId" class="pagination-notice">
        💡 请选择具体分类以启用拖拽排序功能
      </div>

      <!-- 拖拽帮助 -->
      <div v-if="selectedCategoryId && filteredSites.length > 5" class="drag-help">
        🖱️ 拖拽到页面顶部或底部边缘可自动滚动
      </div>
    </div>

    <!-- 添加/编辑站点弹窗 -->
    <div v-if="showAddModal || editingSite" class="modal-overlay" @click="closeModal">
      <div
        class="modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-modal-title"
        @click.stop
      >
        <div class="modal-header">
          <h3 id="site-modal-title">
            {{ editingSite ? '编辑 Agent' : '添加 Agent' }}
            <span v-if="!editingSite && formData.categoryId" class="category-hint">
              → {{ getCategoryName(formData.categoryId) }}
            </span>
          </h3>
          <button
            type="button"
            @click="closeModal"
            class="close-btn"
            aria-label="关闭站点弹窗"
            title="关闭"
          >
            ✕
          </button>
        </div>

        <form @submit.prevent="saveSite" class="site-form">
          <div class="form-row">
            <div class="form-group">
              <label for="site-name-input">条目名称 *:</label>
              <input
                id="site-name-input"
                v-model="formData.name"
                required
                placeholder="请输入名称"
                class="form-input"
              >
            </div>
            <div class="form-group">
              <label for="site-cat-select">所属分类 *:</label>
              <select id="site-cat-select" v-model="formData.categoryId" required class="form-input">
                <option value="">请选择分类</option>
                <option v-for="category in localCategories" :key="category.id" :value="category.id">
                  {{ category.icon }} {{ category.name }}
                  <span v-if="category.id === selectedCategoryId">(当前筛选)</span>
                </option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="site-type-select">类型 (Type):</label>
              <select id="site-type-select" v-model="formData.type" class="form-input">
                <option value="agent">🤖 AI Agent 应用</option>
                <option value="skill">⚡ Agent Skill 技能</option>
                <option value="mcp">🔌 MCP Server 服务</option>
              </select>
            </div>
            <div class="form-group">
              <label for="site-url-input">访问/文档地址 *:</label>
              <input
                id="site-url-input"
                v-model="formData.url"
                type="url"
                required
                placeholder="https://example.com"
                class="form-input"
              >
            </div>
          </div>

          <div class="form-group">
            <label for="github-repository">GitHub 仓库:</label>
            <input
              id="github-repository"
              v-model="formData.githubRepo"
              type="text"
              placeholder="owner/repository 或 GitHub 仓库链接"
              class="form-input"
            >
            <p class="field-hint">关联后，首页会显示该仓库的 Last Update 日期。</p>
          </div>

          <div class="form-group">
            <label for="site-desc-input">站点描述:</label>
            <textarea
              id="site-desc-input"
              v-model="formData.description"
              placeholder="请输入站点描述"
              class="form-textarea"
              rows="3"
            ></textarea>
          </div>

          <div class="form-group">
            <label for="site-features">主要特性:</label>
            <textarea
              id="site-features"
              v-model="formData.features"
              placeholder="每行填写一项主要特性"
              class="form-textarea"
              rows="4"
            ></textarea>
            <p class="field-hint">每行一项，将显示在产品详情页中。</p>
          </div>

          <div class="form-group">
            <label for="site-icon-input">站点图标:</label>
            <div class="icon-input-group">
              <input
                id="site-icon-input"
                v-model="formData.icon"
                placeholder="图标URL或使用自动获取"
                class="form-input"
              >
              <button type="button" @click="autoDetectIcon" class="auto-icon-btn">
                🔍 自动获取
              </button>
            </div>
            <div class="icon-preview" v-if="formData.icon">
              <img :src="getIconDisplayUrl(formData.icon)" alt="图标预览" @error="iconError = true">
            </div>
          </div>

          <div class="form-actions">
            <button type="button" @click="closeModal" class="cancel-btn">取消</button>
            <button type="submit" class="submit-btn">
              {{ editingSite ? '更新' : '添加' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useGitHubAPI } from '../../apis/useGitHubAPI.js'
import { normalizeGitHubRepository } from '../../apis/useRepositoryUpdates.js'
import draggable from 'vuedraggable'

const props = defineProps({
  categories: {
    type: Array,
    default: () => []
  },
  initialSelectedCategoryId: {
    type: String,
    default: ''
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update', 'save', 'upload-icons'])

const { uploadBinaryFile } = useGitHubAPI()

const localCategories = ref([])
const pendingIcons = ref(new Map())
const iconPreviews = ref(new Map())
const selectedCategoryId = ref('')
const showAddModal = ref(false)
const editingSite = ref(null)
const iconError = ref(false)

const formData = ref({
  name: '',
  type: 'agent',
  url: '',
  githubRepo: '',
  description: '',
  features: '',
  icon: '',
  categoryId: ''
})

watch(() => props.categories, (newCategories) => {
  localCategories.value = JSON.parse(JSON.stringify(newCategories))
}, { immediate: true, deep: true })

watch(() => props.initialSelectedCategoryId, (newCategoryId) => {
  if (newCategoryId) {
    selectedCategoryId.value = newCategoryId
  }
}, { immediate: true })

const syncToParent = () => {
  emit('update', localCategories.value)
}

const allSites = computed(() => {
  const sites = []
  localCategories.value.forEach(category => {
    if (category.sites) {
      category.sites.forEach(site => {
        sites.push({
          ...site,
          categoryId: category.id
        })
      })
    }
  })
  return sites
})

const totalSites = computed(() => allSites.value.length)

const filteredSites = computed(() => {
  if (!selectedCategoryId.value) {
    return allSites.value
  }
  return allSites.value.filter(site => site.categoryId === selectedCategoryId.value)
})

const currentPageSites = computed({
  get() {
    return filteredSites.value
  },
  set(newSites) {
    updateSitesOrder(newSites)
  }
})

const dragOptions = computed(() => ({
  animation: 200,
  group: 'sites',
  disabled: !selectedCategoryId.value,
  ghostClass: 'sortable-ghost',
  scroll: true,
  forceAutoScrollFallback: true,
  scrollSensitivity: 100,
  scrollSpeed: 15,
  bubbleScroll: true
}))

const getCategoryName = (categoryId) => {
  const category = localCategories.value.find(cat => cat.id === categoryId)
  return category ? `${category.icon} ${category.name}` : '未分类'
}

const getIconDisplayUrl = (iconPath) => {
  if (!iconPath) return ''
  if (iconPreviews.value.has(iconPath)) {
    return iconPreviews.value.get(iconPath)
  }
  return iconPath
}

const editSite = (site) => {
  editingSite.value = site
  showAddModal.value = false
  formData.value = {
    name: site.name,
    type: site.type || 'agent',
    url: site.url,
    githubRepo: site.githubRepo || site.github || '',
    description: site.description,
    features: (site.features || []).join('\n'),
    icon: site.icon,
    categoryId: site.categoryId
  }
  iconError.value = false
}

const deleteSite = (site) => {
  if (confirm(`确定要删除站点"${site.name}"吗？`)) {
    const category = localCategories.value.find(cat => cat.id === site.categoryId)
    if (category && category.sites) {
      category.sites = category.sites.filter(s => s.id !== site.id)
      syncToParent()
    }
  }
}

const updateSitesOrder = (newSites) => {
  if (!selectedCategoryId.value) {
    console.warn('暂不支持跨分类拖拽排序')
    return
  }

  const category = localCategories.value.find(cat => cat.id === selectedCategoryId.value)
  if (!category) return

  category.sites = newSites.map(site => ({
    id: site.id,
    name: site.name,
    ...(site.type ? { type: site.type } : {}),
    url: site.url,
    description: site.description,
    ...(site.features?.length ? { features: site.features } : {}),
    icon: site.icon,
    ...(site.githubRepo ? { githubRepo: site.githubRepo } : {})
  }))

  syncToParent()
}

const onDragEnd = (event) => {
  console.log('拖拽排序完成:', event)
}

const testImage = async (imageUrl) => {
  const isSameDomain = imageUrl.startsWith(window.location.origin) ||
                      imageUrl.startsWith('/') ||
                      imageUrl.startsWith('./') ||
                      !imageUrl.startsWith('http')

  if (isSameDomain) {
    const response = await fetch(imageUrl, { method: 'HEAD' })
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: 无法访问图标`)
    }
    const contentLength = response.headers.get('content-length')
    if (contentLength && parseInt(contentLength) < 100) {
      throw new Error(`文件过小 (${contentLength} bytes)，可能是空的或无效图标`)
    }
    if (!contentLength) {
      const fullResponse = await fetch(imageUrl)
      if (!fullResponse.ok) throw new Error(`HTTP ${fullResponse.status}: 下载失败`)
      const arrayBuffer = await fullResponse.arrayBuffer()
      if (arrayBuffer.byteLength < 100) {
        throw new Error(`下载文件过小 (${arrayBuffer.byteLength} bytes)，可能是空的或无效图标`)
      }
    }
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(imageUrl)
      img.onerror = () => reject(new Error('图标格式无效或无法显示'))
      img.src = imageUrl
    })
  }

  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      if (img.naturalWidth < 1 || img.naturalHeight < 1) {
        reject(new Error(`图片尺寸无效 (${img.naturalWidth}x${img.naturalHeight})`))
        return
      }
      resolve(imageUrl)
    }
    img.onerror = () => reject(new Error('无法加载图标或图标不存在'))
    img.src = imageUrl
  })
}

const downloadIconViaCanvas = async (iconUrl, domain) => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = async () => {
      try {
        if (img.naturalWidth < 1 || img.naturalHeight < 1) {
          reject(new Error(`图片尺寸无效 (${img.naturalWidth}x${img.naturalHeight})`))
          return
        }
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0)
        canvas.toBlob(async (blob) => {
          if (!blob) {
            reject(new Error('Canvas转换为Blob失败'))
            return
          }
          const arrayBuffer = await blob.arrayBuffer()
          if (arrayBuffer.byteLength < 100) {
            reject(new Error(`图标文件过小 (${arrayBuffer.byteLength} bytes)`))
            return
          }
          const fileName = `${domain}.ico`
          const localPath = `/sitelogo/${fileName}`
          const dataUrl = URL.createObjectURL(blob)
          pendingIcons.value.set(domain, { arrayBuffer, fileName, localPath, domain })
          const oldPreview = iconPreviews.value.get(localPath)
          if (oldPreview) URL.revokeObjectURL(oldPreview)
          iconPreviews.value.set(localPath, dataUrl)
          resolve(localPath)
        }, 'image/png', 1.0)
      } catch (error) {
        reject(new Error(`Canvas处理失败: ${error.message}`))
      }
    }
    img.onerror = () => reject(new Error(`图片加载失败: ${iconUrl}`))
    img.src = iconUrl
  })
}

const downloadAndCacheIcon = async (iconUrl, domain) => {
  try {
    const response = await fetch(iconUrl, {
      mode: 'cors',
      credentials: 'omit',
      headers: { Accept: 'image/*,*/*;q=0.8' }
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const arrayBuffer = await response.arrayBuffer()
    if (arrayBuffer.byteLength < 100) {
      throw new Error(`图标文件过小 (${arrayBuffer.byteLength} bytes)`)
    }
    const fileName = `${domain}.ico`
    const localPath = `/sitelogo/${fileName}`
    const blob = new Blob([arrayBuffer], { type: 'image/x-icon' })
    const dataUrl = URL.createObjectURL(blob)
    pendingIcons.value.set(domain, { arrayBuffer, fileName, localPath, domain })
    const oldPreview = iconPreviews.value.get(localPath)
    if (oldPreview) URL.revokeObjectURL(oldPreview)
    iconPreviews.value.set(localPath, dataUrl)
    return localPath
  } catch (fetchError) {
    try {
      return await downloadIconViaCanvas(iconUrl, domain)
    } catch (canvasError) {
      throw new Error(`所有下载方法都失败: Fetch(${fetchError.message}), Canvas(${canvasError.message})`)
    }
  }
}

const uploadPendingIconsToGitHub = async () => {
  const icons = Array.from(pendingIcons.value.values())
  if (icons.length === 0) return

  const uploadResults = []
  for (const icon of icons) {
    try {
      const githubPath = `public/sitelogo/${icon.fileName}`
      const message = `chore: 添加站点图标 ${icon.fileName}`
      await uploadBinaryFile(githubPath, icon.arrayBuffer, message)
      pendingIcons.value.delete(icon.domain)
      uploadResults.push({ success: true, fileName: icon.fileName })
    } catch (error) {
      uploadResults.push({ success: false, fileName: icon.fileName, error: error.message })
      if (error.message.includes('but expected')) {
        throw new Error(`GitHub文件冲突: ${error.message}`)
      }
    }
  }

  const failCount = uploadResults.filter(r => !r.success).length
  if (failCount > 0) {
    const failedFiles = uploadResults.filter(r => !r.success).map(r => r.fileName)
    throw new Error(`部分图标上传失败: ${failedFiles.join(', ')}`)
  }
}

const tryFallbackServices = async (domain) => {
  const iconServiceUrls = [
    `https://www.faviconextractor.com/favicon/${domain}`,
    `https://unavatar.io/${domain}`,
    `https://icon.horse/icon/${domain}`,
    `https://icons.duckduckgo.com/ip3/${domain}.ico`,
    `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
  ]

  for (const iconServiceUrl of iconServiceUrls) {
    try {
      const localPath = await downloadAndCacheIcon(iconServiceUrl, domain)
      formData.value.icon = localPath
      iconError.value = false
      return
    } catch {
      // try next fallback service
    }
  }

  const fallbackUrl = `https://www.faviconextractor.com/favicon/${domain}`
  try {
    await testImage(fallbackUrl)
    formData.value.icon = fallbackUrl
    iconError.value = false
  } catch {
    alert('❌ 无法获取网站图标，请手动输入图标URL。\n\n💡 建议使用网站的 favicon.ico 或其他图标链接。')
  }
}

const autoDetectIcon = async () => {
  if (!formData.value.url) {
    alert('请先输入站点地址')
    return
  }

  try {
    const url = new URL(formData.value.url)
    await tryFallbackServices(url.host)
  } catch (error) {
    alert('URL格式不正确')
    console.error('URL 解析错误:', error)
  }
}

const saveSite = () => {
  const category = localCategories.value.find(cat => cat.id === formData.value.categoryId)
  if (!category) {
    alert('请选择有效的分类')
    return
  }

  if (!category.sites) {
    category.sites = []
  }

  const githubRepo = normalizeGitHubRepository(formData.value.githubRepo)
  if (formData.value.githubRepo.trim() && !githubRepo) {
    alert('GitHub 仓库格式应为 owner/repository 或完整 GitHub 仓库链接')
    return
  }

  const features = formData.value.features
    .split(/\r?\n/)
    .map(feature => feature.trim())
    .filter(Boolean)

  if (editingSite.value) {
    const originalCategory = localCategories.value.find(cat =>
      cat.sites && cat.sites.some(s => s.id === editingSite.value.id)
    )

    const updatedSite = {
      ...(editingSite.value || {}),
      id: editingSite.value.id,
      name: formData.value.name,
      type: formData.value.type || editingSite.value.type || 'agent',
      url: formData.value.url,
      description: formData.value.description,
      ...(features.length ? { features } : {}),
      icon: formData.value.icon,
      ...(githubRepo ? { githubRepo } : {})
    }

    if (originalCategory && originalCategory.id === formData.value.categoryId) {
      const siteIndex = originalCategory.sites.findIndex(s => s.id === editingSite.value.id)
      if (siteIndex !== -1) {
        originalCategory.sites[siteIndex] = updatedSite
      }
    } else {
      if (originalCategory && originalCategory.sites) {
        originalCategory.sites = originalCategory.sites.filter(s => s.id !== editingSite.value.id)
      }
      category.sites.push(updatedSite)
    }
  } else {
    const newSite = {
      id: `site-${Date.now()}`,
      name: formData.value.name,
      type: formData.value.type || 'agent',
      url: formData.value.url,
      description: formData.value.description,
      ...(features.length ? { features } : {}),
      icon: formData.value.icon,
      ...(githubRepo ? { githubRepo } : {})
    }
    category.sites.push(newSite)
  }

  syncToParent()
  closeModal()
}

const openAddModal = () => {
  showAddModal.value = true
  const defaultCategoryId = selectedCategoryId.value || (localCategories.value[0]?.id || '')
  formData.value = {
    name: '',
    type: 'agent',
    url: '',
    githubRepo: '',
    description: '',
    features: '',
    icon: '',
    categoryId: defaultCategoryId
  }
  iconError.value = false
}

const closeModal = () => {
  showAddModal.value = false
  editingSite.value = null
  formData.value = {
    name: '',
    type: 'agent',
    url: '',
    githubRepo: '',
    description: '',
    features: '',
    icon: '',
    categoryId: ''
  }
  iconError.value = false
}

const handleKeydown = (event) => {
  if ((showAddModal.value || editingSite.value) && event.key === 'Escape') {
    closeModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

const handleImageError = (event) => {
  event.target.src = '/logo.png'
  event.target.onerror = null
}

const handleSave = async () => {
  try {
    if (pendingIcons.value.size > 0) {
      await uploadPendingIconsToGitHub()
    }
    emit('save')
  } catch (error) {
    console.error('保存失败:', error)
    alert(`保存失败: ${error.message}`)
  }
}
</script>

<style scoped>
.site-manager {
  padding: 20px 0;
}

.manager-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 2px solid var(--surface-subtle);
}

.manager-header h2 {
  color: var(--color-heading);
  margin: 0;
  font-size: 24px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.category-filter {
  padding: 8px 12px;
  border: 2px solid var(--border-subtle);
  border-radius: 4px;
  font-size: 14px;
  background: var(--input-bg);
  color: var(--text-main);
  cursor: pointer;
}

.add-btn, .save-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 200ms ease;
}

.add-btn {
  background: var(--color-success);
  color: white;
}

.add-btn:hover {
  background: var(--color-success);
}

.save-btn {
  background: var(--color-domain-search);
  color: white;
}

.save-btn:hover:not(:disabled) {
  background: var(--color-domain-search);
}

.save-btn:disabled {
  background: var(--text-muted);
  cursor: not-allowed;
}

.stats-bar {
  display: grid;
  grid-template-columns: repeat(3, 1fr) 2fr;
  gap: 20px;
  margin-bottom: 30px;
  align-items: center;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15px;
  background: var(--bg);
  border-radius: 8px;
  border: 1px solid var(--surface-subtle);
}

.stat-number {
  font-size: 24px;
  font-weight: 600;
  color: var(--color-domain-search);
}

.stat-label {
  font-size: 12px;
  color: var(--color-text-subtle);
  margin-top: 5px;
}

.stat-info {
  display: flex;
  align-items: center;
  padding: 12px 15px;
  background: linear-gradient(135deg, var(--color-success-bg), var(--color-accent-bg));
  border-radius: 8px;
  border-left: 4px solid var(--color-success);
  color: var(--color-heading);
  font-size: 13px;
  font-weight: 500;
  box-shadow: var(--shadow-card);
}

.sites-list {
  margin-bottom: 30px;
}

.draggable-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.pagination-notice {
  text-align: center;
  padding: 20px;
  background: var(--color-success-bg);
  border: 1px solid var(--color-success);
  border-radius: 8px;
  color: var(--color-success);
  font-size: 14px;
  margin-top: 20px;
}

.drag-help {
  text-align: center;
  padding: 12px 20px;
  background: var(--color-accent-bg);
  border: 1px solid var(--color-accent);
  border-radius: 6px;
  color: var(--color-accent);
  font-size: 13px;
  margin-top: 15px;
}

.pagination-disabled .site-item {
  opacity: 0.9;
  cursor: default;
}

.pagination-disabled .site-item:hover {
  transform: none;
  background: var(--bg);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.site-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: var(--bg);
  border-radius: 8px;
  border: 1px solid var(--surface-subtle);
  transition: box-shadow 200ms ease, border-color 200ms ease;
}

.site-item:hover {
  box-shadow: var(--shadow-card);
}

.draggable-item {
  cursor: move;
  position: relative;
}

.draggable-item:hover {
  background: var(--surface-subtle);
  transform: translateY(-2px);
  box-shadow: var(--shadow-card);
}

.draggable-item.sortable-chosen {
  background: var(--color-accent-bg);
  border-color: var(--color-accent);
  transform: rotate(3deg);
  box-shadow: 0 8px 20px color-mix(in srgb, var(--color-accent) 30%, transparent);
}

.draggable-item.sortable-ghost {
  opacity: 0.5;
  background: var(--color-success-bg);
  border: 2px dashed var(--color-success);
}

.drag-handle {
  position: absolute;
  left: 8px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-subtle);
  font-size: 16px;
  font-weight: bold;
  cursor: grab;
  padding: 8px 4px;
  border-radius: 4px;
  transition: background-color 200ms ease, color 200ms ease;
  user-select: none;
}

.drag-handle:hover {
  color: var(--color-domain-search);
  background: color-mix(in srgb, var(--color-accent) 10%, transparent);
}

.drag-handle:active {
  cursor: grabbing;
  color: var(--color-domain-search);
}

.draggable-item .site-info {
  margin-left: 30px;
}

.site-info {
  display: flex;
  align-items: center;
  gap: 15px;
  flex: 1;
}

.site-icon {
  width: 48px;
  height: 48px;
  background: var(--surface-subtle);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--surface-subtle);
  flex-shrink: 0;
}

.site-icon img {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.site-details {
  flex: 1;
}

.site-details h3 {
  margin: 0 0 5px 0;
  color: var(--color-heading);
  font-size: 16px;
}

.site-description {
  margin: 0 0 5px 0;
  color: var(--color-text-subtle);
  font-size: 14px;
}

.site-url {
  color: var(--color-domain-search);
  text-decoration: none;
  font-size: 13px;
  display: block;
  margin-bottom: 5px;
}

.site-url:hover {
  text-decoration: underline;
}

.site-category {
  display: inline-block;
  background: var(--color-domain-search);
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
}

.site-actions {
  display: flex;
  gap: 10px;
}

.edit-btn, .delete-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  transition: background-color 200ms ease;
}

.edit-btn {
  background: var(--color-warning);
  color: white;
}

.edit-btn:hover {
  background: var(--color-warning);
}

.delete-btn {
  background: var(--color-danger);
  color: white;
}

.delete-btn:hover {
  background: var(--color-danger);
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--overlay-backdrop);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: var(--surface);
  border: 1px solid var(--surface-border);
  border-radius: 8px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: var(--shadow-elevated);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid var(--surface-subtle);
}

.modal-header h3 {
  margin: 0;
  color: var(--color-heading);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.category-hint {
  font-size: 14px;
  color: var(--color-domain-search);
  background: var(--color-accent-bg);
  padding: 4px 8px;
  border-radius: 12px;
  font-weight: 400;
}

.close-btn {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: var(--color-text-subtle);
  padding: 5px;
  border-radius: 4px;
  transition: background-color 0.3s ease;
}

.close-btn:hover {
  background: var(--bg);
}

.site-form {
  padding: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: var(--color-text-meta);
  font-weight: 500;
}

.field-hint {
  margin: 6px 0 0;
  color: var(--text-muted);
  font-size: 13px;
  line-height: 1.5;
}

.form-input, .form-textarea {
  width: 100%;
  padding: 10px;
  border: 2px solid var(--border-subtle);
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s ease;
}

.form-input:focus, .form-textarea:focus {
  outline: none;
  border-color: var(--color-domain-search);
}

.form-textarea {
  resize: vertical;
  font-family: inherit;
}

.icon-input-group {
  display: flex;
  gap: 10px;
}

.auto-icon-btn {
  padding: 10px 15px;
  background: var(--color-domain-search);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  white-space: nowrap;
  transition: background-color 0.3s ease;
}

.auto-icon-btn:hover {
  background: var(--color-domain-search);
}

.icon-preview {
  margin-top: 10px;
  padding: 10px;
  background: var(--bg);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-preview img {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid var(--surface-subtle);
}

.cancel-btn, .submit-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.3s ease;
}

.cancel-btn {
  background: var(--color-text-subtle);
  color: white;
}

.cancel-btn:hover {
  background: var(--color-text-subtle);
}

.submit-btn {
  background: var(--color-success);
  color: white;
}

.submit-btn:hover {
  background: var(--color-success);
}

@media (max-width: 768px) {
  .manager-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .header-actions {
    flex-wrap: wrap;
    width: 100%;
  }

  .stats-bar {
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  }

  .stat-info {
    grid-column: 1 / -1;
    margin-top: 10px;
    font-size: 12px;
    padding: 10px;
  }

  .site-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .site-actions {
    align-self: flex-end;
    flex-wrap: wrap;
    gap: 8px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .icon-input-group {
    flex-direction: column;
  }

  .modal-header h3 {
    font-size: 18px;
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
  }

  .category-hint {
    font-size: 12px;
    padding: 2px 6px;
  }

  .draggable-item .site-info {
    margin-left: 20px;
  }

  .drag-handle {
    left: 4px;
    font-size: 14px;
    padding: 6px 2px;
  }

  .pagination-notice {
    padding: 15px;
    font-size: 13px;
  }

  .drag-help {
    padding: 10px 15px;
    font-size: 12px;
    margin-top: 10px;
  }
}

.stat-number {
  font-variant-numeric: tabular-nums;
}

.edit-btn {
  border: 1px solid var(--color-warning-border);
}

.delete-btn {
  border: 1px solid var(--color-danger-border);
}

.close-btn:hover {
  color: var(--text-main);
}

.form-input, .form-textarea {
  background: var(--input-bg);
  color: var(--text-main);
}

.icon-preview {
  border: 1px solid var(--surface-border);
}
</style>
