# 🤖 AI Agent 导航 (AI Agent Hub)

> 汇聚全球开源 AI Agent、Agent Skills 与 MCP Servers 的专业级精选导航与规则大厅。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Vue](https://img.shields.io/badge/Vue-3.5.17-4FC08D?logo=vue.js)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.10-646CFF?logo=vite)](https://vitejs.dev/)
[![Cloudflare](https://img.shields.io/badge/Deploy-Cloudflare%20Pages-F38020?logo=cloudflare)](https://pages.cloudflare.com/)

---

## 🌐 在线体验

* **生产主站**：[https://away.nyc.mn](https://away.nyc.mn)
* **镜像备用**：[https://agent.hiing.net](https://agent.hiing.net)
* **Cloudflare Pages**：[https://mao-nav-31y.pages.dev](https://mao-nav-31y.pages.dev)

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
  - 纯静态预渲染（SSG）生成 130+ 页面，秒级首屏加载；
  - 自动生成符合搜索引擎规范的 `sitemap.xml` 和 `robots.txt`。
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

4. **单元测试与代码检查**
```bash
npm run lint
node --test tests/directorySearch.test.js
```

5. **构建生产版本**
```bash
npm run build
```

---

## 📁 项目架构

```
mao_nav/
├── src/
│   ├── apis/                 # API 与数据加载层 (useNavigation, useRepositoryCatalog 等)
│   ├── assets/               # 静态图标与全局样式
│   ├── components/           # 模块化组件
│   │   ├── admin/            # 后台管理组件 (Agent/分类/系统设置)
│   │   ├── common/           # 全局通用组件 (顶部导航、命令面板、备份弹窗)
│   │   └── nav/              # 导航卡片、侧边栏、工具条与抽屉
│   ├── mock/
│   │   ├── navigation_data.js       # 核心导航数据入口
│   │   ├── skills_and_mcp_seeds.js  # Skills 与 MCP 种子数据
│   │   └── user_data/               # 用户专属数据配置
│   ├── router/               # 路由配置
│   ├── stores/               # Pinia 状态管理 (ThemeStore 等)
│   ├── utils/                # 搜索与工具算法 (directorySearch)
│   └── views/                # 核心页面 (NavHomeView, SkillsView, McpView, AdminView)
├── functions/                # Cloudflare Pages 边缘服务函数
├── public/                   # 静态公开资源与预生成索引
├── tests/                    # 单元测试套件
├── package.json
└── vite.config.js
```

---

## 🚀 部署到 Cloudflare Pages

本项目针对 Cloudflare Pages 做了原生优化，一键部署只需两步：

1. 在 [Cloudflare Dashboard](https://dash.cloudflare.com/) 中关联本仓库；
2. 构建参数配置：
   - **Framework preset**：`None` / `Vue`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
3. 部署完成即自动获得全球边缘 CDN 加速与 HTTPS。

---

## 📄 许可证

本项目基于 [MIT License](LICENSE) 开源。欢迎提交 Issue 与 PR 共同完善 AI Agent 生态导航！
