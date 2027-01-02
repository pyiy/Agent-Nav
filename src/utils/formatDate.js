// 全站统一的日期展示格式：ISO 8601（YYYY-MM-DD），与 design.md「numeric」令牌口径一致。
// 年鉴里所有日期（数据更新日、最后更新、Release 日期）都用这一种写法，避免 DD/MM 与 YYYY/MM 混用。
const pad = (value) => String(value).padStart(2, '0')

export const formatIsoDate = (value) => {
  if (!value) return ''
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())}`
}
