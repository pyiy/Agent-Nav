/**
 * Local dev API bridge.
 *
 * The dev server used to carry its own 760-line reimplementation of the whole API
 * surface (sessions, rate limiting, path allowlist, GitHub proxy). That was a fourth
 * copy that could drift from production without any test noticing. Instead we mount
 * the real Vercel-style handlers from api/ and give the Node response object the two
 * Express-style helpers they expect (`res.status()` / `res.json()`).
 */
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const API_ROUTES = new Set(['verify', 'logout', 'verify-lock', 'github', 'repository-update'])

function attachResponseHelpers(res) {
  if (typeof res.status !== 'function') {
    res.status = (code) => {
      res.statusCode = code
      return res
    }
  }
  if (typeof res.json !== 'function') {
    res.json = (payload) => {
      if (!res.headersSent) {
        if (!res.getHeader('Content-Type')) res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(payload))
      }
      return res
    }
  }
}

export function createDevApiMiddleware(options = {}) {
  const rootDir = options.rootDir || process.cwd()
  const loadHandler = options.loadHandler || (async (route) => {
    const module = await import(pathToFileURL(path.join(rootDir, 'api', `${route}.js`)).href)
    return module.default
  })

  return async function devApiMiddleware(req, res, next) {
    let pathname = ''
    try {
      pathname = new URL(req.url || '/', 'http://127.0.0.1').pathname
    } catch {
      return next()
    }

    const route = pathname.startsWith('/api/') ? pathname.slice('/api/'.length).replace(/\/+$/, '') : ''
    if (!API_ROUTES.has(route)) return next()

    attachResponseHelpers(res)

    try {
      const handler = await loadHandler(route)
      if (typeof handler !== 'function') {
        throw new Error(`api/${route}.js 缺少 default 导出`)
      }
      await handler(req, res)
      if (!res.writableEnded && !res.headersSent) res.end()
    } catch (error) {
      if (!res.headersSent) {
        res.statusCode = 500
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ success: false, error: error.message || '本地开发 API 异常' }))
      }
    }
  }
}

export function devApiPlugin() {
  return {
    name: 'local-dev-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(createDevApiMiddleware())
    },
  }
}
