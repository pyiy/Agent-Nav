# 架构设计规范：Agent Nav 「精选 Skills 与 MCP 独立页面」重构设计

本文档定义将「精选 Agent Skills」与「精选 MCP Servers」作为独立路由页面（`/skills` 与 `/mcp`）的技术架构、路由配置、左右分栏工作台与跨页面顶栏设计规范。

---

## 1. 架构目标与定位

1. **路由解耦与专注性**：
   - 首页 `/`：**AI Agent 导航大厅（Agents Hub）**，专注呈现 120+ 款开源智能体与工具；
   - 页面 `/skills`：**精选 Agent Skills 专区（Skills Workbench）**，小巧精美、专注 Prompt 工作流与行动规范；
   - 页面 `/mcp`：**精选 MCP Servers 协议中心（MCP Hub）**，极客仪表盘、专注标准协议与多客户端即用型 JSON 生成；
2. **全宽左右分栏工作台（100% Split View）**：
   - 独立页面采用专用的极简顶栏（Logo + 三大板块 Tab 切换 + 返回首页 + 主题切换），不再受侧边栏挤压；
   - 左侧 35%：搜索、生态/协议过滤与紧凑 Bento 微卡片流；
   - 右侧 65%：常驻全景代码与规则深度工作台，实现零弹窗的连贯沉浸体验。

---

## 2. 架构拓扑 (ArchiMate 模型)

```plantuml
@startuml
!include <archimate/Archimate>

title Agent Nav - 独立路由页面与全宽工作台架构 (ArchiMate)

rectangle "路由与视图层 (Routing & Views Layer)" {
  Business_Interface(nav_home, "首页 / (NavHomeView.vue)")
  Business_Interface(skills_view, "独立页 /skills (SkillsView.vue)")
  Business_Interface(mcp_view, "独立页 /mcp (McpView.vue)")
  Business_Interface(product_view, "产品详情 /product (ProductDetailView.vue)")
  Business_Interface(admin_view, "管理后台 /admin (AdminView.vue)")
}

rectangle "组件与导航服务层 (Component & Navigation Layer)" {
  Application_Component(global_router, "Vue Router (router/index.js)")
  Application_Component(standalone_topbar, "StandaloneTopNav 独立页全宽顶栏")
  Application_Component(sidebar, "NavSidebar 首页分类侧边栏")
  Application_Component(omni_search, "NavOmniSearch 聚合搜索")
  Application_Component(agent_grid, "SiteCard 智能体网格")
  Application_Component(skill_split, "SkillsWorkbench 左右分栏工作台")
  Application_Component(mcp_split, "McpWorkbench 左右分栏配置台")
  Application_Component(theme_store, "ThemeStore 双模主题引擎")
}

rectangle "数据底座层 (Data Layer)" {
  Application_DataObject(agent_data, "pyiy_agent_nav.js (120+ Agents)")
  Application_DataObject(seeds_data, "skills_and_mcp_seeds.js (25+ Skills & 15+ MCPs)")
}

Rel_Composition(global_router, nav_home, "路由映射")
Rel_Composition(global_router, skills_view, "路由映射")
Rel_Composition(global_router, mcp_view, "路由映射")

Rel_Composition(skills_view, standalone_topbar, "包含顶栏")
Rel_Composition(mcp_view, standalone_topbar, "包含顶栏")
Rel_Composition(skills_view, skill_split, "渲染工作台")
Rel_Composition(mcp_view, mcp_split, "渲染配置台")

Rel_Composition(nav_home, sidebar, "包含")
Rel_Composition(nav_home, omni_search, "包含")
Rel_Composition(nav_home, agent_grid, "渲染")

Rel_Trigger(sidebar, skills_view, "路由跳转 /skills")
Rel_Trigger(sidebar, mcp_view, "路由跳转 /mcp")
Rel_Trigger(standalone_topbar, nav_home, "路由跳转 /")

Rel_Access(agent_grid, agent_data, "读取")
Rel_Access(skill_split, seeds_data, "读取")
Rel_Access(mcp_split, seeds_data, "读取")
@enduml
```

---

## 3. 详细设计规格

### 3.1 路由规划 ([src/router/index.js](file:///c:/Users/away/Desktop/mao_nav-latest/src/router/index.js))
* `/` -> `NavHomeView.vue` (AI Agents 导航门户)
* `/skills` -> `SkillsView.vue` (精选 Agent Skills 独立专区)
* `/mcp` -> `McpView.vue` (精选 MCP Servers 独立协议中心)
* `/product/:categoryId/:siteId` -> `ProductDetailView.vue`
* `/admin` -> `AdminView.vue`

### 3.2 独立页面专属全宽顶栏
* 包含：
  - 左侧：Logo 图标 + `Agent Nav` 品牌 + 当前专区副标题；
  - 中间：三大板块路由切换分段控制器（`🤖 AI Agents` | `⚡ Agent Skills` | `🔌 MCP Servers`）；
  - 右侧：`← 返回首页 Agents` 按钮 + 主题切换按钮（☀️/🌙）+ GitHub 外链。

### 3.3 ⚡ 精选 Skills 独立页面 ([src/views/SkillsView.vue](file:///c:/Users/away/Desktop/mao_nav-latest/src/views/SkillsView.vue))
* **左栏 (35%)**：
  - 搜索框 + 宿主生态过滤胶囊（`全部` | `Antigravity` | `Claude Code` | `Codex` | `Cursor`）；
  - 紧凑 Bento 技能卡片列表，选中带有紫色霓虹边框与高亮；
* **右栏 (65%)**：
  - 选中技能的常驻全景工作台；
  - 标题、生态徽标、触发标签、CLI 安装调用代码块（带复制）；
  - `SKILL.md` Prompt 规则语法高亮代码块；
  - 底部一键复制完整规则。

### 3.4 🔌 精选 MCP 独立页面 ([src/views/McpView.vue](file:///c:/Users/away/Desktop/mao_nav-latest/src/views/McpView.vue))
* **左栏 (35%)**：
  - 搜索框 + 协议过滤胶囊（`全部` | `stdio` | `SSE`）；
  - 状态指示灯（`● Online`）、协议徽标、Tools 数量与紧凑服务卡片；
* **右栏 (65%)**：
  - **可视化多客户端 JSON 配置生成器**；
  - 客户端分段器：`Claude Desktop` | `Antigravity / AGY` | `Cursor IDE`；
  - 实时生成格式化 JSON 配置与一键复制；
  - 目标配置文件名称智能提示。

---

## 4. 实施清单

- [x] 架构与规范对齐：`/skills` 与 `/mcp` 作为真正独立的路由页面，视野开阔不受侧边栏挤压；
- [x] 视觉与交互对齐：100% 左右分栏工作台，极简顶栏导航，全站主题同步；
- [x] 首页联动：侧边栏与工具栏入口点击直接平滑路由跳转至独立页面。
