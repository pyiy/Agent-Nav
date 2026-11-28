import { mockData } from '../src/mock/user_data/pyiy_agent_nav.js'
import { mcpCategories, skillCategories } from '../src/mock/skills_and_mcp_seeds.js'

const repositoryPattern = /^[A-Za-z0-9][A-Za-z0-9-]{0,38}\/[A-Za-z0-9_.-]+$/
const CACHE_TTL_MS = 5 * 60 * 1000
const MAX_CACHE_ENTRIES = 500
const MAX_CONCURRENT_UPSTREAM = 10
const DEFAULT_TIMEOUT_MS = 10000

const responseCache = new Map()
const inflightRequests = new Map()

function normalizeCatalogRepo(value) {
  if (!value || typeof value !== 'string') return ''
  const trimmed = value.trim()
  if (!trimmed) return ''
  try {
    const url = new URL(trimmed)
    if (url.hostname !== 'github.com') return ''
    const [owner, repo] = url.pathname.split('/').filter(Boolean)
    const candidate = owner && repo ? `${owner}/${repo.replace(/\.git$/, '')}` : ''
    return repositoryPattern.test(candidate) ? candidate.toLowerCase() : ''
  } catch {
    const candidate = trimmed.replace(/\.git$/, '').replace(/^\/+|\/+$/g, '')
    return repositoryPattern.test(candidate) ? candidate.toLowerCase() : ''
  }
}

const ALLOWED_CATALOG_REPOS = new Set(
  [...(mockData.categories || []), ...(skillCategories || []), ...(mcpCategories || [])]
    .flatMap((category) => category.sites || [])
    .flatMap((site) => [
      normalizeCatalogRepo(site.githubRepo),
      normalizeCatalogRepo(site.github),
      normalizeCatalogRepo(site.url),
    ])
    .filter(Boolean),
)

export function resetRepositoryCacheForTests() {
  responseCache.clear()
  inflightRequests.clear()
}

async function fetchUpstreamRepository(repository) {
  const timeoutMs = Number(process.env.GITHUB_TIMEOUT_MS) > 0 ? Number(process.env.GITHUB_TIMEOUT_MS) : DEFAULT_TIMEOUT_MS
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(`https://api.github.com/repos/${repository}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'agent-nav-server',
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      signal: controller.signal,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      return {
        status: response.status,
        body: { success: false, error: error.message || '无法读取 GitHub 仓库信息' },
      }
    }

    const data = await response.json()
    if (data?.private === true) {
      return {
        status: 404,
        body: { success: false, error: 'GitHub 仓库不存在或不可访问' },
      }
    }

    return {
      status: 200,
      body: {
        success: true,
        data: {
          repository: data.full_name,
          pushedAt: data.pushed_at,
          htmlUrl: data.html_url,
        },
      },
    }
  } catch (error) {
    if (error.name === 'AbortError') {
      return {
        status: 504,
        body: { success: false, error: '读取 GitHub 仓库信息超时' },
      }
    }
    return {
      status: 500,
      body: { success: false, error: error.message || '无法读取 GitHub 仓库信息' },
    }
  } finally {
    clearTimeout(timeoutId)
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('X-Content-Type-Options', 'nosniff')

  if (req.method === 'OPTIONS') {
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600')
    return res.status(204).end()
  }
  if (req.method !== 'GET') {
    res.setHeader('Cache-Control', 'no-store')
    return res.status(405).json({ success: false, error: 'Method not allowed' })
  }

  const repository = typeof req.query?.repo === 'string' ? req.query.repo.trim() : ''
  if (!repositoryPattern.test(repository)) {
    res.setHeader('Cache-Control', 'no-store')
    return res.status(400).json({ success: false, error: 'GitHub 仓库格式应为 owner/repository' })
  }

  const normalizedKey = repository.toLowerCase()
  if (!ALLOWED_CATALOG_REPOS.has(normalizedKey)) {
    res.setHeader('Cache-Control', 'no-store')
    return res.status(403).json({ success: false, error: '仅允许查询收录目录中的公开 GitHub 仓库' })
  }

  const now = Date.now()
  const cached = responseCache.get(normalizedKey)
  if (cached && cached.expiresAt > now) {
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600')
    return res.status(200).json(cached.body)
  }
  if (cached) responseCache.delete(normalizedKey)

  let pending = inflightRequests.get(normalizedKey)
  if (!pending) {
    if (inflightRequests.size >= MAX_CONCURRENT_UPSTREAM) {
      res.setHeader('Cache-Control', 'no-store')
      return res.status(429).json({ success: false, error: '上游查询并发繁忙，请稍后重试' })
    }
    pending = fetchUpstreamRepository(repository).finally(() => {
      inflightRequests.delete(normalizedKey)
    })
    inflightRequests.set(normalizedKey, pending)
  }

  const result = await pending
  if (result.status === 200) {
    if (responseCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = responseCache.keys().next().value
      responseCache.delete(oldestKey)
    }
    responseCache.set(normalizedKey, { body: result.body, expiresAt: Date.now() + CACHE_TTL_MS })
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600')
    return res.status(200).json(result.body)
  }

  res.setHeader('Cache-Control', 'no-store')
  return res.status(result.status).json(result.body)
}
