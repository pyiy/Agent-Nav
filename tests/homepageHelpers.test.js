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

test('batches preserve site order and mount no more than the batch size at once', () => {
  const sites = Array.from({ length: 202 }, (_, index) => ({ id: `site-${index}` }))
  const batches = homepageHelpers.createSiteBatches(sites)

  assert.equal(batches.length, 9)
  assert.deepEqual(batches.map(({ sites: items }) => items.length), [24, 24, 24, 24, 24, 24, 24, 24, 10])
  assert.equal(batches.flatMap(({ sites: items }) => items).filter((site, index) => site.id === `site-${index}`).length, 202)
  assert.deepEqual(batches.map(({ start }) => start), [0, 24, 48, 72, 96, 120, 144, 168, 192])
})

test('batch placeholder height follows desktop columns, list rows and mobile width', () => {
  assert.equal(homepageHelpers.estimateBatchHeight({ count: 24, width: 1380, viewMode: 'grid' }), 6 * 230 - 16)
  assert.equal(homepageHelpers.estimateBatchHeight({ count: 24, width: 320, viewMode: 'grid' }), 24 * 230 - 16)
  assert.equal(homepageHelpers.estimateBatchHeight({ count: 10, width: 1380, viewMode: 'list' }), 10 * 64)
  assert.equal(homepageHelpers.estimateBatchHeight({ count: 0, width: 1380 }), 0)
})

test('directory search stays lazy until a query or capability filter needs it', () => {
  assert.equal(shouldBuildDirectorySearch({ query: '', capability: 'all' }), false)
  assert.equal(shouldBuildDirectorySearch({ query: '   ', capability: 'all' }), false)
  assert.equal(shouldBuildDirectorySearch({ query: 'open', capability: 'all' }), true)
  assert.equal(shouldBuildDirectorySearch({ query: '', capability: '本地部署' }), true)
})

test('global sorting keeps source categories and missing metadata last in both directions', () => {
  const rows = ['one', 'two', 'one'].map((id, index) => ({
    category: { id }, site: { name: String(index) }, info: { stars: [5, 12, null][index] },
    rank: [2, 0, 1][index], evidence: index === 1 ? { MCP: { level: 2 } } : {},
  }))
  const sections = (sort, direction = 'desc', query = '') => homepageHelpers.directorySections(rows, { sort, direction, query, category: 'all' })
  assert.equal(sections('default').length, 2)
  assert.deepEqual(sections('stars')[0].sites, [rows[1], rows[0], rows[2]])
  assert.deepEqual(sections('stars', 'asc')[0].sites, rows)
  assert.equal(sections('MCP')[0].sites[0].category.id, 'two')
  assert.deepEqual(sections('default', 'desc', 'tool')[0].sites, [rows[1], rows[2], rows[0]])
  assert.equal(homepageHelpers.estimateBatchHeight({ viewMode: 'matrix', count: 24 }), 24 * 52)
  assert.equal(homepageHelpers.estimateBatchHeight({ viewMode: 'list', width: 350, count: 24 }), 24 * 84)
})
