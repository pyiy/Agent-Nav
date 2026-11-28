// Client session state cleanup (auth session is stored in an HttpOnly cookie)
export function clearAuthToken() {
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem('admin_token')
  }
}

export function clearAuthState() {
  clearAuthToken()
}

const CANONICAL_USER_DATA_PATH = 'src/mock/user_data/pyiy_agent_nav.js'
const SAFE_ID_PATTERN = /^[a-z0-9-]+$/
const GITHUB_REPO_PATTERN = /^[A-Za-z0-9][A-Za-z0-9-]{0,38}\/[A-Za-z0-9_.-]+$/
const ALLOWED_SEARCH_ENGINES = new Set(['google', 'baidu', 'bing', 'duckduckgo'])
const ALLOWED_SECTIONS = new Set(['agent', 'skill', 'mcp'])
const FORBIDDEN_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

function assertPlainObject(value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${label} 必须是 JSON 对象`)
  }
  for (const key of Object.keys(value)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key)) {
      throw new Error(`${label} 包含非法字段: ${key}`)
    }
  }
}

function validateSafeHttpUrl(rawUrl, label) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    throw new Error(`${label} 不能为空`)
  }
  const trimmed = rawUrl.trim()
  if (trimmed.length > 2048) {
    throw new Error(`${label} 长度超过 2048 字符限制`)
  }
  let parsed
  try {
    parsed = new URL(trimmed)
  } catch {
    throw new Error(`${label} 不是有效的 URL: ${trimmed}`)
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error(`${label} 仅允许 http:// 或 https:// 协议`)
  }
  return trimmed
}

function validateSafeIconUrl(rawIcon, label) {
  if (rawIcon === undefined || rawIcon === null || rawIcon === '') return ''
  if (typeof rawIcon !== 'string') {
    throw new Error(`${label} 必须是字符串`)
  }
  const trimmed = rawIcon.trim()
  if (!trimmed) return ''
  if (trimmed.length > 2048) {
    throw new Error(`${label} 长度超过 2048 字符限制`)
  }
  if (trimmed === '/logo.png' || (/^\/sitelogo\/[A-Za-z0-9][A-Za-z0-9._-]{0,127}\.ico$/.test(trimmed) && !trimmed.includes('..'))) {
    return trimmed
  }
  return validateSafeHttpUrl(trimmed, label)
}

export function validateNavigationImportPayload(parsed) {
  assertPlainObject(parsed, '备份文件根节点')

  if (parsed.title !== undefined && (typeof parsed.title !== 'string' || parsed.title.trim().length > 80)) {
    throw new Error('网站标题必须是 80 字符以内的字符串')
  }
  if (parsed.search !== undefined && (typeof parsed.search !== 'string' || !ALLOWED_SEARCH_ENGINES.has(parsed.search))) {
    throw new Error('默认搜索引擎仅支持 google、baidu、bing 或 duckduckgo')
  }
  if (parsed.icp !== undefined && (typeof parsed.icp !== 'string' || parsed.icp.trim().length > 80)) {
    throw new Error('备案号必须是 80 字符以内的字符串')
  }

  if (!Array.isArray(parsed.categories) || parsed.categories.length === 0 || parsed.categories.length > 100) {
    throw new Error('无效的备份文件：categories 必须是包含 1 到 100 项的数组')
  }

  const categoryIds = new Set()
  const siteIds = new Set()
  let totalSites = 0

  const sanitizedCategories = parsed.categories.map((cat, catIdx) => {
    assertPlainObject(cat, `分类[${catIdx}]`)
    const catId = typeof cat.id === 'string' ? cat.id.trim() : ''
    if (!catId || catId.length > 64 || !SAFE_ID_PATTERN.test(catId)) {
      throw new Error(`分类 ID "${cat.id}" 非法，仅允许小写字母、数字和连字符`)
    }
    if (categoryIds.has(catId)) {
      throw new Error(`发现重复的分类 ID: ${catId}`)
    }
    categoryIds.add(catId)

    const catName = typeof cat.name === 'string' ? cat.name.trim() : ''
    if (!catName || catName.length > 80) {
      throw new Error(`分类 ${catId} 的名称无效或超过 80 字符`)
    }

    if (cat.icon !== undefined && (typeof cat.icon !== 'string' || cat.icon.length > 32)) {
      throw new Error(`分类 ${catId} 的图标字段无效`)
    }
    if (cat.section !== undefined && !ALLOWED_SECTIONS.has(cat.section)) {
      throw new Error(`分类 ${catId} 的板块类型无效: ${cat.section}`)
    }
    if (cat.order !== undefined && (!Number.isFinite(cat.order) || cat.order < 0 || cat.order > 10000)) {
      throw new Error(`分类 ${catId} 的排序数值无效`)
    }
    if (!Array.isArray(cat.sites) || cat.sites.length > 500) {
      throw new Error(`分类 ${catId} 的 sites 必须是长度不超过 500 的数组`)
    }

    totalSites += cat.sites.length
    if (totalSites > 2000) {
      throw new Error('导入条目总数超过 2000 项上限')
    }

    const sanitizedSites = cat.sites.map((site, siteIdx) => {
      assertPlainObject(site, `分类[${catId}].sites[${siteIdx}]`)
      const siteId = typeof site.id === 'string' ? site.id.trim() : ''
      if (!siteId || siteId.length > 64 || !SAFE_ID_PATTERN.test(siteId)) {
        throw new Error(`站点 ID "${site.id}" 非法，仅允许小写字母、数字和连字符`)
      }
      if (siteIds.has(siteId)) {
        throw new Error(`发现重复的站点 ID: ${siteId}`)
      }
      siteIds.add(siteId)

      const siteName = typeof site.name === 'string' ? site.name.trim() : ''
      if (!siteName || siteName.length > 120) {
        throw new Error(`站点 ${siteId} 名称无效或超过 120 字符`)
      }

      const url = validateSafeHttpUrl(site.url, `站点 ${siteId} URL`)
      const icon = validateSafeIconUrl(site.icon, `站点 ${siteId} 图标`)

      if (site.description !== undefined && (typeof site.description !== 'string' || site.description.length > 2000)) {
        throw new Error(`站点 ${siteId} 描述字段无效或超过 2000 字符`)
      }
      if (site.githubRepo !== undefined && site.githubRepo !== '') {
        if (typeof site.githubRepo !== 'string' || site.githubRepo.length > 140 || !GITHUB_REPO_PATTERN.test(site.githubRepo.trim())) {
          throw new Error(`站点 ${siteId} 的 githubRepo 格式无效`)
        }
      }
      if (site.type !== undefined && !ALLOWED_SECTIONS.has(site.type)) {
        throw new Error(`站点 ${siteId} 的 type 类型无效`)
      }
      if (site.features !== undefined) {
        if (!Array.isArray(site.features) || site.features.length > 30) {
          throw new Error(`站点 ${siteId} 的 features 最多允许 30 项`)
        }
        for (const feat of site.features) {
          if (typeof feat !== 'string' || feat.length > 500) {
            throw new Error(`站点 ${siteId} 包含无效或超长的特性条目`)
          }
        }
      }

      return {
        id: siteId,
        name: siteName,
        ...(site.type ? { type: site.type } : {}),
        url,
        ...(site.description !== undefined ? { description: site.description } : {}),
        ...(icon ? { icon } : {}),
        ...(site.githubRepo ? { githubRepo: site.githubRepo.trim() } : {}),
        ...(Array.isArray(site.features) ? { features: site.features.map((f) => f.trim()).filter(Boolean) } : {}),
      }
    })

    return {
      id: catId,
      name: catName,
      icon: typeof cat.icon === 'string' ? cat.icon : '📁',
      ...(cat.section ? { section: cat.section } : {}),
      order: Number.isFinite(cat.order) ? cat.order : catIdx,
      sites: sanitizedSites,
    }
  })

  return {
    ...(parsed.title !== undefined ? { title: parsed.title.trim() } : {}),
    ...(parsed.search !== undefined ? { search: parsed.search } : {}),
    ...(parsed.icp !== undefined ? { icp: parsed.icp.trim() } : {}),
    categories: sanitizedCategories,
  }
}

export async function loginAdmin(password) {
  const response = await fetch('/api/verify', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok || !result.success) {
    const err = new Error(result.error || '密钥错误或验证服务不可用')
    err.status = response.status
    throw err
  }
  clearAuthToken()
  return result
}

export async function checkAdminSession() {
  try {
    const response = await fetch('/api/verify', {
      method: 'GET',
      credentials: 'include',
    })
    if (!response.ok) {
      clearAuthToken()
      return { authenticated: false }
    }
    const result = await response.json().catch(() => ({}))
    return {
      authenticated: Boolean(result.success && result.authenticated),
      expiresAt: result.expiresAt || null,
    }
  } catch {
    return { authenticated: false }
  }
}

export async function logoutAdmin() {
  clearAuthToken()
  try {
    await fetch('/api/logout', {
      method: 'POST',
      credentials: 'include',
    })
  } catch {
    // Best-effort server revocation; local state is always cleared
  }
}

function getUserDataPath() {
  return CANONICAL_USER_DATA_PATH
}

// Call the server-side proxy (cookie-authenticated, server enforces repo/branch/path)
async function callProxy(action, params = {}) {
  const response = await fetch('/api/github', {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ action, ...params }),
  })

  let result
  try {
    result = await response.json()
  } catch (err) {
    if (response.status === 401) {
      clearAuthToken()
      const authErr = new Error('认证失败，请重新登录')
      authErr.status = 401
      throw authErr
    }
    const parseErr = new Error(`服务响应异常 (${response.status}): ${err.message || '无法解析响应数据'}`)
    parseErr.status = response.status
    throw parseErr
  }

  if (response.status === 401 || (result && !result.success && result.error && result.error.includes('认证失败'))) {
    clearAuthToken()
    const authErr = new Error(result?.error || '认证失败，请重新登录')
    authErr.status = 401
    throw authErr
  }

  if (response.status === 409) {
    const conflictErr = new Error(result?.error || '远端数据已被其他会话或自动同步更新（409 SHA 冲突），请先刷新或导出备份后合并再保存')
    conflictErr.status = 409
    conflictErr.code = 'CONFLICT'
    throw conflictErr
  }

  if (!response.ok || !result.success) {
    const reqErr = new Error(result?.error || '请求失败')
    reqErr.status = response.status
    throw reqErr
  }

  return result.data
}

export function useGitHubAPI() {
  const getFileContent = async (path, isBinaryFile = false, allowMissing = false) => {
    return await callProxy('getFile', { path, isBinary: isBinaryFile, allowMissing })
  }

  const updateFileContent = async (path, content, message, sha) => {
    return await callProxy('updateFile', { path, content, message, sha })
  }

  const uploadBinaryFile = async (path, binaryData, message) => {
    const bytes = new Uint8Array(binaryData)
    let binary = ''
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i])
    }
    const base64Content = btoa(binary)

    return await callProxy('uploadBinary', { path, content: base64Content, message })
  }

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

  const saveCategoriesToGitHub = async (data, options = {}) => {
    const userDataPath = getUserDataPath()
    const baselineSha = options.baselineSha ?? data?._fileSha ?? ''
    const currentFile = await getFileContent(userDataPath, false, true)

    if (currentFile.exists !== false) {
      if (!baselineSha && !options.forceOverwrite) {
        const missingShaErr = new Error('缺少编辑基线 SHA（远端文件已存在），请先刷新加载远端最新数据后再保存，以免静默覆盖')
        missingShaErr.status = 409
        missingShaErr.code = 'CONFLICT'
        throw missingShaErr
      }
      if (baselineSha && currentFile.sha && currentFile.sha !== baselineSha && !options.forceOverwrite) {
        const mismatchErr = new Error('远端数据在您编辑期间已被其他会话或自动同步更新（409 SHA 冲突），请先刷新基线或导出备份后再合并保存')
        mismatchErr.status = 409
        mismatchErr.code = 'CONFLICT'
        throw mismatchErr
      }
    }

    const dataToSave = { ...data }
    delete dataToSave._fileSha
    delete dataToSave._dataSource
    const formattedData = JSON.stringify(dataToSave, null, 2)
    const newContent = `export const mockData = ${formattedData}\n`
    const message = `chore: 更新导航数据 - ${new Date().toLocaleString('zh-CN')}`
    const commitSha = currentFile.exists === false
      ? undefined
      : (options.forceOverwrite ? currentFile.sha : baselineSha)

    return await updateFileContent(userDataPath, newContent, message, commitSha)
  }

  const triggerWorkflowDispatch = async (workflowId = 'sync-repository-catalog.yml', ref) => {
    return await callProxy('dispatchWorkflow', {
      workflow_id: workflowId,
      ...(ref ? { ref } : {}),
    })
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
