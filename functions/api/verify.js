export const SESSION_COOKIE_NAME = 'agent_nav_admin_session'
const DEFAULT_SESSION_TTL_SECONDS = 8 * 60 * 60
const DEFAULT_RATE_WINDOW_MS = 15 * 60 * 1000
const DEFAULT_RATE_MAX_IP = 5
const DEFAULT_RATE_MAX_GLOBAL = 30
const MAX_REVOKED_ENTRIES = 2000

const encoder = new TextEncoder()
const decoder = new TextDecoder()

const revokedSessions = new Map()
const rateLimitBuckets = new Map()

export function resetAuthStateForTests() {
  revokedSessions.clear()
  rateLimitBuckets.clear()
}

function bytesToBase64Url(bytes) {
  let binary = ''
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

function base64UrlToBytes(str) {
  if (typeof str !== 'string' || !/^[A-Za-z0-9_-]+$/.test(str)) {
    return null
  }
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4)
  try {
    const binary = atob(padded)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i)
    }
    return bytes
  } catch {
    return null
  }
}

function randomHex(byteLength = 16) {
  const bytes = new Uint8Array(byteLength)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

async function sha256Bytes(text) {
  const buffer = await crypto.subtle.digest('SHA-256', encoder.encode(String(text)))
  return new Uint8Array(buffer)
}

async function hmacSha256Bytes(secret, message) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(message))
  return new Uint8Array(signature)
}

export function constantTimeByteEqual(aBytes, bBytes) {
  if (!(aBytes instanceof Uint8Array) || !(bBytes instanceof Uint8Array)) return false
  if (aBytes.length !== bBytes.length) return false
  let diff = 0
  for (let i = 0; i < aBytes.length; i += 1) {
    diff |= aBytes[i] ^ bBytes[i]
  }
  return diff === 0
}

export async function constantTimeTextEqual(left, right) {
  if (typeof left !== 'string' || typeof right !== 'string') return false
  const [leftDigest, rightDigest] = await Promise.all([sha256Bytes(left), sha256Bytes(right)])
  return constantTimeByteEqual(leftDigest, rightDigest)
}

export function parseCookies(cookieHeader) {
  const result = {}
  if (!cookieHeader || typeof cookieHeader !== 'string') return result
  const pairs = cookieHeader.split(';')
  for (const pair of pairs) {
    const idx = pair.indexOf('=')
    if (idx <= 0) continue
    const name = pair.slice(0, idx).trim()
    const value = pair.slice(idx + 1).trim()
    if (name) result[name] = value
  }
  return result
}

export function isHttpsRequest(request) {
  const forwardedProto = request.headers.get('x-forwarded-proto')
  if (forwardedProto) {
    return forwardedProto.split(',')[0].trim().toLowerCase() === 'https'
  }
  try {
    return new URL(request.url).protocol === 'https:'
  } catch {
    return false
  }
}

export function buildSessionCookie(token, maxAge, isSecure) {
  return `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${isSecure ? '; Secure' : ''}`
}

export function buildClearSessionCookie(isSecure) {
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT${isSecure ? '; Secure' : ''}`
}

function getAllowedOrigins(request, env = {}) {
  const allowed = new Set()
  try {
    const url = new URL(request.url)
    allowed.add(url.origin)
    const forwardedHost = request.headers.get('x-forwarded-host') || request.headers.get('host')
    if (forwardedHost) {
      const proto = isHttpsRequest(request) ? 'https' : url.protocol.replace(':', '')
      allowed.add(`${proto}://${forwardedHost.split(',')[0].trim()}`)
    }
  } catch {
    // ignore malformed request.url
  }
  const extra = typeof env.ALLOWED_ORIGINS === 'string' ? env.ALLOWED_ORIGINS : ''
  for (const item of extra.split(',')) {
    const trimmed = item.trim()
    if (trimmed) allowed.add(trimmed)
  }
  return allowed
}

export function validateSameOrigin(request, env = {}) {
  const allowedOrigins = getAllowedOrigins(request, env)
  const secFetchSite = (request.headers.get('sec-fetch-site') || '').toLowerCase()
  if (secFetchSite === 'cross-site') {
    return { allowed: false, corsOrigin: null }
  }

  const origin = request.headers.get('origin')
  if (origin !== null) {
    if (!origin || origin === 'null' || !allowedOrigins.has(origin)) {
      return { allowed: false, corsOrigin: null }
    }
    return { allowed: true, corsOrigin: origin }
  }

  const referer = request.headers.get('referer')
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

export function buildSecurityHeaders(corsOrigin, methods = 'POST, OPTIONS') {
  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    Pragma: 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Origin',
  }
  if (corsOrigin) {
    headers['Access-Control-Allow-Origin'] = corsOrigin
    headers['Access-Control-Allow-Credentials'] = 'true'
    headers['Access-Control-Allow-Methods'] = methods
    headers['Access-Control-Allow-Headers'] = 'Content-Type'
  }
  return headers
}

function getClientIp(request) {
  const cfIp = request.headers.get('cf-connecting-ip')
  if (cfIp) return cfIp.trim()
  const xff = request.headers.get('x-forwarded-for')
  if (xff) return xff.split(',')[0].trim()
  const realIp = request.headers.get('x-real-ip')
  if (realIp) return realIp.trim()
  return 'unknown'
}

function pruneBucket(timestamps, cutoff) {
  let idx = 0
  while (idx < timestamps.length && timestamps[idx] <= cutoff) {
    idx += 1
  }
  return idx > 0 ? timestamps.slice(idx) : timestamps
}

export function checkRateLimit(scope, request, env = {}) {
  const windowMs = Number(env.RATE_LIMIT_WINDOW_MS) > 0 ? Number(env.RATE_LIMIT_WINDOW_MS) : DEFAULT_RATE_WINDOW_MS
  const maxIp = Number(env.RATE_LIMIT_MAX_ATTEMPTS) > 0 ? Number(env.RATE_LIMIT_MAX_ATTEMPTS) : DEFAULT_RATE_MAX_IP
  const maxGlobal = Number(env.RATE_LIMIT_MAX_GLOBAL) > 0 ? Number(env.RATE_LIMIT_MAX_GLOBAL) : DEFAULT_RATE_MAX_GLOBAL
  const now = Date.now()
  const cutoff = now - windowMs
  const ip = getClientIp(request)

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

export function recordRateLimitFailure(scope, request, env = {}) {
  const windowMs = Number(env.RATE_LIMIT_WINDOW_MS) > 0 ? Number(env.RATE_LIMIT_WINDOW_MS) : DEFAULT_RATE_WINDOW_MS
  const now = Date.now()
  const cutoff = now - windowMs
  const ip = getClientIp(request)

  const ipKey = `${scope}:ip:${ip}`
  const globalKey = `${scope}:__global__`

  const ipList = pruneBucket(rateLimitBuckets.get(ipKey) || [], cutoff)
  ipList.push(now)
  rateLimitBuckets.set(ipKey, ipList)

  const globalList = pruneBucket(rateLimitBuckets.get(globalKey) || [], cutoff)
  globalList.push(now)
  rateLimitBuckets.set(globalKey, globalList)
}

export function clearRateLimitFailures(scope, request) {
  const ip = getClientIp(request)
  rateLimitBuckets.delete(`${scope}:ip:${ip}`)
}

function resolveSessionTtl(env = {}) {
  const configured = Number(env.ADMIN_SESSION_TTL_SECONDS)
  if (Number.isFinite(configured) && configured >= 60 && configured <= 7 * 86400) {
    return Math.floor(configured)
  }
  return DEFAULT_SESSION_TTL_SECONDS
}

function getSessionSecret(adminPassword, env = {}) {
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

export async function createSessionToken(adminPassword, env = {}) {
  const nowSec = Math.floor(Date.now() / 1000)
  const ttl = resolveSessionTtl(env)
  const exp = nowSec + ttl
  const payload = {
    iat: nowSec,
    exp,
    ver: String(env.ADMIN_TOKEN_VERSION || '1'),
    jti: randomHex(16),
  }
  const payloadB64 = bytesToBase64Url(encoder.encode(JSON.stringify(payload)))
  const sigBytes = await hmacSha256Bytes(getSessionSecret(adminPassword, env), payloadB64)
  return {
    token: `${payloadB64}.${bytesToBase64Url(sigBytes)}`,
    ttl,
    expiresAt: exp * 1000,
  }
}

export async function verifySessionToken(token, env = {}) {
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
  const providedSig = base64UrlToBytes(sigB64)
  const payloadBytes = base64UrlToBytes(payloadB64)
  if (!providedSig || !payloadBytes) {
    return { valid: false, status: 401, error: '认证凭证损坏，请重新登录' }
  }

  const expectedSig = await hmacSha256Bytes(getSessionSecret(adminPassword, env), payloadB64)
  if (!constantTimeByteEqual(providedSig, expectedSig)) {
    return { valid: false, status: 401, error: '认证失败，请重新登录' }
  }

  let payload
  try {
    payload = JSON.parse(decoder.decode(payloadBytes))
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

export async function verifySessionRequest(request, env = {}) {
  const adminPassword = typeof env.ADMIN_PASSWORD === 'string' ? env.ADMIN_PASSWORD : ''
  if (!adminPassword) {
    return { valid: false, status: 500, error: '服务端未配置管理员密钥' }
  }
  const cookies = parseCookies(request.headers.get('cookie'))
  const token = cookies[SESSION_COOKIE_NAME]
  return verifySessionToken(token, env)
}

export async function revokeSessionFromRequest(request, env = {}) {
  const cookies = parseCookies(request.headers.get('cookie'))
  const token = cookies[SESSION_COOKIE_NAME]
  if (!token) return
  const verification = await verifySessionToken(token, env)
  if (verification.valid && verification.payload?.jti) {
    const nowSec = Math.floor(Date.now() / 1000)
    pruneRevokedSessions(nowSec)
    revokedSessions.set(verification.payload.jti, verification.payload.exp)
  }
}

export async function onRequestOptions(context) {
  const { request, env = {} } = context
  const originCheck = validateSameOrigin(request, env)
  const headers = buildSecurityHeaders(originCheck.corsOrigin, 'GET, POST, OPTIONS')
  if (!originCheck.allowed) {
    return new Response(JSON.stringify({ success: false, error: '非法请求来源' }), { status: 403, headers })
  }
  return new Response(null, { status: 204, headers })
}

export async function onRequestGet(context) {
  const { request, env = {} } = context
  const originCheck = validateSameOrigin(request, env)
  const headers = buildSecurityHeaders(originCheck.corsOrigin, 'GET, POST, OPTIONS')

  if (!originCheck.allowed) {
    return new Response(JSON.stringify({ success: false, authenticated: false, error: '非法请求来源' }), {
      status: 403,
      headers,
    })
  }

  const session = await verifySessionRequest(request, env)
  if (!session.valid) {
    return new Response(
      JSON.stringify({ success: false, authenticated: false, error: session.error }),
      { status: session.status || 401, headers },
    )
  }

  return new Response(
    JSON.stringify({
      success: true,
      authenticated: true,
      expiresAt: session.payload.exp * 1000,
    }),
    { status: 200, headers },
  )
}

export async function onRequestPost(context) {
  const { request, env = {} } = context
  const originCheck = validateSameOrigin(request, env)
  const headers = buildSecurityHeaders(originCheck.corsOrigin, 'GET, POST, OPTIONS')

  if (!originCheck.allowed) {
    return new Response(JSON.stringify({ success: false, error: '非法请求来源' }), { status: 403, headers })
  }

  try {
    const adminPassword = typeof env.ADMIN_PASSWORD === 'string' ? env.ADMIN_PASSWORD : ''
    if (!adminPassword) {
      return new Response(
        JSON.stringify({ success: false, error: '服务端未配置管理员密钥' }),
        { status: 500, headers },
      )
    }

    const rate = checkRateLimit('verify', request, env)
    if (rate.limited) {
      return new Response(
        JSON.stringify({ success: false, error: '登录失败次数过多，请稍后再试' }),
        {
          status: 429,
          headers: { ...headers, 'Retry-After': String(rate.retryAfterSec) },
        },
      )
    }

    let body
    try {
      body = await request.json()
    } catch {
      return new Response(
        JSON.stringify({ success: false, error: '请求格式无效' }),
        { status: 400, headers },
      )
    }

    const password = typeof body?.password === 'string' ? body.password : ''
    const matched = password.length > 0 && (await constantTimeTextEqual(password, adminPassword))
    if (!matched) {
      recordRateLimitFailure('verify', request, env)
      return new Response(
        JSON.stringify({ success: false, error: '密钥错误，请重新输入' }),
        { status: 401, headers },
      )
    }

    clearRateLimitFailures('verify', request)
    const session = await createSessionToken(adminPassword, env)
    const cookie = buildSessionCookie(session.token, session.ttl, isHttpsRequest(request))

    return new Response(
      JSON.stringify({
        success: true,
        authenticated: true,
        expiresAt: session.expiresAt,
      }),
      {
        status: 200,
        headers: {
          ...headers,
          'Set-Cookie': cookie,
        },
      },
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message || '验证服务异常' }),
      { status: 500, headers },
    )
  }
}
