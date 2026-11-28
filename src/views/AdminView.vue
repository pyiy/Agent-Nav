<template>
  <div class="shadcn-admin-root" :class="{ dark: themeStore.isDarkMode }">
    <!-- 1. 未登录：现代卡片式登录界面 (shadcn Card Login) -->
    <div v-if="!isAuthenticated" class="login-wrapper">
      <div class="login-card">
        <div class="login-header">
          <div class="brand-badge-box">
            <span class="brand-emoji">🤖</span>
          </div>
          <h1>Agent-Nav 控制台</h1>
          <p class="login-desc">请输入管理员密钥以访问全站智能体管理系统</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
          <div class="form-group">
            <div class="label-row">
              <label for="password">管理密钥 (Password)</label>
              <span class="hint-tag">本地默认: admin</span>
            </div>
            <div class="input-password-wrap">
              <input
                id="password"
                :type="showPassword ? 'text' : 'password'"
                v-model="loginPassword"
                placeholder="请输入后台管理员密钥"
                required
                class="form-input"
              />
              <button
                type="button"
                class="toggle-eye-btn"
                @click="showPassword = !showPassword"
                title="切换密码可见性"
              >
                {{ showPassword ? '👁️' : '🔒' }}
              </button>
            </div>
          </div>

          <button type="submit" class="submit-login-btn" :disabled="loading">
            <span v-if="loading" class="spin-circle"></span>
            <span>{{ loading ? '正在验证身份...' : '登录管理系统' }}</span>
          </button>
        </form>

        <div v-if="loginError" class="login-error-alert">
          <span>⚠️ {{ loginError }}</span>
        </div>

        <div class="login-footer">
          <router-link to="/" class="back-link">
            <span>← 返回导航大厅前台</span>
          </router-link>
        </div>
      </div>
    </div>

    <!-- 2. 已登录：shadcn-admin 现代工作空间布局 (Sidebar + Header + Dynamic Tabs) -->
    <div v-else class="admin-app-layout">
      <!-- 现代化可折叠侧边栏 -->
      <AdminSidebar
        :currentTab="activeTab"
        :totalSites="totalSites"
        :totalCategories="categories.length"
        @update:tab="switchTab"
        @logout="logout"
      />

      <!-- 右侧主应用区域 -->
      <div class="admin-main-viewport">
        <!-- 现代化顶部导航栏 -->
        <AdminHeader
          :currentTab="activeTab"
          :isSaving="saving"
          @open-palette="openCommandPalette"
          @save-github="saveToGitHub"
        />

        <!-- 主内容视口 -->
        <main class="admin-view-content">
          <!-- 加载中遮罩 -->
          <div v-if="loading" class="loading-state-overlay">
            <div class="loading-box">
              <div class="spin-big"></div>
              <p>正在读取全站智能体数据与云端配置...</p>
              <button @click="skipLoading" class="btn-skip">跳过加载</button>
            </div>
          </div>

          <!-- Tab 1: 控制台概览看板 (Dashboard) -->
          <section v-if="activeTab === 'dashboard'" class="tab-pane">
            <AdminDashboard
              :categories="categories"
              :catalogData="catalogData"
              @quick-add-site="openAddAgentSheet"
              @switch-tab="switchTab"
              @edit-site="openEditAgentSheet"
              @filter-category="handleCategoryFilter"
            />
          </section>

          <!-- Tab 2: Agent 智能体核心管理 (Sites) -->
          <section v-if="activeTab === 'sites'" class="tab-pane">
            <SiteManager
              ref="siteManagerRef"
              :categories="categories"
              :initialSelectedCategoryId="selectedCategoryId"
              @update="handleCategoriesUpdate"
              @save="saveToGitHub"
              :loading="saving"
            />
          </section>

          <!-- Tab 3: 分类矩阵配置 (Categories) -->
          <section v-if="activeTab === 'categories'" class="tab-pane">
            <CategoryManager
              :categories="categories"
              @update="handleCategoriesUpdate"
              @save="saveToGitHub"
              @viewSites="switchToSiteManager"
              :loading="saving"
            />
          </section>

          <!-- Tab 4: GitHub 自动化与同步中枢 (Sync) -->
          <section v-if="activeTab === 'sync'" class="tab-pane">
            <AdminSyncCenter />
          </section>

          <!-- Tab 5: 系统设置与环境配置 (Settings) -->
          <section v-if="activeTab === 'settings'" class="tab-pane">
            <SystemSettings
              :categories="categories"
              @import-categories="handleCategoriesUpdate"
            />
          </section>
        </main>
      </div>

      <!-- 全局 ⌘K 命令面板 -->
      <AdminCommandPalette
        :isOpen="isPaletteOpen"
        :categories="categories"
        @close="isPaletteOpen = false"
        @open-palette="isPaletteOpen = true"
        @navigate-tab="switchTab"
        @select-category="handleCategoryFilter"
        @edit-site="openEditAgentSheet"
      />

      <!-- 右侧滑出 Agent 编辑抽屉 (Sheet) -->
      <AdminAgentSheet
        :isOpen="isSheetOpen"
        :site="editingSiteData"
        :categories="categories"
        :defaultCategoryId="selectedCategoryId"
        @close="isSheetOpen = false"
        @save="handleSheetSave"
      />

      <!-- 统一结果弹窗反馈 -->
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
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AdminSidebar from '../components/admin/AdminSidebar.vue'
import AdminHeader from '../components/admin/AdminHeader.vue'
import AdminDashboard from '../components/admin/AdminDashboard.vue'
import AdminSyncCenter from '../components/admin/AdminSyncCenter.vue'
import AdminCommandPalette from '../components/admin/AdminCommandPalette.vue'
import AdminAgentSheet from '../components/admin/AdminAgentSheet.vue'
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
const showPassword = ref(false)
const loginError = ref('')
const loading = ref(false)
const saving = ref(false)

// 视图与数据状态
const activeTab = ref('dashboard')
const categories = ref([])
const catalogData = ref({ repositories: {} })
const navTitle = ref('AI Agent 导航')
const selectedCategoryId = ref('')
const siteManagerRef = ref(null)

// 抽屉与命令面板状态
const isPaletteOpen = ref(false)
const isSheetOpen = ref(false)
const editingSiteData = ref(null)

// 对话框状态
const dialogVisible = ref(false)
const dialogType = ref('success')
const dialogTitle = ref('')
const dialogMessage = ref('')
const dialogDetails = ref([])

const totalSites = computed(() => {
  return categories.value.reduce((acc, c) => acc + (c.sites?.length || 0), 0)
})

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

// 登录验证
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
      throw new Error(result.error || '密钥错误或验证服务不可用')
    }

    setAuthToken(result.token)
    isAuthenticated.value = true
    await loadInitialData()
  } catch (error) {
    loginError.value = error.message || '密码错误或验证失败'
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

// 加载初始数据
const loadInitialData = async () => {
  loading.value = true
  try {
    categories.value = JSON.parse(JSON.stringify(mockData.categories || []))
    navTitle.value = mockData.title || 'AI Agent 导航'

    // 尝试拉取 catalog 元数据
    const catalogRes = await fetch('/data/repository-catalog.json')
    if (catalogRes.ok) {
      catalogData.value = await catalogRes.json()
    }
  } catch (err) {
    console.error('加载控制台数据失败:', err)
  } finally {
    loading.value = false
  }
}

const skipLoading = () => {
  loading.value = false
}

const switchTab = (tab) => {
  activeTab.value = tab
}

const openCommandPalette = () => {
  isPaletteOpen.value = true
}

const openAddAgentSheet = () => {
  editingSiteData.value = null
  isSheetOpen.value = true
}

const openEditAgentSheet = (site) => {
  editingSiteData.value = site
  isSheetOpen.value = true
}

const handleCategoryFilter = (catId) => {
  selectedCategoryId.value = catId
  activeTab.value = 'sites'
}

const switchToSiteManager = (categoryId) => {
  selectedCategoryId.value = categoryId
  activeTab.value = 'sites'
}

const handleCategoriesUpdate = (updatedCategories) => {
  categories.value = updatedCategories
}

// 抽屉保存单条 Agent 回写逻辑
const handleSheetSave = (siteData) => {
  const targetCat = categories.value.find(c => c.id === siteData.categoryId)
  if (!targetCat) return

  if (!targetCat.sites) targetCat.sites = []

  const existingIdx = targetCat.sites.findIndex(s => s.id === siteData.id)
  if (existingIdx >= 0) {
    targetCat.sites[existingIdx] = { ...targetCat.sites[existingIdx], ...siteData }
    showDialog('success', '修改成功', `已更新 Agent「${siteData.name}」并同步至内存，点击“提交 GitHub”即可固化。`)
  } else {
    // 检查其他分类是否有旧的并移除（转移分类场景）
    categories.value.forEach(c => {
      if (c.id !== siteData.categoryId && Array.isArray(c.sites)) {
        c.sites = c.sites.filter(s => s.id !== siteData.id)
      }
    })
    targetCat.sites.unshift(siteData)
    showDialog('success', '录入成功', `新 Agent「${siteData.name}」已添加至分类【${targetCat.name}】！`)
  }
}

// 保存提交到 GitHub
const saveToGitHub = async () => {
  saving.value = true
  try {
    const dataToSave = {
      ...mockData,
      title: navTitle.value,
      categories: categories.value,
    }
    await saveCategoriesToGitHub(dataToSave)
    showDialog('success', '保存成功', '全站分类与 Agent 数据已通过 GitHub API 同步提交！')
  } catch (error) {
    if (error.message && (error.message.includes('认证失败') || error.message.includes('401') || error.message.includes('重新登录'))) {
      clearAuthToken()
      isAuthenticated.value = false
      loginError.value = '认证凭证已过期或无效，请重新登录'
      showDialog('error', '认证失效', '管理员身份验证已过期，请重新输入管理员密钥登录。')
    } else {
      showDialog('error', '保存失败', error.message || 'GitHub 保存失败，请检查服务端配置与权限。')
    }
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  // 如果本地有已有 admin_token，尝试静默登录
  const token = localStorage.getItem('admin_token')
  if (token) {
    isAuthenticated.value = true
    loadInitialData()
  }
})
</script>

<style scoped>
.shadcn-admin-root {
  --bg: var(--bg);
  --surface: var(--color-on-primary);
  --surface-border: var(--surface-border);
  --text-main: var(--text-muted);
  --text-muted: var(--text-muted);
  --primary: var(--primary);
  --primary-hover: var(--text-muted);
  --surface-subtle: var(--surface-subtle);
  --surface-hover: rgba(0, 0, 0, 0.04);
  --border-subtle: var(--surface-border);
  --input-bg: var(--color-on-primary);
  --card-bg: var(--color-on-primary);
  --tag-bg: rgba(37, 99, 235, 0.08);
  --tag-text: var(--primary);
  --stat-box-bg: var(--bg);
  --chip-bg: var(--surface-subtle);

  --color-success: var(--color-success-light);
  --color-success-bg: var(--color-success-bg-light);
  --color-success-border: var(--color-success-border-light);
  --color-warning: var(--color-warning-light);
  --color-warning-bg: var(--color-warning-bg-light);
  --color-warning-border: var(--color-warning-border-light);
  --color-danger: var(--color-danger-light);
  --color-danger-bg: var(--color-danger-bg-light);
  --color-danger-border: var(--color-danger-border-light);
  --color-on-primary: var(--color-on-primary-light);
  --shadow-card: var(--shadow-card-light);
  --shadow-elevated: var(--shadow-elevated-light);
  --overlay-backdrop: var(--overlay-backdrop-light);

  min-height: 100vh;
  background: var(--bg, var(--color-background-soft));
  color: var(--text-main, var(--bg));
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", sans-serif;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.shadcn-admin-root.dark,
:global(.dark) .shadcn-admin-root {
  --bg: var(--bg);
  --surface: var(--surface);
  --surface-border: var(--surface-border);
  --text-main: var(--bg);
  --text-muted: var(--text-muted);
  --primary: var(--primary);
  --primary-hover: var(--color-domain-search);
  --surface-subtle: rgba(255, 255, 255, 0.03);
  --surface-hover: rgba(255, 255, 255, 0.06);
  --border-subtle: rgba(255, 255, 255, 0.08);
  --input-bg: rgba(255, 255, 255, 0.04);
  --card-bg: var(--surface);
  --tag-bg: rgba(56, 189, 248, 0.15);
  --tag-text: var(--primary);
  --stat-box-bg: rgba(255, 255, 255, 0.02);
  --chip-bg: rgba(255, 255, 255, 0.05);

  --color-success: var(--color-success-dark);
  --color-success-bg: var(--color-success-bg-dark);
  --color-success-border: var(--color-success-border-dark);
  --color-warning: var(--color-warning-dark);
  --color-warning-bg: var(--color-warning-bg-dark);
  --color-warning-border: var(--color-warning-border-dark);
  --color-danger: var(--color-danger-dark);
  --color-danger-bg: var(--color-danger-bg-dark);
  --color-danger-border: var(--color-danger-border-dark);
  --color-on-primary: var(--color-on-primary-dark);
  --shadow-card: var(--shadow-card-dark);
  --shadow-elevated: var(--shadow-elevated-dark);
  --overlay-backdrop: var(--overlay-backdrop-dark);
}

/* 1. Login Wrapper */
.login-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: radial-gradient(circle at 50% 20%, rgba(37, 99, 235, 0.12) 0%, transparent 60%), var(--bg, var(--color-background-soft));
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: var(--surface, var(--bg));
  border: 1px solid var(--surface-border, var(--color-border));
  border-radius: 16px;
  padding: 36px 32px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08), 0 0 0 1px var(--surface-border, rgba(255, 255, 255, 0.05));
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.login-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.brand-badge-box {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: rgba(59, 130, 246, 0.15);
  border: 1px solid rgba(59, 130, 246, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-bottom: 4px;
}

.login-header h1 {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.5px;
  color: var(--text-main, var(--bg));
}

.login-desc {
  font-size: 13px;
  color: var(--text-muted, var(--color-text-meta));
  line-height: 1.4;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text-main, var(--bg));
}

.hint-tag {
  font-size: 11px;
  color: var(--text-muted, var(--color-text-meta));
  background: var(--surface-subtle, rgba(255, 255, 255, 0.05));
  padding: 1px 6px;
  border-radius: 4px;
}

.input-password-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.form-input {
  width: 100%;
  background: var(--input-bg, var(--surface));
  border: 1px solid var(--surface-border, var(--color-border));
  border-radius: 8px;
  padding: 10px 42px 10px 14px;
  color: var(--text-main, var(--bg));
  font-size: 14px;
  outline: none;
  transition: all 0.15s;
}

.form-input:focus {
  border-color: var(--primary, var(--color-accent));
  background: var(--input-bg, rgba(255, 255, 255, 0.07));
  box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.2);
}

.toggle-eye-btn {
  position: absolute;
  right: 10px;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 14px;
  padding: 4px;
  opacity: 0.7;
  color: var(--text-muted, var(--color-text-meta));
  transition: opacity 0.15s;
}

.toggle-eye-btn:hover {
  opacity: 1;
}

.submit-login-btn {
  background: var(--primary);
  color: var(--color-on-primary);
  border: none;
  border-radius: 8px;
  padding: 11px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.35);
  transition: all 0.15s;
}

.submit-login-btn:hover:not(:disabled) {
  background: var(--text-muted);
  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.5);
}

.submit-login-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.login-error-alert {
  padding: 10px 14px;
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: var(--color-danger);
  border-radius: 8px;
  font-size: 13px;
  text-align: center;
}

.login-footer {
  text-align: center;
  padding-top: 8px;
}

.back-link {
  font-size: 13px;
  color: var(--text-muted, var(--color-text-meta));
  text-decoration: none;
  transition: color 0.15s;
}

.back-link:hover {
  color: var(--primary);
  text-decoration: underline;
}

/* 2. Workspace Layout */
.admin-app-layout {
  display: flex;
  min-height: 100vh;
}

.admin-main-viewport {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--bg, var(--color-background-soft));
}

.admin-view-content {
  flex: 1;
  padding: 24px;
  max-width: 1440px;
  width: 100%;
  margin: 0 auto;
  position: relative;
}

.tab-pane {
  animation: fadeInPane 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fadeInPane {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Loading Overlay */
.loading-state-overlay {
  position: absolute;
  inset: 0;
  background: rgba(11, 15, 25, 0.7);
  backdrop-filter: blur(4px);
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading-box {
  background: var(--surface, var(--surface-border));
  border: 1px solid var(--surface-border, var(--color-border));
  border-radius: 12px;
  padding: 24px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  font-size: 13.5px;
  color: var(--text-main, var(--bg));
}

.spin-big {
  width: 32px;
  height: 32px;
  border: 3px solid rgba(255, 255, 255, 0.1);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.btn-skip {
  background: transparent;
  border: 1px solid var(--surface-border, var(--color-border));
  color: var(--text-muted, var(--color-text-meta));
  padding: 4px 12px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
}

.spin-circle {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: var(--surface-border);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Deep overrides to modernize legacy sub-managers into shadcn style */
:deep(.site-manager), :deep(.category-manager), :deep(.system-settings) {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

:deep(.manager-header), :deep(.settings-header) {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--surface-border, var(--color-border));
}

:deep(.manager-header h2), :deep(.settings-header h2) {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-main, var(--bg));
  letter-spacing: -0.3px;
}

:deep(.header-actions) {
  display: flex;
  align-items: center;
  gap: 12px;
}

:deep(.category-filter), :deep(.form-select), :deep(.form-input), :deep(.title-input) {
  background: var(--input-bg, var(--surface)) !important;
  border: 1px solid var(--surface-border, var(--color-border)) !important;
  color: var(--text-main, var(--bg)) !important;
  border-radius: 8px !important;
  padding: 8px 12px !important;
  font-size: 13px !important;
  outline: none !important;
}

:deep(.add-btn), :deep(.save-btn), :deep(.save-title-btn), :deep(.test-btn) {
  border-radius: 8px !important;
  font-weight: 600 !important;
  font-size: 13px !important;
  padding: 8px 16px !important;
  border: none !important;
  cursor: pointer !important;
  transition: all 0.15s ease !important;
}

:deep(.add-btn) {
  background: var(--primary) !important;
  color: var(--color-on-primary) !important;
}
:deep(.add-btn:hover) {
  background: var(--text-muted) !important;
}

:deep(.save-btn), :deep(.save-title-btn) {
  background: var(--color-success) !important;
  color: var(--color-on-primary) !important;
}
:deep(.save-btn:hover) {
  background: var(--color-success) !important;
}

/* Stats bar */
:deep(.stats-bar) {
  display: grid;
  grid-template-columns: repeat(3, 1fr) 2fr;
  gap: 16px;
  margin-bottom: 10px;
}

:deep(.stat-item) {
  background: var(--surface, var(--surface-border)) !important;
  border: 1px solid var(--surface-border, var(--color-border)) !important;
  border-radius: 10px !important;
  padding: 14px !important;
}

:deep(.stat-number) {
  color: var(--primary, var(--color-accent)) !important;
  font-size: 22px !important;
  font-weight: 700 !important;
}

:deep(.stat-label) {
  color: var(--text-muted, var(--color-text-meta)) !important;
  font-size: 12px !important;
}

:deep(.stat-info), :deep(.drag-tip) {
  background: var(--tag-bg, rgba(59, 130, 246, 0.08)) !important;
  border: 1px solid var(--border-subtle, rgba(59, 130, 246, 0.25)) !important;
  border-radius: 8px !important;
  color: var(--primary, var(--color-accent)) !important;
  padding: 12px 16px !important;
  font-size: 12.5px !important;
}

/* Site & Category Card items */
:deep(.site-item), :deep(.category-item) {
  background: var(--surface, var(--surface-border)) !important;
  border: 1px solid var(--surface-border, var(--color-border)) !important;
  border-radius: 12px !important;
  padding: 16px !important;
  transition: all 0.2s ease !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06) !important;
}

:deep(.site-item:hover), :deep(.category-item:hover) {
  border-color: var(--primary, rgba(56, 189, 248, 0.4)) !important;
  transform: translateY(-1px) !important;
}

:deep(.site-details h3), :deep(.category-details h3) {
  color: var(--text-main, var(--bg)) !important;
  font-size: 15px !important;
  font-weight: 600 !important;
}

:deep(.site-description), :deep(.category-details p) {
  color: var(--text-muted, var(--color-text-meta)) !important;
  font-size: 12.5px !important;
}

:deep(.site-category) {
  background: var(--tag-bg, rgba(59, 130, 246, 0.15)) !important;
  color: var(--tag-text, var(--color-accent)) !important;
  border-radius: 4px !important;
  font-size: 11px !important;
  padding: 2px 8px !important;
}

:deep(.edit-btn) {
  background: var(--surface-subtle, rgba(255, 255, 255, 0.06)) !important;
  border: 1px solid var(--surface-border, var(--color-border)) !important;
  color: var(--text-main, var(--bg)) !important;
  border-radius: 6px !important;
  padding: 6px 12px !important;
  font-size: 12px !important;
  cursor: pointer !important;
}

:deep(.edit-btn:hover) {
  background: var(--surface-hover, rgba(255, 255, 255, 0.1)) !important;
  border-color: var(--primary, var(--color-accent)) !important;
}

:deep(.delete-btn) {
  background: rgba(239, 68, 68, 0.12) !important;
  border: 1px solid rgba(239, 68, 68, 0.25) !important;
  color: var(--color-danger) !important;
  border-radius: 6px !important;
  padding: 6px 12px !important;
  font-size: 12px !important;
  cursor: pointer !important;
}

:deep(.delete-btn:hover) {
  background: rgba(239, 68, 68, 0.2) !important;
}

:deep(.modal-content) {
  background: var(--surface, var(--surface-border)) !important;
  border: 1px solid var(--surface-border, var(--color-border)) !important;
  border-radius: 14px !important;
  color: var(--text-main, var(--bg)) !important;
}

:deep(.settings-section) {
  background: var(--surface, var(--surface-border)) !important;
  border: 1px solid var(--surface-border, var(--color-border)) !important;
  border-radius: 12px !important;
  padding: 20px !important;
}

:deep(.settings-section h3) {
  color: var(--text-main, var(--bg)) !important;
  font-size: 15px !important;
  font-weight: 600 !important;
}
</style>
