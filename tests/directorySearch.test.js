import test from 'node:test'
import assert from 'node:assert/strict'
import { createDirectorySearch } from '../src/utils/directorySearch.js'
import {
  extractPinyinFields,
  matchesPinyin,
  normalizePinyinQuery,
} from '../src/utils/pinyinSearch.js'

const entries = [
  {
    id: 'openchamber',
    name: 'OpenChamber',
    category: 'Agent',
    description: '基于 OpenCode 的多模型编码工作区',
    capabilities: ['多 Agent', 'Web', 'MCP'],
  },
  {
    id: 'jcode',
    name: 'jcode',
    category: 'Agent',
    description: '低内存终端编码 Agent',
    capabilities: ['终端', 'Windows', 'macOS'],
  },
  {
    id: 'pinyin-studio',
    name: '拼音工坊',
    category: '工具',
    description: '中文拼音输入法与首字母检索工作台',
    capabilities: ['拼音', 'Pinyin'],
    topics: ['检索'],
  },
]

test('empty queries preserve filter order and later text searches still build accurate matches', () => {
  const search = createDirectorySearch(entries)

  assert.deepEqual(search.search('', { capability: 'MCP' }).map(({ item }) => item.id), ['openchamber'])
  assert.deepEqual(search.search('').map(({ item }) => item.id), entries.map(({ id }) => id))
  assert.equal(search.search('openchmber')[0].item.id, 'openchamber')
  assert.ok(search.search('pinyin').some(({ item }) => item.id === 'pinyin-studio'))
})

test('directory search ranks fuzzy name matches before description matches', () => {
  const search = createDirectorySearch(entries)
  const results = search.search('openchmber')

  assert.equal(results[0].item.id, 'openchamber')
})

test('directory search filters by category and capability without losing fuzzy matches', () => {
  const search = createDirectorySearch(entries)
  const results = search.search('agent', { category: 'Agent', capability: 'MCP' })

  assert.deepEqual(results.map(({ item }) => item.id), ['openchamber'])
})

test('pinyin helpers expose compact spelling and first-letter initials', () => {
  assert.deepEqual(extractPinyinFields('拼音'), {
    full: 'pin yin',
    compact: 'pinyin',
    initials: 'py',
    variants: [],
  })
  assert.equal(normalizePinyinQuery(' Pin Yin '), 'pinyin')
  assert.equal(matchesPinyin('拼音', 'pinyin'), true)
  assert.equal(matchesPinyin('拼音', 'py'), true)
  assert.equal(matchesPinyin('拼音', 'qwerty'), false)
})

test('directory search finds Chinese entries by spaced pinyin and first-letter initials', () => {
  const search = createDirectorySearch(entries)

  const spaced = search.search('pin yin').map(({ item }) => item.id)
  assert.ok(spaced.includes('pinyin-studio'), `expected 拼音 entry, got: ${spaced.join(', ')}`)

  const compact = search.search('pinyin').map(({ item }) => item.id)
  assert.ok(compact.includes('pinyin-studio'), `expected pinyin entry, got: ${compact.join(', ')}`)

  const initials = search.search('py').map(({ item }) => item.id)
  assert.ok(initials.includes('pinyin-studio'), `expected first-letter initials match, got: ${initials.join(', ')}`)
})

test('directory search preserves match metadata and capability filtering for pinyin hits', () => {
  const search = createDirectorySearch(entries)
  const [hit] = search.search('pin yin', { capability: '拼音' })

  assert.ok(hit, 'expected a pinyin hit after capability filtering')
  assert.equal(hit.item.id, 'pinyin-studio')
  assert.ok(Array.isArray(hit.matches))
  assert.ok(hit.matchedField)
})
