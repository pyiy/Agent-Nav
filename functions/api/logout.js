import {
  buildClearSessionCookie,
  buildSecurityHeaders,
  isHttpsRequest,
  revokeSessionFromRequest,
  validateSameOrigin,
} from './verify.js'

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
    return new Response(JSON.stringify({ success: false, error: '非法请求来源' }), { status: 403, headers })
  }

  await revokeSessionFromRequest(request, env)
  const clearCookie = buildClearSessionCookie(isHttpsRequest(request))

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: {
      ...headers,
      'Set-Cookie': clearCookie,
    },
  })
}
