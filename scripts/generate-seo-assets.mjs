// 构建后置步骤：为首页与产品页生成带真实内容的静态 HTML，并输出 sitemap.xml 与 404.html。
// 目的是让爬虫（尤其是 JS 渲染能力弱的百度）无需执行脚本即可读到内容。
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mockData } from '../src/mock/user_data/pyiy_agent_nav.js'

const rootDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distDirectory = resolve(rootDirectory, 'dist')
const siteUrl = (process.env.SITE_URL || 'https://away.nyc.mn').replace(/\/+$/, '')

// 低于该正文字数的产品页加 noindex，避免薄内容被批量收录。
const THIN_CONTENT_THRESHOLD = 210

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

const buildHead = ({ title, description, canonicalPath, noindex = false, jsonLd }) => {
  const canonical = canonicalPath ? siteUrl + canonicalPath : ''
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeAttribute(description)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${escapeAttribute(title)}">`,
    `<meta property="og:description" content="${escapeAttribute(description)}">`,
  ]

  if (canonical) {
    tags.push(`<link rel="canonical" href="${escapeAttribute(canonical)}">`)
    tags.push(`<meta property="og:url" content="${escapeAttribute(canonical)}">`)
  }

  if (noindex) tags.push('<meta name="robots" content="noindex,follow">')
  if (jsonLd) tags.push(`<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`)

  return tags.join('\n    ')
}

// 把壳层的 title 换成页面自己的 head，并向 #app 内注入预渲染内容。
// Vue mount 会接管 #app，因此这部分内容只对爬虫与无 JS 环境生效。
const renderPage = ({ head, body }) => shellHtml
  // 壳层自带的 description 与 canonical 先移除，否则会与页面自己的重复。
  .replace(/\s*<meta name="description"[^>]*>/g, '')
  .replace(/\s*<link rel="canonical"[^>]*>/g, '')
  .replace(/<title>[\s\S]*?<\/title>/, head)
  .replace('<div id="app"></div>', `<div id="app">${body}</div>`)

const writePage = async (routePath, html) => {
  const target = routePath === '/'
    ? resolve(distDirectory, 'index.html')
    : resolve(distDirectory, routePath.replace(/^\/+/, ''), 'index.html')
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, html)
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

// 首页：H1 带核心词，并把 7 个分类与全部条目写成真实链接，避免孤立页。
const buildHomeBody = () => {
  const sections = categories.map((category) => {
    const items = (category.sites || []).map((site) => {
      const record = recordFor(site)
      const description = record?.shortDescription || site.description || ''
      return `<li><a href="${escapeAttribute(productPath(category, site))}">${escapeHtml(site.name)}</a>
            <span>${escapeHtml(description)}</span></li>`
    }).join('\n          ')

    return `<section>
        <h2>${escapeHtml(category.name)}</h2>
        <ul>
          ${items}
        </ul>
      </section>`
  }).join('\n      ')

  return `<div id="prerendered-home">
      <h1>AI Agent 工具导航：${allSites.length} 款开源 Agent 与自建工具精选</h1>
      <p>持续跟进开源 AI Agent 生态，涵盖 ${categories.length} 个分类、${allSites.length} 个条目，每个项目提供中文介绍、适用平台与 GitHub 最后更新时间。</p>
      ${sections}
    </div>`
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

const siteTitle = mockData.title || 'away 导航'
const sitemapEntries = []
let thinCount = 0

// 首页
const homeTitle = `AI Agent 工具导航 | ${allSites.length} 款开源 Agent 精选 - ${siteTitle}`
const homeDescription = toMetaDescription(
  `持续整理 ${allSites.length} 款开源 AI Agent 与自建工具，分为头部 Agent、写作笔记、垂直领域等 ${categories.length} 个分类，每个项目附中文介绍、适用平台与 GitHub 最后更新时间。`
)

await writePage('/', renderPage({
  head: buildHead({
    title: homeTitle,
    description: homeDescription,
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteTitle,
      url: siteUrl + '/',
      description: homeDescription,
    },
  }),
  body: buildHomeBody(),
}))
sitemapEntries.push({ loc: siteUrl + '/', lastmod: isoDate(catalog.generatedAt), priority: '1.0' })
sitemapEntries.push({ loc: siteUrl + '/skills', lastmod: isoDate(catalog.generatedAt), priority: '0.9' })
sitemapEntries.push({ loc: siteUrl + '/mcp', lastmod: isoDate(catalog.generatedAt), priority: '0.9' })
sitemapEntries.push({ loc: siteUrl + '/updates', lastmod: isoDate(catalog.generatedAt), priority: '0.8' })

// 产品页
for (const { category, site } of allSites) {
  const record = recordFor(site)
  const { html, shortDescription, detailed } = buildProductBody({ category, site, record })
  const routePath = productPath(category, site)
  const bodyLength = (detailed || '').length + (record?.features || site.features || []).join('').length
  const isThin = bodyLength < THIN_CONTENT_THRESHOLD
  if (isThin) thinCount += 1

  const title = `${site.name} - ${category.name} | ${siteTitle}`
  const description = toMetaDescription(shortDescription || `${site.name} 的产品介绍与适用平台。`)

  await writePage(routePath, renderPage({
    head: buildHead({ title, description, canonicalPath: routePath, noindex: isThin }),
    body: html,
  }))

  // 薄内容页不进 sitemap，但保留页面与内链供用户访问。
  if (!isThin) {
    sitemapEntries.push({
      loc: siteUrl + routePath,
      lastmod: isoDate(record?.pushedAt || catalog.generatedAt),
      priority: '0.7',
    })
  }
}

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

let updatesPrerenderHtml = ''
try {
  const updateHistory = JSON.parse(await readFile(resolve(rootDirectory, 'public/data/update-history.json'), 'utf8'))
  const articles = updateHistory.slice(0, 15).map((entry) => {
    const itemsHtml = entry.items ? `<ul>${entry.items.map((it) => `<li><strong>${escapeHtml(it.name)}</strong>（${escapeHtml(it.category)}）：${escapeHtml(it.detail)}</li>`).join('')}</ul>` : ''
    return `<article>
      <h2>${escapeHtml(entry.title)} <small>(${escapeHtml(entry.date)})</small></h2>
      <p>${escapeHtml(entry.summary)}</p>
      ${itemsHtml}
    </article>`
  }).join('\n      ')

  updatesPrerenderHtml = `<div id="prerendered-updates">
      <nav><a href="/">首页</a> / <span>更新记录</span></nav>
      <h1>GitHub 数据抓取与更新历史记录</h1>
      <p>AI Agent 导航每日与 GitHub 开源数据同步，记录生态演进轨迹与 Star 降序排名变动。</p>
      ${articles}
    </div>`
} catch {
  // Fallback to empty if update history cannot be read
}

// 独立专区页：Skills、MCP 与更新记录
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
  },
]

for (const { path, title, description, body } of showcaseRoutes) {
  await writePage(path, renderPage({
    head: buildHead({
      title,
      description,
      canonicalPath: path,
      noindex: false,
    }),
    body: body || '',
  }))
}

// 后台与调试页必须拿到空壳：它们是纯客户端应用，
// 若回退到预渲染后的首页，用户在 JS 执行前会看到目录页而不是登录界面。
const appShellRoutes = [
  { path: '/admin', title: `管理后台 - ${siteTitle}` },
  { path: '/test', title: `环境变量测试 - ${siteTitle}` },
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

// 真实 404：Cloudflare Pages 在找不到文件时会用它并返回 404 状态码。
await writeFile(resolve(distDirectory, '404.html'), renderPage({
  head: buildHead({
    title: `页面不存在 - ${siteTitle}`,
    description: '请求的页面不存在，可返回首页继续浏览工具目录。',
    canonicalPath: '',
    noindex: true,
  }),
  body: '<div id="prerendered-404"><h1>页面不存在</h1><p><a href="/">返回首页</a></p></div>',
}))

console.log(`预渲染页面：${allSites.length + 1}（首页 1 + 产品页 ${allSites.length}）`)
console.log(`应用壳页：${appShellRoutes.length}（${appShellRoutes.map((item) => item.path).join('、')}）`)
console.log(`sitemap 收录：${sitemapEntries.length} 条`)
console.log(`薄内容标 noindex：${thinCount} 页（阈值 ${THIN_CONTENT_THRESHOLD} 字）`)
console.log(`站点域名：${siteUrl}`)
