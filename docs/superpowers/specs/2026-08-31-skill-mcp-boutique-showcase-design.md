# 架构设计规范：Mao Nav 「精选 Skills 与 MCP 沉浸式独立展馆」重构

本文档定义「AI Agent 导航（Agent Nav）」将 Agent 首页与精选 Skills / MCP 板块解耦重构的技术规范与交互设计。

---

## 1. 设计目标与核心原则

1. **首页聚焦纯粹**：首页（`/`）回归为专注的 **AI Agent 开源门户**（120+ 智能体），保留分类导航、多平台筛选、全局搜索、⭐ 收藏与横向对比；
2. **精美小巧展馆（Boutique Showcase）**：针对 Skills 与 MCP 数量精简、侧重规则与配置的特性，不再采用长列表粗暴罗列，而是通过 **全屏沉浸式左右分栏工作台抽屉（Immersive Workbench Drawer）** 进行高质感呈现；
3. **极简触达入口**：在左侧侧边栏底部与顶部工具栏提供精美渐变的发光胶囊入口，支持一键呼出与快捷键 `Esc` 关闭；
4. **即用型交互（Zero-Friction Utility）**：
   - Skill 展馆支持即时查看 `SKILL.md` 规则与一键复制 Prompt/安装指令；
   - MCP 展馆支持实时切换 `Claude Desktop` / `Antigravity` / `Cursor` 客户端并一键生成/复制即用型 JSON。

---

## 2. 架构拓扑设计 (ArchiMate)

```plantuml
@startuml
!include <archimate/Archimate>

title Mao Nav - Agent 门户与沉浸式展馆架构 (ArchiMate)

rectangle "用户交互层 (UI & Presentation Layer)" {
  Business_Interface(nav_home, "首页主门户 (AI Agents Hub)")
  Business_Interface(skill_drawer, "⚡ 精选 Skills 沉浸式工作台展馆")
  Business_Interface(mcp_drawer, "🔌 精选 MCP 沉浸式协议展馆")
  Business_Interface(admin_panel, "⚙️ 后台管理控制台")
}

rectangle "组件服务层 (Component & State Services)" {
  Application_Component(omni_search, "OmniSearch 聚合搜索")
  Application_Component(sidebar, "NavSidebar 分级侧边栏")
  Application_Component(agent_cards, "SiteCard 智能体卡片")
  Application_Component(skill_workbench, "SkillsShowcaseModal 分栏工作台")
  Application_Component(mcp_workbench, "McpShowcaseModal JSON生成器")
  Application_Component(theme_store, "ThemeStore 双模主题引擎")
  Application_Component(pin_store, "usePinnedFavorites 本地持久化")
}

rectangle "数据底座层 (Data & Catalog Layer)" {
  Application_DataObject(agent_data, "pyiy__mao_nav.js (120+ Agents)")
  Application_DataObject(skills_seeds, "skills_and_mcp_seeds.js (25+ 精选 Skills)")
  Application_DataObject(mcp_seeds, "skills_and_mcp_seeds.js (15+ 主流 MCP)")
  Application_DataObject(github_catalog, "repository-catalog.json (离线元数据)")
}

Rel_Composition(nav_home, sidebar, "包含")
Rel_Composition(nav_home, omni_search, "包含")
Rel_Composition(nav_home, agent_cards, "渲染")
Rel_Trigger(sidebar, skill_drawer, "点击呼出")
Rel_Trigger(sidebar, mcp_drawer, "点击呼出")
Rel_Trigger(omni_search, skill_drawer, "快捷入口触发")
Rel_Trigger(omni_search, mcp_drawer, "快捷入口触发")

Rel_Access(skill_drawer, skill_workbench, "交互")
Rel_Access(mcp_drawer, mcp_workbench, "交互")

Rel_Access(agent_cards, agent_data, "读取")
Rel_Access(skill_workbench, skills_seeds, "读取")
Rel_Access(mcp_workbench, mcp_seeds, "读取")
Rel_Access(agent_cards, github_catalog, "读取更新")
@enduml
```

---

## 3. 详细交互规格说明

### 3.1 首页入口卡片 (NavSidebar & DirectoryToolbar)
* **侧边栏入口卡片**：
  - 位于侧边栏底部（或分类列表上方），设计为两张带有微发光边框的小 Bento 卡片：
    - `⚡ 精选 Agent Skills (25+)`
    - `🔌 精选 MCP Servers (15+)`
  - 点击带有微按压缩放动效（`scale(0.96)`），瞬间呼出对应展馆。
* **顶部工具栏快捷胶囊**：
  - 工具栏左侧/中间放置 `⚡ Skills 展馆` 与 `🔌 MCP 市场` 胶囊徽标，悬停高亮提示。

### 3.2 ⚡ 精选 Agent Skills 沉浸式工作台 ([SkillsShowcaseModal.vue](file:///c:/Users/away/Desktop/mao_nav-latest/src/components/showcase/SkillsShowcaseModal.vue))
* **布局**：全屏居中 Modal（最大宽度 1200px，高度 85vh），毛玻璃半透明遮罩背景；
* **左栏 (40%)**：
  - 顶部：搜索框 + 宿主生态过滤标签（`全部` | `Claude Code` | `Antigravity` | `Codex` | `Cursor`）；
  - 列表：紧凑型 Bento 技能微卡片（图标、名称、触发场景 `#tags`、一键复制小按钮），选中项带有强调色高亮；
* **右栏 (60%)**：
  - 选中技能的沉浸式工作台：
    - 技能全称、所属生态徽标、触发场景列表；
    - 快速 CLI 安装指令代码块（带复制按钮）；
    - 完整的 Prompt 规则 / `SKILL.md` 指令高亮预览器；
    - 底部一键复制完整规则。

### 3.3 🔌 精选 MCP Servers 沉浸式工作台 ([McpShowcaseModal.vue](file:///c:/Users/away/Desktop/mao_nav-latest/src/components/showcase/McpShowcaseModal.vue))
* **布局**：全屏居中 Modal（最大宽度 1200px，高度 85vh），毛玻璃背景；
* **左栏 (40%)**：
  - 顶部：搜索框 + 协议过滤（`全部` | `stdio` | `SSE`）；
  - 列表：开发者极客卡片（状态绿灯 `● Online`、协议徽标、Tools 数量、名称与简评）；
* **右栏 (60%)**：
  - 选中 MCP 服务的专属配置台：
    - 服务名称、运行时（Node.js / Python / Docker）、文档与 GitHub 外链；
    - **客户端切换分段器**：`Claude Desktop` | `Antigravity / Gemini CLI` | `Cursor` | `OpenWork`；
    - 实时生成格式化 JSON 配置；
    - 一键复制 JSON 配置与环境变量填写提示（如 `API_KEY`、`DATABASE_URL`）。

---

## 4. 实施与自检清单

- [x] 架构与意图对齐：首页回归聚焦 Agents，Skills 与 MCP 采用独立左右分栏沉浸式展馆；
- [x] 视觉规范对齐：严格遵循 `better-ui`（同心圆角、按压缩放 0.96、毛玻璃背景、OKLCH 渐变霓虹色）；
- [x] 代码质量对齐：无破坏性改动，本地验证通过。
