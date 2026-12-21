// 站点图标本地化：把导航数据里的外链图标下载到 public/icons/，数据改指本地路径。
// 国内直连 github.com 头像经常超时，本地化后首屏零外域图标请求、离线可看。
// 用法：node scripts/localize-site-icons.mjs [--force]
// 代理：读 HTTPS_PROXY / HTTP_PROXY 环境变量，用 curl 走代理下载（Node fetch 不读代理变量）。
// 下载失败的外链保留原值（运行时仍会回落 logo），不阻断流程。
import { mkdir, readFile, writeFile, access } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mockData } from '../src/mock/user_data/pyiy_agent_nav.js'

const execFileAsync = promisify(execFile)
const rootDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const iconsDirectory = resolve(rootDirectory, 'public/icons')
const navDataPath = resolve(rootDirectory, 'src/mock/user_data/pyiy_agent_nav.js')

const args = process.argv.slice(2)
const proxyUrl = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || process.env.https_proxy || process.env.http_proxy || ''
const force = args.includes('--force')

const curlDownload = async (url, target) => {
  const curlArgs = ['-sS', '-L', '--max-time', '25', '-o', target, '-w', '%{content_type}', url]
  if (proxyUrl) curlArgs.unshift('-x', proxyUrl)
  const { stdout } = await execFileAsync('curl', curlArgs, { timeout: 30000 })
  return stdout.trim()
}

const extensionFor = (contentType, url) => {
  const type = (contentType || '').split(';')[0].trim().toLowerCase()
  const map = {
    'image/png': '.png',
    'image/jpeg': '.jpg',
    'image/svg+xml': '.svg',
    'image/x-icon': '.ico',
    'image/vnd.microsoft.icon': '.ico',
    'image/webp': '.webp',
    'image/gif': '.gif',
    'image/avif': '.avif',
  }
  if (map[type]) return map[type]
  const path = new URL(url).pathname
  const match = path.match(/\.(png|jpe?g|svg|ico|webp|gif|avif)$/i)
  return match ? '.' + match[1].toLowerCase().replace('jpeg', 'jpg') : '.png'
}

const iconKey = (url) => createHash('sha1').update(url).digest('hex').slice(0, 16)

const sites = mockData.categories.flatMap((category) => category.sites)
const remoteIcons = [...new Set(sites.map((site) => site.icon).filter((icon) => /^https?:\/\//.test(icon || '')))]

await mkdir(iconsDirectory, { recursive: true })

const urlToLocal = new Map()
let downloaded = 0
let cached = 0
let failed = 0

for (const url of remoteIcons) {
  const key = iconKey(url)
  // 先找已存在的任意扩展名缓存
  let existing = null
  for (const ext of ['.png', '.jpg', '.svg', '.ico', '.webp', '.gif', '.avif']) {
    try {
      await access(resolve(iconsDirectory, key + ext))
      existing = key + ext
      break
    } catch {
      // 当前扩展名不存在，继续尝试下一个
    }
  }
  if (existing && !force) {
    urlToLocal.set(url, `/icons/${existing}`)
    cached += 1
    continue
  }
  try {
    const tempTarget = resolve(iconsDirectory, `${key}.download`)
    const contentType = await curlDownload(url, tempTarget)
    if (!contentType.startsWith('image/')) throw new Error(`not an image: ${contentType}`)
    const buffer = await readFile(tempTarget)
    if (buffer.length < 32) throw new Error('empty image')
    const file = key + extensionFor(contentType, url)
    await writeFile(resolve(iconsDirectory, file), buffer)
    const { unlink } = await import('node:fs/promises')
    await unlink(tempTarget).catch(() => {})
    urlToLocal.set(url, `/icons/${file}`)
    downloaded += 1
  } catch (error) {
    failed += 1
    console.warn(`[icons] 保留外链 ${url} (${error.message})`)
  }
}

// 把数据文件里的外链 icon 替换为本地路径（只改 icon 字段的字符串值，不动其他内容）
let source = await readFile(navDataPath, 'utf8')
let replaced = 0
for (const [url, local] of urlToLocal) {
  const escaped = url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const pattern = new RegExp(`("icon":\\s*")${escaped}(")`, 'g')
  source = source.replace(pattern, (_match, pre, post) => {
    replaced += 1
    return `${pre}${local}${post}`
  })
}
await writeFile(navDataPath, source, 'utf8')

console.log(`[icons] 下载 ${downloaded}，缓存 ${cached}，失败保留外链 ${failed}；数据替换 ${replaced} 处`)
