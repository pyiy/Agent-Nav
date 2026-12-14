import fs from 'node:fs'
import path from 'node:path'

export function scanVueFiles(dir) {
  const files = fs.readdirSync(dir)
  const results = []

  for (const file of files) {
    const fullPath = path.join(dir, file)
    const stat = fs.statSync(fullPath)

    if (stat.isDirectory()) {
      results.push(...scanVueFiles(fullPath))
      continue
    }

    if (file.endsWith('.vue')) {
      results.push(fullPath)
    }
  }

  return results
}

function lineNumberAt(content, index) {
  return content.slice(0, index).split('\n').length
}

export function findStyleHexViolations(content) {
  const violations = []
  const styleBlocks = content.matchAll(/<style(?:\s[^>]*)?>[\s\S]*?<\/style>/gi)

  for (const block of styleBlocks) {
    for (const match of block[0].matchAll(/#([0-9a-fA-F]{3,8})\b/g)) {
      violations.push({
        line: lineNumberAt(content, block.index + match.index),
        hex: match[1].toLowerCase(),
      })
    }
  }

  return violations
}

const iconClassHint = /(icon|emoji|spark|close|arrow|chevron|match|status-dot|spin|brand|caret|cog|gear|bell|search|plus|minus|trash|check|copy|external)/i

export function findIconButtonViolations(content) {
  const violations = []
  const buttons = content.matchAll(/<button\b([\s\S]*?)>([\s\S]*?)<\/button>/gi)

  for (const button of buttons) {
    const attributes = button[1]
    if (/\b(?::?aria-label|:?title)\s*=/i.test(attributes)) {
      continue
    }

    let inner = button[2]
      .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<span\b([^>]*)>([\s\S]*?)<\/span>/gi, (full, spanAttributes, spanContent) => (
        iconClassHint.test(spanAttributes) ? '' : spanContent
      ))
      .replace(/<[^>]+>/g, '')
      .replace(/&[a-z]+;|&#\d+;/gi, ' ')
      .trim()

    if (!/[\p{L}\p{N}]/u.test(inner)) {
      violations.push({
        line: lineNumberAt(content, button.index),
        snippet: button[0].replace(/\s+/g, ' ').slice(0, 90),
      })
    }
  }

  return violations
}

// 中性灰的容差：r、g、b 三通道最大差值不超过该值视为无色相（阴影、遮罩）
const NEUTRAL_CHANNEL_TOLERANCE = 12

const functionalColorPattern = /\b(rgba?|hsla?|hwb|oklch|oklab|lab|lch|color)\(/gi

/**
 * 检查 <style> 中绕过 hex 检查的函数式颜色字面量（rgba()、hsl()、oklch() 等）。
 * 带色相的字面量必须改为引用 base.css 的 CSS 变量；无色相的中性灰（阴影、遮罩）放行。
 */
export function findStyleFunctionColorViolations(content) {
  const violations = []
  const styleBlocks = content.matchAll(/<style(?:\s[^>]*)?>[\s\S]*?<\/style>/gi)

  for (const block of styleBlocks) {
    const blockText = block[0]
    functionalColorPattern.lastIndex = 0

    for (const match of blockText.matchAll(functionalColorPattern)) {
      const start = match.index + match[0].length
      const end = blockText.indexOf(')', start)
      const args = blockText.slice(start, end).split(',').map((part) => part.trim())

      if (match[1].toLowerCase().startsWith('rgb') && args.length >= 3) {
        const [r, g, b] = args.map(Number)
        if ([r, g, b].every(Number.isFinite) && Math.max(r, g, b) - Math.min(r, g, b) <= NEUTRAL_CHANNEL_TOLERANCE) {
          continue
        }
      }

      violations.push({
        line: lineNumberAt(content, block.index + match.index),
        color: match[0] + blockText.slice(start, end) + ')',
      })
    }
  }

  return violations
}

/**
 * 检查同一规则块内引用自身的自定义属性（如 `--primary: var(--primary)`）。
 * 这类循环引用会让该变量在运行时变为无效值，使用它的声明整体失效。
 */
export function findSelfReferencingVarViolations(content) {
  const violations = []
  const styleBlocks = [...content.matchAll(/<style(?:\s[^>]*)?>([\s\S]*?)<\/style>/gi)]

  for (const block of styleBlocks) {
    const body = block[1]
    const bodyStart = block.index + block[0].indexOf(body)
    let depth = 0
    let ruleStart = 0

    for (let i = 0; i < body.length; i++) {
      if (body[i] === '{') {
        if (depth === 0) ruleStart = i + 1
        depth++
      } else if (body[i] === '}') {
        depth--
        if (depth !== 0) continue

        const rule = body.slice(ruleStart, i)
        for (const declaration of rule.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+)/g)) {
          const [, name, value] = declaration
          if (!new RegExp(`var\\(\\s*['"]?${name}\\s*[,)]`).test(value)) continue

          violations.push({
            line: lineNumberAt(content, bodyStart + ruleStart + declaration.index),
            name,
          })
        }
      }
    }
  }

  return violations
}

const SCALE_LITERAL_RULES = [
  {
    kind: 'font-size',
    property: /(?<![\w-])font-size\s*:\s*([^;{}]+)/g,
    literal: /(?<![\w.-])\d*\.?\d+(?:px|em|rem|pt)\b/,
  },
  {
    kind: 'border-radius',
    property: /(?<![\w-])border-radius\s*:\s*([^;{}]+)/g,
    literal: /(?<![\w.-])\d*\.?\d+px\b/,
  },
  {
    kind: 'duration',
    property: /(?<![\w-])(?:transition|animation)(?:-duration)?\s*:\s*([^;{}]+)/g,
    literal: /(?<![\w.-])\d*\.?\d+m?s\b/,
  },
]

export function findStyleScaleLiterals(content) {
  const violations = []
  const styleBlocks = content.matchAll(/<style(?:\s[^>]*)?>[\s\S]*?<\/style>/gi)

  for (const block of styleBlocks) {
    const blockText = block[0].replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '))

    for (const rule of SCALE_LITERAL_RULES) {
      rule.property.lastIndex = 0
      for (const declaration of blockText.matchAll(rule.property)) {
        const value = declaration[1]
        if (!rule.literal.test(value)) continue
        violations.push({
          line: lineNumberAt(content, block.index + declaration.index),
          kind: rule.kind,
          value: value.trim(),
        })
      }
    }
  }

  return violations
}

export function collectDesignViolations(rootDir) {
  const files = [
    ...scanVueFiles(path.join(rootDir, 'src', 'views')),
    ...scanVueFiles(path.join(rootDir, 'src', 'components')),
  ]

  const styleHex = []
  const styleFunctionColors = []
  const selfReferencingVars = []
  const iconButtons = []
  const scaleLiterals = []

  for (const filePath of files) {
    const relativePath = path.relative(rootDir, filePath).replaceAll(path.sep, '/')
    const content = fs.readFileSync(filePath, 'utf8')

    for (const violation of findStyleHexViolations(content)) {
      styleHex.push({ file: relativePath, ...violation })
    }

    for (const violation of findStyleFunctionColorViolations(content)) {
      styleFunctionColors.push({ file: relativePath, ...violation })
    }

    for (const violation of findStyleScaleLiterals(content)) {
      scaleLiterals.push({ file: relativePath, ...violation })
    }

    for (const violation of findSelfReferencingVarViolations(content)) {
      selfReferencingVars.push({ file: relativePath, ...violation })
    }

    for (const violation of findIconButtonViolations(content)) {
      iconButtons.push({ file: relativePath, ...violation })
    }
  }

  return { files, styleHex, styleFunctionColors, selfReferencingVars, iconButtons, scaleLiterals }
}
