const GITHUB_REPOSITORY_PATTERN = /^[A-Za-z0-9][A-Za-z0-9-]{0,38}\/[A-Za-z0-9_.-]+$/

export function normalizeGitHubRepository(value) {
  if (!value || typeof value !== 'string') return ''

  const trimmedValue = value.trim()
  if (!trimmedValue) return ''

  try {
    const url = new URL(trimmedValue)
    if (url.hostname !== 'github.com') return ''

    const [owner, repository] = url.pathname.split('/').filter(Boolean)
    const normalizedRepository = repository?.replace(/\.git$/, '')
    const candidate = owner && normalizedRepository ? `${owner}/${normalizedRepository}` : ''
    return GITHUB_REPOSITORY_PATTERN.test(candidate) ? candidate : ''
  } catch {
    const candidate = trimmedValue.replace(/\.git$/, '').replace(/^\/+|\/+$/g, '')
    return GITHUB_REPOSITORY_PATTERN.test(candidate) ? candidate : ''
  }
}

async function fetchFromGitHub(repository) {
  const response = await fetch(`https://api.github.com/repos/${repository}`, {
    headers: { Accept: 'application/vnd.github+json' },
  })

  if (!response.ok) {
    throw new Error(response.status === 404 ? 'GitHub 仓库不存在或不可访问' : '无法读取 GitHub 更新记录')
  }

  const data = await response.json()
  return {
    repository: data.full_name,
    pushedAt: data.pushed_at,
    htmlUrl: data.html_url,
  }
}

export async function fetchRepositoryUpdate(repositoryInput) {
  const repository = normalizeGitHubRepository(repositoryInput)
  if (!repository) {
    throw new Error('GitHub 仓库地址无效')
  }

  try {
    const response = await fetch(`/api/repository-update?repo=${encodeURIComponent(repository)}`)
    const result = await response.json()

    if (!response.ok || !result.success) {
      throw new Error(result.error || '无法读取 GitHub 更新记录')
    }

    return result.data
  } catch (error) {
    // Vite 本地预览不包含 Pages Functions，开发时直接读取公开仓库信息。
    if (import.meta.env.DEV) {
      return await fetchFromGitHub(repository)
    }

    throw error
  }
}
