import {
  buildSecurityHeaders,
  checkRateLimit,
  clearRateLimitFailures,
  constantTimeTextEqual,
  recordRateLimitFailure,
  validateSameOrigin,
} from './verify.js'

export async function onRequestOptions(context) {
  const { request, env = {} } = context
  const originCheck = validateSameOrigin(request, env)
  const headers = buildSecurityHeaders(originCheck.corsOrigin, 'POST, OPTIONS')
  if (!originCheck.allowed) {
    return new Response(JSON.stringify({ valid: false, error: '非法请求来源' }), { status: 403, headers })
  }
  return new Response(null, { status: 204, headers })
}

export async function onRequestPost(context) {
  const { request, env = {} } = context
  const originCheck = validateSameOrigin(request, env)
  const headers = buildSecurityHeaders(originCheck.corsOrigin, 'POST, OPTIONS')

  if (!originCheck.allowed) {
    return new Response(JSON.stringify({ valid: false, error: '非法请求来源' }), { status: 403, headers })
  }

  try {
    const expectedLock =
      (typeof env.LOCK_PASSWORD === 'string' && env.LOCK_PASSWORD) ||
      (typeof env.ADMIN_PASSWORD === 'string' && env.ADMIN_PASSWORD) ||
      ''

    if (!expectedLock) {
      return new Response(
        JSON.stringify({ valid: false, error: '服务端未配置访问锁密钥' }),
        { status: 500, headers },
      )
    }

    const rate = checkRateLimit('verify-lock', request, env)
    if (rate.limited) {
      return new Response(
        JSON.stringify({ valid: false, error: '尝试次数过多，请稍后再试' }),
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
        JSON.stringify({ valid: false, error: '请求格式无效' }),
        { status: 400, headers },
      )
    }

    const password = typeof body?.password === 'string' ? body.password : ''
    const matched = password.length > 0 && (await constantTimeTextEqual(password, expectedLock))
    if (!matched) {
      recordRateLimitFailure('verify-lock', request, env)
      return new Response(
        JSON.stringify({ valid: false, error: '锁屏密码错误' }),
        { status: 401, headers },
      )
    }

    clearRateLimitFailures('verify-lock', request)
    return new Response(JSON.stringify({ valid: true }), { status: 200, headers })
  } catch (error) {
    return new Response(
      JSON.stringify({ valid: false, error: error.message || '验证服务异常' }),
      { status: 500, headers },
    )
  }
}
