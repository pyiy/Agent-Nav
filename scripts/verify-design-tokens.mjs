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
if (!fs.existsSync(baseCssPath)) {
  console.error('❌ [CRITICAL] 缺失 src/assets/base.css 文件！')
  hasErrors = true
} else {
  const baseCssContent = fs.readFileSync(baseCssPath, 'utf8')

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

// 3. 扫描核心组件的无障碍与结构合规性
function scanVueFiles(dir) {
  const files = fs.readdirSync(dir)
  const results = []
  for (const file of files) {
    const fullPath = path.join(dir, file)
    const stat = fs.statSync(fullPath)
    if (stat.isDirectory()) {
      results.push(...scanVueFiles(fullPath))
    } else if (file.endsWith('.vue')) {
      results.push(fullPath)
    }
  }
  return results
}

const vueFiles = [
  ...scanVueFiles(path.join(rootDir, 'src', 'views')),
  ...scanVueFiles(path.join(rootDir, 'src', 'components')),
]

let buttonCheckCount = 0
for (const filePath of vueFiles) {
  const relativePath = path.relative(rootDir, filePath)
  const content = fs.readFileSync(filePath, 'utf8')

  // 简单检查纯图标 button 是否缺少 aria-label 或 title
  const iconOnlyButtonRegex = /<button\b(?![^>]*\b(aria-label|title)\b)[^>]*>\s*<span[^>]*class="[^"]*(icon|emoji)[^"]*"[^>]*>[^<]*<\/span>\s*<\/button>/gi
  const matches = content.match(iconOnlyButtonRegex)
  if (matches) {
    for (const m of matches) {
      console.warn(`⚠️ [A11y Warning] ${relativePath}: 发现纯图标按钮未设置 aria-label 或 title -> ${m.slice(0, 60)}...`)
      warningCount++
    }
  }
  buttonCheckCount++
}

console.log(`✅ [A11y Check] 已扫描 ${buttonCheckCount} 个 Vue 单文件组件`)

console.log('\n----------------------------------------')
if (hasErrors) {
  console.error('❌ [Design Check Failed] 存在不合规项，请按以上提示修复！\n')
  process.exit(1)
} else {
  console.log(`🎉 [Design Check Passed] 全部通过！(包含 ${warningCount} 个建议优化项)\n`)
  process.exit(0)
}
