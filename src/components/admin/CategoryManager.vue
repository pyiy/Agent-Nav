<template>
  <div class="category-manager">
    <div class="manager-header">
      <h2>📁 分类管理</h2>
      <div class="header-actions">
        <button type="button" @click="showAddModal = true" class="add-btn">
          ➕ 添加分类
        </button>
        <button type="button" @click="$emit('save')" :disabled="loading" class="save-btn">
          {{ loading ? '保存中...' : '💾 保存到GitHub' }}
        </button>
      </div>
    </div>

    <!-- 提示信息 -->
    <div class="drag-tip">
      💡 拖拽左侧 <span class="tip-handle">⋮⋮</span> 手柄可调整分类排序，点击分类卡片可进入站点管理
    </div>

    <!-- 分类列表 -->
    <div class="categories-list">
      <draggable
        v-model="localCategories"
        v-bind="dragOptions"
        @end="onDragEnd"
        item-key="id"
        tag="div"
        class="draggable-list"
      >
        <template #item="{ element: category }">
          <div
            role="button"
            tabindex="0"
            class="category-item clickable draggable-item"
            @click="$emit('viewSites', category.id)"
            @keydown.enter.self.prevent="$emit('viewSites', category.id)"
            @keydown.space.self.prevent="$emit('viewSites', category.id)"
          >
            <div class="category-header">
              <div class="category-info">
                <div class="drag-handle" title="拖拽排序" @click.stop>
                  ⋮⋮
                </div>
                <span class="category-icon" @click.stop="editCategory(category)">
                  {{ category.icon }}
                </span>
                <div class="category-details">
                  <h3 @click.stop="editCategory(category)">{{ category.name }}</h3>
                  <p>{{ category.sites?.length || 0 }} 个站点 → 点击查看站点管理</p>
                </div>
              </div>
              <div class="category-actions">
                <span class="order-badge">排序: {{ category.order }}</span>
                <button type="button" @click.stop="editCategory(category)" class="edit-btn">
                  ✏️ 编辑
                </button>
                <button type="button" @click.stop="deleteCategory(category.id)" class="delete-btn">
                  🗑️ 删除
                </button>
              </div>
            </div>

            <!-- 站点预览 -->
            <div class="sites-preview" v-if="category.sites && category.sites.length > 0">
              <div class="sites-grid">
                <div
                  v-for="site in category.sites.slice(0, 6)"
                  :key="site.id"
                  class="site-preview"
                >
                  <img :src="site.icon" :alt="site.name" @error="handleImageError">
                  <span>{{ site.name }}</span>
                </div>
                <div v-if="category.sites.length > 6" class="more-sites">
                  +{{ category.sites.length - 6 }} 更多
                </div>
              </div>
            </div>
          </div>
        </template>
      </draggable>
    </div>

    <!-- 添加/编辑分类弹窗 -->
    <div v-if="showAddModal || editingCategory" class="modal-overlay" @click="closeModal">
      <div
        class="modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-modal-title"
        @click.stop
      >
        <div class="modal-header">
          <h3 id="category-modal-title">{{ editingCategory ? '编辑分类' : '添加分类' }}</h3>
          <button
            type="button"
            @click="closeModal"
            class="close-btn"
            aria-label="关闭分类弹窗"
            title="关闭"
          >
            ✕
          </button>
        </div>

        <form @submit.prevent="saveCategory" class="category-form">
          <div class="form-group">
            <label for="cat-icon-input">分类图标:</label>
            <div class="icon-input">
              <input
                id="cat-icon-input"
                v-model="formData.icon"
                placeholder="输入emoji图标"
                class="form-input icon-preview"
              >
              <div class="emoji-suggestions">
                <button
                  v-for="emoji in emojiSuggestions"
                  :key="emoji"
                  type="button"
                  :aria-label="'选择图标 ' + emoji"
                  @click="formData.icon = emoji"
                  class="emoji-item"
                >
                  {{ emoji }}
                </button>
              </div>
            </div>
          </div>

          <div class="form-group">
            <label for="cat-name-input">分类名称:</label>
            <input
              id="cat-name-input"
              v-model="formData.name"
              required
              placeholder="请输入分类名称"
              class="form-input"
            >
          </div>

          <div class="form-group">
            <label for="cat-section-select">所属板块:</label>
            <select id="cat-section-select" v-model="formData.section" class="form-input">
              <option value="agent">🤖 AI Agents 矩阵</option>
              <option value="skill">⚡ Agent Skills 技能库</option>
              <option value="mcp">🔌 MCP Servers 扩展</option>
            </select>
          </div>

          <div class="form-group">
            <label for="cat-order-input">排序顺序:</label>
            <input
              id="cat-order-input"
              v-model.number="formData.order"
              type="number"
              required
              placeholder="数字越小排序越靠前"
              class="form-input"
            >
          </div>

          <div class="form-actions">
            <button type="button" @click="closeModal" class="cancel-btn">取消</button>
            <button type="submit" class="submit-btn">
              {{ editingCategory ? '更新' : '添加' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import draggable from 'vuedraggable'

const props = defineProps({
  categories: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update', 'save', 'viewSites'])

const localCategories = ref([])
const showAddModal = ref(false)
const editingCategory = ref(null)

const formData = ref({
  icon: '📁',
  name: '',
  section: 'agent',
  order: 0
})

const emojiSuggestions = [
  '📁', '🛠️', '🎨', '📚', '👥', '⚙️', '🎮', '💼',
  '☁️', '🔧', '📊', '🎵', '📱', '💻', '🌐', '🔍'
]

watch(() => props.categories, (newCategories) => {
  localCategories.value = JSON.parse(JSON.stringify(newCategories))
}, { immediate: true, deep: true })

const syncToParent = () => {
  emit('update', localCategories.value)
}

const dragOptions = {
  animation: 200,
  handle: '.drag-handle',
  ghostClass: 'sortable-ghost',
  chosenClass: 'sortable-chosen',
  scroll: true,
  forceAutoScrollFallback: true,
  scrollSensitivity: 100,
  scrollSpeed: 15
}

const onDragEnd = () => {
  localCategories.value.forEach((category, idx) => {
    category.order = idx
  })
  syncToParent()
}

const editCategory = (category) => {
  editingCategory.value = category
  formData.value = {
    icon: category.icon,
    name: category.name,
    section: category.section || 'agent',
    order: category.order
  }
}

const deleteCategory = (categoryId) => {
  if (confirm('确定要删除这个分类吗？这将同时删除分类下的所有站点。')) {
    localCategories.value = localCategories.value.filter(cat => cat.id !== categoryId)
    syncToParent()
  }
}

const saveCategory = () => {
  if (editingCategory.value) {
    const index = localCategories.value.findIndex(cat => cat.id === editingCategory.value.id)
    if (index !== -1) {
      localCategories.value[index] = {
        ...localCategories.value[index],
        ...formData.value
      }
    }
  } else {
    const newCategory = {
      id: `category-${Date.now()}`,
      ...formData.value,
      sites: []
    }
    localCategories.value.push(newCategory)
  }

  syncToParent()
  closeModal()
}

const closeModal = () => {
  showAddModal.value = false
  editingCategory.value = null
  formData.value = {
    icon: '📁',
    name: '',
    section: 'agent',
    order: localCategories.value.length
  }
}

const handleKeydown = (event) => {
  if ((showAddModal.value || editingCategory.value) && event.key === 'Escape') {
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
</script>

<style scoped>
.category-manager {
  padding: 20px 0;
}

.manager-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid var(--surface-subtle);
}

.manager-header h2 {
  color: var(--color-heading);
  margin: 0;
  font-size: 24px;
}

.drag-tip {
  background: var(--color-domain-search-bg);
  border: 1px solid var(--color-accent-bg);
  border-radius: 6px;
  padding: 10px 16px;
  margin-bottom: 20px;
  color: var(--color-domain-search);
  font-size: 14px;
}

.tip-handle {
  display: inline-block;
  background: var(--color-accent-bg);
  padding: 1px 6px;
  border-radius: 3px;
  font-weight: bold;
  letter-spacing: 1px;
}

.header-actions {
  display: flex;
  gap: 15px;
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

.categories-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.draggable-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.category-item {
  background: var(--bg);
  border-radius: 8px;
  padding: 20px;
  border: 1px solid var(--surface-subtle);
  transition: background-color 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
}

.category-item.clickable {
  cursor: pointer;
}

.category-item.clickable:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  background: var(--surface-subtle);
  border-color: var(--color-domain-search);
}

.category-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.category-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.category-icon {
  font-size: 32px;
  cursor: pointer;
  padding: 5px;
  border-radius: 4px;
  transition: background-color 0.3s ease;
}

.category-icon:hover {
  background: var(--tag-bg);
}

.category-details h3 {
  margin: 0 0 5px 0;
  color: var(--color-heading);
  cursor: pointer;
  transition: color 0.3s ease;
}

.category-details h3:hover {
  color: var(--color-domain-search);
}

.category-details p {
  margin: 0;
  color: var(--color-text-subtle);
  font-size: 14px;
}

.category-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.order-badge {
  background: var(--color-domain-search);
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.edit-btn, .delete-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  transition: background-color 200ms ease;
}

.drag-handle {
  cursor: grab;
  font-size: 18px;
  color: var(--color-text-subtle);
  user-select: none;
  padding: 5px 8px;
  border-radius: 4px;
  transition: background-color 200ms ease, color 200ms ease;
  line-height: 1;
}

.drag-handle:hover {
  color: var(--color-domain-search);
  background: color-mix(in srgb, var(--color-accent) 10%, transparent);
}

.drag-handle:active {
  cursor: grabbing;
}

.sortable-ghost {
  opacity: 0.4;
  border: 2px dashed var(--color-domain-search) !important;
  background: var(--color-domain-search-bg) !important;
}

.sortable-chosen {
  box-shadow: var(--shadow-elevated);
  transform: rotate(1deg);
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

.sites-preview {
  margin-top: 15px;
}

.sites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 10px;
}

.site-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
  background: var(--surface-subtle);
  border-radius: 6px;
  border: 1px solid var(--surface-subtle);
}

.site-preview img {
  width: 24px;
  height: 24px;
  margin-bottom: 5px;
  object-fit: contain;
}

.site-preview span {
  font-size: 12px;
  color: var(--color-text-subtle);
  text-align: center;
  line-height: 1.2;
}

.more-sites {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  background: var(--surface-subtle);
  border-radius: 6px;
  color: var(--color-text-subtle);
  font-size: 12px;
  font-weight: 500;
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
  max-width: 500px;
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

.category-form {
  padding: 20px;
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

.form-input {
  width: 100%;
  padding: 10px;
  border: 2px solid var(--border-subtle);
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--color-domain-search);
}

.icon-input {
  position: relative;
}

.icon-preview {
  font-size: 20px;
  text-align: center;
}

.emoji-suggestions {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 5px;
  margin-top: 10px;
  padding: 10px;
  background: var(--bg);
  border-radius: 4px;
}

.emoji-item {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  cursor: pointer;
  border: none;
  background: transparent;
  font-size: 16px;
  border-radius: 4px;
  transition: background-color 0.3s ease;
}

.emoji-item:hover {
  background: var(--color-domain-search);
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
  .category-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .category-actions {
    flex-wrap: wrap;
  }

  .sites-grid {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  }
}

.order-badge {
  border: 1px solid var(--color-info-border);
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

.form-input {
  background: var(--input-bg);
  color: var(--text-main);
}

.emoji-suggestions {
  border: 1px solid var(--surface-border);
}
</style>
