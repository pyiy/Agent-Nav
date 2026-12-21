// 能力标签匹配规则：浏览器与构建脚本共用的单一事实来源。
// 预计算（sync 脚本写入瘦索引的 capabilities）与运行时（catalogHelpers）都用这一套正则，
// 保证首屏瘦索引与按需加载的完整 catalog 给出的能力标签一致。
export const CAPABILITY_PATTERNS = {
  '多 Agent': /multi[- ]?agent|多 Agent|agent team|agent fleet|并行.*agent|多智能体/i,
  'MCP 扩展': /\bmcp\b|model context protocol|插件|plugin|extension|技能|skills/i,
  '长期记忆': /long[- ]term memory|memory|记忆|knowledge base|知识库|rag|研究/i,
  '本地部署': /local[- ]first|local memory|offline|自托管|self[- ]?host|docker|on-prem|本地优先/i,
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
