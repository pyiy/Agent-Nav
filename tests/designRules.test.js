import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

test('design.md must exist and contain core sections from Vercel specification', () => {
  const designMdPath = path.join(rootDir, 'design.md')
  assert.ok(fs.existsSync(designMdPath), 'design.md should exist in project root')

  const content = fs.readFileSync(designMdPath, 'utf8')
  assert.ok(content.includes('核心优先级原则'), 'design.md must specify Priority Order')
  assert.ok(content.includes('两速阅读动线设计'), 'design.md must specify Two Reading Speeds')
  assert.ok(content.includes('标准公共类名基座'), 'design.md must document Public CSS Primitives API')
  assert.ok(content.includes('严禁 AI 默认套路清单'), 'design.md must document Anti-AI Slop Blacklist')
})

test('base.css must define standard design tokens and primitives', () => {
  const baseCssPath = path.join(rootDir, 'src', 'assets', 'base.css')
  assert.ok(fs.existsSync(baseCssPath), 'src/assets/base.css should exist')

  const css = fs.readFileSync(baseCssPath, 'utf8')
  const tokens = [
    '--color-background',
    '--color-background-soft',
    '--color-border',
    '--color-heading',
    '--color-text',
    '--color-text-body',
    '--color-accent',
  ]
  for (const token of tokens) {
    assert.ok(css.includes(token), `base.css should define ${token}`)
  }

  const primitives = [
    '.nav-card-shell',
    '.cli-command-capsule',
    '.tag-pill',
    '.data-table-evidence',
    '.view-mode-toggle',
  ]
  for (const prim of primitives) {
    assert.ok(css.includes(prim), `base.css should declare primitive ${prim}`)
  }
})
