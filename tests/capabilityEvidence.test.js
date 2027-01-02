import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { capabilityEvidence, deriveMobileSupport } from '../src/utils/capabilityPatterns.js'
import { buildRepositoryIndex } from '../scripts/sync-repository-catalog.mjs'

test('discovery matches are not presented as direct mentions', () => {
  const clues = capabilityEvidence({ features: ['支持插件和知识库'] })
  assert.equal(clues['MCP 扩展'].level, 1)
  assert.equal(clues['长期记忆'].level, 1)
  assert.equal(clues['多 Agent'], undefined)
  const old = capabilityEvidence({}, { capabilities: ['MCP 扩展'] })
  assert.equal(old['MCP 扩展'].level, 1)
})

test('slim metadata retains direct mentions without storing excerpts', () => {
  const record = { features: ['通过 MCP 网关接入', '支持 Docker'], stars: 0 }
  const index = buildRepositoryIndex({ repositories: { sample: record } })
  const slim = index.repositories.sample
  assert.equal(slim.stars, 0)
  assert.deepEqual(slim.directCapabilities, ['MCP 扩展'])
  const site = { description: '带有插件' }
  assert.deepEqual(capabilityEvidence(site, slim)['MCP 扩展'], { level: 2 })
  assert.equal(capabilityEvidence(site, record)['MCP 扩展'].text, record.features[0])
})

test('mobile support index separates native apps from phone remote control', () => {
  const support = deriveMobileSupport({
    platforms: ['android'],
    platformEvidence: { android: ['README: Android APK'], web: [] },
    features: ['Use the mobile browser to remotely control sessions and approve tasks'],
  })
  assert.equal(support.android.status, 'supported')
  assert.equal(support.ios.status, 'unknown')
  assert.equal(support.remoteControl.status, 'supported')
  assert.equal(support.remoteControl.evidence.length, 1)
})

test('repository index includes mobile support for every record', () => {
  const index = buildRepositoryIndex({ repositories: {
    sample: { platforms: [], features: [], stars: 0 },
  } })
  assert.deepEqual(index.repositories.sample.mobileSupport, {
    ios: { status: 'unknown', evidence: [] },
    android: { status: 'unknown', evidence: [] },
    remoteControl: { status: 'unknown', evidence: [] },
  })
})

test('checked-in catalog has mobile support status for every repository', () => {
  const catalog = JSON.parse(fs.readFileSync(new URL('../public/data/repository-catalog.json', import.meta.url), 'utf8'))
  const records = Object.values(catalog.repositories || {})
  assert.equal(records.length, catalog.repositoryCount)
  for (const record of records) {
    for (const key of ['ios', 'android', 'remoteControl']) {
      assert.ok(['supported', 'unsupported', 'unknown'].includes(record.mobileSupport?.[key]?.status))
      assert.ok(Array.isArray(record.mobileSupport[key].evidence))
    }
  }
})
