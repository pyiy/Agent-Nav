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
  // 与 google-labs-code/design.md 规范的章节顺序保持一致
  const requiredSections = [
    '## Overview',
    '## Colors',
    '## Typography',
    '## Layout',
    '## Components',
    "## Do's and Don'ts",
    '两速阅读',
    '.nav-card-shell',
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

for (const violation of designViolations.styleFunctionColors) {
  console.error(`❌ [Hardcoded Color] ${violation.file}:${violation.line} 使用函数式颜色字面量 ${violation.color}，必须改用 design token`)
  hasErrors = true
}

for (const violation of designViolations.selfReferencingVars) {
  console.error(`❌ [Self Reference] ${violation.file}:${violation.line} ${violation.name} 引用了自身，运行时会变成无效值`)
  hasErrors = true
}

for (const violation of designViolations.iconButtons) {
  console.error(`❌ [A11y] ${violation.file}:${violation.line} 纯图标按钮缺少 aria-label 或 title -> ${violation.snippet}`)
  hasErrors = true
}

const scaleBaselinePath = path.join(__dirname, 'design-scale-baseline.json')
if (!fs.existsSync(scaleBaselinePath)) {
  console.error(`❌ [Scale Literal] 缺少基线文件 scripts/design-scale-baseline.json`)
  hasErrors = true
} else {
  const legacyFiles = new Set(JSON.parse(fs.readFileSync(scaleBaselinePath, 'utf8')).legacyFiles)
  const scannedFiles = new Set(designViolations.files.map((filePath) => path.relative(rootDir, filePath).replaceAll(path.sep, '/')))
  const legacyLiteralCounts = new Map()
  let newLiteralCount = 0

  for (const violation of designViolations.scaleLiterals) {
    if (legacyFiles.has(violation.file)) {
      legacyLiteralCounts.set(violation.file, (legacyLiteralCounts.get(violation.file) || 0) + 1)
      continue
    }
    newLiteralCount += 1
    console.error(`❌ [Scale Literal] ${violation.file}:${violation.line} ${violation.kind}: ${violation.value} 应改为引用 design.md 令牌`)
    hasErrors = true
  }

  for (const file of legacyFiles) {
    if (!scannedFiles.has(file)) {
      console.error(`❌ [Scale Literal] 基线中的文件已不存在，请从 legacyFiles 移除: ${file}`)
      hasErrors = true
    } else if (!legacyLiteralCounts.has(file)) {
      console.log(`[Scale Literal] ${file} 已不再使用字面量，可从 design-scale-baseline.json 的 legacyFiles 中移除`)
    }
  }

  const legacyLiteralTotal = [...legacyLiteralCounts.values()].reduce((total, count) => total + count, 0)
  console.log(`[Scale Literal] 新增字面量 ${newLiteralCount} 处；旧文件遗留 ${legacyLiteralTotal} 处（分布在 ${legacyLiteralCounts.size} 个文件）`)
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
