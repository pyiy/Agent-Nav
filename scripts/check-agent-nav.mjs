import fs from 'fs'

const tomlPath = 'C:/Users/away/AppData/Roaming/xdg.config/.wrangler/config/default.toml'
const toml = fs.readFileSync(tomlPath, 'utf8')
const match = toml.match(/oauth_token\s*=\s*"([^"]+)"/)

if (match) {
  const token = match[1]
  const accountId = '33d2d5a4731cfe633e19a38a303d3ef8'
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${accountId}/pages/projects/agent-nav`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  const data = await res.json()
  const proj = data.result
  if (proj) {
    console.log('Project Name:', proj.name)
    console.log('Subdomain:', proj.subdomain)
    console.log('Domains:', proj.domains)
    console.log('Git Source:', JSON.stringify(proj.source, null, 2))
    console.log('Latest Deployment ID:', proj.latest_deployment?.id)
    console.log('Latest Deployment Status:', proj.latest_deployment?.status)
    console.log('Latest Deployment Trigger:', JSON.stringify(proj.latest_deployment?.deployment_trigger, null, 2))
    console.log('Latest Deployment Stage:', JSON.stringify(proj.latest_deployment?.stages?.map(s => ({ name: s.name, status: s.status })), null, 2))
  } else {
    console.log('Error:', data)
  }
}
