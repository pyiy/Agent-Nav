# frontend-design-search

子任务归档: agent-nav-four-pillar-upgrade

本归档仅覆盖以下已确认验收项。Spec 是 Parent 已确认内容的快照，不表示独立 Child Spec 变更或新增验收。

- A1: 修复 CompareDrawer 的所属分类(entry.category?.name)、技术栈(entry.catalogInfo?.language)渲染、Star 展示与底部遮挡，修复 clearAllPinned 批量清空遗漏与收藏键盘导航，在 NavHomeView/SiteCard/ProductDetailView 通过共享 helper 统一平台/简介/能力/Star 展示、URL 查询参数与 #category- 锚点同步，并修复 UpdateHistoryView 动态总数、错误重试与本地相对日期。
- A11: 在 src/assets/base.css 与 AdminView.vue 的 .shadcn-admin-root/.dark 统一浅/深色与状态语义 Token，全站清除所有 Vue 组件 <style scoped> 硬编码 Hex 颜色并确保浅色与深色模式视觉与对比度一致。
- A12: 补齐全站全部纯图标/✕/关闭/清除按钮的 aria-label 与侧边栏/收藏/抽屉交互元素的键盘支持，并将 scripts/verify-design-tokens.mjs 与 tests/designRules.test.js 升级为严格阻断门禁（拦截硬编码 Hex 与无标签图标按钮）。
- A2: 将 Cmd/Ctrl+K 独占统一至 GlobalCommandPalette（修复 HTTPS 图标 img 渲染、空查询多模块混合与 activeIndex 重置，保留 NavOmniSearch 的 / 热键并去除遗留 away Nav 回退），落地零依赖轻量拼音/首字母与 Fuse.js 多词全字段模糊搜索（启用 matchedField 标注）并扩展 directorySearch.test.js 回归测试。
- A3: 完善 SkillsView 与 McpView（统一 npx skills add 回退、动态域分类与宿主生态筛选、展示 triggers、统一 mcpServers 包装格式、支持 ?skill=/?mcp=/?id= 深链直达与无障碍 dialog 抽屉），去重 pyiy_agent_nav.js 的 orbital/pi-desktop 并为全部 11 个原薄内容产品（3 个 GitHub 项目 + 8 个自建工具）补全 210 字以上真实介绍与特性。

[Parent Spec](spec.md) · [来源与原始简报](archive-source.md) · [验收记录](verification.md)
