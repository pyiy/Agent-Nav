# 归档材料来源

- Parent Run: agent-nav-four-pillar-upgrade
- Archive Action: agent-nav-four-pillar-upgrade:17
- Contract: agent-nav-four-pillar-upgrade:1
- Candidate: 5a8c2e74c4d654d167880fed029bb37187f5c51e
- Verifier: ses_dde62a1a2ffewT6f3w8tuILgnl
- Integration Action: agent-nav-four-pillar-upgrade:16

- brief.md
- specs/design-a11y/spec.md
- specs/edge-admin-security/spec.md
- specs/frontend-workbench/spec.md
- specs/seo-geo-discovery/spec.md

## Parent 原始简报

# 目标

围绕以下四个方向系统性升级 Agent-Nav（`agent-nav-four-pillar-upgrade`）：
1. **产品功能与交互演进**：修复对比抽屉、收藏清空、`Cmd/Ctrl+K` 热键冲突、全局命令面板与产品详情/更新页的数据一致性与状态体验缺陷；升级零依赖轻量拼音/首字母 + Fuse.js 多词全字段模糊搜索；完善 Skills/MCP 工作台与 URL 深链直达。
2. **自动化收录链路与多端边缘函数治理**：改造仓库元数据同步脚本的增量、限流、去重与私有仓拦截能力；补齐 Cloudflare (`functions/`)、Vercel (`api/`)、EdgeOne (`cloud-functions/`) 与 `/admin` 控制台及 `vite.config.js` 开发中间件的安全边界、并发 SHA 冲突检测及三端对齐。
3. **SEO / GEO / AMP 与 Agent 发现协议建设**：修复 JSON-LD `<` 转义漏洞、`#category-` 锚点不一致与重复产品路径问题，为全部 11 个原薄内容页补全 210 字以上真实介绍与特性使其全部纳入索引，动态同步 `llms.txt`、`llms-full.txt` 与 `.well-known/*`，并按安全审查收敛 `_headers` CSP。
4. **设计系统、无障碍与安全加固**：全站迁移组件硬编码 Hex 至浅/深色语义 Token 并将 `verify-design-tokens.mjs` 升级为严格门禁；补全纯图标按钮无障碍标注与键盘导航；将认证升级为 HttpOnly HMAC Cookie；升级 Vite 等存在公开安全通告的依赖并补充行为级安全回归测试。

# 关键决定

- **Q1｜后台认证与会话方案**：采用 **HttpOnly HMAC 签名 Cookie + 服务端清 Cookie 退出**（带过期时间、版本号、`SameSite`/`Secure`、同源 `Origin` 校验、`no-store` 与登录限流），移除 `:mao-nav-auth` 旧盐与 `local-dev-admin-token` 硬编码，补齐三端 `/api/verify-lock`；旧 `localStorage` 静态凭证作废并同步更新测试。
- **Q2｜11 个薄内容产品页与索引策略**：将 **3 个 GitHub 项目（`t3code`、`xiaoye-ai`、`vlaina`）及 8 个自建工具全部补全真实且不少于 210 字的功能介绍与特性**，清理重复条目并全部纳入正式 HTML/AMP/Sitemap 索引；同时统一 HTML 与 AMP 的 `noindex` 逻辑使两者保持一致。
- **Q3｜全局检索拼音与多词搜索**：内置**轻量零依赖常用汉字拼音/首字母映射**并整合 Fuse.js 扩展多词全字段加权检索（启用匹配字段标注），同步支持 `NavOmniSearch` 与 `GlobalCommandPalette`。
- **Q4｜设计系统 Hex 清零与门禁**：全站所有 `.vue` 组件清除 `<style scoped>` 硬编码 Hex，统一消费浅/深色与状态语义 Token；补齐 6 处无障碍 `aria-label` 与交互列表键盘支持，并将 `verify-design-tokens.mjs` 升级为严格阻断门禁。
- **Q5｜工具链依赖安全升级**：将 `vite@5.4.10` 及存在公开安全通告的相关依赖升级至稳定兼容版本（如 Vite 6.x，匹配已有 `@vitejs/plugin-vue@^6.0.0`），更新 `package-lock.json` 并通过完整构建/单测/`npm audit` 回归。
- **Supervisor 拆分策略**：采用 3 个文件树完全正交的子任务（Wave 1 并行执行 `edge-admin-security` 与 `frontend-design-search`，Wave 2 在两者集成后执行 `seo-geo-discovery`），由父级负责最终全量集成验证。

# 范围

## 目录结构

### 修改（`edge-admin-security` 负责人范围）
- `package.json`、`package-lock.json`：升级 `vite` 与相关安全通告依赖。
- `functions/api/verify.js`、`functions/api/github.js`、`functions/api/repository-update.js`：HMAC Cookie 鉴权、限流、`no-store`、私有仓拒绝及白名单约束。
- `api/verify.js`、`api/github.js`、`api/repository-update.js`：与 Cloudflare 运行时安全策略完全对齐。
- `cloud-functions/api/verify.js`、`cloud-functions/api/github.js`、`cloud-functions/api/repository-update.js`：与 Cloudflare 安全策略对齐并补齐 `dispatchWorkflow`。
- `vite.config.js`：移除固定 dev token、补齐 Cookie/路径边界/symlink/Origin 校验并禁用静默远端推送。
- `scripts/sync-repository-catalog.mjs`、`.github/workflows/sync-repository-catalog.yml`：增量 `--repo`/`--changed-only`、大小写键去重、私有仓拦截、超时重试与固定 Action SHA。
- `src/apis/useGitHubAPI.js`、`src/views/AdminView.vue`、`src/components/admin/*.vue`：Cookie 会话切换、基线 SHA 冲突检测、导入 Schema 校验、动态文案、Admin 作用域 Hex 清零与 A11y 修复。
- `tests/adminThemeAndApi.test.js`：同步 Cookie 会话与三端对齐断言。

### 新建（`edge-admin-security` 负责人范围）
- `functions/api/logout.js`、`api/logout.js`、`cloud-functions/api/logout.js`：服务端清除认证 Cookie。
- `functions/api/verify-lock.js`、`api/verify-lock.js`、`cloud-functions/api/verify-lock.js`：生产锁屏密码校验端点。
- `tests/securityBoundaries.test.js`：未授权、过期/篡改/注销 Cookie、跨仓/越权路径、私有仓、导入 Schema 与 SHA 冲突行为测试。

### 修改（`frontend-design-search` 负责人范围）
- `src/views/NavHomeView.vue`、`src/views/ProductDetailView.vue`、`src/views/UpdateHistoryView.vue`、`src/views/SkillsView.vue`、`src/views/McpView.vue`：交互 bug 修复、URL 查询/深链状态、工作台能力增强、硬编码 Hex 清零与 A11y。
- `src/components/nav/*.vue`、`src/components/common/*.vue`、`src/components/PlatformSupport.vue`：`CompareDrawer` 修复、收藏键盘支持、`Cmd/Ctrl+K` 归属唯一化、命令面板头像渲染与筛选对齐、硬编码 Hex 清零与 A11y。
- `src/composables/usePinnedFavorites.js`、`src/utils/directorySearch.js`：修复 `clearAllPinned` 删漏与启用拼音/多词/匹配字段返回。
- `src/assets/base.css`、`scripts/verify-design-tokens.mjs`、`tests/designRules.test.js`、`tests/directorySearch.test.js`：统一状态语义 Token、严格 Hex/A11y 门禁及检索测试扩充。
- `src/mock/user_data/pyiy_agent_nav.js`、`src/mock/skills_and_mcp_seeds.js`：清除 `orbital`/`pi-desktop` 重复项、补全 11 项薄内容文案、统一 MCP `mcpServers` 配置格式。

### 新建（`frontend-design-search` 负责人范围）
- `src/utils/pinyinSearch.js`：轻量零依赖中文拼音与首字母匹配模块。
- `src/utils/catalogHelpers.js`：平台解析、简介优先序与能力提取共享 helper。

### 修改（`seo-geo-discovery` 负责人范围，依赖 Wave 1 集成后执行）
- `scripts/generate-seo-assets.mjs`：JSON-LD `\u003c` 转义、ID/路径/协议校验、统一 `#category-` 锚点、`noindex` 三端一致、动态输出 `.well-known/*` 与 `llms.txt` / `llms-full.txt`。
- `public/_headers`：新增 `/admin` 与 `/admin/*` `DENY`/`frame-ancestors 'none'`/`no-store` 并按实际需求收敛 CSP 与 `.well-known` 策略。
- `public/llms.txt`、`public/llms-full.txt`、`public/.well-known/*`、`public/data/repository-catalog.json`：按最终数据清理并同步生成最新元数据与发现索引。
- `tests/geoOptimization.test.js`、`tests/ampValidator.test.js`：覆盖 XSS 转义、锚点一致性、`.well-known` 实时条目、`noindex` 零薄内容与 AMP 验证。

# Open questions

（所有澄清问题 Q1–Q5 已获用户明确答复并写入 `# 关键决定`，无未决 `[blocking]` 事项。）

# 非目标

- 不更改已收录开源项目的真实名称、GitHub 仓库归属、CLI 安装指令与真实 Star/Release 事实数据。
- 不引入外置数据库或状态服务（会话机制基于环境变量与 HMAC 签名 Cookie 实现无状态可过期鉴权，可选版本号环境变量支持全局强制失效）。

# 验收示例

- 已整理为结构化验收条目 `A1`–`A12` 并绑定至 `specs/*/spec.md` 与 `children.yaml`，等待 `shape.prepare` 登记与最终 Shape 确认。
