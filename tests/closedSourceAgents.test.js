import test from 'node:test'
import assert from 'node:assert/strict'
import { mockData } from '../src/mock/user_data/pyiy_agent_nav.js'

test('closed-source agents includes Metaphor cloud coding agent', () => {
  const category = mockData.categories.find(({ id }) => id === 'closed-source-agents')
  assert.ok(category, 'closed-source agents category should exist')

  const metaphor = category.sites.find(({ id }) => id === 'metaphor')
  assert.ok(metaphor, 'Metaphor should be listed in closed-source agents')
  assert.equal(metaphor.name, 'Metaphor')
  assert.equal(metaphor.url, 'https://withmetaphor.com/')
  assert.ok(metaphor.description.includes('云端'))
  assert.ok(metaphor.features.some((feature) => feature.includes('终端')))
})

const listings = [
  { category: 'agents', id: 'multi-agent-account-manager', repo: 'ldjx7/multi-agent-account-manager', tag: 'Bot' },
  { category: 'dsh-agents', id: 'openfish', repo: 'Eas00000n/OpenFish' },
  { category: 'closed-source-agents', id: 'nubobot', url: 'https://siteglade.com/zh/NuboBot', tag: 'Bot' },
]

for (const { category, id, repo, url, tag } of listings) {
  test(`${id} appears once in ${category} with the correct link and tag`, () => {
    const matches = mockData.categories.flatMap((group) =>
      group.sites.filter((site) => site.id === id).map((site) => ({ category: group.id, site })),
    )
    assert.equal(matches.length, 1)
    assert.equal(matches[0].category, category)
    const { site } = matches[0]
    assert.equal(site.githubRepo, repo)
    assert.equal(site.tag, tag)
    if (url) assert.equal(site.url, url)
  })
}
