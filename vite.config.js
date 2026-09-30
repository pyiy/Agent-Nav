import { fileURLToPath, URL } from 'node:url'
import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { Buffer } from 'node:buffer'

// 本地开发模拟 API 中间件
function localDevApiPlugin() {
  return {
    name: 'local-dev-api-mock',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const expectedPassword = process.env.ADMIN_PASSWORD || 'admin'
        const expectedToken = crypto.createHash('sha256').update(expectedPassword + ':agent-nav-auth').digest('hex')
        const legacyToken = crypto.createHash('sha256').update(expectedPassword + ':mao-nav-auth').digest('hex')

        if (req.url === '/api/verify' && req.method === 'POST') {
          let body = ''
          req.on('data', (chunk) => {
            body += chunk
          })
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}')
              res.setHeader('Content-Type', 'application/json')
              if (data.password === expectedPassword) {
                res.end(JSON.stringify({ success: true, token: expectedToken }))
              } else {
                res.statusCode = 401
                res.end(JSON.stringify({ success: false, error: '密钥错误，请重新输入（本地默认密码: admin）' }))
              }
            } catch (err) {
              res.statusCode = 500
              res.end(JSON.stringify({ success: false, error: err.message }))
            }
          })
          return
        }

        if (req.url === '/api/verify-lock' && req.method === 'POST') {
          let body = ''
          req.on('data', (chunk) => {
            body += chunk
          })
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}')
              const expectedLock = process.env.LOCK_PASSWORD || process.env.ADMIN_PASSWORD || 'admin'
              res.setHeader('Content-Type', 'application/json')
              if (data.password === expectedLock) {
                res.end(JSON.stringify({ valid: true }))
              } else {
                res.statusCode = 401
                res.end(JSON.stringify({ valid: false, error: '锁屏密码错误' }))
              }
            } catch (err) {
              res.statusCode = 500
              res.end(JSON.stringify({ valid: false, error: err.message }))
            }
          })
          return
        }

        if (req.url === '/api/github' && req.method === 'POST') {
          let body = ''
          req.on('data', (chunk) => {
            body += chunk
          })
          req.on('end', async () => {
            res.setHeader('Content-Type', 'application/json')
            try {
              const authHeader = req.headers['authorization'] || ''
              const token = authHeader.replace(/^Bearer\s+/i, '').trim()
              const isValid = token === expectedToken || token === legacyToken || token === 'local-dev-admin-token'
              if (!isValid) {
                res.statusCode = 401
                res.end(JSON.stringify({ success: false, error: '认证失败，请重新登录' }))
                return
              }

              const payload = JSON.parse(body || '{}')
              const { action, ...params } = payload

              if (action === 'verifyConnection') {
                const githubToken = (process.env.GITHUB_TOKEN || '').trim()
                if (githubToken) {
                  try {
                    const ghRes = await fetch(`https://api.github.com/repos/${params.owner || 'pyiy'}/${params.repo || 'Agent-Nav'}`, {
                      headers: {
                        Authorization: `Bearer ${githubToken}`,
                        'User-Agent': 'agent-nav-dev',
                        Accept: 'application/vnd.github.v3+json',
                      },
                    })
                    if (ghRes.ok) {
                      const repoInfo = await ghRes.json()
                      res.end(JSON.stringify({ success: true, data: { connected: true, repo: repoInfo.full_name, permissions: repoInfo.permissions } }))
                      return
                    }
                  } catch (err) {
                    void err
                  }
                }
                res.end(JSON.stringify({
                  success: true,
                  data: {
                    connected: true,
                    repo: `${params.owner || 'pyiy'}/${params.repo || 'Agent-Nav'} (本地开发模式 - 直写本地文件)`,
                    permissions: { push: true, admin: true },
                  },
                }))
                return
              }

              if (action === 'getFile') {
                const targetPath = path.resolve(process.cwd(), params.path)
                if (fs.existsSync(targetPath)) {
                  const content = fs.readFileSync(targetPath, 'utf8')
                  const base64 = Buffer.from(content, 'utf8').toString('base64')
                  res.end(JSON.stringify({
                    success: true,
                    data: { exists: true, content: base64, sha: 'local-file-sha', path: params.path },
                  }))
                } else if (params.allowMissing) {
                  res.end(JSON.stringify({ success: true, data: { exists: false, path: params.path } }))
                } else {
                  res.statusCode = 404
                  res.end(JSON.stringify({ success: false, error: `文件不存在: ${params.path}` }))
                }
                return
              }

              if (action === 'updateFile') {
                const targetPath = path.resolve(process.cwd(), params.path)
                fs.mkdirSync(path.dirname(targetPath), { recursive: true })
                fs.writeFileSync(targetPath, params.content, 'utf8')

                // 如果本地配置了 GITHUB_TOKEN，尝试同步推送到远程 GitHub
                const githubToken = (process.env.GITHUB_TOKEN || '').trim()
                if (githubToken) {
                  try {
                    const base64Content = Buffer.from(params.content, 'utf8').toString('base64')
                    const ghUrl = `https://api.github.com/repos/${params.owner || 'pyiy'}/${params.repo || 'Agent-Nav'}/contents/${params.path}`
                    let sha = params.sha
                    if (!sha || sha === 'local-file-sha') {
                      const checkRes = await fetch(ghUrl, {
                        headers: { Authorization: `Bearer ${githubToken}`, 'User-Agent': 'agent-nav-dev' },
                      })
                      if (checkRes.ok) {
                        const checkData = await checkRes.json()
                        sha = checkData.sha
                      }
                    }
                    await fetch(ghUrl, {
                      method: 'PUT',
                      headers: {
                        Authorization: `Bearer ${githubToken}`,
                        'User-Agent': 'agent-nav-dev',
                        'Content-Type': 'application/json',
                      },
                      body: JSON.stringify({ message: params.message || 'chore: 更新导航数据', content: base64Content, branch: params.branch || 'master', sha }),
                    })
                  } catch (ghErr) {
                    console.warn('本地保存成功，推送到 GitHub 遇到警告:', ghErr.message)
                  }
                }

                res.end(JSON.stringify({
                  success: true,
                  data: {
                    commit: { sha: 'local-saved' },
                    message: '数据已成功保存至本地文件并在开发环境中生效！',
                  },
                }))
                return
              }

              if (action === 'dispatchWorkflow') {
                const githubToken = (process.env.GITHUB_TOKEN || '').trim()
                if (githubToken) {
                  const wfUrl = `https://api.github.com/repos/${params.owner || 'pyiy'}/${params.repo || 'Agent-Nav'}/actions/workflows/${params.workflow_id || 'sync-repository-catalog.yml'}/dispatches`
                  const wfRes = await fetch(wfUrl, {
                    method: 'POST',
                    headers: {
                      Authorization: `Bearer ${githubToken}`,
                      'User-Agent': 'agent-nav-dev',
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ ref: params.ref || 'master' }),
                  })
                  if (!wfRes.ok) {
                    const err = await wfRes.json().catch(() => ({}))
                    res.statusCode = 500
                    res.end(JSON.stringify({ success: false, error: err.message || '触发 GitHub 工作流失败' }))
                    return
                  }
                }
                res.end(JSON.stringify({ success: true, data: { success: true } }))
                return
              }

              if (action === 'uploadBinary') {
                const targetPath = path.resolve(process.cwd(), params.path)
                fs.mkdirSync(path.dirname(targetPath), { recursive: true })
                fs.writeFileSync(targetPath, Buffer.from(params.content, 'base64'))
                res.end(JSON.stringify({ success: true, data: { success: true } }))
                return
              }

              res.statusCode = 400
              res.end(JSON.stringify({ success: false, error: `未知操作: ${action}` }))
            } catch (err) {
              res.statusCode = 500
              res.end(JSON.stringify({ success: false, error: err.message }))
            }
          })
          return
        }

        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  process.env.ADMIN_PASSWORD = env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || 'admin'

  return {
    plugins: [
      vue(),
      vueDevTools(),
      localDevApiPlugin(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      host: '127.0.0.1',
      port: 3000,
      // 配置SPA fallback，所有路由都返回index.html
      historyApiFallback: true,
    },
    build: {
      // 构建时也需要考虑路由配置
      rollupOptions: {
        output: {
          manualChunks: {
            'vue-vendor': ['vue', 'vue-router'],
            'admin': ['./src/views/AdminView.vue'],
          },
        },
      },
    },
  }
})
