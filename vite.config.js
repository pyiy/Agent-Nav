import { fileURLToPath, URL } from 'node:url'
import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { devApiPlugin } from './build/dev-api-middleware.js'

// Keys the api/ handlers read at runtime. `.env` values are mirrored into
// process.env for the dev bridge; production reads them from the platform env.
const RUNTIME_ENV_KEYS = [
  'ADMIN_PASSWORD',
  'ADMIN_SESSION_SECRET',
  'ADMIN_SESSION_TTL_SECONDS',
  'ADMIN_TOKEN_VERSION',
  'ALLOWED_ORIGINS',
  'LOCK_PASSWORD',
  'GITHUB_OWNER',
  'GITHUB_REPO',
  'GITHUB_BRANCH',
  'GITHUB_TOKEN',
  'RATE_LIMIT_MAX_ATTEMPTS',
  'RATE_LIMIT_MAX_GLOBAL',
  'RATE_LIMIT_WINDOW_MS',
]

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of RUNTIME_ENV_KEYS) {
    if (env[key] && !process.env[key]) process.env[key] = env[key]
  }
  // Dev-only convenience password, same behaviour as before. `npm run build` never
  // reaches this branch, so it cannot leak into a deployment.
  if (!process.env.ADMIN_PASSWORD) process.env.ADMIN_PASSWORD = 'admin'

  return {
    plugins: [
      vue(),
      vueDevTools(),
      devApiPlugin(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        // All SFC templates are compiled by Vite. Pin CommonJS consumers (including
        // vuedraggable) to the same runtime instead of bundling Vue's compiler too.
        vue: 'vue/dist/vue.runtime.esm-bundler.js',
      },
    },
    server: {
      host: '127.0.0.1',
      port: 3000,
      historyApiFallback: true,
    },
    build: {
      rollupOptions: {
        output: {
          // Only pin the framework into a long-cache vendor chunk. Do NOT group
          // /admin here: forcing admin components into their own chunk dragged their
          // shared deps (vuedraggable, useGitHubAPI, helpers) along with them, so the
          // entry chunk ended up statically importing the whole admin bundle and
          // index.html preloaded it. Route-level lazy import already isolates /admin;
          // letting Rollup place shared deps is what keeps the home page lean.
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined
            if (id.includes('node_modules/vue/') || id.includes('node_modules/vue-router/') || id.includes('node_modules/@vue/')) {
              return 'vue-vendor'
            }
            return undefined
          },
        },
      },
    },
  }
})
