import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const load = (rel) => import(pathToFileURL(path.join(rootDir, rel)).href)

function createRes() {
  return {
    statusCode: 200,
    headers: {},
    body: undefined,
    setHeader(name, value) {
      this.headers[name.toLowerCase()] = value
    },
    getHeader(name) {
      return this.headers[name.toLowerCase()]
    },
    status(code) {
      this.statusCode = code
      return this
    },
    json(data) {
      this.body = data
      return this
    },
    end() {
      return this
    },
  }
}

function createReq({ method = 'GET', headers = {}, body, query = {} } = {}) {
  const req = { method, headers: { host: 'localhost', ...headers }, query }
  if (body !== undefined) req.body = body
  return req
}

const ENV_KEYS = [
  'ADMIN_PASSWORD',
  'ADMIN_SESSION_SECRET',
  'ADMIN_TOKEN_VERSION',
  'ADMIN_SESSION_TTL_SECONDS',
  'LOCK_PASSWORD',
  'GITHUB_TOKEN',
  'GITHUB_OWNER',
  'GITHUB_REPO',
  'GITHUB_BRANCH',
  'RATE_LIMIT_MAX_ATTEMPTS',
  'RATE_LIMIT_MAX_GLOBAL',
  'RATE_LIMIT_WINDOW_MS',
  'ALLOWED_ORIGINS',
]

async function withEnv(values, fn) {
  const saved = {}
  for (const key of ENV_KEYS) saved[key] = process.env[key]
  for (const key of ENV_KEYS) delete process.env[key]
  for (const [key, value] of Object.entries(values)) {
    if (value !== undefined) process.env[key] = value
  }
  try {
    await fn()
  } finally {
    for (const key of ENV_KEYS) {
      if (saved[key] === undefined) delete process.env[key]
      else process.env[key] = saved[key]
    }
  }
}

const ADMIN_PW = 'correct-horse-battery-staple'
const baseEnv = { ADMIN_PASSWORD: ADMIN_PW, ADMIN_SESSION_SECRET: 'unit-test-secret' }

test('未授权 GET /api/verify 返回 401 且 authenticated=false', async () => {
  const { default: handler, resetAuthStateForTests } = await load('api/verify.js')
  resetAuthStateForTests()
  await withEnv(baseEnv, async () => {
    const res = createRes()
    await handler(createReq(), res)
    assert.equal(res.statusCode, 401)
    assert.equal(res.body.authenticated, false)
    assert.equal(res.body.success, false)
  })
})

test('跨站请求（sec-fetch-site: cross-site）被 403 拒绝', async () => {
  const verify = await load('api/verify.js')
  const logout = await load('api/logout.js')
  verify.resetAuthStateForTests()
  await withEnv(baseEnv, async () => {
    for (const handler of [verify.default, logout.default]) {
      const res = createRes()
      await handler(createReq({ headers: { 'sec-fetch-site': 'cross-site' } }), res)
      assert.equal(res.statusCode, 403)
      assert.equal(res.body.success, false)
    }
  })
})

test('伪造、损坏、过期与已注销 Cookie 均返回 401', async () => {
  const verify = await load('api/verify.js')
  verify.resetAuthStateForTests()
  await withEnv(baseEnv, async () => {
    const { verifySessionToken, createSessionToken, revokeSessionFromRequest } = verify

    assert.equal(verifySessionToken('forged.token', baseEnv).status, 401)
    assert.equal(verifySessionToken('a!b.c!d', baseEnv).status, 401)

    const valid = createSessionToken(ADMIN_PW, baseEnv)
    assert.equal(verifySessionToken(valid.token, baseEnv).valid, true)

    const nowSec = Math.floor(Date.now() / 1000)
    const payload = Buffer.from(
      JSON.stringify({ iat: nowSec - 1000, exp: nowSec - 10, ver: '1', jti: 'expired-jti' }),
    ).toString('base64url')
    const { createHmac } = await import('node:crypto')
    const sig = createHmac('sha256', `${ADMIN_PW}:${baseEnv.ADMIN_SESSION_SECRET}`)
      .update(payload)
      .digest('base64url')
    assert.equal(verifySessionToken(`${payload}.${sig}`, baseEnv).status, 401)

    revokeSessionFromRequest(
      createReq({ headers: { cookie: `agent_nav_admin_session=${valid.token}` } }),
      baseEnv,
    )
    assert.equal(verifySessionToken(valid.token, baseEnv).status, 401)
  })
})

test('错误密码返回 401，超过阈值后返回 429', async () => {
  const { default: handler, resetAuthStateForTests } = await load('api/verify.js')
  resetAuthStateForTests()
  await withEnv({ ...baseEnv, RATE_LIMIT_MAX_ATTEMPTS: '2', RATE_LIMIT_MAX_GLOBAL: '100' }, async () => {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const res = createRes()
      await handler(createReq({ method: 'POST', body: { password: 'wrong-password' } }), res)
      assert.equal(res.statusCode, 401)
    }
    const res = createRes()
    await handler(createReq({ method: 'POST', body: { password: 'wrong-password' } }), res)
    assert.equal(res.statusCode, 429)
    assert.ok(res.getHeader('Retry-After'))
  })
})

test('logout 撤销会话并下发清除 Cookie，原 Cookie 随即失效', async () => {
  const verify = await load('api/verify.js')
  const logout = await load('api/logout.js')
  verify.resetAuthStateForTests()
  await withEnv(baseEnv, async () => {
    const { token } = verify.createSessionToken(ADMIN_PW, baseEnv)
    const cookie = `agent_nav_admin_session=${token}`
    assert.equal(verify.verifySessionToken(token, baseEnv).valid, true)

    const logoutRes = createRes()
    await logout.default(createReq({ method: 'POST', headers: { cookie } }), logoutRes)
    assert.equal(logoutRes.statusCode, 200)
    assert.match(logoutRes.getHeader('set-cookie'), /Max-Age=0/)
    assert.equal(verify.verifySessionToken(token, baseEnv).status, 401)
  })
})

test('verify-lock：未配置密钥 500、错误密码 401、限流 429、正确密码 200', async () => {
  const { default: handler } = await load('api/verify-lock.js')
  const { resetAuthStateForTests } = await load('api/verify.js')
  resetAuthStateForTests()

  await withEnv({ ADMIN_SESSION_SECRET: 'unit-test-secret' }, async () => {
    const res = createRes()
    await handler(createReq({ method: 'POST', body: { password: 'anything' } }), res)
    assert.equal(res.statusCode, 500)
  })

  await withEnv(
    { ...baseEnv, LOCK_PASSWORD: 'lock-pw', RATE_LIMIT_MAX_ATTEMPTS: '2', RATE_LIMIT_MAX_GLOBAL: '100' },
    async () => {
      resetAuthStateForTests()
      for (let attempt = 0; attempt < 2; attempt += 1) {
        const res = createRes()
        await handler(createReq({ method: 'POST', body: { password: 'wrong' } }), res)
        assert.equal(res.statusCode, 401)
      }
      const limited = createRes()
      await handler(createReq({ method: 'POST', body: { password: 'wrong' } }), limited)
      assert.equal(limited.statusCode, 429)

      resetAuthStateForTests()
      const ok = createRes()
      await handler(createReq({ method: 'POST', body: { password: 'lock-pw' } }), ok)
      assert.equal(ok.statusCode, 200)
      assert.equal(ok.body.valid, true)
    },
  )
})

test('github handler：未登录 401，禁止覆盖仓库配置 403', async () => {
  const verify = await load('api/verify.js')
  const github = await load('api/github.js')
  verify.resetAuthStateForTests()
  await withEnv(
    {
      ...baseEnv,
      GITHUB_TOKEN: 'unit-test-token',
      GITHUB_OWNER: 'owner',
      GITHUB_REPO: 'repo',
      GITHUB_BRANCH: 'master',
    },
    async () => {
      const unauth = createRes()
      await github.default(createReq({ method: 'POST', body: { action: 'verifyConnection' } }), unauth)
      assert.equal(unauth.statusCode, 401)

      const { token } = verify.createSessionToken(ADMIN_PW, baseEnv)
      const cookie = `agent_nav_admin_session=${token}`
      const override = createRes()
      await github.default(
        createReq({
          method: 'POST',
          headers: { cookie },
          body: { action: 'verifyConnection', owner: 'evil', repo: 'evil', branch: 'evil' },
        }),
        override,
      )
      assert.equal(override.statusCode, 403)
    },
  )
})

test('normalizeAndValidatePath 拒绝越权与路径穿越（403）', async () => {
  const { normalizeAndValidatePath } = await load('api/github.js')
  const malicious = [
    'src/mock/user_data/../secret.js',
    'src/mock/user_data/..%2fsecret.js',
    '/src/mock/user_data/pyiy_agent_nav.js',
    'src\\mock\\user_data\\pyiy_agent_nav.js',
    'src/mock/user_data/pyiy_agent_nav.js/',
    'src/mock/user_data/./pyiy_agent_nav.js',
    'C:/src/mock/user_data/pyiy_agent_nav.js',
    'public/secret.txt',
  ]
  for (const rawPath of malicious) {
    assert.throws(
      () => normalizeAndValidatePath(rawPath, 'getFile'),
      (error) => error.status === 403,
      `应拒绝路径: ${rawPath}`,
    )
  }
  assert.equal(
    normalizeAndValidatePath('src/mock/user_data/pyiy_agent_nav.js', 'updateFile'),
    'src/mock/user_data/pyiy_agent_nav.js',
  )
})

test('repository-update：非法仓库格式 400、未收录仓库 403', async () => {
  const { default: handler, resetRepositoryCacheForTests } = await load('api/repository-update.js')
  resetRepositoryCacheForTests()

  const invalid = createRes()
  await handler(createReq({ query: { repo: '../../etc/passwd' } }), invalid)
  assert.equal(invalid.statusCode, 400)

  const notAllowed = createRes()
  await handler(createReq({ query: { repo: 'totally/unlisted-repo' } }), notAllowed)
  assert.equal(notAllowed.statusCode, 403)
})

test('私有仓返回 404（real handler + 模拟 GitHub 响应）', async () => {
  const { default: handler, resetRepositoryCacheForTests } = await load('api/repository-update.js')
  resetRepositoryCacheForTests()

  const originalFetch = globalThis.fetch
  globalThis.fetch = async () => ({
    ok: true,
    status: 200,
    json: async () => ({ private: true, full_name: 'bytedance/deer-flow' }),
  })
  try {
    const res = createRes()
    await handler(createReq({ query: { repo: 'bytedance/deer-flow' } }), res)
    assert.equal(res.statusCode, 404)
    assert.equal(res.body.success, false)
    assert.match(res.body.error, /不存在或不可访问/)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('导入 Schema 拒绝非法备份（导入校验）', async () => {
  const { validateNavigationImportPayload } = await load('src/apis/useGitHubAPI.js')
  assert.throws(() => validateNavigationImportPayload(null), /备份文件/)
  assert.throws(() => validateNavigationImportPayload({ categories: [] }), /categories/)
  assert.throws(
    () => validateNavigationImportPayload({ categories: [{ id: '../bad', name: 'x', sites: [] }] }),
    /ID/,
  )
  assert.throws(
    () => validateNavigationImportPayload({ search: 'evil-engine', categories: [{ id: 'ok', name: 'x', sites: [] }] }),
    /搜索引擎/,
  )
  const valid = validateNavigationImportPayload({
    title: '测试',
    search: 'bing',
    categories: [{ id: 'agent', name: '常用', sites: [] }],
  })
  assert.equal(valid.categories[0].id, 'agent')
})

test('409 基线 SHA 冲突防护在保存前拦截（源码校验）', async () => {
  const source = await readFile(path.join(rootDir, 'src/apis/useGitHubAPI.js'), 'utf8')
  assert.match(source, /baselineSha/)
  assert.match(source, /currentFile\.sha !== baselineSha/)
  assert.match(source, /409/)
  assert.match(source, /forceOverwrite/)
})
