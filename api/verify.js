import crypto from 'node:crypto'
import { Buffer } from 'node:buffer'

export const SESSION_COOKIE_NAME = 'agent_nav_admin_session'
const DEFAULT_SESSION_TTL_SECONDS = 8 * 60 * 60
const DEFAULT_RATE_WINDOW_MS = 15 * 60 * 1000
const DEFAULT_RATE_MAX_IP = 5
const DEFAULT_RATE_MAX_GLOBAL = 30
const MAX_REVOKED_ENTRIES = 2000

const revokedSessions = new Map()
const rateLimitBuckets = new Map()

export function resetAuthStateForTests() {
  revokedSessions.clear()
  rateLimitBuckets.clear()
}

function getHeader(req, name) {
  const val = req.headers?.[name.toLowerCase()]
  if (Array.isArray(val)) return val[0] || ''
  return typeof val === 'string' ? val : ''
}

export function constantTimeTextEqual(left, right) {
  if (typeof left !== 'string' || typeof right !== 'string') return false
  const leftDigest = crypto.createHash('sha256').update(left).digest()
  const rightDigest = crypto.createHash('sha256').update(right).digest()
  return crypto.timingSafeEqual(leftDigest, rightDigest)
}

export function parseCookies(cookieHeader) {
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

export function isHttpsRequest(req) {
  const forwardedProto = getHeader(req, 'x-forwarded-proto')
  if (forwardedProto) {
    return forwardedProto.split(',')[0].trim().toLowerCase() === 'https'
  }
  return Boolean(req.socket?.encrypted)
}

export function buildSessionCookie(token, maxAge, isSecure) {
  return `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${isSecure ? '; Secure' : ''}`
}

export function buildClearSessionCookie(isSecure) {
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT${isSecure ? '; Secure' : ''}`
}

function getAllowedOrigins(req, env = process.env) {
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
  return allowed
}

export function validateSameOrigin(req, env = process.env) {
  const allowedOrigins = getAllowedOrigins(req, env)
  const secFetchSite = getHeader(req, 'sec-fetch-site').toLowerCase()
  if (secFetchSite === 'cross-site') {
    return { allowed: false, corsOrigin: null }
  }

  const hasOrigin = Object.prototype.hasOwnProperty.call(req.headers || {}, 'origin')
  const origin = getHeader(req, 'origin')
  if (hasOrigin) {
    if (!origin || origin === 'null' || !allowedOrigins.has(origin)) {
      return { allowed: false, corsOrigin: null }
    }
    return { allowed: true, corsOrigin: origin }
  }

  const referer = getHeader(req, 'referer')
  if (referer) {
    try {
      const refOrigin = new URL(referer).origin
      if (!allowedOrigins.has(refOrigin)) {
        return { allowed: false, corsOrigin: null }
      }
    } catch {
      return { allowed: false, corsOrigin: null }
    }
  }

  return { allowed: true, corsOrigin: null }
}

export function applySecurityHeaders(res, corsOrigin, methods = 'POST, OPTIONS') {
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

export async function readJsonBody(req) {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      return JSON.parse(req.body || '{}')
    }
    if (req.body && typeof req.body === 'object') {
      return req.body
    }
    return {}
  }

  const chunks = []
  if (typeof req[Symbol.asyncIterator] === 'function') {
    for await (const chunk of req) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
    }
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  return raw ? JSON.parse(raw) : {}
}

function getClientIp(req) {
  const cfIp = getHeader(req, 'cf-connecting-ip')
  if (cfIp) return cfIp.trim()
  const xff = getHeader(req, 'x-forwarded-for')
  if (xff) return xff.split(',')[0].trim()
  const realIp = getHeader(req, 'x-real-ip')
  if (realIp) return realIp.trim()
  return req.socket?.remoteAddress || 'unknown'
}

function pruneBucket(timestamps, cutoff) {
  let idx = 0
  while (idx < timestamps.length && timestamps[idx] <= cutoff) {
    idx += 1
  }
  return idx > 0 ? timestamps.slice(idx) : timestamps
}

export function checkRateLimit(scope, req, env = process.env) {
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
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000))
    return { limited: true, retryAfterSec }
  }

  return { limited: false, retryAfterSec: 0 }
}

export function recordRateLimitFailure(scope, req, env = process.env) {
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

export function clearRateLimitFailures(scope, req) {
  const ip = getClientIp(req)
  rateLimitBuckets.delete(`${scope}:ip:${ip}`)
}

function resolveSessionTtl(env = process.env) {
  const configured = Number(env.ADMIN_SESSION_TTL_SECONDS)
  if (Number.isFinite(configured) && configured >= 60 && configured <= 7 * 86400) {
    return Math.floor(configured)
  }
  return DEFAULT_SESSION_TTL_SECONDS
}

function getSessionSecret(adminPassword, env = process.env) {
  const extra = typeof env.ADMIN_SESSION_SECRET === 'string' && env.ADMIN_SESSION_SECRET
    ? env.ADMIN_SESSION_SECRET
    : 'agent-nav-session-v2'
  return `${adminPassword}:${extra}`
}

function pruneRevokedSessions(nowSec) {
  if (revokedSessions.size === 0) return
  for (const [jti, exp] of revokedSessions.entries()) {
    if (exp <= nowSec) {
      revokedSessions.delete(jti)
    }
  }
  while (revokedSessions.size > MAX_REVOKED_ENTRIES) {
    const oldestKey = revokedSessions.keys().next().value
    revokedSessions.delete(oldestKey)
  }
}

export function createSessionToken(adminPassword, env = process.env) {
  const nowSec = Math.floor(Date.now() / 1000)
  const ttl = resolveSessionTtl(env)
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

  return {
    token: `${payloadB64}.${sigB64}`,
    ttl,
    expiresAt: exp * 1000,
  }
}

export function verifySessionToken(token, env = process.env) {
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

  if (
    !payload ||
    typeof payload !== 'object' ||
    typeof payload.exp !== 'number' ||
    typeof payload.iat !== 'number' ||
    typeof payload.jti !== 'string' ||
    !payload.jti
  ) {
    return { valid: false, status: 401, error: '认证凭证无效，请重新登录' }
  }

  const expectedVersion = String(env.ADMIN_TOKEN_VERSION || '1')
  if (String(payload.ver || '') !== expectedVersion) {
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

export function verifySessionRequest(req, env = process.env) {
  const adminPassword = typeof env.ADMIN_PASSWORD === 'string' ? env.ADMIN_PASSWORD : ''
  if (!adminPassword) {
    return { valid: false, status: 500, error: '服务端未配置管理员密钥' }
  }
  const cookies = parseCookies(getHeader(req, 'cookie'))
  return verifySessionToken(cookies[SESSION_COOKIE_NAME], env)
}

export function revokeSessionFromRequest(req, env = process.env) {
  const cookies = parseCookies(getHeader(req, 'cookie'))
  const token = cookies[SESSION_COOKIE_NAME]
  if (!token) return
  const verification = verifySessionToken(token, env)
  if (verification.valid && verification.payload?.jti) {
    const nowSec = Math.floor(Date.now() / 1000)
    pruneRevokedSessions(nowSec)
    revokedSessions.set(verification.payload.jti, verification.payload.exp)
  }
}

export default async function handler(req, res) {
  const originCheck = validateSameOrigin(req, process.env)
  applySecurityHeaders(res, originCheck.corsOrigin, 'GET, POST, OPTIONS')

  if (!originCheck.allowed) {
    return res.status(403).json({ success: false, error: '非法请求来源' })
  }

  if (req.method === 'OPTIONS') return res.status(204).end()

  if (req.method === 'GET') {
    const session = verifySessionRequest(req, process.env)
    if (!session.valid) {
      return res.status(session.status || 401).json({
        success: false,
        authenticated: false,
        error: session.error,
      })
    }
    return res.status(200).json({
      success: true,
      authenticated: true,
      expiresAt: session.payload.exp * 1000,
    })
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' })
  }

  try {
    const adminPassword = typeof process.env.ADMIN_PASSWORD === 'string' ? process.env.ADMIN_PASSWORD : ''
    if (!adminPassword) {
      return res.status(500).json({ success: false, error: '服务端未配置管理员密钥' })
    }

    const rate = checkRateLimit('verify', req, process.env)
    if (rate.limited) {
      res.setHeader('Retry-After', String(rate.retryAfterSec))
      return res.status(429).json({ success: false, error: '登录失败次数过多，请稍后再试' })
    }

    let body
    try {
      body = await readJsonBody(req)
    } catch {
      return res.status(400).json({ success: false, error: '请求格式无效' })
    }

    const password = typeof body?.password === 'string' ? body.password : ''
    if (!password || !constantTimeTextEqual(password, adminPassword)) {
      recordRateLimitFailure('verify', req, process.env)
      return res.status(401).json({ success: false, error: '密钥错误，请重新输入' })
    }

    clearRateLimitFailures('verify', req)
    const session = createSessionToken(adminPassword, process.env)
    res.setHeader('Set-Cookie', buildSessionCookie(session.token, session.ttl, isHttpsRequest(req)))
    return res.status(200).json({
      success: true,
      authenticated: true,
      expiresAt: session.expiresAt,
    })
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message || '验证服务异常' })
  }
}
