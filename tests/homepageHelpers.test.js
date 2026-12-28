import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { shouldBuildDirectorySearch } from '../src/utils/homepageHelpers.js'
import * as homepageHelpers from '../src/utils/homepageHelpers.js'

test('homepage no longer renders the duplicate editorial showcase or search CTA', () => {
  const homepageSource = fs.readFileSync(new URL('../src/views/NavHomeView.vue', import.meta.url), 'utf8')
  const helperSource = fs.readFileSync(new URL('../src/utils/homepageHelpers.js', import.meta.url), 'utf8')

  assert.doesNotMatch(homepageSource, /featured-showcase|featured-bento|先看值得打开的几页|openCommandPalette/)
  assert.doesNotMatch(helperSource, /buildFeaturedMetrics/)
})

test('selects only sections within the visible range or vertical preload margin', () => {
  const sections = [
    { id: 'far-above', top: -700, bottom: -537 },
    { id: 'preload-above', top: -650, bottom: -536 },
    { id: 'visible', top: 100, bottom: 740 },
    { id: 'preload-below', top: 800, bottom: 1420 },
    { id: 'at-boundary', top: 1360, bottom: 1600 },
    { id: 'far-below', top: 1361, bottom: 2000 },
  ]

  const selected = homepageHelpers.getSectionsWithinPreloadRange(sections, { top: 64, bottom: 760 }, 600)

  assert.deepEqual(selected.map(({ id }) => id), ['preload-above', 'visible', 'preload-below', 'at-boundary'])
})

test('directory search stays lazy until a query or capability filter needs it', () => {
  assert.equal(shouldBuildDirectorySearch({ query: '', capability: 'all' }), false)
  assert.equal(shouldBuildDirectorySearch({ query: '   ', capability: 'all' }), false)
  assert.equal(shouldBuildDirectorySearch({ query: 'open', capability: 'all' }), true)
  assert.equal(shouldBuildDirectorySearch({ query: '', capability: '本地部署' }), true)
})
