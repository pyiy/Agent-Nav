import { Buffer } from 'node:buffer'
import {
  applySecurityHeaders,
  readJsonBody,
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

  const buffer = Buffer.from(cleaned, 'base64')
  if (buffer.length === 0 || buffer.length > MAX_BINARY_BYTES) {
    throw new HttpError(400, '图标文件大小必须在 1B 到 2MB 之间')
  }

  const isPng =
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a

  const isIco =
    buffer.length >= 4 &&
    buffer[0] === 0x00 &&
    buffer[1] === 0x00 &&
    buffer[2] === 0x01 &&
    buffer[3] === 0x00

  if (normalizedPath === CANONICAL_LOGO_PATH && !isPng) {
    throw new HttpError(400, 'Logo 文件必须为有效的 PNG 格式')
  }
  if (normalizedPath.startsWith('public/sitelogo/') && !isPng && !isIco) {
    throw new HttpError(400, '站点图标必须为有效的 PNG 或 ICO 格式')
  }

  return cleaned
}

function encodePath(path) {
  return path.split('/').map((s) => encodeURIComponent(s)).join('/')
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

function getStrictRepoConfig(body) {
  if (body.owner !== undefined || body.repo !== undefined || body.branch !== undefined) {
    throw new HttpError(403, '禁止在请求中覆盖服务端仓库或分支配置')
  }
  const owner = (process.env.GITHUB_OWNER || '').trim()
  const repo = (process.env.GITHUB_REPO || '').trim()
  const branch = (process.env.GITHUB_BRANCH || 'master').trim() || 'master'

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
      content = Buffer.from(data.content, 'base64').toString('utf-8')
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
    const base64Content = Buffer.from(content, 'utf-8').toString('base64')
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
      /* file doesn't exist */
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
    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/actions/workflows/${encodeURIComponent(workflow_id)}/dispatches`
    const response = await githubFetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ref: branch }),
    })
    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new HttpError(response.status, error.message || `HTTP ${response.status}: 触发工作流失败`)
    }
    return { success: true }
  },
}

export default async function handler(req, res) {
  const originCheck = validateSameOrigin(req, process.env)
  applySecurityHeaders(res, originCheck.corsOrigin, 'POST, OPTIONS')

  if (!originCheck.allowed) {
    return res.status(403).json({ success: false, error: '非法请求来源' })
  }

  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ success: false, error: 'Method not allowed' })

  try {
    const adminPassword = typeof process.env.ADMIN_PASSWORD === 'string' ? process.env.ADMIN_PASSWORD : ''
    if (!adminPassword) {
      return res.status(500).json({ success: false, error: '服务端 ADMIN_PASSWORD 未配置' })
    }

    // Authenticate before reporting deployment misconfiguration: an unauthenticated
    // caller should not be able to probe whether GITHUB_TOKEN is configured.
    const session = verifySessionRequest(req, process.env)
    if (!session.valid) {
      return res.status(session.status || 401).json({ success: false, error: session.error || '认证失败，请重新登录' })
    }

    const githubToken = (process.env.GITHUB_TOKEN || '').trim()
    if (!githubToken) {
      return res.status(500).json({ success: false, error: '服务端 GITHUB_TOKEN 未配置' })
    }

    let body
    try {
      body = await readJsonBody(req)
    } catch {
      return res.status(400).json({ success: false, error: '请求体 JSON 格式无效' })
    }

    const { action, ...params } = body || {}
    if (!action || !Object.prototype.hasOwnProperty.call(actions, action)) {
      return res.status(400).json({ success: false, error: `未知操作: ${action}` })
    }

    const repoConfig = getStrictRepoConfig(body || {})
    const result = await actions[action](params, githubToken, repoConfig)

    return res.status(200).json({ success: true, data: result })
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 500
    return res.status(status).json({ success: false, error: error.message })
  }
}
