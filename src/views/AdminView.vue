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
              <span v-if="isDevMode" class="hint-tag">本地默认: admin</span>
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
                :aria-label="showPassword ? '隐藏管理密钥' : '显示管理密钥'"
                :aria-pressed="String(showPassword)"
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

        <div v-if="loginError" class="login-error-alert" role="alert">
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
          <!-- 冲突提醒横幅 -->
          <div v-if="conflictDetected" class="conflict-banner" role="alert">
            <div class="conflict-text">
              <strong>⚠️ 检测到远端保存冲突 (409)</strong>
              <span>远端导航数据在您编辑期间已被更新。请先刷新远端最新基线再重新应用修改，避免静默覆盖。</span>
            </div>
            <button type="button" class="conflict-refresh-btn" @click="reloadRemoteBaseline">
              🔄 刷新远端基线
            </button>
          </div>

          <!-- 加载中遮罩 -->
          <div v-if="loading" class="loading-state-overlay">
            <div class="loading-box">
              <div class="spin-big"></div>
              <p>正在读取全站智能体数据与云端配置...</p>
              <button type="button" @click="skipLoading" class="btn-skip">跳过加载</button>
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

import {
  useGitHubAPI,
  loginAdmin,
  logoutAdmin,
  checkAdminSession,
  clearAuthToken,
} from '../apis/useGitHubAPI.js'
import { useThemeStore } from '@/stores/theme.js'
import { mockData } from '../mock/navigation_data.js'

const router = useRouter()
const themeStore = useThemeStore()
const { loadCategoriesFromGitHub, saveCategoriesToGitHub } = useGitHubAPI()
const isDevMode = import.meta.env.DEV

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
const baselineSha = ref('')
const baselineSnapshot = ref(null)
const conflictDetected = ref(false)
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

const handleUnauthorizedError = (error) => {
  if (error?.status === 401 || (error?.message && (error.message.includes('认证失败') || error.message.includes('401') || error.message.includes('重新登录')))) {
    clearAuthToken()
    isAuthenticated.value = false
    baselineSha.value = ''
    loginError.value = '认证凭证已过期或无效，请重新登录'
    return true
  }
  return false
}

// 登录验证（服务端下发 HttpOnly Cookie）
const handleLogin = async () => {
  loading.value = true
  loginError.value = ''

  try {
    await loginAdmin(loginPassword.value)
    isAuthenticated.value = true
    loginPassword.value = ''
    await loadInitialData()
  } catch (error) {
    loginError.value = error.message || '密码错误或验证失败'
  } finally {
    loading.value = false
  }
}

// 退出登录（服务端注销撤销并清除 Cookie）
const logout = async () => {
  await logoutAdmin()
  isAuthenticated.value = false
  baselineSha.value = ''
  baselineSnapshot.value = null
  conflictDetected.value = false
  loginPassword.value = ''
  router.push('/')
}

// 加载初始基线数据（优先加载远端最新快照及 SHA）
const loadInitialData = async () => {
  loading.value = true
  conflictDetected.value = false
  try {
    try {
      const remoteData = await loadCategoriesFromGitHub()
      const snapshot = { ...remoteData }
      delete snapshot._fileSha
      delete snapshot._dataSource
      baselineSha.value = remoteData._fileSha || ''
      baselineSnapshot.value = JSON.parse(JSON.stringify(snapshot))
      categories.value = JSON.parse(JSON.stringify(remoteData.categories || []))
      navTitle.value = remoteData.title || 'AI Agent 导航'
    } catch (remoteErr) {
      if (handleUnauthorizedError(remoteErr)) {
        return
      }
      console.warn('远端基线加载失败，使用本地构建快照初始化视图:', remoteErr.message)
      baselineSha.value = ''
      baselineSnapshot.value = null
      categories.value = JSON.parse(JSON.stringify(mockData.categories || []))
      navTitle.value = mockData.title || 'AI Agent 导航'
    }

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

const reloadRemoteBaseline = async () => {
  await loadInitialData()
  if (baselineSha.value) {
    showDialog('success', '基线已刷新', '已同步远端最新导航数据与版本 SHA，请核对后重新编辑并提交。')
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
    categories.value.forEach(c => {
      if (c.id !== siteData.categoryId && Array.isArray(c.sites)) {
        c.sites = c.sites.filter(s => s.id !== siteData.id)
      }
    })
    targetCat.sites.unshift(siteData)
    showDialog('success', '录入成功', `新 Agent「${siteData.name}」已添加至分类【${targetCat.name}】！`)
  }
}

// 保存提交到 GitHub（携带基线 SHA 校验，拒绝静默覆盖）
const saveToGitHub = async () => {
  saving.value = true
  conflictDetected.value = false
  try {
    const baseData = baselineSnapshot.value || mockData
    const dataToSave = {
      ...baseData,
      title: navTitle.value,
      categories: categories.value,
    }
    const result = await saveCategoriesToGitHub(dataToSave, { baselineSha: baselineSha.value })
    if (result?.content?.sha) {
      baselineSha.value = result.content.sha
    } else {
      const refreshed = await loadCategoriesFromGitHub().catch(() => null)
      if (refreshed?._fileSha) baselineSha.value = refreshed._fileSha
    }
    baselineSnapshot.value = JSON.parse(JSON.stringify(dataToSave))
    showDialog('success', '保存成功', '全站分类与 Agent 数据已通过 GitHub API 同步提交！')
  } catch (error) {
    if (handleUnauthorizedError(error)) {
      showDialog('error', '认证失效', '管理员身份验证已过期，请重新输入管理员密钥登录。')
    } else if (error?.status === 409 || error?.code === 'CONFLICT') {
      conflictDetected.value = true
      showDialog(
        'error',
        '保存冲突 (409)',
        error.message || '远端数据在您编辑期间已被其他会话或自动同步更新。',
        [
          '• 为防止静默覆盖远端更新，本次提交已被拦截',
          '• 建议先前往「系统设置」导出当前 JSON 备份',
          '• 然后点击页面上方「刷新远端基线」拉取最新版本再合并保存',
        ],
      )
    } else {
      showDialog('error', '保存失败', error.message || 'GitHub 保存失败，请检查服务端配置与权限。')
    }
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  const session = await checkAdminSession()
  if (session.authenticated) {
    isAuthenticated.value = true
    await loadInitialData()
  }
})
</script>

<style scoped>
.shadcn-admin-root {
  /* --bg / --surface / --text-main / --text-muted / --primary / --tag-* / --stat-box-bg
     等已由 base.css 的 Workspace & Admin 别名提供，并统一指向 --color-*（含深色），
     这里只补后台专属令牌，不要再重定义第二套色值。 */

  /* 实心主按钮专用底色：两种主题下都能承载白色文字（--primary 在深色下是浅蓝，只适合做文字与描边） */
  --primary-fill: var(--color-accent-fill);
  --primary-fill-hover: color-mix(in srgb, var(--color-accent-fill) 85%, var(--color-accent-strong));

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
  /* 浅深差异已由 --color-* 在 .dark 中切换，此处只保留后台自己的状态色映射 */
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
  background: radial-gradient(circle at 50% 20%, color-mix(in srgb, var(--color-accent) 12%, transparent) 0%, transparent 60%), var(--bg, var(--color-background-soft));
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
  background: color-mix(in srgb, var(--color-accent) 15%, transparent);
  border: 1px solid color-mix(in srgb, var(--color-accent) 30%, transparent);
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
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-domain-search) 20%, transparent);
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
  background: var(--primary-fill);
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
  box-shadow: 0 4px 14px color-mix(in srgb, var(--color-accent) 35%, transparent);
  transition: all 0.15s;
}

.submit-login-btn:hover:not(:disabled) {
  background: var(--primary-fill-hover);
  box-shadow: 0 6px 18px color-mix(in srgb, var(--color-accent) 50%, transparent);
}

.submit-login-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.login-error-alert {
  padding: 10px 14px;
  background: color-mix(in srgb, var(--color-danger) 15%, transparent);
  border: 1px solid color-mix(in srgb, var(--color-danger) 30%, transparent);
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
  background: color-mix(in srgb, var(--overlay-backdrop) 88%, transparent);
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
  background: var(--primary-fill) !important;
  color: var(--color-on-primary) !important;
}
:deep(.add-btn:hover) {
  background: var(--primary-fill-hover) !important;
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
  background: var(--tag-bg, color-mix(in srgb, var(--color-accent) 8%, transparent)) !important;
  border: 1px solid var(--border-subtle, color-mix(in srgb, var(--color-accent) 25%, transparent)) !important;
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
  border-color: var(--primary, color-mix(in srgb, var(--color-domain-search) 40%, transparent)) !important;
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
  background: var(--tag-bg, color-mix(in srgb, var(--color-accent) 15%, transparent)) !important;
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
  background: color-mix(in srgb, var(--color-danger) 12%, transparent) !important;
  border: 1px solid color-mix(in srgb, var(--color-danger) 25%, transparent) !important;
  color: var(--color-danger) !important;
  border-radius: 6px !important;
  padding: 6px 12px !important;
  font-size: 12px !important;
  cursor: pointer !important;
}

:deep(.delete-btn:hover) {
  background: color-mix(in srgb, var(--color-danger) 20%, transparent) !important;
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

.shadcn-admin-root {
  --color-info-bg: color-mix(in srgb, var(--color-accent) 10%, transparent);
  --color-info-border: color-mix(in srgb, var(--color-accent) 26%, transparent);
  --color-purple-bg: color-mix(in srgb, var(--color-domain-ui) 10%, transparent);
  --color-purple-border: color-mix(in srgb, var(--color-domain-ui) 28%, transparent);
  --color-pink-bg: color-mix(in srgb, var(--color-domain-ui) 10%, transparent);
  --color-pink-border: color-mix(in srgb, var(--color-domain-ui) 28%, transparent);
  --focus-ring: color-mix(in srgb, var(--color-accent) 20%, transparent);
  --banner-bg: linear-gradient(135deg, color-mix(in srgb, var(--color-accent) 8%, transparent) 0%, color-mix(in srgb, var(--color-accent) 6%, transparent) 100%);
  --glow-primary: 0 4px 14px color-mix(in srgb, var(--color-accent) 28%, transparent);
}

:global(.dark) .shadcn-admin-root {
  --color-background-mute: rgba(255, 255, 255, 0.06);
  --color-info-bg: color-mix(in srgb, var(--color-accent) 15%, transparent);
  --color-info-border: color-mix(in srgb, var(--color-accent) 30%, transparent);
  --color-purple-bg: color-mix(in srgb, var(--color-domain-ui) 15%, transparent);
  --color-purple-border: color-mix(in srgb, var(--color-domain-ui) 30%, transparent);
  --color-pink-bg: color-mix(in srgb, var(--color-domain-ui) 15%, transparent);
  --color-pink-border: color-mix(in srgb, var(--color-domain-ui) 30%, transparent);
  --color-neutral-btn: rgba(255, 255, 255, 0.1);
  --color-neutral-btn-hover: rgba(255, 255, 255, 0.16);
  --color-disabled-bg: rgba(255, 255, 255, 0.12);
  --focus-ring: color-mix(in srgb, var(--color-domain-search) 20%, transparent);
  --banner-bg: linear-gradient(135deg, color-mix(in srgb, var(--color-accent) 14%, transparent) 0%, color-mix(in srgb, var(--color-accent) 10%, transparent) 100%);
  --glow-primary: 0 4px 14px color-mix(in srgb, var(--color-accent) 35%, transparent);
}

.conflict-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  margin-bottom: 16px;
  border-radius: 10px;
  background: var(--color-danger-bg);
  border: 1px solid var(--color-danger-border);
  color: var(--color-danger);
}

.conflict-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
}

.conflict-refresh-btn {
  flex-shrink: 0;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid var(--color-danger-border);
  background: var(--surface);
  color: var(--color-danger);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.conflict-refresh-btn:hover {
  background: var(--surface-hover);
}

.loading-box {
  box-shadow: var(--shadow-elevated);
}

:deep(.save-btn:hover), :deep(.save-title-btn:hover) {
  background: var(--color-success-hover) !important;
}
</style>
