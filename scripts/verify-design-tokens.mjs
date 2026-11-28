#!/usr/bin/env node

/**
 * verify-design-tokens.mjs
 * 
 * 确定性设计系统与 Token 完整性自动化检查脚本 (Deterministic Design Check)
 * 参考 Vercel design.md 体系：以代码检查代替人工口头约束。
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { collectDesignViolations } from './designRulesUtils.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

console.log('🔍 [Design Check] 开始运行设计系统确定性检查...\n')

let hasErrors = false
let warningCount = 0

// 1. 检查 design.md 是否存在并包含关键段落
const designMdPath = path.join(rootDir, 'design.md')
if (!fs.existsSync(designMdPath)) {
  console.error('❌ [CRITICAL] 根目录缺失 design.md 规范文件！')
  hasErrors = true
} else {
  const designMdContent = fs.readFileSync(designMdPath, 'utf8')
  const requiredSections = [
    '核心优先级原则',
    '两速阅读动线设计',
    '标准公共类名基座',
    '严禁 AI 默认套路清单',
  ]
  for (const sec of requiredSections) {
    if (!designMdContent.includes(sec)) {
      console.error(`❌ [design.md] 缺失必要章节: "${sec}"`)
      hasErrors = true
    }
  }
  console.log('✅ [design.md] 规范文档存在且关键章节完整')
}

// 2. 检查 base.css 中的 Token 对称性与 Primitives 完整性
const baseCssPath = path.join(rootDir, 'src', 'assets', 'base.css')
const baseCssContent = fs.existsSync(baseCssPath) ? fs.readFileSync(baseCssPath, 'utf8') : ''
if (!fs.existsSync(baseCssPath)) {
  console.error('❌ [CRITICAL] 缺失 src/assets/base.css 文件！')
  hasErrors = true
} else {

  // 必须存在的核心语义变量
  const requiredTokens = [
    '--color-background',
    '--color-background-soft',
    '--color-background-mute',
    '--color-border',
    '--color-border-hover',
    '--color-heading',
    '--color-text',
    '--color-text-body',
    '--color-accent',
  ]

  // 必须支持的公共 Primitives 类
  const requiredPrimitives = [
    '.nav-card-shell',
    '.cli-command-capsule',
    '.tag-pill',
    '.data-table-evidence',
    '.view-mode-toggle',
  ]

  for (const token of requiredTokens) {
    const rootHas = baseCssContent.includes(token)
    if (!rootHas) {
      console.error(`❌ [base.css] 缺失全局 Token: ${token}`)
      hasErrors = true
    }
  }

  for (const primitive of requiredPrimitives) {
    if (!baseCssContent.includes(primitive)) {
      console.error(`❌ [base.css] 缺失标准 Primitive 类名: ${primitive}`)
      hasErrors = true
    }
  }

  console.log('✅ [base.css] 核心语义 Token 与 Design Primitives 校验通过')
}

const adminViewPath = path.join(rootDir, 'src', 'views', 'AdminView.vue')
const adminViewContent = fs.existsSync(adminViewPath) ? fs.readFileSync(adminViewPath, 'utf8') : ''
const sharedTokens = [
  '--color-success',
  '--color-success-bg',
  '--color-success-border',
  '--color-warning',
  '--color-warning-bg',
  '--color-warning-border',
  '--color-danger',
  '--color-danger-bg',
  '--color-danger-border',
  '--color-on-primary',
  '--shadow-card',
  '--shadow-elevated',
  '--overlay-backdrop',
]

for (const token of sharedTokens) {
  if (!baseCssContent.includes(token)) {
    console.error(`❌ [base.css] 缺失共享语义 Token: ${token}`)
    hasErrors = true
  }

  if (!adminViewContent.includes(token)) {
    console.error(`❌ [AdminView.vue] 缺失共享语义 Token: ${token}`)
    hasErrors = true
  }
}

console.log('✅ [Token Parity] base.css 与 AdminView.vue 共享语义 Token 一致')

const designViolations = collectDesignViolations(rootDir)

for (const violation of designViolations.styleHex) {
  console.error(`❌ [Hardcoded Hex] ${violation.file}:${violation.line} 使用硬编码颜色 #${violation.hex}，必须改用 design token`)
  hasErrors = true
}

for (const violation of designViolations.iconButtons) {
  console.error(`❌ [A11y] ${violation.file}:${violation.line} 纯图标按钮缺少 aria-label 或 title -> ${violation.snippet}`)
  hasErrors = true
}

console.log(`✅ [Design Scan] 已扫描 ${designViolations.files.length} 个 Vue 单文件组件`)

console.log('\n----------------------------------------')
if (hasErrors) {
  console.error('❌ [Design Check Failed] 存在不合规项，请按以上提示修复！\n')
  process.exit(1)
} else {
  console.log(`🎉 [Design Check Passed] 全部通过！(包含 ${warningCount} 个建议优化项)\n`)
  process.exit(0)
}
