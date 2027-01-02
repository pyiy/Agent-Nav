// 能力标签匹配规则：浏览器与构建脚本共用的单一事实来源。
// 预计算（sync 脚本写入瘦索引的 capabilities）与运行时（catalogHelpers）都用这一套正则，
// 保证首屏瘦索引与按需加载的完整 catalog 给出的能力标签一致。
export const CAPABILITY_PATTERNS = {
  '多 Agent': /multi[- ]?agent|多\s*Agent|agent team|agent fleet|并行.*agent|多智能体/i,
  'MCP 扩展': /\bmcp\b|model context protocol|插件|plugin|extension|技能|skills/i,
  '长期记忆': /long[- ]term memory|memory|记忆|knowledge base|知识库|rag|研究/i,
  '本地部署': /local[- ]first|local memory|offline|自托管|self[- ]?host|docker|on-prem|本地优先|本地部署/i,
  '终端工作流': /terminal|\btui\b|\bcli\b|command line|命令行|终端/i,
  '写作/笔记': /writing|writer|novel|note|notebook|写作|小说|笔记/i,
  '数据/研究': /data analys|analytics|research|数据|分析|研究/i,
  '工作流自动化': /workflow|visual flow|automation|pipeline|工作流|自动化/i,
  Bot: /\bbot\b|机器人|虚拟同事|virtual coworker/i,
}

export const matchCapabilities = (text) =>
  Object.entries(CAPABILITY_PATTERNS)
    .filter(([, pattern]) => pattern.test(text))
    .map(([capability]) => capability)

// A broad discovery match (e.g. 插件) is only a clue for a specific capability (MCP).
const directPatterns = {
  '多 Agent': /multi[- ]?agent|多\s*agent|多智能体|agent team/i,
  'MCP 扩展': /\bmcp\b|model context protocol/i,
  '长期记忆': /long[- ]term memory|长期记忆|持久记忆/i,
  '本地部署': /自托管|self[- ]?host|on-prem|本地部署/i,
  '终端工作流': CAPABILITY_PATTERNS['终端工作流'],
  '写作/笔记': /writing|writer|novel|\bnotes?\b|notebook|写作|小说|笔记/i,
  '数据/研究': /data analys|analytics|research|数据分析|研究/i,
  '工作流自动化': /automation|自动化/i,
  Bot: /\bbot\b|机器人/i,
}

export const evidenceLabels = ['暂无资料', '相关线索', '直接提及']

export function capabilityEvidence(site = {}, info = {}) {
  const sources = [
    ['项目简介', site.description], ['项目标签', site.tag], ['项目名称', site.name],
    ...(site.features || []).map(text => ['项目功能', text]),
    ['仓库简介', info.shortDescription],
    ...(info.features || []).map(text => ['仓库功能', text]),
    ...(info.topics || []).map(text => ['仓库主题', text]),
    ['仓库描述', info.detailedDescription],
  ].filter(([, text]) => typeof text === 'string' && text)
  const result = {}
  for (const [name, pattern] of Object.entries(CAPABILITY_PATTERNS)) {
    const direct = directPatterns[name]
    const explicit = sources.find(([, text]) => direct.test(text))
    const source = explicit || sources.find(([, text]) => pattern.test(text))
    const indexedLevel = info.directCapabilities?.includes(name) ? 2 : Number(Boolean(info.capabilities?.includes(name)))
    const level = Math.max(indexedLevel, explicit ? 2 : Number(Boolean(source)))
    if (!level) continue
    result[name] = { level }
    if (source && (explicit || level === 1)) {
      const [label, text] = source
      const keyword = text.match(explicit ? direct : pattern)[0]
      result[name] = { level, label, text, keyword }
    }
  }
  return result
}

// Mobile support is separate from the broad platform list. Native iOS and
// Android clients are reported independently from phone-based remote control.
export const MOBILE_SUPPORT_KEYS = ['ios', 'android', 'remoteControl']

const mobileRemotePatterns = [
  /(?:mobile|phone|smartphone|iphone|android|ios|mobile web|browser|移动端|手机|手机客户端|手机浏览器)[^。；;\n]{0,120}(?:control|操控|控制|审批|批准|查看[^。；;\n]{0,24}(?:task|session|progress|任务|会话|进度)|管理[^。；;\n]{0,24}(?:task|session|任务|会话)|接续|接管|远程|remote|发起任务|继续对话|配对)/i,
  /(?:remote|远程|扫码|pair|配对|companion|伴侣|跨设备|跨端)[^。；;\n]{0,120}(?:mobile|phone|browser|session|agent|device|手机|移动|控制|查看|审批|任务)/i,
  /(?:telegram|feishu|lark|slack|discord|钉钉|飞书|企业微信|微信)[^。；;\n]{0,120}(?:agent|task|session|审批|任务|会话|控制|管理|指挥|交代|回复)/i,
]

const normalizeMobileStatus = (value) => {
  if (value === 'supported' || value === 'unsupported' || value === 'unknown') return value
  if (value === true) return 'supported'
  if (value === false) return 'unsupported'
  return 'unknown'
}

const collectMobileEvidence = (record = {}) => {
  const platformEvidence = record.platformEvidence || {}
  const fields = [
    record.shortDescription,
    ...(record.features || []),
    ...(record.topics || []),
    ...(platformEvidence.ios || []),
    ...(platformEvidence.android || []),
    ...(platformEvidence.web || []),
  ]
  return fields.filter((value) => typeof value === 'string' && value.trim())
}

export function deriveMobileSupport(record = {}, options = {}) {
  const existing = record.mobileSupport || {}
  const platforms = new Set(Array.isArray(record.platforms) ? record.platforms : [])
  const platformEvidence = record.platformEvidence || {}
  const evidenceLines = collectMobileEvidence(record)
  const unsupported = new Set(options.unsupportedPlatforms || record.unsupportedPlatforms || [])

  const nativeSupport = (platform) => {
    const status = normalizeMobileStatus(existing[platform]?.status ?? existing[platform])
    if (status !== 'unknown') return { ...existing[platform], status }
    if (unsupported.has(platform)) return { status: 'unsupported', evidence: [] }
    const evidence = (platformEvidence[platform] || []).filter(Boolean).slice(0, 2)
    if (platforms.has(platform) || evidence.length) {
      return { status: 'supported', evidence }
    }
    return { status: 'unknown', evidence: [] }
  }

  const remoteEvidence = evidenceLines
    .filter((line) => mobileRemotePatterns.some((pattern) => pattern.test(line)))
    .slice(0, 2)
  const remoteStatus = normalizeMobileStatus(existing.remoteControl?.status ?? existing.remoteControl)
  const remoteControl = remoteStatus !== 'unknown'
    ? { ...existing.remoteControl, status: remoteStatus }
    : {
        status: remoteEvidence.length ? 'supported' : 'unknown',
        evidence: remoteEvidence,
      }

  return {
    ios: nativeSupport('ios'),
    android: nativeSupport('android'),
    remoteControl,
  }
}

export const mobileSupportLabel = (key) => ({
  ios: 'iOS',
  android: 'Android',
  remoteControl: '手机远程操控',
}[key] || key)
