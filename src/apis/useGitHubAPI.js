// Auth token management
function getAuthToken() {
  return localStorage.getItem('admin_token') || ''
}

export function setAuthToken(token) {
  localStorage.setItem('admin_token', token)
}

export function clearAuthToken() {
  localStorage.removeItem('admin_token')
}

// Repo config from frontend env vars (not sensitive)
const CANONICAL_USER_DATA_PATH = 'src/mock/user_data/pyiy_agent_nav.js'

function getRepoConfig() {
  return {
    owner: import.meta.env.VITE_GITHUB_OWNER || 'pyiy',
    repo: import.meta.env.VITE_GITHUB_REPO || 'Agent-Nav',
    branch: import.meta.env.VITE_GITHUB_BRANCH || 'master',
  }
}

function getUserDataPath() {
  return CANONICAL_USER_DATA_PATH
}

// Call the server-side proxy (works on both CF Pages, Vercel, and local dev)
async function callProxy(action, params = {}) {
  const token = getAuthToken()
  const repoConfig = getRepoConfig()

  const response = await fetch('/api/github', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ action, ...repoConfig, ...params }),
  })

  let result
  try {
    result = await response.json()
  } catch (err) {
    if (response.status === 401) {
      clearAuthToken()
      throw new Error('认证失败，请重新登录')
    }
    throw new Error(`服务响应异常 (${response.status}): ${err.message || '无法解析响应数据'}`)
  }

  if (response.status === 401 || (result && !result.success && result.error && result.error.includes('认证失败'))) {
    clearAuthToken()
    throw new Error('认证失败，请重新登录')
  }

  if (!result.success) {
    throw new Error(result.error || '请求失败')
  }

  return result.data
}

export function useGitHubAPI() {
  // Get file content
  const getFileContent = async (path, isBinaryFile = false, allowMissing = false) => {
    return await callProxy('getFile', { path, isBinary: isBinaryFile, allowMissing })
  }

  // Update file content
  const updateFileContent = async (path, content, message, sha) => {
    return await callProxy('updateFile', { path, content, message, sha })
  }

  // Upload binary file
  const uploadBinaryFile = async (path, binaryData, message) => {
    const bytes = new Uint8Array(binaryData)
    let binary = ''
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i])
    }
    const base64Content = btoa(binary)

    return await callProxy('uploadBinary', { path, content: base64Content, message })
  }

  // Verify GitHub connection
  const verifyGitHubConnection = async () => {
    try {
      return await callProxy('verifyConnection')
    } catch (error) {
      return { connected: false, error: error.message }
    }
  }

  const parseDataFile = (file) => {
    const exportMatch = file.content.match(/export const mockData = ({[\s\S]*})/)

    if (!exportMatch) {
      throw new Error(`无法解析 ${file.path || '导航数据文件'} 的格式`)
    }

    return JSON.parse(exportMatch[1])
  }

  // 只读取当前站点的唯一数据文件，不再回退到默认数据。
  const loadCategoriesFromGitHub = async () => {
    const userDataPath = getUserDataPath()
    const file = await getFileContent(userDataPath, false, true)
    if (file.exists === false) {
      throw new Error(`GitHub 中不存在唯一导航数据文件: ${userDataPath}`)
    }
    const data = parseDataFile(file)

    return {
      ...data,
      _fileSha: file.sha,
      _dataSource: 'pyiy_agent_nav',
    }
  }

  // 始终保存到 Fork 专属文件。文件不存在时 GitHub Contents API 会创建它。
  const saveCategoriesToGitHub = async (data) => {
    const userDataPath = getUserDataPath()
    const currentFile = await getFileContent(userDataPath, false, true)
    const dataToSave = { ...data }
    delete dataToSave._fileSha
    delete dataToSave._dataSource
    const formattedData = JSON.stringify(dataToSave, null, 2)
    const newContent = `export const mockData = ${formattedData}\n`
    const message = `chore: 更新导航数据 - ${new Date().toLocaleString('zh-CN')}`

    return await updateFileContent(
      userDataPath,
      newContent,
      message,
      currentFile.exists === false ? undefined : currentFile.sha,
    )
  }

  // Trigger GitHub Actions workflow
  const triggerWorkflowDispatch = async (workflowId = 'sync-repository-catalog.yml', ref = 'master') => {
    return await callProxy('dispatchWorkflow', { workflow_id: workflowId, ref })
  }

  return {
    loadCategoriesFromGitHub,
    saveCategoriesToGitHub,
    verifyGitHubConnection,
    triggerWorkflowDispatch,
    getFileContent,
    updateFileContent,
    uploadBinaryFile,
  }
}
