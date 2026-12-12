import test from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const rootDir = path.resolve(import.meta.dirname, '..')
const load = (rel) => import(pathToFileURL(path.join(rootDir, rel)).href)

const ADMIN_PASSWORD = 'parity-test-secret'
process.env.ADMIN_PASSWORD = ADMIN_PASSWORD
process.env.ADMIN_SESSION_SECRET = 'parity-test-session'
delete process.env.ALLOWED_ORIGINS

const ENV = { ADMIN_PASSWORD, ADMIN_SESSION_SECRET: 'parity-test-session' }

function createNodeReq({ method = 'GET', headers = {}, body, url = '/' } = {}) {
  return {
    method,
    url,
    headers: Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])),
    body,
    socket: { encrypted: false },
  }
}

function createNodeRes() {
  const headerStore = new Map()
  const res = {
    statusCode: 200,
    headersSent: false,
    writableEnded: false,
    body: null,
    setHeader(key, value) {
      headerStore.set(key.toLowerCase(), String(value))
    },
    getHeader(key) {
      return headerStore.get(key.toLowerCase())
    },
    status(code) {
      res.statusCode = code
      return res
    },
    json(payload) {
      res.body = payload
      res.headersSent = true
      res.writableEnded = true
      return res
    },
    end() {
      res.headersSent = true
      res.writableEnded = true
      return res
    },
  }
  return { res, headers: headerStore }
}

async function callNode(handler, request) {
  const { res, headers } = createNodeRes()
  await handler(createNodeReq(request), res)
  return { status: res.statusCode, body: res.body, headers }
}

async function callEdge(handlers, { method = 'GET', headers = {}, body } = {}) {
  const request = new Request('https://agent.hiing.net/api/verify', {
    method,
    headers: new Headers(headers),
    ...(body === undefined || method === 'GET' ? {} : { body }),
  })
  const response = await handlers[method]({ request, env: ENV })
  const text = await response.text()
  return { status: response.status, body: text ? JSON.parse(text) : null, headers: response.headers }
}

async function resetBoth() {
  const nodeApi = await load('api/verify.js')
  const edgeApi = await load('functions/api/verify.js')
  nodeApi.resetAuthStateForTests()
  edgeApi.resetAuthStateForTests()
  return { node: nodeApi.default, edge: { GET: edgeApi.onRequestGet, POST: edgeApi.onRequestPost } }
}

// The two deployment targets (Node/Vercel via api/, Cloudflare Pages via functions/)
// each carry their own runtime-specific implementation. These tests do not assert a
// shared codebase - they assert the same observable contract, so a fix applied to one
// side cannot silently drift away from the other.
test('parity: unauthenticated GET returns the same 401 shape on both runtimes', async () => {
  const { node, edge } = await resetBoth()
  const nodeResult = await callNode(node, { method: 'GET' })
  const edgeResult = await callEdge(edge, { method: 'GET' })

  assert.equal(nodeResult.status, 401)
  assert.equal(edgeResult.status, 401)
  assert.deepEqual(Object.keys(nodeResult.body).sort(), Object.keys(edgeResult.body).sort())
  assert.equal(nodeResult.body.authenticated, false)
  assert.equal(edgeResult.body.authenticated, false)
  assert.equal(nodeResult.body.error, edgeResult.body.error)
})

test('parity: missing server password fails closed with 500 on both runtimes', async () => {
  const nodeApi = await load('api/verify.js')
  const edgeApi = await load('functions/api/verify.js')
  const original = process.env.ADMIN_PASSWORD
  delete process.env.ADMIN_PASSWORD
  try {
    const nodeResult = await callNode(nodeApi.default, { method: 'POST', body: JSON.stringify({ password: 'x' }) })
    const request = new Request('https://agent.hiing.net/api/verify', {
      method: 'POST',
      headers: new Headers({ 'content-type': 'application/json' }),
      body: JSON.stringify({ password: 'x' }),
    })
    const response = await edgeApi.onRequestPost({ request, env: {} })
    assert.equal(nodeResult.status, 500)
    assert.equal(response.status, 500)
    assert.equal(nodeResult.body.success, false)
  } finally {
    process.env.ADMIN_PASSWORD = original
  }
})

test('parity: wrong password is rejected and right password opens a session on both runtimes', async () => {
  const { node, edge } = await resetBoth()

  const nodeBad = await callNode(node, { method: 'POST', body: JSON.stringify({ password: 'wrong' }) })
  const edgeBad = await callEdge(edge, { method: 'POST', body: JSON.stringify({ password: 'wrong' }) })
  assert.equal(nodeBad.status, 401)
  assert.equal(edgeBad.status, 401)
  assert.equal(nodeBad.body.error, edgeBad.body.error)

  await resetBoth()
  const nodeOk = await callNode(node, { method: 'POST', body: JSON.stringify({ password: ADMIN_PASSWORD }) })
  const edgeOk = await callEdge(edge, { method: 'POST', body: JSON.stringify({ password: ADMIN_PASSWORD }) })
  assert.equal(nodeOk.status, 200)
  assert.equal(edgeOk.status, 200)
  assert.equal(nodeOk.body.authenticated, true)
  assert.equal(edgeOk.body.authenticated, true)

  const nodeCookie = nodeOk.headers.get('set-cookie') || ''
  const edgeCookie = edgeOk.headers.get('set-cookie') || ''
  for (const cookie of [nodeCookie, edgeCookie]) {
    assert.match(cookie, /agent_nav_admin_session=/)
    assert.match(cookie, /HttpOnly/)
    assert.match(cookie, /SameSite=Lax/)
  }
})

test('parity: cross-site requests are rejected with 403 before any auth work', async () => {
  const { node, edge } = await resetBoth()
  const headers = { 'sec-fetch-site': 'cross-site' }
  const nodeResult = await callNode(node, { method: 'GET', headers })
  const edgeResult = await callEdge(edge, { method: 'GET', headers })

  assert.equal(nodeResult.status, 403)
  assert.equal(edgeResult.status, 403)
  assert.equal(nodeResult.body.error, edgeResult.body.error)
})

test('parity: unauthenticated github proxy calls must fail with 401, not a config hint', async () => {
  const nodeApi = await load('api/github.js')
  const edgeApi = await load('functions/api/github.js')
  const body = JSON.stringify({ action: 'getFile', path: 'public/logo.png' })

  const nodeResult = await callNode(nodeApi.default, { method: 'POST', body })
  const edgeResponse = await edgeApi.onRequestPost({
    request: new Request('https://agent.hiing.net/api/github', {
      method: 'POST',
      headers: new Headers({ 'content-type': 'application/json' }),
      body,
    }),
    env: { ...ENV, GITHUB_TOKEN: '' },
  })

  // Order matters: authenticate first, then report deployment misconfiguration.
  // Otherwise an anonymous caller can probe whether GITHUB_TOKEN exists.
  assert.equal(nodeResult.status, 401)
  assert.equal(edgeResponse.status, 401)
  assert.doesNotMatch(nodeResult.body.error, /GITHUB_TOKEN/)
})

test('dev bridge mounts the real api/ handler instead of a private copy', async () => {
  const { createDevApiMiddleware } = await load('build/dev-api-middleware.js')
  const loaded = []
  const middleware = createDevApiMiddleware({
    rootDir,
    loadHandler: async (route) => {
      loaded.push(route)
      return (await load(`api/${route}.js`)).default
    },
  })

  const { res } = createNodeRes()
  let forwarded = false
  await middleware(
    createNodeReq({ method: 'GET', url: '/api/verify' }),
    res,
    () => { forwarded = true },
  )

  assert.equal(forwarded, false, 'middleware must own known /api routes')
  assert.deepEqual(loaded, ['verify'], 'middleware must delegate to api/verify.js')
  assert.equal(res.statusCode, 401)
  assert.equal(res.body.authenticated, false)
})

test('dev bridge ignores unknown paths and non-api traffic', async () => {
  const { createDevApiMiddleware } = await load('build/dev-api-middleware.js')
  const middleware = createDevApiMiddleware({ rootDir })
  for (const url of ['/', '/product/agents/foo', '/api/unknown']) {
    let forwarded = false
    const { res } = createNodeRes()
    await middleware(createNodeReq({ method: 'GET', url }), res, () => { forwarded = true })
    assert.equal(forwarded, true, `${url} should fall through to vite`)
  }
})
