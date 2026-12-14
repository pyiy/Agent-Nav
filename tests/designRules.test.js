import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { collectDesignViolations, findSelfReferencingVarViolations, findStyleFunctionColorViolations, findStyleScaleLiterals } from '../scripts/designRulesUtils.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

test('design.md must follow the google-labs-code/design.md section order', () => {
  const content = fs.readFileSync(path.join(rootDir, 'design.md'), 'utf8')
  const headings = [...content.matchAll(/^## (.+)$/gm)].map((m) => m[1])
  assert.deepEqual(headings, [
    'Overview',
    'Colors',
    'Typography',
    'Layout',
    'Elevation & Depth',
    'Shapes',
    'Motion & Micro-interaction',
    'Voice & Content Strategy',
    'Components',
    "Do's and Don'ts",
  ])
  assert.ok(content.includes('两速阅读'), 'design.md must specify Two Reading Speeds')
  assert.ok(content.includes('.nav-card-shell'), 'design.md must document the public CSS primitives')
})

test('design.md color tokens must stay in sync with base.css', () => {
  const content = fs.readFileSync(path.join(rootDir, 'design.md'), 'utf8')
  const baseCss = fs.readFileSync(path.join(rootDir, 'src', 'assets', 'base.css'), 'utf8').toLowerCase()
  const colorsBlock = content.match(/```yaml\ncolors:\n([\s\S]*?)```/)
  assert.ok(colorsBlock, 'design.md must define a colors token block')

  const hexTokens = [...colorsBlock[1].matchAll(/#[0-9A-Fa-f]{6}\b/g)].map((m) => m[0].toLowerCase())
  const missing = [...new Set(hexTokens)].filter((hex) => !baseCss.includes(hex))
  assert.ok(missing.length === 0, `colors defined in design.md but absent from base.css: ${missing.join(', ')}`)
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

  const adminViewPath = path.join(rootDir, 'src', 'views', 'AdminView.vue')
  assert.ok(fs.existsSync(adminViewPath), 'src/views/AdminView.vue should exist')

  const adminView = fs.readFileSync(adminViewPath, 'utf8')
  const sharedTokens = [
    '--color-success',
    '--color-success-bg',
    '--color-success-border',
    '--color-warning',
    '--color-warning-bg',
    '--color-warning-border',
    '--color-danger',
    '--color-danger-bg',
    '--color-danger-border',
    '--color-on-primary',
    '--shadow-card',
    '--shadow-elevated',
    '--overlay-backdrop',
  ]

  for (const token of sharedTokens) {
    assert.ok(css.includes(token), `base.css should define shared token ${token}`)
    assert.ok(adminView.includes(token), `AdminView.vue should define shared token ${token}`)
  }
})

test('Vue style blocks must use design tokens instead of hardcoded hex colors', () => {
  const { styleHex } = collectDesignViolations(rootDir)

  const details = styleHex
    .map(({ file, line, hex }) => `${file}:${line} #${hex}`)
    .join('\n')

  assert.deepEqual(styleHex, [], `hardcoded hex colors found in Vue style blocks:\n${details}`)
})

test('Vue style blocks must not use chromatic function color literals', () => {
  const { styleFunctionColors } = collectDesignViolations(rootDir)

  const details = styleFunctionColors
    .map(({ file, line, color }) => `${file}:${line} ${color}`)
    .join('\n')

  assert.deepEqual(styleFunctionColors, [], `chromatic color literals must reference design tokens:\n${details}`)
})

test('neutral shadows are allowed but chromatic literals are flagged', () => {
  const source = [
    '<style scoped>',
    '.a { box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08); }',
    '.b { color: color-mix(in srgb, var(--color-accent) 10%, transparent); }',
    '.c { background: rgba(30, 102, 209, 0.1); }',
    '.d { background: hsl(10 80% 50%); }',
    '</style>',
  ].join('\n')

  assert.deepEqual(findStyleFunctionColorViolations(source), [
    { line: 4, color: 'rgba(30, 102, 209, 0.1)' },
    { line: 5, color: 'hsl(10 80% 50%)' },
  ])
})

test('self-referencing custom properties are flagged, longer names are not', () => {
  const source = [
    '<style scoped>',
    '.a { --primary: var(--primary); --tag-text: var( --tag-text, #000 ); }',
    '.b { --color-success: var(--color-success-light); }',
    '</style>',
  ].join('\n')

  assert.deepEqual(findSelfReferencingVarViolations(source), [
    { line: 2, name: '--primary' },
    { line: 2, name: '--tag-text' },
  ])
})

test('Vue style blocks must not contain self-referencing custom properties', () => {
  const { selfReferencingVars } = collectDesignViolations(rootDir)

  const details = selfReferencingVars
    .map(({ file, line, name }) => `${file}:${line} ${name}`)
    .join('\n')

  assert.deepEqual(selfReferencingVars, [], `custom properties referencing themselves:\n${details}`)
})

test('icon-only buttons must expose aria-label or title', () => {
  const { iconButtons } = collectDesignViolations(rootDir)

  const details = iconButtons
    .map(({ file, line, snippet }) => `${file}:${line} ${snippet}`)
    .join('\n')

  assert.deepEqual(iconButtons, [], `icon-only buttons missing accessible names:\n${details}`)
})

test('off-scale font sizes, radii and durations are flagged while token references pass', () => {
  const source = [
    '<style scoped>',
    '.a { font-size: 12.5px; border-radius: 6px; transition: all 0.15s ease; }',
    '.b { font-size: var(--text-label-sm); border-radius: var(--radius-md); transition: color var(--duration-feedback) ease-out; }',
    '.c { font-size: 100%; border-radius: 50%; transition: none; animation: spin 1s linear infinite; }',
    '</style>',
  ].join('\n')

  assert.deepEqual(findStyleScaleLiterals(source), [
    { line: 2, kind: 'font-size', value: '12.5px' },
    { line: 2, kind: 'border-radius', value: '6px' },
    { line: 2, kind: 'duration', value: 'all 0.15s ease' },
    { line: 4, kind: 'duration', value: 'spin 1s linear infinite' },
  ])
})

test('files outside the legacy allowlist use design tokens for size, radius and duration', () => {
  const { scaleLiterals } = collectDesignViolations(rootDir)
  const baseline = JSON.parse(fs.readFileSync(path.join(rootDir, 'scripts', 'design-scale-baseline.json'), 'utf8'))
  const legacyFiles = new Set(baseline.legacyFiles)

  const details = scaleLiterals
    .filter(({ file }) => !legacyFiles.has(file))
    .map(({ file, line, kind, value }) => `${file}:${line} ${kind}: ${value}`)

  assert.deepEqual(details, [], `off-scale literals outside the legacy allowlist:\n${details.join('\n')}`)
})
