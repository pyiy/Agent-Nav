const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Content-Type': 'application/json',
  'Cache-Control': 'public, max-age=300, s-maxage=3600',
}

const repositoryPattern = /^[A-Za-z0-9][A-Za-z0-9-]{0,38}\/[A-Za-z0-9_.-]+$/

export async function onRequestOptions() {
  return new Response(null, { headers: corsHeaders })
}

export async function onRequestGet({ request, env }) {
  const repository = new URL(request.url).searchParams.get('repo')?.trim() || ''

  if (!repositoryPattern.test(repository)) {
    return new Response(JSON.stringify({ success: false, error: 'GitHub 仓库格式应为 owner/repository' }), {
      status: 400,
      headers: corsHeaders,
    })
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${repository}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'agent-nav-server',
        ...(env.GITHUB_TOKEN ? { Authorization: `Bearer ${env.GITHUB_TOKEN}` } : {}),
      },
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      return new Response(JSON.stringify({ success: false, error: error.message || '无法读取 GitHub 仓库信息' }), {
        status: response.status,
        headers: corsHeaders,
      })
    }

    const data = await response.json()
    return new Response(JSON.stringify({
      success: true,
      data: {
        repository: data.full_name,
        pushedAt: data.pushed_at,
        htmlUrl: data.html_url,
      },
    }), { headers: corsHeaders })
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message || '无法读取 GitHub 仓库信息' }), {
      status: 500,
      headers: corsHeaders,
    })
  }
}
