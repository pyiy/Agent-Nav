# seo-geo-discovery

子任务归档: agent-nav-four-pillar-upgrade

本归档仅覆盖以下已确认验收项。Spec 是 Parent 已确认内容的快照，不表示独立 Child Spec 变更或新增验收。

- A10: 实现构建自动同步生成 llms.txt、llms-full.txt 及 .well-known/agent-skills/index.json、.well-known/mcp/server-card.json、.well-known/api-catalog，扩展 tests/geoOptimization.test.js 与 tests/ampValidator.test.js，并在 Wave 1 集成后完成全量同步构建（11 个原薄内容页全部正常索引且 AMP 通过校验）。
- A9: 加固 scripts/generate-seo-assets.mjs 与 public/_headers：HTML 与 AMP 所有 JSON-LD 统一执行 < 到 \u003c 转义、实施 ID/协议/dist 输出路径安全校验、全站统一 #category- 锚点且消除重复路径与 HTML/AMP noindex 漂移，为 /admin* 配置 DENY、frame-ancestors 'none' 与 no-store 安全头。

[Parent Spec](spec.md) · [来源与原始简报](archive-source.md) · [验收记录](verification.md)
