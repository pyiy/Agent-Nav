import {
  applySecurityHeaders,
  buildClearSessionCookie,
  isHttpsRequest,
  revokeSessionFromRequest,
  validateSameOrigin,
} from './verify.js'

export default async function handler(req, res) {
  const originCheck = validateSameOrigin(req, process.env)
  applySecurityHeaders(res, originCheck.corsOrigin, 'POST, OPTIONS')

  if (!originCheck.allowed) {
    return res.status(403).json({ success: false, error: '非法请求来源' })
  }

  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ success: false, error: 'Method not allowed' })

  revokeSessionFromRequest(req, process.env)
  res.setHeader('Set-Cookie', buildClearSessionCookie(isHttpsRequest(req)))
  return res.status(200).json({ success: true })
}
