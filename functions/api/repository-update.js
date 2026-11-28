import { mockData } from '../../src/mock/user_data/pyiy_agent_nav.js'
import { mcpCategories, skillCategories } from '../../src/mock/skills_and_mcp_seeds.js'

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

const publicCorsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Content-Type': 'application/json',
  'Cache-Control': 'public, max-age=300, s-maxage=3600',
  'X-Content-Type-Options': 'nosniff',
}

const errorCorsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: publicCorsHeaders })
}

async function fetchUpstreamRepository(repository, env) {
  const timeoutMs = Number(env?.GITHUB_TIMEOUT_MS) > 0 ? Number(env.GITHUB_TIMEOUT_MS) : DEFAULT_TIMEOUT_MS
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(`https://api.github.com/repos/${repository}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'agent-nav-server',
        ...(env?.GITHUB_TOKEN ? { Authorization: `Bearer ${env.GITHUB_TOKEN}` } : {}),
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

export async function onRequestGet({ request, env = {} }) {
  const repository = new URL(request.url).searchParams.get('repo')?.trim() || ''

  if (!repositoryPattern.test(repository)) {
    return new Response(JSON.stringify({ success: false, error: 'GitHub 仓库格式应为 owner/repository' }), {
      status: 400,
      headers: errorCorsHeaders,
    })
  }

  const normalizedKey = repository.toLowerCase()
  if (!ALLOWED_CATALOG_REPOS.has(normalizedKey)) {
    return new Response(JSON.stringify({ success: false, error: '仅允许查询收录目录中的公开 GitHub 仓库' }), {
      status: 403,
      headers: errorCorsHeaders,
    })
  }

  const now = Date.now()
  const cached = responseCache.get(normalizedKey)
  if (cached && cached.expiresAt > now) {
    return new Response(JSON.stringify(cached.body), {
      status: 200,
      headers: publicCorsHeaders,
    })
  }
  if (cached) responseCache.delete(normalizedKey)

  let pending = inflightRequests.get(normalizedKey)
  if (!pending) {
    if (inflightRequests.size >= MAX_CONCURRENT_UPSTREAM) {
      return new Response(JSON.stringify({ success: false, error: '上游查询并发繁忙，请稍后重试' }), {
        status: 429,
        headers: errorCorsHeaders,
      })
    }
    pending = fetchUpstreamRepository(repository, env).finally(() => {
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
    return new Response(JSON.stringify(result.body), { status: 200, headers: publicCorsHeaders })
  }

  return new Response(JSON.stringify(result.body), { status: result.status, headers: errorCorsHeaders })
}
