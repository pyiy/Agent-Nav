# edge-admin-security

子任务归档: agent-nav-four-pillar-upgrade

本归档仅覆盖以下已确认验收项。Spec 是 Parent 已确认内容的快照，不表示独立 Child Spec 变更或新增验收。

- A4: 将 package.json/package-lock.json 中的 vite 及受安全通告影响的依赖升级至兼容稳定版本，确保构建、全部单测、设计门禁与依赖审计安全收敛。
- A5: 在 Cloudflare(functions/api/*)、Vercel(api/*)、EdgeOne(cloud-functions/api/*) 三端边缘函数与 vite.config.js 开发中间件统一实现 HMAC-SHA256 有时效 HttpOnly Cookie 鉴权、/api/logout 清 Cookie、三端 /api/verify-lock、Origin/限流/no-store 与严格 CORS，移除 :mao-nav-auth 旧盐、硬编码 local-dev-admin-token、缺失 ADMIN_PASSWORD 放行及 dev 目录穿越/静默推送。
- A6: 三端 /api/github 与 /api/repository-update 强制实施服务端仓/分支/路径/工作流白名单、PNG 幻数与大小校验、目录白名单、AbortController 超时与 private:true 私有仓 404 拦截，补齐 EdgeOne dispatchWorkflow；AdminView/useGitHubAPI/SystemSettings/AdminSyncCenter/AdminDashboard 完成 Cookie 会话切换、远端基线 SHA 409 冲突拦截、导入 JSON Schema 校验与动态统计文案。
- A7: 升级 scripts/sync-repository-catalog.mjs 支持 --repo 与 --changed-only 增量同步、修复大小写重复键、添加请求超时/限流退避与 private:true 拒绝；固定 .github/workflows/sync-repository-catalog.yml Actions 的完整 commit SHA。
- A8: 更新 tests/adminThemeAndApi.test.js 并新增 tests/securityBoundaries.test.js，以真实 Handler 与模拟环境验证未授权 401、过期/伪造/注销 Cookie、跨仓/越权路径穿越 403、私有仓 404、限流 429、导入 Schema 拒绝及 409 基线 SHA 冲突等失败用例。

[Parent Spec](spec.md) · [来源与原始简报](archive-source.md) · [验收记录](verification.md)
