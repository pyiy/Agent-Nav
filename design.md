---
version: alpha
name: Engineer's Tool Yearbook
description: "AI Agent 导航 (Agent-Nav) 的视觉身份规范。适用于任何编码智能体在本项目中新增或重构页面、组件、卡片或抽屉时遵循。令牌是规范值，散文说明为什么以及如何使用。"
---

# Agent-Nav 设计规范（DESIGN.md）

本文件是项目的视觉身份来源。令牌（YAML）是规范值，与 `src/assets/base.css` 中的 CSS 变量一一对应；散文说明这些值为什么存在、在什么场合使用。两者冲突时，以本文件的令牌为准，并同步修正 `base.css`。

## Overview

**一本面向工程师的印刷版工具年鉴。** 想象一本由大学出版社出版的年度软件工具目录：白色纸面、单一蓝色用于所有可操作之处、细分隔线、靠右对齐的等宽数字、密而不乱的条目。读者是知道自己要找什么的开发者，页面的工作是让人在一秒内完成“识别、判断、操作”，而不是取悦第一次来访的人。

这套参照物决定了以下取舍：

- **密度是特性，不是缺陷。** 首页一屏能并排比较 6 到 9 个 Agent，比留白更重要。
- **白色纸面和蓝色强调保持不变。** 辨识度来自字阶、分隔线和对齐，不来自更换配色或加入装饰。
- **中英文混排。** 中文是主叙述语言，产品名、CLI 命令、版本号保持英文原文，命令与代码一律使用等宽字体。

### 设计与工程冲突时的优先级

1. **真实数据与操作完整性**：保留所有 Agent、Skill 的真实名称、CLI 安装指令、System Prompt 与配置参数，不篡改数据源。
2. **既有技术栈**：保持 Vue 3 Composition API（`<script setup>`）、Pinia、Vite 与现有目录结构。
3. **两速阅读动线**（见 Voice & Content Strategy）。
4. **视觉克制**：只使用本文件定义的令牌。
5. **响应式与无障碍基线**：所有交互按钮必须有可访问名称；移动端、平板、宽屏都不出现横向溢出。

## Colors

颜色分为四组，各有明确职责，不得互相借用。

**纸面与墨色。** 页面底色 {colors.background} 是纯白，软底 {colors.surface-soft} 与弱底 {colors.surface-mute} 只用于工具栏、筛选条和代码块的衬托。标题使用墨色 {colors.ink}，正文 {colors.body}，辅助信息 {colors.meta}，装饰标注 {colors.subtle}。

正文与辅助信息在白底和软底上都满足 WCAG AA。{colors.subtle} 是装饰档，只用于图标、占位符和分隔符；任何需要被阅读的文案一律使用 {colors.meta}，不要用颜色深浅代替信息层级。

**唯一的交互强调色。** {colors.primary} 只出现在可操作或需要被注意的元素上：激活的标签、主按钮、键盘焦点环、选中项、链接。它不用于装饰，不用于大面积背景。悬浮态使用 {colors.primary-hover}。半透明的强调色底与描边一律通过 `color-mix(in srgb, var(--color-accent) N%, transparent)` 从令牌派生，这样深色模式下会自动切换到较浅的强调色；浅色模式取值 8%（bg）/ 25%（border）/ 16%（ring），深色模式 14%（bg）/ 32%（border）/ 24%（ring）。

**语义状态色。** {colors.success}、{colors.warning}、{colors.danger} 只表达状态（同步成功、已归档、失败），不表达分类。

**分类色。** 年鉴里不同栏目使用固定的栏目色，便于在列表中快速区分类别。{colors.categorical.pin} 标记置顶，{colors.categorical.tag-indigo} 是通用标签，{colors.categorical.domain-ui}、{colors.categorical.domain-search}、{colors.categorical.domain-dev}、{colors.categorical.domain-strategy} 是 Skills 的四个领域。分类色只用于小型标签和图标底色，禁止用于按钮、标题或大面积背景。分类色必须通过 `base.css` 中的 `--color-domain-*`、`--color-tag-*`、`--color-pin*` 变量引用，禁止在组件样式中写出具体的色值。

分类色与语义状态色必须在色相上可区分：即使语义相邻（开发与成功、策略与警告），也不能共用同一个值，否则同一个绿既表示“开发”又表示“成功”，读者无法判断它在说什么。深色模式使用同一色相更浅的一档。

**深色模式。** 深色不是反相，而是一组独立的值（`colors.dark`）。强调色在深色下变为较浅的 {colors.dark.primary} 以保证与深底的可读性。所有颜色必须经 CSS 变量引用，才能在两种模式下同时成立。

```yaml
colors:
  primary: "#1E66D1"
  primary-hover: "#17509F"
  on-primary: "#FFFFFF"
  ink: "#2C3E50"
  body: "#565E69"
  meta: "#666E7A"
  subtle: "#6B7380"
  background: "#FFFFFF"
  surface-soft: "#F8F8F8"
  surface-mute: "#F2F2F2"
  border: "rgba(60, 60, 60, 0.12)"
  success: "#047857"
  warning: "#B45309"
  danger: "#DC2626"
  categorical:
    pin: "#EAB308"
    tag-indigo: "#4F46E5"
    domain-ui: "#7C3AED"
    domain-search: "#0369A1"
    domain-dev: "#15803D"
    domain-strategy: "#A16207"
  dark:
    background: "#181818"
    surface-soft: "#222222"
    surface-mute: "#282828"
    primary: "#8CB9FE"
    primary-hover: "#B0CFFF"
    ink: "#FFFFFF"
    body: "#C8D2DE"
    meta: "#C0CAD6"
    subtle: "#B5C0CE"
    border: "rgba(84, 84, 84, 0.48)"
    success: "#34D399"
    warning: "#FBBF24"
    danger: "#F87171"
```

## Typography

界面与正文使用同一套系统无衬线字体，中文回落到 PingFang SC 与 Microsoft YaHei，不加载网络字体，保证首屏速度。命令、代码与配置使用等宽字体。字阶是年鉴的骨架，各级之间保持温和的比例关系，相信小幅度的字号差异足以建立层级：

- **display** 与 **title-lg**：只用于页面主标题和空状态，每页最多一次。
- **title-md**：分区标题、卡片标题。
- **body-lg** 与 **body-md**：正文与卡片描述。
- **caption**、**label-sm**、**label-xs**：元信息、标签、按钮文字。中文标签和说明不小于 {typography.label-sm}，{typography.label-xs} 只用于数字与英文标记。
- **numeric**：星标数、版本号、日期、计数等所有数值，开启等宽数字并在表格中靠右对齐，保证个位与十位纵向对齐。

```yaml
typography:
  font-ui:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', sans-serif"
  font-mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace"
  label-xs:
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
  label-sm:
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
  caption:
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
  body-md:
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
  body-lg:
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
  title-md:
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.01em
  title-lg:
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.015em
  display:
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.02em
  code-sm:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 20px
  numeric:
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    fontFeature: "'tnum' 1"
```

## Layout

间距只用五档：{spacing.xs}、{spacing.sm}、{spacing.md}、{spacing.lg}、{spacing.xl}。卡片内边距为 {spacing.md}，卡片之间为 {spacing.md}，分区之间为 {spacing.lg}。

首页采用「固定侧栏 + 筛选工具栏 + 条目列表」的年鉴版式。列宽随视口变化，在窄屏上退化为单列，但任何断点下都不出现横向滚动。侧栏、工具栏和条目之间靠留白与细分隔线区分，不靠底色差异。

首页有两种视图，共用同一份数据。**网格是默认视图**（首次访问与未手动切换时），目录行是高密度视图，用户切换后记住选择。

- **目录行**是高密度视图。每行一条，从左到右依次是等宽序号、图标、名称与标签、一句话描述，操作固定在行尾。行与行之间只有一条 1px 分隔线，没有卡片外框、没有圆角、没有常驻阴影。序号在章节内从 01 开始，等宽右对齐；名称列固定宽度，描述列占满剩余空间并单行省略。一屏能看到十二条以上。
- **卡片网格**是默认浏览视图。列数随视口自适应（`auto-fill` + 320px 最小列宽）：宽屏四列、中屏三列、窄屏单列，一屏能并排比较六到十二条，适合还不知道要找什么的时候。

章节头使用等宽章号、章节名、条目数，配一条通栏细线。侧栏的当前分类使用实心墨块，这是全站唯一的深色面，也是年鉴版的视觉锚点。

**刊头与目录跟随。** 目录工具条之上有一行卷首版次行（Masthead）：等宽小字、表格数字，左侧是 `Vol.N · YYYY.MM`（卷号取自版本主号，刊期取自当前年月），右侧是收录总数与目录数据更新日，配一条通栏细线。刊头只承载真实数据，不做装饰。章节头在桌面端吸顶，滚动阅读时像书页眉；侧栏高亮跟随滚动位置（Scroll-spy），点击侧栏仍按原行为筛选并定位——目录、页码与正文构成一本可以连续阅读的年鉴。

**详情页翻页。** 产品详情页底部是「上一款 / 下一款」翻页导航，按分类内目录顺序排列，中央用等宽数字标注页码（`03 / 17`）。键盘 ← / → 在无输入焦点时同样可以翻页，翻页后回到页首。这是把详情页当作「书页」来对待，而不是孤立的页面。

**详情页书页式。** 详情页与首页共用同一套字阶、分隔线与留白：标题区左对齐（48px 图标 + 分类行 + 标题行），不做大图标居中 hero、不加常驻阴影；正文按语义分段，章节之间用 1px 分隔线而非嵌套卡片；右侧产品信息是软底平铺的「版权页」。所有字号、字重、圆角一律取本文件令牌，不写 14.5px / 800 这类越界值。

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
```

## Elevation & Depth

年鉴是平面的。页面只有两层：纸面和纸面上的条目。

- **卡片**：白色底加一圈 {colors.border} 细描边，悬浮时才出现极淡的投影（`--shadow-card`）。
- **浮层**：抽屉、对话框和命令面板使用 `--shadow-elevated`，是页面中唯一明显的阴影。
- 禁止用阴影表达卡片层级，禁止给普通卡片常驻的大阴影。

## Shapes

圆角只有四档。卡片使用 {rounded.lg}，按钮与输入框使用 {rounded.md}，标签与小控件使用 {rounded.sm}，胶囊形标签使用 {rounded.pill}。不使用超过 12px 的大圆角。

```yaml
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  pill: 9999px
```

## Motion & Micro-interaction

动效是功能性的，像拨动开关，而不是关上一扇门。没有任何动画超过 200ms，没有弹跳和过冲。

- **交互反馈**（悬浮、按下、切换）：使用 {motion.feedback}。
- **内容过渡**（展开抽屉、切换视图）：使用 {motion.content}。
- 页面首次载入时不对卡片做依次淡入。
- 用户开启 `prefers-reduced-motion` 时，所有过渡时长归零。

```yaml
motion:
  feedback:
    duration: 150ms
    timingFunction: ease-out
  content:
    duration: 200ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

界面同时服务两种阅读速度，任何卡片、详情页或抽屉都必须兼顾。

### 快速浏览（一秒决策）

- **显要标识**：高清 Logo 或统一尺寸的图标，左侧对齐。
- **精准定位**：中文主标题加英文标准名，后接分类标签。
- **单句提炼**：一句话说明它做什么、解决什么场景，不写空话。
- **一键关键动作**：Agent 卡片提供直达官网、加入对比、收藏；Skill 卡片提供复制 CLI 安装命令、复制 System Prompt；MCP 卡片提供复制对应客户端的配置 JSON。

### 深度审计（经得起技术追溯）

- **核心要点**：结构化条目，带序号。
- **技术参数表**：使用 `.data-table-evidence` 列出参数名、类型、默认值与是否必填。
- **完整代码或 Prompt**：带语法高亮和滚动容器的代码块，使用等宽字体。

文案使用平实、准确的中文，避免营销形容词。按钮文字用动词开头，标签用名词。

## Components

组件样式的唯一来源是 `base.css` 中的公共类，编写或重构模板时优先复用它们，不在 `<style scoped>` 中重新实现。

| 公共类 | 用途 | 说明 |
| :--- | :--- | :--- |
| `MdiIcon`（组件） | 全站统一界面图标 | 路径来自 `@mdi/js`，渲染为继承 `currentColor` 的 SVG，跨平台渲染一致。所有界面图标一律使用该组件，模板中禁止直接写 emoji 作为图标（数据源提供的 emoji 图标除外） |
| `.nav-card-shell` | 导航卡片、Bento 网格单元 | {components.card} |
| `.cli-command-capsule` | 终端命令条、安装脚本 | {components.command-capsule}，单行不折行，可横向滚动，内嵌复制按钮 |
| `.tag-pill` | 分类徽标、生态标签、状态胶囊 | {components.tag-pill}，语义子类使用对应的分类色或状态色 |
| `.data-table-evidence` | 参数表、版本对比表 | 占满容器宽度，表头吸顶，数字列 `.numeric` 靠右对齐 |
| `.view-mode-toggle` | 视图切换器 | 激活态为 {components.view-mode-toggle-active}，分段开关形态 |
| 目录行 | 首页列表视图的条目 | 无外框无圆角，行间 1px 分隔线；序号等宽右对齐，名称列定宽，描述单行省略，操作固定行尾 |
| 主按钮 | 每屏唯一的主要操作 | {components.button-primary}，悬浮态为 {components.button-primary-hover} |

卡片内部用留白或细线分隔字段，不再嵌套带边框的小卡片。带底色的特性条只使用 {colors.surface-soft} 且不加描边。

选中态只有两种写法。**实色填充**（{components.view-mode-toggle-active}）用于分段开关和每屏唯一的主操作。**淡底加描边**用于筛选器和可多选的开关：文字使用 {colors.primary}，底色与描边由 `color-mix()` 从强调色派生。同一界面不出现第三种选中态，也不用分类色表示选中。

```yaml
components:
  card:
    backgroundColor: "{colors.background}"
    textColor: "{colors.body}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  tag-pill:
    backgroundColor: "{colors.surface-mute}"
    textColor: "{colors.ink}"
    typography: "{typography.label-xs}"
    rounded: "{rounded.pill}"
    padding: "{spacing.xs}"
  command-capsule:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.code-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  view-mode-toggle-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
  status-pill-success:
    backgroundColor: "{colors.background}"
    textColor: "{colors.success}"
    rounded: "{rounded.pill}"
  status-pill-warning:
    backgroundColor: "{colors.background}"
    textColor: "{colors.warning}"
    rounded: "{rounded.pill}"
  status-pill-danger:
    backgroundColor: "{colors.background}"
    textColor: "{colors.danger}"
    rounded: "{rounded.pill}"
  domain-pill-ui:
    backgroundColor: "{colors.background}"
    textColor: "{colors.categorical.domain-ui}"
    rounded: "{rounded.pill}"
  domain-pill-search:
    backgroundColor: "{colors.background}"
    textColor: "{colors.categorical.domain-search}"
    rounded: "{rounded.pill}"
  domain-pill-dev:
    backgroundColor: "{colors.background}"
    textColor: "{colors.categorical.domain-dev}"
    rounded: "{rounded.pill}"
  domain-pill-strategy:
    backgroundColor: "{colors.background}"
    textColor: "{colors.categorical.domain-strategy}"
    rounded: "{rounded.pill}"
  tag-pill-indigo:
    backgroundColor: "{colors.background}"
    textColor: "{colors.categorical.tag-indigo}"
    rounded: "{rounded.pill}"
  pin-mark:
    backgroundColor: "{colors.categorical.pin}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  card-meta:
    backgroundColor: "{colors.background}"
    textColor: "{colors.meta}"
  meta-subtle:
    backgroundColor: "{colors.background}"
    textColor: "{colors.subtle}"
  card-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.body}"
  card-dark-meta:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.meta}"
  card-dark-subtle:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.subtle}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.background}"
  button-primary-dark-hover:
    backgroundColor: "{colors.dark.primary-hover}"
    textColor: "{colors.dark.background}"
  tag-pill-dark:
    backgroundColor: "{colors.dark.surface-mute}"
    textColor: "{colors.dark.ink}"
```

## Do's and Don'ts

- **不要**用 emoji 充当界面图标：平台筛选、按钮、章节标题、命令面板等界面元素一律使用 `MdiIcon` 组件（`@mdi/js` 路径）。只有数据源本身提供的 emoji 图标（如分类图标、Skill 图标）可以直接渲染。
- **不要**在卡片里再套带边框的卡片；用留白或细分隔线划分字段。
- **不要**给目录行加上卡片外观：外框、圆角、常驻阴影都会把一行变回一张卡，密度和可扫读性一起丢掉。
- **不要**添加没有数据支撑的装饰：假走势图、脉冲光点、彩色渐变、霓虹光晕。唯一的例外是首页“旗舰”卡片顶部那条由强调色渐隐到透明的细线，它是现有的品牌标识，保留。首页网格卡片允许一个窄范围例外：仅在真实鼠标悬停的活动卡片边缘，用强调色 CSS 变量绘制跟随指针的静态边缘提示；不用于列表、触摸、页面加载或内容填充。
- **不要**让 CSS 变量引用自身（如 `--primary: var(--primary)`）；这种循环引用会让变量在运行时变成无效值。
- **不要**让 CLI 命令折行；命令保持单行，超出时允许横向滚动。
- **不要**把表格中的数字居中；数值一律靠右对齐并使用等宽数字。
- **不要**在组件样式中写具体颜色，无论是 hex 还是 `rgba()`、`hsl()`、`oklch()`；一律引用 `base.css` 的 CSS 变量，半透明色用 `color-mix()` 从变量派生。
- **不要**让首屏卡片依次淡入，也不要任何超过 200ms 的非功能性动画。
- **不要**引入第二个交互强调色；分类色只用于小型标签。
- **要**把页面当作印刷品来对待：靠字阶、分隔线和对齐建立秩序。
- **要**相信密度的价值：一屏内能并排比较尽可能多的条目是正确的。
- **要**在交付前完成自检：对比度满足 WCAG AA；标题超过 30 个字符或描述为空时布局不崩坏；`npm run check:design`、`npm run design:lint` 与 `npm test` 全部通过。
