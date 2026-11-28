import {
  applySecurityHeaders,
  checkRateLimit,
  clearRateLimitFailures,
  constantTimeTextEqual,
  readJsonBody,
  recordRateLimitFailure,
  validateSameOrigin,
} from './verify.js'

export default async function handler(req, res) {
  const originCheck = validateSameOrigin(req, process.env)
  applySecurityHeaders(res, originCheck.corsOrigin, 'POST, OPTIONS')

  if (!originCheck.allowed) {
    return res.status(403).json({ valid: false, error: '非法请求来源' })
  }

  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ valid: false, error: 'Method not allowed' })

  try {
    const expectedLock =
      (typeof process.env.LOCK_PASSWORD === 'string' && process.env.LOCK_PASSWORD) ||
      (typeof process.env.ADMIN_PASSWORD === 'string' && process.env.ADMIN_PASSWORD) ||
      ''

    if (!expectedLock) {
      return res.status(500).json({ valid: false, error: '服务端未配置访问锁密钥' })
    }

    const rate = checkRateLimit('verify-lock', req, process.env)
    if (rate.limited) {
      res.setHeader('Retry-After', String(rate.retryAfterSec))
      return res.status(429).json({ valid: false, error: '尝试次数过多，请稍后再试' })
    }

    let body
    try {
      body = await readJsonBody(req)
    } catch {
      return res.status(400).json({ valid: false, error: '请求格式无效' })
    }

    const password = typeof body?.password === 'string' ? body.password : ''
    if (!password || !constantTimeTextEqual(password, expectedLock)) {
      recordRateLimitFailure('verify-lock', req, process.env)
      return res.status(401).json({ valid: false, error: '锁屏密码错误' })
    }

    clearRateLimitFailures('verify-lock', req)
    return res.status(200).json({ valid: true })
  } catch (error) {
    return res.status(500).json({ valid: false, error: error.message || '验证服务异常' })
  }
}
