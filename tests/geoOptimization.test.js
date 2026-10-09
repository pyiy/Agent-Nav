import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { resolve } from 'node:path'

const rootDir = resolve(import.meta.dirname, '..')
const distDir = resolve(rootDir, 'dist')

test('ACC-20 / A12: llms.txt & llms-full.txt must exist with sufficient quality and links', async () => {
  const llmsPath = resolve(distDir, 'llms.txt')
  await access(llmsPath)
  const content = await readFile(llmsPath, 'utf8')

  const nonEmptyLines = content.split('\n').map((l) => l.trim()).filter(Boolean)
  assert.ok(nonEmptyLines.length >= 5, 'llms.txt must have at least 5 non-empty lines')
  assert.match(content, /https:\/\/agent\.hiing\.net/, 'llms.txt must contain canonical URLs')
  assert.match(content, /\[.*\]\(https:\/\/.*?\)/, 'llms.txt must contain linked resources')

  const fullPath = resolve(distDir, 'llms-full.txt')
  await access(fullPath)
  const fullContent = await readFile(fullPath, 'utf8')
  assert.ok(fullContent.length > 5000, 'llms-full.txt must contain full catalog details')
})

test('CIT-02 & CIT-03: Category sections in index.html must have structured, quotable intro paragraphs', async () => {
  const indexHtml = await readFile(resolve(distDir, 'index.html'), 'utf8')

  // Check categories have introductory paragraphs
  assert.match(indexHtml, /class="category-intro"/, 'index.html must have category-intro paragraphs')
  assert.match(indexHtml, /<h2>自建工具<\/h2>[\s\S]*?<p class="category-intro">[\s\S]*?<\/p>/, '自建工具 section must have clear intro paragraph')
  assert.match(indexHtml, /class="category-meta"/, 'index.html must have category-meta statistical density')
})

test('CIT-05: FAQ section with question-form headings must exist in index.html', async () => {
  const indexHtml = await readFile(resolve(distDir, 'index.html'), 'utf8')
  assert.match(indexHtml, /<section class="faq-section"/, 'FAQ section must exist')
  assert.match(indexHtml, /<h3>什么是 AI Agent/, 'Question-form heading must exist')
  assert.match(indexHtml, /<h3>什么是 Model Context Protocol/, 'MCP question heading must exist')
})

test('SCH-06 & ENT-01~05: JSON-LD must declare WebSite and Organization entity with sameAs & contactPoint', async () => {
  const indexHtml = await readFile(resolve(distDir, 'index.html'), 'utf8')
  const match = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(match, 'JSON-LD script must be present')

  const jsonLd = JSON.parse(match[1])
  assert.ok(jsonLd['@graph'], 'JSON-LD must use @graph structure')

  const website = jsonLd['@graph'].find((node) => node['@type'] === 'WebSite')
  const org = jsonLd['@graph'].find((node) => node['@type'] === 'Organization')

  assert.ok(website, 'WebSite node must exist')
  assert.ok(org, 'Organization entity node must exist')
  assert.equal(org.name, 'AI Agent 导航')
  assert.ok(Array.isArray(org.sameAs) && org.sameAs.length > 0, 'Organization must declare sameAs profile links')
  assert.ok(org.contactPoint, 'Organization must declare contactPoint')
})

test('SOC-03 & SOC-07: Open Graph image and Twitter card metadata must be declared', async () => {
  const indexHtml = await readFile(resolve(distDir, 'index.html'), 'utf8')

  assert.match(indexHtml, /<meta property="og:image" content="https:\/\/agent\.hiing\.net\/preview\.png">/, 'og:image must be absolute HTTPS URL')
  assert.match(indexHtml, /<meta name="twitter:card" content="summary_large_image">/, 'twitter:card must be summary_large_image')
  assert.match(indexHtml, /<meta name="twitter:image" content="https:\/\/agent\.hiing\.net\/preview\.png">/, 'twitter:image must be present')
})

test('SEC-02 & SEC-03: Cloudflare Pages _headers must declare full security hardening headers', async () => {
  const headers = await readFile(resolve(distDir, '_headers'), 'utf8')

  assert.match(headers, /Strict-Transport-Security: max-age=31536000/, 'HSTS header must be configured')
  assert.match(headers, /X-Content-Type-Options: nosniff/, 'nosniff header must be configured')
  assert.match(headers, /X-Frame-Options: SAMEORIGIN/, 'X-Frame-Options header must be configured')
  assert.match(headers, /Referrer-Policy: strict-origin-when-cross-origin/, 'Referrer-Policy must be configured')
  assert.match(headers, /Permissions-Policy:/, 'Permissions-Policy must be configured')
  assert.match(headers, /Content-Security-Policy:/, 'CSP must be configured')
})

test('EAT-08~10: About and Privacy pages must be prerendered with accessible footer links', async () => {
  const aboutHtml = await readFile(resolve(distDir, 'about/index.html'), 'utf8')
  assert.match(aboutHtml, /关于 AI Agent 导航/, 'About page must be generated')

  const privacyHtml = await readFile(resolve(distDir, 'privacy/index.html'), 'utf8')
  assert.match(privacyHtml, /隐私政策与免责声明/, 'Privacy page must be generated')

  const indexHtml = await readFile(resolve(distDir, 'index.html'), 'utf8')
  assert.match(indexHtml, /<a href="\/about">/, 'Home page must link to About')
  assert.match(indexHtml, /<a href="\/privacy">/, 'Home page must link to Privacy')
})

test('A07 & A08: Well-known MCP and Agent Skills files must be valid and served', async () => {
  const mcpCard = JSON.parse(await readFile(resolve(distDir, '.well-known/mcp/server-card.json'), 'utf8'))
  assert.equal(mcpCard.name, 'agent-nav-catalog')

  const skillsIndex = JSON.parse(await readFile(resolve(distDir, '.well-known/agent-skills/index.json'), 'utf8'))
  assert.equal(skillsIndex.name, 'agent-nav-skills')
})
