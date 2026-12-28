export const shouldBuildDirectorySearch = ({ query = '', capability = 'all' } = {}) =>
  Boolean(String(query).trim()) || (Boolean(capability) && capability !== 'all')

export const getSectionsWithinPreloadRange = (sections = [], rootBounds, margin = 0) => {
  if (!rootBounds) return []

  const preloadTop = rootBounds.top - margin
  const preloadBottom = rootBounds.bottom + margin
  return sections.filter(({ top, bottom }) => bottom >= preloadTop && top <= preloadBottom)
}
