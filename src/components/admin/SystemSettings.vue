<template>
  <div class="system-settings">
    <div class="settings-header">
      <h2>⚙️ 系统设置</h2>
      <p>管理导航站的系统配置和GitHub集成</p>
    </div>

    <!-- GitHub连接状态 -->
    <div class="settings-section">
      <h3>🔗 GitHub 集成状态</h3>
      <div class="github-status" :class="{ connected: connectionStatus?.connected }">
        <div class="status-info">
          <div class="status-indicator">
            <span class="status-dot" :class="{ active: connectionStatus?.connected }"></span>
            <span class="status-text">
              {{ connectionStatus?.connected ? 'GitHub 连接正常' : 'GitHub 连接失败' }}
            </span>
          </div>
          <div v-if="connectionStatus?.connected" class="repo-info">
            <p><strong>仓库:</strong> {{ connectionStatus.repo }}</p>
            <p><strong>权限:</strong>
              <span v-if="connectionStatus.permissions?.push" class="permission-badge success">写入权限</span>
              <span v-else class="permission-badge warning">只读权限</span>
            </p>
          </div>
          <div v-else-if="connectionStatus?.error" class="error-info">
            <p>错误信息: {{ connectionStatus.error }}</p>
          </div>
        </div>
        <div class="status-actions">
          <button type="button" @click="testConnection" :disabled="testing" class="test-btn">
            {{ testing ? '测试中...' : '🔄 重新测试' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 网站设置 -->
    <div class="settings-section">
      <h3>🌐 网站设置</h3>
      <div class="website-settings">
        <!-- 网站标题设置 -->
        <div class="setting-group">
          <label for="settings-title-input">网站标题:</label>
          <div class="title-input-group">
            <input
              id="settings-title-input"
              v-model="websiteTitle"
              type="text"
              placeholder="请输入网站标题"
              class="title-input"
              maxlength="50"
            >
            <button
              type="button"
              @click="saveTitleToGitHub"
              :disabled="titleSaving || !websiteTitle.trim()"
              class="save-title-btn"
            >
              {{ titleSaving ? '保存中...' : '💾 保存标题' }}
            </button>
          </div>
          <p class="setting-description">当前标题: {{ currentTitle || '未设置' }}</p>
        </div>

        <!-- 默认搜索引擎设置 -->
        <div class="setting-group">
          <label for="settings-search-select">默认搜索引擎:</label>
          <div class="search-engine-input-group">
            <select id="settings-search-select" v-model="searchEngine" class="search-engine-select">
              <option
                v-for="option in searchEngineOptions"
                :key="option.value"
                :value="option.value"
              >
                {{ option.label }}
              </option>
            </select>
            <button
              type="button"
              @click="saveSearchEngineToGitHub"
              :disabled="searchEngineSaving || searchEngine === currentSearchEngine"
              class="save-search-engine-btn"
            >
              {{ searchEngineSaving ? '保存中...' : '💾 保存设置' }}
            </button>
          </div>
          <p class="setting-description">当前搜索引擎: {{ searchEngineOptions.find(opt => opt.value === currentSearchEngine)?.label || '未设置' }}</p>
        </div>

        <!-- 网站备案号设置 -->
        <div class="setting-group">
          <label for="settings-icp-input">网站备案号:</label>
          <div class="title-input-group">
            <input
              id="settings-icp-input"
              v-model="icpNumber"
              type="text"
              placeholder="例如：京ICP备12345678号-1"
              class="title-input"
              maxlength="50"
            >
            <button
              type="button"
              @click="saveIcpNumberToGitHub"
              :disabled="icpSaving || icpNumber.trim() === currentIcpNumber"
              class="save-title-btn"
            >
              {{ icpSaving ? '保存中...' : '💾 保存备案号' }}
            </button>
          </div>
          <p class="setting-description">
            保存后默认显示在网站底部；清空并保存即可隐藏。当前备案号: {{ currentIcpNumber || '未设置' }}
          </p>
        </div>

        <!-- Logo设置 -->
        <div class="setting-group">
          <label>网站Logo:</label>
          <div class="logo-upload-area">
            <div class="logo-preview">
              <img
                v-if="logoPreview"
                :src="logoPreview"
                alt="Logo预览"
                class="logo-preview-img"
              >
              <img
                v-else-if="currentLogo"
                :src="currentLogo"
                alt="当前Logo"
                class="logo-preview-img"
              >
              <div v-else class="logo-placeholder">
                <span>🖼️</span>
                <p>暂无Logo</p>
              </div>
            </div>
            <div class="logo-upload-controls">
              <input
                ref="logoFileInput"
                type="file"
                accept="image/png"
                @change="handleLogoSelect"
                class="sr-hidden-input"
              >
              <button type="button" @click="selectLogo" class="select-logo-btn">
                📁 选择PNG文件
              </button>
              <button
                type="button"
                @click="saveLogoToGitHub"
                :disabled="logoSaving || !selectedLogoFile"
                class="save-logo-btn"
                v-if="selectedLogoFile"
              >
                {{ logoSaving ? '上传中...' : '🚀 上传Logo' }}
              </button>
            </div>
          </div>
          <p class="setting-description">仅支持PNG格式，建议尺寸: 128x128px</p>
        </div>
      </div>
    </div>

    <!-- 环境变量配置 -->
    <div class="settings-section">
      <h3>🌍 环境变量配置</h3>
      <div class="env-config">
        <div class="config-item">
          <label>管理员密钥 (ADMIN_PASSWORD):</label>
          <div class="config-value">
            <span class="value-set">🔒 服务端配置（前端不可见）</span>
          </div>
        </div>
        <div class="config-item">
          <label>GitHub Token (GITHUB_TOKEN):</label>
          <div class="config-value">
            <span class="value-set">🔒 服务端配置（前端不可见）</span>
          </div>
        </div>
        <div class="config-item">
          <label>GitHub 仓库所有者 (VITE_GITHUB_OWNER):</label>
          <div class="config-value">
            <span class="value-display">{{ envConfig.githubOwner || '未配置' }}</span>
          </div>
        </div>
        <div class="config-item">
          <label>GitHub 仓库名称 (VITE_GITHUB_REPO):</label>
          <div class="config-value">
            <span class="value-display">{{ envConfig.githubRepo || '未配置' }}</span>
          </div>
        </div>
        <div class="config-item">
          <label>GitHub 分支 (VITE_GITHUB_BRANCH):</label>
          <div class="config-value">
            <span class="value-display">{{ envConfig.githubBranch || 'master' }}</span>
          </div>
        </div>
      </div>
      <p class="env-hint">密钥与写入目标仓库配置（ADMIN_PASSWORD、GITHUB_TOKEN、GITHUB_OWNER、GITHUB_REPO、GITHUB_BRANCH）由服务端环境变量严格控制，前端无法覆盖。</p>
    </div>

    <!-- 配置说明 -->
    <div class="settings-section">
      <h3>📖 配置说明</h3>
      <div class="config-guide">
        <div class="guide-step">
          <h4>1. 获取 GitHub Personal Access Token</h4>
          <ol>
            <li>访问 <a href="https://github.com/settings/tokens" target="_blank" rel="noopener noreferrer">GitHub Settings → Developer settings → Personal access tokens</a></li>
            <li>点击 "Generate new token" → "Generate new token (fine-grained token)"</li>
            <li>设置 Token 名称，选择过期时间，仓库只选择 Agent-Nav 防止 Token 泄露影响其他工程</li>
            <li>
              <strong>在 <span class="guide-highlight-info">Repository permissions (仓库权限)</span> 部分，勾选以下权限：</strong>
              <ul>
                <li>
                  <code>Contents</code> - <strong>Read and write</strong> ✅<br>
                  <span class="guide-note">用于读取和修改按 GitHub 账号与仓库名隔离的个人导航文件，这是管理系统的核心功能</span>
                </li>
                <li>
                  <code>Metadata</code> - <strong>Read</strong> ✅<br>
                  <span class="guide-note">用于访问仓库基本信息，GitHub API 的基础权限</span>
                </li>
              </ul>
              <div class="guide-sub-block">
                <strong>在 <span class="guide-highlight-warn">Account permissions (账户权限)</span> 部分：</strong><br>
                <span class="guide-note">不需要勾选任何账户权限 ❌，我们只操作特定仓库，不需要账户级别的权限</span>
              </div>
            </li>
            <li>点击 "Generate token" 并复制 Token</li>
          </ol>
        </div>

        <div class="guide-step">
          <h4>2. 配置环境变量</h4>
          <p>
            在部署平台（Cloudflare Pages / Vercel / EdgeOne Pages）的「环境变量」设置中添加：
          </p>
          <div class="code-block">
            <pre><code># === 服务端密钥与强制目标仓库（不加 VITE_ 前缀，前端不可见且不可覆盖）===
ADMIN_PASSWORD=your_admin_password_here
GITHUB_TOKEN=your_github_token_here
GITHUB_OWNER=your_github_owner_here
GITHUB_REPO=your_github_repo_here
GITHUB_BRANCH=master
# LOCK_PASSWORD=optional_lock_password_here
# ADMIN_TOKEN_VERSION=1

# === 前端公开展示配置（VITE_ 前缀，构建时注入）===
VITE_GITHUB_OWNER=your_github_owner_here
VITE_GITHUB_REPO=your_github_repo_here
VITE_GITHUB_BRANCH=master</code></pre>
          </div>
          <p class="guide-highlight-success">
            认证会话采用服务端签名的 HttpOnly Cookie；仓库目标与白名单路径由服务端环境变量严格锁定，同时支持 Cloudflare Pages、Vercel 和 EdgeOne Pages 部署。
          </p>
        </div>

        <div class="guide-step">
          <h4>3. 安全说明</h4>
          <ul>
            <li>🔒 所有密钥仅通过部署平台的 Serverless Functions 在服务端使用，前端代码不包含任何敏感信息</li>
            <li>🔑 管理员登录通过服务端 HttpOnly HMAC Cookie 验证，密码不会暴露在源码或 localStorage 中</li>
            <li>🚫 定期更新和轮换 GitHub Token，或通过 ADMIN_TOKEN_VERSION 强制全量注销旧会话</li>
            <li>📝 GitHub Token 权限建议仅勾选 Contents (Read and write) 和 Metadata (Read)</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- 数据备份与本地导入导出 -->
    <div class="settings-section">
      <h3>📦 数据备份与导入导出</h3>
      <div class="backup-actions-grid">
        <div class="backup-card">
          <h4>📥 导出备份数据</h4>
          <p>将当前导航站所有的分类和站点数据导出为 JSON 文件，用于本地存档或快速迁移。</p>
          <button type="button" @click="exportDataAsJson" class="backup-btn export-btn">
            💾 导出 JSON 备份文件
          </button>
        </div>

        <div class="backup-card">
          <h4>📤 导入备份数据</h4>
          <p>上传先前导出的 JSON 备份文件，通过严格 Schema 校验后一键恢复分类和站点配置。</p>
          <input
            ref="importFileInput"
            type="file"
            accept=".json"
            @change="handleJsonImport"
            class="sr-hidden-input"
          />
          <button type="button" @click="$refs.importFileInput.click()" class="backup-btn import-btn">
            📂 上传并导入 JSON
          </button>
        </div>
      </div>
    </div>

    <!-- 系统信息 -->
    <div class="settings-section">
      <h3>ℹ️ 系统信息</h3>
      <div class="system-info">
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">Vue 版本:</span>
            <span class="info-value">{{ systemInfo.vueVersion }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">构建工具:</span>
            <span class="info-value">Vite</span>
          </div>
          <div class="info-item">
            <span class="info-label">部署时间:</span>
            <span class="info-value">{{ systemInfo.buildTime }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">浏览器:</span>
            <span class="info-value">{{ systemInfo.userAgent }}</span>
          </div>
        </div>
      </div>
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
import { useGitHubAPI, validateNavigationImportPayload } from '../../apis/useGitHubAPI.js'
import CustomDialog from './CustomDialog.vue'

const props = defineProps({
  categories: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['import-categories'])

const { verifyGitHubConnection, loadCategoriesFromGitHub, saveCategoriesToGitHub, uploadBinaryFile } = useGitHubAPI()

const importFileInput = ref(null)
const MAX_IMPORT_FILE_BYTES = 5 * 1024 * 1024

// 导出 JSON 备份
const exportDataAsJson = () => {
  try {
    const backupData = {
      title: currentTitle.value || 'AI Agent 导航',
      search: currentSearchEngine.value || 'bing',
      icp: currentIcpNumber.value || '',
      exportedAt: new Date().toISOString(),
      categories: props.categories || [],
    }
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `agent_nav_backup_${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    showDialog('success', '导出成功', '已成功导出导航站 JSON 配置文件！')
  } catch (err) {
    showDialog('error', '导出失败', err.message)
  }
}

// 导入 JSON 备份（严格 Schema 校验）
const handleJsonImport = (e) => {
  const file = e.target.files?.[0]
  if (!file) return

  if (file.size > MAX_IMPORT_FILE_BYTES) {
    showDialog('error', '导入拒绝', '备份文件大小不能超过 5MB')
    if (importFileInput.value) importFileInput.value.value = ''
    return
  }

  const reader = new FileReader()
  reader.onload = (event) => {
    try {
      const parsed = JSON.parse(event.target.result)
      const validated = validateNavigationImportPayload(parsed)

      emit('import-categories', validated.categories)
      if (validated.title) {
        websiteTitle.value = validated.title
      }
      if (validated.search) {
        searchEngine.value = validated.search
      }
      if (validated.icp !== undefined) {
        icpNumber.value = validated.icp
      }

      showDialog('success', '导入成功', `已通过 Schema 安全校验并导入 ${validated.categories.length} 个分类，可在分类/站点管理中查看并保存！`)
    } catch (err) {
      showDialog('error', '导入校验失败', err.message)
    } finally {
      if (importFileInput.value) importFileInput.value.value = ''
    }
  }
  reader.readAsText(file)
}

const connectionStatus = ref(null)
const testing = ref(false)
const envConfig = ref({})
const systemInfo = ref({
  vueVersion: '',
  buildTime: '',
  userAgent: ''
})

const websiteTitle = ref('')
const currentTitle = ref('')
const titleSaving = ref(false)

const searchEngine = ref('bing')
const currentSearchEngine = ref('bing')
const searchEngineSaving = ref(false)

const icpNumber = ref('')
const currentIcpNumber = ref('')
const icpSaving = ref(false)

const searchEngineOptions = [
  { value: 'google', label: 'Google' },
  { value: 'baidu', label: '百度' },
  { value: 'bing', label: 'Bing' },
  { value: 'duckduckgo', label: 'DuckDuckGo' }
]

const logoFileInput = ref(null)
const selectedLogoFile = ref(null)
const logoPreview = ref('')
const currentLogo = ref('/logo.png')
const logoSaving = ref(false)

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

const testConnection = async () => {
  testing.value = true
  try {
    connectionStatus.value = await verifyGitHubConnection()
  } catch (error) {
    connectionStatus.value = {
      connected: false,
      error: error.message
    }
  } finally {
    testing.value = false
  }
}

const checkEnvConfig = () => {
  envConfig.value = {
    githubOwner: import.meta.env.VITE_GITHUB_OWNER || '',
    githubRepo: import.meta.env.VITE_GITHUB_REPO || '',
    githubBranch: import.meta.env.VITE_GITHUB_BRANCH || '',
  }
}

const getSystemInfo = () => {
  systemInfo.value = {
    vueVersion: '3.x',
    buildTime: new Date().toLocaleString('zh-CN'),
    userAgent: navigator.userAgent
  }
}

const loadWebsiteSettings = async () => {
  try {
    const data = await loadCategoriesFromGitHub()
    currentTitle.value = data.title || 'AI Agent 导航'
    websiteTitle.value = currentTitle.value
    currentSearchEngine.value = data.search || 'bing'
    searchEngine.value = currentSearchEngine.value
    currentIcpNumber.value = typeof data.icp === 'string' ? data.icp.trim() : ''
    icpNumber.value = currentIcpNumber.value
  } catch (error) {
    console.error('加载网站设置失败:', error)
    currentTitle.value = 'AI Agent 导航'
    websiteTitle.value = 'AI Agent 导航'
    currentSearchEngine.value = 'bing'
    searchEngine.value = 'bing'
    currentIcpNumber.value = ''
    icpNumber.value = ''
  }
}

const saveTitleToGitHub = async () => {
  if (!websiteTitle.value.trim()) {
    showDialog('error', '❌ 输入错误', '请输入网站标题', [])
    return
  }

  titleSaving.value = true
  try {
    const data = await loadCategoriesFromGitHub()
    data.title = websiteTitle.value.trim()
    await saveCategoriesToGitHub(data)

    currentTitle.value = websiteTitle.value.trim()
    showDialog(
      'success',
      '🎉 网站标题保存成功',
      '您的网站标题已成功保存到GitHub仓库！',
      [
        '• 更改将在 2-3 分钟内自动部署到线上',
        '• 部署完成后，您可以在前台页面看到最新标题',
        '• 如有问题，请检查部署平台是否触发自动部署'
      ]
    )
  } catch (error) {
    console.error('保存标题失败:', error)
    showDialog(
      'error',
      error?.status === 409 ? '保存冲突 (409)' : '❌ 保存失败',
      '网站标题保存过程中发生错误，请重试',
      [`• 错误详情: ${error.message}`]
    )
  } finally {
    titleSaving.value = false
  }
}

const saveSearchEngineToGitHub = async () => {
  searchEngineSaving.value = true
  try {
    const data = await loadCategoriesFromGitHub()
    data.search = searchEngine.value
    await saveCategoriesToGitHub(data)

    currentSearchEngine.value = searchEngine.value
    showDialog(
      'success',
      '🎉 默认搜索引擎保存成功',
      '您的默认搜索引擎设置已成功保存到GitHub仓库！',
      [
        '• 更改将在 2-3 分钟内自动部署到线上',
        '• 部署完成后，用户访问网站时将默认使用新的搜索引擎',
        '• 如有问题，请检查部署平台是否触发自动部署'
      ]
    )
  } catch (error) {
    console.error('保存搜索引擎设置失败:', error)
    showDialog(
      'error',
      error?.status === 409 ? '保存冲突 (409)' : '❌ 保存失败',
      '默认搜索引擎设置保存过程中发生错误，请重试',
      [`• 错误详情: ${error.message}`]
    )
  } finally {
    searchEngineSaving.value = false
  }
}

const saveIcpNumberToGitHub = async () => {
  icpSaving.value = true
  try {
    const data = await loadCategoriesFromGitHub()
    data.icp = icpNumber.value.trim()
    await saveCategoriesToGitHub(data)

    currentIcpNumber.value = data.icp
    icpNumber.value = data.icp
    showDialog(
      'success',
      '🎉 备案号保存成功',
      data.icp ? '备案号已保存，将显示在网站底部。' : '备案号已清空，网站底部将不再显示备案信息。',
      [
        '• 更改将在 2-3 分钟内自动部署到线上',
        '• 备案号会自动链接至工信部备案管理系统'
      ]
    )
  } catch (error) {
    console.error('保存备案号失败:', error)
    showDialog(
      'error',
      error?.status === 409 ? '保存冲突 (409)' : '❌ 保存失败',
      '备案号保存过程中发生错误，请重试',
      [`• 错误详情: ${error.message}`]
    )
  } finally {
    icpSaving.value = false
  }
}

const selectLogo = () => {
  logoFileInput.value?.click()
}

const handleLogoSelect = (event) => {
  const file = event.target.files[0]
  if (!file) return

  if (file.type !== 'image/png') {
    showDialog('error', '❌ 文件格式错误', '请选择PNG格式的图片文件', [])
    return
  }

  if (file.size > 2 * 1024 * 1024) {
    showDialog('error', '❌ 文件过大', '图片文件大小不能超过2MB', [
      `• 当前文件大小: ${(file.size / 1024 / 1024).toFixed(2)}MB`
    ])
    return
  }

  selectedLogoFile.value = file
  const reader = new FileReader()
  reader.onload = (e) => {
    logoPreview.value = e.target.result
  }
  reader.readAsDataURL(file)
}

const saveLogoToGitHub = async () => {
  if (!selectedLogoFile.value) {
    showDialog('error', '❌ 未选择文件', '请先选择Logo文件', [])
    return
  }

  logoSaving.value = true
  try {
    const arrayBuffer = await selectedLogoFile.value.arrayBuffer()
    const githubPath = 'public/logo.png'
    const message = `chore: 更新网站Logo - ${new Date().toLocaleString('zh-CN')}`
    await uploadBinaryFile(githubPath, arrayBuffer, message)

    currentLogo.value = logoPreview.value
    selectedLogoFile.value = null
    logoPreview.value = ''
    logoFileInput.value.value = ''

    showDialog(
      'success',
      '🎉 Logo上传成功',
      '您的网站Logo已成功保存到GitHub仓库！',
      [
        '• 更改将在 2-3 分钟内自动部署到线上',
        '• 部署完成后，刷新页面即可看到新Logo',
        '• 如有问题，请检查部署平台是否触发自动部署'
      ]
    )
  } catch (error) {
    console.error('上传Logo失败:', error)
    showDialog('error', '❌ 上传失败', 'Logo上传过程中发生错误，请重试', [
      `• 错误详情: ${error.message}`
    ])
  } finally {
    logoSaving.value = false
  }
}

onMounted(() => {
  checkEnvConfig()
  getSystemInfo()
  testConnection()
  loadWebsiteSettings()
})
</script>

<style scoped>
.system-settings {
  padding: 20px 0;
}

.settings-header {
  margin-bottom: 40px;
}

.settings-header h2 {
  color: var(--color-heading);
  margin: 0 0 10px 0;
  font-size: 24px;
}

.settings-header p {
  color: var(--color-text-subtle);
  margin: 0;
  font-size: 16px;
}

.settings-section {
  margin-bottom: 40px;
  padding: 25px;
  background: var(--bg);
  border-radius: 8px;
  border: 1px solid var(--surface-subtle);
}

.settings-section h3 {
  color: var(--color-heading);
  margin: 0 0 20px 0;
  font-size: 18px;
  font-weight: 600;
}

.sr-hidden-input {
  display: none;
}

.guide-highlight-info {
  color: var(--primary);
}

.guide-highlight-warn {
  color: var(--color-warning);
}

.guide-highlight-success {
  color: var(--color-success);
  font-weight: 500;
}

.guide-note {
  color: var(--text-muted);
  font-size: 13px;
}

.guide-sub-block {
  margin-top: 8px;
}

/* GitHub状态样式 */
.github-status {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px;
  background: var(--surface-subtle);
  border-radius: 6px;
  border: 1px solid var(--surface-subtle);
}

.github-status.connected {
  border-color: var(--color-success);
  background: var(--color-success-bg);
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.status-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-danger);
  display: inline-block;
}

.status-dot.active {
  background: var(--color-success);
}

.status-text {
  font-weight: 500;
  color: var(--color-heading);
}

.repo-info p {
  margin: 5px 0;
  color: var(--color-text-subtle);
  font-size: 14px;
}

.permission-badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.permission-badge.success {
  background: var(--color-success-bg);
  color: var(--color-success);
}

.permission-badge.warning {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}

.error-info p {
  color: var(--color-danger);
  font-size: 14px;
  margin: 5px 0;
}

.test-btn {
  padding: 8px 16px;
  background: var(--color-domain-search);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.test-btn:hover:not(:disabled) {
  background: var(--color-domain-search);
}

.test-btn:disabled {
  background: var(--text-muted);
  cursor: not-allowed;
}

/* 环境变量配置样式 */
.env-config {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.config-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: var(--surface-subtle);
  border-radius: 6px;
  border: 1px solid var(--surface-subtle);
}

.config-item label {
  font-weight: 500;
  color: var(--color-heading);
  flex: 1;
}

.config-value {
  display: flex;
  align-items: center;
  gap: 10px;
}

.value-set {
  color: var(--color-success);
  font-weight: 500;
}

.value-missing {
  color: var(--color-danger);
  font-weight: 500;
}

.value-display {
  color: var(--color-text-subtle);
  font-family: monospace;
  background: var(--bg);
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 13px;
}

.env-hint {
  margin-top: 15px;
  padding: 10px 15px;
  background: var(--color-success-bg);
  border-radius: 6px;
  color: var(--color-success);
  font-size: 13px;
  line-height: 1.5;
}

/* 配置说明样式 */
.config-guide {
  background: var(--surface-subtle);
  border-radius: 6px;
  border: 1px solid var(--surface-subtle);
  overflow: hidden;
}

.guide-step {
  padding: 20px;
  border-bottom: 1px solid var(--surface-subtle);
}

.guide-step:last-child {
  border-bottom: none;
}

.guide-step h4 {
  color: var(--color-heading);
  margin: 0 0 15px 0;
  font-size: 16px;
}

.guide-step ol, .guide-step ul {
  margin: 10px 0 0 20px;
  color: var(--color-text-meta);
}

.guide-step ol li, .guide-step ul li {
  margin-bottom: 8px;
  line-height: 1.5;
}

.guide-step p {
  color: var(--color-text-meta);
  line-height: 1.6;
  margin: 10px 0;
}

.guide-step a {
  color: var(--color-domain-search);
  text-decoration: none;
}

.guide-step a:hover {
  text-decoration: underline;
}

.guide-step code {
  background: var(--bg);
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Consolas', 'Monaco', monospace;
  color: var(--color-danger);
  font-size: 13px;
}

.code-block {
  background: var(--bg);
  border: 1px solid var(--surface-subtle);
  border-radius: 6px;
  padding: 15px;
  margin: 15px 0;
  overflow-x: auto;
}

.code-block pre {
  margin: 0;
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 13px;
  line-height: 1.4;
  color: var(--color-heading);
}

/* 系统信息样式 */
.system-info {
  background: var(--surface-subtle);
  border-radius: 6px;
  border: 1px solid var(--surface-subtle);
  padding: 20px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 15px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  background: var(--bg);
  border-radius: 4px;
}

.info-label {
  font-weight: 500;
  color: var(--color-heading);
}

.info-value {
  color: var(--color-text-subtle);
  font-family: monospace;
  font-size: 13px;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 网站设置样式 */
.website-settings {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.setting-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.setting-group label {
  font-weight: 600;
  color: var(--color-heading);
  font-size: 16px;
}

.setting-description {
  color: var(--color-text-subtle);
  font-size: 13px;
  margin: 5px 0 0 0;
}

/* 标题设置样式 */
.title-input-group {
  display: flex;
  gap: 10px;
  align-items: center;
}

.title-input {
  flex: 1;
  padding: 10px 15px;
  border: 2px solid var(--surface-subtle);
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.3s ease;
}

.title-input:focus {
  outline: none;
  border-color: var(--color-domain-search);
}

.save-title-btn {
  padding: 10px 20px;
  background: var(--color-domain-search);
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 200ms ease;
  white-space: nowrap;
}

.save-title-btn:hover:not(:disabled) {
  background: var(--color-domain-search);
}

.save-title-btn:disabled {
  background: var(--text-muted);
  cursor: not-allowed;
}

/* 搜索引擎设置样式 */
.search-engine-input-group {
  display: flex;
  gap: 10px;
  align-items: center;
}

.title-input,
.search-engine-select {
  flex: 1;
  padding: 10px 15px;
  border: 2px solid var(--surface-subtle);
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.3s ease;
}

.search-engine-select {
  cursor: pointer;
}

.title-input:focus,
.search-engine-select:focus {
  outline: none;
  border-color: var(--color-domain-search);
}

.save-title-btn,
.save-search-engine-btn {
  padding: 10px 20px;
  background: var(--color-domain-search);
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 200ms ease;
  white-space: nowrap;
}

.save-title-btn:hover:not(:disabled),
.save-search-engine-btn:hover:not(:disabled) {
  background: var(--color-domain-search);
}

.save-title-btn:disabled,
.save-search-engine-btn:disabled {
  background: var(--text-muted);
  cursor: not-allowed;
}

/* Logo设置样式 */
.logo-upload-area {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.logo-preview {
  width: 128px;
  height: 128px;
  border: 2px dashed var(--surface-subtle);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg);
  overflow: hidden;
}

.logo-preview-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.logo-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--color-text-subtle);
  text-align: center;
}

.logo-placeholder span {
  font-size: 32px;
  margin-bottom: 8px;
}

.logo-placeholder p {
  margin: 0;
  font-size: 13px;
}

.logo-upload-controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.select-logo-btn, .save-logo-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 200ms ease;
  white-space: nowrap;
}

.select-logo-btn {
  background: var(--color-text-subtle);
  color: white;
}

.select-logo-btn:hover {
  background: var(--color-text-subtle);
}

.save-logo-btn {
  background: var(--color-success);
  color: white;
}

.save-logo-btn:hover:not(:disabled) {
  background: var(--color-success);
}

.save-logo-btn:disabled {
  background: var(--text-muted);
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .github-status {
    flex-direction: column;
    gap: 15px;
  }

  .config-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .info-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
  }

  .info-value {
    max-width: none;
    word-break: break-all;
  }

  .title-input-group,
  .search-engine-input-group {
    flex-direction: column;
    align-items: stretch;
  }

  .logo-upload-area {
    flex-direction: column;
    align-items: center;
  }

  .logo-upload-controls {
    align-items: center;
  }
}

/* 备份与导入卡片 */
.backup-actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-top: 10px;
}

.backup-card {
  background: var(--surface-subtle);
  border: 1px solid var(--surface-border);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.backup-card h4 {
  margin: 0;
  font-size: 15px;
  color: var(--text-main);
}

.backup-card p {
  margin: 0;
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.5;
  flex: 1;
}

.backup-btn {
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: opacity 0.2s ease;
}

.export-btn {
  background: var(--primary-fill);
  color: var(--color-on-primary);
}

.import-btn {
  background: var(--color-success);
  color: white;
}

.backup-btn:hover {
  opacity: 0.9;
}

.permission-badge.success {
  border: 1px solid var(--color-success-border);
}

.permission-badge.warning {
  border: 1px solid var(--color-warning-border);
}

.value-display {
  border: 1px solid var(--surface-border);
}

.env-hint {
  border: 1px solid var(--color-success-border);
}

.guide-step {
  color: var(--text-main);
}

.info-item {
  border: 1px solid var(--surface-border);
}

.search-engine-select {
  color: var(--text-main);
}
</style>
