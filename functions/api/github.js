import {
  buildSecurityHeaders,
  validateSameOrigin,
  verifySessionRequest,
} from './verify.js'

const GITHUB_API_BASE = 'https://api.github.com'
const CANONICAL_DATA_PATH = 'src/mock/user_data/pyiy_agent_nav.js'
const CANONICAL_LOGO_PATH = 'public/logo.png'
const SITELOGO_PATH_PATTERN = /^public\/sitelogo\/[A-Za-z0-9][A-Za-z0-9._-]{0,127}\.ico$/
const ALLOWED_WORKFLOW_ID = 'sync-repository-catalog.yml'
const MAX_TEXT_FILE_BYTES = 5 * 1024 * 1024
const MAX_BINARY_BYTES = 2 * 1024 * 1024

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export function normalizeAndValidatePath(rawPath, action) {
  if (typeof rawPath !== 'string' || !rawPath || rawPath.length > 256) {
    throw new HttpError(403, '文件路径无效或超出长度限制')
  }
  if (
    rawPath.includes('\0') ||
    rawPath.includes('\\') ||
    rawPath.includes('?') ||
    rawPath.includes('#') ||
    rawPath.includes('%') ||
    rawPath.startsWith('/') ||
    rawPath.endsWith('/')
  ) {
    throw new HttpError(403, '禁止使用非法路径字符或绝对路径')
  }

  const segments = rawPath.split('/')
  if (segments.some((seg) => !seg || seg === '.' || seg === '..' || seg.includes(':'))) {
    throw new HttpError(403, '禁止使用路径穿越片段')
  }

  const normalized = segments.join('/')
  if (action === 'updateFile') {
    if (normalized !== CANONICAL_DATA_PATH) {
      throw new HttpError(403, '仅允许修改规范导航数据文件')
    }
    return normalized
  }

  if (action === 'uploadBinary') {
    if (normalized !== CANONICAL_LOGO_PATH && !SITELOGO_PATH_PATTERN.test(normalized)) {
      throw new HttpError(403, '仅允许上传网站 Logo 或站点图标文件')
    }
    return normalized
  }

  if (action === 'getFile') {
    if (
      normalized !== CANONICAL_DATA_PATH &&
      normalized !== CANONICAL_LOGO_PATH &&
      !SITELOGO_PATH_PATTERN.test(normalized)
    ) {
      throw new HttpError(403, '禁止读取非白名单路径文件')
    }
    return normalized
  }

  throw new HttpError(403, '禁止访问目标路径')
}

function decodeAndValidateBinary(normalizedPath, base64Content) {
  if (typeof base64Content !== 'string' || !base64Content.trim()) {
    throw new HttpError(400, '二进制文件内容不能为空')
  }
  const cleaned = base64Content.replace(/\s+/g, '')
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(cleaned) || cleaned.length % 4 !== 0) {
    throw new HttpError(400, '二进制内容不是有效的 Base64 编码')
  }

  let binary
  try {
    binary = atob(cleaned)
  } catch {
    throw new HttpError(400, '无法解码 Base64 二进制内容')
  }

  if (binary.length === 0 || binary.length > MAX_BINARY_BYTES) {
    throw new HttpError(400, '图标文件大小必须在 1B 到 2MB 之间')
  }

  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i)
  }

  const isPng =
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a

  const isIco =
    bytes.length >= 4 &&
    bytes[0] === 0x00 &&
    bytes[1] === 0x00 &&
    bytes[2] === 0x01 &&
    bytes[3] === 0x00

  if (normalizedPath === CANONICAL_LOGO_PATH && !isPng) {
    throw new HttpError(400, 'Logo 文件必须为有效的 PNG 格式')
  }
  if (normalizedPath.startsWith('public/sitelogo/') && !isPng && !isIco) {
    throw new HttpError(400, '站点图标必须为有效的 PNG 或 ICO 格式')
  }

  return cleaned
}

function encodePath(path) {
  return path
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/')
}

async function githubFetch(url, options, timeoutMs = 15000) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)
  const headers = { 'User-Agent': 'agent-nav-server', ...options.headers }
  try {
    const response = await fetch(url, { ...options, headers, signal: controller.signal })
    return response
  } catch (error) {
    if (error.name === 'AbortError') throw new HttpError(504, 'GitHub API 请求超时')
    throw error
  } finally {
    clearTimeout(timeoutId)
  }
}

function getStrictRepoConfig(body, env) {
  if (body.owner !== undefined || body.repo !== undefined || body.branch !== undefined) {
    throw new HttpError(403, '禁止在请求中覆盖服务端仓库或分支配置')
  }
  const owner = (env.GITHUB_OWNER || '').trim()
  const repo = (env.GITHUB_REPO || '').trim()
  const branch = (env.GITHUB_BRANCH || 'master').trim() || 'master'

  if (!owner || !repo) {
    throw new HttpError(500, '服务端未配置 GITHUB_OWNER 或 GITHUB_REPO')
  }

  return { owner, repo, branch }
}

const actions = {
  async getFile({ path, isBinary, allowMissing }, token, { owner, repo, branch }) {
    const safePath = normalizeAndValidatePath(path, 'getFile')
    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/contents/${encodePath(safePath)}?ref=${encodeURIComponent(branch)}`
    const response = await githubFetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
    })
    if (response.status === 404 && allowMissing) {
      return { exists: false, path: safePath }
    }
    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new HttpError(response.status, error.message || `HTTP ${response.status}: ${response.statusText}`)
    }
    const data = await response.json()
    if (!data.content) throw new HttpError(502, 'GitHub API 返回的数据中没有 content 字段')

    let content = data.content
    if (!isBinary) {
      const raw = atob(data.content.replace(/\s+/g, ''))
      content = decodeURIComponent(
        raw.split('').map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''),
      )
    }
    return { exists: true, content, sha: data.sha, path: data.path || safePath }
  },

  async updateFile({ path, content, message, sha }, token, { owner, repo, branch }) {
    const safePath = normalizeAndValidatePath(path, 'updateFile')
    if (typeof content !== 'string' || !content || content.length > MAX_TEXT_FILE_BYTES) {
      throw new HttpError(400, '提交文件内容无效或超过大小限制')
    }
    if (typeof message !== 'string' || !message.trim()) {
      throw new HttpError(400, '提交说明不能为空')
    }

    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/contents/${encodePath(safePath)}`
    const base64Content = btoa(
      encodeURIComponent(content).replace(/%([0-9A-F]{2})/g, (_, p1) => String.fromCharCode('0x' + p1)),
    )
    const requestBody = { message: message.trim().slice(0, 200), content: base64Content, branch }
    if (sha) requestBody.sha = String(sha)

    const response = await githubFetch(url, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    })
    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new HttpError(response.status, error.message || `HTTP ${response.status}`)
    }
    return await response.json()
  },

  async uploadBinary({ path, content, message }, token, { owner, repo, branch }) {
    const safePath = normalizeAndValidatePath(path, 'uploadBinary')
    const validatedBase64 = decodeAndValidateBinary(safePath, content)
    const commitMessage = typeof message === 'string' && message.trim()
      ? message.trim().slice(0, 200)
      : `chore: 更新资源 ${safePath}`

    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/contents/${encodePath(safePath)}`
    let sha = null
    try {
      const checkResponse = await githubFetch(`${url}?ref=${encodeURIComponent(branch)}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github.v3+json',
          'X-GitHub-Api-Version': '2022-11-28',
        },
      })
      if (checkResponse.ok) {
        const existing = await checkResponse.json()
        sha = existing.sha
      }
    } catch {
      /* file doesn't exist yet */
    }

    const requestBody = { message: commitMessage, content: validatedBase64, branch }
    if (sha) requestBody.sha = sha

    const response = await githubFetch(url, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    }, 30000)
    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new HttpError(response.status, error.message || `HTTP ${response.status}`)
    }
    return await response.json()
  },

  async verifyConnection(_, token, { owner, repo }) {
    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}`
    const response = await githubFetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
      },
    })
    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new HttpError(response.status, `GitHub 连接失败 (${response.status}): ${error.message || response.statusText}`)
    }
    const repoInfo = await response.json()
    return { connected: true, repo: repoInfo.full_name, permissions: repoInfo.permissions }
  },

  async dispatchWorkflow({ workflow_id = ALLOWED_WORKFLOW_ID, ref } = {}, token, { owner, repo, branch }) {
    if (workflow_id !== ALLOWED_WORKFLOW_ID) {
      throw new HttpError(403, `禁止触发非白名单工作流: ${workflow_id}`)
    }
    if (ref !== undefined && ref !== branch) {
      throw new HttpError(403, '禁止指定非服务端配置分支')
    }
    const targetRef = branch
    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/actions/workflows/${encodeURIComponent(workflow_id)}/dispatches`
    const response = await githubFetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ref: targetRef }),
    })
    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new HttpError(response.status, error.message || `HTTP ${response.status}: 触发工作流失败`)
    }
    return { success: true }
  },
}

export async function onRequestOptions(context) {
  const { request, env = {} } = context
  const originCheck = validateSameOrigin(request, env)
  const headers = buildSecurityHeaders(originCheck.corsOrigin, 'POST, OPTIONS')
  if (!originCheck.allowed) {
    return new Response(JSON.stringify({ success: false, error: '非法请求来源' }), { status: 403, headers })
  }
  return new Response(null, { status: 204, headers })
}

export async function onRequestPost(context) {
  const { request, env = {} } = context
  const originCheck = validateSameOrigin(request, env)
  const headers = buildSecurityHeaders(originCheck.corsOrigin, 'POST, OPTIONS')

  if (!originCheck.allowed) {
    return new Response(JSON.stringify({ success: false, error: '非法请求来源' }), {
      status: 403,
      headers,
    })
  }

  try {
    const adminPassword = typeof env.ADMIN_PASSWORD === 'string' ? env.ADMIN_PASSWORD : ''
    if (!adminPassword) {
      return new Response(
        JSON.stringify({ success: false, error: '服务端 ADMIN_PASSWORD 未配置' }),
        { status: 500, headers },
      )
    }

    // 先认证再报告部署配置缺失：未登录调用方不应能探测 GITHUB_TOKEN 是否已配置。
    const session = await verifySessionRequest(request, env)
    if (!session.valid) {
      return new Response(
        JSON.stringify({ success: false, error: session.error || '认证失败，请重新登录' }),
        { status: session.status || 401, headers },
      )
    }

    const githubToken = (env.GITHUB_TOKEN || '').trim()
    if (!githubToken) {
      return new Response(
        JSON.stringify({ success: false, error: '服务端 GITHUB_TOKEN 未配置，请在部署平台环境变量中添加 GITHUB_TOKEN（不带 VITE_ 前缀）' }),
        { status: 500, headers },
      )
    }

    let body
    try {
      body = await request.json()
    } catch {
      return new Response(
        JSON.stringify({ success: false, error: '请求体 JSON 格式无效' }),
        { status: 400, headers },
      )
    }

    const { action, ...params } = body || {}
    if (!action || !Object.prototype.hasOwnProperty.call(actions, action)) {
      return new Response(
        JSON.stringify({ success: false, error: `未知操作: ${action}` }),
        { status: 400, headers },
      )
    }

    const repoConfig = getStrictRepoConfig(body || {}, env)
    const result = await actions[action](params, githubToken, repoConfig)

    return new Response(JSON.stringify({ success: true, data: result }), {
      status: 200,
      headers,
    })
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 500
    return new Response(JSON.stringify({ success: false, error: error.message }), {
      status,
      headers,
    })
  }
}
