const repositoryPattern = /^[A-Za-z0-9][A-Za-z0-9-]{0,38}\/[A-Za-z0-9_.-]+$/

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600')

  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'GET') return res.status(405).json({ success: false, error: 'Method not allowed' })

  const repository = typeof req.query.repo === 'string' ? req.query.repo.trim() : ''
  if (!repositoryPattern.test(repository)) {
    return res.status(400).json({ success: false, error: 'GitHub 仓库格式应为 owner/repository' })
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${repository}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'agent-nav-server',
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      return res.status(response.status).json({ success: false, error: error.message || '无法读取 GitHub 仓库信息' })
    }

    const data = await response.json()
    return res.status(200).json({
      success: true,
      data: {
        repository: data.full_name,
        pushedAt: data.pushed_at,
        htmlUrl: data.html_url,
      },
    })
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message || '无法读取 GitHub 仓库信息' })
  }
}
