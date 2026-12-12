# 🤖 AI Agent 导航 (AI Agent Hub)

> 汇聚全球开源 AI Agent、Agent Skills 与 MCP Servers 的专业级精选导航与规则大厅。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Vue](https://img.shields.io/badge/Vue-3.5.34-4FC08D?logo=vue.js)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.4.6-646CFF?logo=vite)](https://vitejs.dev/)
[![Cloudflare](https://img.shields.io/badge/Deploy-Cloudflare%20Pages-F38020?logo=cloudflare)](https://pages.cloudflare.com/)

---

## 🌐 在线体验

* **官方主站**：[https://agent.hiing.net](https://agent.hiing.net)
* **Cloudflare Pages**：[https://agent.hiing.net](https://agent.hiing.net)

---

## ✨ 核心特性

- 🤖 **AI Agent 智能体导航**：精选热门开源自主智能体、编码助手与自动化框架，支持分类筛选、置顶收藏与详情对比；
- ⚡ **Agent Skills 专区**：
  - 双重研读视图：Bento 画廊网格模式 + 深度对照工作台模式；
  - 终端命令胶囊：monospace 真实命令行条，一键复制 CLI 安装指令，防止文字溢出；
  - 一键 Prompt 复制：快速复用精准 System Prompt 与 SOP 执行规范；
  - 规范标准抽屉：完整展示参数定义与执行原则。
- 🔌 **MCP Servers 专区**：
  - 覆盖数据库、浏览器自动化、学术科研、开发者工具等多种服务；
  - 支持多客户端（Claude Desktop、Cursor、Windsurf、Cline）JSON 配置一键生成并复制。
- 🔍 **智能聚合搜索与快捷操作**：
  - 支持快捷键 `⌘K` / `Ctrl+K` 调出全局命令面板；
  - 搜索引擎聚合切换（Google、Bing、Baidu、DuckDuckGo）；
  - 高性能拼音匹配与模糊查询算法（带自动化单测）。
- 🚀 **极致性能与 SEO**：
  - 纯静态预渲染（SSG）生成 293 个页面，秒级首屏加载；
  - 路由级代码分割：`/admin` 的 190KB 后台包只在进入后台时加载，首屏仅 `index` + `vue-vendor`；
  - 首屏使用瘦索引 `repository-index.json`（gzip 约 98KB），完整的仓库证据链按需加载；
  - 自动生成符合搜索引擎规范的 `sitemap.xml` 和 `robots.txt`；
  - 保留 `/amp` 与 `/amp/updates` 两个 AMP 入口页；产品级 AMP 默认关闭，旧 URL 由 `_redirects` 301 兜底。
- 🛠️ **精简管理控制台 (`/admin`)**：
  - 可视化分类管理、Agent 增删改查、拖拽排序与配置备份导出。

---

## 💻 本地开发

1. **克隆项目**
```bash
git clone https://github.com/pyiy/Agent-Nav.git
cd Agent-Nav
```

2. **安装依赖**
```bash
npm install
```

3. **启动本地开发服务器**
```bash
npm run dev
```

4. **单元测试、代码检查与设计令牌校验**
```bash
npm run lint          # 只检查，不改写
npm run lint:fix      # 需要自动修复时再手动执行
npm test              # 读取 dist/ 的用例会在未构建时自动跳过
npm run check:design
```

5. **构建生产版本**
```bash
npm run build
```

6. **一次性跑完整校验链（CI 同款）**
```bash
npm run verify        # build → check:design → lint → test
```

> 本地开发若未配置 `ADMIN_PASSWORD`，`vite dev` 会使用开发默认值 `admin`（仅本地生效，构建产物不含该默认值）。

---

## 📁 项目架构

```
Agent-Nav/
├── src/
│   ├── apis/                 # API 与数据加载层 (useNavigation, useRepositoryCatalog 等)
│   ├── assets/               # 静态图标与全局样式（含 reduced-motion / skip-link）
│   ├── components/           # 模块化组件
│   │   ├── admin/            # 后台管理组件 (Agent/分类/系统设置)
│   │   ├── common/           # 全局通用组件 (顶部导航、命令面板、备份弹窗)
│   │   └── nav/              # 导航卡片、侧边栏、工具条与抽屉
│   ├── mock/
│   │   ├── navigation_data.js       # 核心导航数据入口
│   │   ├── skills_and_mcp_seeds.js  # Skills 与 MCP 种子数据
│   │   └── user_data/               # 用户专属数据配置（分类与站点使用语义 slug）
│   ├── router/               # 路由配置
│   ├── stores/               # Pinia 状态管理 (ThemeStore 等)
│   ├── utils/                # 搜索与工具算法 (directorySearch)
│   └── views/                # 核心页面 (NavHomeView, SkillsView, McpView, AdminView)
├── api/                      # Node/Vercel 风格服务端接口（verify/github/logout…）
├── functions/api/            # Cloudflare Pages Functions 同契约实现（Edge runtime）
├── build/                    # 本地 dev API 桥接插件（复用 api/ 处理器）
├── public/                   # 静态资源、预生成索引、_headers 与 _redirects
├── scripts/                  # 数据同步与 SEO/AMP 产物生成
├── tests/                    # 单元测试 + 双 runtime 契约测试
├── package.json
└── vite.config.js
```

> 服务端逻辑有两套 runtime 实现（Node 与 Edge），由 `tests/apiParity.test.js` 锁定相同行为；
> 本地 `vite dev` 直接复用 `api/` 的处理器，不再维护第三份拷贝。

---

## 🚀 部署到 Cloudflare Pages

本项目针对 Cloudflare Pages 做了原生优化，一键部署只需两步：

1. 在 [Cloudflare Dashboard](https://dash.cloudflare.com/) 中关联本仓库；
2. 构建参数配置：
   - **Framework preset**：`None` / `Vue`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
3. 部署完成即自动获得全球边缘 CDN 加速与 HTTPS。

> 构建会把 `public/_redirects` 一并输出：停用的产品级 AMP 地址与旧的时间戳分类链接
> 都会 301 到对应的新地址，不需要在平台后台额外配置。

---

## 📄 许可证

本项目基于 [MIT License](LICENSE) 开源。欢迎提交 Issue 与 PR 共同完善 AI Agent 生态导航！
