import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import amphtmlValidator from 'amphtml-validator'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')

test('canonical index.html must reference amphtml', () => {
  const indexPath = path.join(distDir, 'index.html')
  assert.ok(fs.existsSync(indexPath), 'dist/index.html should exist after build')
  const content = fs.readFileSync(indexPath, 'utf8')
  assert.ok(content.includes('rel="amphtml"'), 'dist/index.html should contain rel="amphtml"')
})

test('AMP homepage must pass official AMP validator', async () => {
  const ampHomePath = path.join(distDir, 'amp', 'index.html')
  assert.ok(fs.existsSync(ampHomePath), 'dist/amp/index.html should exist')
  const content = fs.readFileSync(ampHomePath, 'utf8')

  assert.ok(content.includes('rel="canonical"'), 'dist/amp/index.html should contain rel="canonical"')
  assert.ok(content.includes('<html ⚡') || content.includes('<html amp'), 'dist/amp/index.html should have amp attribute')

  const validator = await amphtmlValidator.getInstance()
  const result = validator.validateString(content)
  assert.strictEqual(result.status, 'PASS', `AMP validation failed for home: ${JSON.stringify(result.errors)}`)
})

test('AMP updates page must pass official AMP validator', async () => {
  const ampUpdatesPath = path.join(distDir, 'amp', 'updates', 'index.html')
  assert.ok(fs.existsSync(ampUpdatesPath), 'dist/amp/updates/index.html should exist')
  const content = fs.readFileSync(ampUpdatesPath, 'utf8')

  const validator = await amphtmlValidator.getInstance()
  const result = validator.validateString(content)
  assert.strictEqual(result.status, 'PASS', `AMP validation failed for updates: ${JSON.stringify(result.errors)}`)
})

test('AMP sample product page must pass official AMP validator', async () => {
  const ampProductDir = path.join(distDir, 'amp', 'product')
  assert.ok(fs.existsSync(ampProductDir), 'dist/amp/product directory should exist')

  // Find the first available generated product AMP html file
  const findHtmlFiles = (dir) => {
    let files = []
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        files = files.concat(findHtmlFiles(fullPath))
      } else if (entry.name === 'index.html') {
        files.push(fullPath)
      }
    }
    return files
  }

  const productFiles = findHtmlFiles(ampProductDir)
  assert.ok(productFiles.length > 0, 'Should have generated at least one AMP product page')

  const sampleFile = productFiles[0]
  const content = fs.readFileSync(sampleFile, 'utf8')

  const validator = await amphtmlValidator.getInstance()
  const result = validator.validateString(content)
  assert.strictEqual(result.status, 'PASS', `AMP validation failed for ${sampleFile}: ${JSON.stringify(result.errors)}`)
})
