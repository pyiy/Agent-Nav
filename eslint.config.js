import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'

export default defineConfig([
  {
    name: 'app/files-to-lint',
    files: ['**/*.{js,mjs,jsx,vue}'],
  },

  globalIgnores([
    '**/dist/**',
    '**/dist-ssr/**',
    '**/coverage/**',
    '**/.wrangler/**',
    // Vendored agent tooling: third-party minified bundles, not our code. They used
    // to flood `npm run lint` with ~3.1k errors and mask every real finding.
    '**/.agents/**',
    '**/.codegraph/**',
    '**/.worktrees/**',
    '**/scratch/**',
  ]),

  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },

  {
    name: 'app/edge-functions',
    files: ['api/**/*.js', 'functions/**/*.js', 'cloud-functions/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },

  {
    name: 'app/node-scripts',
    files: ['scripts/**/*.mjs', 'build/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },

  {
    name: 'app/tests',
    files: ['tests/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },

  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
])
