// 技能与 MCP 服务器预设精选数据
export const skillCategories = [
  {
    id: 'skills-design-ui',
    icon: '🎨',
    name: 'UI 与体验设计',
    tag: 'UI & Craft',
    themeColor: '#8b5cf6',
    section: 'skill',
    order: 10,
    sites: [
      {
        id: 'skill-vercel-design-md',
        name: 'vercel-brand-design-md',
        type: 'skill',
        categoryTag: 'UI/设计',
        categoryTheme: 'ui',
        icon: '▲',
        description: 'Vercel 官方 Coding Agent 设计规范与 Eval 闭环体系：双速阅读动线、反 AI 味设计禁令与公共样式 API 范式。',
        ecosystem: ['Antigravity', 'Claude Code', 'Cursor', 'Codex', 'v0'],
        triggers: ['design.md', 'vercel-brand', 'anti-ai-slop', 'agent design system', 'product-design', 'eval-loop'],
        installCommand: 'npx skills add vercel/design-md',
        githubRepo: 'vercel-labs/eve-design-template',
        url: 'https://vercel.com/blog/how-our-agents-build-on-brand-pages-with-design-md',
        keyPrinciples: [
          '【三位一体架构】design.md（审美与判断）+ 公共 CSS API（收敛机械样式）+ 确定性 Eval 闭环（57%缺陷降幅）',
          '【以读者任务为先】绝不套用泛化模板，提案重商业决策，报表重趋势与异常，计算器重交互控制',
          '【双速阅读动线】Executive Path（高层1秒快速决策）与 Audit Path（完整数据与边界审计）分离',
          '【反 AI 默认套路】严禁卡片套卡片、严禁装饰性渐变发光、严禁命令行折行、数据表数字列强制右对齐',
          '【Token 上下文解耦】Agent 仅需引用文档化 Class 名，不将庞大 CSS 载入 LLM 上下文，节省 Token',
        ],
        promptSnippet: `Act as an excellent designer and design engineer following Vercel's design.md methodology:
1. Frame the reader's job: Identify decisive answers and evidence before choosing layout.
2. Two reading speeds: Executive path (instant takeaway) + Audit path (full data table & methodology caveats).
3. Reject generated-design reflexes: No card-in-a-card nesting; no decorative gradients/blobs; no all-caps eyebrows; no em dashes; no fake metric boxes.
4. CSS API & token restraint: Never invent ad-hoc font sizes or spacing. Reuse documented foundation primitives (.nav-card-shell, .cli-command-capsule, .data-table-evidence).
5. Evidence-bearing layout: Tables span full available width; numbers right-aligned with tnum; horizontal bars share a single scale.`,
      },
      {
        id: 'skill-better-interface',
        name: 'better-interface',
        type: 'skill',
        categoryTag: 'UI/设计',
        categoryTheme: 'ui',
        icon: '🎯',
        description: '前端跨学科全景评审总控套件 (by Jakub Krehel)，统筹协调 6 大领域子 Skill 完成整站体验验收。',
        ecosystem: ['Antigravity', 'Claude Code', 'Cursor', 'Codex'],
        triggers: ['better-interface', 'full interface review', 'holistic UI audit', 'cross-discipline review', 'ui craft'],
        installCommand: 'npx skills add jakubkrehel/skills',
        githubRepo: 'jakubkrehel/skills',
        url: 'https://github.com/jakubkrehel/skills',
        keyPrinciples: [
          '【内含 better-ui】触感缩放 active:scale(0.96)、同心圆角法则（R_out=R_in+pad）、微动效克制',
          '【内含 better-layout】负空间首选分组（组间≥2×组内留白）、逻辑属性排版、内容出血控件浮动',
          '【内含 better-colors】基于 OKLCH 与 APCA 感知一致性的双模语义调色板，杜绝生硬渐变',
          '【内含 better-typography】阶梯字阶比例、行长控制（45-75字符）、动态行高与字母间距',
          '【内含 better-writing】UX 微文案规范、操作动词导向、清晰空状态与友好错误引导',
          '【内含 better-accessibility】按键焦点流、键盘可达性与 WCAG AA 4.5:1 对比度基线',
        ],
        promptSnippet: `Coordinate holistic interface reviews covering all six domain skills (by Jakub Krehel):
1. better-accessibility: WCAG AA contrast, keyboard navigation focus rings, screen reader labels.
2. better-layout: Group with space (>=2x gap), align to shared edges, logical properties (padding-inline).
3. better-writing: Action-oriented button labels (Verb + Noun), helpful empty states, actionable error copy.
4. better-typography: Modular type scale, reading line measure (45-75 chars), proportional line-heights.
5. better-colors: OKLCH accessible palette generation, dark mode lightness pairing, semantic tokens.
6. better-ui: scale(0.96) press feedback, concentric border radii, layered elevation shadows, motion restraint.`,
      },
      {
        id: 'skill-oil-ui',
        name: 'oil-ui',
        type: 'skill',
        categoryTag: 'UI/设计',
        categoryTheme: 'ui',
        icon: '🛢️',
        description: '以明确设计北极星组织界面的高端设计与评审套件：探索独特设计方向、多风格同屏并排比较、视觉层级精修，以及基于真实画面的 10 分制评审手册。',
        ecosystem: ['Antigravity', 'Codex', 'Claude Code', 'Cursor'],
        triggers: ['oil-ui', 'ui design', 'style comparison', 'interface review', 'visual polish', 'design direction', 'review manual'],
        installCommand: 'npx skills add oil-ui',
        githubRepo: 'oiloil/oil-ui',
        url: 'https://ui.oiloil.org/',
        keyPrinciples: [
          '【明确设计北极星】组织界面让构图、字体、色彩与交互呼应，克制是保留最有力量的选择，拒绝中庸',
          '【从品类中推出风格】从页面品类、首屏主角与品牌资产推导视觉，严禁从模型默认模板长出来',
          '【双重验收机制】视觉表现与任务完成度分别验收，方向未确定前先出多风格对比页由品味定夺',
          '【反 AI 廉价感】杜绝米黄/紫蓝对角渐变、弹性生硬动效、卡片套卡片与浅灰色低对比度文字',
          '【10分制独立评审】初版稳定后基于真实画面与视口进行 10 分制打分与剩余差距诊断',
        ],
        promptSnippet: `Design, improve, and review interfaces for websites, apps, and dashboards following oil-ui craft:
1. Frame the design north star: Determine product category, hero element, and top benchmarks before styling.
2. Distinct directions: Provide side-by-side style comparison pages rather than a generic single default.
3. Eliminate AI tells: No cream backgrounds, no purple-to-blue gradients, no low-contrast gray text on tints, no nested cards.
4. Micro-interactions: scale(0.985) press feedback, smooth motion restraint, and optical alignment.
5. Independent review: Conduct a 10-point rigorous audit assessing visual hierarchy and evidence before ship.`,
      },
      {
        id: 'skill-design-system',
        name: 'design-system',
        type: 'skill',
        categoryTag: 'UI/设计',
        categoryTheme: 'ui',
        icon: '📐',
        description: 'Brand-grade 视觉工艺体系：Design-System 优先思维、反 AI 廉价感（Anti-AI-slop）六大铁律。',
        ecosystem: ['Antigravity', 'Claude Code', 'Codex', 'Cursor'],
        triggers: ['design system', 'anti-ai-slop', 'brand craft', 'visual polish', 'token system'],
        installCommand: 'npx skills add Nutlope/hallmark',
        githubRepo: 'Nutlope/hallmark',
        url: 'https://github.com/Nutlope/hallmark',
        keyPrinciples: [
          'Design System 为唯一可信源（Tokens 先行）',
          '严格杜绝廉价 AI 感（禁止米黄背景/紫蓝渐变/弹簧生硬动效）',
          '无嵌套冗余 Card（负空间 > 边框叠加）',
        ],
        promptSnippet: `Hold this bar on any visual work — HTML mockups, prototypes, real UI.
1. Design system is the source of truth: Derive every visual decision from tokens (color, spacing scale, radius, type scale).
2. Avoid generic AI tells: No cream/beige default backgrounds; no purple-to-blue diagonal gradients; no bounce/elastic easing; no nested cards; no low-contrast gray text on tints.
3. Craft baseline: Contrast WCAG AA, generous line-height for body, tighten headings, rhythm spacing.`,
      },
      {
        id: 'skill-shadcn',
        name: 'shadcn',
        type: 'skill',
        categoryTag: 'UI/设计',
        categoryTheme: 'ui',
        icon: '🧱',
        description: 'shadcn/ui 与 Tailwind 现代组件系统规范，支持组件搜索、调试、微调与对话式拼装。',
        ecosystem: ['Antigravity', 'Claude Code', 'Codex', 'Cursor'],
        triggers: ['shadcn', 'shadcn/ui', 'components.json', 'radix-ui', 'tailwind-ui'],
        installCommand: 'npx shadcn@latest add',
        githubRepo: 'shadcn-ui/ui',
        url: 'https://ui.shadcn.com',
        keyPrinciples: [
          '源码所有权（直接沉淀至 components/ui）',
          '基于 Radix UI 的无障碍基底',
          'Tailwind CSS 原生变量驱动',
        ],
        promptSnippet: `Expert guidance on adding, customizing, debugging, and styling shadcn/ui components with Tailwind CSS and Radix UI primitives.`,
      },
      {
        id: 'skill-editorial-card',
        name: 'editorial-card-screenshot',
        type: 'skill',
        categoryTag: 'UI/设计',
        categoryTheme: 'ui',
        icon: '📸',
        description: '生成杂志级瑞士国际主义排版风格的高密度信息卡片与多比例截图 (by shaom)。',
        ecosystem: ['Antigravity', 'Claude Code', 'Cursor', 'Codex'],
        triggers: ['editorial card', 'info card', 'swiss design', 'magazine card', 'screenshot generator', 'xiaohongshu card'],
        installCommand: 'npx skills add shaom/infocard-skills',
        githubRepo: 'shaom/infocard-skills',
        url: 'https://github.com/shaom/infocard-skills',
        keyPrinciples: [
          '高密度网格与非对称标题排版',
          '瑞士国际主义平面美学（杂志、社交媒体封面）',
          '多比例固定视口适配 (3:4 / 4:3 / 1:1 / 16:9 / 9:16 / 2.35:1)',
        ],
        promptSnippet: `Generate high-density editorial HTML info cards in modern Swiss-international style and capture ratio-specific screenshots (from shaom/infocard-skills).`,
      },
      {
        id: 'skill-modern-web-guidance',
        name: 'modern-web-guidance',
        type: 'skill',
        categoryTag: 'UI/设计',
        categoryTheme: 'ui',
        icon: '🌐',
        description: 'Google Chrome 团队官方现代 Web 开发最佳实践规范，让 Coding Agent 掌握 100+ 项现代 Web API、Core Web Vitals 与 Baseline 前沿标准。',
        ecosystem: ['Antigravity', 'Claude Code', 'Cursor', 'Codex'],
        triggers: ['modern-web-guidance', 'web best practices', 'core web vitals', 'baseline', 'view transitions', 'container queries', 'a11y'],
        installCommand: 'npx modern-web-guidance@latest install',
        githubRepo: 'GoogleChrome/modern-web-guidance',
        url: 'https://developer.chrome.com/docs/modern-web-guidance',
        keyPrinciples: [
          '【现代 Web 标准优先】优先使用 Baseline 原生能力：Popover API、View Transitions、Container Queries、原生 dialog 与 Subgrid，告别陈旧第三方依赖',
          '【核心性能指标 CWV】深入优化 LCP、INP 与 CLS 指标，善用 fetchpriority 与现代轻量图片格式 (AVIF/WebP)',
          '【现代 CSS 与色彩】原生 CSS 嵌套、OKLCH/color-mix 色彩空间、light-dark() 语义颜色与逻辑属性',
          '【无障碍与语义化】遵循 WCAG 2.2 AA 标准、HTML5 语义化结构与健全的键盘焦点流管理',
        ],
        promptSnippet: `Google Chrome Modern Web Guidance (by Google Chrome Team, github: GoogleChrome/modern-web-guidance):
1. Modern Web Platform First: Leverage Baseline-supported modern web capabilities including native Popover API, View Transitions, CSS Container Queries, CSS Grid/Subgrid, and native dialogs instead of heavy legacy libraries.
2. Core Web Vitals & Performance: Optimize Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS). Use fetchpriority, native lazy loading, and modern image formats (AVIF/WebP).
3. Modern CSS & Typography: Use modern color functions (OKLCH/color-mix), CSS nesting, light-dark() functions, and logical properties.
4. Accessibility & Semantics: Write semantic HTML5, adhere to WCAG 2.2 AA standards, ensure proper ARIA attributes and robust keyboard focus management.`,
      },
      {
        id: 'skill-lieflat-charts',
        name: 'lieflat-charts',
        type: 'skill',
        categoryTag: '图表/可视化',
        categoryTheme: 'ui',
        icon: '📊',
        description: '面向 AI Agent 的数据可视化 Skill，将数据快速转化为精致、可交互的 HTML 图表与整页报告。',
        ecosystem: ['Moxt', 'Claude Code', 'Codex', 'Antigravity', 'Cursor'],
        triggers: ['lieflat-charts', 'charts', 'data-visualization', 'lupi-editorial', 'lupi-basics', 'glance-charts', 'html-charts', 'report-templates'],
        installCommand: 'npx skills add https://github.com/larashero3-dotcom/lieflat-charts --skill lieflat-charts',
        githubRepo: 'larashero3-dotcom/lieflat-charts',
        url: 'https://github.com/larashero3-dotcom/lieflat-charts',
        keyPrinciples: [
          '【双阅读速度架构】Lupi Editorial（微距展开真实记录/手写SVG）与 Glance（粗粝高反差/首眼看懂排序变化）',
          '【Mono 纸质视觉美学】炭黑与纸灰两极明度层级，真实数据作为视觉原子，杜绝纯装饰性噪声伪造密度',
          '【全套开箱即用模板】49+ 图型数据契约索引、12 套整页中英文报告模板与 3 套彩色预设',
          '【多 Agent 原生适配】围绕 Moxt 打磨，支持 Claude Code、Codex、Antigravity，单文件交互式 HTML 直出',
        ],
        promptSnippet: `Follow lieflat-charts methodology for agent data visualization:
1. Determine data contract first: select from Lupi Editorial (detailed audit path, SVG), Lupi Basics, Glance (executive quick read), or Interactive (ECharts).
2. Two reading speeds: Lupi spreads raw records for contemplation; Glance highlights ranks and shifts at a glance.
3. Mono aesthetic: Rely on paper gray and charcoal black contrast, hairline rules, ledger guides, and side annotations.
4. Real data units as visual atoms: Never invent fake decorative dots or gradient blobs.
5. Deliver as self-contained interactive HTML charts or full-page report templates.`,
      },
      {
        id: 'skill-diagram-design',
        name: 'diagram-design',
        type: 'skill',
        categoryTag: '图表/架构可视化',
        categoryTheme: 'ui',
        icon: '📐',
        description: '38+ 款专为 Claude Code、Codex 与 Pi 打磨的高级图表设计 Skill，输出纯净自包含 HTML + SVG，零阴影无 Mermaid 塑料感。',
        ecosystem: ['Claude Code', 'Codex', 'Pi', 'Kiro', 'Antigravity', 'Cursor'],
        triggers: ['diagram-design', 'flowchart', 'architecture-diagram', 'sequence-diagram', 'editorial-diagram', 'drawio', 'mermaid-redesign', 'svg-diagram'],
        installCommand: 'npx skills add https://github.com/cathrynlavery/diagram-design --skill diagram-design',
        githubRepo: 'cathrynlavery/diagram-design',
        url: 'https://github.com/cathrynlavery/diagram-design',
        keyPrinciples: [
          '【38+ 款出版级图表】涵盖流程图、系统架构图、时序图、2x2 四象限矩阵、思维导图等 38 种类型，自包含单文件 HTML + SVG 直出',
          '【反 AI 廉价感设计系统】所有坐标、尺寸与间隙严格基于 4px 栅格倍数，极细 1px 发丝边框、杜绝厚重阴影与渐变污渍，单强调色聚焦',
          '【双重无障碍与多变体】遵循 Accessible SVG 规范，内置完整 <title> 与语义化 <desc>，支持暗黑模式与可折叠手绘/终端变体',
          '【智能重绘而非死板转换】内置 draw.io 与 Mermaid 结构化提取器，自动提炼拓扑关系并按出版级美学高质量重绘',
        ],
        promptSnippet: `Diagram Design methodology (by Cathryn Lavery, github: cathrynlavery/diagram-design):
1. Editorial Diagram System: Pick from 38+ visual diagram types (flowchart, architecture, sequence, quadrant, quadrant-consultant, tree, state, network).
2. Anti-AI-Slop Taste Gate: Every coordinate, width, height, and gap MUST be divisible by 4. Exactly 1 accent color, 1-2 focal elements per diagram. 1px hairline borders, max border-radius 10px, zero shadows.
3. Typography: Instrument Serif for title + italic editorial callouts, Geist sans for human-readable node names, Geist Mono only for technical sublabels (ports, paths, URLs).
4. Accessible SVG: Output single self-contained HTML file. Include role="img", aria-labelledby, prefixed <slug>-title and semantic <slug>-desc describing content for screen readers.
5. Draw.io / Mermaid Import: Extract topology and relationships, then redraw with editorial elegance—never convert naively.`,
      },
    ],
  },
  {
    id: 'skills-search-research',
    icon: '🔬',
    name: '深度搜索与科研',
    tag: 'Search & Science',
    themeColor: '#0ea5e9',
    section: 'skill',
    order: 11,
    sites: [
      {
        id: 'skill-tavily-search',
        name: 'tavily-hikari-search',
        type: 'skill',
        categoryTag: '搜索/研究',
        categoryTheme: 'search',
        icon: '⚡',
        description: 'Tavily Hikari 高性能代理与 Agent 深度搜索套件 (by Ivan Li)，多 Key 轮询、配额管控与审计中间件。',
        ecosystem: ['Antigravity', 'Claude Code', 'Codex', 'OpenWork'],
        triggers: ['tavily search', 'deep research', 'tvly-hikari', 'fact check', 'site crawl', 'web fetch'],
        installCommand: 'curl -fsSL https://tavily.ivanli.cc/install.sh | bash',
        githubRepo: 'IvanLi-CN/tavily-hikari',
        url: 'https://tavily.ivanli.cc/',
        keyPrinciples: [
          '【自建定制网关】基于 Rust & Axum 高性能代理中间件，支持多 API Key 动态轮询与高匿名转发',
          '【控制台与配额】官方控制台 https://tavily.ivanli.cc/，提供 SQLite 完整审计日志与 Token 额度管控',
          '【内含 tavily-hikari-research】多步骤自主发散调研，智能规划子问题与交叉信源冲突消解',
          '【内含 tavily-hikari-crawl】受控层级深度的整站文档深度爬取与技术索引',
          '【内含 tavily-hikari-extract】剥离无关 HTML/广告，直接输出结构化 Clean Markdown',
          '【内含 tavily-hikari-map】全站 URL 路由探测与网站拓扑建图',
        ],
        promptSnippet: `Tavily Hikari Custom Search & Deep Research Suite (by Ivan Li, https://tavily.ivanli.cc/):
1. Search: Run 'tvly-hikari search "query" --json' for real-time fact checking and domain-weighted citation.
2. Research: Multi-step recursive research with contradiction synthesis and structured markdown report generation.
3. Gateway: Routes through Rust/Axum proxy with multi-key pool rotation, quota enforcement, and audit logs.
4. Crawl & Extract: Bounded site scraping and clean markdown content extraction without noise.`,
      },
      {
        id: 'skill-scientific-agent',
        name: 'scientific-agent-skills',
        type: 'skill',
        categoryTag: '科学/科研',
        categoryTheme: 'search',
        icon: '🔬',
        description: '全球 190,000+ 科学家使用的开源科学 Agent Skills 库 (by K-Dense AI)，提供 165+ 项科学研究技能与 100+ 专业科学数据库对接。',
        ecosystem: ['Cursor', 'Claude Code', 'Codex', 'Antigravity'],
        triggers: ['scientific-skills', 'bioinformatics', 'chemoinformatics', 'drug-discovery', 'alphafold', 'pubmed', 'clinical-trials', 'genomics', 'arxiv-search'],
        installCommand: 'npx skills add K-Dense-AI/scientific-agent-skills',
        githubRepo: 'K-Dense-AI/scientific-agent-skills',
        url: 'https://github.com/K-Dense-AI/scientific-agent-skills',
        keyPrinciples: [
          '【165+ 顶尖科学技能】覆盖生物信息学、计算化学、药物研发、分子动力学、临床试验、基因组学与学术文献挖掘',
          '【100+ 权威科学数据库直连】原生集成 PubMed, bioRxiv, arXiv, Europe PMC, UniProt, PDB, ChEMBL, AlphaFold, ClinicalTrials.gov, gnomAD',
          '【开放通用 Agent Skills 标准】完全兼容 agentskills.io 标准与 agent-plugins.org，即插即用赋能 Cursor / Claude Code / Codex / Antigravity',
          '【研究级准确性与合规引用】配套 arXiv:2609.00065 权威学术论文，支持端到端自动化科研、实验可重现与标准 BibTeX/APA 引用生成',
        ],
        promptSnippet: `Turn your AI agent into an AI Scientist with Scientific Agent Skills (by K-Dense AI, github: K-Dense-AI/scientific-agent-skills):
1. Biomedical & Life Sciences: Direct query interface for AlphaFold, UniProt, PDB, ChEMBL, NCBI, and gnomAD.
2. Scientific Literature & Evidence: Search and synthesize papers from arXiv, PubMed, bioRxiv, and Europe PMC with citation tracking.
3. Chemistry & Drug Discovery: Molecular dynamics, SMILES parsing, PubChem queries, and binding affinity modeling.
4. Reproducible Research: Procedural knowledge workflows adhering to the open Agent Skills standard (agentskills.io).`,
      },
    ],
  },
  {
    id: 'skills-dev-workflow',
    icon: '⚡',
    name: '研发与工程工作流',
    tag: 'Dev & Workflow',
    themeColor: '#10b981',
    section: 'skill',
    order: 12,
    sites: [
      {
        id: 'skill-superpowers',
        name: 'superpowers',
        type: 'skill',
        categoryTag: '研发工作流',
        categoryTheme: 'dev',
        icon: '⚡',
        description: 'Superpowers 软件工程与 Agentic Skills 方法论框架 (by Jesse Vincent / obra)，统筹全生命周期开发规约。',
        ecosystem: ['Antigravity', 'Claude Code', 'Codex', 'Cursor'],
        triggers: ['superpowers', 'brainstorming', 'writing-plans', 'tdd', 'debugging', 'subagents', 'worktrees', 'code-review', 'verification'],
        installCommand: 'npx skills add obra/superpowers',
        githubRepo: 'obra/superpowers',
        url: 'https://github.com/obra/superpowers',
        keyPrinciples: [
          '【内含 brainstorming】创意构思与需求细化：单步提问对齐意图、方案权衡对比、严格设计先行（Hard-Gate）',
          '【内含 writing-plans / executing-plans】严密工程实施计划分解、前置自动化验证命令、严格执行门禁',
          '【内含 test-driven-development】严格测试驱动开发（TDD）：Red-Green-Refactor 循环，先写失败测试',
          '【内含 systematic-debugging】四步系统化根因排障：最小复现、明确假设、日志证据优先与无猜测修复',
          '【内含 subagent-driven-development】多子智能体并行任务编排，在隔离上下文中分发与汇总复杂多步任务',
          '【内含 using-git-worktrees】Git Worktree 分支物理环境隔离，零冲突并行任务开发',
          '【内含 liveagent-code-review & verification】多视角独立审查与交付前全量自动化命令实证',
        ],
        promptSnippet: `Superpowers Agentic Software Engineering Methodology (by obra/superpowers):
1. Brainstorming: Understand user intent, ask questions one at a time, explore approaches with trade-offs, get user approval before touching code.
2. Writing Plans: Write comprehensive implementation plans specifying exact modified files, task steps, and automated verification commands.
3. Test-Driven Development: Write failing test first, verify failure, implement minimal solution, and refactor.
4. Systematic Debugging: Form hypotheses and verify evidence before applying any fix.
5. Worktrees & Subagents: Isolate workspace with Git Worktrees and dispatch independent tasks across subagents concurrently.
6. Verification & Code Review: Run complete test suite and gather evidence before declaring work complete.`,
      },
      {
        id: 'skill-comet',
        name: 'comet',
        type: 'skill',
        categoryTag: '研发工作流',
        categoryTheme: 'dev',
        icon: '☄️',
        description: 'Comet 可恢复长程任务工作流与 Agent Skill 平台 (by @rpamis)，支持强模型 Native 闭环、Classic (OpenSpec + Superpowers)、Supervisor 并行与 Eval 评估。',
        ecosystem: ['Antigravity', 'Claude Code', 'Codex', 'Cursor', 'OpenCode'],
        triggers: ['/comet', 'comet', 'comet-native', 'comet-classic', 'comet-any', 'comet-review', 'comet-memory', 'resume-probe'],
        installCommand: 'npm install -g @rpamis/comet && comet init',
        githubRepo: 'rpamis/comet',
        url: 'https://docs.comet.rpamis.com',
        keyPrinciples: [
          '【Native 强模型工作流 (/comet-native)】基于 Loop 与阶段门禁约束结果（Brief/Specs/Verify/Archive），将规划与实现交给强模型自主决策，Token 消耗对比 Classic ↓76.8%',
          '【Classic 五阶段治理 (/comet-classic)】完整保留 OpenSpec + Superpowers 阶段状态机与门禁检查，适配强约束流程与常规模型',
          '【Supervisor 并行交付与断点恢复】按真实交付边界拆分子 Change 并以 DAG 管理依赖，自动在独立 Worktree 并行验证与集成，支持跨会话无损恢复',
          '【/comet-any 与 Runtime SDK】将任意 Skill、工具与人工确认编排为可持久化 SDK 工作流应用，支持本地安装、导出与版本管理',
          '【个人记忆与项目知识 (/comet-memory)】跨任务沉淀偏好与项目决策并按需渐进注入上下文，支持 Dashboard 可视化审计与遗忘纠正',
          '【科学 Eval 评估体系 (comet eval)】支持 Rubric、Pass@k 与 Pass^k 量化评估，并支持接入 LangSmith 进行生产级双 Agent 对比评测',
        ],
        promptSnippet: `Comet Agent Skill Harness & Resumable Long-Running Workflow Platform (github: rpamis/comet, docs: https://docs.comet.rpamis.com):
1. Unified Entry (/comet): Run 'comet workflow resolve . --activate --json' and strictly follow the configured workflow (.comet/config.yaml -> comet-native or comet-classic).
2. Native Workflow (/comet-native): Loop-driven autonomous execution for frontier models with detailed briefs, directory checklists, verifiable targets, and one-way resumable archive.
3. Classic Workflow (/comet-classic): Phase-guarded Spec engineering combining OpenSpec and Superpowers across specification, design, task breakdown, implementation, and archive.
4. Supervisor Parallelism: Split complex changes into dependency-DAG sub-changes executed in isolated Git worktrees by subagents, then integrate and verify at parent level.
5. Memory, Knowledge & Eval: Load task-relevant context manifests via 'comet task' / 'comet memory context'; build reusable SDK workflow apps via '/comet-any' and score them with Pass@k / Pass^k via 'comet eval'.`,
      },
    ],
  },
  {
    id: 'skills-brainstorm-strategy',
    icon: '🧠',
    name: '思考与架构方法论',
    tag: 'Strategy & Architecture',
    themeColor: '#f59e0b',
    section: 'skill',
    order: 13,
    sites: [
      {
        id: 'skill-dbs-framework',
        name: 'dbs-agent-framework',
        type: 'skill',
        categoryTag: '思考/方法论',
        categoryTheme: 'strategy',
        icon: '🛡️',
        description: 'DBS 商业诊断、概念原子化拆解与执行力突破工具箱 (by @dontbesilent)，统筹 6 大核心模块与 20+ 项实战子技能。',
        ecosystem: ['Antigravity', 'Claude Code', 'Codex', 'DBS'],
        triggers: ['/dbs', 'dbs', 'dbs-diagnosis', 'dbs-deconstruct', 'dbs-benchmark', 'dbs-unblock', 'austrian economics', 'slowisfast'],
        installCommand: 'npx skills add dontbesilent2025/dbskill',
        githubRepo: 'dontbesilent2025/dbskill',
        url: 'https://github.com/dontbesilent2025/dbskill',
        keyPrinciples: [
          '【🧭 总控与慢思考】dbs 主路由分发、dbs-slowisfast（深度推理与慢思考反思）',
          '【🔍 商业模式诊断】dbs-diagnosis（商业模式痛点诊断）、dbs-benchmark（对标分析与竞品商业拆解）、dbs-decision（决策树权衡）',
          '【🧩 概念原子化拆解】dbs-deconstruct（基于维特根斯坦语言哲学拆解至原子级）、dbs-good-question（苏格拉底式高质量反问挖掘）',
          '【⚡ 执行力与卡点突破】dbs-unblock / dbs-action（执行阻碍根因突破）、dbs-goal（顶层大目标递归拆解）、dbs-restore（状态快照断点恢复）',
          '【✍️ 内容策划与传播】dbs-content（内容创作全流程诊断）、dbs-hook（爆款开篇抓手设计）、dbs-xhs-title（高吸引力选题与标题工程）',
          '【🧠 认知沙盘与学习】dbs-chatroom-austrian（奥派经济学沙盘：哈耶克/米塞斯/Claude 对话）、dbs-learning（自适应交互式课程生成）、dbs-ai-check（真实性核验与幻觉消除）',
        ],
        promptSnippet: `DontBeSilent (DBS) Business Diagnosis & Agent Framework (by @dontbesilent, github: dontbesilent2025/dbskill):
1. Router (/dbs): Intelligently classifies user intent and dispatches to specialized diagnostic workflows.
2. Business Diagnosis (dbs-diagnosis / dbs-benchmark): Validates business models, performs competitor benchmarking, and evaluates unit economics.
3. Concept Deconstruction (dbs-deconstruct / dbs-good-question): Deconstructs ambiguous concepts into first-principles atoms using Wittgenstein's philosophy of language.
4. Execution Unblocking (dbs-unblock / dbs-action): Diagnoses psychological & procedural bottlenecks that prevent execution.
5. Content & Growth (dbs-content / dbs-hook / dbs-xhs-title): Formulates hook structure, high-conversion titles, and strategic content architectures.
6. Cognitive Sandbox (dbs-chatroom-austrian / dbs-learning / dbs-ai-check): Simulates Austrian economics debates (Hayek/Mises) and performs fact checking.`,
      },
      {
        id: 'skill-json-canvas',
        name: 'json-canvas',
        type: 'skill',
        categoryTag: '思考/方法论',
        categoryTheme: 'strategy',
        icon: '🗺️',
        description: 'JSON Canvas 可视化白板与概念图谱规范：定义节点、连线、分组与坐标布局。',
        ecosystem: ['Antigravity', 'Claude Code', 'Obsidian'],
        triggers: ['json canvas', 'canvas file', 'node graph', 'visual map'],
        installCommand: 'agy skill install json-canvas',
        githubRepo: 'obsidianmd/json-canvas',
        url: 'https://jsoncanvas.org',
        keyPrinciples: [
          '严格遵循 JSON Canvas 1.0 规范',
          '支持文本、文件、链接与组节点嵌套',
        ],
        promptSnippet: `Create and edit JSON Canvas (.canvas) files with valid nodes, edges, groups, colors, layout, IDs, and referential integrity.`,
      },
    ],
  },
]

export const mcpCategories = [
  {
    id: 'mcp-developer-tools',
    icon: '🛠️',
    name: '代码与开发工具 MCP',
    section: 'mcp',
    order: 20,
    sites: [
      {
        id: 'mcp-github',
        name: 'GitHub MCP Server',
        type: 'mcp',
        icon: '🐙',
        description: '官方 GitHub MCP 服务：管理仓库、拉取代码、搜索代码库、审查 PR 与管理 Issues。',
        protocol: 'stdio',
        toolsCount: 26,
      tools: ['create_issue', 'list_issues', 'create_pull_request', 'search_code', 'get_file_contents'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 4,
        runtime: 'Node.js',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/github',
        configs: {
          claude: {
            mcpServers: {
              github: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-github'],
                env: { GITHUB_PERSONAL_ACCESS_TOKEN: '<YOUR_GITHUB_TOKEN>' },
              },
            },
          },
          antigravity: {
            mcpServers: {
              github: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-github'],
                env: { GITHUB_PERSONAL_ACCESS_TOKEN: '${GITHUB_TOKEN}' },
              },
            },
          },
          cursor: {
            mcpServers: {
              github: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-github'],
                env: { GITHUB_PERSONAL_ACCESS_TOKEN: '<YOUR_GITHUB_TOKEN>' },
              },
            },
          },
        },
      },
      {
        id: 'mcp-filesystem',
        name: 'Filesystem MCP Server',
        type: 'mcp',
        icon: '📁',
        description: '官方本地文件系统 MCP 服务：安全受限沙箱模式下读写、搜索与管理本地文件。',
        protocol: 'stdio',
        toolsCount: 14,
      tools: ['read_file', 'write_file', 'list_directory', 'create_directory', 'search_files'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 0,
        runtime: 'Node.js',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem',
        configs: {
          claude: {
            mcpServers: {
              filesystem: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-filesystem', '/Users/username/Desktop'],
              },
            },
          },
          antigravity: {
            mcpServers: {
              filesystem: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-filesystem', './'],
              },
            },
          },
          cursor: {
            mcpServers: {
              filesystem: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-filesystem', '${workspaceFolder}'],
              },
            },
          },
        },
      },
      {
        id: 'mcp-docker',
        name: 'Docker MCP Server',
        type: 'mcp',
        icon: '🐳',
        description: 'Docker 容器管理 MCP：查看容器列表、检查镜像、获取实时日志与启停容器。',
        protocol: 'stdio',
        toolsCount: 18,
      tools: ['list_containers', 'start_container', 'stop_container', 'get_container_logs', 'run_command'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 2,
        runtime: 'Python',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/docker',
        configs: {
          claude: {
            mcpServers: {
              docker: {
                command: 'uvx',
                args: ['mcp-server-docker'],
              },
            },
          },
          antigravity: {
            mcpServers: {
              docker: {
                command: 'uvx',
                args: ['mcp-server-docker'],
              },
            },
          },
          cursor: {
            mcpServers: {
              docker: {
                command: 'uvx',
                args: ['mcp-server-docker'],
              },
            },
          },
        },
      },
      {
        id: 'mcp-puppeteer',
        name: 'Puppeteer Web MCP',
        type: 'mcp',
        icon: '🎭',
        description: '基于无头浏览器的网页自动化 MCP：页面截图、点击交互、表单提交与 JavaScript 渲染。',
        protocol: 'stdio',
        toolsCount: 12,
      tools: ['navigate', 'screenshot', 'click', 'fill', 'evaluate'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 1,
        runtime: 'Node.js',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/puppeteer',
        configs: {
          claude: {
            mcpServers: {
              puppeteer: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-puppeteer'],
              },
            },
          },
          antigravity: {
            mcpServers: {
              puppeteer: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-puppeteer'],
              },
            },
          },
          cursor: {
            mcpServers: {
              puppeteer: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-puppeteer'],
              },
            },
          },
        },
      },
      {
        id: 'mcp-fetch',
        name: 'Fetch Web Content MCP',
        type: 'mcp',
        icon: '🌐',
        description: '轻量高效的网页正文抓取 MCP：自动剥离 HTML 标签，返回干净的 Markdown 结构。',
        protocol: 'stdio',
        toolsCount: 4,
      tools: ['fetch_url'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 0,
        runtime: 'Python',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/fetch',
        configs: {
          claude: {
            mcpServers: {
              fetch: {
                command: 'uvx',
                args: ['mcp-server-fetch'],
              },
            },
          },
          antigravity: {
            mcpServers: {
              fetch: {
                command: 'uvx',
                args: ['mcp-server-fetch'],
              },
            },
          },
          cursor: {
            mcpServers: {
              fetch: {
                command: 'uvx',
                args: ['mcp-server-fetch'],
              },
            },
          },
        },
      },
      {
        id: 'mcp-gitlab',
        name: 'GitLab MCP Server',
        type: 'mcp',
        icon: '🦊',
        description: 'GitLab 官方协同 MCP：管理 GitLab 项目仓库、分支、Merge Requests 与流水线日志。',
        protocol: 'stdio',
        toolsCount: 22,
      tools: ['list_projects', 'create_issue', 'create_merge_request', 'search_code'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 2,
        runtime: 'Node.js',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/gitlab',
        configs: {
          claude: {
            mcpServers: {
              gitlab: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-gitlab'],
                env: { GITLAB_PERSONAL_ACCESS_TOKEN: '<YOUR_TOKEN>' },
              },
            },
          },
          antigravity: {
            mcpServers: {
              gitlab: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-gitlab'],
                env: { GITLAB_PERSONAL_ACCESS_TOKEN: '${GITLAB_TOKEN}' },
              },
            },
          },
          cursor: {
            mcpServers: {
              gitlab: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-gitlab'],
                env: { GITLAB_PERSONAL_ACCESS_TOKEN: '<YOUR_TOKEN>' },
              },
            },
          },
        },
      },
      {
        id: 'mcp-sentry',
        name: 'Sentry Issues MCP',
        type: 'mcp',
        icon: '🚨',
        description: 'Sentry 监控告警 MCP：实时检索生产环境异常崩溃、StackTrace 分析与 Issue 状态指派。',
        protocol: 'stdio',
        toolsCount: 10,
      tools: ['list_projects', 'list_issues', 'get_issue_details'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 1,
        runtime: 'Python',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/sentry',
        configs: {
          claude: {
            mcpServers: {
              sentry: {
                command: 'uvx',
                args: ['mcp-server-sentry'],
                env: { SENTRY_AUTH_TOKEN: '<YOUR_SENTRY_TOKEN>' },
              },
            },
          },
          antigravity: {
            mcpServers: {
              sentry: {
                command: 'uvx',
                args: ['mcp-server-sentry'],
                env: { SENTRY_AUTH_TOKEN: '${SENTRY_AUTH_TOKEN}' },
              },
            },
          },
          cursor: {
            mcpServers: {
              sentry: {
                command: 'uvx',
                args: ['mcp-server-sentry'],
                env: { SENTRY_AUTH_TOKEN: '<YOUR_SENTRY_TOKEN>' },
              },
            },
          },
        },
      },
    ],
  },
  {
    id: 'mcp-databases-memory',
    icon: '🗄️',
    name: '数据库与知识记忆 MCP',
    section: 'mcp',
    order: 21,
    sites: [
      {
        id: 'mcp-postgres',
        name: 'PostgreSQL MCP Server',
        type: 'mcp',
        icon: '🐘',
        description: '官方 Postgres 数据库 MCP：直接查询表结构、执行只读或写操作 SQL、检查索引。',
        protocol: 'stdio',
        toolsCount: 8,
      tools: ['query', 'list_tables', 'describe_table', 'execute'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 2,
        runtime: 'Node.js',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/postgres',
        configs: {
          claude: {
            mcpServers: {
              postgres: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-postgres', 'postgresql://localhost/mydb'],
              },
            },
          },
          antigravity: {
            mcpServers: {
              postgres: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-postgres', '${DATABASE_URL}'],
              },
            },
          },
          cursor: {
            mcpServers: {
              postgres: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-postgres', 'postgresql://localhost/mydb'],
              },
            },
          },
        },
      },
      {
        id: 'mcp-memory',
        name: 'Knowledge Graph Memory MCP',
        type: 'mcp',
        icon: '🧠',
        description: '基于知识图谱的长期记忆 MCP：实体关系抽取、节点查询与跨会话记忆留存。',
        protocol: 'stdio',
        toolsCount: 9,
      tools: ['create_entities', 'create_relations', 'search_nodes', 'read_graph', 'add_observations'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 0,
        runtime: 'Node.js',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/memory',
        configs: {
          claude: {
            mcpServers: {
              memory: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-memory'],
              },
            },
          },
          antigravity: {
            mcpServers: {
              memory: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-memory'],
              },
            },
          },
          cursor: {
            mcpServers: {
              memory: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-memory'],
              },
            },
          },
        },
      },
      {
        id: 'mcp-redis',
        name: 'Redis Cache MCP',
        type: 'mcp',
        icon: '⚡',
        description: 'Redis 键值数据库 MCP：实时检查缓存 Key、TTL 过期时间、哈希表与发布订阅消息通道。',
        protocol: 'stdio',
        toolsCount: 11,
      tools: ['get', 'set', 'hgetall', 'lrange', 'keys'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 1,
        runtime: 'Python',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/redis',
        configs: {
          claude: {
            mcpServers: {
              redis: {
                command: 'uvx',
                args: ['mcp-server-redis', '--url', 'redis://localhost:6379'],
              },
            },
          },
          antigravity: {
            mcpServers: {
              redis: {
                command: 'uvx',
                args: ['mcp-server-redis', '--url', '${REDIS_URL}'],
              },
            },
          },
          cursor: {
            mcpServers: {
              redis: {
                command: 'uvx',
                args: ['mcp-server-redis', '--url', 'redis://localhost:6379'],
              },
            },
          },
        },
      },
      {
        id: 'mcp-sqlite',
        name: 'SQLite Database MCP Server',
        type: 'mcp',
        icon: '💾',
        description: '轻量级 SQLite 文件数据库 MCP：快速挂载本地 .db 文件并进行 SQL 交互与报表生成。',
        protocol: 'stdio',
        toolsCount: 6,
      tools: ['query', 'list_tables', 'describe_table', 'execute'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 0,
        runtime: 'Python',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/sqlite',
        configs: {
          claude: {
            mcpServers: {
              sqlite: {
                command: 'uvx',
                args: ['mcp-server-sqlite', '--db-path', '~/database.sqlite'],
              },
            },
          },
          antigravity: {
            mcpServers: {
              sqlite: {
                command: 'uvx',
                args: ['mcp-server-sqlite', '--db-path', './data.db'],
              },
            },
          },
          cursor: {
            mcpServers: {
              sqlite: {
                command: 'uvx',
                args: ['mcp-server-sqlite', '--db-path', './data.db'],
              },
            },
          },
        },
      },
      {
        id: 'mcp-brave-search',
        name: 'Brave Search MCP Server',
        type: 'mcp',
        icon: '🦁',
        description: 'Brave 搜索引擎 MCP：隐私优先的网络检索与本地商家地点查询能力。',
        protocol: 'stdio',
        toolsCount: 6,
      tools: ['web_search', 'local_search'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 1,
        runtime: 'Node.js',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/brave-search',
        configs: {
          claude: {
            mcpServers: {
              brave_search: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-brave-search'],
                env: { BRAVE_API_KEY: '<YOUR_BRAVE_API_KEY>' },
              },
            },
          },
          antigravity: {
            mcpServers: {
              brave_search: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-brave-search'],
                env: { BRAVE_API_KEY: '${BRAVE_API_KEY}' },
              },
            },
          },
          cursor: {
            mcpServers: {
              brave_search: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-brave-search'],
                env: { BRAVE_API_KEY: '<YOUR_BRAVE_API_KEY>' },
              },
            },
          },
        },
      },
      {
        id: 'mcp-slack',
        name: 'Slack Team Chat MCP',
        type: 'mcp',
        icon: '💬',
        description: 'Slack 团队消息协作 MCP：列出频道、读取历史消息、发送通知与创建讨论主题。',
        protocol: 'stdio',
        toolsCount: 12,
      tools: ['list_channels', 'post_message', 'search_messages', 'get_channel_history'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 1,
        runtime: 'Node.js',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/slack',
        configs: {
          claude: {
            mcpServers: {
              slack: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-slack'],
                env: { SLACK_BOT_TOKEN: '<YOUR_SLACK_TOKEN>' },
              },
            },
          },
          antigravity: {
            mcpServers: {
              slack: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-slack'],
                env: { SLACK_BOT_TOKEN: '${SLACK_TOKEN}' },
              },
            },
          },
          cursor: {
            mcpServers: {
              slack: {
                command: 'npx',
                args: ['-y', '@modelcontextprotocol/server-slack'],
                env: { SLACK_BOT_TOKEN: '<YOUR_SLACK_TOKEN>' },
              },
            },
          },
        },
      },
      {
        id: 'mcp-elasticsearch',
        name: 'Elasticsearch Index MCP',
        type: 'mcp',
        icon: '🔎',
        description: 'Elasticsearch 向量与全文检索 MCP：执行复杂 DSL 查询、检索集群 Mapping 与状态。',
        protocol: 'stdio',
        toolsCount: 8,
      tools: ['search', 'index_document', 'get_mapping', 'list_indices'],
      features: ['通过 MCP 协议暴露可调用工具', '支持客户端配置中的 command / args / env 参数'],
      parameters: ['command', 'args', 'env'],
      installHint: '在右侧选择客户端并复制配置，填入对应的 MCP 配置文件后重启客户端即可生效。',
        promptsCount: 1,
        runtime: 'Python',
        githubRepo: 'modelcontextprotocol/servers',
        url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/elasticsearch',
        configs: {
          claude: {
            mcpServers: {
              elasticsearch: {
                command: 'uvx',
                args: ['mcp-server-elasticsearch', '--url', 'http://localhost:9200'],
              },
            },
          },
          antigravity: {
            mcpServers: {
              elasticsearch: {
                command: 'uvx',
                args: ['mcp-server-elasticsearch', '--url', '${ELASTIC_URL}'],
              },
            },
          },
          cursor: {
            mcpServers: {
              elasticsearch: {
                command: 'uvx',
                args: ['mcp-server-elasticsearch', '--url', 'http://localhost:9200'],
              },
            },
          },
        },
      },
    ],
  },
]
