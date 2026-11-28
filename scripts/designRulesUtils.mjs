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

export function collectDesignViolations(rootDir) {
  const files = [
    ...scanVueFiles(path.join(rootDir, 'src', 'views')),
    ...scanVueFiles(path.join(rootDir, 'src', 'components')),
  ]

  const styleHex = []
  const iconButtons = []

  for (const filePath of files) {
    const relativePath = path.relative(rootDir, filePath).replaceAll(path.sep, '/')
    const content = fs.readFileSync(filePath, 'utf8')

    for (const violation of findStyleHexViolations(content)) {
      styleHex.push({ file: relativePath, ...violation })
    }

    for (const violation of findIconButtonViolations(content)) {
      iconButtons.push({ file: relativePath, ...violation })
    }
  }

  return { files, styleHex, iconButtons }
}
