import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import amphtmlValidator from 'amphtml-validator'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const productAmpDir = path.join(distDir, 'amp', 'product')
const hasProductAmp = fs.existsSync(productAmpDir)

// These assertions read prerendered output. Without a build they would fail on a
// fresh clone, so skip with a visible reason instead of reporting a false red.
const distMissing = fs.existsSync(distDir) ? false : 'dist/ 未构建：先跑 npm run build（CI 已保证顺序）'
const distTest = (name, fn) => test(name, { skip: distMissing }, fn)
const productAmpSkip = distMissing
  || (hasProductAmp ? false : '产品级 AMP 默认关闭；设 AMP_PRODUCT_PAGES=1 后重新构建可验证')

const findHtmlFiles = (dir) => {
  let files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) files = files.concat(findHtmlFiles(fullPath))
    else if (entry.name === 'index.html') files.push(fullPath)
  }
  return files
}

distTest('canonical index.html must reference amphtml', () => {
  const indexPath = path.join(distDir, 'index.html')
  assert.ok(fs.existsSync(indexPath), 'dist/index.html should exist after build')
  const content = fs.readFileSync(indexPath, 'utf8')
  assert.ok(content.includes('rel="amphtml"'), 'dist/index.html should contain rel="amphtml"')
})

distTest('AMP homepage must pass official AMP validator', async () => {
  const ampHomePath = path.join(distDir, 'amp', 'index.html')
  assert.ok(fs.existsSync(ampHomePath), 'dist/amp/index.html should exist')
  const content = fs.readFileSync(ampHomePath, 'utf8')

  assert.ok(content.includes('rel="canonical"'), 'dist/amp/index.html should contain rel="canonical"')
  assert.ok(content.includes('<html ⚡') || content.includes('<html amp'), 'dist/amp/index.html should have amp attribute')

  const validator = await amphtmlValidator.getInstance()
  const result = validator.validateString(content)
  assert.strictEqual(result.status, 'PASS', `AMP validation failed for home: ${JSON.stringify(result.errors)}`)
})

distTest('AMP updates page must pass official AMP validator', async () => {
  const ampUpdatesPath = path.join(distDir, 'amp', 'updates', 'index.html')
  assert.ok(fs.existsSync(ampUpdatesPath), 'dist/amp/updates/index.html should exist')
  const content = fs.readFileSync(ampUpdatesPath, 'utf8')

  const validator = await amphtmlValidator.getInstance()
  const result = validator.validateString(content)
  assert.strictEqual(result.status, 'PASS', `AMP validation failed for updates: ${JSON.stringify(result.errors)}`)
})

test('AMP sample product page must pass official AMP validator', { skip: productAmpSkip }, async () => {
  const productFiles = findHtmlFiles(productAmpDir)
  assert.ok(productFiles.length > 0, 'Should have generated at least one AMP product page')

  const sampleFile = productFiles[0]
  const content = fs.readFileSync(sampleFile, 'utf8')

  const validator = await amphtmlValidator.getInstance()
  const result = validator.validateString(content)
  assert.strictEqual(result.status, 'PASS', `AMP validation failed for ${sampleFile}: ${JSON.stringify(result.errors)}`)
})

distTest('A9: JSON-LD payloads must not contain raw angle brackets', async () => {
  const sampleProduct = path.join(distDir, 'product', 'featured-agents', 't3code', 'index.html')
  const targets = [path.join(distDir, 'amp', 'index.html'), sampleProduct]

  for (const target of targets) {
    assert.ok(fs.existsSync(target), `${target} should exist after build`)
    const html = await readFile(target, 'utf8')
    const scripts = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || []
    assert.ok(scripts.length > 0, `${target} must contain JSON-LD`)

    for (const script of scripts) {
      const payload = script.replace(/^<script type="application\/ld\+json">/, '').replace(/<\/script>$/, '')
      assert.ok(!payload.includes('<'), `${target} JSON-LD must escape raw angle brackets`)
    }
  }
})

// Product-level AMP used to be emitted for all 292 pages even though the sitemap never
// listed them. Keeping the removal honest: no canonical page may advertise an amphtml
// URL, otherwise the <link> points at a 404.
distTest('canonical product pages must not advertise a removed amphtml URL', async () => {
  const { mockData } = await import('../src/mock/user_data/pyiy_agent_nav.js')
  const categories = mockData.categories.slice(0, 3)

  for (const category of categories) {
    for (const site of category.sites.slice(0, 3)) {
      const file = path.join(distDir, 'product', category.id, site.id, 'index.html')
      assert.ok(fs.existsSync(file), `${file} should exist after build`)
      const html = await readFile(file, 'utf8')
      if (hasProductAmp) continue
      assert.ok(!html.includes('rel="amphtml"'), `${file} must not reference a removed AMP page`)
    }
  }
})

distTest('A9: removed AMP product URLs must be redirected with a permanent 301', async () => {
  const redirects = await readFile(path.join(distDir, '_redirects'), 'utf8')
  assert.match(
    redirects,
    /^\/amp\/product\/\*\s+\/product\/:splat\s+301\s*$/m,
    '旧 AMP 产品地址必须有 301 兜底规则',
  )
})
