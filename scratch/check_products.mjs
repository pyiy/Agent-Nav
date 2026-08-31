import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { mockData } from '../src/mock/user_data/pyiy__mao_nav.js'

const catalog = JSON.parse(await readFile(resolve('public/data/repository-catalog.json'), 'utf8'))
const categories = mockData.categories || []
const repos = catalog.repositories || {}

console.log('=== 产品数据完整度检查 ===')
let count = 0

for (const cat of categories) {
  for (const site of cat.sites || []) {
    count++
    const repoKey = (site.githubRepo || '').toLowerCase()
    const catalogEntry = Object.entries(repos).find(([k]) => k.toLowerCase() === repoKey)?.[1]
    const shortDesc = site.description || catalogEntry?.shortDescription

    const issues = []
    if (!site.githubRepo) issues.push('未配置 GitHub 仓库')
    if (!site.icon) issues.push('缺少图标')
    if (!shortDesc) issues.push('缺少产品描述')
    if (!site.url) issues.push('缺少主页 URL')
    if (site.githubRepo && !catalogEntry) issues.push(`仓库目录中缺失: ${site.githubRepo}`)

    if (issues.length) {
      console.log(`[${cat.name}] ${site.name} (id: ${site.id}) -> ${issues.join(' | ')}`)
    }
  }
}

console.log(`总计扫描: ${count} 个产品`)
