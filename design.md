---
name: agent-nav-design-guidelines
description: "AI Agent 导航 (Agent-Nav) 官方界面设计规范与 Coding Agent 执行宪章。适用于任何 AI 智能体（Cursor、Windsurf、Claude Code、Antigravity 等）在本项目中新增/重构组件、页面、卡片或抽屉时遵循。"
---

# Agent-Nav 设计规范与 Coding Agent 执行宪章

作为面向全网 AI 开发者、工程师与研究者的开源 **AI Agent、Agent Skills 与 MCP Servers 精选导航大厅**，本项目的视觉与交互核心目标是：**高信噪比、极简理性、技术严谨与秒级操作反馈**。

任何 Coding Agent 在为本项目生成、修改或重构页面与组件时，必须无条件遵循本文件确立的准则，严禁将通用的平庸 SaaS 模板或杂乱无章的 AI 默认样式注入本项目。

---

## 一、 核心优先级原则 (Priority Order)

当设计与工程需求冲突时，按以下绝对优先级裁决：

1. **真实数据与操作完整性**：绝对保留所有 Agent/Skill 的真实名称、CLI 安装指令、System Prompt 与配置参数，严禁破坏或篡改数据源；
2. **已有技术栈与框架惯例**：保持 Vue 3 Composition API (`<script setup>`)、Pinia Store、Vite 构建体系与既有目录结构；
3. **两速阅读动线 (Two Reading Speeds)**：首屏即刻暴露核心诉求，绝不通过繁文缛节推迟用户的关键决策；
4. **视觉克制与品牌严谨**：严格使用由 `base.css` 定义的单色底色与单一语义强调色，杜绝无意义的色彩与花哨动画；
5. **响应式与无障碍基线**：任何交互按钮必须有 Accessible Label；移动端、平板、宽屏均平滑自适应，绝不允许横向溢出。

---

## 二、 两速阅读动线设计 (Two Reading Speeds)

任何导航卡片、详情页或抽屉必须同时服务两种阅读场景：

### 1. 快速浏览流 (Executive Path) —— 1 秒决策
用户需要以最快速度完成“识别 -> 判断 -> 操作”：
* **显要标识**：高质量高清 Logo / 统一尺寸的主题 Emoji，左侧对齐；
* **精准定位**：中文主标题 + 英文标准标识，紧随分类胶囊（Tag Pill）；
* **单句提炼**：严禁冗长空话，以一句话说明“它是做什么的、解决什么场景”；
* **一键关键动作**：
  * Agent 卡片：直达官网链接、加入对比、收藏；
  * Skill 卡片：一键复制终端 CLI 安装命令、一键复制 System Prompt；
  * MCP 卡片：一键导出/复制对应客户端（Claude / Cursor）配置 JSON。

### 2. 深度审计流 (Audit Path) —— 经得起技术追溯
当用户点击抽屉（Drawer）或进入详情页时，提供完备的技术审计证据：
* **核心执行准则 (Key Principles)**：结构化条目展示，带序号与分类；
* **技术参数与规范表 (Data Table Evidence)**：使用标准表格列出参数名、类型、默认值与必填项；
* **完整代码/Prompt 审计**：提供语法高亮、带行号或滚动容器的代码块，保持 `monospace` 字体与等宽数字对齐。

---

## 三、 视觉系统与排版标准 (Visual & Typography)

### 1. 色彩与表面 (Color & Surfaces)
本项目严格执行 **单色基底 + 单一强调色** 策略：
* **页面背景**：
  * 浅色模式：`--color-background` (`#ffffff`) 与软背景 `--color-background-soft` (`#f8f8f8`)；
  * 深色模式：`--color-background` (`#181818`) 与软背景 `--color-background-soft` (`#222222`)；
* **文字层级**：严格使用经过 APCA / WCAG AA 校验的文字色阶：
  * 标题：`--color-heading`
  * 正文：`--color-text-body`
  * 辅助元信息：`--color-text-meta`
  * 弱化标注：`--color-text-subtle`
* **唯一强调色 (Accent)**：
  * 浅色模式：`#1e66d1`（hover: `#17509f`）
  * 深色模式：`#8cb9fe`（hover: `#b0cfff`）
  * **原则**：全站仅可将该蓝色用于关键可交互元素（激活 Tab、主按钮、高亮 Focus），严禁引入其他突兀色彩扰乱视线。

### 2. 排版字体 (Typography)
* **UI 与文本界面**：Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif；
* **代码、终端指令与配置**：`ui-monospace`, `SFMono-Regular`, `Menlo`, `Monaco`, `Consolas`, `Liberation Mono`, `monospace`；
* **数据与指标**：任何数值对比、版本号对比强制开启等宽数字：`font-feature-settings: "tnum"`。

---

## 四、 标准公共类名基座 (Public CSS Primitives API)

在编写或重构组件模板时，**优先复用以下在 `base.css` 中定义的全局语义类**，严禁在 `<style scoped>` 中重新造轮子：

| 语义类名 | 适用场景 | 样式行为与特性 |
| :--- | :--- | :--- |
| `.nav-card-shell` | 导航卡片、Bento 网格单元 | 统一 12px 圆角、细微边框、Hover 上浮与投影、平滑过渡 |
| `.cli-command-capsule` | 终端命令行条、安装脚本 | Monospace 代码字体、单行防折行横向滚动、内嵌靠右一键复制按钮 |
| `.tag-pill` | 分类徽标、生态标签、状态胶囊 | 12px 字号、轻量背景衬托、圆角胶囊形态、支持各种语义子类 |
| `.data-table-evidence` | 参数表、版本对比表、审计表格 | 占满 100% 容器宽度、表头吸顶对齐、文本左对齐、数字列 `.numeric` 严格右对齐 |
| `.view-mode-toggle` | 视图切换器（画廊/工作台） | 分段开关形态、活跃态背景提升与平滑滑块过渡 |

---

## 五、 严禁 AI 默认套路清单 (Reject Generated-Design Reflexes)

Coding Agent 在生成任何新界面时，**一旦出现以下行为视为违规**：

1. ❌ **严禁“卡片套卡片（Card-in-a-card）”**：
   * 不得在已有外层卡片内为了分隔字段而塞进带边框白底的小卡片；应当优先采用负空间（留白）或细微边线进行逻辑划分。
2. ❌ **严禁装饰性空洞元素**：
   * 禁止添加假的数据走势折线、伪装的实时脉冲绿点、七彩放射渐变（mesh gradients）、霓虹光晕等毫无数据支撑的视觉噪音。
3. ❌ **严禁 CLI 命令行折行**：
   * `npx skills add ...` 或 `git clone ...` 类终端命令必须保持单行展示，超出时必须允许水平轻微滑动，绝对禁止换行拆断命令。
4. ❌ **严禁数据表格数字居中**：
   * 数据表中的大小、次数、评分等数值必须始终靠右对齐，确保个位数十位数纵向严密对齐。
5. ❌ **严禁在 Scoped CSS 中硬编码 Hex 颜色**：
   * 严禁出现 `color: #333333;` 或 `background: #fff;`，所有颜色必须使用 `var(--color-...)` 变量，以保证深浅色模式的完美对称。
6. ❌ **严禁多余的非功能性动画**：
   * 严禁在页面首次载入时对所有卡片做长达 1 秒的依次淡入旋转上浮；只允许在 Hover、Focus、展开抽屉时存在 ≤200ms 的功能性轻微位移。

---

## 六、 质量自检标准 (Agent Self-Check Routine)

在向用户交付任何 UI 变更前，Agent 必须通过以下内部自检：
1. **对比度验证**：浅色模式深色文字与深色模式浅色文字，对比度均满足可读性要求；
2. **极端数据测试**：当标题极长（超过 30 字符）或描述为空时，卡片布局不产生畸变崩坏；
3. **自动化检查**：本地运行 `npm run check:design` 与 `node --test`，确保无违规硬编码色值与断言失败。
