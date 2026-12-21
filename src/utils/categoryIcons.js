// 分类图标：界面一律使用 MdiIcon 单色组（design.md Components 节）。
// 数据源里的 emoji/符号只作为 SEO 预渲染与旧数据 fallback，不进入界面渲染。
import {
  mdiTrophy,
  mdiRobot,
  mdiPi,
  mdiShape,
  mdiPencil,
  mdiConsole,
  mdiPalette,
  mdiLock,
  mdiToolbox,
  mdiViewGrid,
} from '@mdi/js'

const CATEGORY_ICONS = {
  'featured-agents': mdiTrophy,
  agents: mdiRobot,
  'pi-agents': mdiPi,
  'vertical-agents': mdiShape,
  'writing-agents': mdiPencil,
  'dsh-agents': mdiConsole,
  'design-agents': mdiPalette,
  'closed-source-agents': mdiLock,
  'self-hosted-tools': mdiToolbox,
}

export const categoryIconPath = (categoryId) => CATEGORY_ICONS[categoryId] || mdiViewGrid
