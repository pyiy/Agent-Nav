import test from 'node:test'
import assert from 'node:assert/strict'
import { createDirectorySearch } from '../src/utils/directorySearch.js'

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
]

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
