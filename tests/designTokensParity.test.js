import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function parseDesignTokens(markdown) {
  const tokens = {}
  for (const block of markdown.matchAll(/```yaml\n([\s\S]*?)```/g)) {
    const stack = [{ indent: -1, value: tokens }]
    for (const rawLine of block[1].split('\n')) {
      const match = /^(\s*)([A-Za-z0-9_-]+):\s*(.*)$/.exec(rawLine)
      if (!match) continue
      const [, indent, key, rawValue] = match
      while (stack.length > 1 && indent.length <= stack[stack.length - 1].indent) stack.pop()
      const parent = stack[stack.length - 1].value
      if (rawValue.trim() === '') {
        parent[key] = {}
        stack.push({ indent: indent.length, value: parent[key] })
      } else {
        parent[key] = rawValue.trim().replace(/^"(.*)"$/, '$1')
      }
    }
  }
  return tokens
}

function parseCssVariables(css) {
  const scopes = { ':root': {}, '.dark': {} }
  // 先剥掉注释：注释里出现的 "{" "}" 会打断下面的块匹配（缩进与花括号都不再可信）
  const source = css.replace(/\/\*[\s\S]*?\*\//g, '')
  for (const block of source.matchAll(/(?:^|\n)(:root|\.dark)\s*\{([^}]*)\}/g)) {
    for (const declaration of block[2].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      scopes[block[1]][declaration[1]] = declaration[2].trim()
    }
  }
  const read = (scope, name, seen = new Set()) => {
    const rawValue = scopes[scope][name] ?? scopes[':root'][name]
    if (rawValue === undefined || seen.has(name)) return ''
    seen.add(name)
    return rawValue.replace(/var\((--[\w-]+)\)/g, (_, reference) => read(scope, reference, seen))
  }
  return read
}

const tokens = parseDesignTokens(fs.readFileSync(path.join(rootDir, 'design.md'), 'utf8'))
const baseCss = fs.readFileSync(path.join(rootDir, 'src', 'assets', 'base.css'), 'utf8')
const cssVar = parseCssVariables(baseCss)

const normalize = (value) => value.replace(/\s+/g, '').toLowerCase()
// 令牌值既可能是字面量，也可能是 "{typography.label-xs}" 形式的引用，统一剥掉花括号再解析
const getToken = (tokenPath) =>
  String(tokenPath ?? '')
    .replace(/^\{|\}$/g, '')
    .split('.')
    .reduce((node, key) => node?.[key], tokens)

const COLOR_VARS = {
  'colors.primary': '--color-accent',
  'colors.primary-hover': '--color-accent-strong',
  'colors.on-primary': '--color-on-primary',
  'colors.ink': '--color-heading',
  'colors.body': '--color-text-body',
  'colors.meta': '--color-text-meta',
  'colors.subtle': '--color-text-subtle',
  'colors.background': '--color-background',
  'colors.surface-soft': '--color-background-soft',
  'colors.surface-mute': '--color-background-mute',
  'colors.border': '--color-border',
  'colors.success': '--color-success',
  'colors.warning': '--color-warning',
  'colors.danger': '--color-danger',
  'colors.categorical.pin': '--color-pin-fill',
  'colors.categorical.tag-indigo': '--color-tag-indigo',
  'colors.categorical.domain-ui': '--color-domain-ui',
  'colors.categorical.domain-search': '--color-domain-search',
  'colors.categorical.domain-dev': '--color-domain-dev',
  'colors.categorical.domain-strategy': '--color-domain-strategy',
}

const DARK_COLOR_VARS = {
  'colors.dark.primary': '--color-accent',
  'colors.dark.primary-hover': '--color-accent-strong',
  'colors.dark.ink': '--color-heading',
  'colors.dark.body': '--color-text-body',
  'colors.dark.meta': '--color-text-meta',
  'colors.dark.subtle': '--color-text-subtle',
  'colors.dark.background': '--color-background',
  'colors.dark.surface-soft': '--color-background-soft',
  'colors.dark.surface-mute': '--color-background-mute',
  'colors.dark.border': '--color-border',
  'colors.dark.success': '--color-success',
  'colors.dark.warning': '--color-warning',
  'colors.dark.danger': '--color-danger',
}

test('design.md color tokens match the CSS variables in base.css', () => {
  const mismatches = []

  for (const [tokenPath, cssName] of Object.entries(COLOR_VARS)) {
    const expected = normalize(getToken(tokenPath))
    const actual = normalize(cssVar(':root', cssName))
    if (expected !== actual) mismatches.push(`${tokenPath} is ${expected} but ${cssName} is ${actual}`)
  }

  for (const [tokenPath, cssName] of Object.entries(DARK_COLOR_VARS)) {
    const expected = normalize(getToken(tokenPath))
    const actual = normalize(cssVar('.dark', cssName))
    if (expected !== actual) mismatches.push(`${tokenPath} is ${expected} but .dark ${cssName} is ${actual}`)
  }

  assert.deepEqual(mismatches, [])
})

test('design.md typography, spacing, radius and motion tokens match base.css', () => {
  const expectations = [
    [tokens.typography['font-ui'].fontFamily, cssVar(':root', '--font-ui')],
    [tokens.typography['font-mono'].fontFamily, cssVar(':root', '--font-mono')],
    [tokens.motion.feedback.duration, cssVar(':root', '--duration-feedback')],
    [tokens.motion.content.duration, cssVar(':root', '--duration-content')],
    [tokens.motion.content.timingFunction, cssVar(':root', '--ease-content')],
    ...['label-xs', 'label-sm', 'caption', 'body-md', 'body-lg', 'title-md', 'title-lg', 'display']
      .map((name) => [tokens.typography[name].fontSize, cssVar(':root', `--text-${name}`)]),
    ...['xs', 'sm', 'md', 'lg', 'xl']
      .map((name) => [tokens.spacing[name], cssVar(':root', `--space-${name}`)]),
    ...['sm', 'md', 'lg', 'pill']
      .map((name) => [tokens.rounded[name], cssVar(':root', `--radius-${name}`)]),
  ]

  assert.deepEqual(expectations.filter(([expected, actual]) => normalize(expected) !== normalize(actual)), [])
})

function cssRule(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`).exec(baseCss)
  assert.ok(match, `base.css should declare ${selector}`)
  return Object.fromEntries(
    [...match[1].matchAll(/([\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
  )
}

const resolveCss = (value) => value.replace(/var\((--[\w-]+)\)/g, (_, name) => cssVar(':root', name))
const resolveToken = (reference) => {
  const tokenPath = /^\{([\w.-]+)\}$/.exec(reference)?.[1]
  return tokenPath ? getToken(tokenPath) : reference
}

test('base.css primitives follow the component tokens in design.md', () => {
  const card = tokens.components.card
  const tagPill = tokens.components['tag-pill']
  const capsule = tokens.components['command-capsule']
  const navCard = cssRule('.nav-card-shell')
  const tagPillRule = cssRule('.tag-pill')
  const capsuleRule = cssRule('.cli-command-capsule')

  assert.equal(normalize(resolveCss(navCard.background)), normalize(resolveToken(card.backgroundColor)))
  assert.equal(resolveCss(navCard['border-radius']), resolveToken(card.rounded))
  assert.equal(normalize(resolveCss(tagPillRule.background)), normalize(resolveToken(tagPill.backgroundColor)))
  assert.equal(normalize(resolveCss(tagPillRule.color)), normalize(resolveToken(tagPill.textColor)))
  assert.equal(resolveCss(tagPillRule['border-radius']), resolveToken(tagPill.rounded))
  assert.equal(resolveCss(tagPillRule['font-size']), getToken(tagPill.typography).fontSize)
  assert.equal(normalize(resolveCss(capsuleRule.background)), normalize(resolveToken(capsule.backgroundColor)))
  assert.equal(resolveCss(capsuleRule['border-radius']), resolveToken(capsule.rounded))
})

function luminance(hex) {
  const channels = [1, 3, 5]
    .map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255)
    .map((channel) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4))
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

function contrastRatio(first, second) {
  const levels = [luminance(first), luminance(second)].sort((a, b) => b - a)
  return (levels[0] + 0.05) / (levels[1] + 0.05)
}

function resolveColor(reference) {
  const value = resolveToken(reference)
  assert.match(value, /^#[0-9A-Fa-f]{6}$/, `${reference} must resolve to a 6-digit hex color`)
  return value
}

test('component text meets WCAG AA contrast on its token background', () => {
  const failures = []

  for (const [name, component] of Object.entries(tokens.components)) {
    if (!component.backgroundColor || !component.textColor) continue
    const ratio = contrastRatio(resolveColor(component.textColor), resolveColor(component.backgroundColor))
    if (ratio < 4.5) failures.push(`${name}: ${ratio.toFixed(2)}:1`)
  }

  assert.deepEqual(failures, [])
})

test('body and meta text meet WCAG AA on the paper and on the soft surface', () => {
  const surfaces = {
    background: resolveColor(tokens.colors.background),
    'surface-soft': resolveColor(tokens.colors['surface-soft']),
  }
  const failures = []

  for (const name of ['body', 'meta']) {
    const ink = resolveColor(tokens.colors[name])
    for (const [label, surface] of Object.entries(surfaces)) {
      const ratio = contrastRatio(ink, surface)
      if (ratio < 4.5) failures.push(`${name} on ${label}: ${ratio.toFixed(2)}:1`)
    }
  }

  assert.deepEqual(failures, [])
})

test('the text ramp stays monotonic from ink down to subtle', () => {
  const order = ['ink', 'body', 'meta', 'subtle']
  const paper = resolveColor(tokens.colors.background)
  const ratios = order.map((name) => contrastRatio(resolveColor(tokens.colors[name]), paper))

  for (let index = 1; index < ratios.length; index += 1) {
    assert.ok(
      ratios[index] < ratios[index - 1],
      `${order[index]} (${ratios[index].toFixed(2)}:1) must be lighter than ${order[index - 1]} (${ratios[index - 1].toFixed(2)}:1)`,
    )
  }
})
