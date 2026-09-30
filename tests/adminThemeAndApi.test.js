import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

test('base.css must define complete admin & workspace tokens for light and dark modes', () => {
  const baseCssPath = path.join(rootDir, 'src', 'assets', 'base.css')
  const css = fs.readFileSync(baseCssPath, 'utf8')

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

  for (const token of expectedTokens) {
    assert.ok(css.includes(token), `base.css should declare token ${token}`)
  }

  // Ensure both light and dark blocks have these declarations
  const darkBlockMatch = css.match(/\.dark\s*\{([\s\S]*?)\}/)
  assert.ok(darkBlockMatch, '.dark rule block should exist in base.css')
  assert.ok(darkBlockMatch[1].includes('--surface: #111827'), 'Dark mode should declare dark surface')
  assert.ok(css.includes('--surface: #ffffff'), 'Light mode should declare white surface')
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
