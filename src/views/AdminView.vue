<template>
  <div class="admin-container">
    <!-- 登录界面 -->
    <div v-if="!isAuthenticated" class="login-container">
      <div class="login-box">
        <div class="login-header">
          <span class="lock-emoji">🔐</span>
          <h1>管理员登录</h1>
          <p class="login-sub">请输入管理密钥以访问控制台</p>
        </div>

        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label for="password">管理密钥:</label>
            <input
              id="password"
              type="password"
              v-model="loginPassword"
              placeholder="请输入管理密钥"
              required
              class="form-input"
            />
          </div>
          <button type="submit" class="login-btn" :disabled="loading">
            {{ loading ? '验证中...' : '登录管理系统' }}
          </button>
        </form>

        <div v-if="loginError" class="error-message">
          {{ loginError }}
        </div>

        <div class="login-footer">
          <router-link to="/" class="back-home-link">← 返回导航首页</router-link>
        </div>
      </div>
    </div>

    <!-- 管理界面 -->
    <div v-else class="admin-dashboard">
      <!-- 顶部导航 -->
      <header class="admin-header">
        <div class="header-content">
          <div class="header-brand">
            <router-link to="/" class="brand-back-btn" title="返回前台首页">←</router-link>
            <h1>🛠️ AI Agent 导航管理控制台</h1>
          </div>

          <div class="header-actions">
            <!-- 主题切换 -->
            <button
              type="button"
              class="theme-btn"
              @click="themeStore.toggleTheme"
              :title="themeStore.isDarkMode ? '切换到日间模式' : '切换到夜间模式'"
            >
              {{ themeStore.isDarkMode ? '☀️' : '🌙' }}
            </button>
            <span class="user-info">👤 管理员</span>
            <button @click="logout" class="logout-btn">退出</button>
          </div>
        </div>
      </header>

      <!-- 主要内容 -->
      <main class="admin-main">
        <!-- 加载状态显示 -->
        <div v-if="loading" class="loading-overlay">
          <div class="loading-content">
            <div class="loading-spinner"></div>
            <p>正在加载数据...</p>
            <button @click="skipLoading" class="skip-loading-btn">跳过加载</button>
          </div>
        </div>

        <div class="admin-tabs">
          <button
            class="tab-btn"
            :class="{ active: activeTab === 'categories' }"
            @click="activeTab = 'categories'"
          >
            📁 分类管理
          </button>
          <button
            class="tab-btn"
            :class="{ active: activeTab === 'sites' }"
            @click="switchToSiteTab"
          >
            🤖 Agent 智能体管理
          </button>
          <button
            class="tab-btn"
            :class="{ active: activeTab === 'settings' }"
            @click="activeTab = 'settings'"
          >
            ⚙️ 系统设置 & 数据备份
          </button>
        </div>

        <!-- 分类管理 -->
        <div v-if="activeTab === 'categories'" class="tab-content">
          <CategoryManager
            :categories="categories"
            @update="handleCategoriesUpdate"
            @save="saveToGitHub"
            @viewSites="switchToSiteManager"
            :loading="saving"
          />
        </div>

        <!-- 站点管理 -->
        <div v-if="activeTab === 'sites'" class="tab-content">
          <SiteManager
            :categories="categories"
            :initialSelectedCategoryId="selectedCategoryId"
            @update="handleCategoriesUpdate"
            @save="saveToGitHub"
            :loading="saving"
          />
        </div>

        <!-- 系统设置 -->
        <div v-if="activeTab === 'settings'" class="tab-content">
          <SystemSettings :categories="categories" @import-categories="handleCategoriesUpdate" />
        </div>
      </main>
    </div>

    <!-- 自定义弹框 -->
    <CustomDialog
      :visible="dialogVisible"
      :type="dialogType"
      :title="dialogTitle"
      :message="dialogMessage"
      :details="dialogDetails"
      @close="closeDialog"
      @confirm="closeDialog"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import CategoryManager from '../components/admin/CategoryManager.vue'
import SiteManager from '../components/admin/SiteManager.vue'
import SystemSettings from '../components/admin/SystemSettings.vue'
import CustomDialog from '../components/admin/CustomDialog.vue'
import { useGitHubAPI, setAuthToken, clearAuthToken } from '../apis/useGitHubAPI.js'
import { useThemeStore } from '@/stores/theme.js'
import { mockData } from '../mock/navigation_data.js'

const router = useRouter()
const themeStore = useThemeStore()
const { saveCategoriesToGitHub } = useGitHubAPI()

// 认证状态
const isAuthenticated = ref(false)
const loginPassword = ref('')
const loginError = ref('')
const loading = ref(false)
const saving = ref(false)

// 管理界面状态
const activeTab = ref('categories')
const categories = ref([])
const navTitle = ref('AI Agent 导航')
const selectedCategoryId = ref('')

// 弹窗状态
const dialogVisible = ref(false)
const dialogType = ref('success')
const dialogTitle = ref('')
const dialogMessage = ref('')
const dialogDetails = ref([])

const showDialog = (type, title, message, details = []) => {
  dialogType.value = type
  dialogTitle.value = title
  dialogMessage.value = message
  dialogDetails.value = details
  dialogVisible.value = true
}

const closeDialog = () => {
  dialogVisible.value = false
}

// 验证登录
const handleLogin = async () => {
  loading.value = true
  loginError.value = ''

  try {
    const response = await fetch('/api/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: loginPassword.value }),
    })

    const result = await response.json()

    if (!result.success) {
      throw new Error(result.error || '验证失败')
    }

    setAuthToken(result.token)
    isAuthenticated.value = true
    await loadCategories()
  } catch (error) {
    loginError.value = error.message || '密码错误或验证服务不可用'
  } finally {
    loading.value = false
  }
}

// 退出登录
const logout = () => {
  isAuthenticated.value = false
  clearAuthToken()
  loginPassword.value = ''
  router.push('/')
}

// 加载分类数据
const loadCategories = async () => {
  loading.value = true
  try {
    // 优先从 mock 加载
    categories.value = JSON.parse(JSON.stringify(mockData.categories || []))
    navTitle.value = mockData.title || 'AI Agent 导航'
  } catch (err) {
    console.error('加载本地分类数据失败:', err)
  } finally {
    loading.value = false
  }
}

const handleCategoriesUpdate = (updatedCategories) => {
  categories.value = updatedCategories
}

// 保存数据
const saveToGitHub = async () => {
  saving.value = true
  try {
    const dataToSave = {
      ...mockData,
      title: navTitle.value,
      categories: categories.value,
    }
    await saveCategoriesToGitHub(dataToSave)
    showDialog('success', '保存成功', '分类数据已同步保存！')
  } catch (error) {
    showDialog('error', '保存失败', error.message || 'GitHub 保存失败，请检查服务端配置与权限。')
  } finally {
    saving.value = false
  }
}

const switchToSiteTab = () => {
  activeTab.value = 'sites'
}

const switchToSiteManager = (categoryId) => {
  selectedCategoryId.value = categoryId
  activeTab.value = 'sites'
}

const skipLoading = () => {
  loading.value = false
}

onMounted(async () => {
  if (localStorage.getItem('admin_token')) {
    isAuthenticated.value = true
    await loadCategories()
  }
})
</script>

<style scoped>
.admin-container {
  min-height: 100vh;
  background: var(--color-background);
  color: var(--color-text);
}

/* 登录界面 */
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
  background: var(--color-background-soft);
}

.login-box {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  padding: 36px 32px;
  border-radius: 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 420px;
}

.login-header {
  text-align: center;
  margin-bottom: 24px;
}

.lock-emoji {
  font-size: 36px;
  display: inline-block;
  margin-bottom: 8px;
}

.login-box h1 {
  margin: 0 0 6px;
  color: var(--color-heading);
  font-size: 22px;
  font-weight: 700;
}

.login-sub {
  margin: 0;
  color: var(--color-text-meta);
  font-size: 13.5px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: var(--color-heading);
  font-weight: 600;
  font-size: 13.5px;
}

.form-input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-heading);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s ease;
}

.form-input:focus {
  border-color: var(--color-accent);
}

.login-btn {
  width: 100%;
  padding: 12px;
  background: var(--color-accent-fill);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.login-btn:hover:not(:disabled) {
  opacity: 0.9;
}

.login-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-message {
  margin-top: 15px;
  padding: 10px;
  background: rgba(255, 77, 79, 0.1);
  color: #ff4d4f;
  border-radius: 6px;
  text-align: center;
  font-size: 13px;
}

.login-footer {
  margin-top: 20px;
  text-align: center;
}

.back-home-link {
  color: var(--color-text-meta);
  font-size: 13px;
  text-decoration: none;
}

.back-home-link:hover {
  color: var(--color-accent);
}

/* 管理界面 */
.admin-dashboard {
  min-height: 100vh;
  background: var(--color-background-soft);
}

.admin-header {
  background: var(--color-background);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px;
  max-width: 1300px;
  margin: 0 auto;
}

.header-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: var(--color-heading);
  text-decoration: none;
  font-weight: 700;
  font-size: 16px;
}

.brand-back-btn:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.header-brand h1 {
  color: var(--color-heading);
  margin: 0;
  font-size: 18px;
  font-weight: 700;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.theme-btn {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 6px 10px;
  cursor: pointer;
  font-size: 14px;
}

.user-info {
  color: var(--color-text-meta);
  font-size: 13px;
  font-weight: 500;
}

.logout-btn {
  padding: 6px 14px;
  background: rgba(255, 77, 79, 0.1);
  color: #ff4d4f;
  border: 1px solid rgba(255, 77, 79, 0.3);
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.logout-btn:hover {
  background: #ff4d4f;
  color: white;
}

.admin-main {
  max-width: 1300px;
  margin: 0 auto;
  padding: 24px;
}

.admin-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 12px;
}

.tab-btn {
  padding: 9px 18px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--color-text-meta);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.tab-btn:hover {
  background: var(--color-background-mute);
  color: var(--color-heading);
}

.tab-btn.active {
  background: var(--color-accent-fill);
  color: white;
}

.loading-overlay {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.loading-content {
  text-align: center;
  color: var(--color-text-meta);
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 12px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.skip-loading-btn {
  margin-top: 10px;
  padding: 4px 10px;
  font-size: 12px;
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text-meta);
  border-radius: 4px;
  cursor: pointer;
}
</style>
