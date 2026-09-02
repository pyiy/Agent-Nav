import { fileURLToPath, URL } from 'node:url'
import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// 本地开发模拟 API 中间件
function localDevApiPlugin() {
  return {
    name: 'local-dev-api-mock',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/verify' && req.method === 'POST') {
          let body = ''
          req.on('data', (chunk) => {
            body += chunk
          })
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}')
              const expectedPassword = process.env.ADMIN_PASSWORD || 'admin'
              res.setHeader('Content-Type', 'application/json')
              if (data.password === expectedPassword) {
                res.end(JSON.stringify({ success: true, token: 'local-dev-admin-token' }))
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
