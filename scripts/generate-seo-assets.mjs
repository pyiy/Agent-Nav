// 构建后置步骤：为首页、产品页与更新记录生成带真实内容的静态 HTML 与符合 Google AMP 框架的极速移动端页面，并输出 sitemap.xml 与 404.html。
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import amphtmlValidator from 'amphtml-validator'
import { mockData } from '../src/mock/user_data/pyiy_agent_nav.js'
import { mcpCategories, skillCategories } from '../src/mock/skills_and_mcp_seeds.js'
import { isValidId, resolveDistPath, serializeJsonLd } from './seoBuilders.mjs'

const rootDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distDirectory = resolve(rootDirectory, 'dist')
const publicDirectory = resolve(rootDirectory, 'public')
const siteUrl = (process.env.SITE_URL || 'https://agent.hiing.net').replace(/\/+$/, '')

const isValidHttpUrl = (value) => {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

const assertHttpUrl = (value, label) => {
  if (!isValidHttpUrl(value)) {
    throw new Error(`${label} must be an absolute http(s) URL: ${String(value)}`)
  }
  return value
}

assertHttpUrl(siteUrl, 'siteUrl')

const routeSegments = (routePath) => routePath === '/'
  ? []
  : routePath.replace(/^\/+/, '').split('/').filter(Boolean)

const assertRouteIds = (...ids) => {
  for (const id of ids) {
    if (!isValidId(id)) throw new Error(`invalid route id: ${id}`)
  }
}

const writeDistText = async (relativePath, content) => {
  const target = resolveDistPath(distDirectory, ...relativePath.split('/').filter(Boolean))
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, content, 'utf8')
}

const writePublicText = async (relativePath, content) => {
  const target = resolve(publicDirectory, ...relativePath.split('/').filter(Boolean))
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, content, 'utf8')
}

const writeGeneratedText = async (relativePath, content) => {
  await writeDistText(relativePath, content)
  await writePublicText(relativePath, content)
}

const serializeGeneratedJson = (value) => `${JSON.stringify(value, null, 2)}\n`

const catalog = JSON.parse(
  await readFile(resolve(rootDirectory, 'public/data/repository-catalog.json'), 'utf8')
)

const catalogByRepository = new Map(
  Object.entries(catalog.repositories || {}).map(([key, value]) => [key.toLowerCase(), value])
)

const escapeHtml = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')

const escapeAttribute = (value) => escapeHtml(value).replace(/\n/g, ' ')

// 描述用于 meta，需要压掉换行并限制长度。
const toMetaDescription = (value, limit = 155) => {
  const text = String(value ?? '').replace(/\s+/g, ' ').trim()
  if (text.length <= limit) return text
  return text.slice(0, limit - 1).trimEnd() + '…'
}

const formatStars = (num) => {
  if (!num || typeof num !== 'number') return ''
  if (num >= 1000) return `${(num / 1000).toFixed(1)}k`
  return `${num}`
}

const getAmpIconUrl = (site) => {
  // 本地图标（/icons/…）补全为绝对地址，AMP 与 OG 都要求绝对 URL
  if (site.icon && site.icon.startsWith('/')) return siteUrl + site.icon
  if (site.icon && !site.icon.startsWith('data:')) return site.icon
  if (site.githubRepo) return `https://github.com/${site.githubRepo.split('/')[0]}.png?size=128`
  return siteUrl + '/logo.png'
}

const platformLabels = {
  windows: 'Windows',
  macos: 'macOS',
  android: 'Android',
  ios: 'iOS',
  web: 'Web',
}

const formatDate = (value) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const day = String(date.getUTCDate()).padStart(2, '0')
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  return `${day}/${month}/${date.getUTCFullYear()}`
}

const isoDate = (value) => {
  const date = value ? new Date(value) : new Date()
  return (Number.isNaN(date.getTime()) ? new Date() : date).toISOString().slice(0, 10)
}

// 从构建产物里取出壳层，保留 Vite 注入的资源引用。
const shellHtml = await readFile(resolve(distDirectory, 'index.html'), 'utf8')

const buildHead = ({ title, description, canonicalPath, noindex = false, jsonLd, ampPath, image }) => {
  const canonical = canonicalPath ? siteUrl + canonicalPath : ''
  const ampUrl = ampPath ? ampPath : ''
  const ogImage = image || `${siteUrl}/og-image.png`
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeAttribute(description)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="AI Agent 导航">`,
    `<meta property="og:title" content="${escapeAttribute(title)}">`,
    `<meta property="og:description" content="${escapeAttribute(description)}">`,
    `<meta property="og:image" content="${escapeAttribute(ogImage)}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:type" content="image/png">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeAttribute(title)}">`,
    `<meta name="twitter:description" content="${escapeAttribute(description)}">`,
    `<meta name="twitter:image" content="${escapeAttribute(ogImage)}">`,
    `<link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM Context">`,
  ]

  if (canonical) {
    tags.push(`<link rel="canonical" href="${escapeAttribute(canonical)}">`)
    tags.push(`<meta property="og:url" content="${escapeAttribute(canonical)}">`)
  }

  if (ampUrl) {
    tags.push(`<link rel="amphtml" href="${escapeAttribute(ampUrl)}">`)
  }

  if (noindex) tags.push('<meta name="robots" content="noindex,follow">')
  if (jsonLd) tags.push(`<script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`)

  return tags.join('\n    ')
}

// 把壳层的 title 换成页面自己的 head，并向 #app 内注入预渲染内容。
// Vue mount 会接管 #app，因此这部分内容只对爬虫与无 JS 环境生效。
const renderPage = ({ head, body }) => shellHtml
  // 壳层自带的 description、canonical 与 amphtml 先移除，否则会与页面自己的重复。
  .replace(/\s*<meta name="description"[^>]*>/g, '')
  .replace(/\s*<meta property="og:[^>]*>/g, '')
  .replace(/\s*<meta name="twitter:[^>]*>/g, '')
  .replace(/\s*<link rel="canonical"[^>]*>/g, '')
  .replace(/\s*<link rel="amphtml"[^>]*>/g, '')
  .replace(/\s*<link rel="alternate"[^>]*>/g, '')
  .replace(/<title>[\s\S]*?<\/title>/, head)
  .replace('<div id="app"></div>', `<div id="app">${body}</div>`)

// Google AMP 样板代码 (AMP Boilerplate)
const ampBoilerplate = `<style amp-boilerplate>body{-webkit-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-moz-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-ms-animation:-amp-start 8s steps(1,end) 0s 1 normal both;animation:-amp-start 8s steps(1,end) 0s 1 normal both}@-webkit-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-moz-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-ms-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-o-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}</style><noscript><style amp-boilerplate>body{-webkit-animation:none;-moz-animation:none;-ms-animation:none;animation:none}</style></noscript>`

// Google AMP 移动端优化样式 (严格遵守 AMP 规范：无 !important，单标签内嵌，遵循 better-ui 设计工程规范)
const ampCss = `
:root {
  --amp-font: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  --amp-bg: #f8fafc;
  --amp-card-bg: #ffffff;
  --amp-border: #e2e8f0;
  --amp-border-subtle: #f1f5f9;
  --amp-text: #0f172a;
  --amp-text-muted: #64748b;
  --amp-primary: #1e66d1;
  --amp-primary-text: #ffffff;
  --amp-star: #d97706;
  --amp-star-bg: #fef3c7;
  --amp-tag-bg: #f1f5f9;
  --amp-card-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02);
  --amp-card-shadow-hover: 0 6px 16px rgba(0, 0, 0, 0.07);
  --amp-img-outline: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
}
@media (prefers-color-scheme: dark) {
  :root {
    --amp-bg: #0b0f19;
    --amp-card-bg: #131b2e;
    --amp-border: #1e293b;
    --amp-border-subtle: #182235;
    --amp-text: #f8fafc;
    --amp-text-muted: #94a3b8;
    --amp-primary: #3b82f6;
    --amp-primary-text: #ffffff;
    --amp-star: #fbbf24;
    --amp-star-bg: #382710;
    --amp-tag-bg: #1e293b;
    --amp-card-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
    --amp-card-shadow-hover: 0 6px 20px rgba(0, 0, 0, 0.4);
    --amp-img-outline: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
  }
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: var(--amp-font);
  background: var(--amp-bg);
  color: var(--amp-text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  padding: 0 0 calc(48px + env(safe-area-inset-bottom, 0px));
}
button, a {
  touch-action: manipulation;
}
.amp-header {
  background: var(--amp-card-bg);
  border-bottom: 1px solid var(--amp-border);
  padding: 10px 16px;
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  backdrop-filter: blur(12px);
}
.amp-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--amp-text);
}
.amp-brand-title {
  font-size: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;
}
.amp-badge-tag {
  font-size: 10px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 6px;
  background: rgba(30, 102, 209, 0.1);
  color: var(--amp-primary);
  border: 1px solid rgba(30, 102, 209, 0.22);
}
.amp-switch-full {
  font-size: 12px;
  font-weight: 600;
  color: var(--amp-primary);
  text-decoration: none;
  padding: 6px 12px;
  border: 1px solid var(--amp-border);
  border-radius: 8px;
  min-height: 34px;
  display: flex;
  align-items: center;
  background: var(--amp-card-bg);
  transition: transform 0.12s ease, border-color 0.12s ease;
}
.amp-switch-full:active {
  transform: scale(0.96);
}
.amp-cat-bar {
  position: sticky;
  top: 55px;
  z-index: 90;
  background: var(--amp-card-bg);
  border-bottom: 1px solid var(--amp-border);
  padding: 8px 16px;
}
.amp-cat-scroll {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.amp-cat-scroll::-webkit-scrollbar {
  display: none;
}
.amp-cat-pill {
  white-space: nowrap;
  font-size: 12.5px;
  font-weight: 500;
  padding: 5px 12px;
  background: var(--amp-bg);
  border: 1px solid var(--amp-border);
  border-radius: 16px;
  text-decoration: none;
  color: var(--amp-text);
  flex-shrink: 0;
  min-height: 30px;
  display: flex;
  align-items: center;
  transition: transform 0.12s ease, background-color 0.12s ease, border-color 0.12s ease;
}
.amp-cat-pill:hover {
  border-color: var(--amp-primary);
  color: var(--amp-primary);
}
.amp-cat-pill:active {
  transform: scale(0.96);
}
.amp-container {
  max-width: 680px;
  margin: 0 auto;
  padding: 16px;
}
.amp-breadcrumb {
  font-size: 13px;
  color: var(--amp-text-muted);
  margin-bottom: 16px;
}
.amp-breadcrumb a {
  color: var(--amp-primary);
  text-decoration: none;
}
.amp-section {
  margin-bottom: 24px;
  scroll-margin-top: 110px;
}
.amp-section-title {
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--amp-border);
}
.amp-section-count {
  font-size: 12px;
  color: var(--amp-text-muted);
  font-weight: 500;
}
.amp-card {
  display: block;
  background: var(--amp-card-bg);
  border: 1px solid var(--amp-border);
  border-radius: 12px;
  box-shadow: var(--amp-card-shadow);
  padding: 14px;
  margin-bottom: 12px;
  text-decoration: none;
  color: inherit;
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
}
.amp-card:hover {
  border-color: var(--amp-primary);
  box-shadow: var(--amp-card-shadow-hover);
}
.amp-card:active {
  transform: scale(0.985);
}
.amp-card-top {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}
.amp-card-icon {
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: var(--amp-img-outline);
}
.amp-card-meta {
  flex: 1;
  min-width: 0;
}
.amp-card-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.amp-card-name {
  font-size: 15.5px;
  font-weight: 700;
  color: var(--amp-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.amp-card-arrow {
  font-size: 14px;
  color: var(--amp-text-muted);
  transition: transform 0.15s ease, color 0.15s ease;
  margin-left: auto;
}
.amp-card:hover .amp-card-arrow {
  transform: translateX(2px);
  color: var(--amp-primary);
}
.amp-star-badge {
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  font-weight: 600;
  color: var(--amp-star);
  background: var(--amp-star-bg);
  padding: 1px 7px;
  border-radius: 10px;
  flex-shrink: 0;
}
.amp-card-desc {
  font-size: 13.5px;
  color: var(--amp-text-muted);
  line-height: 1.5;
  margin-bottom: 10px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.amp-card-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.amp-tag {
  font-size: 11px;
  padding: 2px 7px;
  background: var(--amp-tag-bg);
  color: var(--amp-text-muted);
  border-radius: 5px;
}
.amp-hero {
  background: var(--amp-card-bg);
  border: 1px solid var(--amp-border);
  border-radius: 14px;
  box-shadow: var(--amp-card-shadow);
  padding: 24px 20px;
  margin-bottom: 20px;
  text-align: center;
}
.amp-hero-icon {
  margin: 0 auto 14px;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: var(--amp-img-outline);
}
.amp-hero h1 {
  font-size: 24px;
  font-weight: 800;
  margin-bottom: 8px;
  color: var(--amp-text);
}
.amp-hero-desc {
  font-size: 14.5px;
  color: var(--amp-text-muted);
  line-height: 1.6;
  margin: 12px 0 20px;
}
.amp-btn-row {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.amp-btn-primary {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--amp-primary);
  color: var(--amp-primary-text);
  text-decoration: none;
  font-weight: 600;
  font-size: 15px;
  min-height: 48px;
  padding: 12px 20px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(30, 102, 209, 0.25);
  transition: transform 0.12s ease, opacity 0.12s ease;
}
.amp-btn-primary:active {
  transform: scale(0.96);
  opacity: 0.95;
}
.amp-btn-secondary {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--amp-tag-bg);
  color: var(--amp-text);
  border: 1px solid var(--amp-border);
  text-decoration: none;
  font-weight: 500;
  font-size: 14px;
  min-height: 44px;
  padding: 10px 18px;
  border-radius: 10px;
  transition: transform 0.12s ease, background-color 0.12s ease;
}
.amp-btn-secondary:active {
  transform: scale(0.96);
}
.amp-content-box {
  background: var(--amp-card-bg);
  border: 1px solid var(--amp-border);
  border-radius: 12px;
  box-shadow: var(--amp-card-shadow);
  padding: 18px;
  margin-bottom: 16px;
}
.amp-content-box h2 {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--amp-border);
  padding-bottom: 8px;
  color: var(--amp-text);
}
.amp-content-box p {
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--amp-text);
}
.amp-feature-list {
  list-style: none;
}
.amp-feature-list li {
  font-size: 14px;
  line-height: 1.6;
  padding: 8px 0;
  border-bottom: 1px dashed var(--amp-border-subtle);
  color: var(--amp-text);
}
.amp-feature-list li:last-child {
  border-bottom: none;
}
.amp-facts-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;
}
.amp-facts-table td {
  padding: 9px 4px;
  border-bottom: 1px solid var(--amp-border-subtle);
}
.amp-facts-table td.label {
  color: var(--amp-text-muted);
  width: 100px;
  font-weight: 500;
}
.amp-footer {
  text-align: center;
  font-size: 12px;
  color: var(--amp-text-muted);
  margin-top: 32px;
  padding: 20px 0;
  border-top: 1px solid var(--amp-border);
}
.amp-footer a {
  color: var(--amp-primary);
  text-decoration: none;
}
`

// 渲染符合 Google AMP 规范的纯净 HTML 文档
const renderAmpPage = ({ title, description, canonicalPath, body, jsonLd }) => {
  const canonical = siteUrl + (canonicalPath === '/' ? '/' : canonicalPath)
  return `<!doctype html>
<html amp lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <title>${escapeHtml(title)}</title>
    <link rel="canonical" href="${escapeAttribute(canonical)}">
    <meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1">
    <meta name="description" content="${escapeAttribute(description)}">
    <link rel="icon" type="image/png" href="/logo.png">
    <link rel="apple-touch-icon" href="/logo.png">
    ${ampBoilerplate}
    <script async src="https://cdn.ampproject.org/v0.js"></script>
    ${jsonLd ? `<script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>` : ''}
    <style amp-custom>${ampCss}</style>
  </head>
  <body>
    ${body}
  </body>
</html>`
}

const writePage = async (routePath, html) => {
  const segments = routeSegments(routePath)
  assertRouteIds(...segments)
  await writeDistText([...segments, 'index.html'].join('/'), html)
}

const categories = (mockData.categories || [])
  .slice()
  .sort((left, right) => (left.order ?? 0) - (right.order ?? 0))

const allSites = categories.flatMap((category) => (category.sites || []).map((site) => ({ category, site })))

const recordFor = (site) => {
  const repository = site.githubRepo || ''
  return repository ? catalogByRepository.get(repository.toLowerCase()) || null : null
}

const productPath = (category, site) => `/product/${category.id}/${site.id}`
const ampProductPath = (category, site) => `/amp/product/${category.id}/${site.id}`

const categoryDescriptions = {
  'featured-agents': '头部 Agent 分类收录了全球最具技术突破性的顶级开源自主软件开发与通用任务执行智能体。涵盖端到端软件工程闭环、多智能体通信网关与长周期任务 Harness，具备在隔离沙箱中自主理解业务需求、运行终端命令与修复代码缺陷的能力。适合追求高成熟度、开箱即用的技术团队与资深架构师作为首选生产力工具。',
  'agents': '通用 Agent 分类汇聚了开源社区覆盖面最广的编程辅助、自主搜索与办公自动化全流程智能体平台。各个项目提供了标准化的 ReAct 推理循环、动态工具调用与短期反思纠错机制，广泛支持主流商业与本地私有化大模型。是二次开发自研智能体与企业内部业务赋能的基础中枢引擎。',
  'pi-agents': 'Pi 类 Agent 专区专注于树莓派（Raspberry Pi）、嵌入式微控制器与边缘物联网芯片上的轻量化自主代理部署。针对低算力、受限内存与离线弱网环境进行了高度指令精简与模型量化，实现低延迟本地自主控制与传感器联动。为家庭自动化、边缘机器视觉与便携式自主机器人系统提供低功耗的智能大脑。',
  'vertical-agents': '垂直类 Agent 精选针对金融量化交易、学术研究文献分析、医疗健康问答与法律条款审查等高门槛行业场景打造的专业智能体。系统内嵌领域行业专有知识库与深度核验工具链，通过多阶段链条推理与事实对照规避大模型幻觉风险。显著提升垂直行业专家的复杂信息提炼与日常决策分析效能。',
  'writing-agents': '写作与笔记类 Agent 专区致力于构建下一代知识管理系统、个人第二大脑与长篇文档自动化协同起草引擎。智能体深度结合本地 Markdown 文件库、网页深度剪藏与高维向量检索，实现从碎片灵感捕捉到结构化万字长文的一键成型。帮助研究员、学者与创意创作者构筑无缝连接的沉浸式知识工作流。',
  'dsh-agents': 'DSH 与 Harness 评估套件专区收录了专注于智能体基准性能评测、任务沙箱安全隔离与多子智能体路由调度的核心基建平台。为开发者提供具备确定性、可严谨复现的自动化评测场景与故障归因分析，是生产级智能体上线前不可或缺的安全防护网。有效隔离外部不可信代码运行风险并精准量化自主决策完成率。',
  'design-agents': 'Design Agent 设计创意类专区涵盖从自然语言输入直接推导交互原型、生成符合设计系统规范的界面组件与自适应样式的端到端智能体。深度融合现代前端布局规范、组件库标准与多模态视觉生成，极大缩短从产品构思到可运行前端代码之间的转化链路。助力独立开发者与设计师极速实现界面概念验证。',
  'closed-source-agents': '不开源 Agent 专区收录了业内顶尖的商业化闭源自主智能体与主动式个人助手。涵盖桌面级个人第二大脑与深度研究助理、具备自主屏幕与软件交互能力的桌面 AI 队友、深度嵌入通讯软件的主动式随身助理，以及面向长篇小说与专业写作的本地优先 Agent 工作台。该分类聚焦开箱即用的高完成度体验，支持用户自备大模型凭据（BYO AI / BYOK）或全本地隐私运行，在保障高生产力交付的同时兼顾企业与个人商业数据安全。',
  'self-hosted-tools': '自建工具与本地部署框架专区精选专为开发者自制专属 Agent 打造的开源轻量运行时、编排引擎与组件库。该分类着重解决数据不出域、内网私有部署与定制化 API 鉴权等刚性需求，提供轻量易控的开发范式。开发者无需依赖闭源云端托管服务，即可依托本地开源模型快速构建完全自主可控的企业级业务智能体。',
}

// 首页：H1 带核心词，每个分类提供 2~3 句信息密集导语与数据统计，并增设 FAQ 问答区块供 AI 引擎精确引用。
const buildHomeBody = () => {
  const sections = categories.map((category) => {
    const intro = categoryDescriptions[category.id] || categoryDescriptions[category.name] || `${category.name} 分类持续追踪高质量开源智能体与配套工具，为开发者与研究团队提供清晰的技术选型参考与落地指南。`
    const items = (category.sites || []).map((site) => {
      const record = recordFor(site)
      const description = record?.shortDescription || site.description || ''
      return `<li><a href="${escapeAttribute(productPath(category, site))}">${escapeHtml(site.name)}</a>
            <span>${escapeHtml(description)}</span></li>`
    }).join('\n          ')

    return `<section class="category-section" id="category-${category.id}">
        <h2>${escapeHtml(category.name)}</h2>
        <p class="category-intro">${escapeHtml(intro)}</p>
        <p class="category-meta">本分类精选收录 <strong>${category.sites?.length || 0}</strong> 款优质开源项目，支持多种操作系统与部署环境。</p>
        <ul>
          ${items}
        </ul>
      </section>`
  }).join('\n      ')

  const faqBlock = `
      <section class="faq-section" id="faq-section">
        <h2>AI Agent 选型与技术常见问题 (FAQ)</h2>
        <article class="faq-item">
          <h3>什么是 AI Agent（人工智能智能体），它与普通大模型聊天机器人有何区别？</h3>
          <p>AI Agent 具备明确的目标导向，拥有自主任务规划、环境感知、外部工具调用（Function Calling 与 MCP 协议）以及长期记忆反思能力。它能够通过自主行动与环境反馈闭环独立解决复杂工程问题，而不仅仅是被动生成单轮自然语言文本。</p>
        </article>
        <article class="faq-item">
          <h3>如何为开发团队选择适合的代码编写与软件工程 AI Agent？</h3>
          <p>若需要端到端自主接管工程 Issue 并编写修复代码，推荐配备完整容器隔离沙箱的 OpenHands；若追求桌面协同编程与多模型无缝切换，推荐 Cherry Studio 或面向现代前端的 t3code；对于跨智能体长流程协作任务，则建议采用 Harness 编排架构。</p>
        </article>
        <article class="faq-item">
          <h3>在本地私有化环境中部署自建 AI Agent 有哪些核心要求与开源推荐？</h3>
          <p>自建私有化 Agent 建议准备高吞吐本地推理服务（如 Ollama 或 vLLM）配合 Docker 隔离沙箱。选用“自建工具”专区收录的轻量级编排引擎，通过本地向量数据库连接私有知识，并采用标准 MCP 协议统一外部 API 权限审批，即可实现安全合规的数据不出域闭环。</p>
        </article>
        <article class="faq-item">
          <h3>什么是 Model Context Protocol (MCP) 以及它如何赋能智能体生态？</h3>
          <p>Model Context Protocol (MCP) 是开放通用的模型上下文与工具连接协议。它规范化了大模型与外部本地文件、数据库、网络服务之间的通讯接口，开发者仅需实现一次标准 MCP Server 即可在 Claude、Cursor、Cline 等支持该协议的客户端中即插即用。</p>
        </article>
      </section>`

  const footerBlock = `
      <footer class="site-prerender-footer">
        <p>© 2026 AI Agent 导航 (<a href="${siteUrl}/">${siteUrl.replace(/^https?:\/\//, '')}</a>) · 持续跟进全球开源智能体生态</p>
        <nav aria-label="页脚导航">
          <a href="/about">关于本站与收录标准</a> | 
          <a href="/privacy">隐私政策与免责声明</a> | 
          <a href="/updates">更新动态</a> | 
          <a href="/skills">Agent Skills 专区</a> | 
          <a href="/mcp">MCP Servers 协议中心</a> | 
          <a href="/llms.txt" target="_blank" rel="noopener">llms.txt</a> | 
          <a href="https://github.com/pyiy/Agent-Nav" target="_blank" rel="noopener noreferrer">GitHub 仓库</a> | 
          <a href="https://github.com/pyiy/Agent-Nav/issues" target="_blank" rel="noopener noreferrer">建议与反馈 (Contact)</a>
        </nav>
      </footer>`

  return `<div id="prerendered-home">
      <header>
        <h1>AI Agent 工具导航：${allSites.length} 款开源 Agent 与自建工具精选</h1>
        <p>持续跟进全球开源 AI Agent 生态，涵盖 ${categories.length} 个分类、${allSites.length} 个条目，每个项目提供中文介绍、架构特性、适用平台与 GitHub 实时更新时间。</p>
      </header>
      <main>
        ${sections}
        ${faqBlock}
      </main>
      ${footerBlock}
    </div>`
}

// 首页 AMP 极速移动端视图
const buildHomeAmpBody = () => {
  const catNav = `<div class="amp-cat-bar"><div class="amp-cat-scroll">${categories.map((c) => `<a href="#category-${c.id}" class="amp-cat-pill">${escapeHtml(c.name)}</a>`).join('')}</div></div>`

  const sections = categories.map((cat) => {
    const cards = (cat.sites || []).map((site) => {
      const rec = recordFor(site)
      const stars = rec?.stars || 0
      const desc = rec?.shortDescription || site.description || ''
      const iconUrl = getAmpIconUrl(site)
      return `<a class="amp-card" href="${escapeAttribute(ampProductPath(cat, site))}">
        <div class="amp-card-top">
          <amp-img class="amp-card-icon" src="${escapeAttribute(iconUrl)}" width="40" height="40" layout="fixed" alt="${escapeAttribute(site.name)}">
            <amp-img fallback src="/logo.png" width="40" height="40" layout="fixed" alt="icon"></amp-img>
          </amp-img>
          <div class="amp-card-meta">
            <div class="amp-card-name-row">
              <span class="amp-card-name">${escapeHtml(site.name)}</span>
              ${stars ? `<span class="amp-star-badge">★ ${formatStars(stars)}</span>` : ''}
              <span class="amp-card-arrow">→</span>
            </div>
          </div>
        </div>
        <div class="amp-card-desc">${escapeHtml(desc)}</div>
        <div class="amp-card-tags">
          <span class="amp-tag">${escapeHtml(cat.name)}</span>
          ${rec?.language ? `<span class="amp-tag">${escapeHtml(rec.language)}</span>` : ''}
        </div>
      </a>`
    }).join('\n      ')

    return `<section class="amp-section" id="category-${cat.id}">
      <div class="amp-section-title">
        <span>${escapeHtml(cat.name)}</span>
        <span class="amp-section-count">${cat.sites?.length || 0} 款</span>
      </div>
      ${cards}
    </section>`
  }).join('\n    ')

  return `
    <header class="amp-header">
      <a href="/amp" class="amp-brand">
        <amp-img src="/logo.png" width="28" height="28" layout="fixed" alt="Logo">
          <amp-img fallback src="/logo.png" width="28" height="28" layout="fixed" alt="Logo"></amp-img>
        </amp-img>
        <div><span class="amp-brand-title">AI Agent 导航 <span class="amp-badge-tag">⚡ 极速版</span></span></div>
      </a>
      <a href="/" class="amp-switch-full">完整交互版 →</a>
    </header>
    ${catNav}
    <main class="amp-container">
      ${sections}
    </main>
    <footer class="amp-footer">
      <p>© 2026 AI Agent 导航 | <a href="/">切换至完整交互版</a> | <a href="/updates">更新记录</a></p>
    </footer>
  `
}

// 产品页：H1 为产品名，正文用 catalog 里的中文详情与特性，并回链首页。
const buildProductBody = ({ category, site, record }) => {
  const shortDescription = record?.shortDescription || site.description || ''
  const detailed = record?.detailedDescription || shortDescription
  const features = record?.features?.length ? record.features : (site.features || [])
  const platforms = (record?.platforms || []).map((id) => platformLabels[id] || id)
  const lastUpdate = formatDate(record?.pushedAt)

  const parts = [
    `<nav><a href="/">首页</a> / <span>${escapeHtml(category.name)}</span></nav>`,
    `<h1>${escapeHtml(site.name)}</h1>`,
    `<p>${escapeHtml(shortDescription)}</p>`,
    `<h2>产品介绍</h2>`,
    `<p>${escapeHtml(detailed)}</p>`,
  ]

  if (features.length) {
    parts.push('<h2>主要特性</h2>')
    parts.push(`<ul>${features.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`)
  }

  parts.push('<h2>产品信息</h2>')
  const facts = [`<li>所属分类：${escapeHtml(category.name)}</li>`]
  if (platforms.length) facts.push(`<li>适用平台：${escapeHtml(platforms.join('、'))}</li>`)
  if (record?.language) facts.push(`<li>主要开发语言：${escapeHtml(record.language)}</li>`)
  if (lastUpdate) facts.push(`<li>最后更新：${escapeHtml(lastUpdate)}</li>`)
  if (site.url) facts.push(`<li><a href="${escapeAttribute(site.url)}" rel="nofollow noopener">产品主页</a></li>`)
  if (site.githubRepo) {
    const repoUrl = `https://github.com/${site.githubRepo}`
    facts.push(`<li><a href="${escapeAttribute(repoUrl)}" rel="nofollow noopener">GitHub 仓库</a></li>`)
  }
  parts.push(`<ul>${facts.join('')}</ul>`)

  return { html: `<div id="prerendered-product">${parts.join('\n      ')}</div>`, shortDescription, detailed }
}

// 产品页 AMP 极速移动端视图
const buildProductAmpBody = ({ category, site, record, canonicalPath }) => {
  const shortDescription = record?.shortDescription || site.description || ''
  const detailed = record?.detailedDescription || shortDescription
  const features = record?.features?.length ? record.features : (site.features || [])
  const platforms = (record?.platforms || []).map((id) => platformLabels[id] || id)
  const lastUpdate = formatDate(record?.pushedAt)
  const stars = record?.stars || 0
  const iconUrl = getAmpIconUrl(site)
  const repoUrl = site.githubRepo ? `https://github.com/${site.githubRepo}` : ''

  return `
    <header class="amp-header">
      <a href="/amp" class="amp-brand">
        <amp-img src="/logo.png" width="28" height="28" layout="fixed" alt="Logo">
          <amp-img fallback src="/logo.png" width="28" height="28" layout="fixed" alt="Logo"></amp-img>
        </amp-img>
        <div><span class="amp-brand-title">AI Agent 导航 <span class="amp-badge-tag">⚡ 极速版</span></span></div>
      </a>
      <a href="${escapeAttribute(canonicalPath)}" class="amp-switch-full">完整交互版 →</a>
    </header>
    <main class="amp-container">
      <nav class="amp-breadcrumb">
        <a href="/amp">首页</a> / <a href="/amp#category-${category.id}">${escapeHtml(category.name)}</a> / <span>${escapeHtml(site.name)}</span>
      </nav>

      <div class="amp-hero">
        <amp-img class="amp-hero-icon" src="${escapeAttribute(iconUrl)}" width="64" height="64" layout="fixed" alt="${escapeAttribute(site.name)}">
          <amp-img fallback src="/logo.png" width="64" height="64" layout="fixed" alt="icon"></amp-img>
        </amp-img>
        <h1>${escapeHtml(site.name)}</h1>
        ${stars ? `<span class="amp-star-badge">★ ${formatStars(stars)} GitHub Stars</span>` : ''}
        <p class="amp-hero-desc">${escapeHtml(shortDescription)}</p>
        <div class="amp-btn-row">
          ${site.url ? `<a href="${escapeAttribute(site.url)}" class="amp-btn-primary" target="_blank" rel="noopener noreferrer">访问产品官网 ↗</a>` : ''}
          ${repoUrl ? `<a href="${escapeAttribute(repoUrl)}" class="amp-btn-secondary" target="_blank" rel="noopener noreferrer">在 GitHub 查看仓库 ↗</a>` : ''}
        </div>
      </div>

      <div class="amp-content-box">
        <h2>产品介绍</h2>
        <p>${escapeHtml(detailed)}</p>
      </div>

      ${features.length ? `
      <div class="amp-content-box">
        <h2>主要特性</h2>
        <ul class="amp-feature-list">
          ${features.map(f => `<li>✓ ${escapeHtml(f)}</li>`).join('')}
        </ul>
      </div>` : ''}

      <div class="amp-content-box">
        <h2>产品信息</h2>
        <table class="amp-facts-table">
          <tr><td class="label">所属分类</td><td>${escapeHtml(category.name)}</td></tr>
          ${platforms.length ? `<tr><td class="label">适用平台</td><td>${escapeHtml(platforms.join('、'))}</td></tr>` : ''}
          ${record?.language ? `<tr><td class="label">开发语言</td><td>${escapeHtml(record.language)}</td></tr>` : ''}
          ${lastUpdate ? `<tr><td class="label">最后更新</td><td>${escapeHtml(lastUpdate)}</td></tr>` : ''}
        </table>
      </div>
    </main>
    <footer class="amp-footer">
      <p>© 2026 AI Agent 导航 | <a href="${escapeAttribute(canonicalPath)}">切换至完整交互版</a> | <a href="/amp">返回 AMP 首页</a></p>
    </footer>
  `
}

const siteTitle = mockData.title || 'AI Agent 导航'
const sitemapEntries = []
let ampPageCount = 0

// 首页 canonical 与 AMP
const homeTitle = `AI Agent 工具导航 | ${allSites.length} 款开源 Agent 精选 - ${siteTitle}`
const homeDescription = toMetaDescription(
  `持续整理 ${allSites.length} 款开源 AI Agent 与自建工具，分为头部 Agent、写作笔记、垂直领域等 ${categories.length} 个分类，每个项目附中文介绍、适用平台与 GitHub 最后更新时间。`
)

const organizationJsonLd = {
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: 'AI Agent 导航',
  url: siteUrl + '/',
  logo: {
    '@type': 'ImageObject',
    url: `${siteUrl}/logo.png`,
    width: 256,
    height: 256,
  },
  sameAs: [
    'https://github.com/pyiy/Agent-Nav',
    'https://github.com/pyiy',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'technical support',
    url: 'https://github.com/pyiy/Agent-Nav/issues',
  },
}

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: siteTitle,
      url: siteUrl + '/',
      inLanguage: 'zh-CN',
      description: homeDescription,
      publisher: { '@id': `${siteUrl}/#organization` },
    },
    organizationJsonLd,
  ],
}

// 写入 Canonical 首页 (带 amphtml 声明)
await writePage('/', renderPage({
  head: buildHead({
    title: homeTitle,
    description: homeDescription,
    canonicalPath: '/',
    ampPath: '/amp',
    jsonLd: homeJsonLd,
  }),
  body: buildHomeBody(),
}))

// 写入 Google AMP 首页
await writePage('/amp', renderAmpPage({
  title: `${homeTitle} (AMP 极速版)`,
  description: homeDescription,
  canonicalPath: '/',
  body: buildHomeAmpBody(),
  jsonLd: homeJsonLd,
}))
ampPageCount += 1

sitemapEntries.push({ loc: siteUrl + '/', lastmod: isoDate(catalog.generatedAt), priority: '1.0' })
sitemapEntries.push({ loc: siteUrl + '/amp', lastmod: isoDate(catalog.generatedAt), priority: '0.9' })
sitemapEntries.push({ loc: siteUrl + '/skills', lastmod: isoDate(catalog.generatedAt), priority: '0.9' })
sitemapEntries.push({ loc: siteUrl + '/mcp', lastmod: isoDate(catalog.generatedAt), priority: '0.9' })
sitemapEntries.push({ loc: siteUrl + '/updates', lastmod: isoDate(catalog.generatedAt), priority: '0.8' })
sitemapEntries.push({ loc: siteUrl + '/about', lastmod: isoDate(catalog.generatedAt), priority: '0.8' })
sitemapEntries.push({ loc: siteUrl + '/privacy', lastmod: isoDate(catalog.generatedAt), priority: '0.7' })

// 产品级 AMP 页默认不再生成：292 页约占 dist 的一半，但 sitemap 从未收录它们，
// AMP 也不再是 Google 的收录前提。旧 URL 由 public/_redirects 的 301 兜底。
// 需要在某个分支临时全量验证时，设 AMP_PRODUCT_PAGES=1 即可恢复。
const generateProductAmpPages = process.env.AMP_PRODUCT_PAGES === '1'

// 产品页生成 (Canonical，可选 AMP)
for (const { category, site } of allSites) {
  const record = recordFor(site)
  const { html, shortDescription } = buildProductBody({ category, site, record })
  const routePath = productPath(category, site)
  const ampPath = generateProductAmpPages ? ampProductPath(category, site) : undefined

  const title = `${site.name} - ${category.name} | ${siteTitle}`
  const description = toMetaDescription(shortDescription || `${site.name} 的产品介绍与适用平台。`)

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: site.name,
    description: shortDescription,
    applicationCategory: category.name,
    url: site.url || (site.githubRepo ? `https://github.com/${site.githubRepo}` : undefined),
  }

  // 1. 写入 Canonical 产品页
  await writePage(routePath, renderPage({
    head: buildHead({
      title,
      description,
      canonicalPath: routePath,
      ampPath,
      jsonLd: productJsonLd,
    }),
    body: html,
  }))

  // 2. 写入 Google AMP 产品页（默认关闭，见 generateProductAmpPages）
  if (generateProductAmpPages) {
    await writePage(ampPath, renderAmpPage({
      title: `${title} (AMP)`,
      description,
      canonicalPath: routePath,
      body: buildProductAmpBody({ category, site, record, canonicalPath: routePath }),
      jsonLd: productJsonLd,
    }))
    ampPageCount += 1
  }

  sitemapEntries.push({
    loc: siteUrl + routePath,
    lastmod: isoDate(record?.pushedAt || catalog.generatedAt),
    priority: '0.7',
  })
}

const updateHistory = JSON.parse(await readFile(resolve(rootDirectory, 'public/data/update-history.json'), 'utf8'))
const articles = updateHistory.slice(0, 15).map((entry) => {
  const itemsHtml = entry.items ? `<ul>${entry.items.map((it) => `<li><strong>${escapeHtml(it.name)}</strong>（${escapeHtml(it.category)}）：${escapeHtml(it.detail)}</li>`).join('')}</ul>` : ''
  return `<article>
    <h2>${escapeHtml(entry.title)} <small>(${escapeHtml(entry.date)})</small></h2>
    <p>${escapeHtml(entry.summary)}</p>
    ${itemsHtml}
  </article>`
}).join('\n      ')

const updatesPrerenderHtml = `<div id="prerendered-updates">
    <nav><a href="/">首页</a> / <span>更新记录</span></nav>
    <h1>GitHub 数据抓取与更新历史记录</h1>
    <p>AI Agent 导航每日与 GitHub 开源数据同步，记录生态演进轨迹与 Star 降序排名变动。</p>
    ${articles}
  </div>`

const ampArticles = updateHistory.slice(0, 15).map((entry) => {
  const itemsHtml = entry.items ? `<ul class="amp-feature-list">${entry.items.map((it) => `<li><strong>${escapeHtml(it.name)}</strong>（${escapeHtml(it.category)}）：${escapeHtml(it.detail)}</li>`).join('')}</ul>` : ''
  return `<div class="amp-content-box">
    <h2>${escapeHtml(entry.title)} <span class="amp-section-count">${escapeHtml(entry.date)}</span></h2>
    <p>${escapeHtml(entry.summary)}</p>
    ${itemsHtml}
  </div>`
}).join('\n      ')

const updatesAmpBody = `
  <header class="amp-header">
    <a href="/amp" class="amp-brand">
      <amp-img src="/logo.png" width="28" height="28" layout="fixed" alt="Logo">
        <amp-img fallback src="/logo.png" width="28" height="28" layout="fixed" alt="Logo"></amp-img>
      </amp-img>
      <div><span class="amp-brand-title">更新记录 (AMP)</span></div>
    </a>
    <a href="/updates" class="amp-switch-full">完整交互版 →</a>
  </header>
  <main class="amp-container">
    <nav class="amp-breadcrumb"><a href="/amp">首页</a> / <span>更新记录</span></nav>
    <div class="amp-section">
      <div class="amp-section-title">
        <span>GitHub 数据每日同步记录</span>
      </div>
    </div>
    ${ampArticles}
  </main>
  <footer class="amp-footer">
    <p>© 2026 AI Agent 导航 | <a href="/updates">切换至完整版</a> | <a href="/amp">返回首页</a></p>
  </footer>
`

// 独立专区页：Skills、MCP 与更新记录、关于本站、隐私政策
const showcaseRoutes = [
  {
    path: '/skills',
    title: `Agent Skills 专区 | 规范标准与 Prompt 指令 - ${siteTitle}`,
    description: '精选开源 Agent Skills，提供 Bento 画廊网格、沉浸式 SOP 研读工作台与一键安装指令。',
    body: '',
  },
  {
    path: '/mcp',
    title: `MCP Servers 专区 | Model Context Protocol 工具集 - ${siteTitle}`,
    description: '精选 Model Context Protocol (MCP) Servers，提供一键生成 Claude/Cursor/Windsurf/Cline 配置。',
    body: '',
  },
  {
    path: '/updates',
    title: `更新记录 | GitHub 每日同步与收录动态 - ${siteTitle}`,
    description: '查看 AI Agent 导航每日从 GitHub 自动同步的数据变更、新收录项目以及 Star 排名调整记录。',
    body: updatesPrerenderHtml,
    ampPath: '/amp/updates',
  },
  {
    path: '/about',
    title: `关于本站与收录标准 - ${siteTitle}`,
    description: '了解 AI Agent 导航的建站宗旨、开源收录标准、GitHub 每日自动化同步机制与社区反馈方式。',
    body: `<div id="prerendered-about">
      <nav><a href="/">首页</a> / <span>关于本站</span></nav>
      <h1>关于 AI Agent 导航</h1>
      <p>AI Agent 导航（${siteUrl.replace(/^https?:\/\//, '')}）是一个专注于全球开源 AI 智能体、Agent Skills 规范以及 Model Context Protocol (MCP) 工具集的现代化精选导航大厅。</p>
      <h2>建站宗旨与使命</h2>
      <p>随着大语言模型与自主智能体技术的飞速演进，开源生态中涌现了大量前沿项目。本站致力于每日持续追踪 GitHub 上的高星开源智能体，为开发者、研究人员及企业团队提供透明、及时、客观的选型决策参考。</p>
      <h2>项目收录原则</h2>
      <ul>
        <li>代码完全开源：项目需遵循主流开源许可协议（如 MIT、Apache-2.0、BSD、GPL 等），具备公开可访问的代码仓库。</li>
        <li>工程架构完备：拥有清晰的架构设计、规范的文档与活跃的社区维护记录。</li>
        <li>结构化中文导读：为每个工具提供准确的中文功能定位、平台标签与架构亮点。</li>
      </ul>
      <h2>开发者联络与社区反馈 (Contact)</h2>
      <p>本平台代码遵循 MIT 协议开源。欢迎通过 GitHub 提交新工具推荐与缺陷反馈：</p>
      <p><a href="https://github.com/pyiy/Agent-Nav" target="_blank" rel="noopener noreferrer">GitHub 仓库</a> | <a href="https://github.com/pyiy/Agent-Nav/issues" target="_blank" rel="noopener noreferrer">提交 Issue 反馈</a></p>
    </div>`,
  },
  {
    path: '/privacy',
    title: `隐私政策与免责声明 - ${siteTitle}`,
    description: 'AI Agent 导航的隐私保护原则、零 Cookie 追踪声明、开源数据免责声明与第三方外部链接说明。',
    body: `<div id="prerendered-privacy">
      <nav><a href="/">首页</a> / <span>隐私政策与免责声明</span></nav>
      <h1>隐私政策与免责声明</h1>
      <h2>隐私保护原则与零 Cookie 追踪</h2>
      <p>AI Agent 导航高度重视您的隐私权利。本站为纯静态部署的开源 Web 应用，不使用任何跨站用户追踪 Cookie，不收集用户的个人身份信息（PII）。用户在站内的本地收藏等偏好设置均直接保存在您本地浏览器的 localStorage 中，数据完全留存在您的本地设备上。</p>
      <h2>开源数据与免责声明</h2>
      <p>本站所收录的项目介绍、Star 数量、开发语言与最后更新时间等数据来源于 GitHub 官方公共 API 与开源仓库公开信息。所有项目的版权归原作者所有。本站尽力确保信息的准确性与时效性，但不对第三方软件的可用性、安全性或服务持续性提供任何形式的明示或暗示担保。</p>
      <h2>第三方外部链接</h2>
      <p>本站包含跳转至各开源项目官网与 GitHub 仓库的外部链接。这些外部网站拥有独立的隐私政策与使用条款，请用户自行核查与遵守。</p>
    </div>`,
  },
]

for (const { path, title, description, body, ampPath } of showcaseRoutes) {
  await writePage(path, renderPage({
    head: buildHead({
      title,
      description,
      canonicalPath: path,
      ampPath,
      noindex: false,
    }),
    body: body || '',
  }))
}

if (updatesAmpBody) {
  await writePage('/amp/updates', renderAmpPage({
    title: `更新记录 (AMP) - ${siteTitle}`,
    description: '查看 AI Agent 导航每日从 GitHub 自动同步的数据变更、新收录项目以及 Star 排名调整记录。',
    canonicalPath: '/updates',
    body: updatesAmpBody,
  }))
  ampPageCount += 1
}

// 后台页必须拿到空壳（/test 已下线：它是开发期的环境变量探针，不该出现在产线）
const appShellRoutes = [
  { path: '/admin', title: `管理后台 - ${siteTitle}` },
]

for (const { path, title } of appShellRoutes) {
  await writePage(path, renderPage({
    head: buildHead({
      title,
      description: '站点内部页面，不对外公开。',
      canonicalPath: '',
      noindex: true,
    }),
    body: '',
  }))
}

// 真实 404
await writeFile(resolve(distDirectory, '404.html'), renderPage({
  head: buildHead({
    title: `页面不存在 - ${siteTitle}`,
    description: '请求的页面不存在，可返回首页继续浏览工具目录。',
    canonicalPath: '',
    noindex: true,
  }),
  body: '<div id="prerendered-404"><h1>页面不存在</h1><p><a href="/">返回首页</a></p></div>',
}))

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapEntries.map(({ loc, lastmod, priority }) => [
    '  <url>',
    `    <loc>${escapeHtml(loc)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n')),
  '</urlset>',
  '',
].join('\n')

await writeFile(resolve(distDirectory, 'sitemap.xml'), sitemapXml)

// 生成全量模型可读文本 llms-full.txt
const generateLlmsFullText = () => {
  const lines = [
    `# AI Agent 导航 - 全量开源项目与工具目录 (llms-full.txt)`,
    ``,
    `> 站点主页: ${siteUrl}/`,
    `> 仓库地址: https://github.com/pyiy/Agent-Nav`,
    `> 生成时间: ${new Date().toISOString()}`,
    `> 收录规模: ${categories.length} 个分类，共 ${allSites.length} 款精选开源 Agent 与工具`,
    ``,
    `---`,
    ``,
  ]

  for (const cat of categories) {
    const intro = categoryDescriptions[cat.id] || categoryDescriptions[cat.name] || ''
    lines.push(`## 分类：${cat.name} (${cat.sites?.length || 0} 款)`)
    if (intro) {
      lines.push(`${intro}`)
    }
    lines.push(``)

    for (const site of cat.sites || []) {
      const rec = recordFor(site)
      const stars = rec?.stars ? ` (${rec.stars} Stars)` : ''
      const lang = rec?.language ? ` [${rec.language}]` : ''
      const desc = rec?.detailedDescription || rec?.shortDescription || site.description || ''
      const url = site.url || (site.githubRepo ? `https://github.com/${site.githubRepo}` : '')
      const repo = site.githubRepo ? `https://github.com/${site.githubRepo}` : ''

      lines.push(`### ${site.name}${stars}${lang}`)
      if (url) lines.push(`- 官网/主页: ${url}`)
      if (repo && repo !== url) lines.push(`- GitHub: ${repo}`)
      if (desc) lines.push(`- 简介: ${desc}`)

      const feats = rec?.features?.length ? rec.features : (site.features || [])
      if (feats.length) {
        lines.push(`- 主要特性:`)
        for (const f of feats) {
          lines.push(`  * ${f}`)
        }
      }
      lines.push(``)
    }
    lines.push(`---`)
    lines.push(``)
  }

  return lines.join('\n')
}

// llms-full.txt 完全由导航数据派生，只写进构建产物。
// 早期还会回写 public/llms-full.txt 做“双份同步”，但该文件被 git 跟踪，
// 导致每次本地构建都把工作区弄脏，且容易把生成物当源码提交。
const llmsFullContent = generateLlmsFullText()
await writeFile(resolve(distDirectory, 'llms-full.txt'), llmsFullContent, 'utf8')

// 确保 _headers 与 llms.txt 同步至 dist
try {
  const headersContent = await readFile(resolve(rootDirectory, 'public/_headers'), 'utf8')
  await writeFile(resolve(distDirectory, '_headers'), headersContent, 'utf8')
} catch (error) {
  // Security headers are load-bearing: surface the failure instead of swallowing it.
  console.warn(`[seo] 未能同步 _headers 到 dist：${error.message}`)
}

try {
  const llmsContent = await readFile(resolve(rootDirectory, 'public/llms.txt'), 'utf8')
  await writeFile(resolve(distDirectory, 'llms.txt'), llmsContent, 'utf8')
} catch (error) {
  console.warn(`[seo] 未能同步 llms.txt 到 dist：${error.message}`)
}

// 自动生成 .well-known Agent 发现文件（A10）
const allSkills = skillCategories.flatMap((category) =>
  (category.sites || []).map((site) => ({
    id: site.id,
    name: site.name,
    category: site.categoryTag || category.name,
    install: site.installCommand || `npx skills add ${site.githubRepo || site.name}`,
    description: site.description || '',
    triggers: Array.isArray(site.triggers) ? site.triggers : [],
  })),
)
const skillsIndex = {
  $schema: 'https://agentskills.io/schema/index.json',
  name: 'agent-nav-skills',
  title: 'Agent Skills 专区索引',
  description: '精选开源 Agent Skills、Prompt SOP 规范与智能体行动工作台',
  version: '2.0.0',
  homepage: `${siteUrl}/skills`,
  repository: 'https://github.com/pyiy/Agent-Nav',
  count: allSkills.length,
  skills: allSkills,
}
await writeGeneratedText('.well-known/agent-skills/index.json', serializeGeneratedJson(skillsIndex))

const allMcpServers = mcpCategories.flatMap((category) =>
  (category.sites || []).map((site) => ({
    id: site.id,
    name: site.name,
    description: site.description || '',
    protocol: site.protocol || 'stdio',
    runtime: site.runtime || '',
    tools: Array.isArray(site.tools) ? site.tools : [],
  })),
)
const mcpCard = {
  $schema: 'https://modelcontextprotocol.io/schema/server-card.json',
  name: 'agent-nav-catalog',
  title: 'AI Agent 导航',
  description: '开源 AI Agent、Agent Skills 与 MCP Servers 精选导航大厅',
  version: '2.0.0',
  homepage: siteUrl,
  repository: 'https://github.com/pyiy/Agent-Nav',
  capabilities: { tools: true, resources: true, prompts: true },
  endpoints: {
    catalog: `${siteUrl}/data/repository-catalog.json`,
    mcp: `${siteUrl}/mcp`,
    skills: `${siteUrl}/skills`,
  },
  count: allMcpServers.length,
  servers: allMcpServers,
}
await writeGeneratedText('.well-known/mcp/server-card.json', serializeGeneratedJson(mcpCard))

const apiCatalogDoc = {
  apiCatalog: {
    version: '1.0.0',
    title: 'AI Agent 导航开放数据与 API 索引',
    endpoints: [
      { name: 'repository-catalog', description: '全量开源 AI Agent 仓库索引与元数据', url: `${siteUrl}/data/repository-catalog.json`, format: 'application/json' },
      { name: 'update-history', description: '每日同步变更与 Star 排名变动历史', url: `${siteUrl}/data/update-history.json`, format: 'application/json' },
      { name: 'llms-txt', description: '面向大语言模型的站点内容提炼指南', url: `${siteUrl}/llms.txt`, format: 'text/plain' },
      { name: 'agent-skills', description: 'Agent Skills 发现索引', url: `${siteUrl}/.well-known/agent-skills/index.json`, format: 'application/json' },
      { name: 'mcp-server-card', description: 'MCP Server 发现卡片', url: `${siteUrl}/.well-known/mcp/server-card.json`, format: 'application/json' },
    ],
  },
  endpoints: [
      { name: 'repository-catalog', description: '全量开源 AI Agent 仓库索引与元数据', url: `${siteUrl}/data/repository-catalog.json`, format: 'application/json' },
      { name: 'update-history', description: '每日同步变更与 Star 排名变动历史', url: `${siteUrl}/data/update-history.json`, format: 'application/json' },
      { name: 'llms-txt', description: '面向大语言模型的站点内容提炼指南', url: `${siteUrl}/llms.txt`, format: 'text/plain' },
      { name: 'agent-skills', description: 'Agent Skills 发现索引', url: `${siteUrl}/.well-known/agent-skills/index.json`, format: 'application/json' },
      { name: 'mcp-server-card', description: 'MCP Server 发现卡片', url: `${siteUrl}/.well-known/mcp/server-card.json`, format: 'application/json' },
    ],
  linkset: [
    { rel: 'llms', type: 'text/plain', href: `${siteUrl}/llms.txt` },
    { rel: 'llms-full', type: 'text/plain', href: `${siteUrl}/llms-full.txt` },
    { rel: 'agent-skills', type: 'application/json', href: `${siteUrl}/.well-known/agent-skills/index.json` },
    { rel: 'mcp-server-card', type: 'application/json', href: `${siteUrl}/.well-known/mcp/server-card.json` },
  ],
}
await writeGeneratedText('.well-known/api-catalog', serializeGeneratedJson(apiCatalogDoc))

console.log(`Agent 发现文件：${allSkills.length} 项 Skills、${allMcpServers.length} 个 MCP Server、${apiCatalogDoc.linkset.length} 条 linkset`)
// 自动化验证生成的 AMP 页面合规性 (Google AMP Validator 确定性检查)
const validatorInstance = await amphtmlValidator.getInstance()
const sampleAmpFiles = [
  resolve(distDirectory, 'amp', 'index.html'),
  resolve(distDirectory, 'amp', 'updates', 'index.html'),
]
if (generateProductAmpPages) {
  sampleAmpFiles.push(resolve(distDirectory, 'amp', 'product', 'vertical-agents', 'graft', 'index.html'))
}

for (const file of sampleAmpFiles) {
  const content = await readFile(file, 'utf8')
  const valResult = validatorInstance.validateString(content)
  if (valResult.status !== 'PASS') {
    console.error(`❌ [Google AMP Error] ${file}:`)
    for (const err of valResult.errors) {
      console.error(`   [${err.severity}] Line ${err.line}, Col ${err.col}: ${err.message}`)
    }
    throw new Error(`AMP validation failed on ${file}`)
  }
}

console.log(`预渲染页面：${allSites.length + 1}（首页 1 + 产品页 ${allSites.length}）`)
console.log(`Google AMP 页面：${ampPageCount}（首页 1 + 更新 1${generateProductAmpPages ? ` + 产品页 ${allSites.length}` : '；产品级 AMP 已关闭'}）[已通过 AMP Validator 认证]`)
console.log(`应用壳页：${appShellRoutes.length}（${appShellRoutes.map((item) => item.path).join('、')}）`)
console.log(`sitemap 收录：${sitemapEntries.length} 条`)
console.log(`站点域名：${siteUrl}`)
