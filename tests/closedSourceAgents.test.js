import test from 'node:test'
import assert from 'node:assert/strict'
import { mockData } from '../src/mock/user_data/pyiy_agent_nav.js'

test('closed-source agents uses the 闭源Agent display label', () => {
  const category = mockData.categories.find(({ id }) => id === 'closed-source-agents')
  assert.ok(category, 'closed-source agents category should exist')
  assert.equal(category.name, '闭源Agent')
})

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
  { category: 'agents', id: 'zoes', repo: 'usezoes/zoes' },
  { category: 'agents', id: 'yuxi', repo: 'xerrors/Yuxi' },
  { category: 'agents', id: 'strata', repo: 'Niko1221/Strata' },
  { category: 'agents', id: 'astron-agent', repo: 'iflytek/astron-agent' },
  { category: 'agents', id: 'trueforge', repo: 'truefoundry/trueforge' },
  { category: 'agents', id: 'traycer', repo: 'traycerai/traycer' },
  { category: 'agents', id: 'klaatcode', repo: 'KlaatAI/klaatcode' },
  { category: 'agents', id: 'codenomad', repo: 'NeuralNomadsAI/CodeNomad' },
  { category: 'agents', id: 'pidone', repo: 'pphboy/pidone' },
  { category: 'vertical-agents', id: 'facadecode', repo: 'y5ez3g/facadecode' },
  { category: 'vertical-agents', id: 'rscode', repo: 'rokartur/rscode' },
  { category: 'vertical-agents', id: 'kaze', repo: 'jackwener/Kaze' },
  { category: 'pi-agents', id: 'oh-my-pi', repo: 'can1357/oh-my-pi' },
  { category: 'pi-agents', id: 'oh-my-openagent', repo: 'code-yeongyu/oh-my-openagent' },
  { category: 'closed-source-agents', id: 'nodeway', url: 'https://nodeway.app' },
  { category: 'pi-agents', id: 'pix', repo: 'huang-sh/PiX' },
  { category: 'dsh-agents', id: 'penguin-harness', repo: 'Prism-Shadow/penguin-harness' },
  { category: 'featured-agents', id: 'agno', repo: 'agno-agi/agno' },
  { category: 'closed-source-agents', id: 'eazo', url: 'https://eazo.ai/zh-CN' },
  { category: 'agents', id: 'agents-anywhere', repo: 'anywhere-labs/Agents-Anywhere' },
  { category: 'agents', id: 'harness-relay', repo: 'Agentic-System-Lab/harness-relay' },
  { category: 'pi-agents', id: 'qm', repo: 'yc-software/qm' },
  { category: 'pi-agents', id: 'dscode', repo: 'thinkany-ai/dscode' },
  { category: 'pi-agents', id: 'linger', repo: 'simplexai-labs/linger' },
  { category: 'dsh-agents', id: 'weftrix', repo: 'suwtyunwei/Weftrix' },
  { category: 'dsh-agents', id: 'ds-bot', repo: 'Fei-Craft/DS-Bot', tag: 'Bot' },
  { category: 'vertical-agents', id: 'openfilm', repo: 'openfilm/openfilm' },
  { category: 'pi-agents', id: 'pi-harness', repo: 'wangmiaozero/pi-harness' },
  { category: 'vertical-agents', id: 'jingyu', url: 'https://gitee.com/withthesea/ai-diy-video' },
  { category: 'writing-agents', id: 'reveric', repo: 'looplj/reveric' },
  { category: 'pi-agents', id: 'pi-flash', repo: 'danielbill/pi-flash' },
  { category: 'dsh-agents', id: 'openfish', repo: 'Eas00000n/OpenFish' },
  { category: 'closed-source-agents', id: 'nubobot', url: 'https://siteglade.com/zh/NuboBot', tag: 'Bot' },
  { category: 'agents', id: 'deva', repo: 'sqfcyily/deva' },
  { category: 'agents', id: 'anywhereai', repo: 'Fanzy27/AnywhereAI' },
  { category: 'agents', id: 'onebrain-rooms', repo: '0xTaoZ/onebrain-rooms', tag: 'Mac Only' },
  { category: 'agents', id: 'pi-durable-bot', repo: 'Crokily/pi-durable-bot', tag: 'Bot' },
  { category: 'agents', id: 'agy-bot', repo: 'JerryXiong/agy-bot', tag: 'Bot' },
  { category: 'agents', id: 'nuttle', repo: 'shiyue1250/nuttle' },
  { category: 'agents', id: 'switch', repo: 'sandbox-quantum/switch', tag: 'Bot' },
  { category: 'agents', id: 'mana-code', repo: 'MANA-Learn/mana_code' },
  { category: 'agents', id: 'upcomputer', repo: 'krl-gr/upcomputer' },
  { category: 'agents', id: 'agency-agents-zh', repo: 'jnMetaCode/agency-agents-zh' },
  { category: 'agents', id: 'yoji', repo: 'firecrawl/yoji' },
  { category: 'vertical-agents', id: 'doop', repo: 'doop-design/doop' },
  { category: 'pi-agents', id: 'piwork', repo: 'robotbird/piwork' },
  { category: 'closed-source-agents', id: 'deeptoai', url: 'https://j.deeptoai.com/' },
  { category: 'agents', id: 'zack', repo: 'duozokker/zack' },
  { category: 'agents', id: 'vespin', repo: 'ReviewStage/vespin' },
  { category: 'agents', id: 'asterism', repo: 'd3ara1n/asterism' },
  { category: 'agents', id: 'brigade', repo: 'gmpetrov/brigade', tag: 'Bot' },
  { category: 'agents', id: 'zelo', repo: 'jenssenc/Zelo' },
  { category: 'pi-agents', id: 'pi-n', repo: 'zhexusun10/Pi-n' },
  { category: 'vertical-agents', id: 'tuff', repo: 'usetuff/tuff' },
  { category: 'closed-source-agents', id: 'turnstone', url: 'https://turnstone.bot', tag: 'Bot' },
  { category: 'vertical-agents', id: 'matter', repo: 'current/matter' },
  { category: 'vertical-agents', id: 'ramulus', repo: 'ramulus-ai/ramulus' },
  { category: 'agents', id: 'localmuse', repo: 'krewbot-organization/LocalMuse', tag: 'Bot' },
  { category: 'pi-agents', id: 'pi-kit', repo: 'Soverius-AI/pi-kit' },
  { category: 'vertical-agents', id: 'sive', repo: 'antvis/Sive' },
  { category: 'closed-source-agents', id: 'aside', url: 'https://aside.com/' },
  { category: 'closed-source-agents', id: 'today', url: 'https://today.ai/?international=1' },
  { category: 'closed-source-agents', id: 'clawsgo', url: 'https://clawsgo.cn/' },
  { category: 'agents', id: 'codex-host', repo: 'BytePioneer-AI/codex-host' },
  { category: 'agents', id: 'rokbot', repo: 'hongfaqiu/rokbot', tag: 'Bot' },
  { category: 'agents', id: 'kalino', repo: 'anycua/kalino', tag: 'Skydive' },
  { category: 'agents', id: 'opencodex', repo: 'lidge-jun/opencodex' },
  { category: 'agents', id: 'opencodex-ryensx', repo: 'RyensX/OpenCodex' },
  { category: 'agents', id: 'dorobot', repo: 'IwannaYuJie/dorobot', tag: 'Bot' },
  { category: 'agents', id: 'anonhub', repo: 'awoaCrim/AnonHub', tag: 'Bot' },
  { category: 'agents', id: 'coseat', repo: 'Xiaohei-dsy/coseat' },
  { category: 'vertical-agents', id: 'geefox', repo: 'gee-fox/geefox', tag: '爬虫' },
  { category: 'dsh-agents', id: 'alma', repo: 'yetone/alma' },
  { category: 'agents', id: 'oryn', repo: 'Lynricsy/Oryn' },
  { category: 'agents', id: 'opc', repo: 'Austin-Patrician/OPC', tag: 'Bot' },
  { category: 'vertical-agents', id: 'liyuan', repo: 'weidu12123/Liyuan' },
  { category: 'writing-agents', id: 'ai-novel-writing-assistant', repo: 'ExplosiveCoderflome/AI-Novel-Writing-Assistant' },
  { category: 'agents', id: 'superagent-desktop', repo: 'pungme/superagent-desktop' },
  { category: 'agents', id: 'kivio', repo: 'kivio-app/kivio' },
  { category: 'agents', id: 'msgboard', repo: 'huggingface/msgboard' },
  { category: 'agents', id: 'noob', repo: 'LVtomatoJ/noob' },
  { category: 'agents', id: 'real-app', repo: 'RazinAleksandr/real-app' },
  { category: 'pi-agents', id: 'pi-blood', repo: 'arhen/pi-blood' },
  { category: 'closed-source-agents', id: 'octron', url: 'https://www.octron.ai/' },
  { category: 'closed-source-agents', id: 'aria', url: 'https://joinariapp.com/', tag: 'Mac Only' },
  { category: 'dsh-agents', id: 'dsh-ee', repo: 'hikariming/dsh-ee' },
  { category: 'agents', id: 'dusk-bot', repo: 'DuskBotAI/duskbot', tag: 'Bot' },
  { category: 'agents', id: 'holm', repo: 'tony-sha/holm' },
  { category: 'agents', id: 'savrion', repo: 'savrion-app/savrion' },
  { category: 'agents', id: 'ambo', repo: 'geragarazagh/ambo' },
  { category: 'agents', id: 'praxi-bot', repo: 'emreocell/Praxi-Bot', tag: 'Bot' },
  { category: 'agents', id: 'hivra', repo: 'hivra-cloud/hivra' },
  { category: 'vertical-agents', id: 'condr', repo: 'condrdev/condr' },
  { category: 'vertical-agents', id: 'nit', repo: 'sidwebworks/nit' },
  { category: 'vertical-agents', id: 'firevoice', repo: 'fabwaseem/firevoice' },
  { category: 'vertical-agents', id: 'supervisor', repo: 'ParthJadhav/Supervisor' },
  { category: 'vertical-agents', id: 'op-studio', repo: 'ZSeven-W/op-studio', tag: 'Design' },
  { category: 'dsh-agents', id: 'ling-harness', repo: 'inclusionAI/Ling-Harness' },
  { category: 'pi-agents', id: 'pui', repo: 'Anbeeld/PUI' },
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
