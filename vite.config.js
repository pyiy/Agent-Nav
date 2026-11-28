import { fileURLToPath, URL } from 'node:url'
import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { Buffer } from 'node:buffer'

const SESSION_COOKIE_NAME = 'agent_nav_admin_session'
const DEFAULT_SESSION_TTL_SECONDS = 8 * 60 * 60
const DEFAULT_RATE_WINDOW_MS = 15 * 60 * 1000
const DEFAULT_RATE_MAX_IP = 5
const DEFAULT_RATE_MAX_GLOBAL = 30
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

function getHeader(req, name) {
  const val = req.headers?.[name.toLowerCase()]
  if (Array.isArray(val)) return val[0] || ''
  return typeof val === 'string' ? val : ''
}

function constantTimeTextEqual(left, right) {
  if (typeof left !== 'string' || typeof right !== 'string') return false
  const leftDigest = crypto.createHash('sha256').update(left).digest()
  const rightDigest = crypto.createHash('sha256').update(right).digest()
  return crypto.timingSafeEqual(leftDigest, rightDigest)
}

function parseCookies(cookieHeader) {
  const result = {}
  if (!cookieHeader || typeof cookieHeader !== 'string') return result
  for (const pair of cookieHeader.split(';')) {
    const idx = pair.indexOf('=')
    if (idx <= 0) continue
    const name = pair.slice(0, idx).trim()
    const value = pair.slice(idx + 1).trim()
    if (name) result[name] = value
  }
  return result
}

function isHttpsRequest(req) {
  const forwardedProto = getHeader(req, 'x-forwarded-proto')
  if (forwardedProto) {
    return forwardedProto.split(',')[0].trim().toLowerCase() === 'https'
  }
  return Boolean(req.socket?.encrypted)
}

function validateSameOrigin(req, env) {
  const allowed = new Set()
  const host = getHeader(req, 'x-forwarded-host') || getHeader(req, 'host')
  if (host) {
    const proto = isHttpsRequest(req) ? 'https' : 'http'
    allowed.add(`${proto}://${host.split(',')[0].trim()}`)
  }
  const extra = typeof env.ALLOWED_ORIGINS === 'string' ? env.ALLOWED_ORIGINS : ''
  for (const item of extra.split(',')) {
    const trimmed = item.trim()
    if (trimmed) allowed.add(trimmed)
  }

  const secFetchSite = getHeader(req, 'sec-fetch-site').toLowerCase()
  if (secFetchSite === 'cross-site') {
    return { allowed: false, corsOrigin: null }
  }

  const hasOrigin = Object.prototype.hasOwnProperty.call(req.headers || {}, 'origin')
  const origin = getHeader(req, 'origin')
  if (hasOrigin) {
    if (!origin || origin === 'null' || (allowed.size > 0 && !allowed.has(origin))) {
      return { allowed: false, corsOrigin: null }
    }
    return { allowed: true, corsOrigin: origin }
  }

  const referer = getHeader(req, 'referer')
  if (referer && allowed.size > 0) {
    try {
      const refOrigin = new URL(referer).origin
      if (!allowed.has(refOrigin)) {
        return { allowed: false, corsOrigin: null }
      }
    } catch {
      return { allowed: false, corsOrigin: null }
    }
  }

  return { allowed: true, corsOrigin: null }
}

function applySecurityHeaders(res, corsOrigin, methods = 'POST, OPTIONS') {
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate')
  res.setHeader('Pragma', 'no-cache')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Vary', 'Origin')
  if (corsOrigin) {
    res.setHeader('Access-Control-Allow-Origin', corsOrigin)
    res.setHeader('Access-Control-Allow-Credentials', 'true')
    res.setHeader('Access-Control-Allow-Methods', methods)
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  }
}

function normalizeAndValidateAllowlistedPath(rawPath, action) {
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
  if (action === 'updateFile' && normalized === CANONICAL_DATA_PATH) {
    return normalized
  }
  if (action === 'uploadBinary' && (normalized === CANONICAL_LOGO_PATH || SITELOGO_PATH_PATTERN.test(normalized))) {
    return normalized
  }
  if (
    action === 'getFile' &&
    (normalized === CANONICAL_DATA_PATH || normalized === CANONICAL_LOGO_PATH || SITELOGO_PATH_PATTERN.test(normalized))
  ) {
    return normalized
  }

  throw new HttpError(403, '禁止访问非白名单路径文件')
}

function isContainedInRoot(candidatePath, rootReal) {
  const relative = path.relative(rootReal, candidatePath)
  return Boolean(relative) && !relative.startsWith('..') && !path.isAbsolute(relative)
}

function resolveContainedPath(rawPath, action, rootDir, fsImpl) {
  const normalized = normalizeAndValidateAllowlistedPath(rawPath, action)
  const rootReal = fsImpl.realpathSync(rootDir)
  const targetPath = path.resolve(rootReal, normalized)

  if (!isContainedInRoot(targetPath, rootReal)) {
    throw new HttpError(403, '禁止访问工作区外路径')
  }

  // Walk segments to reject any intermediate or leaf symlink escaping rootReal
  const segments = normalized.split('/')
  let current = rootReal
  for (let i = 0; i < segments.length; i += 1) {
    current = path.join(current, segments[i])
    if (fsImpl.existsSync(current)) {
      const stat = fsImpl.lstatSync(current)
      if (stat.isSymbolicLink()) {
        const real = fsImpl.realpathSync(current)
        if (!isContainedInRoot(real, rootReal)) {
          throw new HttpError(403, '禁止通过符号链接访问工作区外路径')
        }
      }
      const realCurrent = fsImpl.realpathSync(current)
      if (!isContainedInRoot(realCurrent, rootReal)) {
        throw new HttpError(403, '路径解析结果越出工作区边界')
      }
    }
  }

  return { normalized, targetPath, rootReal }
}

function validateAndDecodeBinary(normalizedPath, base64Content) {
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
  return buffer
}

function computeFileSha(content) {
  return crypto.createHash('sha256').update(content, 'utf8').digest('hex')
}

async function readJsonBody(req) {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') return JSON.parse(req.body || '{}')
    if (req.body && typeof req.body === 'object') return req.body
    return {}
  }
  let raw = ''
  for await (const chunk of req) {
    raw += Buffer.isBuffer(chunk) ? chunk.toString('utf8') : String(chunk)
  }
  return raw ? JSON.parse(raw) : {}
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  res.statusCode = statusCode
  for (const [key, value] of Object.entries(extraHeaders)) {
    res.setHeader(key, value)
  }
  res.end(JSON.stringify(payload))
}

export function createLocalDevApiMiddleware(options = {}) {
  const rootDir = options.rootDir || process.cwd()
  const fsImpl = options.fsImpl || fs
  const revokedSessions = new Map()
  const rateLimitBuckets = new Map()

  const getEnv = () => ({
    ...process.env,
    ...(typeof options.getEnv === 'function' ? options.getEnv() : (options.env || {})),
  })

  function pruneBucket(timestamps, cutoff) {
    let idx = 0
    while (idx < timestamps.length && timestamps[idx] <= cutoff) idx += 1
    return idx > 0 ? timestamps.slice(idx) : timestamps
  }

  function getClientIp(req) {
    const cfIp = getHeader(req, 'cf-connecting-ip')
    if (cfIp) return cfIp.trim()
    const xff = getHeader(req, 'x-forwarded-for')
    if (xff) return xff.split(',')[0].trim()
    const realIp = getHeader(req, 'x-real-ip')
    if (realIp) return realIp.trim()
    return req.socket?.remoteAddress || '127.0.0.1'
  }

  function checkRateLimit(scope, req, env) {
    const windowMs = Number(env.RATE_LIMIT_WINDOW_MS) > 0 ? Number(env.RATE_LIMIT_WINDOW_MS) : DEFAULT_RATE_WINDOW_MS
    const maxIp = Number(env.RATE_LIMIT_MAX_ATTEMPTS) > 0 ? Number(env.RATE_LIMIT_MAX_ATTEMPTS) : DEFAULT_RATE_MAX_IP
    const maxGlobal = Number(env.RATE_LIMIT_MAX_GLOBAL) > 0 ? Number(env.RATE_LIMIT_MAX_GLOBAL) : DEFAULT_RATE_MAX_GLOBAL
    const now = Date.now()
    const cutoff = now - windowMs
    const ip = getClientIp(req)
    const ipKey = `${scope}:ip:${ip}`
    const globalKey = `${scope}:__global__`
    const ipList = pruneBucket(rateLimitBuckets.get(ipKey) || [], cutoff)
    const globalList = pruneBucket(rateLimitBuckets.get(globalKey) || [], cutoff)

    if (ipList.length) rateLimitBuckets.set(ipKey, ipList)
    else rateLimitBuckets.delete(ipKey)
    if (globalList.length) rateLimitBuckets.set(globalKey, globalList)
    else rateLimitBuckets.delete(globalKey)

    if (ipList.length >= maxIp || globalList.length >= maxGlobal) {
      const oldest = Math.min(
        ipList.length >= maxIp ? ipList[0] : now,
        globalList.length >= maxGlobal ? globalList[0] : now,
      )
      return { limited: true, retryAfterSec: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)) }
    }
    return { limited: false, retryAfterSec: 0 }
  }

  function recordRateLimitFailure(scope, req, env) {
    const windowMs = Number(env.RATE_LIMIT_WINDOW_MS) > 0 ? Number(env.RATE_LIMIT_WINDOW_MS) : DEFAULT_RATE_WINDOW_MS
    const now = Date.now()
    const cutoff = now - windowMs
    const ip = getClientIp(req)
    const ipKey = `${scope}:ip:${ip}`
    const globalKey = `${scope}:__global__`

    const ipList = pruneBucket(rateLimitBuckets.get(ipKey) || [], cutoff)
    ipList.push(now)
    rateLimitBuckets.set(ipKey, ipList)

    const globalList = pruneBucket(rateLimitBuckets.get(globalKey) || [], cutoff)
    globalList.push(now)
    rateLimitBuckets.set(globalKey, globalList)
  }

  function clearRateLimitFailures(scope, req) {
    rateLimitBuckets.delete(`${scope}:ip:${getClientIp(req)}`)
  }

  function getSessionSecret(adminPassword, env) {
    const extra = typeof env.ADMIN_SESSION_SECRET === 'string' && env.ADMIN_SESSION_SECRET
      ? env.ADMIN_SESSION_SECRET
      : 'agent-nav-session-v2'
    return `${adminPassword}:${extra}`
  }

  function createSessionToken(adminPassword, env) {
    const nowSec = Math.floor(Date.now() / 1000)
    const configured = Number(env.ADMIN_SESSION_TTL_SECONDS)
    const ttl = Number.isFinite(configured) && configured >= 60 && configured <= 7 * 86400
      ? Math.floor(configured)
      : DEFAULT_SESSION_TTL_SECONDS
    const exp = nowSec + ttl
    const payload = {
      iat: nowSec,
      exp,
      ver: String(env.ADMIN_TOKEN_VERSION || '1'),
      jti: crypto.randomBytes(16).toString('hex'),
    }
    const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
    const sigB64 = crypto
      .createHmac('sha256', getSessionSecret(adminPassword, env))
      .update(payloadB64)
      .digest('base64url')
    return { token: `${payloadB64}.${sigB64}`, ttl, expiresAt: exp * 1000 }
  }

  function pruneRevokedSessions(nowSec) {
    for (const [jti, exp] of revokedSessions.entries()) {
      if (exp <= nowSec) revokedSessions.delete(jti)
    }
  }

  function verifySessionToken(token, env) {
    const adminPassword = typeof env.ADMIN_PASSWORD === 'string' ? env.ADMIN_PASSWORD : ''
    if (!adminPassword) {
      return { valid: false, status: 500, error: '服务端未配置管理员密钥' }
    }
    if (typeof token !== 'string' || !token) {
      return { valid: false, status: 401, error: '认证失败，请重新登录' }
    }
    const parts = token.split('.')
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      return { valid: false, status: 401, error: '认证凭证格式无效，请重新登录' }
    }
    const [payloadB64, sigB64] = parts
    if (!/^[A-Za-z0-9_-]+$/.test(payloadB64) || !/^[A-Za-z0-9_-]+$/.test(sigB64)) {
      return { valid: false, status: 401, error: '认证凭证损坏，请重新登录' }
    }
    const providedSig = Buffer.from(sigB64, 'base64url')
    const expectedSig = crypto
      .createHmac('sha256', getSessionSecret(adminPassword, env))
      .update(payloadB64)
      .digest()
    if (providedSig.length !== expectedSig.length || !crypto.timingSafeEqual(providedSig, expectedSig)) {
      return { valid: false, status: 401, error: '认证失败，请重新登录' }
    }
    let payload
    try {
      payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'))
    } catch {
      return { valid: false, status: 401, error: '认证凭证解析失败，请重新登录' }
    }
    if (!payload || typeof payload.exp !== 'number' || typeof payload.jti !== 'string' || !payload.jti) {
      return { valid: false, status: 401, error: '认证凭证无效，请重新登录' }
    }
    if (String(payload.ver || '') !== String(env.ADMIN_TOKEN_VERSION || '1')) {
      return { valid: false, status: 401, error: '认证会话已失效，请重新登录' }
    }
    const nowSec = Math.floor(Date.now() / 1000)
    if (payload.exp <= nowSec) {
      return { valid: false, status: 401, error: '认证会话已过期，请重新登录' }
    }
    pruneRevokedSessions(nowSec)
    if (revokedSessions.has(payload.jti)) {
      return { valid: false, status: 401, error: '认证会话已注销，请重新登录' }
    }
    return { valid: true, payload }
  }

  function verifySessionRequest(req, env) {
    const cookies = parseCookies(getHeader(req, 'cookie'))
    return verifySessionToken(cookies[SESSION_COOKIE_NAME], env)
  }

  return async function localDevApiMiddleware(req, res, next) {
    let pathname = '/'
    try {
      pathname = new URL(req.url || '/', 'http://127.0.0.1').pathname
    } catch {
      return next()
    }

    if (!['/api/verify', '/api/logout', '/api/verify-lock', '/api/github'].includes(pathname)) {
      return next()
    }

    const env = getEnv()
    const originCheck = validateSameOrigin(req, env)
    const methods = pathname === '/api/verify' ? 'GET, POST, OPTIONS' : 'POST, OPTIONS'
    applySecurityHeaders(res, originCheck.corsOrigin, methods)

    if (!originCheck.allowed) {
      sendJson(res, 403, { success: false, valid: false, error: '非法请求来源' })
      return
    }

    if (req.method === 'OPTIONS') {
      res.statusCode = 204
      res.end()
      return
    }

    const secureFlag = isHttpsRequest(req) ? '; Secure' : ''

    if (pathname === '/api/verify') {
      if (req.method === 'GET') {
        const session = verifySessionRequest(req, env)
        if (!session.valid) {
          sendJson(res, session.status || 401, {
            success: false,
            authenticated: false,
            error: session.error,
          })
          return
        }
        sendJson(res, 200, {
          success: true,
          authenticated: true,
          expiresAt: session.payload.exp * 1000,
        })
        return
      }

      if (req.method !== 'POST') {
        sendJson(res, 405, { success: false, error: 'Method not allowed' })
        return
      }

      try {
        const adminPassword = typeof env.ADMIN_PASSWORD === 'string' && env.ADMIN_PASSWORD
          ? env.ADMIN_PASSWORD
          : ''
        if (!adminPassword) {
          sendJson(res, 500, { success: false, error: '服务端未配置管理员密钥' })
          return
        }

        const rate = checkRateLimit('verify', req, env)
        if (rate.limited) {
          sendJson(res, 429, { success: false, error: '登录失败次数过多，请稍后再试' }, {
            'Retry-After': String(rate.retryAfterSec),
          })
          return
        }

        let body
        try {
          body = await readJsonBody(req)
        } catch {
          sendJson(res, 400, { success: false, error: '请求格式无效' })
          return
        }

        const password = typeof body?.password === 'string' ? body.password : ''
        if (!password || !constantTimeTextEqual(password, adminPassword)) {
          recordRateLimitFailure('verify', req, env)
          sendJson(res, 401, { success: false, error: '密钥错误，请重新输入（本地默认密码: admin）' })
          return
        }

        clearRateLimitFailures('verify', req)
        const session = createSessionToken(adminPassword, env)
        sendJson(
          res,
          200,
          { success: true, authenticated: true, expiresAt: session.expiresAt },
          { 'Set-Cookie': `${SESSION_COOKIE_NAME}=${session.token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${session.ttl}${secureFlag}` },
        )
      } catch (err) {
        sendJson(res, 500, { success: false, error: err.message })
      }
      return
    }

    if (pathname === '/api/logout') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { success: false, error: 'Method not allowed' })
        return
      }
      const cookies = parseCookies(getHeader(req, 'cookie'))
      const token = cookies[SESSION_COOKIE_NAME]
      if (token) {
        const verified = verifySessionToken(token, env)
        if (verified.valid && verified.payload?.jti) {
          pruneRevokedSessions(Math.floor(Date.now() / 1000))
          revokedSessions.set(verified.payload.jti, verified.payload.exp)
        }
      }
      sendJson(
        res,
        200,
        { success: true },
        { 'Set-Cookie': `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT${secureFlag}` },
      )
      return
    }

    if (pathname === '/api/verify-lock') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { valid: false, error: 'Method not allowed' })
        return
      }
      try {
        const expectedLock =
          (typeof env.LOCK_PASSWORD === 'string' && env.LOCK_PASSWORD) ||
          (typeof env.ADMIN_PASSWORD === 'string' && env.ADMIN_PASSWORD) ||
          ''
        if (!expectedLock) {
          sendJson(res, 500, { valid: false, error: '服务端未配置访问锁密钥' })
          return
        }

        const rate = checkRateLimit('verify-lock', req, env)
        if (rate.limited) {
          sendJson(res, 429, { valid: false, error: '尝试次数过多，请稍后再试' }, {
            'Retry-After': String(rate.retryAfterSec),
          })
          return
        }

        let body
        try {
          body = await readJsonBody(req)
        } catch {
          sendJson(res, 400, { valid: false, error: '请求格式无效' })
          return
        }

        const password = typeof body?.password === 'string' ? body.password : ''
        if (!password || !constantTimeTextEqual(password, expectedLock)) {
          recordRateLimitFailure('verify-lock', req, env)
          sendJson(res, 401, { valid: false, error: '锁屏密码错误' })
          return
        }

        clearRateLimitFailures('verify-lock', req)
        sendJson(res, 200, { valid: true })
      } catch (err) {
        sendJson(res, 500, { valid: false, error: err.message })
      }
      return
    }

    if (pathname === '/api/github') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { success: false, error: 'Method not allowed' })
        return
      }

      try {
        const session = verifySessionRequest(req, env)
        if (!session.valid) {
          sendJson(res, session.status || 401, { success: false, error: session.error || '认证失败，请重新登录' })
          return
        }

        let payload
        try {
          payload = await readJsonBody(req)
        } catch {
          sendJson(res, 400, { success: false, error: '请求体 JSON 格式无效' })
          return
        }

        if (payload.owner !== undefined || payload.repo !== undefined || payload.branch !== undefined) {
          sendJson(res, 403, { success: false, error: '禁止在请求中覆盖服务端仓库或分支配置' })
          return
        }

        const { action, ...params } = payload || {}
        const owner = (env.GITHUB_OWNER || env.VITE_GITHUB_OWNER || 'pyiy').trim()
        const repo = (env.GITHUB_REPO || env.VITE_GITHUB_REPO || 'Agent-Nav').trim()
        const branch = (env.GITHUB_BRANCH || env.VITE_GITHUB_BRANCH || 'master').trim() || 'master'

        if (action === 'verifyConnection') {
          sendJson(res, 200, {
            success: true,
            data: {
              connected: true,
              repo: `${owner}/${repo} (本地开发模式 - 仅写入工作区允许路径)`,
              permissions: { push: true, admin: true },
            },
          })
          return
        }

        if (action === 'getFile') {
          const { normalized, targetPath } = resolveContainedPath(params.path, 'getFile', rootDir, fsImpl)
          if (fsImpl.existsSync(targetPath)) {
            const content = fsImpl.readFileSync(targetPath, 'utf8')
            sendJson(res, 200, {
              success: true,
              data: { exists: true, content, sha: computeFileSha(content), path: normalized },
            })
          } else if (params.allowMissing) {
            sendJson(res, 200, { success: true, data: { exists: false, path: normalized } })
          } else {
            sendJson(res, 404, { success: false, error: `文件不存在: ${normalized}` })
          }
          return
        }

        if (action === 'updateFile') {
          const { targetPath } = resolveContainedPath(params.path, 'updateFile', rootDir, fsImpl)
          if (typeof params.content !== 'string' || !params.content || params.content.length > MAX_TEXT_FILE_BYTES) {
            sendJson(res, 400, { success: false, error: '提交文件内容无效或超过大小限制' })
            return
          }
          if (fsImpl.existsSync(targetPath)) {
            const existingContent = fsImpl.readFileSync(targetPath, 'utf8')
            const currentSha = computeFileSha(existingContent)
            if (!params.sha || params.sha !== currentSha) {
              sendJson(res, 409, {
                success: false,
                error: '本地文件 SHA 冲突：目标文件在编辑期间已被更新，请刷新后合并再保存',
              })
              return
            }
          }
          fsImpl.mkdirSync(path.dirname(targetPath), { recursive: true })
          fsImpl.writeFileSync(targetPath, params.content, 'utf8')
          const newSha = computeFileSha(params.content)
          sendJson(res, 200, {
            success: true,
            data: {
              commit: { sha: newSha },
              content: { sha: newSha },
              message: '数据已安全保存至本地工作区文件（开发模式不会静默推送远程仓库）！',
            },
          })
          return
        }

        if (action === 'uploadBinary') {
          const { normalized, targetPath } = resolveContainedPath(params.path, 'uploadBinary', rootDir, fsImpl)
          const binaryBuffer = validateAndDecodeBinary(normalized, params.content)
          fsImpl.mkdirSync(path.dirname(targetPath), { recursive: true })
          fsImpl.writeFileSync(targetPath, binaryBuffer)
          sendJson(res, 200, { success: true, data: { success: true, path: normalized } })
          return
        }

        if (action === 'dispatchWorkflow') {
          const workflowId = params.workflow_id || ALLOWED_WORKFLOW_ID
          if (workflowId !== ALLOWED_WORKFLOW_ID) {
            sendJson(res, 403, { success: false, error: `禁止触发非白名单工作流: ${workflowId}` })
            return
          }
          if (params.ref !== undefined && params.ref !== branch) {
            sendJson(res, 403, { success: false, error: '禁止指定非服务端配置分支' })
            return
          }
          sendJson(res, 200, {
            success: true,
            data: { success: true, dryRun: true, workflow: workflowId, ref: branch },
          })
          return
        }

        sendJson(res, 400, { success: false, error: `未知操作: ${action}` })
      } catch (err) {
        const status = err instanceof HttpError ? err.status : 500
        sendJson(res, status, { success: false, error: err.message })
      }
    }
  }
}

function localDevApiPlugin() {
  return {
    name: 'local-dev-api-mock',
    configureServer(server) {
      server.middlewares.use(createLocalDevApiMiddleware())
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  process.env.ADMIN_PASSWORD = env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || 'admin'
  if (env.LOCK_PASSWORD && !process.env.LOCK_PASSWORD) {
    process.env.LOCK_PASSWORD = env.LOCK_PASSWORD
  }
  if (env.GITHUB_OWNER && !process.env.GITHUB_OWNER) {
    process.env.GITHUB_OWNER = env.GITHUB_OWNER
  }
  if (env.GITHUB_REPO && !process.env.GITHUB_REPO) {
    process.env.GITHUB_REPO = env.GITHUB_REPO
  }
  if (env.GITHUB_BRANCH && !process.env.GITHUB_BRANCH) {
    process.env.GITHUB_BRANCH = env.GITHUB_BRANCH
  }

  return {
    plugins: [
      vue(),
      vueDevTools(),
      localDevApiPlugin(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      host: '127.0.0.1',
      port: 3000,
      historyApiFallback: true,
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vue-vendor': ['vue', 'vue-router'],
            admin: ['./src/views/AdminView.vue'],
          },
        },
      },
    },
  }
})
