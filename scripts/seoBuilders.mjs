import { isAbsolute, relative, resolve, sep } from 'node:path'

const ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]*$/

export function isValidId(value) {
  return typeof value === 'string' && ID_PATTERN.test(value)
}

export function resolveDistPath(distDirectory, ...segments) {
  if (typeof distDirectory !== 'string' || !distDirectory) {
    throw new Error('dist directory is required')
  }

  const base = resolve(distDirectory)
  if (!segments.length) return base

  for (const segment of segments) {
    if (typeof segment !== 'string' || !segment) {
      throw new Error('output path segments must be non-empty strings')
    }
    if (
      isAbsolute(segment) ||
      segment.startsWith('/') ||
      segment.startsWith('\\') ||
      /^[A-Za-z]:[\\/]/.test(segment)
    ) {
      throw new Error(`absolute output path is not allowed: ${segment}`)
    }
    if (segment.split(/[\\/]/).includes('..')) {
      throw new Error(`resolved output path is outside dist directory: ${segment}`)
    }
  }

  const target = resolve(base, ...segments)
  const relativePath = relative(base, target)
  if (
    relativePath === '..' ||
    relativePath.startsWith(`..${sep}`) ||
    relativePath.startsWith('../') ||
    isAbsolute(relativePath)
  ) {
    throw new Error('resolved output path is outside dist directory')
  }

  return target
}

export function serializeJsonLd(value) {
  const serialized = JSON.stringify(value)
  if (serialized === undefined) {
    throw new Error('JSON-LD value must be serializable')
  }

  return serialized
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}
