import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

test('base.css must expose admin & workspace tokens that resolve differently in light and dark modes', () => {
  const baseCssPath = path.join(rootDir, 'src', 'assets', 'base.css')
  const css = fs.readFileSync(baseCssPath, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')

  const expectedTokens = [
    '--bg',
    '--surface',
    '--surface-border',
    '--text-main',
    '--text-muted',
    '--primary',
    '--surface-subtle',
    '--surface-hover',
    '--input-bg',
    '--tag-bg',
    '--tag-text',
  ]

  // base.css 里 :root 分了多段（primitive / semantic / 版式令牌），要合并后再查。
  const readBlock = (selector) => {
    const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const matches = [...css.matchAll(new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`, 'g'))]
    assert.ok(matches.length > 0, `${selector} rule block should exist in base.css`)
    const tokens = new Map()
    for (const match of matches) {
      for (const decl of match[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
        tokens.set(decl[1], decl[2].trim())
      }
    }
    return tokens
  }

  const rootTokens = readBlock(':root')
  const darkTokens = readBlock('.dark')

  for (const token of expectedTokens) {
    assert.ok(rootTokens.has(token), `base.css should declare ${token} in :root`)

    // 只要值是对语义色的别名，就必须保证该语义色在深色下确实换了一档，
    // 否则“深浅两套主题”只是名义上的。这里断言行为，不锁死具体色值。
    const alias = rootTokens.get(token).match(/var\((--[\w-]+)\)/)
    if (!alias) continue
    const semantic = alias[1]
    assert.ok(rootTokens.has(semantic), `${token} aliases unknown token ${semantic}`)
    assert.ok(darkTokens.has(semantic), `${semantic} should be redefined in .dark`)
    assert.notEqual(
      rootTokens.get(semantic),
      darkTokens.get(semantic),
      `${semantic} should differ between light and dark`,
    )
  }
})

test('AdminView.vue must have self-contained light and dark mode definitions and session invalidation on 401', () => {
  const adminViewPath = path.join(rootDir, 'src', 'views', 'AdminView.vue')
  const content = fs.readFileSync(adminViewPath, 'utf8')

  assert.ok(content.includes('.shadcn-admin-root'), 'AdminView.vue must declare .shadcn-admin-root')
  assert.ok(content.includes('.shadcn-admin-root.dark'), 'AdminView.vue must declare .shadcn-admin-root.dark')
  assert.ok(content.includes('clearAuthToken()'), 'AdminView.vue must clearAuthToken on auth failure')
  assert.ok(content.includes('isAuthenticated.value = false'), 'AdminView.vue must reset isAuthenticated on auth failure')
})

test('useGitHubAPI.js must support workflow dispatch and clear token on 401', () => {
  const apiPath = path.join(rootDir, 'src', 'apis', 'useGitHubAPI.js')
  const content = fs.readFileSync(apiPath, 'utf8')

  assert.ok(content.includes('triggerWorkflowDispatch'), 'useGitHubAPI.js must provide triggerWorkflowDispatch')
  assert.ok(content.includes('clearAuthToken()'), 'useGitHubAPI.js must clearAuthToken on 401 error')
})

test('Cloudflare Pages Functions and Vercel API must support dispatchWorkflow action', () => {
  const cfApiPath = path.join(rootDir, 'functions', 'api', 'github.js')
  const cfContent = fs.readFileSync(cfApiPath, 'utf8')
  assert.ok(cfContent.includes('dispatchWorkflow'), 'functions/api/github.js must implement dispatchWorkflow action')

  const vercelApiPath = path.join(rootDir, 'api', 'github.js')
  const vercelContent = fs.readFileSync(vercelApiPath, 'utf8')
  assert.ok(vercelContent.includes('dispatchWorkflow'), 'api/github.js must implement dispatchWorkflow action')
})
