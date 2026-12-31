export const mockData = {
  "categories": [
    {
      "id": "featured-agents",
      "icon": "★",
      "name": "头部Agent",
      "order": 0,
      "sites": [
        {
          "id": "opencode",
          "name": "OpenCode",
          "url": "https://mirasim.com/anomalyco/opencode",
          "description": "新一代开源顶尖 AI 编程智能体，解耦模型接入循环（支持 200+ 大模型），提供终端 TUI、桌面 GUI 与 SDK，内置 Plan 与 Build 双智能体模式。",
          "icon": "/icons/2e646f1c9dfc2fa9.png",
          "githubRepo": "anomalyco/opencode",
          "features": [
            "模型解耦与自由切换：解耦智能体决策循环与底层模型，支持在同个会话中自由调用 200+ 模型供应商",
            "终端 TUI 与桌面 GUI 双形态：提供终端交互界面、桌面客户端与可编程 TypeScript SDK",
            "Plan 与 Build 双智能体模式：Plan 模式只读安全审计与架构探索，Build 模式全权限代码实现",
            "开箱即用极速安装：提供单行命令安装脚本，深度支持各类现代软件工程研发场景与端到端交付"
          ]
        },
        {
          "id": "orca",
          "name": "Orca",
          "url": "https://onOrca.dev",
          "description": "可在桌面、移动端与 VPS 管理并行编码 Agent 团队的 ADE。",
          "icon": "/icons/12d4e626b46b10a5.png",
          "githubRepo": "stablyai/orca",
          "features": [
            "并行运行与管理一组编码 Agent",
            "支持自有订阅及多种 Agent CLI",
            "覆盖桌面、移动设备与 VPS"
          ]
        },
        {
          "id": "t3code",
          "name": "t3code",
          "url": "https://t3.codes",
          "description": "Ping Labs 开源的 AI 编程工作台与智能体控制平面，可在统一界面中编排本地 Claude Code、Codex、OpenCode 与 Cursor 等多款 CLI 编码智能体，复用开发者现有本地订阅与授权而不额外加价转售额度。",
          "icon": "/icons/b9e1c66dbaec5148.png",
          "githubRepo": "pingdotgg/t3code",
          "features": [
            "多智能体控制平面：直接调用本机已配置的 Claude Code、Codex、OpenCode 等 CLI 智能体会话并自由切换",
            "Git 分支隔离与内联审查：每个 Agent 会话运行在独立分支，支持实时 Diff 审查及一键提交、推送与生成 PR",
            "权限与交互模式分离：独立配置自动审批权限边界与对话/规划交互模式，针对现代 TypeScript 工程工作流深度优化",
            "本地服务跨端同步：提供 macOS、Windows 与 Linux 桌面客户端，以及 Web 与 iOS/Android 移动端远程协同体验"
          ]
        },
        {
          "id": "openhands",
          "name": "OpenHands",
          "url": "https://openhands.dev",
          "description": "顶尖开源 AI 软件开发智能体，能够自主理解需求、编写代码、修复缺陷并与真实开发环境和 GitHub 协同交互。",
          "icon": "/icons/8f34e16d91bb61ad.png",
          "githubRepo": "OpenHands/OpenHands",
          "features": [
            "全自主端到端软件开发：在隔离沙箱环境中自主读写代码、运行终端命令与修复 Bug",
            "深度集成 GitHub 工作流：支持自动化解决 Issue、审查代码并创建高质量 Pull Request",
            "支持多模型与自托管：兼容各类商业前沿与本地大模型，提供完整 Docker 容器化运行保障",
            "交互式 Web 与 Headless 双模式：支持工程师在网页界面协同指导或无头自动化批量运行"
          ]
        },
        {
          "id": "deer-flow",
          "name": "DeerFlow",
          "url": "https://github.com/bytedance/deer-flow",
          "description": "字节跳动开源的长流程 SuperAgent Harness，融合沙箱、长期记忆与多子智能体编排，自主处理复杂深度任务。",
          "icon": "/icons/e4ee39f40c746f8c.png",
          "githubRepo": "bytedance/deer-flow",
          "features": [
            "长流程自主任务调度：支持从数分钟到数小时的复杂端到端执行",
            "双层智能体编排：多子智能体（Subagents）并行协作与消息网关路由",
            "深度研究与代码工程：集学术/行业深度探索、代码编写与多模态创作于一体",
            "安全隔离运行沙箱与持久化长期记忆系统"
          ]
        },
        {
          "id": "lobehub",
          "name": "LobeHub",
          "url": "https://lobehub.com",
          "description": "面向团队与个人的开源 Super-Agents 协同平台，将超级智能体无缝接入日常聊天工具，自主承接工作并持续自我进化。",
          "icon": "/icons/2e9a7f0c9c61a379.png",
          "githubRepo": "lobehub/lobehub",
          "features": [
            "Super-Agents 团队协同：将超级智能体无缝带入日常协作沟通流，自主接管复杂任务",
            "闭环工程与持续演进：支持任务自主执行、环境探索与结果复盘，在使用中持续学习进化",
            "多模型与 MCP 协议扩展：深度集成全球主流大模型服务与 Model Context Protocol 工具生态",
            "开箱即用的主动型 Agent：提供主动式任务管理、多智能体协同与个人及团队生产力中枢"
          ]
        },
        {
          "id": "cherry-studio",
          "name": "Cherry Studio",
          "url": "https://cherryai.com",
          "description": "多模型桌面 AI 生产力工作台，集成自主智能体、300+ 专属智能助手与统一的前沿大模型服务接入。",
          "icon": "/icons/ac456079f1bd6a9f.png",
          "githubRepo": "CherryHQ/cherry-studio",
          "features": [
            "全模型聚合接入：统一管理 OpenAI、Claude、DeepSeek、Gemini 及本地 Ollama 等多种模型服务",
            "自主智能体与多助手生态：内置 300+ 开箱即用的专业智能体助手，覆盖开发、翻译、写作与数据分析",
            "支持 Agent Skills 与 MCP 扩展：无缝接入 MCP 工具协议与自定义技能库，扩展本地工具调用能力",
            "精美跨平台桌面体验：提供 macOS、Windows 与 Linux 原生级客户端，支持数据完全本地存储与端到端隐私保护"
          ]
        },
        {
          "id": "agno",
          "name": "Agno",
          "url": "https://www.agno.com",
          "description": "主动式 Agent 平台：用 Python 构建智能体、团队与工作流，在自有云中通过 AgentOS 运行，并接入 Slack、MCP 与 API，让智能体主动发现并处理工作。",
          "icon": "/icons/b239bdef8e9da8f8.png",
          "githubRepo": "agno-agi/agno",
          "features": [
            "Agno SDK：用 Python 构建智能体、多智能体团队与工作流，自由选择模型、连接工具并挂载知识库",
            "AgentOS 自托管运行时：在自有云中运行智能体，经 API 嵌入自有产品、通过 MCP 对接 Claude 与 ChatGPT，或接入 Slack 对话",
            "主动式工作引擎：Super Agent 负责搭建智能体并分派任务，CompanyOS 设定目标与工作来源并从提议到复核跟踪每个任务，自动监控 GitHub、Slack 等来源",
            "治理与多云部署：Control Plane 查看对话与追踪、审批并管理角色与服务账号权限；提供 Docker、Railway、AWS、GCP、Azure、Fly.io、Render、Modal、Helm 等模板"
          ]
        },
        {
          "id": "buzz",
          "name": "Buzz",
          "url": "https://github.com/block/buzz",
          "description": "让多个智能体协作交流的蜂群式通信平台。",
          "icon": "/icons/b4e25f23cf943a44.jpg",
          "githubRepo": "block/buzz",
          "features": [
            "为智能体团队提供结构化通信能力",
            "支持多参与者共享上下文与协同",
            "采用 Rust 构建高性能核心"
          ]
        },
        {
          "id": "agentscope",
          "name": "AgentScope",
          "url": "https://docs.agentscope.io/",
          "description": "阿里巴巴开源的可观测多智能体开发框架，帮助构建、运行并理解可信 Agent。",
          "icon": "/icons/8dac3b752033b691.png",
          "githubRepo": "agentscope-ai/agentscope",
          "features": [
            "提供面向生产的 Agent、工具调用与多 Agent 抽象",
            "支持多模态、MCP、ReAct 与可观测运行过程",
            "提供 Python SDK、中文文档与可扩展的智能体组件"
          ]
        },
        {
          "id": "vercel-agent-desktop",
          "name": "Agent Desktop",
          "url": "https://github.com/vercel-labs/agent-desktop",
          "description": "Vercel Labs 开源的 AI Agent 计算机使用（Computer Use）CLI 与桌面自动化底座，基于系统原生无障碍树实现毫秒级精准控件识别与操作。",
          "icon": "/icons/8487cf1030bc729e.png",
          "githubRepo": "vercel-labs/agent-desktop",
          "features": [
            "原生无障碍树语义感知：摆脱截图像素匹配的脆弱性，基于系统 AX 与 UI Automation 提取结构化控件引用",
            "毫秒级精准定位与交互：直接返回界面交互元素的持久引用（Refs），实现确定性点击与键盘输入",
            "跨平台统一架构：全面支持 macOS、Windows 与 Linux 桌面，提供 Rust CLI 与 C 动态库集成",
            "轻量极速与沙箱友好：极低资源开销与低延迟，专为 Coding Agent 与自主系统桌面试验打造"
          ]
        },
        {
          "id": "prime-agent",
          "name": "Prime Agent",
          "url": "https://primeintellect.ai/",
          "description": "面向编码与研究的开源、自我改进 RLM Agent，适合长周期自主任务。",
          "icon": "/icons/4446b40953ad64e9.jpg",
          "githubRepo": "PrimeIntellect-ai/prime-agent",
          "features": [
            "以递归语言模型（RLM）和持久 Python REPL 驱动 Agent 工作流",
            "内置子 Agent、并行任务与后台会话，支持长时间运行",
            "通过可回滚的 Harness 状态持续沉淀记忆、技能与工作方式"
          ]
        },
        {
          "id": "octop-featured",
          "name": "Octop",
          "url": "https://tencentcloud.github.io/Octop/",
          "description": "腾讯云开源的自托管多用户、多 Agent AI 助手，融合长期记忆、工具审批与多平台协作。",
          "icon": "/icons/a13c925af81257ec.png",
          "githubRepo": "TencentCloud/Octop",
          "features": [
            "以单进程提供 Web 控制台、CLI、IM 渠道与定时自动化",
            "支持多用户隔离、专家库、MBTI 人格与多 Agent 协同",
            "内置长期记忆、MCP/ACP 连接器、浏览器自动化与远程桌面能力"
          ]
        },
        {
          "id": "mygo",
          "name": "MyGo",
          "url": "https://github.com/egoist/mygo",
          "description": "EGOIST 开源的纯 Go 语言跨平台桌面应用与智能客户端开发底座，支持原生 GPU 渲染 UI 或 Webview 前端混合界面，单文件极速构建。",
          "icon": "/icons/6897572897a07f9f.jpg",
          "githubRepo": "egoist/mygo",
          "features": [
            "原生 GPU 极速渲染与 Web 混合：支持 Metal/Direct3D/OpenGL 原生绘制极低内存，或使用系统原生 Webview",
            "纯 Go 语言无需 CGO：无跨平台交叉编译依赖，轻松编译出几兆字节的轻量独立可执行单文件",
            "双向类型化 IPC 通信：通过自动生成的 TypeScript 客户端，前端与底层 Go 代码无缝强类型交互",
            "完整桌面系统集成：开箱即用支持应用生命周期、系统托盘、多窗口、原生菜单、通知与自动更新"
          ]
        },
        {
          "id": "vibesdk",
          "name": "VibeSDK",
          "url": "https://build.cloudflare.dev",
          "description": "Cloudflare 官方开源的自然语言编程（Vibe Coding）智能体全栈平台，一键将创意转化为边缘高可用 Web 应用。",
          "icon": "/icons/e38f5a071161c06d.jpg",
          "githubRepo": "cloudflare/vibesdk",
          "features": [
            "纯自然语言生成完整应用：通过自然语言提示词自动生成、调试并实时预览全栈 Web 应用程序",
            "Cloudflare 原生无服务器架构：基于 Workers 与 Durable Objects 构建，原生具备毫秒级冷启动与边缘高并发",
            "完整的 Vibe Coding 开发者套件：支持开发者基于该平台构建自己的“文本到应用”（Text-to-App）专属平台",
            "内置沙箱与一键全球发布：生成的代码直接在沙箱中热更新运行，并支持一键发布到全球边缘网络"
          ]
        }
      ]
    },
    {
      "id": "agents",
      "icon": "◆",
      "name": "Agent",
      "order": 1,
      "sites": [
        {
          "id": "agency-agents",
          "name": "Agency Agents",
          "url": "https://agencyagents.app",
          "description": "由大量专业化 AI 角色组成的开源智能机构，提供人格、流程和可交付成果。",
          "icon": "/icons/43fefc66af2d738e.jpg",
          "githubRepo": "msitarzewski/agency-agents",
          "features": [
            "按前端、工程、营销、社区等领域提供专业 Agent 角色",
            "每个角色包含人格设定、工作流程、交付物和成功指标",
            "可通过桌面应用一键浏览并安装到多种编码 Agent"
          ]
        },
        {
          "id": "paperclip",
          "name": "Paperclip",
          "url": "https://paperclip.ing",
          "description": "开源多智能体团队组织与业务协同控制台，以组织架构、商业目标与预算治理驱动 AI 团队自主运转。",
          "icon": "/icons/68e2a3b87f70c766.png",
          "githubRepo": "paperclipai/paperclip",
          "features": [
            "多 Agent 团队组织化编排：支持构建类似公司的组织架构（Org Charts），分配各岗位职能",
            "商业目标与预算治理：从宏观商业目标驱动各智能体协作，统一监控任务预算与 API 开销",
            "全兼容 Agent 运行时：适配各类开源与商业智能体，统一在仪表盘中协同调度",
            "完备的人工审批门禁与任务看板，保障执行可信治理"
          ]
        },
        {
          "id": "odysseus",
          "name": "Odysseus",
          "url": "https://odysseus-dev.github.io/odysseus",
          "description": "面向个人与团队的可自托管 AI 工作空间。",
          "icon": "/icons/494da458526ed21c.png",
          "githubRepo": "odysseus-dev/odysseus",
          "features": [
            "支持在自己的基础设施上部署",
            "集中组织 AI 对话与工作资料",
            "以开放源码保留数据控制权"
          ]
        },
        {
          "id": "strata",
          "name": "Strata",
          "url": "https://github.com/Niko1221/Strata",
          "description": "开源本地大模型推理引擎与桌面应用，在消费级硬件上一键运行强模型，支持 Intel、AMD、NVIDIA 与 Apple 全平台硬件。",
          "icon": "/icons/9c2b1f362b09af30.png",
          "githubRepo": "Niko1221/Strata",
          "features": [
            "一键安装与全硬件支持：桌面安装包覆盖 Windows / Linux / Mac，适配 NVIDIA RTX/GTX、AMD RDNA、Intel Arc、Apple Silicon 与 DGX Spark，首次启动自动下载对应引擎",
            "显存不足自动分层：同一份模型包可按显存与内存把专家层放到显卡、内存或 SSD，8 GiB 显卡或 16 GiB Mac 即可起步，内存越大越快",
            "多模型多档量化：内置 Mistral、Qwen、Hy4、Ling、Inkling 等模型，提供 Compact / Balanced / Ultra 等按显存档位划分的模型包",
            "连接编码工具：终端执行 strata launch 与 strata connect，经 OpenAI / Anthropic 兼容接口供 Claude Code、Codex CLI、OpenCode、pi.dev、Hermes Agent、OpenClaw 等调用"
          ]
        },
        {
          "id": "plane",
          "name": "Plane",
          "url": "https://plane.so",
          "description": "开源现代项目管理与团队智能协作平台，Jira 与 Linear 的开源替代品，支持任务看板、需求规划与智能分流。",
          "icon": "/icons/ba69c2c91950234f.png",
          "githubRepo": "makeplane/plane",
          "features": [
            "现代化项目与任务流管理：支持敏捷看板、周期循环（Cycles）、里程碑与产品规划路线图",
            "文档与知识中心集成：内置沉浸式编辑器，将需求文档、会议记录与开发任务紧密关联",
            "智能分流与自动化 Triage：支持问题自动归类、指派与状态流转，协同工程团队高效响应",
            "云端协同与灵活自托管：提供安全的数据隔离与完整的 Docker 私有化自托管部署支持"
          ]
        },
        {
          "id": "multica",
          "name": "Multica",
          "url": "https://multica.ai",
          "description": "把 AI 编码 Agent 当作团队成员协作管理的开源、可自托管工作区。",
          "icon": "/icons/724f86185545dc29.png",
          "githubRepo": "multica-ai/multica",
          "features": [
            "通过看板分配任务并跟踪 Agent 进度与阻塞",
            "兼容多种 Agent CLI，支持团队、项目与技能管理",
            "支持自托管及 Web、桌面和移动端协作"
          ]
        },
        {
          "id": "goose",
          "name": "Goose",
          "url": "https://goose-docs.ai/",
          "description": "可使用任意 LLM 安装、执行、编辑和测试项目的扩展型 Agent。",
          "icon": "/icons/56e2b31a0e5c2663.png",
          "githubRepo": "aaif-goose/goose",
          "features": [
            "从代码建议延伸到完整任务执行",
            "可安装依赖、编辑代码并运行测试",
            "支持多模型与 MCP 扩展"
          ]
        },
        {
          "id": "cowagent",
          "name": "CowAgent",
          "url": "https://cowagent.ai",
          "tag": "Bot",
          "description": "开源全渠道个人 AI 助手与智能体 Harness（支持微信等 Bot 接入），具备任务规划、记忆演化与工具调用能力。",
          "icon": "/icons/e32df6dc32df3b19.jpg",
          "githubRepo": "zhayujie/CowAgent",
          "features": [
            "【Bot 机器人】全渠道 Bot 接入支持：无缝打通微信、钉钉、飞书、企业微信与 Telegram 等多种主流 IM 渠道",
            "自主任务规划与执行：支持将复杂目标自主拆解为子任务并调用外部工具与 Skills 落地执行",
            "记忆与知识自我进化：具备长期对话记忆机制与知识库检索，伴随使用持续迭代个性化能力",
            "轻量易扩展与一键部署：提供极简的单行脚本安装体验，全面兼容开源大模型与商业 API"
          ]
        },
        {
          "id": "openhuman",
          "name": "OpenHuman",
          "url": "https://tinyhumans.ai/openhuman",
          "description": "以本地记忆、Agent 编排和深度研究为核心的个人 AI。",
          "icon": "/icons/2b3a78413c7aa23b.png",
          "githubRepo": "tinyhumansai/openhuman",
          "features": [
            "在本地构建个人长期记忆",
            "编排 Agent 团队与自动化工作流",
            "支持面向复杂问题的深度研究"
          ]
        },
        {
          "id": "khoj",
          "name": "Khoj",
          "url": "https://khoj.dev",
          "description": "开源可自托管的 AI 第二大脑与个人智能体，支持文档知识库、深度搜索、自定义 Agent 与多模型接入。",
          "icon": "/icons/8e0447c4e204f29f.png",
          "githubRepo": "khoj-ai/khoj",
          "features": [
            "连接个人文档（Markdown、PDF、Notion、Obsidian）构建专属私有知识库",
            "支持本地与云端多种 LLM（GPT、Claude、Gemini、Llama、Qwen、Mistral 等）",
            "创建自定义 Agent 与自动化定时研究工作流，具备完整隐私保护与自托管能力"
          ]
        },
        {
          "id": "aionui",
          "name": "AionUi",
          "url": "https://www.aionui.com",
          "description": "可全天运行并组合 20 多种 CLI Agent 的开源协作应用。",
          "icon": "/icons/a85d9eacdf721537.png",
          "githubRepo": "iOfficeAI/AionUi",
          "features": [
            "兼容 Claude Code、Codex、OpenCode 等 CLI Agent",
            "支持自定义助手并组建 Agent 团队",
            "提供持续运行的桌面与 Web 协作界面"
          ]
        },
        {
          "id": "openmausbot",
          "name": "OpenMausBot",
          "url": "https://www.openmausbot.com/",
          "tag": "Bot",
          "description": "开源 Grok Bot 替代方案与个人 AI 机器人协作平台，为侧边栏每位 Bot 配备独立的底层 Agent、虚拟云电脑沙箱与 App 互联能力。",
          "icon": "/icons/e2fa0e147fe09a41.jpg",
          "githubRepo": "milind-soni/OpenMausBot",
          "features": [
            "【Bot 机器人】开源 Grok Bot 替代方案：在极简聊天界面中聚合管理专属于你的全功能 AI Bot 团队",
            "每个 Bot 皆为独立真实 Agent：底层直接驱动 Claude Code 或 Codex，拥有独立性格设定、专属模型与工作空间",
            "内置虚拟电脑（VM）与容器沙箱：Bot 可直接在隔离虚拟机中操作浏览器、终端与文件系统，安全执行计算机级任务",
            "本地优先与极简审批交互：像联系人一样与 Bot 对话、实时观摩执行过程，关键敏感操作一键授权审批"
          ]
        },
        {
          "id": "paseo",
          "name": "Paseo",
          "url": "https://paseo.sh",
          "description": "在桌面端和移动端统一编排多个编码 Agent。",
          "icon": "/icons/a26d6028df4e4ea6.png",
          "githubRepo": "getpaseo/paseo",
          "features": [
            "从桌面与手机管理编码任务",
            "并行编排 Claude Code、Codex 等 Agent",
            "支持跨设备持续跟进执行进度"
          ]
        },
        {
          "id": "langbot",
          "name": "LangBot",
          "url": "https://langbot.app",
          "description": "把 AI Agent 装进聊天软件的开源机器人平台，一次接入企微、飞书、钉钉、QQ、Discord、Telegram 等十余个渠道。",
          "icon": "/icons/fa11ced42d4abb6a.png",
          "githubRepo": "langbot-app/LangBot",
          "tag": "Bot",
          "features": [
            "多平台机器人接入：Discord、Slack、Telegram、LINE、微信/企微/公众号、飞书、钉钉、QQ、WhatsApp、Matrix",
            "工作流 + Agent + 知识库 + 插件系统，可视化画布编排，也能直接对接 Dify、n8n、Langflow、Coze 的既有流程",
            "多模型自由切换：ChatGPT、Claude、Gemini、DeepSeek、GLM、Ollama、SiliconFlow、Kimi 等",
            "一行 lbctl 脚本或 Docker Compose 自托管，也可直接用官方云托管与插件市场"
          ]
        },
        {
          "id": "happy",
          "name": "Happy Engineering",
          "url": "https://happy.engineering/",
          "description": "开源统一的 AI 编码智能体编排桌面与移动应用，复用你已订阅的 Claude、Codex、Grok、Gemini 与 ACP 运行时。",
          "icon": "/icons/d51cb7a5488c0f70.png",
          "githubRepo": "slopus/happy",
          "features": [
            "多模型与 ACP 统一编排：将 Claude、Codex、Grok、Gemini（Antigravity）与 OpenCode 等自由分配给子智能体协作",
            "零额外加价复用订阅：直接使用已有 Claude、Codex、Grok 订阅与各自官方登录态，代码始终留在本地普通目录",
            "端到端加密移动端接力：提供 iOS 与 Android 原生 App，离开桌面后通过加密通道实时查看与接管会话",
            "原生多人协同操作：支持邀请同事或好友进入同一会话窗口，共同观摩并随时引导 Agent 执行（MIT 开源）"
          ]
        },
        {
          "id": "openwork",
          "name": "OpenWork",
          "url": "https://openworklabs.com",
          "description": "开源的 Claude Cowork 替代方案，将 AI 工作流、技能与 MCP 服务汇聚到可共享的桌面工作区。",
          "icon": "/icons/e7c40278d4e9a835.png",
          "githubRepo": "different-ai/openwork",
          "features": [
            "提供 macOS、Windows 和 Linux 桌面应用",
            "通过 MCP 复用技能、插件与已连接服务",
            "支持团队工作区、能力发布和组织权限管理"
          ]
        },
        {
          "id": "jcode",
          "name": "jcode",
          "url": "https://jcode.sh",
          "description": "用 Rust 构建的高性能低内存 Agent Harness，面向多会话编码工作流优化。",
          "icon": "/icons/20ce9627fe5b916b.jpg",
          "githubRepo": "1jehuang/jcode",
          "features": [
            "以极低内存占用运行多会话 Agent 工作流",
            "支持 Claude、OpenAI 等模型与 MCP 扩展",
            "提供终端/TUI 使用方式，并覆盖 macOS、Linux、Windows"
          ]
        },
        {
          "id": "agency-agents-zh",
          "name": "Agency Agents 中文版",
          "url": "https://github.com/jnMetaCode/agency-agents-zh",
          "description": "面向 20 种 AI 编程工具的中文专家角色库，提供覆盖工程、设计、营销、金融等领域的即插即用智能体定义与工作流程。",
          "icon": "/icons/f8ca1eff3db6732e.jpg",
          "githubRepo": "jnMetaCode/agency-agents-zh",
          "features": [
            "提供数百个具备专业人设、流程和交付物的 AI 专家角色",
            "覆盖工程、设计、营销、产品、金融、法务、GIS 等多个部门与行业场景",
            "支持 Claude Code、Cursor、Copilot、OpenClaw、Codex 等多种工具格式",
            "附带转换与安装脚本，可与 Agency Orchestrator 协作编排多位专家"
          ]
        },
        {
          "id": "opencodex",
          "name": "OpenCodex",
          "url": "https://opencodex.me/",
          "description": "为 Codex 与 Claude Code 接入多种模型的通用代理。",
          "icon": "/icons/f07664dca539e740.png",
          "githubRepo": "lidge-jun/opencodex",
          "features": [
            "兼容 Codex CLI、App 与 SDK",
            "支持 Claude、Gemini、DeepSeek、Ollama 等模型",
            "统一管理模型路由与供应商接口"
          ]
        },
        {
          "id": "rowboat",
          "name": "Rowboat",
          "url": "https://www.rowboatlabs.com/",
          "description": "支持多人协作的开源 AI 工作伙伴平台（YC S24），每个人拥有本地独立 Agent 与长期记忆，通过共享 Space 实现跨团队无缝协作。",
          "icon": "/icons/4feb6065b70a35f7.png",
          "githubRepo": "rowboatlabs/rowboat",
          "features": [
            "多人协同空间（Multiplayer Space）：每个人拥有独立上下文与工作区",
            "本地优先长期记忆：深度吸收邮件、会议、笔记与本地代码上下文",
            "在 Space 中输入 @rowboat 即可唤醒个人 Agent 带着个人上下文协同工作",
            "跨平台原生桌面应用：提供 macOS、Windows 与 Linux 客户端",
            "支持自带来模型密钥（BYOK），数据严格保留在个人设备中"
          ]
        },
        {
          "id": "paradev",
          "name": "Paradev",
          "url": "https://paradev.com",
          "description": "开源并行编码智能体工作区（原 Superset），在独立 Git worktree 中同时调度 Claude Code、Codex 与多种 CLI 智能体协作开发。",
          "icon": "/icons/74036f7ba451e023.png",
          "githubRepo": "ParadevAI/Paradev",
          "features": [
            "Worktree 隔离并行开发：每个编码任务独享隔离的 Git worktree、分支与终端会话，多 Agent 并行互不覆盖文件",
            "全主流 CLI 统一接入：支持 Claude Code、Codex、OpenCode、Gemini 与 Cursor Agent 等复用既有订阅并行运转",
            "内置审查与多端续跑：集成 Changes/Diff/PR 审查与浏览器预览面板，支持本地、云端后台及 iOS/Android 移动端查看",
            "Agent 互驱与开放自动化：内置 superset CLI、MCP Server 与 Skills，允许智能体编排调度应用与其他 Agent（暂未支持 Windows）"
          ]
        },
        {
          "id": "openbot",
          "name": "OpenBot",
          "url": "https://www.copilotkit.ai/openbot",
          "tag": "Bot",
          "description": "CopilotKit 开源的 AI 虚拟同事平台，为每个 Agent 分配独立沙箱环境（浏览器、文件与工具），具备全流程操作治理与可追溯审计。",
          "icon": "/icons/46ef8c58c7f406d7.png",
          "githubRepo": "CopilotKit/OpenBot",
          "features": [
            "专属虚拟电脑环境：为每个 AI 虚拟同事独立分配 Chromium 浏览器、隔离文件系统工作区与工具集",
            "全流程操作治理与事前决策：每次自动化动作前强制策略评估，事后完整写入可追溯审计记录",
            "广泛兼容 AG-UI 协议：无缝接入任意 AG-UI / LangGraph Agent，支持企业级 OAuth 与本地密钥加密存储",
            "开箱即用 Web 交互台：基于 React/Vite 与 Hono 构建，提供直观的同事列表、频道协同与多模型接入"
          ]
        },
        {
          "id": "trellis",
          "name": "Trellis",
          "url": "https://docs.trytrellis.app",
          "description": "面向生产环境与复杂任务的高性能 AI Agent Harness 框架，提供统一的执行运行时与工具调用评测体系。",
          "icon": "/icons/cd9c7264fa223b45.png",
          "githubRepo": "mindfold-ai/Trellis",
          "features": [
            "生产级 Agent 运行底座与执行 Harness",
            "支持标准化的工具调度、子任务拆解与上下文控制",
            "内置评测与观测指标，确保 Agent 复杂任务高保真落地"
          ]
        },
        {
          "id": "generic-agent",
          "name": "GenericAgent",
          "url": "https://github.com/lsdefine/GenericAgent",
          "description": "从约 3.3K 行种子代码持续生长技能树的自进化通用 Agent。",
          "icon": "/icons/cab67de1d0140696.jpg",
          "githubRepo": "lsdefine/GenericAgent",
          "features": [
            "以 9 个原子工具和精简 Agent Loop 驱动任务",
            "可操作浏览器、终端、文件系统、键鼠与屏幕",
            "通过 ADB 控制 Android 移动设备"
          ]
        },
        {
          "id": "openchamber",
          "name": "OpenChamber",
          "url": "https://openchamber.dev/",
          "description": "基于 OpenCode 的开源 Agentic Development Environment，覆盖桌面、Web/PWA、VS Code 与移动端。",
          "icon": "/icons/ab891995052d200b.png",
          "githubRepo": "openchamber/openchamber",
          "features": [
            "用 Session Goals、Multi-run 和 Fusion 管理多模型编码任务",
            "在内置 Preview 中把页面截图、样式、位置和浏览器错误交给 Agent",
            "支持 GitHub issue/PR 上下文、跨设备继续工作和定时任务"
          ]
        },
        {
          "id": "rakazo",
          "name": "Rakazo",
          "url": "https://rakazo.com",
          "description": "可自托管、支持持久记忆与多端访问的 AI Teammate 平台。",
          "icon": "/icons/ae8680c9651a8e80.jpg",
          "githubRepo": "elie222/rakazo",
          "features": [
            "为每个 AI Teammate 保留对话、记忆、例程与历史",
            "支持浏览器、终端、文件与图形桌面操作",
            "提供 Web、Electron 桌面与 Expo 移动端",
            "支持 Pi、Docker、E2B、Daytona 与 Box 等运行环境"
          ]
        },
        {
          "id": "bisheng",
          "name": "毕昇 BISHENG",
          "url": "http://www.bisheng.ai",
          "description": "【主攻企业场景】面向企业级下一代 AI 应用的开源大模型开发运维平台（LLM DevOps），主攻企业级 RAG、复杂业务流程编排与企业 Agent。",
          "icon": "/icons/8eccd936b6ef3245.png",
          "githubRepo": "dataelement/bisheng",
          "features": [
            "【主攻企业场景】专为企业复杂业务打造：提供企业级权限控制、组织管理、多租户隔离与审计可观测性",
            "高可用 GenAI 流程与 Agent 编排：以低代码/可视化画布自由串联大模型、工具、条件分支与多智能体",
            "企业级高质量知识库 RAG：深度结合高精度 OCR、多格式文档切分与混合检索，破解企业非结构化数据落地难题",
            "模型全生命周期 DevOps 治理：支持统一模型网关管理、模型评测、SFT 微调与私有化高可用集群部署"
          ]
        },
        {
          "id": "mika",
          "name": "Mika",
          "url": "https://mikaphone.com",
          "description": "（仅限 Android）端侧 Android 自主 AI 智能体，在隐藏后台虚拟屏幕自动操作手机应用与网页完成复杂任务，不打断用户日常使用手机。",
          "icon": "/icons/122695206a7a8b06.png",
          "githubRepo": "wangzan101/Mika",
          "tag": "仅限Android",
          "features": [
            "（仅限 Android 11+）后台虚拟屏幕执行：在独立隐藏虚拟屏上自动点击、滚动与输入，用户前屏可照常正常使用手机",
            "一句话跨 App 全自动办事：覆盖微信阅读群聊、电商比价加购、网页检索与生活服务等复杂跨应用任务流",
            "无障碍与视觉多模态驱动：基于 Kotlin 与 Jetpack Compose 原生构建，结合端侧能力感知界面控件完成闭环操作",
            "Apache-2.0 开源移动智能体：纯 Android 手机端运行交付，提供官方签名 APK 安装包开箱体验"
          ]
        },
        {
          "id": "omnigent",
          "name": "Omnigent",
          "url": "https://omnigent.ai",
          "description": "面向 Claude Code、Codex、Cursor、Pi 等 Agent 的开源元框架，可统一编排、治理并切换运行时。",
          "icon": "/icons/b83b2effc8a0cf80.png",
          "githubRepo": "omnigent-ai/omnigent",
          "features": [
            "在同一编排层组合 Claude Code、Codex、Cursor、Pi 与自定义 Agent",
            "支持策略审批、权限治理、沙箱与云端执行环境",
            "可从终端、浏览器、手机和桌面端实时协作"
          ]
        },
        {
          "id": "cindy",
          "name": "Cindy",
          "url": "https://cindy.app",
          "description": "开箱即用、覆盖桌面与移动端的开源个人 AI Agent。",
          "icon": "/icons/cf28b33bcf9b489e.jpg",
          "githubRepo": "makecindy/cindy",
          "features": [
            "无需复杂配置即可开始执行任务",
            "支持桌面与移动设备协同使用",
            "兼容 Claude Code、Codex 等能力"
          ]
        },
        {
          "id": "superplane",
          "name": "Superplane",
          "url": "https://superplane.com",
          "description": "【突出企业工程自动化控制中心】面向企业级一次性工程（One-shot Engineering）的自动化控制中心，连接 AI 智能体、工具链与 CI/CD 流水线，实现复杂工程任务的高可靠编排。",
          "icon": "/icons/01f973a4cdad4c71.png",
          "githubRepo": "superplanehq/superplane",
          "features": [
            "【核心：企业工程自动化控制中心】企业级一次性工程工厂：为软件研发、运维发布与基础设施构建自动化管控中枢",
            "AI Agent 与工具链统一调度：协同调度各类编码 Agent、测试套件与自动化脚本执行全流程工程任务",
            "事件驱动工作流与安全审计：支持细粒度权限管控、审批流拦截、日志审计与端到端状态追踪",
            "开源可扩展与本地/云端部署：支持与 GitHub、GitLab、Slack、Kubernetes 等企业现有基建无缝集成"
          ]
        },
        {
          "id": "munder-difflin",
          "name": "Munder Difflin",
          "url": "https://munderdiffl.in",
          "description": "开源多智能体办公室编排工作台，支持在本地笔记本、隔离沙箱或任意环境中并发运行类 Claude Code / Codex 的 Coding Agent 团队，直接复用已有模型订阅。",
          "icon": "/icons/3e12930d620a695c.gif",
          "githubRepo": "HarnessMD/munder-difflin",
          "features": [
            "多 Agent 虚拟办公室编排：并发运行数十个类 Claude Code / Codex 的 Coding Agent 团队",
            "直接复用已有模型订阅：零额外中转开销，无缝兼容主流 LLM 订阅与本地自托管模型",
            "本地优先与沙箱隔离：支持全本地数据驻留，提供跨进程与沙箱环境的代码执行安全屏障",
            "面向复杂工程的全流程审查：一站式集中审阅所有并发 Agent 的改动、分支 Diff 与工作进度"
          ]
        },
        {
          "id": "terax-ai",
          "name": "Terax",
          "url": "https://terax.app",
          "description": "仅约 7MB、以终端为核心的 AI 原生开发工作区。",
          "icon": "/icons/b06ce40903bd6304.png",
          "githubRepo": "crynta/terax-ai",
          "features": [
            "轻量安装包与快速启动体验",
            "围绕终端组织 AI 开发任务",
            "支持 Windows、macOS 与 Linux"
          ]
        },
        {
          "id": "astron-agent",
          "name": "星辰 Astron Agent",
          "url": "https://astron.ai/",
          "description": "科大讯飞开源的企业级 Agentic 工作流开发平台，融合工作流编排、模型管理、AI 与 MCP 工具集成、RPA 自动化及团队协作，支持高可用部署与免费商用。",
          "icon": "/icons/442dbfa1af05bb31.jpg",
          "githubRepo": "iflytek/astron-agent",
          "features": [
            "企业级 Agentic 工作流：可视化编排多智能体工作流，统一管理模型、AI 与 MCP 工具及团队协作，Apache 2.0 许可可自由商用",
            "智能 RPA 跨系统自动化：原生集成 AstronRPA，可在流程中直接调用 RPA 节点，连接内外部业务系统，打通从决策到执行的闭环",
            "讯飞工具生态与灵活模型接入：集成讯飞开放平台大量即用 AI 能力与工具，并可通过 SkillHub 治理技能包；模型支持 API 快速接入或私有化 MaaS 集群部署",
            "开箱即用与高可用部署：Docker Compose 一键启动（默认 80 端口、无需改 .env），Helm / Kubernetes 部署规划中；已发布工作流可经 HTTP/SSE 被现有项目调用"
          ]
        },
        {
          "id": "thinkrail",
          "name": "ThinkRail",
          "url": "https://thinkrail.ai/",
          "description": "JetBrains 孵化的轻量 Pi Worktree IDE，将真实编辑器、终端与多会话 Agent 集成在一起。",
          "icon": "/icons/c73fbf3e25249261.png",
          "githubRepo": "JetBrains/thinkrail",
          "features": [
            "为每个 Git worktree 提供独立分支、目录和 Agent 上下文",
            "集成 Monaco 编辑器、Git Changes、终端和规格图查看器",
            "支持多个并发 Pi 会话，并提供桌面安装包与 CLI 浏览器界面"
          ]
        },
        {
          "id": "yuxi",
          "name": "语析 Yuxi",
          "url": "https://xerrors.github.io/Yuxi/",
          "description": "可私有部署的多租户企业智能体基座，统一 RAG 知识库、知识图谱、多智能体协作、Skills / MCP 与沙盒执行，并按部门与用户做权限治理。",
          "icon": "/icons/64c2d583c83fab97.png",
          "githubRepo": "xerrors/Yuxi",
          "features": [
            "企业知识库与知识图谱：自建 Milvus 知识库支持解析、分块、向量与关键词混合检索、重排与 RAG 评估，并可从文档块构建 Neo4j 知识图谱",
            "多智能体协作与沙盒交付：主智能体可将任务分给保留独立会话的子智能体，调用工具并在隔离沙盒中执行命令，成员可参与审批并在工作区预览、下载生成文件",
            "Skills 与 MCP 扩展：把工作方法写成 Skills，为智能体配置模型、知识库与工具并按成员或部门共享，外部助手也可通过知识库 MCP 在授权范围内检索资料",
            "多租户治理与系统接入：支持部门/用户管理、资源权限、模型供应商与凭据配置、用量看板监控，并提供 Agents API 与 CLI 嵌入现有业务系统"
          ]
        },
        {
          "id": "trueforge",
          "name": "TrueForge",
          "url": "https://trueforge.dev",
          "description": "TrueFoundry 开源 Agent Harness：把 LLM 变成可用 Agent 的运行时层，内置模型调用、MCP 工具、Skills、沙箱、审批与上下文管理，并提供聊天 UI、HTTP API 与 SDK。",
          "icon": "/icons/419feeeec723405e.png",
          "githubRepo": "truefoundry/trueforge",
          "features": [
            "开箱即用的 Agent 执行循环：处理模型调用、流式输出、会话持久化、MCP 工具（含 OAuth）、Skills 与沙箱，支持 OpenAI、Anthropic、Gemini 及任意 OpenAI 兼容端点",
            "沙箱即工具与人工检查点：按需拉起隔离的代码与文件执行环境（如 Daytona），支持工具审批、向用户提问以及对话内 Generative UI",
            "上下文工程：子 Agent、延迟工具加载、Code Mode、大结果卸载与上下文压缩，在保证质量的同时控制成本",
            "三种接入方式与双模式部署：自带聊天 UI 与可嵌入 UI SDK、HTTP API + TypeScript SDK；本地单进程 SQLite 模式或 Postgres + Redis 的托管模式（Docker Compose / Helm / Railway）"
          ]
        },
        {
          "id": "oh-my-hermes",
          "name": "oh-my-hermes",
          "url": "https://omher.app",
          "description": "Hermes Agent 的一站式多智能体操作层套件，提供 /dag-ulw 有向无环图并行编排、通道智能模型路由、100+ 专家技能与可信长期记忆。",
          "icon": "/icons/14607f1dc1b65ab8.png",
          "githubRepo": "rlaope/oh-my-hermes",
          "features": [
            "有向无环图并行工程 (/dag-ulw)：将复杂目标拆分为相互独立的小任务图，多节点并行运行且执行前经严格验证门禁",
            "自适应多模型通道路由：每条工作通道按任务类别（ultrabrain、deep、quick 等）智能匹配模型与推理强度",
            "100+ 按需专家技能扩展：内置全栈工程、Rust、安全审计等专业技能库，路由器按需自动接入协同",
            "可信长期记忆与原生 TUI：提供带理由审计的记忆召回机制与可视化终端控制台，确保完成前必先有检验证据"
          ]
        },
        {
          "id": "loopx",
          "name": "LoopX",
          "url": "https://loopx-project.github.io/loopx/",
          "description": "面向长周期任务与个人 Agent 团队的本地优先控制平面，具备持久状态内核，让智能体持续自主推进工作。",
          "icon": "/icons/9d08d5dd0707841c.png",
          "githubRepo": "loopx-project/loopx",
          "features": [
            "长周期任务持久编排：跨会话保存目标、决策与证据链，实现无损任务交接与可恢复续跑",
            "本地优先持久状态内核：将任务状态与执行上下文留存在本地，减少人工介入与重复核对",
            "广泛兼容主流智能体运行时：统一适配 Codex、Claude Code、DeepSeek Harness 等多种 Agent Runtime",
            "团队协作与决策归属：支持多 Agent 分工明确的同行所有权与闭环工程执行（Loop Engineering）"
          ]
        },
        {
          "id": "openminis",
          "name": "OpenMinis",
          "url": "https://openminis.app",
          "description": "开源全平台 AI Agent 客户端应用，提供优雅的原生体验、多模型接入与自动化生产力工具。",
          "icon": "/icons/5d66347423758bb3.png",
          "githubRepo": "OpenMinis/OpenMinis",
          "features": [
            "原生跨平台支持：基于 Swift 打造精美高性能的原生交互体验，资源占用极低",
            "多模型与智能体接入：自由聚合前沿商业与开源模型，支持自定义 System Prompt 与角色设定",
            "完全自由且开源：零商业捆绑，个人数据纯本地存储，安全透明可自托管",
            "沉浸式对话与生产力流转：支持代码高亮渲染、上下文分支管理与快捷操作面板"
          ]
        },
        {
          "id": "openmuse",
          "name": "OpenMuse",
          "url": "https://github.com/CopilotKit/OpenMuse",
          "description": "基于 CopilotKit 与 AG-UI 构建的个人全能智能体，自带浏览器、终端与文件工作空间，跨设备持续运行。",
          "icon": "/icons/46ef8c58c7f406d7.png",
          "githubRepo": "CopilotKit/OpenMuse",
          "features": [
            "全功能环境集成：内置浏览器自动化、交互式终端与本地文件读写环境，支持自主浏览与操作",
            "跨平台多端覆盖：基于 CopilotKit React Native 构建，无缝运行于 iOS、Android 及 Web 桌面端",
            "任务持续推进与规划追踪：设定目标后自动制定方案并逐步执行动作，支持人工审查与长效运转",
            "高兼容性架构：兼容多种主流 Agent Harness 与 LLM 驱动，便于自托管与功能定制"
          ]
        },
        {
          "id": "kun",
          "name": "Kun",
          "url": "https://www.kun-agent.com",
          "description": "覆盖编程、写作、设计、研究和自动化的本地优先 Agent 工作区。",
          "icon": "/icons/3f936bfb023d3c11.png",
          "githubRepo": "KunAgent/Kun",
          "features": [
            "统一处理编码、写作、设计与研究任务",
            "桌面 GUI 与 TUI 共用同一运行时",
            "支持 MCP、多 Agent 和本地优先数据"
          ]
        },
        {
          "id": "openagent",
          "name": "OpenAgent",
          "url": "https://www.openagentai.org/",
          "description": "使用 Go 编写、以单文件二进制直接运行的个人 AI Agent。",
          "icon": "/icons/db3d4a794ab9470b.png",
          "githubRepo": "the-open-agent/openagent",
          "features": [
            "Go 后端编译为无运行时依赖的单文件二进制",
            "结合 RAG 与知识库增强回答",
            "支持电脑操作、浏览器操作和编码任务",
            "提供 MCP 与多智能体扩展能力"
          ]
        },
        {
          "id": "wigolo",
          "name": "wigolo",
          "url": "https://github.com/KnockOutEZ/wigolo",
          "description": "面向 AI Agent 的本地优先 Web 智能检索与采集引擎，零 Key 零云端依赖，支持 Search、Crawl、Extract 与 MCP 服务。",
          "icon": "/icons/9db9a265e73f96a6.png",
          "githubRepo": "KnockOutEZ/wigolo",
          "features": [
            "本地优先架构：零 API Key、零云端依赖、无计费账单，所有数据缓存留存在本地 ~/.wigolo/",
            "全功能 Web 智能套件：集成 Search、Fetch、Crawl、Extract、Find-Similar 与自主 Research 循环",
            "多客户端即插即用：原生支持 Claude Code、Cursor、Codex、Gemini CLI、Antigravity 与 VS Code",
            "高扩展集成：支持标准 MCP Server、REST API、LangChain、CrewAI 与 TypeScript SDK"
          ]
        },
        {
          "id": "monkeycode",
          "name": "MonkeyCode",
          "url": "https://monkeycode-ai.com/",
          "description": "长亭科技开源的企业级 AI 编程开发平台，专为研发团队打造，集成云端开发沙箱、全生命周期需求任务管理、多模型接入与端到端协同验证。",
          "icon": "/icons/b04c2e6bbfcd614f.png",
          "githubRepo": "chaitin/MonkeyCode",
          "features": [
            "面向团队的企业级 AI 开发平台：内置开发环境、模型管理、需求管理与 AI 任务调度，摆脱散装拼凑",
            "真实云端沙箱环境：不依赖本地开发机，每个任务分配独立容器沙箱，云端完成代码编写、编译、测试与预览",
            "广泛适配主流与国产模型：接入 DeepSeek、Qwen、GLM、Kimi、Claude 等模型，支持按任务场景智能路由",
            "私有化内网部署与多端协同：支持企业私有化安全离线部署，数据纯本地驻留，深度适配 PC 与移动端"
          ]
        },
        {
          "id": "switch",
          "name": "Switch",
          "url": "https://www.switchagents.ai",
          "tag": "Bot",
          "description": "开源 AI 团队协作与多智能体编排平台，让 Claude Code、Codex 等现有 Agent 加入 Slack、Teams、Discord、Telegram 等协作频道。",
          "icon": "/icons/5e230df69fd35352.png",
          "githubRepo": "sandbox-quantum/switch",
          "features": [
            "把团队聊天频道转为人与 AI Agent 共享上下文的协作空间",
            "接入 Claude Code、Codex、Cursor、OpenCode 等 Agent 与任意模型，不绑定单一供应商",
            "支持 Slack、Microsoft Teams、Discord、Telegram、Mattermost 等渠道及 GitHub、Jira、Notion 等连接器",
            "可自行托管服务端，或使用 Switch Cloud；包含权限控制、成本报告与治理能力"
          ]
        },
        {
          "id": "nanomuse",
          "name": "nanoMuse",
          "url": "https://nanomuse.cn/",
          "description": "开源的个人 Agent，跑在你自己拥有的每台设备上：手机、电脑与浏览器共用一个账号，会动手做事、App 关掉也在跑、记得你，并在不可撤销的操作前停下来问你。",
          "icon": "/icons/c0d5675ad6b5b514.png",
          "githubRepo": "nano-muse/nanoMuse",
          "features": [
            "全设备同一个 Agent：Android（arm64 APK）、iPhone / iPad（TestFlight）、Windows / macOS / Linux 桌面与浏览器演示版共用一个账号、同一份对话；在手机上说的话可以指定到 PC 上执行，消息开头写 @Mac … 即把任务派到那台机器，批准请求回到你手里这台",
            "真的会动手：手机端在 APK 内以 proot 跑 Alpine Linux 与 shell、浏览器、MCP，桌面端是 DeepSeek Harness 加 Python 运行时；开启 Hands 后以屏幕为「手」，先走 API、再用截图操作手机 App 与电脑窗口，凡是从来没开放过 API 的地方也能碰",
            "不可撤销前先停一下：删除、发送、付款之前会拦一次，可只放行这一次、本会话或永远；密码与验证码始终由你自己输入，登录和 CAPTCHA 交回给你，点「完成」再继续（iOS 受系统限制不开放屏幕接管）",
            "App 关掉也在跑：按日程检查目标、在应用关闭时执行例行任务、每天早上生成一份为你写好的资讯流；它是什么、知道你的什么、什么时候醒来都是可读可改的 Markdown 文件，也能常驻飞书、钉钉、企业微信和 Telegram 回话",
            "模型与自托管都归你：社区 relay 送一段免费额度，也可填自己在 31 家服务商的 key（百炼、OpenRouter、OpenAI、Gemini、DeepSeek 等）或直接用已付费的 ChatGPT / Claude / Kimi；relay 能一条命令跑在自己的 VPS 上，GPL-3.0-or-later 且完全不依赖厂商云"
          ]
        },
        {
          "id": "openbitfun",
          "name": "OpenBitFun (原 BitFun)",
          "url": "https://openbitfun.com",
          "description": "高度可定制的开源 Agent 工作台，融合 Rust 高性能运行时与桌面客户端，提供 4 种 Agent Harness 模式与跨设备远程控制。",
          "icon": "/icons/064a09a8b777d0d1.png",
          "githubRepo": "GCWing/OpenBitFun",
          "features": [
            "提供四种一流 Agent Harness 模式（极简、标准、极致与创造），任务自主推进直到完成",
            "基于 Rust 构建高性能 Agent 运行时，兼具专业代码智能体深度与通用知识工作能力",
            "支持跨设备远程控制与协同，任务在桌面、手机与浏览器之间顺畅接续",
            "从 Mini App 插件市场到核心源码全方位可定制"
          ]
        },
        {
          "id": "codeg",
          "name": "CodeG",
          "url": "https://docs.codeg.app",
          "description": "聚合多种编码 Agent 会话的协作式多智能体工作区。",
          "icon": "/icons/a0eef065224b27c0.jpg",
          "githubRepo": "xintaofei/codeg",
          "features": [
            "聚合 Claude Code、Codex、Pi 等会话",
            "支持多 Agent 协作与 Git worktree",
            "提供桌面端、自托管服务与 Docker 部署"
          ]
        },
        {
          "id": "codex-host",
          "name": "CodexHost",
          "url": "https://chost.dev",
          "description": "把 Codex、Claude Code 和 Pi 等编程助手放进同一个工作台，支持群聊分工、并行编程和跨机器协作。",
          "icon": "/icons/0291e677d82afd07.png",
          "githubRepo": "BytePioneer-AI/codex-host",
          "features": [
            "可独立运行桌面应用，也可以给官方 Codex Desktop 添加协作功能",
            "在群聊中为不同助手分配角色，用 @ 指定下一位接手任务的助手",
            "将独立任务分给多个子会话并行执行，结果自动汇总到原会话",
            "在不同编程助手之间移交对话上下文，继续处理同一个任务",
            "连接多台电脑，在桌面、网页或手机上查看执行进度并审批命令"
          ]
        },
        {
          "id": "desktop-cc-gui",
          "name": "MossX",
          "url": "https://www.mossx.ai/download",
          "description": "把 Claude Code、Codex、Gemini 等引擎放进同一桌面客户端。",
          "icon": "/icons/f82ae086f7153f8d.jpg",
          "githubRepo": "zhukunpenglinyutong/desktop-cc-gui",
          "features": [
            "统一接入多种 AI 编程引擎",
            "基于 Tauri 提供跨平台桌面体验",
            "支持 DeepSeek Harness 等扩展生态"
          ]
        },
        {
          "id": "monocode",
          "name": "MonoCode",
          "url": "https://usemono.dev",
          "description": "面向主流 Coding Agent 的桌面图形界面，在同一窗口管理会话、代码差异、终端与编辑器。",
          "icon": "/icons/a4a26547e71c68fd.jpg",
          "githubRepo": "hardbeat920/monocode",
          "features": [
            "兼容 Claude Code、Codex、Cursor、OpenCode、Pi、OMP 与 fx",
            "将标签页作为独立会话，并集中展示对话、diff、终端和代码编辑器",
            "直接复用用户已有的 Agent 登录与订阅，不额外销售模型 Token"
          ]
        },
        {
          "id": "agents-anywhere",
          "name": "Agents Anywhere",
          "url": "https://www.agents-anywhere.com",
          "description": "跨设备开源 AI Agent 工作台，连接 Codex、Claude Code 与 DeepSeek Harness，支持在桌面、手机（iOS/Android）与 Web 端随时随地管理 Agent 会话、文件与终端。",
          "icon": "/icons/1ee328dd0905bdfb.png",
          "githubRepo": "anywhere-labs/Agents-Anywhere",
          "features": [
            "跨设备多端协同接力：在 Mac/Windows/Linux 上运行 Agent，用手机（iOS/Android）或 Web 随时随地查看与操控",
            "多 Agent 广泛兼容：深度接入 Codex、Claude Code 与 DeepSeek Harness，支持会话漫游与工作区管理",
            "实时交互与权限审批：实时查看执行上下文、一键回复用户确认与权限请求（Permission Prompts），调度文件与终端",
            "开源自托管支持：提供 Connector CLI、官方 Web 云端与完整 Docker 自托管部署方案，采用安全 MeshCall 通信"
          ]
        },
        {
          "id": "letta-code",
          "name": "Letta Code",
          "url": "https://www.letta.com/agent",
          "description": "由 MemGPT 原班团队打造的具身状态化编码 Agent，以革命性的持续长期记忆（Memory Blocks & MemFS）为核心，支持随交互自我进化与跨端长效记忆留存。",
          "icon": "/icons/51d2456483cf818d.png",
          "githubRepo": "letta-ai/letta-code",
          "features": [
            "【核心长期记忆架构】源自 MemGPT 与 sleep-time compute 论文研究，通过 Memory Blocks 允许 Agent 程序化自主重写长期上下文与系统提示词",
            "【MemFS Git级记忆追踪与梦境整理】所有长期记忆通过 Git 分布式同步（MemFS），支持 /sleeptime 周期性“做梦”整理经验并自主沉淀为技能",
            "【跨端记忆漫游与多端协同】同一 Agent 的记忆与状态可在 CLI、桌面端（Win/Mac/Linux）、Web (chat.letta.com) 以及 Slack/Telegram/Discord 间实时无缝漫游",
            "【自配置与多智能体系统】支持子 Agent 后台调用、权限精细化治理与全局/项目级 Skill 挂载"
          ]
        },
        {
          "id": "sourcebot",
          "name": "Sourcebot",
          "url": "https://sourcebot.dev",
          "tag": "Bot",
          "description": "开源自托管的代码智能与搜索平台，专为开发者与 AI Agent 理解、检索海量代码库打造，提供极速代码搜索与上下文导航能力。",
          "icon": "/icons/d25d914b01923728.png",
          "githubRepo": "sourcebot-dev/sourcebot",
          "features": [
            "【Bot 机器人】专为 AI Agent 与人类工程师设计的代码智能与上下文检索机器人",
            "自托管私有化运行：在本地或私有基础设施快速部署，秒级索引多仓库代码",
            "Agent 语义上下文引擎：提供代码符号定义、调用链与语义导航，无缝对接各类 Coding Agent",
            "多仓库极速正则检索与结构化代码浏览体验"
          ]
        },
        {
          "id": "zeron",
          "name": "Zeron",
          "url": "https://zeron.sh",
          "description": "基于 Rust 与 GPUI 构建的本地优先编码智能体控制中心，统一调度 Claude Code、Codex、Cursor 等主流 Agent，支持实时 Git 分支 Diff 追踪与多设备远程协同。",
          "icon": "/icons/790198b581280608.png",
          "githubRepo": "zeronsh/zeron",
          "features": [
            "统一控制主流编码智能体：无缝调度 Claude Code、Codex、Cursor、Devin 等多种 Agent",
            "本地优先与零云端依赖：默认纯本地运行与存储，守护代码资产隐私",
            "基于 Rust + GPUI 的极致性能：秒级启动与流畅响应，内置实时分支 Diff 差异审查侧边栏",
            "可选多设备加密协同：支持本地笔记本与云端常开 VPS 间的工作区漫游与接力控制"
          ]
        },
        {
          "id": "eta",
          "name": "Eta",
          "url": "https://github.com/Mangi-11/Eta",
          "description": "开源 Android 系统级 AI Agent，突破应用沙盒限制，让大模型直接访问底层 API、屏幕感知、终端与本地数据，实现系统级自主任务流。",
          "icon": "/icons/bbba77219e584cd4.jpg",
          "githubRepo": "Mangi-11/Eta",
          "features": [
            "系统级底层打通：依托系统级权限越过常规应用沙盒，让 AI 能够直接调用系统底层服务与 API",
            "屏幕感知与智能交互：具备全局屏幕感知、圈选搜索与实时 UI 元素解析与操作能力",
            "内置终端与数据访问：支持本地 Shell 终端直接调用，安全访问设备存储与通知流",
            "适配主流深度定制系统：原生兼容 HyperOS、ColorOS 与各类 AOSP 扩展，运行高效省电"
          ]
        },
        {
          "id": "aipyapp",
          "name": "AiPy",
          "url": "https://aipy.app",
          "description": "让模型直接编写并执行 Python，以任务结果为导向完成真实环境操作的 Agent。",
          "icon": "/icons/df8cabe36b769878.jpg",
          "githubRepo": "knownsec/aipyapp",
          "features": [
            "将任务拆解为计划、代码、执行与反馈闭环",
            "直接调用 Python API 与生态包完成复杂操作",
            "提供任务模式和 Python 模式两种使用方式"
          ]
        },
        {
          "id": "kettu",
          "name": "Kettu",
          "url": "https://www.kettu.sh",
          "description": "高颜值多编码 Agent 原生桌面工作台，将 Claude Code、Codex、OpenCode、Pi 等 48 款智能体收进同一窗口并支持手机与网页接力。",
          "icon": "/icons/4070f33006df0df8.png",
          "githubRepo": "KettuAI/Kettu",
          "features": [
            "48 款编码 Agent 统一接入：支持 Claude Code、Codex、OpenCode、Pi、Gemini CLI 与 ACP 协议智能体在单窗口并排运行",
            "无账号零门槛本地启动：局域网与本机全部能力免登录开箱即用，搭配自建 Relay 实现端到端加密的异地远程控制",
            "精细化交互与 Diff 审批：提供语法高亮文件差异一键审批、结构化多步确认卡片与原生工作区视图",
            "全六端设备覆盖：覆盖 macOS（苹果签名公证）、Windows、Linux、原生 SwiftUI iOS/iPadOS、Android 与 Web 客户端"
          ]
        },
        {
          "id": "echobird",
          "name": "EchoBird",
          "url": "https://Echobird.ai",
          "description": "一键安装并切换主流 AI 编码 CLI 与桌面 Agent。",
          "icon": "/icons/5a47b5faae3e09ca.jpg",
          "githubRepo": "edison7009/EchoBird",
          "features": [
            "一键安装 Claude Code、Codex、OpenCode 等工具",
            "集中切换模型与命令行 Agent",
            "覆盖 OpenClaw、Pi 与 DeepSeek Harness 生态"
          ]
        },
        {
          "id": "openocta",
          "name": "OpenOcta",
          "url": "http://www.openocta.com",
          "description": "面向 DevOps、DBA 与 SRE 场景的开源桌面 AIOps Agent。",
          "icon": "/icons/400a306ad6bc15d6.png",
          "githubRepo": "openocta/openocta",
          "features": [
            "通过 Agent 辅助 DevOps、DBOps 与 SRE 工作",
            "集成 SSH、终端与文件传输能力",
            "提供 Windows 与 macOS 桌面应用"
          ]
        },
        {
          "id": "moltis",
          "name": "Moltis",
          "url": "https://www.moltis.org",
          "tag": "Claw",
          "description": "用 Rust 写的安全持久化个人 Agent 服务器：单个二进制自带沙箱执行、多模型接入、语音与长期记忆，并通过 Telegram、WhatsApp、Slack 等十余个渠道随叫随到，数据留在自己的机器上。",
          "icon": "/icons/eb29c2432160b2fa.png",
          "githubRepo": "moltis-org/moltis",
          "features": [
            "单二进制 Rust 服务：59 个 workspace crate 编译成约 27 万行 Rust 的一个可执行文件，同时提供 Web UI、TUI 与原生桌面客户端，不依赖 Node 或 Python 运行时",
            "沙箱与凭证隔离：Docker、Podman、Apple Container 与 WASM 四类执行后端按会话隔离，密码、Passkey（WebAuthn）与 API Key 三重认证，密钥存进 XChaCha20-Poly1305 加密库",
            "多渠道常驻对话：Telegram、WhatsApp、Signal、Discord、Slack、Microsoft Teams、Matrix、Nostr 等网关集中在一个进程，配 8 种 TTS 与 7 种 STT 做语音进出",
            "记忆与会话延续：SQLite 加向量与全文混合检索，按 Agent 划分记忆工作区，会话自动压缩并支持跨会话回忆，上下文文件写入前先做安全扫描",
            "可迁移可扩展：支持从 OpenClaw 导入既有配置，具备 MCP（stdio 与 HTTP/SSE）、Skills 体系与 15 类生命周期 Hook，另有 Android 与 iOS 客户端"
          ]
        },
        {
          "id": "pinvou-agent",
          "name": "Pinvou Agent",
          "url": "https://pinvou.com/",
          "description": "面向工具、文件、知识和工作流交付的本地优先桌面 Agent。",
          "icon": "/icons/5806d0e723d0adc0.png",
          "githubRepo": "Pinvou/pinvou-agent",
          "features": [
            "围绕工具、文件与知识组织 Agent 工作",
            "通过工作流生成可直接使用的交付成果",
            "采用 Rust 与 Tauri 构建本地优先桌面体验"
          ]
        },
        {
          "id": "memoh",
          "name": "Memoh",
          "url": "https://memoh.ai",
          "description": "开源多智能体托管平台，为每个 Agent 分配独立云端电脑（桌面、网络、浏览器与长期记忆），全天候 7x24 小时自主运行不停歇。",
          "icon": "/icons/06c2073bc7e7c553.png",
          "githubRepo": "felinics/Memoh",
          "features": [
            "为每个 Agent 提供独立云端电脑（Workspace），配备文件系统、浏览器与桌面环境",
            "7x24 小时全天候在后台运行，合上笔记本或离线也能自主执行长周期任务",
            "支持托管自建 Coding Agent，包括 Claude Code、Codex 等多种运行时",
            "支持 Telegram、Discord、飞书、微信与 WebUI 等多渠道随时交互唤醒",
            "支持跨会话、跨平台的结构化长期记忆管理与自带来模型密钥（BYOK）"
          ]
        },
        {
          "id": "codenomad",
          "name": "CodeNomad",
          "url": "https://codenomad.neuralnomadsai.org/",
          "description": "用 Rust 原生打造的 OpenCode 桌面、Web 与移动工作台，基于 Rune UI 框架，一套代码覆盖 Windows、macOS、Linux、WebAssembly 浏览器、Android 与 iOS。",
          "icon": "/icons/bec52dd09145a5b6.png",
          "githubRepo": "NeuralNomadsAI/CodeNomad",
          "features": [
            "原生 Rust + Rune 架构：GPU 加速界面与独立 codenomad-rs 后端，无 Electron / Node.js 运行时开销，启动快、内存占用低，也可单独部署服务端供多端连接",
            "多后端统一工作区：同一窗口的标签页中并排打开本地项目与任意配对远程服务器上的仓库，支持直连 HTTPS 或 OpenTunnel 中继远程控制，无需开放入站端口",
            "Recursive Missions 任务树：把长周期工作委派给无头、带依赖关系的任务树，由协调器与子任务驱动原生 OpenCode 会话，支持多种 playbook、定时与事件触发",
            "会话与扩展生态：会话族浏览、分叉与全历史搜索、Git worktree 管理、内嵌浏览器预览与代理自动化、语音输入与实时对话，以及沙箱化面板扩展与 SideCars"
          ]
        },
        {
          "id": "multi-agent-account-manager",
          "name": "叠号",
          "url": "https://diehao.ldjx7.qzz.io",
          "tag": "Bot",
          "description": "跨平台 AI 助手工作台，支持多账号隔离，能让不同平台的 Agent 在同一个群聊里分工、讨论和评审。",
          "icon": "/icons/ec1a7958e510c4a9.png",
          "githubRepo": "ldjx7/multi-agent-account-manager",
          "features": [
            "多账号管理：分别查看 Muse、Hark、Cue、ChatGPT 和豆包等服务的会话与剩余额度",
            "群聊协作：让多个 Agent 并行讨论、接力完成任务，或指定一名成员分派任务并汇总结果",
            "桌面工具：在授权范围内操作浏览器、读写文件，也能通过 MCP 接入外部工具",
            "跨端同步：在 Windows、macOS、Android 和 iOS 之间同步聊天与笔记"
          ]
        },
        {
          "id": "deva",
          "name": "Deva",
          "url": "https://github.com/sqfcyily/deva",
          "description": "本地优先的桌面 AI Agent 协作工作台，以对话为入口组织角色与成员，让多智能体并行完成调研、开发和交付。",
          "icon": "/icons/2f6283c0baee72c1.jpg",
          "githubRepo": "sqfcyily/deva",
          "features": [
            "本地优先的桌面 AI Agent，角色、任务、技能、MCP 与工作区均可通过对话管理",
            "按需组建协作成员并行处理任务，成员独立工作后由主 Agent 汇总交付",
            "支持模型配置、定时任务、子智能体、项目记忆与 Git 工作流",
            "提供 Windows、macOS、Linux 桌面版本，数据保存在本机"
          ]
        },
        {
          "id": "waku-agent",
          "name": "Waku Agent",
          "url": "https://github.com/ShenSeanChen/waku-agent",
          "description": "本地优先、代码清晰可控，集 Agent 循环、记忆与评估于一体的个人 AI 框架。",
          "icon": "/icons/a7fe57dabc60eb03.png",
          "githubRepo": "ShenSeanChen/waku-agent",
          "features": [
            "内置可读、可扩展的 Agent Loop",
            "结合 SQLite 管理本地记忆与运行状态",
            "提供评估机制，便于持续验证 Agent 行为"
          ]
        },
        {
          "id": "synara",
          "name": "Synara",
          "url": "https://trysynara.com",
          "description": "本地优先的 AI 编码智能体图形化工作空间，支持跨模型任务交接、隔离 Worktree 并行与双向 MCP 协议。",
          "icon": "/icons/956af2aa2e600f52.jpg",
          "githubRepo": "Emanuele-web04/synara",
          "features": [
            "跨 Provider 无缝交接：在 Claude Code、Codex 等不同 AI 模型之间无缝移交编码任务并完整保留项目上下文",
            "独立 Git Worktree 并行开发：为每个并发 Agent 任务提供物理隔离的工作区，彻底杜绝文件冲突",
            "双向原生 MCP 支持：支持内部 Agent 挂载外部 MCP 工具，同时开放 MCP 接口供外部系统控制 Synara",
            "本地优先桌面架构：覆盖 Windows、macOS 与 Linux，在本地完整掌控所有执行会话、终端与浏览器预览"
          ]
        },
        {
          "id": "liveagent",
          "name": "LiveAgent",
          "url": "https://github.com/Stack-Cairn/LiveAgent",
          "description": "可通过 WebUI 访问并自由定制扩展的 AI Agent 桌面客户端。",
          "icon": "/icons/654da1924738f529.png",
          "githubRepo": "Stack-Cairn/LiveAgent",
          "features": [
            "同时提供桌面客户端与 WebUI 访问",
            "兼容多种编码及通用 Agent",
            "支持 MCP、技能与界面扩展"
          ]
        },
        {
          "id": "skales",
          "name": "Skales",
          "url": "https://skales.app",
          "description": "本地优先的跨平台桌面 AI Agent，无需 Docker 或终端配置即可自主执行多步骤目标任务。",
          "icon": "/icons/89af43be5f65f05a.png",
          "githubRepo": "skalesapp/skales",
          "features": [
            "开箱即用的跨平台桌面客户端，覆盖 Windows、macOS 与 Linux 等环境",
            "自主任务执行与自动化：支持浏览器自动化、日程邮件管理与周期性自主任务",
            "本地优先与 BYOK：对话与记忆完全保存在本地，支持接入 15+ 主流大模型及 Ollama 本地模型",
            "Agent2Agent 与团队协同：支持双桌面配对、多 Agent 组织协作、编码模式与技能扩展（SKILL.md）"
          ]
        },
        {
          "id": "llm-space",
          "name": "LLM Space",
          "url": "https://deer-flow.github.io/llm-space/",
          "description": "用于构建、检查、回放和评估 Agent 的本地优先实验室。",
          "icon": "/icons/78c9467e23dad8c2.png",
          "githubRepo": "deer-flow/llm-space",
          "features": [
            "快速验证 Agent 构想与工作流",
            "逐步检查 Harness 调用并回放失败",
            "评估 Agent 表现并支持云端托管"
          ]
        },
        {
          "id": "omnibot",
          "name": "OmniBot (小万)",
          "url": "https://omnibot.omnimind.com.cn",
          "description": "开源移动端与手机端全能 AI 智能体（小万），支持手机端操作终端、执行自动化技能并深度融入 Android 系统完成广泛任务。",
          "icon": "/icons/2b5b9d1c13db03ac.jpg",
          "githubRepo": "omnimind-ai/OmniBot",
          "features": [
            "全能移动端 AI 代理：专为手机移动端打造的终端交互与系统自动化个人智能体",
            "终端与系统级操作能力：内置 Alpine Linux 终端沙箱，支持执行复杂脚本与命令行任务",
            "跨 App 手机屏幕自动化：结合视觉识别与无障碍服务自主完成 Android 应用流转与任务操作",
            "端侧优先与扩展技能：支持接入各类 Skills 与自动化工作流，带来随身携带的智能体体验"
          ]
        },
        {
          "id": "traycer",
          "name": "Traycer",
          "url": "https://traycer.ai",
          "description": "开源 AI 智能体编排应用：接入已有编码 Agent 订阅，在同一工作区并行运行多个 Agent，统一共享上下文并支持 Agent 间通信、团队协作与跨设备同步。",
          "icon": "/icons/7832f9dcf8f60a45.png",
          "githubRepo": "traycerai/traycer",
          "features": [
            "自带 Agent 接入（BYOA）：直接连接已付费的编码 Agent 订阅，也可使用 Traycer 自有推理订阅，不锁定单一生态",
            "统一上下文与即时换模型：同一 Agent 内可随时切换不同提供商的模型，上下文窗口跨供应商无缝共享",
            "Agent 间自动通信：让多个 Agent 互相辩论架构、交叉评审代码，每个 Agent 均可被引用，可读取对话记录并投递消息",
            "团队协作与跨设备同步：可分享看板、实时协同编辑与工单指派；提供 macOS（Apple Silicon / Intel）、Linux（AppImage / deb / rpm）与 Windows（x64）客户端"
          ]
        },
        {
          "id": "nezha",
          "name": "Nezha",
          "url": "https://nezha.hanshutx.com/",
          "description": "面向 Agent 时代、可跨项目并行运行编码智能体的编辑器。",
          "icon": "/icons/d800b3b19934a0ae.jpg",
          "githubRepo": "hanshuaikang/nezha",
          "features": [
            "跨项目运行多个 Claude Code 与 Codex Agent",
            "集中管理并行编码会话",
            "提供面向 Agent 工作流的代码编辑体验"
          ]
        },
        {
          "id": "alook",
          "name": "Alook",
          "url": "https://alook.ai",
          "description": "让人类与多编码智能体共享同一协作房间的工作平台，赋予本地 Agent 跨房间持久化身份与主动记忆。",
          "icon": "/icons/11649edd3c9754f7.png",
          "githubRepo": "alookai/alook",
          "features": [
            "人机同室实时协作：邀请队友进入共享服务器、频道与私信房间，像联系同事一样直接 `@` 并指派本地编码 Agent",
            "跨房间持久化身份与记忆：为 Claude Code、Codex、OpenCode 等配置统一句柄、收件箱与持续推进的主动记忆",
            "本地优先与全端同步：Agent 核心与项目代码始终驻留本机，支持桌面客户端、Web 与移动端随时同步不掉线",
            "一键引导快速组网：通过 npx @alook/app onboard 快速检测本地运行时并接入房间（Apache-2.0 开源）"
          ]
        },
        {
          "id": "antumi",
          "name": "Antumi",
          "url": "https://github.com/flyhero/antumi",
          "description": "多 Agent 智能值班与协同桌面工作台，支持任务 Bug 自动排查、群聊 @ 答疑、多账号额度自动接力以及 12 种编码 Agent 混合委派。",
          "icon": "/icons/e3ca07cace59b47a.jpg",
          "githubRepo": "flyhero/antumi",
          "features": [
            "收件箱自动接手与回写：自动同步任务或 Bug 交由 Agent 排查并输出修复方案，支持飞书、Lark、钉钉与 Slack 群内 @ 只读答疑",
            "额度用完不断档：支持同平台多账号自动无缝切换继续原会话，或预约额度恢复后自动续跑与跨 Agent 无缝移交",
            "委派、团队与群聊三大协同模式：输入 @ 即可在独立 Worktree 委派代码审查或测试任务，结果自动回传主会话",
            "全平台桌面与移动端支持：内置 macOS、Windows、Linux 原生客户端及 Android 配套伴侣，直接复用本地 12 种已登录 Agent CLI"
          ]
        },
        {
          "id": "waku",
          "name": "Waku",
          "url": "https://waku.sh",
          "description": "由 egoist 打造的极速原生桌面应用，为 Claude Code、Codex、Pi 等所有 Coding Agent 提供统一工作台。",
          "icon": "/icons/6897572897a07f9f.jpg",
          "githubRepo": "egoist/waku",
          "features": [
            "自动感知与统一调度：自动识别本地安装的 Claude Code、Codex、Pi、Grok 等 Coding Agent CLI",
            "多项目与独立并发会话：在单一原生桌面界面中并行组织多任务与多 Agent 开发流",
            "会话实时干预与重定向：可在 Agent 执行过程中排队追问或动态调整执行策略",
            "Git 智能检查点回滚：结合会话上下文实现任务状态与代码变更的一键快速撤销"
          ]
        },
        {
          "id": "tty7",
          "name": "tty7",
          "url": "https://tty7.io",
          "description": "纯 Rust 构建的 GPU 加速终端工作台，融合持久化后台会话、原生 SSH 与面向 Coding Agent 的感知环境。",
          "icon": "/icons/cb6215e02cb2bcca.png",
          "githubRepo": "l0ng-ai/tty7",
          "features": [
            "GPU 硬件加速渲染：基于 Zed 的 gpui 渲染框架与 Alacritty VT 核心，带来丝滑流畅的高刷新率终端体验",
            "独立后台守护进程：终端窗格与会话独立于 GUI 进程运行，应用重启、机器重启后会话依然完整持久化",
            "原生 Coding Agent 感知与编排：自动识别 Claude Code 等编码智能体，提供分屏状态感知、通知与 Git 上下文",
            "原生 Rust SSH 与脚本控制：内置原生 SSH、SFTP 与端口转发，支持通过 CLI 编程驱动窗格与自动化交互"
          ]
        },
        {
          "id": "grok-app",
          "name": "Grok App",
          "url": "https://grok-app.com",
          "description": "围绕本地 Grok Build CLI 打造的开源跨平台桌面 Agent 工作台。",
          "icon": "/icons/61eb431538d96925.jpg",
          "githubRepo": "RongleCat/grok-app",
          "features": [
            "通过 ACP 协议运行 Grok Build 会话并精细控制工具权限",
            "整合多项目、Git worktree、代码编辑、差异审查与媒体预览",
            "支持多个并行会话、自动化任务和 MCP、技能及插件扩展",
            "可通过多种 IM 渠道和移动 Web 页面远程接管本地 Agent"
          ]
        },
        {
          "id": "neovate-code",
          "name": "Neovate Code",
          "url": "https://neovateai.dev/",
          "description": "专为软件研发打造的增强型编码智能体，支持交互式与无头 Headless 模式，自主生成代码、修复缺陷与编写单测。",
          "icon": "/icons/ec271aaf67419cb8.png",
          "githubRepo": "neovateai/neovate-code",
          "features": [
            "端到端代码生成与重构：基于项目全局上下文精准编写新功能代码、重构老旧逻辑并自动补全缺失实现",
            "自动化缺陷诊断与修复：自主分析错误堆栈、定位代码漏洞并实施修复与自动化回归验证",
            "交互式与 Headless 双模运行：既可在开发过程中人机协同交互，也可在 CI/CD 中以无头模式批量自动处理任务",
            "智能测试用例生成：根据业务逻辑自动推导边界条件并生成覆盖度高的单元测试代码"
          ]
        },
        {
          "id": "fastclaw",
          "name": "FastClaw",
          "url": "https://fastclaw.ai",
          "tag": "Claw",
          "description": "用于创建、运行和协同多个智能体的开放多 Agent 框架。",
          "icon": "/icons/b80b9e8024c16e6d.png",
          "githubRepo": "fastclaw-ai/fastclaw",
          "features": [
            "提供多 Agent 运行时与协同机制",
            "支持快速构建自定义 Agent",
            "以 Go 实现可部署的服务核心"
          ]
        },
        {
          "id": "opendroid",
          "name": "OpenDroid",
          "url": "https://yashab-cyber.github.io/opendroid/",
          "description": "开源 Android 端自主 AI 智能体，基于端侧与云端多模态大模型及无障碍屏幕自动化，具备任务自规划、环境感知与跨应用自主执行能力。",
          "icon": "/icons/119ce39cae0c9a91.jpg",
          "githubRepo": "yashab-cyber/opendroid",
          "features": [
            "自主目标与多步规划：将复杂自然语言指令自动拆解为有序步骤与依赖流，动态感知执行结果与自适应重试",
            "无障碍驱动的屏幕自动化：结合 Android 无障碍服务与视觉多模态，自主识别屏幕控件并完成点击、输入与流转",
            "端侧与云端模型无缝适配：支持本地轻量端侧模型（ONNX/端侧 LLM）以及云端大模型，数据可选择本地驻留",
            "习惯与自动化日常挖掘：自动识别用户的日常高频应用操作链路，支持一键转化为自动化 Routine 快捷指令"
          ]
        },
        {
          "id": "orbital",
          "name": "Orbital",
          "url": "https://orbital.top/",
          "description": "开源跨 Agent 项目上下文管家，让所有编码智能体在同一份项目上下文上工作，智能体额度耗尽可无缝切换由下一个 Agent 直接接手。",
          "icon": "/icons/303981301ca5e5c5.png",
          "githubRepo": "zqiren/Orbital",
          "features": [
            "会话无缝接力：当 Claude Code 或 Codex 额度耗尽时，一键切换智能体在原对话上下文继续执行",
            "项目级统一上下文管理：维护项目全局知识与决策沉淀，任何 Agent 的工作成果均向团队透明复用",
            "多编码 Agent 自由插拔：解耦项目与具体智能体实现，实现“上下文归你，Agent 可随时替换”",
            "提供 Windows 与 macOS 原生客户端，支持可视化上下文审计与记忆漫游"
          ]
        },
        {
          "id": "openmoss",
          "name": "OpenMOSS",
          "url": "https://github.com/uluckyXH/OpenMOSS",
          "description": "面向 OpenClaw 的自组织多智能体协作平台与 AI 公司操作系统，实现规划、执行、审查全链路零人工干预自主运转。",
          "icon": "/icons/f5a55347205ace15.jpg",
          "githubRepo": "uluckyXH/OpenMOSS",
          "features": [
            "自组织多智能体团队：岗位分工、自主派发与多角色协同作业",
            "研发全链路自闭环：覆盖任务拆解、编码实现、测试审查与日常巡检",
            "现代化技术栈：基于 Python FastAPI 后端与响应式 Vue 3 前端工作台",
            "内置健康巡检、异常自动恢复与多渠道即时消息通知"
          ]
        },
        {
          "id": "superhive",
          "name": "SuperHive",
          "url": "https://wangrongding.github.io/SuperHive/en/",
          "description": "开源多人多智能体共享协同房间（AGPL-3.0），支持 Codex、Claude Code、OpenCode、Antigravity 等本机 Agent 跨端入驻同一对话室分工协作。",
          "icon": "/icons/5fd56c46f8ffeaf1.png",
          "githubRepo": "wangrongding/SuperHive",
          "features": [
            "一室多 Agent 分工路由：通过 `@agent-name` 派发工作或设置主控 Agent 自动调度，支持子任务委派、进度看板与定时任务",
            "会话与权限严格留驻本地：公共消息在房间共享，但各 Agent 的源码文件、终端与读写权限始终保留在各自所属电脑",
            "飞书与个人微信移动协同：支持扫码接入飞书与个人微信，在手机上实时接收确认卡片与任务播报并切换房间指挥",
            "桌面开箱与云端自托管：提供 macOS（Apple Silicon）与 Windows 桌面应用，亦可部署到局域网、VPN 或 HTTPS 云主机"
          ]
        },
        {
          "id": "mainplane",
          "name": "Mainplane",
          "url": "https://github.com/mainplane-ai/mainplane",
          "description": "Go 语言编写的开源 Agent Harness 生态，以精简工具链连接多台主机与移动设备，提供终端 TUI 与跨端 Web 工作台。",
          "icon": "/icons/bc803e5783e6727f.png",
          "githubRepo": "mainplane-ai/mainplane",
          "features": [
            "自研轻量 Harness 运行环：使用 Go 语言实现模型循环与受控 Shell/文件工具，通过跨会话检索保持紧凑高效上下文",
            "多设备互联与随时接管：在主机部署 Server 后扫码即可从手机、桌面或浏览器随时接入各机器工作区",
            "终端 TUI 与全平台二进制：提供同源终端交互应用及 macOS、Linux 与 Windows 安装/服务组件",
            "模型供应商完全解耦：支持 Anthropic、OpenAI、Google 等自有 API，亦可复用 Claude 或 ChatGPT 订阅计划"
          ]
        },
        {
          "id": "agentspace",
          "name": "AgentSpace",
          "url": "https://hire-an-agent.online/",
          "description": "让人与多个 AI Agent 在同一空间组队协作的工作平台。",
          "icon": "/icons/b2e6405ce1a21dd9.jpg",
          "githubRepo": "HKUDS/AgentSpace",
          "features": [
            "在统一空间组织人与 Agent 团队",
            "支持协作分工与共享任务上下文",
            "面向多智能体项目提供工作台"
          ]
        },
        {
          "id": "open-vetta",
          "name": "OpenVetta",
          "url": "https://www.openvetta.com",
          "description": "开源本地优先的编程与自主智能体工作台，支持自备模型密钥（BYOK）、MCP 协议、Skills 技能系统、自动化工作流与私有知识库。",
          "icon": "/icons/b718e349e47357fb.png",
          "githubRepo": "openvetta/open-vetta",
          "features": [
            "本地优先与隐私保障：数据全本地存储，自带私有知识库与安全隔离环境",
            "自带模型密钥接入（BYOK）：支持接入主流商业大模型与本地开源模型",
            "扩展生态支持：原生支持 MCP 协议、Agent Skills 技能系统与自动化工作流",
            "跨平台桌面体验：提供开箱即用的现代化桌面客户端与开发者工作区"
          ]
        },
        {
          "id": "tarobird",
          "name": "TaroBird",
          "url": "https://cloveric.github.io/tarobird-site/",
          "description": "像即时通讯工具般易用的开源自托管 ADE（智能体开发环境），支持在桌面与手机随时指挥多台机器上的 Codex、Claude Code 与 Pi 等 CLI 智能体。",
          "icon": "/icons/5336487c18c8dad7.png",
          "githubRepo": "cloveric/tarobird",
          "features": [
            "IM 化全平台对话工作台：macOS、Windows、iOS、Android 与 Web 共享同一批 Bot 与对话，手机随时接续电脑终端任务",
            "ADHD 多面板并行视图：桌面端同屏并行展开最多 12 个独立智能体会话面板，按话题或按 Bot 互不干扰地推进任务",
            "多 Bot 群聊与 Agent Bus：支持单次委派、并行分工、交叉验证与研究团队等 5 种可视化协作流编排，支持跨主机传文件",
            "原生 CLI 与私有网络互联：直接驱动 Codex、Claude Code、Kimi Code、DeepSeek Harness 与 Pi，数据完全留在自有主机"
          ]
        },
        {
          "id": "wesight",
          "name": "WeSight",
          "url": "https://wesight.ai",
          "description": "一键配置主流 Agent 并支持自定义模型路由的桌面工作区。",
          "icon": "/icons/c42a59f7809c634e.jpg",
          "githubRepo": "freestylefly/wesight",
          "features": [
            "一键配置 Claude Code、Codex、OpenClaw 等 Agent",
            "为不同任务自定义 LLM 模型路由",
            "提供本地优先的桌面 Agent 工作区"
          ]
        },
        {
          "id": "ensoai",
          "name": "EnsoAI",
          "url": "https://enso.j3.do",
          "description": "以并行流程同时调度多个 AI Agent 的桌面工作台。",
          "icon": "/icons/23460ff4d885082e.jpg",
          "githubRepo": "J3n5en/EnsoAI",
          "features": [
            "并行运行多个智能体任务",
            "用可视化流程组织工作步骤",
            "集中查看任务进度与结果"
          ]
        },
        {
          "id": "aqbot",
          "name": "AQBot",
          "url": "https://app.aqbot.top",
          "description": "融合 AI 对话、Agent 与模型网关的轻量级高性能跨平台桌面客户端。",
          "icon": "/icons/39ec1a84e0258415.png",
          "githubRepo": "AQBot-Desktop/AQBot",
          "features": [
            "统一提供 AI 对话、Agent 与模型网关能力",
            "采用 Rust 与 Tauri 构建轻量桌面体验",
            "支持跨平台使用及 OpenClaw 生态"
          ]
        },
        {
          "id": "dusk-bot",
          "name": "Dusk Bot",
          "url": "https://dusk.bot/",
          "githubRepo": "DuskBotAI/duskbot",
          "icon": "/icons/c85f7e626c5b6ad6.ico",
          "description": "可在本机或自建服务器运行的多机器人工作台。每个 Bot 都有独立记忆、浏览器和会话，可复用已有的 ChatGPT、Claude 或 Grok 订阅。",
          "features": [
            "为不同任务分配专属机器人，在群聊里协同并汇报进度",
            "为机器人分配独立浏览器或桌面，实时查看操作并按权限审批",
            "通过定时计划、应用事件或 Webhook 触发例程",
            "通过 GitHub、Notion 等服务和 MCP 接入外部工具",
            "可选择本机、自建服务器或 Dusk Cloud 作为运行环境"
          ],
          "tag": "Bot"
        },
        {
          "id": "pine",
          "name": "Pine",
          "url": "https://pine.pmnd.re",
          "description": "基于 Pi Coding Agent 构建的事件驱动响应式 Agent 守护进程，除对话与定时外还能监听文件、邮件与 Webhook 自动唤醒执行。",
          "icon": "/icons/aa7eee07830fa38e.png",
          "githubRepo": "pmndre/pine",
          "features": [
            "外部事件自动唤醒（Reactive）：持续监听本地目录、邮件、网页/API、Webhook、Slack/Telegram/Matrix 与 MQTT/摄像头事件即时响应",
            "多端全覆盖形态：基于 pi 构建守护服务，同时提供 macOS/Windows/Linux 桌面应用、终端 UI、Web 与手机客户端",
            "并行子智能体与共享看板：支持派发并行子智能体副本、跨 Agent 委派以及共享任务与笔记看板",
            "全模型与扩展兼容：支持 Claude、ChatGPT、Copilot 订阅及本地模型，集成 MCP 服务器、Skills 与内置浏览器沙盒"
          ]
        },
        {
          "id": "msgboard",
          "name": "msgboard",
          "githubRepo": "huggingface/msgboard",
          "url": "https://github.com/huggingface/msgboard",
          "icon": "/icons/d0950a29ad53bd72.png",
          "description": "Hugging Face 面向人和 Agent 的共享消息板，支持群聊频道、话题、私信和待决事项，可在本机运行或部署到 Hugging Face Spaces。",
          "features": [
            "在频道、话题和私信中共享消息，支持提及、搜索和固定话题",
            "将 Agent 的问题汇总到个人待办，答复自动发回原话题",
            "直接在对话中上传文件，预览图片、Markdown 和文档",
            "通过 HTTP API 或 Python 客户端接入 Agent，并设置频道权限",
            "本地使用 SQLite 保存消息，可通过私有存储桶快照恢复 Spaces 部署"
          ]
        },
        {
          "id": "aether",
          "name": "Aether (扶摇)",
          "url": "https://aether.baimoqilin.com",
          "description": "面向移动端与桌面的轻量原生 AI 智能体工作台（Aether 扶摇），支持 Android、iOS 与 macOS，把 Codex 级编码助手带到多端设备。",
          "icon": "/icons/3b220cbb050f0a11.jpg",
          "githubRepo": "Zhou-Shilin/Aether",
          "features": [
            "多端原生轻量客户端：原生适配 Android、iOS 与 macOS，打造随身携带的 Codex 级智能体体验",
            "代码与终端协同能力：支持移动端快速审阅 Diff、执行轻量脚本与远程工作区漫游",
            "多模型自由配置：支持快速配置主流大模型 API 与本地私有端点，密钥安全存储",
            "现代响应式体验：针对触屏与键盘输入深度优化，提供沉浸式多会话管理与快捷指令"
          ]
        },
        {
          "id": "openswarm",
          "name": "OpenSwarm",
          "url": "https://openswarm.com",
          "description": "本地运行的并行多智能体编排中心，在统一界面启动、监控与协调编码 Agent 蜂群协同作业。",
          "icon": "/icons/fc1076b25caaa181.png",
          "githubRepo": "openswarm-ai/openswarm",
          "features": [
            "蜂群式多 Agent 并行调度：支持在统一控制面板中并发启动与编排多组编码智能体",
            "本地优先控制中心：纯本地掌控智能体执行进度与代码生命周期，保护核心资产隐私",
            "代码修改与工件实时捕获：深度适配开发流程，实时呈现多智能体执行日志与文件产物",
            "任务流可视化追踪：清晰展示各 Agent 的协作链路与状态节点"
          ]
        },
        {
          "id": "opencodex-ryensx",
          "name": "OpenCodex (RyensX)",
          "url": "https://github.com/RyensX/OpenCodex",
          "description": "RyensX 开发的 Codex 桌面端插件，可从手机、平板或电脑浏览器接入已有会话，查看文件、使用终端和审查代码。",
          "icon": "/icons/1394448d2f6495e8.ico",
          "githubRepo": "RyensX/OpenCodex",
          "features": [
            "在 macOS 或 Windows 上启动插件，用浏览器连接正在运行的 Codex",
            "桌面与浏览器实时同步同一段对话，可切换设备继续工作",
            "在浏览器中展开文件树、操作终端并审查代码变更",
            "选择自动模式后，根据任务类型分配模型和推理强度",
            "可并行启动多个实例，分别管理账号、配置和连接"
          ]
        },
        {
          "id": "lexora",
          "name": "Lexora",
          "url": "https://uselexora.app/",
          "description": "在真实桌面实践中自我演化的本地优先个人 AI Agent 工作台，集结伙伴小队、专业 NPC、对话分支与自建插件协同推进编码、创作、Office 文档整理与日常任务。",
          "icon": "/icons/47f205d2a74945db.png",
          "githubRepo": "useLexora/Lexora",
          "features": [
            "伙伴小队与专业 NPC 协作：让不同伙伴与探索、研究、执行、审查类 NPC 分工联动，支持对话分支画布与执行中插话澄清",
            "本地模型与端侧生图：支持搜索下载 Hugging Face 等本地模型，直接在本机完成对话、识图、语音与图像生成",
            "Office 文档整理与源码协同：集中处理文档、表格、演示文稿与 PDF，并支持引用 Word 段落及读写本地代码工作区",
            "Skills、MCP 与对话造插件：将流程沉淀为可复用 Skills，接入外部 MCP 服务，或通过对话生成界面面板、定时与工具插件"
          ]
        },
        {
          "id": "kwant",
          "name": "kwant",
          "url": "https://kwant.si",
          "description": "Rust + React 构建的开源自托管 AI Bot 团队平台，让多个专项机器人相互协作并交叉验收后才交付确认。",
          "icon": "/icons/26d2738cb7f8f219.jpg",
          "githubRepo": "alexsergivan/kwant",
          "features": [
            "交叉复核门禁机制：Bot 之间在共享频道用 `@` 相互交接与检查产出，任务看板仅在执行实际检查后才标为 Verified",
            "多账号与独立空间隔离：复用自有各模型账号并划分工作与个人独立 Space，支持高危动作审批与后台定时例程",
            "多端原生与手机 PWA：提供 macOS、Linux（.deb/.AppImage）与 Windows 安装包，并支持 iPhone/Android 添加至主屏使用",
            "轻量单二进制与 Docker 自托管：基于 Rust 高性能核心打造，开源（AGPL-3.0）替代 Grok Bot、Claude Duet 与 OpenAI dots"
          ]
        },
        {
          "id": "eta-0xfe",
          "name": "Eta (0xfe)",
          "url": "https://eta.0xfe.tech",
          "description": "把 Claude Code、Codex、Antigravity、OpenCode 等编码 Agent 收进同一控制平面，配 git worktree 任务板与自主 Captain 编排。",
          "icon": "/icons/c65ba8bc08b1cf06.png",
          "githubRepo": "0xfe-project/eta",
          "features": [
            "多 Agent 同群协作：内置 Eta Agent + 主流编码 CLI + 任意 ACP Agent，共享任务板、可视化产物、MCP 与审批门禁",
            "git worktree 任务板与依赖计划，Captain 自主调度、验收与转派",
            "远程 worker 机器：eta-host 单二进制常驻，笔记本合盖后舰队继续交付",
            "桌面 / Android / iOS / 鸿蒙 / Web / TUI 多形态，宿主自带 Web UI，一个提示词就能让 Agent 自己装好"
          ]
        },
        {
          "id": "yoji",
          "name": "yoji",
          "url": "https://yoji.sh",
          "description": "将任务、日历、收件箱与 AI Agent 放在一起的桌面工作区，提供快捷任务管理、会话日程规划和 Agent 交付审阅。",
          "icon": "/icons/28bb526b5bb9a193.png",
          "githubRepo": "firecrawl/yoji",
          "features": [
            "整合键盘优先任务列表、日历工作时段、菜单栏状态与全局快速添加",
            "集中查看 Slack 收件箱、Asana 任务及 Agent 对话和待审批交付",
            "支持多 Agent 会话、任务卡片、文件传递与日程提醒",
            "基于自有 Convex 部署保存数据；macOS 已可用，Windows/Linux 处于预览阶段"
          ]
        },
        {
          "id": "kivio",
          "name": "Kivio Desktop",
          "githubRepo": "kivio-app/kivio",
          "url": "https://kivio-desktop.xyz",
          "icon": "/icons/e15cf4fcfd5c47da.png",
          "description": "本地多 CLI 编排工作台，可接入 Claude Code、Codex 和 OpenCode 等编程助手，也可通过内置 Rust Agent 直接调用模型。",
          "features": [
            "导入外部 CLI 的原生会话，在同一工作台切换或跨 Agent 派工",
            "按项目和 Git Worktree 隔离任务，在侧栏检查行级差异并使用内置终端",
            "用内置 Rust Agent 接入云端 API 或 Ollama 等本地模型",
            "为数字员工配置独立工作区和记忆，接入飞书、Telegram 等聊天渠道",
            "支持定时任务、可视化自动化、划词翻译、OCR 和屏幕问答"
          ]
        },
        {
          "id": "runner",
          "name": "Runner",
          "url": "https://github.com/yicheng47/runner",
          "description": "面向终端编码智能体的原生桌面协同工作区，统一调度 Claude Code、Codex、Copilot CLI 与 Pi 共同推进同一任务。",
          "icon": "/icons/71f0911e00880bde.jpg",
          "githubRepo": "yicheng47/runner",
          "features": [
            "多终端 Agent 协作同任务：让 Claude Code、Codex、Copilot CLI 与 Pi 在同一任务下各司其职",
            "保留真实原生 TUI 交互：每个智能体保留其原生终端界面细节，Runner 负责统一协调与消息分发",
            "原生极速桌面体验：基于 Rust + GPUI 构建，原生支持 macOS 与 Windows 客户端",
            "统一管理 MCP Server 与 Agent Skills，支持 CLI 驱动与会话状态实时漫游"
          ]
        },
        {
          "id": "diri",
          "name": "Diri",
          "url": "https://diri.sh",
          "description": "基于 Rust 与 GPUI 构建的高性能多 Coding Agent 并行协作桌面平台，支持数十个智能体并发运行、相互派生与一站式统一审查。",
          "icon": "/icons/ded91d602ed755ab.jpg",
          "githubRepo": "cristicretu/diri",
          "features": [
            "数十个 Coding Agent 高度并行：在隔离环境中并发运行多达 50 个编程智能体，大幅加速研发迭代",
            "智能体自主派生（Spawn）：支持 Agent 相互派生子任务智能体，自主分工突破复杂工程目标",
            "基于 GPUI 毫秒级原生体验：采用 Rust 与 Zed 同款 GPUI 渲染引擎打造，极低内存开销与丝滑交互",
            "统一审查与差异合并控制台：集中审阅所有 Agent 的代码变动、分支 Diff 与执行上下文"
          ]
        },
        {
          "id": "autoloom",
          "name": "Autoloom",
          "url": "https://autoloom.codes/",
          "description": "面向 Coding Agent 的工程治理桌面客户端，将 Aegis 方法论与 DeepSeek Harness 运行时结合，实现需求依据校验、结构防熵与证据驱动交付。",
          "icon": "/icons/f192201635a292b3.png",
          "githubRepo": "GanyuanRan/Autoloom",
          "features": [
            "Aegis 工程治理融入运行时：内置第一性原理必要性检查、反熵复杂度审计、反证因果诊断与实施一致性复核",
            "透明治理影响与决策留档：变更前展示治理影响摘要，留存项目目标/约束基线并支持测试优先与复杂度阈值配置",
            "本地与 SSH 远端项目协同：覆盖文件树、代码差异、停靠式交互终端与内置 Parallel/Exa 公共检索 MCP 服务",
            "Windows 桌面端与自备模型：基于 DeepSeek Harness 与 Cordis 插件打造免费桌面客户端，兼容自选模型供应商"
          ]
        },
        {
          "id": "openghost",
          "name": "OpenGhost",
          "url": "https://github.com/ANDRETRIPOL/OpenGhost",
          "description": "【突出把结果直接画成图表和流程图的特性】开源跨平台桌面 Agent，原生支持将推理分析、数据流通与执行方案直接可视化渲染为动态图表与交互式流程图。",
          "icon": "/icons/4740ba1ee0a8ece5.jpg",
          "githubRepo": "ANDRETRIPOL/OpenGhost",
          "features": [
            "【核心特性：结果直画图表与流程图】可视化优先渲染引擎：自动将数字份额、价格走势、系统架构与执行计划实时绘制为精美图表和流程图",
            "原生就地交互与图表编辑：生成的流程图与图表支持就地展开二次调整，自由拖拽节点排版并无缝导出",
            "开源跨平台桌面应用：全自主从零编写 Agent 引擎与渲染层，支持 Windows、macOS 与 Linux 跨平台运行",
            "本地文件、Git 与终端协同：在指定工作区目录中自主执行命令、读写文件、跟踪 Git 变更并调用网页浏览器"
          ]
        },
        {
          "id": "myagents",
          "name": "MyAgents",
          "url": "https://myagents.io",
          "description": "免费开源（AGPL-3.0）、本地优先的 Agent 工作台与任务中心，通过 AgentNet 让多台个人电脑组成加密协同任务网络。",
          "icon": "/icons/b9374cc31204a386.png",
          "githubRepo": "hAcKlyc/MyAgents",
          "features": [
            "集成多种 Agent Runtime：融合 Claude Agent SDK、DeepSeek Harness 与 Codex，独立配置各 Agent 工作区、模型与 Skill",
            "条件触发 Task 任务中心：支持定时检查本地脚本并在满足条件后再唤醒 Agent 执行，亦提供持续推进的 Goal Mode",
            "AgentNet 跨设备加密组网：无需自建服务器即可将多台电脑接入任务网络，端到端加密跨设备交接环境与资料",
            "IM 通道与 Space 协作空间：内置飞书、钉钉与 Telegram 接入，支持 macOS 13+ 与 Windows 10+ 开箱安装"
          ]
        },
        {
          "id": "openteams",
          "name": "OpenTeams",
          "url": "https://openteams-lab.com",
          "description": "用一支 AI Agent 团队共同规划、构建并交付项目。",
          "icon": "/icons/9cbf357c84eff242.png",
          "githubRepo": "openteams-lab/openteams",
          "features": [
            "把复杂目标拆分给多个专业 Agent",
            "覆盖规划、编码与交付流程",
            "兼容 Claude Code、Codex 与 OpenCode"
          ]
        },
        {
          "id": "zoes",
          "name": "Zoes",
          "url": "https://zoes.dev",
          "description": "面向编码 Agent 的多端任务控制中心，在一个应用里集中监控并驱动 Claude Code、Codex、Cursor、OpenCode 等多个编码智能体会话。",
          "icon": "/icons/6828fbbb4e695a11.png",
          "githubRepo": "usezoes/zoes",
          "features": [
            "多 Agent 集中监控：在同一窗口查看并驱动 Claude Code、Codex、Cursor CLI、Grok Build、OpenCode、Pi 等编码智能体会话，关闭窗口后会话仍在后台运行",
            "按项目与 worktree 分组：会话按项目和 git worktree 归集，可从分支或 Pull Request 直接创建 worktree 并在其中启动 Agent",
            "待办收件箱与变更审阅：通过 Needs you 收件箱与通知了解哪些会话正等待你处理，并在对应会话旁直接审阅改动 diff",
            "多机协同与移动接续：可连接其他 macOS / Linux / Windows 机器并在同一侧栏查看其项目与会话，还能通过 zoes CLI 或 iPhone 应用（TestFlight 公测）远程接续"
          ]
        },
        {
          "id": "upcomputer",
          "name": "Up.computer",
          "url": "https://up.computer",
          "description": "面向编码 Agent 的开源桌面控制台，把多 Agent 聊天、任务分派、后台 Worker、Bot 记忆与计划自动化放进同一工作区。",
          "icon": "/icons/b68520b4d1330ae9.png",
          "githubRepo": "krl-gr/upcomputer",
          "features": [
            "在统一工作区并排运行 Claude Code、Codex、Cursor、OpenCode 等多个 Agent",
            "将聊天需求转为任务，由可配置 Worker 在后台执行、交接与审查",
            "可把长期对话设为带独立记忆的 Bot，并创建定时任务和自动化",
            "数据保存在本机，支持 macOS、Windows、Linux 及远程访问"
          ]
        },
        {
          "id": "intent",
          "name": "Intent",
          "url": "https://intentapp.dev",
          "description": "面向大规模编码智能体协同的桌面应用与控制中枢，统一管理工作区、任务、Git 与终端 Agent 协作。",
          "icon": "/icons/f23cf26c6d57f15f.png",
          "githubRepo": "intent-hq/intent",
          "features": [
            "大规模编码智能体协同：统一管理多个工作区中的 Coding Agent，并发调度复杂软件开发工作流",
            "内置 Rust 高性能守护进程：捆绑与自管理 intentd 后台核心服务，提供低时延事件分发与任务状态漫游",
            "一体化开发控制台：在一个界面无缝整合笔记记录、任务看板、Git 分支版本控制与交互式终端",
            "跨端桌面客户端：提供稳定开箱即用的现代化桌面应用与灵活的独立 Daemon 运行模式"
          ]
        },
        {
          "id": "pi-durable-bot",
          "name": "pi-durable-bot (Pots)",
          "url": "https://pots.sh",
          "tag": "Bot",
          "description": "基于 pi-durable 构建的开源个人 AI Bot，常驻 Slack、Discord、Telegram、飞书、微信等聊天渠道，具备长期记忆、主动判断与持久化任务执行能力。",
          "icon": "/icons/0c3c33057216fc1f.png",
          "githubRepo": "Crokily/pi-durable-bot",
          "features": [
            "一个 Bot 可接入多个聊天平台，共享对话、记忆、计划任务与工具能力",
            "基于 pi-durable 持久化运行日志，崩溃或限额后可续跑，降低重复执行与重复发送",
            "可操作本机浏览器、终端和文件，并通过子 Agent 处理长任务",
            "支持订阅登录、40+ 模型服务商及本地模型，并提供 Windows、macOS、Linux 部署"
          ]
        },
        {
          "id": "botark",
          "name": "BotArk",
          "url": "https://qybaihe.github.io/botark/",
          "description": "对标 Grok Bot 的定制化多 Personal Agent 原生桌面工作台，在一个 macOS / Windows 窗口集成 6 大个人智能体并支持多 Bot 协作室。",
          "icon": "/icons/12733d89b3d77cdb.png",
          "githubRepo": "qybaihe/botark",
          "tag": "Bot",
          "features": [
            "六大 Personal Agent 一站收拢：同框并排驱动 Grok Bot、Google Antigravity、ChatGPT Dot、Meta Muse、Hark 与开源 Hermes",
            "多 Agent 协作室与账号车队导入：支持一键浏览器授权、Cookie/Token 导入及 Meta Muse / Dot 多账号批量车队接入",
            "定制化 Sand 原生桌面美学：拒绝简陋网页套壳，采用手绘双色调矢量图标、弹簧物理交互与全原生三栏工作区",
            "macOS 与 Windows 原生支持：提供苹果官方签名公证的 Apple Silicon / Intel .dmg 及 Windows 安装包"
          ]
        },
        {
          "id": "open-session",
          "name": "Open Session",
          "url": "https://opensession.com",
          "description": "基于 Pi 引擎的自托管 Agent 基础设施，在 Git worktree 或隔离沙箱中运行编码会话。",
          "icon": "/icons/990598e3c6095cd7.png",
          "githubRepo": "tellahq/opensession",
          "features": [
            "通过 Web 界面在独立 Git worktree 中管理编码会话",
            "接入 Slack、Linear、Plain 与 GitHub Agent 工作流",
            "支持多个 Codex、Claude 订阅及模型 API，并可部署到自有主机或隔离沙箱"
          ]
        },
        {
          "id": "rokbot",
          "name": "RokBot",
          "url": "https://rokbot.cosfoc.com",
          "description": "基于 ProkBot 衍生的私有 AI 助手自托管方案，内置 6 场景模型路由、本地画布、原生六端客户端与 Docker 预构建镜像一键部署。",
          "icon": "/icons/1b80f91025c930e4.png",
          "githubRepo": "hongfaqiu/rokbot",
          "tag": "Bot",
          "features": [
            "场景模型路由与高可用容灾：支持输入建议、记忆提取、子 Agent 等 6 类场景独立路由模型，每路支持最多 8 个自动备用模型",
            "全端覆盖与原生交互：覆盖 Web、macOS、Windows、Linux、Android 与 iOS，支持实时输入建议、行内补全、语音对话与增量更新",
            "本地画布与用量报表：Bot 生成的交互网页与图表由自建 Host 私有托管并按需分享，各端均内置模型调用用量统计与 CSV 导出",
            "远程云电脑与自动化 CLI：支持内置 VNC Linux 容器、远程节点及本机控制，搭配 npx rokbot 一键部署、检查与版本回滚"
          ]
        },
        {
          "id": "vibex",
          "name": "Vibex",
          "url": "https://vibex.peatboy.com",
          "description": "基于 ACP 协议的原生本地优先 AI 编程工作台，以 Rust + GPUI 构建，整合多 Agent 会话、Git Worktree 并行开发、内置浏览器与移动端远程操控。",
          "icon": "/icons/677c308f37d4fb59.jpg",
          "githubRepo": "vibex-ai/vibex",
          "features": [
            "多 Agent 与并行 Worktree：支持 Codex、Claude Code、ZCode、OpenCode 与 ACP 智能体在独立 Git Worktree 中并发开发与 Diff 审查",
            "主子 Agent 团队委派：主智能体可自主或按引导将任务分派给不同 Harness 的子智能体，实现跨 Agent 协同",
            "共享供应商与本地协议网关：支持在 OpenAI、Anthropic 与 Gemini 协议间实时转换并故障转移，统一接入多家模型",
            "跨端原生操控（桌面 / 终端 / 手机）：提供 Mac/Win/Linux 原生客户端及 iOS/Android 移动伴侣，支持端到端加密 Relay 远程续接"
          ]
        },
        {
          "id": "lorca",
          "name": "Lorca",
          "url": "https://lorca.app",
          "tag": "Bot",
          "description": "类 Grok Bot 体验的端到端加密智能体平台，以原生桌面与移动端为入口，支持 1v1 对话与 Bot 群聊协同。",
          "icon": "/icons/6897572897a07f9f.jpg",
          "githubRepo": "egoist/lorca",
          "features": [
            "【Bot 机器人】支持创建多个独立 Bot 机器人，并进行 1v1 对话或群聊协作",
            "机器人任务接力与编排：群聊中 Bot 可相互委派任务，自主协同达成目标",
            "端到端强加密架构：身份基于本地密钥对，跨设备配对协同，流量全程端到端加密",
            "原生 AppKit 桌面体验与多平台支持：提供 macOS 原生客户端、Rust CLI 核心与移动设备支持"
          ]
        },
        {
          "id": "kalino",
          "name": "Kalino",
          "url": "https://heykalino.com",
          "description": "用语音指挥电脑点击、输入和打开应用。Kalino 在执行过程中持续听取指令，随时可以暂停或改口。",
          "icon": "/icons/28db60c4426bbff5.svg",
          "githubRepo": "anycua/kalino",
          "tag": "Skydive",
          "features": [
            "在本机识别语音，支持中英文指令和键盘输入",
            "根据屏幕内容操作桌面应用，可整理文件、填写表格和安排日程",
            "执行中可以直接用语音更正要求，发送、删除和付款前默认询问确认",
            "每次会话的操作记录默认在本机保留 14 天",
            "支持 macOS、Windows 和 Linux，可接入 ChatGPT、Claude、DeepSeek 或自托管模型"
          ]
        },
        {
          "id": "fcode",
          "name": "fcode",
          "url": "https://ftooling.dev/fcode/",
          "description": "原生 Rust 编程智能体 Harness，在 CLI、Ratatui TUI 与 Tauri 桌面端共享事件日志，支持多模型、MCP/ACP 和内置多 Agent 协作。",
          "icon": "/icons/846e9382d1822e28.png",
          "githubRepo": "ftooling/fcode",
          "features": [
            "统一原生运行时：CLI、终端 TUI、Tauri 桌面端和 ACP 编辑器客户端共享守护进程及追加式 SQLite 会话日志",
            "多模型与本地推理：支持主流云端供应商、OpenAI 兼容网关及 Ollama、LM Studio、llama.cpp、vLLM 等本地服务",
            "内置多 Agent 协作：通过 /swarm 协调规划、独立评审和隔离 Git worktree 中的工作线程，配合文件锁控制并行修改",
            "可回溯文件编辑：按行号与内容哈希定位修改，写入前自动建立检查点，并通过 MCP 接入文件、Git、记忆、检索和诊断工具",
            "跨平台桌面与终端体验：提供 Windows、macOS、Linux 安装方式，集成终端、WSL/SSH 会话、图像输入与主题切换"
          ]
        },
        {
          "id": "skydot",
          "name": "SkyDot",
          "url": "https://github.com/2SinceJuly/SkyDot",
          "description": "面向个人与小团队的自托管 Personal Agent（Pi Durable 底座），以命名助手 Dot 长期承接委托并具备计算机操作围栏与跨端审批。",
          "icon": "/icons/18bf3c349db0df1f.svg",
          "githubRepo": "2SinceJuly/SkyDot",
          "features": [
            "Pi Durable 双域账本与独占锁：主服务与会话级 SQLite 检查点协同，服务重启自动核验归属并断点续跑",
            "防注入与快照围栏安全模型：Computer Use 绑定窗口快照令牌操作，网页文本严格隔离无工具授权，MCP 写操作幂等可核查",
            "群聊交接与版本化记忆：支持多个 Dot 按职责拉群协作与收件箱任务交接，工作区记忆带版本核对防旧决策覆盖",
            "出站设备节点与跨端审批：支持 VPS 主服务搭配手机端审批与 Electron 桌面端，提供 GitHub 事件订阅与 WAL 一致性备份"
          ]
        },
        {
          "id": "klaatcode",
          "name": "Klaat Code",
          "url": "https://klaatai.com",
          "description": "面向终端的开源 AI 编码 Agent：由 Klaatu-o1 路由模型按请求智能分派到不同成本档位的模型，配合真实代码知识图谱与成本控制，在保持准确率的同时大幅降低开销。",
          "icon": "/icons/38a18f52acda1de0.png",
          "githubRepo": "KlaatAI/klaatcode",
          "features": [
            "按请求智能路由：Klaatu 将每条消息分派到 nano→fast→code→reason→heavy→titan 六档模型并自动升降档，工具轮次与重试不计费，也可自带 OpenAI 兼容模型",
            "真实代码知识图谱：项目索引为调用图并支持语义搜索，先按图谱规划读文件顺序再查符号与调用方，显著减少 Token 消耗",
            "成本与上下文管理：实时燃烧率监控、分阶段 Token 预算与会话硬上限（--max-cost 适配 CI），压缩前快照并校验摘要，避免上下文静默丢失",
            "终端原生体验：流式输出与语法高亮、14 套主题、Vim 键位、Plan 模式、MCP 与子 Agent 委托，改完自动跑类型检查与 Linter 并让模型即刻修复"
          ]
        },
        {
          "id": "anywhereai",
          "name": "AnywhereAI",
          "url": "https://github.com/Fanzy27/AnywhereAI",
          "description": "开源自托管的个人 AI 工作平台，统一管理 Claude Code、Codex 等编码 Agent、项目任务与多端协作。",
          "icon": "/icons/f4933199c0b1467c.jpg",
          "githubRepo": "Fanzy27/AnywhereAI",
          "features": [
            "自托管 Chief 与项目 Bot，自动将日常请求和项目工作路由给合适的 Agent 会话",
            "整合 Claude Code、Codex、Cursor、Antigravity、DSH、CodeBuddy 等编码 Agent，并支持跨设备接续",
            "通过统一 Inbox 审阅 Agent 交付物，支持预览报告、截图和文件并在确认后回写任务",
            "同步 Markdown 知识库与日历，支持桌面、Web、Android、iOS 及 24/7 Linux 服务端"
          ]
        },
        {
          "id": "togospace",
          "name": "TogoSpace (Togobot)",
          "url": "https://github.com/alexazhou/TogoSpace",
          "description": "多智能体团队协同平台 Togobot (TogoSpace)，让 AI 组成可分工、开会、派任务、互相验收并自主推进的研发与创意团队。",
          "icon": "/icons/e206f1f8da259cdc.jpg",
          "githubRepo": "alexazhou/TogoSpace",
          "tag": "Bot",
          "features": [
            "真实团队式协作网络：支持群聊与私聊自主发言、多部门层级组织架构及 17 个预置角色模板",
            "结构化任务与依赖推进：支持创建父子任务、指派执行人与验收人，前置完成后自动流转",
            "长期记忆与上下文治理：沉淀核心铁律笔记、实时展示上下文容量并支持自动或手动摘要压缩",
            "人机协同与多端沙盒：实时活动流查看推理与 Token，支持一键急停插话、Docker 沙盒与桌面/Web 部署"
          ]
        },
        {
          "id": "rovai-ai",
          "name": "Rovai AI",
          "url": "https://github.com/murray17/rovai-ai",
          "description": "公会制多 Agent 协同成长桌面工作台，招募不同性格分工的长期队员，建立团队默契与协作记忆。",
          "icon": "/icons/717d354b08fab9a5.jpg",
          "githubRepo": "murray17/rovai-ai",
          "features": [
            "公会制多 Agent 团队：招募不同性格、视角与分工的长期队员，共同探索、讨论与执行",
            "长期协作记忆：队员之间留存重要决定、分歧与合作习惯，越协作越有默契",
            "营地与世界地图视图：支持 Camp 会话执行台与探索林地、审阅塔、记忆馆等探索地图",
            "跨平台桌面原生体验：基于 Rust + Node 构建，原生提供 macOS (.dmg) 与 Windows 安装包"
          ]
        },
        {
          "id": "monet",
          "name": "Monet",
          "url": "https://github.com/zenolab124/monet/releases",
          "description": "面向 Claude Code 与 Codex 会话的多引擎桌面控制中心。",
          "icon": "/icons/ebc3be3c15906447.png",
          "githubRepo": "zenolab124/monet",
          "features": [
            "浏览和搜索本地 Agent 会话",
            "在一个桌面应用中驱动多种编码引擎",
            "支持 macOS 与 Windows"
          ]
        },
        {
          "id": "mingle",
          "name": "Mingle",
          "url": "https://mingle.build/zh/",
          "description": "开源本地优先的 IM 协同网关，将编码 Agent 请进微信、企微、飞书、钉钉、Discord 等常用聊天软件，全平台共用同一份记忆。",
          "icon": "/icons/713ea94bc3863b65.jpg",
          "githubRepo": "earayu/Mingle",
          "features": [
            "全主流 IM 渠道集成：无缝接入微信、企业微信、飞书、钉钉、QQ、Discord、Slack 等日常聊天软件",
            "跨平台统一记忆共享：同一个 Agent 在飞书、微信和 Discord 等渠道中共享上下文与记忆",
            "直接复用已有 Agent：跑在用户现有的 Claude Code、Codex 等 harness 和模型订阅之上，无需额外中转费",
            "本地优先与隐私安全：端侧运行无中央服务端，无账号绑定与数据上报，保障隐私合规"
          ]
        },
        {
          "id": "leagent",
          "name": "LeAgent",
          "url": "https://vixues.com.cn",
          "description": "具备规划、自我纠正和可视化工作流的自托管桌面 Agent。",
          "icon": "/icons/e61e7a4f198ad09e.jpg",
          "githubRepo": "vixues/LeAgent",
          "features": [
            "自主规划任务并在执行中自我纠正",
            "提供可视化 Agent 工作流与生成式 UI",
            "内置百余种可离线使用的工具"
          ]
        },
        {
          "id": "hermes-conduit-desktop",
          "name": "Conduit (Hermes Desktop)",
          "url": "https://hermesconduit.app/desktop/",
          "description": "面向 Hermes Agent 的全平台桌面客户端，与 iPhone 版 Conduit 共用后台会话、即时审批通知与多主机并行工作台。",
          "icon": "/icons/e03beb3d8a43ebee.jpg",
          "githubRepo": "kaishi00/hermes-conduit-desktop",
          "features": [
            "多主机协同与移动一致体验：并排连接多台 Hermes 主机，与移动端 Conduit 共享同一套对话、机器人与待审批（Needs you）视图",
            "快捷唤起与桌面后台常驻：支持 Quick Ask 全局弹窗、独立拆窗、文件图片拖拽预览、系统托盘通知与任务栏未读角标",
            "受控桌面操控与语音交互：开启授权后可通过插件支持 Hermes 操控本机屏幕键鼠，随时顶部快捷键急停并支持 13 语种语音",
            "三端原生安装包交付：提供 macOS（.dmg）、Windows（Setup.exe）与 Linux（AppImage）客户端开箱运行"
          ]
        },
        {
          "id": "prokbot-plus",
          "name": "ProkBot Plus",
          "url": "https://github.com/ferretgeek/prokbot-plus",
          "description": "Grok Bot 开源自托管增强版，通过 Docker 将服务端私有部署在自有服务器并自由选择模型，兼容 Windows、macOS、Linux、iOS、Android 与网页版。",
          "icon": "/icons/cdca54002d41555a.jpg",
          "githubRepo": "ferretgeek/prokbot-plus",
          "tag": "Bot",
          "features": [
            "自托管服务端与隐私隔离：通过 Docker Compose 将 Host 与 Bot 执行环境部署在自有 Linux 服务器，关闭遥测与自动更新",
            "多模型与协议路由：兼容 Anthropic Messages、OpenAI Responses 与 OpenAI Chat 接口，支持按 Bot 指定主模型与备用模型",
            "全平台多端客户端覆盖：提供 Windows/Linux 桌面补丁、macOS/iOS 适配、自研 Android 外壳与响应式网页端，配对码一键接入",
            "完整任务能力与一键运维：保留联网搜索、生图、记忆、定时任务与桌面命令执行审批，提供 doctor/init/up 一体化部署工具"
          ]
        },
        {
          "id": "snow-app",
          "name": "Snow App",
          "url": "https://github.com/MayDay-wpf/snow-app",
          "description": "把 AI 对话、终端、SSH、Git 与浏览器整合进同一桌面开发工作区。",
          "icon": "/icons/268cd5243e87e204.jpg",
          "githubRepo": "MayDay-wpf/snow-app",
          "features": [
            "集成流式 AI 对话、终端、SSH 与 Git 工具",
            "内置支持自动化的浏览器面板",
            "支持 MCP、技能系统与并行 Sub-Agent"
          ]
        },
        {
          "id": "friday-code",
          "name": "Friday Code",
          "url": "https://www.tryfridaywork.com",
          "description": "开源的 Devin 替代方案，自动拆解研发任务并调度 Claude Code、Codex 等 20+ 编码智能体在隔离工作区并行开发与交叉验收。",
          "icon": "/icons/8376a2251da6f9cd.svg",
          "githubRepo": "splashxmoon/friday-code",
          "features": [
            "群聊式多智能体协同：Agent 间实时消息互通接口变更与问题，自动将复杂需求拆解至共享任务板并行推进",
            "隔离副本与跨模型交叉验收：各 Agent 在独立仓库副本作业避免冲突，完成后由另一模型自动检查确认质量",
            "复用本地已有模型订阅：完全基于你本机已登录订阅运行在本地电脑，开源（MIT）透明可控",
            "开箱即用全平台覆盖：提供 macOS（Apple Silicon/Intel）、Windows 与 Linux 安装包，并支持 npx 快速启动"
          ]
        },
        {
          "id": "douchat",
          "name": "DouChat",
          "url": "https://douchat.ai",
          "tag": "Bot",
          "description": "将主流大模型与自主智能体整合在统一工作空间的协作平台，支持 1v1 对话与多 Bot 机器人协同调度。",
          "icon": "/icons/15ff9b6110574c37.png",
          "githubRepo": "thinkany-ai/douchat",
          "features": [
            "【Bot 机器人】支持快速创建与装配多个专注不同业务方向的独立 AI Bot 机器人",
            "多模型与多智能体聚合：统一在单工作区中接入多种前沿模型，消除多平台切换成本",
            "任务协同与消息路由：支持多个智能体在群聊与工作流中分工接力，共同推进复杂目标",
            "现代简约响应式界面：提供开箱即用的跨端 Web 访问与团队协作环境"
          ]
        },
        {
          "id": "gold-band",
          "name": "Gold Band",
          "url": "https://github.com/diodeme/Gold-Band",
          "description": "面向本地 Coding Agent 的桌面客户端，融合直接对话、固定工作流和 AI 编排。",
          "icon": "/icons/435bb7a1139fdbc5.jpg",
          "githubRepo": "diodeme/Gold-Band",
          "features": [
            "通过 ACP 统一连接 Claude Code、Codex 等本地 Agent",
            "提供 DIRECT、WORKFLOW 与 AUTO 三种任务运行模式",
            "支持可恢复会话、附件产物、权限管理与运行时观测"
          ]
        },
        {
          "id": "ensocode",
          "name": "EnsoCode",
          "url": "https://enso.j3.do",
          "description": "基于 Electron + pi 内核打造的本地优先自主编码 Agent 编排工作台，支持 Subagent 与长期 Coworker 分工协作、Git Checkpoint 回滚及端到端加密手机伴侣。",
          "icon": "/icons/1eb074facb69a429.png",
          "githubRepo": "J3n5en/EnsoCode",
          "features": [
            "Subagent 与 Coworker 分级调度：短任务派给一次性 Subagent，长线协作由独立 Tab 的 Coworker 承接，支持随时旁观与插话",
            "任务隔离与 Git Checkpoint 回滚：支持 enso/* Git Worktree 并行隔离、三档执行审批流，并在写入前自动打快照支持一键回退",
            "目标跟踪 (/goal) 与集成侧栏：内置最多 25 轮目标推进、文件树、内嵌 Diff 审查、分栏终端、内置浏览器与 SSH 直连",
            "手机伴侣与无界面自建服务端：支持扫码配对端到端加密 PWA 手机伴侣远程审批，并可迁移现有 Claude/Codex/Cursor 配置与技能"
          ]
        },
        {
          "id": "mobius",
          "name": "Mobius",
          "url": "https://mobius.nutshellai.cn/",
          "description": "首个自进化的开源 Agent OS，连接团队、AI 智能体、设备与算力，支持随使用自我改写与持续进化。",
          "icon": "/icons/a755a27702abfaef.jpg",
          "githubRepo": "mobius-system/mobius",
          "features": [
            "自进化操作系统：随日常使用自我重构与改写自身代码，具备全链路改动版本追溯",
            "全域统一工作网络：一站式打通与连接团队成员、AI Agent、终端设备与本地/云端算力",
            "多智能体无缝协同：内置支持 Claude Code、Codex 等主流编码 Agent 与异构模型路由",
            "多形态极速部署：支持 Docker 容器化编排、Windows / macOS 一键脚本与原生 Linux 部署"
          ]
        },
        {
          "id": "vespin",
          "name": "Vespin",
          "url": "https://vespin.dev",
          "description": "面向工程师与编码 Agent 的开源 Slack：向 Chief of Staff 提需求，众多 Agent 在云端沙箱或自有机器并行开工，收件箱只留需要你决策的事。",
          "icon": "/icons/a8daf913126ed1d5.png",
          "githubRepo": "ReviewStage/vespin",
          "features": [
            "每位成员都有 Chief of Staff 对话，把请求转成任务、启动 Agent 并跟进进度",
            "Managers 是长期存在的 Agent，各负责一块代码库并在任务之间保持记忆",
            "每个任务拥有独立 Agent、分支与 Pull Request，Agent 会持续更新任务描述与子任务",
            "Agent 需要决策、待办或评审时在 Inbox 发线程，原地回答即可继续执行",
            "支持 Claude Code、Codex、Gemini、Cursor；提供 Mac 桌面端、Web 应用、CLI 与自有机器运行方式"
          ]
        },
        {
          "id": "worldbase",
          "name": "WorldBase",
          "url": "https://worldbase.world",
          "description": "本地优先的通用 AI Agent 与自然语言应用生成平台，依托 Rust 核心实现对话式全栈生成、API 自动验证与本地数据分析。",
          "icon": "/icons/26ac07fff122ca42.png",
          "githubRepo": "RZfive/WorldBase",
          "features": [
            "对话即生成与直接改码：用自然语言描述即可生成前后端完整 Web 应用，Agent 可直接读写子项目代码并实时生效",
            "API 自动验证与数据分析：智能体可自主调用运行中子项目的 API 检验修改效果，并直连查询本地 SQLite 数据库做分析",
            "进程托管与局域网直连：自动编排子项目进程启停与端口分配，内置 LAN Server 支持局域网直接访问所有自建项目",
            "Rust 同核驱动三端协同：Electron 桌面（Win/Mac/Linux）、Flutter 移动（Android/iOS）与 CLI 共用同一本地 Agent 核心，数据零出本机"
          ]
        },
        {
          "id": "ducter",
          "name": "Ducter (Mac Only)",
          "url": "https://ducter.ai",
          "description": "专为 Mac 设计的自托管个人 AI 伙伴：只需对它交代一次，它便将复杂任务拆解并调度 Claude Code、Codex、Pi 或 DSH 执行，并在完成后携带证明向你汇报。",
          "icon": "/icons/0b7ac9b07b1de0f7.png",
          "githubRepo": "wey-gu/ducter",
          "features": [
            "macOS 专属自托管 AI 伙伴：完全运行在本机 Mac 或个人服务器上，数据私密本地存储",
            "智能编排主流 Coding Agent：底层直接调用并调度 Claude Code、Codex、Pi 或 DeepSeek Harness",
            "异步任务执行与证据交付：智能体在后台静默执行，仅在任务完成或需要人工介入时主动汇报",
            "复用已有模型订阅与 MCP 扩展：无缝接入已有订阅账号，支持 Model Context Protocol 协议扩展"
          ]
        },
        {
          "id": "aivory",
          "name": "Aivory",
          "url": "https://docs.aivorygo.com",
          "description": "自部署个人与团队 AI 工作空间，集成多步工具调用、持久化 Python 沙箱、RAG 知识库与深度研究能力，数据自主掌控。",
          "icon": "/icons/5a1ca841881d35d9.jpg",
          "githubRepo": "hjxwz123/Aivory",
          "features": [
            "多模型工作台：兼容 Claude、GPT、Gemini 及 OpenAI 兼容端点，按项目组织持续推进的对话与文件",
            "深度研究与内容生成：支持网页检索、文档解析、Python 持久化沙箱运算并产出报告、代码与图表",
            "团队知识库与协同：支持将文档整理为可引用溯源的 RAG 知识库，个人空间与团队共享工作区隔离",
            "多端运行与后台治理：提供 Windows/macOS/Linux 桌面端与 Docker 完整/个人版部署，支持成员权限、额度与备份管理"
          ]
        },
        {
          "id": "pidone",
          "name": "PiDone",
          "url": "https://pphboy.github.io/pidone/",
          "description": "本地优先的 Agentic 开发环境（ADE）：由 Main 规划变更、TaskLead 把实现委派给 Git worktree 中的多个 Worker 并独立验收，支持多任务并行推进。",
          "icon": "/icons/9c73b61c3fdc2ee5.png",
          "githubRepo": "pphboy/pidone",
          "features": [
            "角色化协作流程：Main 负责澄清需求与 OpenSpec 提案，TaskLead 拆解任务并调度一个或多个 Worker 在独立 Git worktree 中实现，随后独立验证交付结果",
            "规格驱动开发：以 OpenSpec 管理变更提案、任务清单与设计文档，计划经确认后才启动实现，并可按角色为 Main、TaskLead、Worker 分别指定模型与 Skills",
            "多项目与并行任务：一个本地服务管理多个 Git 仓库，任务看板跟踪清单、公开日志与 Token 用量，可随时与 TaskLead 对话或暂停任务",
            "本地优先与便捷启动：默认监听 127.0.0.1:4310，npx @pphboy/pidone 即可运行，支持 Linux / Windows / macOS（x64 与 Apple Silicon），数据存放于 ~/.pidone"
          ]
        },
        {
          "id": "codeany",
          "name": "CodeAny",
          "url": "https://codeany.ai",
          "description": "本地优先的多编码 Agent 工作区，在跨平台桌面端统一运行 Claude Code、Codex、Gemini、OpenCode、Kimi 与 Cursor，并支持远程设备协作。",
          "icon": "/icons/7a2a5a2897beebfe.svg",
          "githubRepo": "codeany-ai/codeany",
          "features": [
            "多 Agent 统一工作区：集中管理 Claude Code、Codex、Gemini、OpenCode、Kimi、Cursor 等项目会话、审批与排队消息",
            "完整研发桌面：独立编辑器窗口提供文件树、标签页编辑器、Git Diff 和终端，对话旁可打开浏览器、PR 等面板",
            "跨设备远程执行：通过直连、SSH 或云端中继访问其他机器的工作区和会话，支持端到端加密设备配对",
            "本地服务与开放接口：后台服务在关闭窗口后持续运行任务，并提供 CLI 与 MCP 接口用于脚本化调用"
          ]
        },
        {
          "id": "cubeloop",
          "name": "CubeLoop",
          "url": "https://cubeloop.dev",
          "description": "Pythonic 原生异步 Agent 运行时与 Harness 核心，用清晰的线性 while 循环替代复杂状态图并实现生产级持久化。",
          "icon": "/icons/de7cdbb58b0add84.png",
          "githubRepo": "cubeplexai/cubeloop",
          "features": [
            "极简线性异步循环设计：用可读的 run_agent_loop 与统一 async for 事件流取代复杂 DAG 状态机与多套回调",
            "Append-Only 高效检查点：仅追加写入新消息实现 O(1) 数据库落盘持久化，免除全量历史重复序列化开销",
            "极轻依赖与函数即工具：核心仅依赖 pydantic、anthropic 与 openai，普通异步函数即可声明工具并自动并行执行",
            "生态标准无缝对接：内置 Anthropic/OpenAI 原生 Provider 协议，兼容 MCP 工具与 Pi Agent 核心（MIT 开源）"
          ]
        },
        {
          "id": "workwit-ai-agent",
          "name": "WorkWit",
          "url": "https://github.com/crane-in-clear-sky/WorkWit-AI-Agent",
          "description": "可私有化部署的企业办公 AI Agent 平台，内置合同审查、简历筛选与 40 多种技能。",
          "icon": "/icons/2a78852277e3b506.png",
          "githubRepo": "crane-in-clear-sky/WorkWit-AI-Agent",
          "features": [
            "提供合同审查、简历筛选等开箱即用的办公场景",
            "集成 Skills、工具、MCP 连接器、定时自动化和长期记忆",
            "支持多租户 RBAC、沙箱执行与 Docker Compose 一键部署"
          ]
        },
        {
          "id": "onebrain-rooms",
          "name": "OneBrain Rooms",
          "url": "https://github.com/0xTaoZ/onebrain-rooms",
          "tag": "Mac Only",
          "description": "专为 Apple Silicon Mac 打造的本地多编码 Agent 群聊工作台，通过共享记忆与订阅额度自动接力，让 Claude Code、Codex、Gemini 等在同一任务中协作。",
          "icon": "/icons/aeaa9dfdc84ae200.jpg",
          "githubRepo": "0xTaoZ/onebrain-rooms",
          "features": [
            "Apple Silicon Mac 原生应用，汇集 Claude Code、Codex、Gemini CLI、DeepSeek Harness 与 Antigravity",
            "共享两层团队记忆，结合 Git 版本化 Markdown 规则和本地 SQLite FTS5 历史证据检索",
            "跨模型供应商跟踪订阅额度，触发限额时按预设模型链自动接力",
            "支持多 Agent 并行对比、行级 Diff 审阅与安全文件撤销"
          ]
        },
        {
          "id": "zack",
          "name": "Zack",
          "url": "https://duozokker.github.io/zack/",
          "description": "面向人与 AI Agent 的共享任务板，把任务、决策和下一步集中在一处，让 Claude、Codex 等不同助手跨会话接力。",
          "icon": "/icons/7c39df4d08929e6c.gif",
          "githubRepo": "duozokker/zack",
          "features": [
            "任务可分配给人或 Agent，Agent 给队友的提议先作为草稿等待对方接受",
            "决策沉淀在 Wiki，未见过原始聊天的助手也能查到团队已达成的共识",
            "阻塞问题集中到一个收件箱，直接批准请求或发回答复，无需找到提问的终端",
            "服务端强制规则：Agent 修改人写的文本变为建议、关闭任务需附证据、每次写入留历史可回滚",
            "通过 MCP、CLI 或 HTTP 接入自有助手；基于 Postgres 自托管，Web 支持英德双语，桌面端覆盖 macOS / Windows / Linux"
          ]
        },
        {
          "id": "mikka",
          "name": "Mikka",
          "url": "https://aspectlylabs.com/mikka",
          "description": "云端优先的多端 Agent 编排协作平台，通过 Coordinator 与 Bot 将任务统一派发至云端沙盒、本机设备或 SSH 服务器中的编码智能体。",
          "icon": "/icons/ba0609e510d4ff82.png",
          "githubRepo": "aspectly-labs/Mikka",
          "features": [
            "本地与云端统一调度：通过守护进程连接本机 Mac/Linux、SSH 服务器与 E2B 云端桌面，并行任务自动使用独立 Worktree 或沙盒",
            "内置协调者与任务流水线：Coordinator 与 Bot 协助澄清需求、派发 Claude Code / Codex 执行并经审阅与 PR 检查验收闭环",
            "工作区统一权限与 BYO 订阅：复用已有 Claude 或 ChatGPT/Codex 订阅与 API Key，统一管控 MCP Server 与设备读写权限",
            "多形态客户端与 MCP 接入：支持 Web、macOS 与 iOS 客户端，可通过 HTTP MCP 直接接入 Claude Code 及 Telegram / Slack"
          ]
        },
        {
          "id": "opc",
          "name": "Buddy (OPC)",
          "url": "https://buddy.20250230.xyz/",
          "description": "面向日常办公的个人 AI 助手，可在聊天中安排任务，自动整理资料、生成文档和表格，并通过手机跟进进度。",
          "icon": "/icons/b567710bfbfb3338.png",
          "githubRepo": "Austin-Patrician/OPC",
          "tag": "Bot",
          "features": [
            "通过飞书、钉钉、企业微信、QQ 机器人或 Telegram 交代任务",
            "汇总网页和附件，生成并预览 Word、Excel、PPT 和 PDF 文件",
            "设置周期任务，监测网页或本地文件变化并发送提醒",
            "通过 Buddy Mobile 在 Android 手机上查看结果、回复确认请求",
            "以 Markdown 文件在本地保存长期记忆，支持查看和回滚历史版本"
          ]
        },
        {
          "id": "cradle",
          "name": "Cradle",
          "url": "https://cradle.wibus.ren",
          "description": "统一管理 AI Agent、开发会话与协作流程的本地优先桌面工作台。",
          "icon": "/icons/85e67d0a2bfcb454.jpg",
          "githubRepo": "wibus-wee/cradle-app",
          "features": [
            "统一运行和管理多模型 Agent、会话、技能与工具",
            "整合工作区、终端、编辑器、Git worktree 与差异审查",
            "提供看板、Agent 委派、定时自动化及插件市场",
            "数据保留在本机，不依赖云端遥测"
          ]
        },
        {
          "id": "dorobot",
          "name": "DoroBot",
          "url": "https://github.com/IwannaYuJie/dorobot",
          "description": "基于 OpenMausBot 的本地多助手聊天工作台，采用复古 QQ 风格界面，可在群聊里分配任务并用手机跟进。",
          "icon": "/icons/5ac9f5db76cef006.png",
          "githubRepo": "IwannaYuJie/dorobot",
          "tag": "Bot",
          "features": [
            "为每个 Bot 单独设置角色、模型和工作区，聊天记录保存在本机",
            "接入 Claude Code、Codex、兼容 ACP 的编程助手或 Ollama 本地模型",
            "在群聊里组织多 Agent 协作，也可开多个独立对话并行处理任务",
            "使用内置浏览器访问网页，通过 MCP 服务和本地技能扩展工具",
            "通过一次性配对在手机浏览器或 PWA 中收发消息、查看进度"
          ]
        },
        {
          "id": "orchbee",
          "name": "Orchbee",
          "url": "https://orchbee.com",
          "description": "把 Claude Code、Codex、Antigravity CLI 等 30 多款 Agent CLI 放进同一空间的终端编排器，让人和 Agent 在同一个会话里并行干活、互相派活。",
          "icon": "/icons/648a2d1546ad7a2e.jpg",
          "githubRepo": "i-need-token/orchbee",
          "features": [
            "Agent 之间互相编排：一个 Agent 可以拉起其他 Agent、给每个分派一部分工作并等待汇总，人从 human-in-the-loop 转为 human-on-the-loop，只在需要时介入",
            "每个子 Agent 独占一个终端：子 Agent 跑在父 Panel 的子终端里，侧栏按项目列出它们的运行状态，等你的会排在最前",
            "一个 Session 三种入口：同一会话可同时从桌面应用、终端界面与 orchbee 命令行接入，关掉窗口 Agent 仍在后台继续跑，SSH 远程机器也可作为 workspace 接入",
            "终端内核来自 Ghostty：基于 Ghostty 核心与 Rust、Zig 实现，Agent 无需改造即可原样运行，另配文件栏、逐条 diff 审阅与全局搜索",
            "识别 30 多款 Agent CLI：Claude Code、Codex、Antigravity CLI、OpenCode、Pi 等开箱可用，沿用各自账号与配置，无遥测、无数据上传"
          ]
        },
        {
          "id": "agy-bot",
          "name": "Agy Bot",
          "url": "https://github.com/JerryXiong/agy-bot",
          "tag": "Bot",
          "description": "面向 Google AI 与 Antigravity 用户的原生多端 AI Messenger，以 Chief 为核心组织专业 Bot 团队，支持官方 ACP 模型和本地大模型。",
          "icon": "/icons/16f93668d2a1e060.png",
          "githubRepo": "JerryXiong/agy-bot",
          "features": [
            "通过官方 Antigravity ACP 接入订阅模型，并支持 Ollama、oMLX、LM Studio 等本地 OpenAI 兼容模型",
            "Chief 可按需创建专业 Bot、委派多步骤任务并汇总执行结果",
            "提供 macOS、iPhone 与 Web/PWA 客户端，支持通过 Tailscale 跨设备配对",
            "支持群组协作、工具调用审批、文件与图片附件及本地数据存储"
          ]
        },
        {
          "id": "harness-relay",
          "name": "Harness Relay",
          "url": "https://harnessrelay.app/",
          "description": "本地任务助手：让 Claude Code、Codex、Grok、Cursor 等十余个编码 Agent 组队，由 Lead Agent 按问题分配角色与话序。",
          "icon": "/icons/62c6deade0416263.png",
          "githubRepo": "Agentic-System-Lab/harness-relay",
          "features": [
            "十二个编码 Agent 混编：7 个闭源 CLI + 5 个开源 Agent（OpenCode、Goose、Cline、OpenHands、Pi），沿用各自登录与工具",
            "每个问题自动组队：Lead Agent 从模板选人或现设计角色、模型、推理强度与话序，也会先问你再开跑",
            "三种对话规则（圆桌 / 并行 / 接力）+ 长期记忆 + 团队检查（受保护路径、提交格式、必须跑通的命令）",
            "自动化与 webhook 触发，产出先进草稿箱等人工发送；支持 Docker 自托管与 GitHub Codespaces 试用"
          ]
        },
        {
          "id": "oryn",
          "name": "Oryn",
          "url": "https://oryn.best",
          "description": "自托管的编程 Agent 工作台，为每个任务提供独立运行环境，可并行修改多个仓库，在浏览器中审查代码或用手机接手远程桌面。",
          "icon": "/icons/1e1a189693dfe3ee.png",
          "githubRepo": "Lynricsy/Oryn",
          "features": [
            "新工作线程默认使用独立的 orb 环境，桌面端也能在本机目录中执行任务",
            "在同一线程中联调多个仓库，查看文件差异和命令输出",
            "通过 Space 协调多个线程，跟踪子 Agent 和后台任务的进度",
            "在收件箱集中处理待确认事项，需要时接手远程桌面",
            "支持浏览器、Windows、macOS、Linux、Android 和 iOS 测试版客户端"
          ]
        },
        {
          "id": "asterism",
          "name": "Asterism",
          "url": "https://asterism.dearain.dev",
          "description": "人与 Agent 共用的桌面环境：在画布上直接创建 Agent，再有向连接它所需的文件夹、笔记、终端与服务，可见即可用。",
          "icon": "/icons/def722e29bef80c8.jpg",
          "githubRepo": "d3ara1n/asterism",
          "features": [
            "一个 Session 把 Agent、文件、笔记、终端与外部服务作为卡片并排放在同一画布上",
            "有向链接决定每个 Agent 能看到哪些资源、能与哪些 Agent 通信，请求开始时捕获链接与配置",
            "用 Agent 角色设定习惯、用 Skill 复用方法，可选用内置角色、导入或自写",
            "会话历史由 SQLite 独立记录，可浏览过去轮次或从更早节点创建分支而不丢失原路径",
            "内置插件提供目录、共享笔记、PTY 终端、Todo/计时器/闹钟、Web 搜索、MCP Host 与 Telegram/Discord/Slack/QQ 桥接",
            "数据全部留在本机无需账号，资源与 Agent 范式均通过公开 SDK 以插件加载，支持 macOS / Windows / Linux"
          ]
        },
        {
          "id": "brigade",
          "name": "Brigade",
          "url": "https://www.brigade.lol",
          "tag": "Bot",
          "description": "开源自托管的 AI 队友团队（Grok Bot 的开源替代），用你已有的 Claude 或 ChatGPT 套餐驱动真正的 Claude Code / Codex，替你写代码、回客户、做营销。",
          "icon": "/icons/1a03058abca48d0b.jpg",
          "githubRepo": "gmpetrov/brigade",
          "features": [
            "每位 teammate 都是登录你自己账号的官方 Claude Code 或 Codex，有岗位、自己的电脑、Apps 与团队记忆，用线程像带新人一样沟通",
            "Needs you 审批：可为每个 teammate 指定哪些动作要等你同意，请求连同原因汇到一个列表，手机上即可答复",
            "多账号堆叠自动切换、独立浏览器与 computer use、Gmail/GitHub/Stripe/Notion/Linear 等 Apps 及任意 MCP server",
            "触发器与定时任务自动开工，可演示一次让 teammate 学会一项任务并写成 skill；共享记忆与资料库",
            "MIT 开源可自托管（Docker Compose 或 Cloudflare Workers），或选 Brigade Cloud 云端电脑 7x24 运行"
          ]
        },
        {
          "id": "openautark",
          "name": "OpenAutark",
          "url": "https://openautark.com",
          "description": "在自己电脑上运行的 AI 团队：经理 Agent 把目标拆给专员并行处理，完成后在聊天里回报，模型自带。",
          "icon": "/icons/359d840af912bbf6.png",
          "githubRepo": "teydra/OpenAutark",
          "features": [
            "经理-专员编排：给一个目标，经理把研究、起草、评审分给不同 Agent 并行推进再汇总",
            "真实动手：在授权下浏览网页、打开应用、读写本地文件，任务进度与归属全程可见",
            "可设定时例程，电脑开机时团队自动接手；支持聊天纠正与实时语音对话",
            "Apache-2.0 开源，可用 ChatGPT / Claude 订阅、自有 API Key 或本地模型；桌面 + Android + iPhone Web"
          ]
        },
        {
          "id": "firespoonyz-pibot",
          "name": "PiBot",
          "url": "https://github.com/FireSpoonYZ/PiBot",
          "description": "基于 Pi 内核的开源多端自托管 AI 助手与 Agent 协同平台，采用「中心管控 + 设备本地执行」架构，覆盖 Windows、Linux、macOS 与 Android。",
          "icon": "/icons/693c056a0e02957c.png",
          "githubRepo": "FireSpoonYZ/PiBot",
          "tag": "Bot",
          "features": [
            "中心管控与本地隐私执行：Docker 自托管 Center 统一管控模型与权限，Bot 工具和会话保留在本地设备真实工作目录运行",
            "跨机 Bot 看板与群聊协同：桌面与移动端共享实时状态看板，支持跨设备 Room 群聊协作、Webhook 与自动 Skill 学习建议",
            "Shower 虚拟屏图形控制：支持在 Windows 桌面、Linux Xvnc 与 Android Shizuku 虚拟屏中执行独立 GUI 自动化任务",
            "全平台后台常驻体验：提供 Tauri 桌面及 Android 客户端，依托 systemd / LaunchAgent / 前台服务实现关窗不中断执行"
          ]
        },
        {
          "id": "touchai",
          "name": "TouchAI",
          "url": "https://Touch-AI.org",
          "description": "随时待命、面向日常任务的跨平台桌面 AI Agent。",
          "icon": "/icons/013b0479def58357.png",
          "githubRepo": "TouchAI-org/TouchAI",
          "features": [
            "提供常驻桌面的 Agent 入口",
            "基于 Tauri 构建轻量跨平台客户端",
            "面向日常操作提供快速任务执行"
          ]
        },
        {
          "id": "real-app",
          "name": "Real",
          "githubRepo": "RazinAleksandr/real-app",
          "url": "https://real-agents.dev/",
          "icon": "/icons/5802d68af7484e23.png",
          "description": "按项目管理多个编程 Agent 会话的桌面工作台，集中显示等待回复的任务，并让 Agent 读写项目笔记和白板。",
          "features": [
            "管理 Claude Code、Codex、Antigravity、Qwen Code、Kimi Code 和 OpenCode 会话",
            "集中查看等待回复的任务，按关键词搜索同一目录中的历史会话",
            "用 Space 区分工作目录及 Claude、Codex 账号",
            "把项目笔记、语音转录或白板图加入对话，也可接收 Agent 写回的笔记",
            "通过 iPhone 测试版或手机浏览器跟进任务并回复"
          ]
        },
        {
          "id": "openbee",
          "name": "OpenBee",
          "url": "https://www.theopenbee.com/",
          "description": "将日常使用的 Claude Code、Codex 或 Pi CLI 转化为全天候值守的 AI 工作团队，支持通过飞书、微信、钉钉、Telegram 等 IM Bot 机器人或桌面随时派遣任务。",
          "icon": "/icons/d475eafcd07b9423.png",
          "githubRepo": "theopenbee/openbee",
          "tag": "Bot",
          "features": [
            "全天候 AI 协作团队：通过协调者 Bee 将 Claude Code、Codex 或 Pi 转化为随时待命的后台团队",
            "9+ 主流 IM 渠道 Bot 接入：无缝打通飞书、微信、企业微信、钉钉、Telegram 等即时聊天工具",
            "聊天即任务交接：在 IM 群聊或私聊中发送需求，结果直接回传当前会话，桌面与 Web 端同步开辟独立卡片",
            "自托管与跨平台运行：支持 Linux、macOS 与 Windows，提供 npm CLI 与开源服务端"
          ]
        },
        {
          "id": "accordagents",
          "name": "AccordAgents",
          "url": "https://accordagents.com",
          "description": "让 Claude Code、Codex、Antigravity 与 Grok Build 在同一项目群聊中分工协作的开源桌面工作台。",
          "icon": "/icons/15b35626246a59ca.png",
          "githubRepo": "juliakrivchikova/AccordAgents-desktop-app",
          "features": [
            "共享上下文的多 Agent 群聊：通过 @ 提及成员、复用角色与提示词，支持成员互相求助、讨论串和跨会话历史",
            "细粒度权限与审批：按成员控制文件、终端和网络权限，提供单次或整段会话审批及自动运行模式",
            "成果与研发工具沉淀：支持带版本、Diff 和签名的 Artifacts，并在对话旁提供文件预览、编辑器与终端",
            "云端成员与手机接力：可在自有 AWS EC2 上运行成员，通过手机 Web 配套入口查看进度和处理审批"
          ]
        },
        {
          "id": "enowx",
          "name": "enowX",
          "url": "https://enowx.ai",
          "description": "跨 Mac、Windows 与自建服务器的原生桌面端 Coding Agent 控制中心，支持并行运行与调度 Claude Code、Codex、OpenCode 等编码智能体。",
          "icon": "/icons/7b7355ac6399ba29.jpg",
          "githubRepo": "enowdev/enowx",
          "features": [
            "原生桌面多 Agent 控制台：集中管理运行在本地或远程服务器上的 Claude Code、Codex 与 OpenCode",
            "GOD of Agents 顶层编排：在多个并发编码智能体之上提供全局任务分解、委派与协同调度",
            "本地优先与零遥测隐私：所有凭据与执行会话本地加密存储，仅在需要时按需连接团队云端",
            "跨平台跨架构支持：支持 macOS、Windows、Linux，提供轻量 Go 静态执行文件与自托管能力"
          ]
        },
        {
          "id": "zelo",
          "name": "Tandem (Zelo)",
          "url": "https://github.com/jenssenc/Zelo",
          "description": "开源、Agent 优先的多租户 Business OS 内核，把垂直业务领域挂载为自治的 Business Cores，同时为 Agent 提供受治理的类型化能力、为人类提供完整操作 GUI。",
          "icon": "/icons/f42244ca742c3560.jpg",
          "githubRepo": "jenssenc/Zelo",
          "features": [
            "零领域表内核：多租户身份、组织 RBAC、跨 Core 对象引用、事务事件、Model Gateway 与共享 UI shell，Base 可零 Core 独立构建运行",
            "每个 Core 同时是 Agent 的结构化能力包（read / simulate / draft / commit、强制领域检查点、版本化提案目标）与人类的完整操作 GUI",
            "两级规划与刚性检查点：Runtime 在租户收紧的能力策略内规划有界 DAG，支持部分重规划并冻结已结算步骤回执",
            "热冷执行分离：快照读与请求级 ACL 投影用于交互式流式，commit 强制 fencing lease、CAS、payload-hash 审批绑定与原始回执对账",
            "TypeScript 5.9 / NestJS 10 / React 19 / Prisma 5.22 / PostgreSQL 17，AI Native 与 OAuth MCP 可选启用"
          ]
        },
        {
          "id": "superagent-desktop",
          "name": "Superagent",
          "githubRepo": "pungme/superagent-desktop",
          "url": "https://superagent.computer",
          "icon": "/icons/bae37c938880aa09.png",
          "description": "支持 Claude Code、Codex 和 Antigravity 的桌面工作台，可在一个主对话里分派任务，用独立 Git Worktree 并行工作。",
          "features": [
            "Conductor 在主对话里分解任务，按状态展示各 Agent 的进度和待确认事项",
            "为并行编码任务分配独立 Git Worktree，并可安排另一个 Agent 审查改动",
            "在内置浏览器中查看页面和测试结果，macOS 版还可连接 iOS 模拟器",
            "使用本机已有的 CLI 登录和订阅维护对话",
            "通过 iPhone 或 iPad 配套应用查看会话并回复问题"
          ]
        },
        {
          "id": "praxi-bot",
          "name": "Praxi Bot",
          "url": "https://emreocel.com/en/projects/praxi-bot/",
          "githubRepo": "emreocell/Praxi-Bot",
          "icon": "/icons/4b50f5d69f4d0d94.png",
          "description": "本地优先的自动化机器人平台，可为每个 Bot 选择模型、配置权限和开支上限，并审批会改变系统状态的操作。",
          "features": [
            "支持本地模型、云端模型 API 和电脑上已安装的编程 CLI",
            "为机器人设置独立模型、权限预设和开支限制",
            "在桌面应用、命令行或 Telegram 中查看任务和处理审批",
            "按计划运行多步工作流，通过 MCP 接入外部工具",
            "提供 Windows 桌面界面，可将 Linux 主机用于后台持续运行"
          ],
          "tag": "Bot"
        },
        {
          "id": "lumi",
          "name": "Lumi",
          "url": "https://letlumi.com",
          "description": "基于 C#/.NET 与 Avalonia 构建的开源跨平台桌面 Agent，直接利用已有的 GitHub Copilot、ChatGPT、API 密钥或本地模型执行代码与文件任务，支持手机端协同。",
          "icon": "/icons/17e9962ad1e1e221.jpg",
          "githubRepo": "adirh3/Lumi",
          "features": [
            "原生 C# 与 Avalonia 跨平台桌面端：支持 Windows、macOS、Linux，兼有 Android 与移动 Web 伴侣",
            "复用已有 AI 订阅：深度接入 GitHub Copilot SDK、ChatGPT 订阅、商业 API 或本地 Ollama 模型",
            "代码、文档与网页全场景覆盖：端到端处理多类型工程文件并可在手机端无缝接续任务",
            "原生 MCP 工具协议扩展：支持 Model Context Protocol 插件，安全扩展外部工具"
          ]
        },
        {
          "id": "savrion",
          "name": "Savrion",
          "url": "https://savrion.app",
          "githubRepo": "savrion-app/savrion",
          "icon": "/icons/ae8d82ea576459b1.svg",
          "description": "用于并行运行 Claude Code、Codex、OpenCode 等编程 Agent 的桌面工作台，可隔离任务并在合并前审查改动。",
          "features": [
            "让多个编程 Agent 并行运行，并为每项任务创建独立 Git Worktree",
            "在任务总览查看进度、回应问题和决定是否合并结果",
            "可让另一位 Agent 审查代码变更，给出待处理问题",
            "在对话旁打开并预览项目文件，可直接编辑文本",
            "提供 Windows 测试版及 macOS、Linux 预览版"
          ]
        },
        {
          "id": "springagent",
          "name": "SpringAgent",
          "url": "https://spring.guoliguoli.cc",
          "description": "面向团队与行业场景的多用户云端 AI Agent 平台（Spring Boot + FastAPI），整合 Web 流式对话、项目工作区、网站直出发布与完整积分计费。",
          "icon": "/icons/ce4e8f7e73e3bb2e.png",
          "githubRepo": "Radiant303/SpringAgent",
          "features": [
            "项目级工作区与网站一键发布：每用户独立多项目空间配合乐观并发控制文件读写，Agent 写入 page/ 目录即可直接托管公网访问",
            "多模型协议与子代理调度：兼容 OpenAI、Anthropic、DeepSeek 与阿里等渠道，内置检索与代码审查子代理及 80% 窗口自动压缩",
            "完整商业级后台与积分体系：内置普通用户/管理员/站长三级权限、兑换码分发、按 token 预冻结多退少补结算与用量日志",
            "个人知识库与 Docker 开箱即用：支持跨项目 Markdown 个人知识库审批写入与联网搜索，提供完整 Docker Compose 一键部署方案"
          ]
        },
        {
          "id": "hyla",
          "name": "Hyla",
          "url": "https://hyla.rpcx.io",
          "description": "知名 Go 专家 smallnest 开源的跨平台原生 Coding Agent 终端（雨蛙 Hyla），支持在 macOS、Windows 和 Linux 上按项目分组管理 Claude Code、Codex、Pi、OpenCode 等会话。",
          "icon": "/icons/55b74bc174b8e4d4.jpg",
          "githubRepo": "smallnest/hyla",
          "features": [
            "专为 Coding Agent 设计的原生终端：基于 Go 与 MyGo/Ghostty 架构，多端原生流畅",
            "项目化会话分组与状态侧栏：按代码工程集中分组管理 Claude Code、Codex、Pi 与开发服务器",
            "跨会话一目了然：侧边栏实时呈现每个 Agent 会话的等待、执行中与完成状态",
            "跨平台覆盖：全面支持 macOS、Windows 与 Linux，无需复杂环境配置"
          ]
        },
        {
          "id": "localmuse",
          "name": "KrewBot (LocalMuse)",
          "url": "https://krewbot.com",
          "description": "面向 Mac 与 iPhone 的开源个人智能体（KrewBot / LocalMuse），把邮箱、日历与浏览器交给住在自己电脑上的助理，支持在 Apple 芯片上完全本地跑模型。",
          "icon": "/icons/54797d73bd8e1501.png",
          "githubRepo": "krewbot-organization/LocalMuse",
          "tag": "Bot",
          "features": [
            "跨邮箱与日历的主动助理：串联 Gmail、Microsoft 365、iCloud、Yahoo 与 IMAP/CalDAV，后台巡检新邮件、日程冲突与待回复事项，给出草稿与待办并在发送前请你确认",
            "自带浏览器与电脑操作：复用本机已登录的 Chrome 会话并可视化接管，支持日历、提醒、联系人、备忘录、信息、文件与快捷指令，⌥Space 全局唤起 Quick Ask",
            "Apple 芯片本地推理：按内存档位一键推荐并下载本地模型（llama.cpp、lamq MLX、DwarfStar），也可复用 Claude / ChatGPT 订阅或任意 OpenAI 兼容端点，切换模型不丢记忆",
            "本地 Markdown 记忆与可扩展：项目、偏好与联系人以可手改、可回溯的 Markdown 文件保存；支持 Skills、远程 MCP、Spaces、Library 与 Vault，可自托管于 Mac 或 Docker Linux，手机经端到端加密中继接入"
          ]
        },
        {
          "id": "specwithcode",
          "name": "SpecWithCode",
          "url": "https://specwithcode.com",
          "description": "免费开源（MIT）跨设备多编码智能体桌面编排器，当某个 Agent 触发额度上限时自动切换备用供应商在同一上下文中无缝续写。",
          "icon": "/icons/54ab8a28f788353a.png",
          "githubRepo": "anton-abyzov/specwithcode",
          "features": [
            "配额耗尽无缝回退（Fallback）：Claude Code 等触发使用上限时自动由 Codex 或其他已配供应商接管同一 worktree 线程继续开发",
            "多机多智能体并排运行：统一调度 Claude Code、Codex 与 GitHub Copilot 等在不同项目或工作树中并行推进任务",
            "面向规范驱动研发（Spec-Driven）：结合 Git worktree、MCP 能力与项目规则约束代码生成轨迹",
            "轻量安装与自带凭据：提供 macOS、Windows、Linux 桌面端与一键服务端安装脚本，使用自有账号与 API Key"
          ]
        },
        {
          "id": "agent-hive",
          "name": "Agent Hive",
          "url": "https://ericwang915.github.io/agent-hive/",
          "description": "【Mac Only】开源原生 Mac 应用，将 Claude Code、Codex、Gemini CLI 与 Cursor 等编码智能体组织为蜂巢协同战队，支持定时排程、事件触发与蜂巢网格看板。",
          "icon": "/icons/80ca904a99fdc3cd.png",
          "githubRepo": "ericwang915/agent-hive",
          "features": [
            "蜂巢化多 Agent 协同：将 Claude Code、Codex、Gemini CLI 等编排为蜂群战队，支持分工与审查闭环",
            "定时排程与事件触发：支持 Cron 定时调度、Git 事件或 Webhook 触发智能体自主执行任务",
            "蜂巢可视化看板 (Honeycomb)：直观监控每只 Agent 的运行状态、日志流与任务进度",
            "纯原生 Mac 体验 (Mac Only)：无缝接入已有 CLI 授权与模型订阅，无需额外配置中转 API Key"
          ]
        },
        {
          "id": "threadlane",
          "name": "Threadlane",
          "url": "https://github.com/wheregmis/threadlane",
          "description": "基于 Rust 构建的原生桌面 Agent 协同工作区，整合项目管理、会话持久化、智能体执行与沙箱 WASI 扩展。",
          "icon": "/icons/05bcaf7a6be5702b.jpg",
          "githubRepo": "wheregmis/threadlane",
          "features": [
            "原生 Rust 高性能工作区：支持多项目工作台切换、持久化会话与统一的终端执行环境",
            "多 Agent 协议适配：支持外部 ACP（Agent Control Protocol）智能体与统一 MCP 工具集成",
            "沙箱化 WASI 扩展体系：通过安全隔离的 WebAssembly 系统接口加载各类自定义开发者工具",
            "跨模型提供商适配与本地执行：支持自由接入主流大模型，保护开发上下文安全"
          ]
        },
        {
          "id": "strado",
          "name": "Strado",
          "url": "https://strado.io",
          "description": "在独立 Git worktree 中并行运行编码 Agent，并用内置 IDE 与浏览器实时验证改动。",
          "icon": "/icons/f1e77775671f1663.png",
          "githubRepo": "strado-io/strado",
          "features": [
            "并行运行 Claude Code、Codex 与 OpenCode，每个任务使用独立 worktree",
            "为每个工作区提供持久会话、终端、内置 IDE 和隔离浏览器预览",
            "支持逐块暂存或丢弃、提交图、推送拉取与合并请求创建"
          ]
        },
        {
          "id": "miolo",
          "name": "Miolo",
          "url": "https://mioloai.com",
          "description": "macOS 与 Windows 桌面应用，让你自己的 Bot 在各自的「空间」里干活，每个空间有自己的数据、看板与机器人。",
          "icon": "/icons/caedc2237b4897e3.png",
          "githubRepo": "migsilva89/miolo",
          "tag": "Bot",
          "features": [
            "Space 即工作单元：邮件、机器、财务、项目各自一个空间，带独立数据与整屏 Board",
            "Bot 有聊天、记忆、工具、定时例程与可学习技能，彼此可对话，改动前先征求你同意",
            "本地优先：自带浏览器、终端与文件能力，模型账号与密钥留在本机；可用 Tailscale 从手机访问",
            "模块化扩展（Electron + Bun），每种空间是一个模块，可自己写或让 Bot 代写；当前为早期版本"
          ]
        },
        {
          "id": "anonhub",
          "name": "AnonHub",
          "url": "https://github.com/awoaCrim/AnonHub",
          "description": "带角色卡和长期记忆的自托管 AI 助手，可接入 QQ、微信私聊和群聊，也能处理文件、邮件和日程。",
          "icon": "/icons/d6c2858895b77e0d.png",
          "githubRepo": "awoaCrim/AnonHub",
          "tag": "Bot",
          "features": [
            "用角色卡设定性格和说话方式，跨会话记住偏好与经历",
            "按群设置 Bot 的回复条件，结合引用、提及和连续消息理解上下文",
            "在独立工作区中处理文件，按计划执行任务并主动通知结果",
            "连接 Gmail、Google 日历和云端硬盘，整理邮件、日程和文档",
            "支持网页、桌面端和 Android 客户端，可通过 MCP 服务或扩展接入其他工具"
          ]
        },
        {
          "id": "angel-engine",
          "name": "Angel Engine",
          "url": "https://github.com/AkaraChen/angel-engine",
          "description": "协议无关的 Coding Agent 驱动引擎与工作台，以 Rust 核心和统一适配器贯通 Codex、ACP、Claude、Cursor 等多种智能体运行时。",
          "icon": "/icons/d903ef32072e074e.jpg",
          "githubRepo": "AkaraChen/angel-engine",
          "features": [
            "协议中立抽象：统一适配 Codex、ACP、Claude Code、Cursor、Cline 等",
            "纯 Rust 高性能状态机内核与共享传输层设计",
            "跨语言生态：提供 Node.js N-API 原生绑定与 TypeScript SDK",
            "内置 Electron 跨平台桌面客户端与运行时性能 Profiler"
          ]
        },
        {
          "id": "vermes",
          "name": "Vermes",
          "url": "https://github.com/donghzs/vermes",
          "description": "开箱即用的中文自进化 AI Agent，融合 Skillhub 技能生态，具备经验自进化与 30+ 内置开箱即用技能。",
          "icon": "/icons/2bf1fd4e239396fe.png",
          "githubRepo": "donghzs/vermes",
          "features": [
            "自进化智能体：从运行经验中学习并自主创建与改进技能",
            "30+ 内置开箱即用技能，支持通过 Skillhub 技能商店一键扩展",
            "深度适配国内大模型：预置 DeepSeek、Qwen、GLM、OpenAI 与 Ollama",
            "全平台终端命令行与对话支持（macOS / Windows / Linux）"
          ]
        },
        {
          "id": "bebok",
          "name": "Bebok",
          "url": "https://github.com/henrykbrzoska/bebok",
          "description": "Rust 构建的本地优先 AI 编程 Agent IDE，将多智能体编排、权限控制、代码编辑、终端与浏览器验证整合在同一桌面应用。",
          "icon": "/icons/cfea6c16d48e0096.png",
          "githubRepo": "henrykbrzoska/bebok",
          "features": [
            "本地 Agent 引擎与多智能体舰队：内置多种任务预设，支持并发子 Agent 委派、监督、看门狗与前端自动验证",
            "多模型与 CLI Agent 接入：支持 12 种模型供应商及 OpenAI/Anthropic 兼容服务，也可调用 Claude Code、Codex 等本机 CLI",
            "一体化 IDE 与安全控制：提供代码索引、编辑器、Git、终端、调试器和检查点回退，配合细粒度权限规则",
            "浏览器、MCP 与远程协作：支持 Chromium 控制、双向 MCP、SSH 持久终端及会话链接或二维码共享"
          ]
        },
        {
          "id": "qunica",
          "name": "Qunica",
          "url": "https://qunica.cc/",
          "description": "本地优先的多智能体群聊协作工作台，将人与内置/外部 ACP CLI 智能体放进同一项目房间规划、分工并就地交付代码。",
          "icon": "/icons/33273acb9ed807d2.png",
          "githubRepo": "sligter/qunica",
          "features": [
            "四种群拓扑路由：内置 mesh、star、hierarchical、ring 发言规则，支持有界顺序调度与主持人动态调度",
            "外部 CLI Agent 无缝入群：通过 ACP 协议直接接入本机 Claude Code、Codex、Pi、OpenCode 与 DSH，不保存第三方凭据",
            "共享上下文与受守卫执行：成员共用对话、笔记与工作目录，硬性拦截高危命令并在破坏性 Shell 操作前触发审批",
            "全跨端本地优先架构：基于 Tauri 2 + Rust + SQLite 构建，覆盖 Windows、macOS、Linux、Android 及 Docker 服务模式"
          ]
        },
        {
          "id": "droi",
          "name": "Droi",
          "url": "https://github.com/kkkk2323/droi",
          "description": "为 Factory Droid 打造的跨平台原生客户端（Mac、Windows 与 iPhone），基于 Go (MyGo) 与 Expo 构建，在一个窗口与手机端协同管理 Droid 会话。",
          "icon": "/icons/e2f824ec2e418963.png",
          "githubRepo": "kkkk2323/droi",
          "features": [
            "Factory Droid 原生客户端：统一窗口管理 Factory Droid 编码会话，告别散乱终端",
            "桌面与 iPhone 跨端协同：基于 Go (MyGo) 桌面底座与 Expo iOS 应用，随时在手机与电脑间同步 Droid 任务",
            "多工作区与快速切换：支持在多个工程项目、会话分支与任务目标间无缝穿梭",
            "轻量极速与原生体验：借助 MyGo 纯 Go 桌面技术栈，实现毫秒级启动与极低资源开销"
          ]
        },
        {
          "id": "nuttle",
          "name": "Nuttle (囤囤鼠)",
          "url": "https://nuttle.dev/",
          "description": "本地优先的桌面信息采集与任务助理（囤囤鼠）：把群聊、帖子、视频字幕与本地文件沉淀为可检索知识库，再交给 Claude Code 或 Codex 拆解执行、手机审批。",
          "icon": "/icons/afcb8213f2d4a8dd.png",
          "githubRepo": "shiyue1250/nuttle",
          "features": [
            "边浏览边沉淀的个人资料库：随手归档帖子全文与回复树、群聊（微信 / 飞书）、视频字幕、邮件与本地文件夹，数据留在本机、不发额外请求也不代你滚动",
            "不只是聊天而是跑任务：内置 Bot 把需求拆成清单，在你自己登录的 Chrome 中读取资料并执行，产出落到 Outputs 并逐条附引用来源，可加运行时间做定时任务、把成功流程存成可复用方法",
            "项目与可分享产出：每个目标建一个项目，绑定文件夹、群聊与知识并运行 Claude Code / Codex 会话，按实际进展生成周报；产出分级 Draft / Ready / Sent，可加密只读分享并追踪浏览反馈",
            "本地 MCP 与手机协同：应用开启即在 localhost 提供 MCP 服务，Claude Code、Cursor、Codex 均可直接调用资料库与浏览器；手机端扫码配对后可派任务、审批步骤与查看结果"
          ]
        },
        {
          "id": "noob",
          "name": "Noob",
          "githubRepo": "LVtomatoJ/noob",
          "url": "https://lvtomatoj.github.io/noob/",
          "icon": "/icons/5fa07ae0af49c470.png",
          "description": "部署在自己电脑上的个人 Agent，可调度已登录的 Claude Code、Codex 或 Antigravity，在多台机器之间分配任务。",
          "features": [
            "由主机规划并调度工作，将任务交给符合条件的在线设备",
            "通过浏览器或桌面端交代任务、查看进度和回复审批卡片",
            "按计划或事件触发自动化任务，汇总运行结果",
            "按任务加载技能，可审核 Agent 根据纠正提出的技能更新",
            "支持用手机浏览器访问，可将网页添加到主屏幕"
          ]
        },
        {
          "id": "hostlet",
          "name": "Hostlet",
          "url": "https://hostlet.dev",
          "description": "本地 Agent CLI 协作宿主：以「主题」为单位的树状工作台，让 Claude Code、Codex、Gemini、Kimi、opencode 在同一议题下分工、交叉评审与交接。",
          "icon": "/icons/1077eacee8ddaa8b.png",
          "githubRepo": "mindfn/hostlet",
          "features": [
            "主题与产物优先：每个主题是引用树上的节点，自带摘要、文件/作品与内建查看器（Markdown + Mermaid/数学公式、PDF、Office、表格、媒体），聊天降级为协作组件，项目文件夹仅作可选 refs",
            "自带 Agent CLI 混编：内置 claude、codex、agy（Gemini）、kimi、opencode 五个适配器加通用 ACP，不同模型族可在同一主题里实现、交叉评审并交接工作",
            "薄微内核与显式边界：只保留一个声明式操作接口 entry.op，Agent 与成员操作受 loopback 隔离、Origin 校验与人工批准 / 多成员签名卡约束",
            "本地优先、文件为底：主题、摘要、产物与密钥以纯文件存于 ~/.hostlet/，SQLite（hostlet.db）承载索引、轮次与投递状态，无云账号与厂商锁定",
            "热重载插件工作台：可插拔 workbench 与 PDL 插件以可信本地 Node.js 代码扩展流程，覆盖软件研发、研究、旅行与个人事务等场景"
          ]
        },
        {
          "id": "mana-code",
          "name": "MANA Code",
          "url": "https://code.manatech.ai/",
          "description": "轻量原生 AI 编码工作区，将 Agent 会话、终端、代码编辑与 Git 审查整合在一起，支持独立 worktree 并行任务。",
          "icon": "/icons/4c24a203501a6ca0.png",
          "githubRepo": "MANA-Learn/mana_code",
          "features": [
            "为每个 Agent 任务建立独立 Git worktree，隔离源仓库和并行会话",
            "实时查看 Agent 变更 Diff，支持行内/并排审阅及 hunk 级暂存",
            "集成文件编辑、终端、任务提醒与受保护的回滚恢复",
            "支持 Windows、macOS 与 Linux；使用用户自行安装和登录的 Agent CLI"
          ]
        },
        {
          "id": "monolith",
          "name": "Monolith",
          "url": "https://github.com/amine123max/Monolith",
          "description": "本地优先、BYOK 且支持多 Agent 协作的桌面 AI 客户端。",
          "icon": "/icons/0a76ff7491d9ec0e.jpg",
          "githubRepo": "amine123max/Monolith",
          "features": [
            "兼容 OpenAI 与 Anthropic 协议的多模型接入",
            "支持多 Agent 协作与本地模型运行",
            "在本地加密保存凭据与对话数据"
          ]
        },
        {
          "id": "hivra",
          "name": "Hivra",
          "url": "https://hivra.cloud",
          "description": "开源、可自托管的 AI Agent 计算机控制平面与本地优先 CLI，为每个 Agent 提供持久终端、共享记忆、舰队编排和隔离沙箱，也支持 Hivra Cloud 托管算力。",
          "icon": "/icons/9ce55645b3ecf6ea.png",
          "githubRepo": "hivra-cloud/hivra",
          "features": [
            "自托管控制平面：通过 Docker Compose 在笔记本、家庭服务器或 VPS 部署，提供本地操作者认证与 Agent、计算机管理",
            "持久终端与 Agent 工具链：Hivra CLI 支持 Agent 设置、Host Mode、共享终端与 stdio MCP",
            "跨 Agent 共享记忆与舰队编排：提供 hivra-mem、主机连接器、局域网发现和多机任务协同",
            "隔离沙箱与多运行时：支持 Claude Code、Codex、Hermes、OpenClaw、Agent Zero、Aeon 等 Agent 运行时"
          ]
        },
        {
          "id": "coseat",
          "name": "Coseat",
          "url": "https://coseat.chat",
          "description": "把本机命令行助手、远程机器上的 Agent 和云端工作流拉进同一群聊，按职责分工并共享文件。",
          "icon": "/icons/c4c4b75a9245d55f.png",
          "githubRepo": "Xiaohei-dsy/coseat",
          "features": [
            "将 Claude Code、Codex、Gemini 和 Dify 工作流等添加为联系人",
            "自动探测本机命令行助手，通过配对码连接远程机器",
            "按成员职责自动分配任务，或用 @ 指定多位助手依次完成编码和审查",
            "每个群有独立的共享文件夹，可分别设置各助手的读写权限",
            "切换到开发工作台，使用分屏终端、Git Worktree、编辑器和代码差异审阅"
          ]
        },
        {
          "id": "even",
          "name": "Even",
          "url": "https://even.dev",
          "description": "面向人与 Agent 并肩工作的桌面工作区，将真实终端、可驱动浏览器、本地模型、自托管服务与默认拒绝的权限治理收进同一窗口。",
          "icon": "/icons/2a88fc94205b488e.svg",
          "githubRepo": "evenworkspace/even",
          "features": [
            "共享真实工具：多款编码 CLI 在真实终端窗格并行运行，Agent 可通过 MCP 操作完整标签页浏览器",
            "本地 AI 与服务栈：支持 llama.cpp 离线模型、本地虚拟机及 Docker 一键部署 n8n、Postgres、Ollama 等服务",
            "凭据保险库与千款连接器：Vault 加密保存敏感信息，Even Connect 将 1000+ SaaS API 作为工具直接提供给 Agent",
            "默认安全治理：签名 Agent 包、默认拒绝能力、独立 Git worktree、凭据代理与哈希链审计记录"
          ]
        },
        {
          "id": "herdrup-desktop",
          "name": "Herdrup Desktop",
          "url": "https://github.com/jerryfane/herdrup-desktop",
          "description": "基于 MyGo 构建的 Herdr 桌面状态看板客户端，将 herdrup iOS 应用的 Agent 监控与请求审批面板无缝带入 macOS、Linux 与 Windows 桌面。",
          "icon": "/icons/61c6e02eae7d34a5.jpg",
          "githubRepo": "jerryfane/herdrup-desktop",
          "features": [
            "桌面端 Agent 状态监控看板：在电脑屏幕上实时掌控所有连接的 AI 编码 Agent 进度",
            "专注请求审批流：支持“仅看我的请求”过滤模式，快速审批智能体的高危权限申请",
            "系统托盘与桌面通知：Agent 完成任务时通过系统通知和胶囊指示器即时提醒",
            "基于 MyGo 跨平台底座：极低内存消耗，跨 macOS、Windows 和 Linux 一致体验"
          ]
        },
        {
          "id": "holm",
          "name": "Holm",
          "url": "https://tony-sha.github.io/holm/",
          "githubRepo": "tony-sha/holm",
          "icon": "/icons/68809eaf819253d6.svg",
          "description": "为 Claude Code、Codex 等编程助手提供原生界面的 A2UI 与 MCP 工作台，可将模型需要的参数和审批转为交互面板。",
          "features": [
            "用 SwiftUI 原生组件展示表单、任务拓扑、代码差异和日志",
            "以浮动选择或确认面板接收人工输入，将结构化结果返回 Agent",
            "通过本地 MCP 服务运行界面工具，并按权限控制读写",
            "预览 Agent 提议的改动，可在 Time Machine 中查看和回滚版本",
            "提供 macOS 主应用和可在 Xcode 构建的 iOS 配套端"
          ]
        },
        {
          "id": "knack",
          "name": "Knack",
          "url": "https://github.com/Maidang1/knack",
          "description": "跨平台 AI Agent 技能管理器桌面应用：在一个视图里统一管理、共享和修复 Claude、Codex、Cursor 等工具分散的本地 Skills。",
          "icon": "/icons/0c608b5a7c38b924.jpg",
          "githubRepo": "Maidang1/knack",
          "features": [
            "统一 Agent 技能管理中心：集中查看 Claude、Codex、Cursor、Hermes 等工具的本地 Skills",
            "技能健康与断链检测：自动扫描各智能体配置中的断链、废弃依赖与同名冲突",
            "跨 Agent 技能共享与迁移：一键将某个工具优秀的 Skill 复制共享给其他 Agent 使用",
            "跨平台原生桌面端：覆盖 Windows、macOS 与 Linux，水豚萌趣图标设计，开箱即用"
          ]
        },
        {
          "id": "posse",
          "name": "Posse (Mac Only)",
          "url": "https://github.com/syanbo/posse",
          "description": "专为 AI 编码 Agent 打造的 macOS 原生终端管理器，支持 Claude Code、Codex、Cursor CLI 与 Grok Build 并排运行、状态集中掌控、手机远程管理与 Mac 桌面远控。",
          "icon": "/icons/d12ffeea287c5107.jpg",
          "githubRepo": "syanbo/posse",
          "features": [
            "macOS 原生编码 Agent 终端管理：专为 Mac 设计，集成高性能 libghostty 终端内核",
            "多 Agent 并排协作：在一处同时运行与观察 Claude Code、Codex、Cursor CLI 与 Grok Build",
            "手机跨端漫游管理：离开电脑也能通过手机查看 Agent 执行状态并实时交互",
            "远程桌面与权限控制：支持在移动端直接查看 Mac 桌面并进行远程控制与权限确认"
          ]
        },
        {
          "id": "ambo",
          "name": "Ambo",
          "url": "https://geragaraza.com/apps/ambo/",
          "githubRepo": "geragarazagh/ambo",
          "icon": "/icons/9af362df7d925448.png",
          "description": "Apple 设备上的编程 Agent 图形客户端，可在 Mac 运行 Antigravity、Claude Code 或 Codex，并用 iPhone 或 iPad 继续会话。",
          "features": [
            "在图形界面中使用 Antigravity、Claude Code 或 Codex",
            "通过 Apple 芯片 Mac 运行编程会话",
            "从 iPhone 或 iPad 连接正在运行的 Mac",
            "由 Mac 上的 Agent 读取和修改项目文件、执行命令",
            "提供 macOS 安装包和 iPhone、iPad 配套应用"
          ]
        },
        {
          "id": "hergo",
          "name": "Hergo",
          "url": "https://maidang1.github.io/hergo/",
          "description": "基于 MyGo 底座的原生 Herdr 桌面客户端，将工作区、Git Worktrees、AI 编码智能体与多窗格终端集中在同一窗口中。",
          "icon": "/icons/0c608b5a7c38b924.jpg",
          "githubRepo": "Maidang1/hergo",
          "features": [
            "原生跨平台桌面客户端：基于 MyGo（Go + 原生 Webview）打造，支持 macOS、Windows 与 Linux",
            "深度整合 Git Worktrees：每个分支和编码 Agent 拥有完全独立的工作树与执行环境",
            "多窗格终端与 Agent 协同：在一个窗口中并排调度多个 Coding Agent 与开发终端",
            "毫秒级极速启动：无重度运行时负担，开箱即用集成工作区状态看板"
          ]
        },
        {
          "id": "minicode",
          "name": "MiniCode",
          "url": "https://github.com/oysterhyd/minicode",
          "description": "面向本地代码仓库的原生 AI 编程工作台，提供统一的 Agent 运行核心，支持 Windows Desktop、CLI 与 TUI 三种工作方式。",
          "icon": "/icons/0b57d6867505d8de.jpg",
          "githubRepo": "oysterhyd/minicode",
          "features": [
            "原生 AI 编程工作台：基于 Rust 构建，极致轻量快速，面向本地代码工程深度优化",
            "一个核心三种交互方式：无缝支持 Windows 原生桌面、终端 CLI 与沉浸式 TUI",
            "共享 Agent Harness 底座：统一管理模型配置、上下文推理与工具调用",
            "极低资源占用与本地隐私：完全本地化运行与管理，不产生多余遥测数据"
          ]
        },
        {
          "id": "atlas",
          "name": "Atlas",
          "url": "https://github.com/gvenusleo/Atlas",
          "description": "基于 Go 语言与 MyGo 构建的通用桌面 AI Agent，具备全权限文件与命令执行能力，专注于极简快速的本地自动化任务。",
          "icon": "/icons/3e8ce3a6b2c03400.png",
          "githubRepo": "gvenusleo/Atlas",
          "features": [
            "纯 Go 语言桌面智能体：基于 Go 和 MyGo 架构编写，单文件静态编译，轻量无冗余",
            "全权限本地执行能力：直接赋予文件系统读写与终端命令操作能力，无需繁琐确认交互",
            "极简自研运行时：围绕本地特定自动化任务设计，专为高效执行打造",
            "跨平台支持：原生兼容桌面操作系统"
          ]
        },
        {
          "id": "baggy",
          "name": "Baggy",
          "url": "https://zucchinievader.github.io/baggy/",
          "description": "桌面端多 Bot 协同群聊助手，支持一对一对话或将多个具有独立人设、模型、记忆与工作目录的 Bot 放入群聊中协作接力。",
          "icon": "/icons/69a8a036ddf817a8.jpg",
          "githubRepo": "zucchiniEvader/baggy",
          "tag": "Bot",
          "features": [
            "桌面多 Bot 群聊协同：在群聊中同时容纳多个不同职责的 Bot，轮流协作推进复杂目标",
            "独立记忆与工作目录：每个 Bot 拥有独立的人设描述、模型偏好、长期记忆与专属工作文件夹",
            "队长 Chef 自主调度：内置协调者 Chef 智能分解任务，经用户确认后动态分配或新建队友",
            "跨平台原生桌面端：覆盖 macOS、Windows 与 Linux，本地优先运行与安全控制"
          ]
        },
        {
          "id": "mux",
          "name": "Mux",
          "url": "https://github.com/nomyfan/mux",
          "description": "基于 MyGo 打造的 herdr-core (hc) 原生跨平台 GUI 客户端，为 Coding Agent 终端运行时提供优雅的可视化多会话控制。",
          "icon": "/icons/e4244526ca36c90f.png",
          "githubRepo": "nomyfan/mux",
          "features": [
            "herdr-core 官方原生 GUI：为强大的编码智能体终端运行时提供直观的原生桌面交互",
            "基于 MyGo 跨平台技术：纯 Go 语言跨平台客户端，极速启动与低内存占用",
            "明暗双色主题自适应：精心打磨的高质感现代开发者界面设计，支持无缝暗色模式",
            "集中监控与会话管理：一站式掌握多个并发 Coding Agent 的执行进度与输出"
          ]
        },
        {
          "id": "oscar-agent",
          "name": "Oscar Agent",
          "url": "https://gitlab.com/ArkHost/oscar-agent",
          "description": "托管于 GitLab 的 Rust 单二进制本地 AI 智能体，支持 Lua 脚本扩展、审批门控沙盒与端到端加密聊天网关。",
          "icon": "/icons/a93e636337603e11.png",
          "features": [
            "零运行时依赖单二进制：Rust 编译约 35MB 静态可执行文件，无需安装 Python 或 Node.js 即可运行全屏 TUI 与后台服务",
            "审批门控与边界隔离：支持 auto/ask/never 三级审批模式与最终拒绝策略，高危命令强制拦截确认并生成脱敏审计日志",
            "多平台加密聊天网关：内置 Matrix（支持端到端加密）、Telegram 与 Discord 网关，可随持久会话与长期记忆进化 Skills",
            "Lua 扩展与自由模型路由：支持通过 Lua 扩展自定义工具，按模型族路由 OpenCode Go、OpenRouter、Anthropic 与 OpenAI Compatible 接口"
          ]
        },
        {
          "id": "opencode-rune",
          "name": "OpenCode (Rune)",
          "url": "https://opencode.ai",
          "description": "以 Rust 与 Rune 引擎从零重写的桌面客户端，抛弃 Electron 与 Chromium，原生覆盖 macOS / Windows / Linux，并可经 WebGPU 在浏览器中运行，官方称比原版轻快 10–100 倍。",
          "icon": "/icons/2e646f1c9dfc2fa9.png",
          "githubRepo": "anomalyco/opencode-rune",
          "features": [
            "Rust + Rune 原生重写：不启动 Chromium、不依赖 DOM，启动与渲染开销大幅下降，官方称比原版快 10–100 倍且更省资源",
            "Windfoil GPU 文字渲染：直接从字形矢量轮廓在 GPU 上计算覆盖度，缩放与滚动时文字始终锐利",
            "原生引擎栈：Ghostty-VT 终端标签、虚拟化语法高亮与分屏 diff、GPU 生成式 UI 与矢量流程图、Office 预览、Hex 本地语音听写",
            "一套代码多端运行：macOS / Windows / Linux 安装包 + 浏览器 WebGPU 版，内置 63 种语言含 RTL，Psychoscript 插件支持热重载"
          ]
        }
      ]
    },
    {
      "id": "pi-agents",
      "icon": "π",
      "name": "Pi类Agent",
      "order": 2,
      "sites": [
        {
          "id": "oh-my-openagent",
          "name": "OmO (oh-my-openagent)",
          "url": "https://omo.dev",
          "description": "基于 Pi 分支 Senpi 打造的终端 AI Agent，通过多模型协作与任务编排，将复杂目标拆解为可并行执行并验证的工作流。",
          "icon": "/icons/9ea52a88b8b4b4ca.jpg",
          "githubRepo": "code-yeongyu/oh-my-openagent",
          "features": [
            "基于 Pi 的 Senpi 引擎运行，以 omo 命令启动终端 Agent",
            "支持多模型协作、图式任务编排与并行 Agent，面向研究、演示文稿和软件开发等任务",
            "内置长期记忆、模型路由、Skills 与浏览器使用能力",
            "提供 macOS、Linux、Windows 原生安装包，也可通过 npm 或 Bun 安装"
          ]
        },
        {
          "id": "oh-my-pi",
          "name": "oh-my-pi (omp)",
          "url": "https://omp.sh",
          "description": "基于 Pi 打造的编程智能体「全家桶」：内置 60+ 模型供应商、31 个内置工具、LSP 与真实调试器，把 IDE 级能力直接接入终端 Agent。",
          "icon": "/icons/de7f3bf12621e946.jpg",
          "githubRepo": "can1357/oh-my-pi",
          "features": [
            "IDE 级工具链：LSP 接入每次写入（重命名经 workspace/willRenameFiles 联动改写）、真实调试器 DAP、进程内 ripgrep/glob/find 与自研 bash 引擎，macOS / Linux / Windows 同一二进制原生运行",
            "子 Agent 与 Advisor 评审：task 在隔离 worktree 中并行分派并返回带类型的结果，Agent Hub 可实时查看与干预；可再配一个模型以 advisor 角色逐轮点评主 Agent",
            "代码执行与 Hashline 编辑：持久 Python 与 Bun 内核可回调 Agent 工具，按内容哈希锚点编辑显著减少 Token；支持时间旅行流规则、/review 分级评审与 /collab 实时共享会话",
            "项目记忆与开放生态：retain / learn / recall 维护项目级长期记忆，兼容 AGENTS.md、CLAUDE.md、Skills、MCP 与 OpenCode 配置，并可通过 ACP 在 Zed 等编辑器内直接驱动"
          ]
        },
        {
          "id": "qm",
          "name": "QM",
          "url": "https://github.com/yc-software/qm",
          "description": "Y Combinator 开源的多人企业级 AI Agent Harness，支持团队在 Slack 与 Web 中协同调度隔离沙箱智能体。",
          "icon": "/icons/272e25a08ab652b6.png",
          "githubRepo": "yc-software/qm",
          "features": [
            "团队级多人协作架构：为每位成员提供隔离工作区与沙箱，同时支持在公共频道中多 Agent 协同",
            "自托管与企业级基础设施：原生支持部署至 Fly.io 或 AWS，具备完整的身份认证与权限策略引擎",
            "模块化执行核心：解耦 Harness、会话存储与沙箱环境，自由集成 Claude Code、Codex 等主流 Agent",
            "断点续跑与持久化运行：会话日志、智能体运行时与执行沙箱独立隔离，支持服务重启后无缝恢复"
          ]
        },
        {
          "id": "ekko-studio",
          "name": "Ekko Studio (原 Hermes Studio)",
          "url": "https://ekkostudio.xyz",
          "description": "本地优先的多 Agent 桌面应用与 Web 控制台，支持 Hermes、Claude Code、Codex、Pi、DSH 等主流智能体与可视化工作流。",
          "icon": "/icons/714dd474fa9bb329.jpg",
          "githubRepo": "EKKOLearnAI/ekko-studio",
          "features": [
            "统一运行对话、多 Agent 群组协作、可视化工作流与编码任务",
            "提供本地优先会话、工具调用链路追踪与生成文件实时预览",
            "统一调度 Hermes、Ekko、Claude Code、Codex、Pi 与 DSH 等运行时",
            "支持跨平台桌面客户端（Windows/macOS）与自托管 Docker/Web 控制台"
          ]
        },
        {
          "id": "pi-desktop",
          "name": "PI-Desktop",
          "url": "https://pi-docs.aiuo.net",
          "description": "可拆卸的本地优先 AI Agent 桌面工作台，集成 Rust 主机核心、Pi Agent 编排与插件驱动扩展生态。",
          "icon": "/icons/f568c0dddf6c9bf9.png",
          "githubRepo": "vastsa/PI-Desktop",
          "features": [
            "独立桌面工作空间：为 Project、Session、Review 与 Preview 提供独立的桌面工作环境，不依附于特定 IDE 或终端",
            "深度支持 Pi 智能体编排：内置 Pi Agent Harness 与 Subagent 协作调度，支持复杂编程任务分解与执行",
            "本地优先与模型自由：工程资产与执行状态完整留存本地，任意切换与接入各类开源与商业大模型",
            "全方位插件驱动生态：面板、视图、Widget、MCP 工具与后台服务均支持用户按需插件化扩展"
          ]
        },
        {
          "id": "linger",
          "name": "Linger",
          "url": "https://heylinger.com",
          "description": "开源端侧个人智能体 Harness，通过高效模型-Harness 协同设计在普通消费级电脑上全本地运行 Claude 级智能大脑。",
          "icon": "/icons/1bc162f5ee1474b3.png",
          "githubRepo": "simplexai-labs/linger",
          "features": [
            "端侧全本地高效推理：无需将隐私数据上传云端，在普通消费级 Mac 与 PC 上流畅运行高智力 Agent",
            "模型与 Harness 协同设计 (Co-Design)：结合 PolyStrata 与 Strata 架构优化调度吞吐与显存利用",
            "主动型个人助手 (Proactive Agent)：支持主动提醒、智能任务规划与长期工作流自主跟进",
            "完全开源与去中心化：打破科技巨头对 AI 运行时的垄断，让每个人都拥有完全受控的本地 AI 伙伴"
          ]
        },
        {
          "id": "openhanako",
          "name": "HanaAgent (OpenHanako)",
          "url": "https://github.com/liliMozi/openhanako",
          "description": "兼具长期记忆、自定义人格与主动行动能力的开源私人 AI 助理与多 Agent 桌面工作台，面向日常办公与跨平台远程协作打造。",
          "icon": "/icons/9dbe4613cc9f670f.png",
          "githubRepo": "liliMozi/openhanako",
          "features": [
            "记忆、人格与角色卡包：支持自定义人格模板与长期记忆系统，Agent 与 Skills 均可一键打包为本地优先 zip 分享迁移",
            "多 Agent 群聊与书桌空间：每位 Agent 拥有独立工作桌（Desk）与便签任务流，支持频道群聊协作及相互委派",
            "双层安全沙盒与全套工具：结合 PathGuard 四级访问控制与操作系统级沙盒，覆盖终端、网页浏览、截图及 Cron 心跳巡检",
            "多端互联与丰富扩展：原生接入 Telegram、飞书、QQ 与微信机器人，托管 /mobile/ PWA 及 LAN 远端连接并兼容社区 Skills 与插件"
          ]
        },
        {
          "id": "apache-maka",
          "name": "Apache Maka",
          "url": "https://github.com/apache/maka",
          "description": "以可恢复事件记录为核心、覆盖桌面与终端入口的本地优先 Agent 工作区。",
          "icon": "/icons/55e812c6cb97fd0b.png",
          "githubRepo": "apache/maka",
          "features": [
            "以追加式日志保存消息、工具调用与权限决策",
            "统一桌面、TUI、CLI 与评估的 Agent 运行时",
            "支持本地数据、沙箱权限、崩溃恢复与会话分支"
          ]
        },
        {
          "id": "frontier-agent",
          "name": "FrontierAgent",
          "url": "https://www.apodex.ai",
          "description": "面向长周期研究与文件工作的开源 Agent 运行时、终端产品及评估套件。",
          "icon": "/icons/1e5dd412a1216dd7.jpg",
          "githubRepo": "ApodexAI/FrontierAgent",
          "features": [
            "提供单 Agent ReAct 与并行 Agent Team 工作流",
            "在任务级沙箱中完成研究、文件处理与交付",
            "内置任务看板、操作审批、运行追踪与评估工具"
          ]
        },
        {
          "id": "gentle-shell",
          "name": "gentle-shell",
          "url": "https://gentlemanprogramming.com/gentle-shell/",
          "description": "为 Pi 而生的终端编码工作台：并行编码 Agent、实时任务与 Git diff 同屏，配合 Engram 持久记忆与三档权限控制。",
          "icon": "/icons/9c50ee926f0dbcc9.png",
          "githubRepo": "Gentleman-Programming/gentle-shell",
          "features": [
            "Pi 原生（gentle-pi 包，npm 与 pi.dev 双渠道安装）：终端即工作台，el Gentleman 负责把意图收敛成范围、下一步与可复核证据，最终决定权始终在你",
            "ODD 有机驱动开发：按理解度、风险与可续性给任务定级，小活儿内联跑完不派子 Agent，只有无法从 git diff 恢复的工作才落成一份 feature 文档并镜像进 Engram",
            "理由驱动的专注子 Agent：只读 explorer、并行 writers、独立 verifier 各自独立进程并带模型 / Token / 成本 / 耗时实时卡片，父子可互相提问与回传结果",
            "Gentle Changes 与 Gentle Tower：alt+g 两栏查看会话仓库及全部子 Agent worktree 的 Git 状态与懒加载 diff，像素楼宇视图按楼层管理各会话成本与待办",
            "Normal / Auto / YOLO 三档权限：Auto 用独立推理核验动作，YOLO 给已定范围的长跑放行但破坏性操作仍需当场确认；Web 端只监听 127.0.0.1 且每次启动换新 token"
          ]
        },
        {
          "id": "zerostack",
          "name": "zerostack",
          "url": "https://gi-dellav.github.io/zerostack/",
          "description": "受 Pi 与 OpenCode 启发的轻量 Rust 终端编程智能体，支持多模型、可切换任务模式、Git worktree 与并行子 Agent。",
          "icon": "/icons/1720554af54ab463.png",
          "githubRepo": "gi-dellav/zerostack",
          "features": [
            "多模型接入：支持 OpenRouter、OpenAI、Anthropic、Gemini、Ollama 及自定义模型供应商",
            "任务模式与提示链：在 code、plan、review、debug 等系统提示词模式间切换，并按配置衔接规划、实现与评审阶段",
            "并行子 Agent 与 Git worktree：分派代码探索任务，在独立工作区间切换，并支持长任务循环执行",
            "会话与可选扩展：提供保存、恢复和上下文压缩，可按编译特性启用 MCP、ACP、持久记忆与生命周期 Hooks",
            "轻量终端体验：Crossterm 界面支持 Markdown、滚动选择与推理显示，提供 macOS/Linux 构建，Windows 支持尚未测试"
          ]
        },
        {
          "id": "pi-gui",
          "name": "pi-gui",
          "url": "https://www.pi-gui.com/",
          "description": "基于 Pi 编程智能体运行时的跨平台桌面工作台，将并行任务线程、Git worktree、代码审查、终端与文件编辑整合在同一窗口。",
          "icon": "/icons/b1d19c0b16803454.png",
          "githubRepo": "minghinmatthewlam/pi-gui",
          "features": [
            "复用 Pi 原生运行时：与 Pi CLI 共享会话、模型、认证、工具和 Skills 配置，支持按线程选择供应商与推理强度",
            "并行线程与隔离工作区：任务可在当前目录或独立 Git worktree 中运行，支持固定、分组、归档及线程间协作",
            "内置代码审查：查看未提交改动、分支对比或单轮修改，逐文件暂存与取消暂存，并支持会话分叉和回退",
            "一体化工作台：在对话旁使用真实终端、文件浏览器、编辑器与扩展标签页，保留各任务的独立布局",
            "定时任务与扩展：支持定时提示词任务、运行完成通知、Skills 与扩展管理，提供 macOS、Linux 和 Windows 安装包"
          ]
        },
        {
          "id": "poco-claw",
          "name": "poco-claw",
          "url": "https://github.com/poco-ai/poco-claw",
          "description": "专注于团队协同的高颜值 OpenClaw 替代方案，提供频道化工作区、安全沙箱运行环境与 Claude Code 驱动的协作智能体。",
          "icon": "/icons/b30c63f17744e7d1.jpg",
          "githubRepo": "poco-ai/poco-claw",
          "features": [
            "类 Discord/Slack 风格的持久化服务器与频道讨论树工作区",
            "安全隔离的 Docker 沙箱执行环境",
            "底层由 Claude Code 推理核心与多模型路由强力驱动",
            "原生内置即时通讯（IM）支持与团队协作权限控制"
          ]
        },
        {
          "id": "pideck",
          "name": "PiDeck",
          "url": "https://github.com/ayuayue/PiDeck",
          "description": "开源的 Pi 与 DSH 桌面工作台，在本地项目目录中统一管理 Pi Agent 会话，支持导入 Codex 与 Claude 会话，融合多项目工作区、Git 集成与内置终端。",
          "icon": "/icons/344ba8486ab35cee.jpg",
          "githubRepo": "ayuayue/PiDeck",
          "features": [
            "统一管理 Pi 与 DSH 编码 Agent 会话",
            "支持导入并浏览恢复 Codex、Claude 本地历史会话",
            "多项目工作区、Git 状态可视化与内置终端集成",
            "图形化模型路由配置、插件扩展与参数管理",
            "基于 Electron + React 19 + TypeScript 构建的跨平台桌面应用"
          ]
        },
        {
          "id": "pibot",
          "name": "Pi Bot",
          "url": "https://pibot.space",
          "description": "基于 Pi 内核打造的开源本地优先桌面 AI 智能体团队，支持多 Agent 群聊协作、Computer Use 屏幕操作、浏览器自动化与 MCP 协议扩展。",
          "icon": "/icons/0c8de6c09611ad7e.jpg",
          "githubRepo": "w01fb0ss/PiBot",
          "tag": "Bot",
          "features": [
            "基于 Pi 智能体内核：轻量灵活的微内核架构，支持多 Named Agent 在群聊中多工协同",
            "Computer Use 屏幕与终端控制：支持自主规划、运行终端命令、编辑本地文件与桌面图形交互",
            "MCP 标准协议支持：无缝接入 Model Context Protocol 工具生态与外部数据源扩展",
            "安全执行审批与跨平台：高风险操作强制人工审批，覆盖 macOS、Windows、Linux 与 Android"
          ]
        },
        {
          "id": "pi-agent-desktop",
          "name": "Pi Agent Desktop",
          "url": "https://pi.348580.xyz",
          "description": "无需配置环境或终端命令即可使用的跨平台 Pi 编码 Agent。",
          "icon": "/icons/a033af1fafd28c10.jpg",
          "githubRepo": "abcwyc/pi-agent-desktop",
          "features": [
            "下载后即可开始使用，无需配置开发环境",
            "提供接近 Claude Code 的桌面编码体验",
            "支持跨平台安装与项目操作"
          ]
        },
        {
          "id": "pi-pocket",
          "name": "Pi Pocket",
          "url": "https://tannermidd.github.io/pi-pocket/",
          "description": "基于 Pi Durable 构建的移动优先、多人协作且可断点续跑的 Pi 编码智能体 Web 与桌面工作台，支持本地电脑启动会话并在手机端随时审阅 Diff 与协同指挥。",
          "icon": "/icons/fb7473c2ee4267db.png",
          "githubRepo": "TannerMidd/pi-pocket",
          "features": [
            "Pi Durable 持久化续跑与定时跟进：服务重启后自动恢复运行上下文，并支持预约巡检与 Pull Request 状态持续追踪",
            "移动优先与多人实时协同：电脑本地运行代码会话，支持手机端审阅 Diff、排队发送跟进指令及邀请协作者同步围观或接管引导",
            "IM Relay 双向桥接与多会话 PiP：支持接入 Discord、Slack、Telegram 与 Matrix 对话触发任务，并通过画中画（PiP）并行盯看多个会话",
            "Agent Teams 编排与内置沙盒工具：支持子智能体/团队协同回传、内置 Chromium 浏览器操作与产物预览，并可分叉至独立 Git worktree 试验",
            "全端运行形态与远程访问：支持 npm/npx、Windows/macOS 桌面安装包、Termux（Android）、Docker/Nix 及 LAN、Tailscale 与 Cloudflare 安全远程连接"
          ]
        },
        {
          "id": "gooey-pi",
          "name": "GooeyPi",
          "url": "https://github.com/am-will/gooey-pi",
          "description": "将 Pi、OMP 与 Prime Agent 汇集到同一界面的跨平台桌面编码工作区。",
          "icon": "/icons/efb252dca711d55c.jpg",
          "githubRepo": "am-will/gooey-pi",
          "features": [
            "在同一工作区切换 Pi、OMP 与 Prime Agent",
            "整合项目、Git、终端、浏览器与并行会话",
            "支持定时任务、MCP、技能及语音输入"
          ]
        },
        {
          "id": "pi-app",
          "name": "Pi App",
          "url": "https://github.com/justhil/pi-app",
          "description": "为 pi-agent 打造的简洁桌面图形界面。",
          "icon": "/icons/78f82cd71d58a23d.jpg",
          "githubRepo": "justhil/pi-app",
          "features": [
            "用图形界面操作 pi-agent",
            "集中管理对话与 Agent 会话",
            "提供桌面化的任务执行体验"
          ]
        },
        {
          "id": "pi-harness",
          "name": "Pi-Harness",
          "url": "https://wangmiaozero.github.io/pi-harness-website/",
          "description": "Pi Coding Agent 的运维超集，在原生 Pi 之上为运行观测、策略与预算治理、检查点恢复、评估及多智能体编排提供统一桌面工作台。",
          "icon": "/icons/0189b0b03bba6ca0.jpg",
          "githubRepo": "wangmiaozero/pi-harness",
          "features": [
            "完整保留原生 Pi：智能体循环、会话、上下文、工具与模型仍由 Pi 驱动，Pi-Harness 只在其外增加可视化工作区与运维控制面",
            "可观测与可恢复：Runs、Trace、Replay、Run Compare 与 Evaluation 记录每次工具活动与结果；Policy、Budget、Checkpoints 与 Recovery 支持恢复、分叉与重试",
            "多智能体团队编排：Agent Teams、Task DAG 与 Worktrees 拆分依赖任务、在 Pi 智能体间传递结果并隔离各自改动，支持评审门禁与交接",
            "开箱即用的跨平台桌面端：macOS / Windows / Linux 安装包内置 Pi 与 Node.js，另含 SkyDive 屏幕共享与远程操作，可用免费模型或自带 API Key 配置供应商"
          ]
        },
        {
          "id": "dscode",
          "name": "DSCode",
          "url": "https://dscode.ai",
          "description": "由 DeepSeek 驱动、面向实际开发任务的开源编码 Agent。",
          "icon": "/icons/15ff9b6110574c37.png",
          "githubRepo": "thinkany-ai/dscode",
          "features": [
            "以 DeepSeek 模型驱动编码任务",
            "支持理解项目并执行代码修改",
            "提供开源的 Agent 工作流"
          ]
        },
        {
          "id": "chasen-pi-agent-desktop",
          "name": "Pi Agent Desktop (Chasen)",
          "url": "https://chasen-liao.github.io/pi-agent-desktop/",
          "description": "以个人极简版 Codex 为目标、围绕 Pi 编程智能体打造的 Electron 桌面客户端。",
          "icon": "/icons/2e1b8e711bc061fc.png",
          "githubRepo": "Chasen-Liao/pi-agent-desktop",
          "features": [
            "提供 Plan、Ask 与 Full 三种 Agent 安全模式",
            "集成长期记忆、会话分支及模型切换",
            "通过界面管理 MCP、扩展、Skill 与工具权限"
          ]
        },
        {
          "id": "pix",
          "name": "PiX",
          "url": "https://github.com/huang-sh/PiX",
          "description": "非线性的 Pi 智能体工作台：把会话组织成不断生长的图，任意节点都能分叉新分支，上下文随分支切换，并支持多栏对照与 Pixie 编排。",
          "icon": "/icons/8ceb42f2b45fbd17.jpg",
          "githubRepo": "huang-sh/PiX",
          "features": [
            "非线性会话图：每一轮对话是一个节点，可在任意用户消息处分叉、续接或克隆当前分支，死路保留在图谱中随时回头",
            "上下文跟随分支：每个分支拥有独立对话与上下文面板，最多可将 3 个分支固定为并排聊天栏对照，回复直接在当前分支上继续生长",
            "原生 Pi 会话与扩展：会话即标准 Pi 会话文件，可继续在 Pi 生态中使用；内置 Pi 1.10.0、MCP / Codemode、桌面控制与全文搜索扩展，GUI 与 CLI 共享后台宿主",
            "Pixie 与 Canvas 协作：可让 Pixie 把任务委派给画布上的多个 Agent 并追踪各分支进度；提供 macOS / Windows / Linux 桌面端与 pix 终端命令"
          ]
        },
        {
          "id": "prometheus",
          "name": "Prometheus",
          "url": "https://github.com/Mouseww/Prometheus",
          "description": "开源可自托管的跨端 AI Agent 工作台，TUI、桌面、Web 与安卓共用同一会话，支持对话中途无缝切换 Pi、Claude Code、Codex 与 OpenCode。",
          "icon": "/icons/a2dd34c90da89ea7.jpg",
          "githubRepo": "Mouseww/Prometheus",
          "features": [
            "会话内实时切换 Agent 运行时：对话中途可随时在 Pi、Claude Code、Codex、OpenCode 与 ACP 智能体间切换，上下文无损延续",
            "四端统一会话续接：桌面端（Tauri 2）、Web 浏览器、TUI 终端与 Android 客户端共用一套服务端与协议，出门手机无缝续接",
            "隐私面罩与先问再做防线：写文件与命令执行前弹窗完整确认，连接串与密钥等机密在出网前经 Veil 隐私面罩脱敏换化名",
            "万物皆插件与自主目标推进：通过 definePlugin 扩展网关、知识库、MCP、Computer Use 与内置浏览器，支持 /goal 连续循环执行"
          ]
        },
        {
          "id": "piwork",
          "name": "piwork",
          "url": "https://github.com/robotbird/piwork",
          "description": "基于 Pi Agent SDK 的团队 AI Agent 平台，将多用户对话、技能管理、沙箱执行、项目工作区与组织权限整合在一个 Web 应用中。",
          "icon": "/icons/cca0e25d43bb11ac.png",
          "githubRepo": "robotbird/piwork",
          "features": [
            "提供多用户流式对话、文件附件与个人文档库",
            "通过 Pi Agent SDK 支持 Skills、Pi Packages 与可选网页搜索插件",
            "bash、read、write、edit 等工具可在 Docker 或 OpenSandbox 运行时隔离执行",
            "支持项目工作区、定时任务、聊天协作及组织成员与模型权限管理"
          ]
        },
        {
          "id": "pi-kit",
          "name": "pi-kit",
          "url": "https://github.com/Soverius-AI/pi-kit",
          "description": "面向 Pi 编码智能体的跨平台桌面客户端，基于 Electron、Angular、NestJS 与 AG-UI / CopilotKit 构建，在对话内完成项目开发、变更评审与工具执行。",
          "icon": "/icons/6d2aec583142c9f9.png",
          "githubRepo": "Soverius-AI/pi-kit",
          "features": [
            "持久化项目会话：按项目保留对话与历史，支持后台 Agent；可接 Anthropic API、OpenAI 登录或密钥、自定义 OpenAI 兼容端点、LiteLLM 与本地模型",
            "对话旁的全套工程面板：文件树、Git 变更、代码评审、终端与桌面浏览器同屏协作，支持语音输入与截图附件，无需离开对话即可验收改动",
            "Git worktree 并行任务：为并行任务自动创建工作树隔离改动，内置合并回主分支（merge-back）与结果追踪",
            "MCP 工具与生成式 UI：接入 MCP 工具与应用、连接器、技能及提示词模板，经 AG-UI 把工具结果渲染成对话内交互界面；提供 macOS / Windows / Linux 安装包"
          ]
        },
        {
          "id": "picove",
          "name": "PiCove",
          "url": "https://github.com/Skitre/PiCove",
          "description": "面向 Pi Coding Agent 的原生可视化跨平台桌面工作区，集中管理会话流程、工具调用链路、模型路由与扩展包。",
          "icon": "/icons/5c9000e99f264975.jpg",
          "githubRepo": "Skitre/PiCove",
          "features": [
            "提供 Windows 与 macOS 原生桌面工作台体验",
            "实时可视化呈现智能体对话过程与工具调用链路",
            "统一管理多会话、多模型与 Agent 扩展包",
            "深度集成 Pi Coding Agent 协议与运行环境"
          ]
        },
        {
          "id": "pi-flash",
          "name": "Pi-Flash",
          "url": "https://github.com/danielbill/pi-flash",
          "description": "用 Rust 为 Pi 打造的 Windows 极速 Shell 与桌面工作台，集成内置终端、源码编辑、多会话 Agent 管理与插件市场。",
          "icon": "/icons/6975ef6ee5db110f.png",
          "githubRepo": "danielbill/pi-flash",
          "features": [
            "多 Agent 会话管理：会话按项目分组可恢复、重命名、置顶与逾期清理，支持消息级分支、/plan 计划模式以及运行中排队或插话",
            "异步子代理与定时任务：子任务可并发派发给自定义子代理，耗时命令转后台执行并自动通知；定时任务支持五档周期、错过补跑与日志留痕",
            "模型与扩展生态：内置模型管理（Provider 登录、API Key 加密保存、模型白名单与价格拉取），统一管理技能、Pi 原生扩展、子代理、MCP 与 Pi Dev / PF 插件市场",
            "工程工作区：多标签终端（alacritty + ConPTY，默认 PowerShell）、文件树与全文搜索替换、对齐 Zed 的源码编辑与 Markdown 预览、Git 暂存与 diff 查看"
          ]
        },
        {
          "id": "pi-blood",
          "name": "pi-blood",
          "githubRepo": "arhen/pi-blood",
          "url": "https://github.com/arhen/pi-blood",
          "icon": "/icons/93782799914f89dd.svg",
          "description": "用 Blood 语言移植 Pi 的终端编程 Agent，以独立可执行程序运行，目前处于 Alpha 阶段。",
          "features": [
            "在终端启动原生程序，支持调用命令与使用 JavaScript 编排工具",
            "内置子 Agent、目标、工作模式等功能",
            "支持接入 Radius、OpenAI、Anthropic 和 OpenCode",
            "通过嵌入的 QuickJS 运行 JavaScript 脚本与扩展",
            "提供 macOS、Linux 发行版和 Windows 预览版"
          ]
        },
        {
          "id": "finch-agent",
          "name": "Finch Agent",
          "url": "https://www.finchwork.app",
          "description": "基于 Pi 构建、支持本地文件与多模型接入的轻量桌面 AI Agent。",
          "icon": "/icons/0a5badbafe893020.png",
          "githubRepo": "finchtoys/finch-releases",
          "features": [
            "支持 macOS 与 Windows 桌面应用",
            "读取授权的本地文件并跨会话记忆上下文",
            "通过 mini tools、Skills 与 MCP 扩展能力",
            "支持 13+ 云模型提供商及本地模型"
          ]
        },
        {
          "id": "zeno",
          "name": "Zeno",
          "url": "https://github.com/aletheics/zeno",
          "description": "面向 pi 编程智能体的 Codex 风格桌面外壳（Zeno），将模型配置、包、会话和工具完全保留在原生 ~/.pi/agent 侧直接复用。",
          "icon": "/icons/3e2a8904f2c4213b.png",
          "githubRepo": "aletheics/zeno",
          "features": [
            "原生 pi 配置零迁移：直接读写本机 ~/.pi/agent 与 PI_CODING_AGENT_DIR 中的模型、API 密钥、工具与扩展包并恢复上次工作区",
            "Codex 风格会话工作台：提供侧边栏、会话时间线、输入框以及支持热重载与隔离调试的开发模式（ZENO_ISOLATED）",
            "内置安全隔离与浏览器预览：除 Electron 43 桌面壳外还提供独立浏览器时间线预览与落地页工作流",
            "跨平台桌面打包与自动更新：发布 Windows NSIS、macOS（Apple Silicon/x64 DMG）与 Linux AppImage/deb 安装包并支持启动检查更新"
          ]
        },
        {
          "id": "nekocode-desktop",
          "name": "NekoCode Desktop",
          "url": "https://code.nekofun.top/",
          "description": "基于 Pi 内核的开源 Electron 桌面端编码 Agent，内嵌浏览器与真实 PTY 终端，支持 OpenUI 动态应用生成、KaTeX 公式、GitHub 工作流与原生插件扩展。",
          "icon": "/icons/c097ce18da0e7631.png",
          "githubRepo": "ChuxinNeko/NekoCodeDesktop",
          "features": [
            "内置 Pi 内核与原生插件体系：Electron 主进程直驱 AgentSession，支持 nekocode.plugin.json 扩展自定义工具、命令与生命周期",
            "OpenUI 动态应用与交互预览：对话中直接生成带表格、图表、弹窗的交互小应用及前端预览，并支持本地 KaTeX 数学公式渲染",
            "完整研发与 GitHub 工作台：集成 unstaged/staged/branch Diff 审查、真实 node-pty 终端、可停靠浏览器与验收中心",
            "全端覆盖与定时自动化：支持 Interval/Daily/Cron 周期提示词自动执行，提供 Windows/macOS/Linux 桌面端及 Android/iOS 伴侣"
          ]
        },
        {
          "id": "openpipal",
          "name": "OpenPipal",
          "url": "https://github.com/yuanlang12/OpenPipal",
          "description": "开源可视化 macOS Agent 桌面应用，免终端开箱即用，支持专属 Agent 定制与定时自动化。",
          "icon": "/icons/20c0a06b45477207.png",
          "githubRepo": "yuanlang12/OpenPipal",
          "features": [
            "开源可视化 macOS 原生客户端：无需命令行，连接 OpenAI 兼容模型即可开箱使用",
            "独立专属 Agent 定制：为每项工作定制专属 Agent，具备独立指令、记忆、技能与任务",
            "屏幕与应用上下文感知：支持应用跟随、屏幕感知与跨应用聚焦粘贴交互",
            "纯本地直连通信：所有请求直接发往自定义端点，零中转服务器保障数据隐私"
          ]
        },
        {
          "id": "pi-wm",
          "name": "Pi-Wm",
          "url": "https://wuming-official.pages.dev/",
          "description": "基于 Pi 的开源本地优先 AI 编程工作台，集成文件编辑、Git 差异、Playwright 浏览器验证、Computer Use 与 Agent Teams 多智能体协作。",
          "icon": "/icons/0f172b0d85da2c39.png",
          "githubRepo": "333-wg/pi-wm",
          "features": [
            "Agent Teams 团队与子任务编排：支持负责人拆解共享任务、配置依赖关系与成员消息流转，并可保存复用角色成员模板",
            "浏览器自动验证与桌面操控：Agent 可驱动独立 Playwright 浏览器截图排错，并可在 Windows 上开启 Computer Use 操作桌面软件",
            "统一项目工作台与手机远程接续：整合本地编码、Git、终端、MCP 与 Skills，支持扫码安全配对手机端查看进度并控制任务",
            "自选模型与媒体扩展：支持接入自有 API Key 或 Claude/ChatGPT/Grok 本地授权，提供 Windows、macOS 桌面端与 Web 工作台"
          ]
        },
        {
          "id": "agentpod",
          "name": "AgentPod",
          "url": "https://github.com/caicaicai/AgentPod",
          "description": "基于 Pi 引擎的可自托管多租户 AI Agent 服务，提供沙盒代码执行。",
          "icon": "/icons/c3b905c60ed73be7.jpg",
          "githubRepo": "caicaicai/AgentPod",
          "features": [
            "按用户隔离会话、记忆与工作区",
            "在隔离 Linux 命名空间和 cgroup 中执行代码",
            "提供 Vue 对话界面、SSE 流式输出与可分享产物"
          ]
        },
        {
          "id": "marshall-pi-agent-desktop",
          "name": "Pi Desktop (Marshall)",
          "url": "https://github.com/MarshallEriksen-Neura/pi-agent-desktop",
          "description": "为 pi 编程智能体打造的 iOS 毛玻璃风格桌面端，通过 Rust 桥接真实 pi --mode rpc 进程，集会话恢复、终端与 SQLite 离线历史于一体。",
          "icon": "/icons/5824e122286ccc26.jpg",
          "githubRepo": "MarshallEriksen-Neura/pi-agent-desktop",
          "features": [
            "真实 pi --mode rpc 桥接：Rust 端通过 JSONL 双向管道原生驱动 pi CLI，对话、内置 xterm 终端与 CodeMirror 6 编辑器共享上下文",
            "离线优先与多目标执行：基于 SQLite 持久化离线聊天记录，支持 SSH 远程工作区目标执行与控制",
            "审阅式 Git 工作流：Repository Inspector 严格分离 Fetch 与集成，支持不可变快照下的仅快进、Merge 与线性 Rebase",
            "全端桌面与移动端支持：提供 Windows、macOS、Linux 安装包与 Android APK，并集成签名校验自动更新"
          ]
        },
        {
          "id": "pi-n",
          "name": "Piⁿ (Pi-n)",
          "url": "https://github.com/zhexusun10/Pi-n",
          "description": "基于 Pi 的本地优先 AI 编码工作台，削减 harness tax：一句 Hi 后上下文仅约 1.17k tokens（Codex 约 18k），可用一个 Pi 编码，也可把任务编译成多个并行执行。",
          "icon": "/icons/6be581fe577e1311.png",
          "githubRepo": "zhexusun10/Pi-n",
          "features": [
            "默认启用五个插件：pi-trim 精简系统提示、pi-simple-timeout 给 bash 设 120s 超时、pi-continuity 恢复中断回合、pi-better-web-search 补上网搜、pi-goal-rail 用 /goal 复核完成声明",
            "原生工作台：详细工具/推理/Diff 检查与极简一行摘要一键切换，含内联高亮 diff、停靠 PTY 终端、会话分支、图片卡片组与 prompt 缓存指标",
            "Compile 模式把目标编译成确定性 Rust 执行图（DAG），执行循环内无 Supervisor LLM，支持 2–40 个有界 worker、隔离工作区与节点级恢复",
            "Ambient Hook（实验）：后台监听脚本接收事件，由 Pi 判断该做什么以及是否值得打断你，监听与过滤无需模型调用",
            "100% 兼容 Pi 生态（MCP、Skills、models.json），提供 macOS / Windows 安装包与 Linux 浏览器构建，可经 T3 Code ACP 远程使用"
          ]
        },
        {
          "id": "pui",
          "name": "PUI",
          "url": "https://anbeeld.com/projects/pui",
          "githubRepo": "Anbeeld/PUI",
          "icon": "/icons/7b09f9c0df431295.png",
          "description": "将原版 Pi 及其生态组件组合成编程工作台，提供桌面客户端、浏览器界面、子 Agent 和长任务目标管理。",
          "features": [
            "在 Windows、macOS 桌面端使用 Pi，也可通过 Pi Web 或 PWA 访问",
            "用 Explorer 和 Worker 子 Agent 处理只读调查和独立任务",
            "用目标管理追踪长任务，在后台运行构建、测试或开发服务器",
            "集成网页搜索和 Playwright MCP，可操作浏览器并检查页面",
            "沿用原版 Pi，可发现仓库技能并在上下文压缩后找回必要信息"
          ]
        },
        {
          "id": "beichen-pi-desktop",
          "name": "北辰 Pi 桌面端",
          "url": "https://github.com/opopile/beichen-pi-desktop",
          "description": "面向本地部署模型的极简 Pi Agent 平台，具备显式上下文生命周期控制与 Token 实时仪表。",
          "icon": "/icons/5e06b80fe269835c.png",
          "githubRepo": "opopile/beichen-pi-desktop",
          "features": [
            "本地优先极简架构：支持 Ollama、LM Studio、vLLM 与云端模型，凭据经 Windows 级加密存储",
            "精细化上下文治理：提供 Quantum Collapse 与 Ghost Payload 控制，并内置实时 Token 仪表",
            "双工作区与多主题：提供 Chat / Agent 双操作模式，内置 7 套精美主题与 Windows 安装包及免安装版"
          ]
        },
        {
          "id": "orb",
          "name": "Orb",
          "url": "https://github.com/OrdalieTech/orb",
          "description": "由 Ordalie 开源的轻量纯 Go 语言 Pi 编码智能体实现，以 SDK 优先设计并提供静态单二进制 CLI，与 Mario Zechner 的官方 Pi 协议严格互通。",
          "icon": "/icons/df648189623902f6.png",
          "githubRepo": "OrdalieTech/orb",
          "features": [
            "纯 Go 语言精简重写：摆脱庞大运行时依赖，编译为超轻量无外部依赖的静态单二进制文件",
            "严格保持与官方 Pi 协议兼容：线缆协议、扩展行为与会话格式对齐上游 Pi，可与官方生态无缝混用",
            "SQLite 与 JSONL 原生支持：内置 SQLite 本地持久化状态，支持 Pi 标准 JSONL 格式导入导出",
            "SDK 优先架构设计：不仅是交互式终端 CLI，更能作为 Go 语言模块直接嵌入任意应用或服务中"
          ]
        },
        {
          "id": "nexu",
          "name": "Nexu",
          "url": "https://nexu.io",
          "description": "将本地 Agent 一键连接微信、飞书、Slack 与 Discord 的客户端。",
          "icon": "/icons/81e94dbdce63dbfc.png",
          "githubRepo": "nexu-io/nexu",
          "features": [
            "连接微信、飞书、Slack 与 Discord",
            "兼容 Claude Code、Codex 与多种 LLM",
            "支持 BYOK、OAuth 与本地优先运行"
          ]
        },
        {
          "id": "pi-web",
          "name": "Pi Web (只读)",
          "url": "https://ct-jyjntc.github.io/pi-web/",
          "description": "将聊天、文件、Git 与终端整合在一起的安静桌面应用（仓库已归档只读）。",
          "icon": "/icons/8d1a1e26920a1bf2.jpg",
          "githubRepo": "ct-jyjntc/pi-web",
          "features": [
            "在一个界面整合聊天、文件与终端",
            "内置 Git 工作流支持",
            "为 Pi Agent 提供低干扰桌面体验",
            "官方 GitHub 仓库已归档为只读状态"
          ]
        }
      ]
    },
    {
      "id": "vertical-agents",
      "icon": "▦",
      "name": "垂直类Agent",
      "order": 3,
      "sites": [
        {
          "id": "openbb",
          "name": "OpenBB",
          "url": "https://openbb.co",
          "description": "面向分析师、量化研究与 AI Agent 的开放金融数据平台，统一连接并分发多源数据。",
          "icon": "/icons/91509b1859b02d6a.png",
          "githubRepo": "OpenBB-finance/OpenBB",
          "features": [
            "统一接入专有、授权及公开的股票、期权、加密资产和宏观金融数据",
            "通过 Python、REST API、Excel、Workspace 与 MCP 向下游应用提供数据",
            "支持量化分析、研究仪表盘以及金融 AI Copilot 和 Agent 工作流"
          ]
        },
        {
          "id": "gpt-academic",
          "name": "GPT 学术优化 (gpt_academic)",
          "url": "https://github.com/binary-husky/gpt_academic",
          "description": "【突出学术优化】专为科研与学术论文打造的实用化大模型交互智能体，深度优化学术论文润色、精读翻译、文献解析与代码自译解。",
          "icon": "/icons/7b3b591c31fe2c4c.jpg",
          "githubRepo": "binary-husky/gpt_academic",
          "features": [
            "【核心：学术全流程优化】专为学术科研深度定制：支持论文一键语法纠错、学术行文润色、段落翻译与全文研读",
            "PDF 与 LaTeX 论文深度解析：一键翻译与精简总结 PDF/LaTeX 论文，保留公式与文献排版结构",
            "代码工程项目自译解剖析：支持对 Python、C++ 等复杂开源项目进行全仓函数调用链分析与自动化架构总结",
            "模块化函数插件与多模型并行：支持并行问询多种大模型对比学术论点，全面兼容云端商业与本地开源大模型"
          ]
        },
        {
          "id": "deeptutor",
          "name": "DeepTutor",
          "url": "https://deeptutor.info",
          "description": "【突出学习辅导导师】香港大学开源的终身个性化 AI 学习辅导导师智能体系统，通过多智能体协同提供启发式全天候个性化教学辅导。",
          "icon": "/icons/b2e6405ce1a21dd9.jpg",
          "githubRepo": "HKUDS/DeepTutor",
          "features": [
            "【核心：学习辅导导师】终身个性化私人导师：根据学生的知识储备与认知节奏，动态制定循序渐进的辅导路径",
            "启发式交互教学与答疑：采用引导式提问（苏格拉底教学法）而非直接抛出答案，培养自主思考与解题能力",
            "多智能体协同教学生态：调度学科专家、教学策略、知识检索与进度评估等多角色 Agent 共同参与辅导",
            "深度检索与知识点掌握追踪：结合领域知识库 RAG 与长效记忆，精准绘制学习者知识图谱并查漏补缺"
          ]
        },
        {
          "id": "openviking",
          "name": "OpenViking",
          "url": "https://openviking.ai/",
          "description": "火山引擎开源的 Agent 上下文数据库，将记忆、知识和技能统一组织为可浏览的长期记忆系统。",
          "icon": "/icons/ba3a64372b984cfe.jpg",
          "githubRepo": "volcengine/OpenViking",
          "features": [
            "以 viking:// 虚拟文件系统统一管理 Agent 记忆、资源与技能",
            "通过 L0 摘要、L1 概览、L2 详情分层加载，降低上下文与 Token 消耗",
            "采用目录递归检索并记录可观测的检索轨迹，便于调试记忆召回",
            "会话提交后自动提取用户偏好与 Agent 经验，持续形成长期记忆"
          ]
        },
        {
          "id": "bettafish",
          "name": "BettaFish (微舆)",
          "url": "https://github.com/666ghj/BettaFish",
          "description": "【突出舆情分析系统】微舆（BettaFish）：人人可用的多 Agent 舆情分析系统与热点趋势预测平台，从零构建不依赖第三方框架，打破信息茧房并辅助决策。",
          "icon": "/icons/efb8ecbd3a617534.jpg",
          "githubRepo": "666ghj/BettaFish",
          "features": [
            "【核心：舆情分析系统】人人可用的多 Agent 协同舆情分析系统：全自动打破信息茧房，精准还原舆情全貌与发展脉络",
            "多渠道全网数据实时聚合：覆盖主流社交媒体、资讯与社区论坛，自动化感知突发热点并进行情感倾向研判",
            "趋势预测与推演模型：基于多维度分析推演舆情发酵走向，输出具有参考价值的研判报告与应对策略建议",
            "零依赖轻量原生实现：从零自主实现 Agent 核心通信与任务调度，无需臃肿框架即可私有化低成本部署"
          ]
        },
        {
          "id": "rscode",
          "name": "RSCode",
          "url": "https://rscode.app",
          "description": "用 Rust 与 GPUI 重建的轻量 VS Code 工作台，兼顾原生桌面性能与 VS Code 扩展生态。",
          "icon": "/icons/d814991162e9f753.jpg",
          "githubRepo": "rokartur/rscode",
          "features": [
            "基于 Rust 与 GPUI 构建，提供原生桌面代码编辑工作台",
            "运行 Bun 扩展宿主，兼容 VS Code 扩展生态并默认使用 Open VSX",
            "支持 macOS、Linux 与 Windows",
            "专注编辑器核心体验，不包含 AI 功能、遥测及 Microsoft 在线服务"
          ]
        },
        {
          "id": "agent-orchestrator",
          "name": "Agent Orchestrator",
          "url": "http://aoagents.dev/",
          "description": "专为编程智能体（Coding Agent）集群打造的可视化编排与监督 IDE，支持 Claude Code、Codex 等 25+ 种 Harness，实现从规划、并行编码到合并审查的全流程协同。",
          "icon": "/icons/5673eaefca32f7ea.png",
          "githubRepo": "Untrivial-ai/agent-orchestrator",
          "features": [
            "专为编程智能体设计：全流程编排、监督与集群管理（Coding Agent IDE）",
            "兼容主流智能体 Harness：原生支持 Claude Code、Codex 等 25+ 种运行时",
            "基于 Git Worktree 的隔离并行编码与自主任务分发",
            "全自动 CI 修复、代码冲突解决与 Pull Request 审查交付",
            "实时 Kanban 看板：全局追踪每个智能体的工作进度与分支状态"
          ]
        },
        {
          "id": "banana-slides",
          "name": "Banana Slides",
          "url": "https://github.com/Anionex/banana-slides",
          "description": "支持模板与素材输入、可导出可编辑文件的原生 AI PPT 生成器。",
          "icon": "/icons/92f3212c97d933ed.png",
          "githubRepo": "Anionex/banana-slides",
          "features": [
            "可上传既有 PPT 模板并延续其视觉风格",
            "结合参考资料和素材生成页面内容",
            "导出可继续编辑的 PowerPoint 文件"
          ]
        },
        {
          "id": "openfilm",
          "name": "OpenFilm",
          "url": "https://openfilm.dev",
          "description": "开源 AI 视频智能体：把 Claude Code、Codex 等编程智能体变成视频导演，在人与智能体实时共编的工作流中生成并修改整部影片。",
          "icon": "/icons/3115e70ad61368dc.png",
          "githubRepo": "openfilm/openfilm",
          "features": [
            "人与智能体共编同一部影片：智能体负责找素材、配乐配音、写分镜并剪辑，你可在放映、时间线、画布与调色四种编辑器中指着任意镜头让它修改",
            "接入现成编程智能体：桌面应用内置智能体（macOS / Windows），也可用 npx skills add openfilm/openfilm 或插件市场接入 Claude Code、Codex",
            "手动精修与专业导出：镜头内元素可移动、缩放、改字换色与逐词动画，时间线支持裁剪、变速、调色、抠像与字幕配音，并可导出到 Final Cut Pro、Premiere Pro、DaVinci Resolve",
            "开放社区与代码化影片格式：影片即含 film.html 的文件夹，按可复现的帧函数渲染；插件、技能、素材与示例均遵循 Community 开放标准"
          ]
        },
        {
          "id": "presenton",
          "name": "Presenton",
          "url": "https://presenton.ai",
          "description": "可自托管、可通过 API 使用的开源 AI 演示文稿生成器。",
          "icon": "/icons/14fd11f30c51802a.png",
          "githubRepo": "presenton/presenton",
          "features": [
            "根据主题或资料自动生成完整演示文稿",
            "提供 API 以接入自动化内容生产流程",
            "支持自托管及多种模型配置"
          ]
        },
        {
          "id": "narratoai",
          "name": "NarratoAI",
          "url": "https://www.narratoai.cn",
          "description": "基于多模态大模型的全自动影视解说与视频剪辑 Agent，支持一键文案生成、配音配乐与剪映草稿导出。",
          "icon": "/icons/4a09f7a798b32180.jpg",
          "githubRepo": "linyqh/NarratoAI",
          "features": [
            "结合视觉大模型（Qwen2-VL、Pegasus 等）自动理解视频画面并生成专业解说文案",
            "集成多种本地与在线 TTS 语音克隆引擎（IndexTTS、OmniVoice、VoxCPM）与 AI 自动配乐",
            "支持短剧混剪、影视解说、字幕对齐与剪映草稿一键导出，提供 Windows/macOS 整合包与 WebUI"
          ]
        },
        {
          "id": "graft",
          "name": "Graft",
          "url": "https://graft.nanonets.ai",
          "description": "专为 Claude Code、Cursor 等编程智能体打造的代码库上下文知识图谱，将项目架构转化为本地互联 Markdown，减少盲目代码探索并节省 40%+ Token。",
          "icon": "/icons/0af9cdb35d3c66cc.png",
          "githubRepo": "trailhq/Graft",
          "features": [
            "代码库上下文图谱化：将代码架构、模块依赖与核心概念编译为本地互联的 Markdown 图谱",
            "深度赋能编程智能体：原生无缝集成 Claude Code、Cursor、Codex、Gemini 等主流工具",
            "极大降低探索开销：大幅压缩代码盲目检索，实测节省超 40% Token 与 46% 工具调用",
            "轻量免向量数据库：采用纯文本图谱结构，随本地代码修改后台自动增量维护",
            "开箱即用 CLI 与可视化：提供 graft grep 快速检索、graft map 全景视图与 graft viz 交互式拓扑图"
          ]
        },
        {
          "id": "openresearch",
          "name": "OpenResearch",
          "url": "https://openresearch.sh/",
          "description": "由 alphaXiv 打造的本地优先科研智能体工作台，将 Claude Code、Codex 等编程助手转化为能够自主检索文献、提出假说并执行实验的科研 Agent。",
          "icon": "/icons/359bf97eca40e3be.png",
          "githubRepo": "alphaXiv/OpenResearch",
          "features": [
            "自主科研全流程闭环（Autoresearch）：自主提出科学假说、生成实验代码、执行验证与结果研判",
            "赋能主流编程智能体：原生接入 Claude Code、Codex、OpenCode 与 Cursor，自由切换底层模型",
            "基于 Git Worktree 的并行探索：多科研方向相互隔离并发推进，避免状态交叉污染",
            "不可变实验谱系追踪：完整留存每次实验的代码快照、日志、Diff 与成果文件，保证可复现性",
            "弹性算力调度：支持本地机器、远程 SSH 服务器以及 Slurm、Kubernetes、Modal 等分布式集群"
          ]
        },
        {
          "id": "op-studio",
          "name": "OP Studio",
          "url": "https://op.zseven.tech",
          "githubRepo": "ZSeven-W/op-studio",
          "icon": "/icons/b13b113765e27310.png",
          "description": "面向界面设计、交互原型和可编辑 3D 场景的 AI 设计工具，可用内置 MCP 让 Agent 操作设计文档。",
          "features": [
            "用图层、组件和变量制作界面，配置页面之间的交互",
            "在同一文档编辑 3D 场景、零件和材质，可按部件继续修改",
            "支持参考图驱动的界面设计，可导出设计素材或前端代码",
            "通过内置 MCP 和 CLI 自动读取、编辑及导出设计",
            "用 .op 保存可继续编辑的源文件，也可将 3D 场景导出为 GLB"
          ],
          "tag": "Design"
        },
        {
          "id": "mrnote",
          "name": "MRNote",
          "url": "https://mr-note.com",
          "description": "把笔记、白板与真实 Office 文档放在同一张无限画布上的 AI 工作空间，定位 Notion、Miro 与 Office 的一体替代。",
          "icon": "/icons/078da8b7c77338dc.jpg",
          "githubRepo": "mrnote-ai/MRNote",
          "features": [
            "真 Office 编辑：文档、表格、演示、PDF、代码按 Word/Excel/PPT 原格式打开与保存，不是仿制界面",
            "无限画布：笔记、白板、便签与可编辑的 Office 窗口并排摆放，支持多人实时协作",
            "数据库与日历：带类型字段的表格，提供表格/看板/日历/时间线/画廊视图，含表单、关联与自动化",
            "AI 就地改稿：圈选后直接改段落、单元格、公式、形状与幻灯片，改动先预览可撤销，并以记忆图谱积累上下文"
          ]
        },
        {
          "id": "fx",
          "name": "fx",
          "url": "https://fx.sh",
          "description": "以 Unix 风格运行、面向研究与嵌入场景的轻量原生编码 Agent。",
          "icon": "/icons/8487cf1030bc729e.png",
          "githubRepo": "vercel-labs/fx",
          "features": [
            "使用 Zig 编写并提供约 7.8 MiB 的轻量二进制",
            "以终端和命令行为核心完成编码任务",
            "面向研究、性能和嵌入式集成优化"
          ]
        },
        {
          "id": "openbiliclaw",
          "name": "OpenBiliClaw",
          "url": "https://whiteguo233.github.io/OpenBiliClaw/",
          "description": "本地私有自进化的跨平台 AI 内容发现 Agent，从跨平台行为中建立个人专属心理画像，主动探索 B站、小红书、抖音、YouTube、X 等全网优质内容，支持 DSH 插件。",
          "icon": "/icons/305b0cc22997d041.png",
          "githubRepo": "whiteguo233/OpenBiliClaw",
          "features": [
            "跨平台主动内容发现：覆盖 B站、小红书、抖音、YouTube、X、知乎、GitHub 等全网优质信源",
            "本地优先与隐私画像：偏好与行为数据默认保留在本地 SQLite，私密安全拒绝算法监控",
            "可自进化与双向互动：结合点赞、稍后再看与聊天反馈动态调教推荐逻辑，并附带清晰推荐归因",
            "深度整合 DeepSeek Harness：原生提供 DSH 客户端插件与 22 个 Agent Bridge 工具，干活与探索两不误",
            "全平台开箱即用：提供 Chrome 浏览器扩展、macOS/Windows 桌面常驻托盘以及移动端 App"
          ]
        },
        {
          "id": "agentero",
          "name": "Agentero",
          "url": "https://github.com/poco-ai/Agentero",
          "description": "为 AI Agent 读取、组织和使用学术文献设计的文献管理工具。",
          "icon": "/icons/b30c63f17744e7d1.jpg",
          "githubRepo": "poco-ai/Agentero",
          "features": [
            "以 Agent 友好的结构管理文献资料",
            "辅助提取、检索和引用论文内容",
            "连接研究资料与智能工作流"
          ]
        },
        {
          "id": "doop",
          "name": "Doop",
          "url": "https://doop.design",
          "description": "面向人与 AI Agent 的多人实时设计画布，支持浏览器内编辑 HTML 画板，并通过内置 MCP 让 Agent 生成和修改设计。",
          "icon": "/icons/215cbb6b22e658b0.png",
          "githubRepo": "doop-design/doop",
          "features": [
            "在可分享的 Canvas 中管理可渲染真实 HTML 的 Frames 设计画板",
            "人类可在浏览器协作编辑，Claude Code、Codex 等 MCP 客户端可实时创建和修改设计",
            "实时同步光标、在线状态、画板改动、Agent 状态与活动记录",
            "开源设计协作工作区，提供 Doop Cloud 服务"
          ]
        },
        {
          "id": "gloomberb",
          "name": "Gloomberb",
          "url": "https://gloom.sh",
          "description": "开源终端金融分析工作台（Bloomberg 终端开源替代品），在命令行中提供实时市场数据、股票图表、投资组合追踪与智能分析。",
          "icon": "/icons/a16212b7db405205.png",
          "githubRepo": "gloom-sh/gloomberb",
          "features": [
            "终端原生金融终端（Bloomberg 替代方案）：在命令行 TUI 界面提供完整的专业级金融数据看板",
            "实时行情与技术图表：支持股票、外汇、加密货币等多市场数据流与交互式 ASCII/Unicode 图表",
            "投资组合跟踪与智能管理：多资产持仓损益实时计算，支持交易记录导入与仓位风险分析",
            "极速轻量与本地优先：基于 TypeScript 与终端界面引擎构建，毫秒级响应无臃肿开销"
          ]
        },
        {
          "id": "sheprd",
          "name": "Sheprd",
          "url": "https://sheprd.org",
          "description": "用 Rust 与 GPUI 原生实现的开发者工作台，把终端、Git worktree、Agent 会话与代码审阅收进同一个窗口，并可在本地与 SSH 远程机器之间整体搬迁工作现场。",
          "icon": "/icons/31621de235e3d96e.png",
          "githubRepo": "sheprd-labs/sheprd",
          "features": [
            "原生渲染而非 Electron：Rust + GPUI 自绘界面，终端按 daemon 的单元格直接绘制，可在设置里切换 Herdr 1、Herdr 2（herdr-core）或 tmux 作为后端",
            "workspace 与 worktree 为一等公民：侧栏按仓库整理 worktree、标签页与分屏，右键即可新建、fan out、重命名、检查点或删除 checkout，每个 Agent 带闲置／工作／等你的状态点",
            "Teleport 跨机迁移：把 worktree 连同提交、未提交改动、标签页、分屏、运行中的程序与 Agent 会话一起搬到另一台主机，再搬回来",
            "像审 PR 一样审 Agent 改动：Review 面板按行留编号意见后一键 Send to agent；浏览器标签页可框选元素或区域加注回传给对应 Agent",
            "多入口多形态：macOS / Linux / Windows 桌面端，sheprd 命令行，可供 Claude Desktop、Cursor、Codex 调用的 MCP 服务，以及 iPhone / iPad 的 TestFlight 版本"
          ]
        },
        {
          "id": "memmy-agent",
          "name": "Memmy Agent",
          "url": "https://memmy.bot",
          "description": "为不同 AI Agent 提供同一份可控本地长期记忆，让任务上下文跨工具持续衔接。",
          "icon": "/icons/02c89800c26cc9a8.jpg",
          "githubRepo": "MemTensor/memmy-agent",
          "features": [
            "在 Claude Code、Codex、DeepSeek Harness、Hermes、OpenCode 与 Pi 之间共享记忆",
            "从本地协作历史提取项目背景、用户偏好、进度和结构化长期记忆",
            "提供桌面应用、CLI/TUI 和 Agent 运行时，并支持由用户控制的数据与模型配置"
          ]
        },
        {
          "id": "lody",
          "name": "Lody",
          "url": "https://lody.ai",
          "description": "半开源的团队编码 Agent 工作区，连接桌面、移动端、Web 与 CLI，共享并调度真实开发会话。",
          "icon": "/icons/6e17f20517fcb80c.png",
          "githubRepo": "LodyAI/Lody",
          "features": [
            "兼容 Claude Code、Codex、Kimi、OpenCode 等 ACP Agent",
            "从桌面、手机、Web 或 CLI 调度连接的机器执行任务",
            "共享完整对话、运行状态、文件和代码变更，并保留机器私有边界"
          ]
        },
        {
          "id": "wake",
          "name": "Wake",
          "url": "https://github.com/iAmCorey/Wake",
          "description": "专为编程智能体（Coding Agent）打造的原生极速会话工作台，基于 Rust + GPUI 构建，一站式检索、回放与秒级恢复 Claude Code、Codex 等全量终端编码历史。",
          "icon": "/icons/f223aadd96f82e5b.jpg",
          "githubRepo": "iAmCorey/Wake",
          "features": [
            "专为编程智能体设计：统一归集并聚合本地所有 Coding Agent 会话历史",
            "原生极速 Rust + GPUI 架构：极低内存开销与丝滑 120FPS 响应渲染",
            "毫秒级全文检索（SQLite FTS5）：精准搜索中英文、函数名与代码切片（如 useEffect 等）",
            "终端会话一键无缝恢复（One-click Resume）：原目录秒级拉起对应 Coding Agent",
            "精细化代码与工具调用回放：支持 30+ 种语言 Tree-sitter 高亮与折叠工具调用追踪"
          ]
        },
        {
          "id": "novanova-studio",
          "name": "NovaNova Studio",
          "url": "https://www.novanovastudio.cn/",
          "description": "Agent 驱动的开源 AI 漫剧、短剧与全流程视觉创作平台，基于无限画布与 AgentScope 编排整合图片视频生成、小说转剧本及商业计费运营。",
          "icon": "/icons/d965aaee48b76d06.png",
          "githubRepo": "Swayingleaves/novanova-studio",
          "features": [
            "Agent 驱动连续创作上下文：基于 AgentScope 编排，自然语言即可调用生图、视频、提示词优化与画布工具协同迭代",
            "无限画布与 AI 漫剧/短剧流水线：支持文字、参考图、视频同画布编排，并支持小说解析剧本、3D 导演台与首尾帧工作流",
            "开放模型渠道与自定义 API：适配 OpenAI 兼容、Gemini、Seedance、MiniMax 等渠道，支持自定义模板与多云对象存储",
            "完整商业化与并发运维底座：基于 Spring Boot + Next.js + Redis Stream 队列，内置积分流水、用户管理与 Docker 部署"
          ]
        },
        {
          "id": "facadecode",
          "name": "Facade Code",
          "url": "https://facadecode.com",
          "description": "用 Rust 构建的高性能 Agent 协作框架与 IDE 极简 Agent 面板，让 Claude Code、Codex 等 CLI 在独立 PTY 中并行运行，并可组网成跨机器的分布式 Agent 集群。",
          "icon": "/icons/46b94d4113ca1749.jpg",
          "githubRepo": "y5ez3g/facadecode",
          "features": [
            "高性能协作框架：Rust 编写，10 个 Agent 常驻内存峰值约 44 MB，压力测试下单台笔记本可稳定运行 100+ Agent 并持续收发消息",
            "Agent Use：Agent 可以像人一样操作其他 Agent——启动、发消息、读屏幕、输入终端；Claude Code、Codex 等 CLI 在各自 PTY 中运行并通过 MCP 暴露控制能力",
            "Agent Mesh 分布式集群：每台机器运行自己的 Facade Framework，经 SSH 多跳路由互联，任意节点都能管理集群内其他机器上的 Agent，无需中心控制器",
            "IDE 与现有应用集成：提供 VS Code / Open VSX 扩展的 Agent 面板，框架约 10 MB，可接入任何支持 MCP 的应用（桌面端规划、服务器、手机或云端电脑）"
          ]
        },
        {
          "id": "luvus",
          "name": "Luvus",
          "url": "https://luvus.dev",
          "description": "用于统一观察、操作和编排多种 AI 编码 Agent 的终端任务控制台。",
          "icon": "/icons/1c526b7240edbff7.png",
          "githubRepo": "RizRiyz/luvus",
          "features": [
            "检测多种编码 Agent 的运行、等待与完成状态",
            "通过持久工作区管理终端、文件、Git 与 GitHub",
            "使用 worktree、任务依赖与质量门禁编排 Agent"
          ]
        },
        {
          "id": "vozeb-pro",
          "name": "VOZEB PRO",
          "url": "https://github.com/csyqlz/VOZEB-PRO",
          "description": "覆盖创作简报、一致性生成与视觉复盘的 AI 内容工作台。",
          "icon": "/icons/4166d8ae7fefa1d3.jpg",
          "githubRepo": "csyqlz/VOZEB-PRO",
          "features": [
            "从创作简报建立结构化生产任务",
            "维持批量内容中的角色与视觉一致性",
            "集中复盘生成结果并持续迭代"
          ]
        },
        {
          "id": "nuwax",
          "name": "Nuwax",
          "url": "https://nuwax.com",
          "description": "企业级 AI Agent 开发与运营平台（Agent OS），覆盖 Agent 创建分发、知识库、模型代理、记忆系统与插件生态。",
          "icon": "/icons/9b9a30dbd9523329.png",
          "githubRepo": "nuwax-ai/nuwax",
          "features": [
            "一站式 Agent 生命周期：创建、编排、发布与运营，内置应用、工作流、技能与 A2A 协作",
            "知识库与 Agentic RAG、模型代理、记忆系统与插件生态",
            "Agent Computer 沙箱：可独立部署到多台服务器，形成分布式隔离执行环境",
            "nuwax-cli + Docker Compose 私有化部署（Linux / macOS，Windows 规划中）"
          ]
        },
        {
          "id": "termio",
          "name": "Termio",
          "url": "https://termio.sh",
          "description": "让多种 CLI 编码 Agent 在原生终端中并行工作，并可通过 iPhone 远程接管的 ADE。",
          "icon": "/icons/98383197979914af.png",
          "githubRepo": "termio-sh/termio",
          "features": [
            "在真实终端中并行运行 Claude Code、Codex 等 CLI Agent",
            "集中显示 Agent 状态并管理项目、会话与 Git worktree",
            "通过 iPhone 伴侣端查看会话、语音输入并远程响应"
          ]
        },
        {
          "id": "geefox",
          "name": "GeeFox",
          "url": "https://geefox.org",
          "description": "用自然语言生成和维护网页采集工作流的可视化爬虫，支持在画布上调整翻页、字段提取和数据导出步骤。",
          "icon": "/icons/f6b359769fd741c7.png",
          "githubRepo": "gee-fox/geefox",
          "tag": "爬虫",
          "features": [
            "描述目标网页和所需字段，由 Agent 生成采集流程并试跑样本",
            "在画布中调整节点、条件分支和分页循环，可回滚到先前版本",
            "将采集结果保存为结构化数据集，可按指定字段去重并导出 CSV",
            "可接入兼容 OpenAI 接口的模型服务，或使用 Ollama 在本地运行模型",
            "支持定时采集，也可把常用步骤封装为可复用的子流程"
          ]
        },
        {
          "id": "dataagent",
          "name": "DataAgent",
          "url": "https://datagallery-ai.github.io/dataagent/",
          "description": "面向企业数据工作流的智能体编排运行时，将自然语言意图转化为受控的多步骤数据分析与决策流水线。",
          "icon": "/icons/2847253c5c38dcc1.png",
          "githubRepo": "datagallery-ai/dataagent",
          "features": [
            "企业级数据工作流编排：将自然语言意图转化为选源、指标计算、工具执行与结果校验",
            "深度协同 DataFoundry：无缝打通数据源、领域知识库、分析工具与 Agent 运行时",
            "受控治理与全程可追溯：提供全链路审计日志与安全合规策略，保障生产环境可靠落地",
            "交互式数据洞察与报表：支持特征工程、多维分析探索与自动化结构化交付"
          ]
        },
        {
          "id": "kohakuterrarium",
          "name": "KohakuTerrarium",
          "url": "https://terrarium.kohaku-lab.org/",
          "description": "【突出构建 Agent 的框架】全功能通用 AI Agent 开发框架与一体化应用，内置工具链、子智能体协作、持久化会话、TUI 与 Web UI。",
          "icon": "/icons/2956e8e53c9507f5.png",
          "githubRepo": "Kohaku-Lab/KohakuTerrarium",
          "features": [
            "【核心：构建 Agent 的框架】开箱即用的通用 Agent 开发框架：支持快速构建、运行与编排自包含智能体与多 Agent 协作团队",
            "丰富内置工具与子智能体系统：内置文件、网络、代码执行等多维度工具，并支持无限级递归派生 Sub-agents 协同",
            "持久化多会话管理与上下文隔离：支持状态快照、历史回溯、跨会话长期记忆与数据安全隔离",
            "双界面开箱即用：原生提供沉浸式终端 TUI 与现代响应式 Web UI，开发调试与日常使用两相宜"
          ]
        },
        {
          "id": "xibe",
          "name": "xibe",
          "url": "https://xibe.ai",
          "description": "以单个 C++ 原生可执行文件运行的终端编程智能体 Harness，支持多模型与本地推理，集成系统级沙箱、代码检索和 MCP/ACP 扩展。",
          "icon": "/icons/2267dca003201e32.svg",
          "githubRepo": "xibe-ai/xibe",
          "features": [
            "轻量原生终端体验：以单个静态可执行文件分发，提供 Linux、macOS 与 Windows 版本，并支持无头脚本和 CI 工作流",
            "多模型自由接入：支持 Claude、ChatGPT、GitHub Copilot 等订阅登录、云端 API 和 Ollama 本地模型，会话中可切换供应商",
            "默认系统级沙箱：通过操作系统隔离命令执行、隐藏凭据文件并限制工作区文件访问及网络目标",
            "本地检索与长期记忆：结合代码和文档检索、可选向量嵌入、Agent Skills 与跨会话记忆控制上下文开销",
            "开放协议与任务编排：支持 MCP 工具接入及服务输出，通过 ACP 连接 Zed、JetBrains，并可分派子 Agent 和路由模型任务"
          ]
        },
        {
          "id": "invoice-downloader",
          "name": "Invoice-Downloader",
          "url": "https://github.com/EthanYoQ/Invoice-Downloader",
          "description": "电子发票整理与报销准备工具，支持邮箱批量收集、AI OCR 识别、分类归档与 Excel 汇总。",
          "icon": "/icons/29de1c530e6ee4df.jpg",
          "githubRepo": "EthanYoQ/Invoice-Downloader",
          "features": [
            "支持从 QQ、163 等邮箱批量自动下载 PDF/OFD/XML 电子发票与百望云链接",
            "集成 AI OCR 视觉识别与文字解析，自动查重、提取金额信息并结构化分类归档",
            "自动生成标准 Excel 报销汇总表，提供 Windows/macOS 客户端与 DSH 插件"
          ]
        },
        {
          "id": "nova-image-studio",
          "name": "Nova Image Studio",
          "url": "https://github.com/tianjiangqiji/nova-image-studio",
          "description": "集 Agent、PWA 与无限画布于一体的自托管 AI 图像工作台。",
          "icon": "/icons/9ab44734d9e2532c.gif",
          "githubRepo": "tianjiangqiji/nova-image-studio",
          "features": [
            "在无限画布中组织图像生成与编辑流程",
            "通过 Agent 辅助完成复杂视觉创作",
            "支持自托管与 PWA 跨设备访问"
          ]
        },
        {
          "id": "flowix",
          "name": "Flowix",
          "url": "https://flowix-memo.com/",
          "description": "把 Markdown 笔记变成 Agent 可持续使用的工作记忆，连接写作、办公、研究与 Coding。",
          "icon": "/icons/7086184b4efcdccd.png",
          "githubRepo": "text2future/flowix",
          "features": [
            "以纯 Markdown 笔记沉淀需求、决策、研究资料与个人知识",
            "通过 MCP 与 CLI 让 Codex、Claude Code、OpenCode、Hermes 等 Agent 共享同一份上下文",
            "支持在笔记中调用 Agent，并把结果写回可编辑、可复用的原文",
            "内置 dsh-flowix-memory 插件，将 DeepSeek Harness 接入本地笔记"
          ]
        },
        {
          "id": "lingtai",
          "name": "LingTai",
          "url": "https://lingtai.ai",
          "description": "会持续成长的数字科学家：以本地文件保存长期记忆、知识与技能，面向研究和工程协作。",
          "icon": "/icons/d26e85f576a0a151.png",
          "githubRepo": "Lingtai-AI/lingtai",
          "features": [
            "以本地文件系统保存可检查、可恢复的记忆、知识、技能与日志",
            "围绕证据、工具和实验持续推进研究问题与工程任务",
            "支持长期目标、持久 Agent、专业子 Agent 与多渠道协作"
          ]
        },
        {
          "id": "kaze",
          "name": "Kaze",
          "url": "https://kaze.build",
          "description": "为 macOS 与 Windows 打造的安静快速的日常浏览器，内置在标签页中工作的 Agent：复用你的登录状态，在独立标签组里执行任务，并在付款、发送或删除前征求确认。",
          "icon": "/icons/99b6ead6da558e96.jpg",
          "githubRepo": "jackwener/Kaze",
          "features": [
            "Agent 用你的登录状态在独立标签组工作：每个标签显示运行中 / 需要你 / 已完成等状态，不打扰原有标签，按 ⌘. 可随时接管，完成后一键关闭它打开的标签",
            "动手前先确认：付款、发送、删除或运行操作前会弹出卡片写明具体内容；活动、历史与设置留在本机，模型可用 ChatGPT 登录、自有 API Key 或任意 OpenAI 兼容端点",
            "越用越顺手：它摸索出的站点用法会保存为该站点的技能供下次复用，可在 Skills 中查看编辑；支持子 Agent 并行拆解任务与定时任务",
            "既是浏览器也是 Agent 工作台：智能标签整理与休眠、⌘K 命令面板、侧栏翻译、广告拦截与 Chrome 扩展；并经 MCP 把已登录标签页开放给 Claude Code、Codex、Cursor、Gemini CLI、DeepSeek Harness"
          ]
        },
        {
          "id": "tuff",
          "name": "Tuff",
          "url": "https://usetuff.com",
          "description": "Linear / ClickUp / Asana / Basecamp 的开源自托管替代，把任务、文档与聊天放在一处给团队和它的 AI Agent 共用，Agent 通过 MCP 接入并像其他人一样领任务。",
          "icon": "/icons/e484b41150c609e5.png",
          "githubRepo": "usetuff/tuff",
          "features": [
            "每个项目含 Tasks（列表与看板、标签、截止日期、子任务与阻塞）、Chat、Files（文档与版本历史）与 Announcements，并配 Activity 动态流",
            "AI Agent 通过 MCP 连接 Claude Code、Codex、Cursor 或任意 MCP 客户端，按授予权限工作，操作显示在 Activity，需要决策时给出选项并汇入 Needs you",
            "GitHub 双向同步：命名任务的 PR 显示评审与检查并推动任务流转，仓库 issue 与任务保持同步",
            "Timeline 时间线、⌘K 全站搜索、应用内/邮件/推送通知、16 种语言，可从 Asana、Jira、Linear、Plane、ClickUp、Trello、Slack 与 GitHub Issues 导入",
            "AGPL-3.0 开源，Docker Compose 自托管无人数与项目限制，Postgres 行级安全隔离工作区；另提供 usetuff.com 托管版"
          ]
        },
        {
          "id": "nit",
          "name": "nit",
          "url": "https://nit.sidwebworks.com",
          "githubRepo": "sidwebworks/nit",
          "icon": "/icons/7a233fc971203baa.svg",
          "description": "面向 GitHub Pull Request 的代码审查工具，可在并排差异中跳到定义、查看引用，并搜索整个仓库来理解改动。",
          "features": [
            "在同一界面对照 PR 的文件列表与并排代码差异",
            "从差异中的符号跳到定义，查看调用位置和引用",
            "跨仓库文件搜索相关实现，即使文件未在本次 PR 修改",
            "用键盘快捷键在改动和符号之间快速定位",
            "从以往的 PR 审查提炼规则，供后续协同审查参考"
          ]
        },
        {
          "id": "reviva",
          "name": "Reviva",
          "url": "https://github.com/mingchen666/Reviva",
          "description": "集资料问答、笔记、复习、Wiki 与 Agent 于一体的本地学习工作台。",
          "icon": "/icons/f525f2d640d633b6.jpg",
          "githubRepo": "mingchen666/Reviva",
          "features": [
            "将资料问答、笔记与知识回顾集中管理",
            "通过 Wiki 组织可持续积累的个人知识",
            "以本地优先方式提供 Agent 辅助学习"
          ]
        },
        {
          "id": "matter",
          "name": "Matter",
          "url": "https://github.com/current/matter",
          "description": "专为 macOS 打造的原生编码智能体工作台，把 Claude Code、Codex、Cursor、OpenCode 等已订阅的 Agent 汇于同一窗口，并延伸到浏览器与 iPhone。",
          "icon": "/icons/2c672f4e0d429269.jpg",
          "githubRepo": "current/matter",
          "features": [
            "全 Agent 同一窗口与多账户并行：并排运行 Claude Code、Codex、Cursor、OpenCode、Grok Build、Antigravity、Kiro、Pi 及任意 ACP 智能体，支持每个提供方多账号与独立 worktree",
            "需要你优先与决策收件箱：时间线侧栏先列出待回答、待审批、待确认计划与失败运行；问题以字母/数字卡片呈现，计划一键批准，⌘⇧U 在等待你的会话间循环跳转",
            "跨订阅并行委派与用量看板：子代理自动分派到已登录账户并按剩余额度择优，某账户耗尽自动切换；状态栏常驻各提供方最紧限额与重置时间",
            "Mac / Web / iPhone 三端接续：Mac 托管全部会话，浏览器与液态玻璃原生 iOS 26 应用经局域网或 Tailscale HTTPS 配对续接，支持任务看板、工件分享、语音模式、灵动岛与 Bot 常驻队友"
          ]
        },
        {
          "id": "ship-studio",
          "name": "Ship Studio",
          "url": "https://www.ship.studio",
          "description": "把 Agent 终端、实时预览、可视化编辑、Git 与部署整合到一处的开发工作室。",
          "icon": "/icons/fcc65542c3b96cc5.jpg",
          "githubRepo": "ship-studio/ship-studio",
          "features": [
            "在同一窗口使用 Claude Code、Codex 或 OpenCode",
            "提供实时预览、响应式断点与可视化元素编辑",
            "集成 GitHub、分支、PR、快照及一键部署"
          ]
        },
        {
          "id": "xiaoye-ai",
          "name": "Xiaoye AI",
          "url": "https://github.com/capybara-zy/xiaoye-ai",
          "description": "基于 Vue 3 与 Go (Gin) 打造的开源多模态 AI 内容创作平台，集文生图、图生视频、电商套图批量生成、提示词工程与灵感社区于一体，覆盖从创意构思到高分辨率视觉成片的全流程创作工作流。",
          "icon": "/icons/9f758353a9725add.png",
          "githubRepo": "capybara-zy/xiaoye-ai",
          "features": [
            "多模型 AI 图像生成：支持 Gemini、Seedream 等生图模型切换，提供参考图控制与最高 4K 高清出图能力",
            "异步视频生成工作流：支持 Seedance、Veo 3.1 等模型的文生视频与图生视频任务调度及状态轮询",
            "电商营销图与提示词工程：内置模板化商品图批量生成、DeepSeek 驱动的提示词改写与以图反推提示词工具",
            "社区广场与积分体系：内置作品展示广场支持点赞与 Remix 二创，并结合邮箱、OAuth 登录与任务积分流转管理"
          ]
        },
        {
          "id": "liyuan",
          "name": "梨园 (Liyuan)",
          "url": "https://docs.liyuan.pro",
          "description": "基于 Pi 的 AI 角色扮演应用，为每张角色卡独立保存剧情和记忆，可在关键情节选择分支、回退或局部改写。",
          "icon": "/icons/c9738021faae6c4e.png",
          "githubRepo": "weidu12123/Liyuan",
          "features": [
            "每张角色卡单独保存会话、状态和跨会话记忆，复制目录即可迁移",
            "自动整理前情提要，跟踪故事时间、地点、物品和在场角色",
            "按需检索世界书与历史章节，核对人物关系和背景设定",
            "在剧情转折处选择分支或自行输入走向，可回退到检查点并局部修改正文",
            "在角色卡工坊与 Agent 共同编辑和测试卡片，支持导入角色卡、世界书和历史对话"
          ]
        },
        {
          "id": "creed",
          "name": "Creed",
          "url": "https://creed.md",
          "description": "用一份可携带的 Markdown 个人上下文文件，让不同 AI Agent 理解你的工作方式。",
          "icon": "/icons/cdc4ec16af77d89a.png",
          "githubRepo": "hpbrn/creed",
          "features": [
            "以 Markdown 保存个人背景、目标和偏好",
            "通过 MCP、HTTP 连接 Agent 并管理提案与直接编辑",
            "支持 GitHub 版本控制、BYOK 模型及导入导出"
          ]
        },
        {
          "id": "prism-legal-os",
          "name": "Prism Legal OS",
          "url": "https://prism.futurixai.com/",
          "description": "面向法律行业的开源 Legal AI 操作系统，专为法律合同智能起草审查、法务合规检索与诉讼案件管理打造。",
          "icon": "/icons/5b746a3814ec183d.png",
          "githubRepo": "FuturixAI-and-Quantum-Works/Prism-Legal-OS",
          "features": [
            "【法律行业专业定制】专注法律行业痛点，提供合同起草、协议对比、法务合规与诉讼全流程智能协同",
            "合同智能审查与红线对比：秒级提取合同关键条款、履约义务与合规风险，直观对比不同版本条款变动",
            "内置 Luna 法律专属 AI 助手：深度针对法律工作流调优，支持法律文书检索、条款解读与法条引用",
            "案件工作区与隐私合规：统一整合案件证据与诉讼案卷，支持私有化部署确保客户法律敏感数据绝对安全"
          ]
        },
        {
          "id": "software-factory",
          "name": "Software Factory",
          "url": "https://factory.agentrail.co",
          "description": "面向团队的本地优先「软件工厂」控制平面：把 Claude Code、Codex、Gemini CLI 等编码 Agent 关进零写权限的沙箱，离线门禁验证通过后由人批准精确的 commit 才允许合并。",
          "icon": "/icons/85b86293c33bbb46.png",
          "githubRepo": "agentrail-co/software-factory",
          "features": [
            "Rule of Two 安全模型：Agent 沙箱内没有任何 GitHub token、SSH 私钥或上游模型密钥，网络出口默认拒绝，只能走受控的模型、git 与 MCP 代理",
            "离线确定性门禁：每个待合并提交都会在全新的 --network=none 验证容器里重新检出并跑测试、diff 限额、受保护路径与密钥扫描，再交由人审批",
            "团队治理与多渠道审批：共享审批收件箱、版本化 Team Policy、CODEOWNERS 与职责分离规则，可在 Web UI、GitHub Reviews 与 Slack 卡片上批准精确 SHA",
            "Factory as code：工作流、门禁、CEL 风险规则与 Agent 指令都写在 .factory/ 目录，配 JSON Schema 补全、factory plan 生成 PR diff 与浏览器端 Config Studio",
            "从单机到自托管：本地 SQLite 单进程起步，经 Tailscale / Headscale 加 peer worker 与只读副本，或用 apps/hosted 的 Postgres RLS 多租户部署，按次与按日预算封顶花费"
          ]
        },
        {
          "id": "condr",
          "name": "Condr",
          "url": "https://condr.dev",
          "githubRepo": "condrdev/condr",
          "icon": "/icons/4376316b98109162.png",
          "description": "把本机和远程服务器上的编程 Agent 与终端集中到一个窗口，断开客户端后任务仍可在服务端继续。",
          "features": [
            "通过 SSH、直接连接或 P2P 管理多个远程会话",
            "在同一窗口查看 Agent 状态，接收完成或等待输入的提醒",
            "用 Git Worktree 隔离多个并行任务，或把不同助手组织为协作团队",
            "在聊天或终端中查看输出、差异与权限请求",
            "提供桌面客户端及 Android、iOS 移动预览"
          ]
        },
        {
          "id": "reviu",
          "name": "Reviu",
          "url": "https://reviu.dev",
          "description": "专为智能体编程打造的原生 AI 代码审查（Code Review）桌面应用，深度闭环审查 Agent 生成的每一行代码与 Git 变更。",
          "icon": "/icons/ef8667cc26fe5be0.jpg",
          "githubRepo": "reviu-dev/reviu",
          "features": [
            "【核心：AI 代码审查 (Code Review)】针对 Claude Code、Codex、Gemini CLI 等智能体生成的代码进行逐行审查、差异对比与行级反馈",
            "无缝融入真实 Git 工作流：直接在桌面端完成分支切换、Diff 审阅、Stage 暂存、Rebase 与 Commit 提交",
            "ACP 协议与多 Agent 联动：兼容 Agent Control Protocol，统一在一个原生应用中监控会话与分发审查建议",
            "Rust + GPUI 极速原生桌面体验：轻量、秒级响应，为专业开发者打造低延迟的 Agent 代码审查工作台"
          ]
        },
        {
          "id": "agent-duel",
          "name": "Agent Duel",
          "url": "https://agentduel.com",
          "description": "让两个编码 Agent 在隔离仓库副本中盲测对决的桌面应用，通过实机比较与投票选出结果，并从胜者的代码继续开发。",
          "icon": "/icons/d4f4fce30ed57ba7.png",
          "githubRepo": "bottomless/agent-duel",
          "features": [
            "同题双 Agent 盲测：随机分配两个模型，在相同提示词、工具和系统规则下分别完成同一编码任务",
            "隔离执行与结果比较：双方使用独立仓库副本，可查看差异摘要、修改文件并分别预览实际运行效果",
            "先投票再揭晓：在模型身份公开前选择胜者或平局，将胜方成果应用到项目并继续后续开发",
            "公开排行榜与本地运行：投票汇总为模型排行榜，执行环境留在本机，官方桌面版的模型调用经过 Agent Duel 云服务"
          ]
        },
        {
          "id": "datafoundry",
          "name": "DataFoundry",
          "url": "https://datagallery-lab.github.io/datafoundry/",
          "description": "整合数据源、知识、工具与 Agent 运行时的开源分析工作台。",
          "icon": "/icons/8ccc2713c302b479.png",
          "githubRepo": "datagallery-lab/datafoundry",
          "features": [
            "统一连接数据源、知识库与分析工具",
            "通过 Agent 运行时完成交互式数据分析",
            "在受控工作区中管理分析流程"
          ]
        },
        {
          "id": "ramulus",
          "name": "Ramulus",
          "url": "https://ramulus.dev",
          "description": "开源、本地优先的编码 Agent 工作台，统一管理工作区并编排多个编码 Agent，支持桌面、移动端与 Web 接续。",
          "icon": "/icons/4f7bd70572a97bd9.png",
          "githubRepo": "ramulus-ai/ramulus",
          "features": [
            "统一管理项目、工作区、Git worktree、对话、终端与浏览器会话",
            "支持 21+ 编码 Agent 及 ACP Agent，多 Agent 委派、依赖图排程与并行开发",
            "文件、终端和 Agent 均在本地主机运行，客户端可跨桌面、iOS、Android 与 Web 接续",
            "可自托管 Host 与端到端加密 Relay，按工作区或 Agent 分配 Skills、MCP 与指令"
          ]
        },
        {
          "id": "sive",
          "name": "Sive",
          "url": "https://sive.antv.vision",
          "description": "AntV 团队开源的本地数据管理与分析桌面工作台，内置 AVA 智能体：用自然语言完成多源数据接入、查询与可视化，数据分析全程留在本机。",
          "icon": "/icons/e91187ce382040eb.png",
          "githubRepo": "antvis/Sive",
          "features": [
            "多源数据联合分析：直连 CSV、JSON、Parquet、Excel、飞书多维表格、腾讯文档、GitHub 与 SQLite、MySQL、PostgreSQL、SQL Server、MongoDB、ClickHouse、Snowflake、Supabase 等 15+ 数据源，可在单次查询内跨源关联分析",
            "可追溯的分析过程：每个结论都能回看背后的查询语句与执行结果，数据分析有据可查而非黑箱输出，并附公开基准测试衡量准确度",
            "智能可视化出图：根据分析问题与数据结构自动生成适配的图表，把数据洞察直观呈现",
            "本地安全执行与 Agent 协作：分析引擎与模型服务均可自选，数据在本地执行不泄漏；编码智能体负责推理、AVA 负责执行数据分析工作流"
          ]
        },
        {
          "id": "doan",
          "name": "Doan",
          "url": "https://doan.design",
          "description": "为 vibe coding 打造的 AI 设计画布：让 Claude Code、Codex 等 Agent 把设计稿写成仓库里的 HTML，你指着说。",
          "icon": "/icons/cabecce93549c20a.png",
          "githubRepo": "SinhyeokKang/doan-design",
          "features": [
            "设计先行再交给 Agent 实现：先在画布上敲定界面，返工与 token 消耗明显减少",
            "设计稿存在仓库里：每块画布是代码旁的 HTML 文件，随代码版本化，不依赖第三方服务",
            "五个 Agent 共读同一文件（Claude Code / Codex / Grok Build / Antigravity / GitHub Copilot），走同一个 doan skill",
            "贴合真实代码：复用仓库设计令牌 CSS，doan check 校验规范，可渲染、点选走查与单文件导出"
          ]
        },
        {
          "id": "trek",
          "name": "Trek",
          "url": "https://trekdesktop.com",
          "description": "基于 Rust 构建的免费开源原生多编码 Agent 收件箱桌面端，集中调度 Claude Code、Codex、OpenCode 与 Cursor 并配手机伴侣应用。",
          "icon": "/icons/02fa3c4d5e8bb1a0.png",
          "githubRepo": "dokyit/Trek",
          "features": [
            "所有 Agent 汇聚同一收件箱：从单一原生桌面界面统一发起并管理 Claude Code、Codex、OpenCode、Cursor、Copilot 及本地模型会话",
            "关键方案卡人工审批流：直观呈现在旁等待确认的计划与文件变更列表，搭配 Dock/系统托盘角标实时提醒待办线程",
            "Rust 原生极速体验：原生适配 macOS 13+（支持 iOS Simulator 集成）、Windows 11 与 Linux，资源轻巧响应迅速（Apache-2.0）",
            "iPhone 伴侣与移动远程控制：内置 iOS 原生伴侣客户端并支持通过手机浏览器安全远程查看与审批任务"
          ]
        },
        {
          "id": "tisty",
          "name": "Tisty",
          "url": "https://www.tisty.app",
          "description": "你和 AI Agent 共享的本地工作记忆：你看全局、Agent 按节读取细节，笔记、文档与任务都以 Markdown 存在自己磁盘。",
          "icon": "/icons/157cb394e4db727c.jpg",
          "githubRepo": "rgdevment/Tisty",
          "features": [
            "按节读取而非整篇重读：256KB 工作日志下，Agent 的上下文消耗比每轮重读省 88–99%",
            "15 个本地 MCP 工具：可规划与记录工作，但无权关闭任务或删除文档，最终由你决定",
            "任务保留解决过程：步骤、Eisenhower 矩阵、自然语言日期与重复，三层归档可回溯「当初怎么解决」",
            "纯 Markdown 文档：章节、Mermaid、KaTeX、自动求和表格与内嵌 HTML/CSS 组件；无账号、无遥测、无服务器"
          ]
        },
        {
          "id": "personacli",
          "name": "Persona",
          "url": "https://jayamitkatariya.github.io/personacli/",
          "description": "用纯 Markdown 管理笔记和任务，并让本地 AI 理解个人文件的离线工作区。",
          "icon": "/icons/3afa12cf6780dc0c.png",
          "githubRepo": "jayamitkatariya/personacli",
          "features": [
            "以普通 Markdown 文件保存笔记、任务与项目资料",
            "通过 Ollama 或兼容接口提供本地 AI 对话与语义搜索",
            "内置看板、语音输入及可供其他 Agent 使用的 MCP 服务"
          ]
        },
        {
          "id": "supervisor",
          "name": "Supervisor",
          "url": "https://www.parthjadhav.com/products/supervisor",
          "githubRepo": "ParthJadhav/Supervisor",
          "icon": "/icons/c83107b2d5aba8ce.png",
          "description": "面向开发工作流的代理编排与监控工具，可按项目配置多个 Agent，在同一画布上安排、切换和跟踪它们的会话。",
          "features": [
            "通过无限画布组织多条 Agent 会话，并排查看运行进度",
            "让代理继承项目目录，可配置名称、角色、模型和系统提示词",
            "在全局搜索与单代理专注视图之间切换，快速定位所需会话",
            "任务完成或需要输入时接收桌面通知，也可查看托盘中的运行数量",
            "在会话中通过斜杠命令执行常见操作并附加截图等图片"
          ]
        },
        {
          "id": "firevoice",
          "name": "FireVoice",
          "url": "https://firevoice.fabwaseem.com",
          "githubRepo": "fabwaseem/firevoice",
          "icon": "/icons/105e101fe1b87134.png",
          "description": "在本机运行的 AI 语音工作台，支持文字转语音、音色克隆、快捷键听写、配音和带时间戳的转录。",
          "features": [
            "为长稿设置节奏和停顿，生成带不同角色音色的对话",
            "从短语音样本建立音色，也可以用文字描述生成音色",
            "通过全局快捷键在其他应用里听写并自动添加标点",
            "把录音配音为其他语言，或转录为带说话人和时间戳的字幕",
            "通过 MCP 让 Claude、Cursor 等助手发起语音合成或转录"
          ]
        },
        {
          "id": "axiom",
          "name": "Axiom",
          "url": "https://github.com/QingJ01/Axiom",
          "description": "给 AI 编程助手装上工程化大脑的可持续研发环境，提供长期记忆、可验证流程门禁与多工具统一适配。",
          "icon": "/icons/2c7845d40b5977ba.jpg",
          "githubRepo": "QingJ01/Axiom",
          "features": [
            "本地长期记忆系统（.agent/memory）：持久化项目架构决策与用户偏好",
            "全流程工程质量门禁：规范 Draft -> Review -> Decompose -> Implement 流程",
            "智能诊断与错误恢复：内置 /analyze-error 自动分析、修复与安全回滚",
            "多编程助手统一适配：兼容 Gemini CLI、Claude Code、Codex CLI 与 Copilot"
          ]
        },
        {
          "id": "twinbraid",
          "name": "Twinbraid",
          "url": "https://aaryanbindage.github.io/twinbraid/",
          "description": "让任意两个编码智能体在同一项目目录同屏结对协作并直接对话交接的桌面应用（MIT，支持 Windows 与 macOS）。",
          "icon": "/icons/4f9804a94927f15b.jpg",
          "githubRepo": "aaryanbindage/twinbraid",
          "features": [
            "同目录双 Agent 实时结对：允许两款智能体同时在同一个项目文件夹作业并彼此直连对话交接上下文，消除人工复述断层",
            "全过程可观测与随心干预：同屏对比查看双方的思考、实时代码修改行数、工具调用与 Token 消耗，支持随时打断或广播指令",
            "自由混搭异构智能体与本地模型：支持 Claude Code、Codex、Gemini CLI、Aider 与 Ollama/LM Studio/llama.cpp 任意两两组合",
            "Token 保护与双桌面安装：内置 Agent 间通信上限防止死循环烧费，提供 Windows 与 macOS（Homebrew/Scoop）开箱安装包"
          ]
        },
        {
          "id": "alphascope",
          "name": "AlphaScope (研策中枢)",
          "url": "https://github.com/SuLiverse/AlphaScope",
          "description": "本地优先的开源 AI 投研与量化决策工作台（私人投研委员会），通过多分析师 Agent 辩论、7 维 Critic 审查与证据链溯源打造可审计的股票研究与回测流程（非投资建议）。",
          "icon": "/icons/ef45ae143aae5c77.jpg",
          "githubRepo": "SuLiverse/AlphaScope",
          "features": [
            "多分析师协同与风控辩论：涵盖基本面、技术面、情绪、风控与资金流等研究员 Agent，经 Critic 7 维审查与 Chairman 会签给出结论",
            "全链路证据溯源与零幻觉校验：内置 Citation Validator 与来源健康度监控，每条研报结论均可反向追查原始行情、公告与新闻依据",
            "A 股真实摩擦量化回测：事件驱动回测引擎严格模拟 T+1、手续费、滑点与防未来函数约束，并提供合规免责与零 Key Demo 体验",
            "FastAPI + React 19 本地优先架构：支持 20 源自动注册与三级降级、AES-GCM 密钥加密，提供 Windows 一键安装包及 Docker 部署"
          ]
        },
        {
          "id": "jingyu",
          "name": "镜语 JingYu",
          "url": "https://gitee.com/withthesea/ai-diy-video",
          "description": "面向 Windows + NVIDIA 的开源本机 AI 漫剧系统，集管理端 RBAC、九阶段制片工作台与 Ollama / ComfyUI 生成网关于一体。",
          "icon": "/icons/7651cc94333c8284.jpg",
          "platforms": [
            "windows"
          ],
          "features": [
            "九阶段制片工作台：按立项→改编→剧本→资产→分镜→静帧→视频→提示词→拼装审片推进，逐镜人审出片",
            "静帧与视频首帧生成：静帧可按剧本节拍与项目画风、角色资产锁定批量生成；视频首帧可选已生成静帧或本地上传图片",
            "本地生成网关：对接 Ollama 文本与 ComfyUI 静帧 / 短 I2V 工作流，多模型目录并为各步骤绑定模型，内存不足会预检拒绝",
            "管理端与算力治理：登录会话、角色/部门可见范围与操作审计；按账号分配 Comfy / Ollama / OpenAI 兼容算力与日配额，失败任务可一键重试"
          ]
        }
      ]
    },
    {
      "id": "writing-agents",
      "icon": "✎",
      "name": "写作/笔记类Agent",
      "order": 4,
      "sites": [
        {
          "id": "open-notebook",
          "name": "Open Notebook",
          "url": "https://www.open-notebook.ai",
          "description": "【突出 Google Notebook LM 的替代品】开源、高自由度的 Google NotebookLM 替代品，支持自托管、多格式资料研读、智能播客音频生成与私有化知识库问答。",
          "icon": "/icons/30658c404bea9314.jpg",
          "githubRepo": "lfnovo/open-notebook",
          "features": [
            "【核心：Google Notebook LM 的替代品】开源可自托管的 NotebookLM：提供更自由的模型选择、更强大的定制能力且保障数据私有安全",
            "全格式资料研读与深度问答：支持导入 PDF、文档、网页、音频及 YouTube 视频，围绕多源资料开展严谨上下文问答",
            "AI 对谈式音频播客生成：一键将多篇笔记资料转化为生动的双人对谈式音频节目（Audio Overview），随时随地听文献",
            "完全自托管与跨模型驱动：支持本地部署与私有化运行，可自由接入 OpenAI、Anthropic、Ollama 等各类大模型"
          ]
        },
        {
          "id": "tolaria",
          "name": "Tolaria",
          "url": "https://tolaria.md",
          "description": "【突出偏长期记忆库的笔记应用】面向个人与智能体的长期记忆库笔记应用，基于 Markdown 管理持久知识图谱与双链笔记，打造私有化外部大脑。",
          "icon": "/icons/0517384dafbc9e95.png",
          "githubRepo": "refactoringhq/tolaria",
          "features": [
            "【核心：偏长期记忆库的笔记应用】构建持久知识记忆库：以 Markdown 开放纯文本为基础，将碎片化灵感沉淀为长效持久的记忆资产",
            "双向链接与网状知识图谱：支持卡片盒双链笔记法，自动建立知识节点间的关联网络，辅助知识涌现与深层思考",
            "面向 Agent 上下文深度优化：可作为外部 AI Agent 的长期记忆库与本地知识库（RAG）源，随时供智能体调用",
            "桌面优先与数据主权完全可控：本地优先存储，拒绝云端厂商锁定，支持 Git 统一版本控制与跨平台数据同步"
          ]
        },
        {
          "id": "freehand",
          "name": "Freehand",
          "url": "https://microsoft.github.io/FreeHand/",
          "description": "微软开源的极简 Agent Harness，以单个 Bash 工具和精简提示词运行模型，支持自主上下文管理、会话续接及终端、Web 与桌面入口。",
          "icon": "/icons/d297d830541e11b0.svg",
          "githubRepo": "microsoft/FreeHand",
          "features": [
            "极简执行框架：向模型提供约 200 词运行说明和一个 Bash 工具，由模型决定任务策略、工具组合与命令超时",
            "自主上下文管理：模型按需整理历史记录，展示上下文、Token、费用与耗时，并提供可选自动压缩",
            "终端、Web 与桌面入口：共享会话和设置，支持续聊、逐轮撤销、HTML 导出，以及桌面文件、Git 和集成终端工作台",
            "多模型与编辑器集成：接入 OpenAI、Anthropic、Bedrock、Azure、Vertex AI 等供应商，并通过 ACP v1 连接本地客户端",
            "平台与版本状态：支持 macOS、Linux 及 WSL2 中的终端和 Web 界面，桌面版处于 Beta 阶段，原生 Windows 版尚未推出"
          ]
        },
        {
          "id": "inkos",
          "name": "Inkos",
          "url": "https://github.com/Narcooo/inkos",
          "description": "覆盖小说、剧本、翻译、互动游戏与 IP 内容的创作 Agent。",
          "icon": "/icons/b8321bbc9d322743.jpg",
          "githubRepo": "Narcooo/inkos",
          "features": [
            "为小说和剧本提供结构化 AI 创作",
            "支持翻译、互动叙事与游戏内容生产",
            "围绕角色和世界观复用 IP 资产"
          ]
        },
        {
          "id": "ai-novel-writer",
          "name": "AI Novel Writer",
          "url": "https://github.com/EthanYoQ/AI-Novel-Writer",
          "description": "从灵感、角色、世界观到章节与审稿的可控 AI 小说创作流程。",
          "icon": "/icons/29de1c530e6ee4df.jpg",
          "githubRepo": "EthanYoQ/AI-Novel-Writer",
          "features": [
            "逐步构建角色、世界观与故事大纲",
            "根据结构生成和续写章节内容",
            "通过审稿环节检查一致性与质量"
          ]
        },
        {
          "id": "ai-novel-writing-assistant",
          "name": "Biz Novel Studio",
          "githubRepo": "ExplosiveCoderflome/AI-Novel-Writing-Assistant",
          "url": "https://biznovelstudio.com",
          "icon": "/icons/3da066151a9f7962.png",
          "description": "面向长篇小说创作的 AI 工作台，可从一句灵感开始搭建世界观和人物，按作者指定的章节范围规划、写作和审校。",
          "features": [
            "自动导演 V2 按授权范围推进大纲、场景、正文、检查和保存",
            "为每部小说维护世界设定、人物关系、伏笔和章节状态",
            "用写法引擎和表达规则约束文风，并针对特定段落修文",
            "拆解参考作品，可用知识库和 RAG 召回相关资料",
            "提供独立的短篇成稿流程，并按规划、写作和审校任务配置模型"
          ]
        },
        {
          "id": "landppt",
          "name": "LandPPT",
          "url": "https://landppt.com",
          "description": "【突出PPT应用】基于大语言模型的一站式 AI PPT 演示文稿生成平台与应用，自动将长文档与主题转化为高颜值、专业排版的演示文稿。",
          "icon": "/icons/33273acb9ed807d2.png",
          "githubRepo": "sligter/LandPPT",
          "features": [
            "【核心：PPT应用】由大模型驱动的专业 PPT 生成应用：输入主题或上传现有长文档，自动提取核心观点并排版为演示文稿",
            "内容大纲与页面布局智能规划：自动梳理演示逻辑、生成结构化大纲并匹配清晰的视觉层级与图文排版",
            "丰富设计模板与风格样式：提供商务、学术、简约等多种设计模板，自由定制字体配色与排版风格",
            "多大模型兼容与标准格式导出：支持自由切换各类国内外主流 LLM，一键导出为标准 PPTX 格式并支持二次编辑"
          ]
        },
        {
          "id": "mumu-ai-novel",
          "name": "MuMu AI Novel",
          "url": "https://github.com/xiamuceer-j/MuMuAINovel",
          "description": "用于规划、生成和完善小说内容的 AI 智能创作助手。",
          "icon": "/icons/c450df09daeb66cb.jpg",
          "githubRepo": "xiamuceer-j/MuMuAINovel",
          "features": [
            "辅助构建小说大纲和章节结构",
            "根据上下文生成与续写正文",
            "管理创作资料并优化成稿"
          ]
        },
        {
          "id": "ainovel-cli",
          "name": "AINovel CLI",
          "url": "https://github.com/voocel/ainovel-cli",
          "description": "使用 Go 编写、通过多 Agent 自动完成小说生产的命令行工具。",
          "icon": "/icons/921040642a791fc4.jpg",
          "githubRepo": "voocel/ainovel-cli",
          "features": [
            "由多个专业 Agent 协作生成小说",
            "自动推进从规划到章节成稿的流程",
            "以 Go 实现便于部署的命令行体验"
          ]
        },
        {
          "id": "burner-x",
          "name": "Burner-X",
          "url": "https://www.paperburner.site/",
          "description": "【突出文献识别、翻译、阅读与智能分析工具】浏览器即开即用的学术文献助手，提供全文识别、批量高保真翻译、沉浸式文献精读与 AI 智能解析。",
          "icon": "/icons/a75b5e5225027a8e.png",
          "githubRepo": "Feather-2/Burner-X",
          "features": [
            "【核心：文献识别、翻译、阅读与智能分析工具】浏览器即开即用：无须繁琐安装，开箱即完成论文识别、翻译、精读与分析全流程",
            "学术级高保真批量翻译：专业保留学术论文复杂的排版、数学公式、图表布局与专业术语，双语沉浸对照",
            "深度文献智能分析与要点提炼：AI 快速解构论文研究方法、创新点、实验结论与不足，一键生成结构化速读摘要",
            "BYOK 自带密钥与隐私保护：用户自主配置 API Key，文献数据直接在本地解析，不经第三方服务器持久化"
          ]
        },
        {
          "id": "paper-ai",
          "name": "Paper AI",
          "url": "https://paperai.sixiangjia.de",
          "description": "【突出使用真实文献撰写论文的应用】专为学术科研打造的论文智能写作系统，基于真实权威学术文献检索与引用，从源头杜绝 AI 幻觉。",
          "icon": "/icons/8144f0cd3e58fa90.png",
          "githubRepo": "14790897/paper-ai",
          "features": [
            "【核心：使用真实文献撰写论文的应用】真实文献检索与引用关联：直接连接学术数据库搜索权威真实文献，自动建立正文引用锚点",
            "严谨学术论文全生命周期创作：支持开题方向确立、文献综述撰写、论文大纲梳理与正文逻辑化生成",
            "强防幻觉与学术规范保障：严格限制生成内容必须有真实学术出处支撑，告别编造文献与虚假引用风险",
            "专业排版与标准格式导出：支持自动生成学术参考文献列表（BibTeX/APA 等），一键导出标准学术排版文档"
          ]
        },
        {
          "id": "arboris-novel",
          "name": "Arboris Novel",
          "url": "https://github.com/t59688/arboris-novel",
          "description": "陪伴作者规划故事并持续完成长篇内容的 AI 写作伙伴。",
          "icon": "/icons/f0c80e5dfae2c4b6.png",
          "githubRepo": "t59688/arboris-novel",
          "features": [
            "协助梳理故事构思与叙事结构",
            "围绕已有设定生成和修订章节",
            "管理长篇创作上下文与作品进度"
          ]
        },
        {
          "id": "openfic",
          "name": "OpenFic",
          "url": "https://github.com/syrizelink/OpenFic",
          "description": "面向跨平台体验的 AI Native 一站式小说创作应用。",
          "icon": "/icons/604cab5e7c2c467e.jpg",
          "githubRepo": "syrizelink/OpenFic",
          "features": [
            "在统一工作区完成小说规划与正文创作",
            "使用 AI 辅助续写、改写和内容管理",
            "提供跨平台的原生创作体验"
          ]
        },
        {
          "id": "novelforge",
          "name": "NovelForge",
          "url": "https://github.com/RhythmicWave/NovelForge",
          "description": "采用卡片、结构化生成和上下文引用的长篇创作工作台。",
          "icon": "/icons/6e3acdd28e3a2f22.png",
          "githubRepo": "RhythmicWave/NovelForge",
          "features": [
            "用卡片拆分和组织长篇创作要素",
            "通过 JSON Schema 约束结构化生成",
            "精确引用已有内容以维持上下文一致"
          ]
        },
        {
          "id": "reveric",
          "name": "Reveric (幻界)",
          "url": "https://reveric.app/",
          "description": "本地优先的 AI 原生桌面创作工作台，覆盖长篇小说、剧本改编与短剧/漫剧制片，智能体可直接操作小说、画布、3D 导演台与剪辑台。",
          "icon": "/icons/34f2d39838f0e5d7.jpg",
          "githubRepo": "looplj/reveric",
          "features": [
            "整部作品的智能体工作区：智能体按需检索章节与设定，写章节、改剧本、铺分镜、调机位与剪成片都能在作品内直接动手完成",
            "小说与剧本创作：章节大纲、历史版本对比、人物/势力/伏笔/地图设定库与动态关系图谱，并支持场次、角色、对白等元素的专业剧本排版",
            "无限画布与 3D 导演台：节点式铺展分镜段落、角色定妆与音视频资产，在 3D 布景中调度机位与运镜并抽帧检查构图",
            "多轨剪辑与模型自选：6 轨时间线（视频、叠加、对白、音效、音乐、字幕）自动上轨剪辑与成片导出，作品存于本地 SQLite，模型可直连 OpenAI、Anthropic、Gemini、DeepSeek、Seedance 等或自建网关"
          ]
        },
        {
          "id": "denova",
          "name": "Denova",
          "url": "https://denova-ai.com/",
          "description": "面向小说写作与 AI 角色扮演的一体化 AI 创作工作台，内置 AI Agents、Skills 扩展、SubAgent 协作编排与版本管理。",
          "icon": "/icons/5ab3d831a38dd4d9.jpg",
          "githubRepo": "alfredxw/denova",
          "features": [
            "小说写作与角色扮演一体化：专为长篇叙事、世界观设定、情节推演与角色沉浸式扮演打造",
            "多 Agent 协同与 SubAgent 编排：主副智能体并行协作，自主细化大纲、润色段落与推演冲突",
            "角色设定与记忆上下文管理：持久化角色属性、人设语气与记忆链条，保证长篇创作一致性",
            "本地优先与版本控制：内置项目版本管理、分支实验与图像生成支持，全面保障创意资产安全"
          ]
        },
        {
          "id": "qmai",
          "name": "QMAI",
          "url": "https://github.com/Mochocyang/QMAI",
          "description": "关注角色性格和人设一致性的长篇小说 AI 写作工具。",
          "icon": "/icons/830d622a50c52192.png",
          "githubRepo": "Mochocyang/QMAI",
          "features": [
            "记录角色档案与人物关系",
            "在长篇生成中维持角色性格一致",
            "辅助规划大纲并持续创作章节"
          ]
        },
        {
          "id": "ai-paper",
          "name": "纸研社 (AI_paper)",
          "url": "https://github.com/Abnerla/AI_paper",
          "description": "【突出学术写作辅助工具】一站式 AI 学术论文写作辅助工具，支持从开题定题到初稿生成全过程，涵盖降 AIGC 痕迹、查重降重、行文润色与学术纠错。",
          "icon": "/icons/ae4335ca608a2c8e.jpg",
          "githubRepo": "Abnerla/AI_paper",
          "features": [
            "【核心：学术写作辅助工具】一站式学术全流程辅助：覆盖开题定题、大纲拟定、文献脉络梳理到初稿智能生成的写作全周期",
            "精准降 AIGC 痕迹与查重率优化：内置算法针对 AI 生成文本的句式结构进行深度改写，有效降低 AIGC 检出率与查重率",
            "学术级行文润色与语法纠错：纠正中英文学术论文中的语法语病、标点规范与用词不当，显著提升论文专业度",
            "格式规范与学术标准化：支持常见学术期刊与毕业论文的标准格式自动校验与段落结构优化"
          ]
        },
        {
          "id": "scriverse",
          "name": "叙界 Scriverse",
          "url": "https://scriverse.top/",
          "description": "面向长篇小说创作的本地 AI 工作台（叙界），将正文编辑、世界设定、组织时间线、伏笔与 3D 人物关系集中在同一项目工程。",
          "icon": "/icons/5f14a8ed16305134.jpg",
          "githubRepo": "musnows/scriverse",
          "features": [
            "大体量分卷与正文管理：支持章节树、自动保存、历史版本、行号引用、TXT/DOCX 导入及不含密钥的安全导出",
            "完备设定与伏笔体系：整合世界设定库、多组织隶属、多轨看板时间线、3D 银河人物关系图与大纲伏笔回收提醒",
            "智能创作与结构化任务：支持流式对话引用章节上下文，并内置结构分析、角色抽取、时间线及一致性检查任务",
            "双协议多端运行：兼容 OpenAI 与 Anthropic 接口，支持 Node.js、Docker 部署与 @musnows/scriverse CLI 远程连接"
          ]
        },
        {
          "id": "author",
          "name": "Author",
          "url": "https://github.com/YuanShiJiLoong/author",
          "description": "为小说家与编剧设计的 AI 辅助写作平台。",
          "icon": "/icons/b49d7b95801b5789.jpg",
          "githubRepo": "YuanShiJiLoong/author",
          "features": [
            "组织角色、剧情与创作素材",
            "辅助小说和剧本的规划与成稿",
            "在长篇项目中管理章节和上下文"
          ]
        },
        {
          "id": "novel-tool",
          "name": "Novel Tool",
          "url": "https://github.com/sum2yang/novel-tool",
          "description": "结合项目状态、资料沉淀与 AI 协作的小说创作工具台。",
          "icon": "/icons/90534bc15261aa00.png",
          "githubRepo": "sum2yang/novel-tool",
          "features": [
            "跟踪小说项目、章节和创作进度",
            "沉淀角色、设定与参考资料",
            "在统一上下文中与 AI 协作写作"
          ]
        },
        {
          "id": "vlaina",
          "name": "Vlaina",
          "url": "http://vlaina.com",
          "description": "融合现代 Markdown 编辑器与内置 AI 助手的开源笔记与个人知识管理桌面应用（支持 Windows 与 macOS），将双向链接、知识图谱、可绘制白板与联网 AI 对话集于同一本地工作区。",
          "icon": "/icons/27c54dacd261f907.png",
          "githubRepo": "vladelaina/vlaina",
          "features": [
            "高保真 Markdown 与学术排版：支持 Frontmatter 边界保护、Wiki-link 双向链接、公式选择器与 Mermaid 实时预览",
            "交互式知识图谱与白板：通过关联图谱梳理笔记脉络，内置支持图形识别、箭头吸附与文本标注的白板画布",
            "多模型 AI 助手与联网检索：支持 Anthropic、xAI、OpenRouter 等流式对话、联网搜索与模型健康检查",
            "Git 版本同步与多格式导出：支持将笔记库直接绑定 Git 仓库同步管理，并支持 DOCX、PNG 与 PDF 批量导出"
          ]
        },
        {
          "id": "narralume",
          "name": "Narralume",
          "url": "https://github.com/abligail/narralume",
          "description": "覆盖设定、正文版本、审稿与交付的长篇小说 AI 写作工作室。",
          "icon": "/icons/f0d87b3030104ee3.png",
          "githubRepo": "abligail/narralume",
          "features": [
            "管理世界观、角色与长篇故事设定",
            "保留正文版本并支持 AI 协作修订",
            "整合审稿、润色与作品交付流程"
          ]
        },
        {
          "id": "ai-novelcraft",
          "name": "AI NovelCraft",
          "url": "https://github.com/15673312611/AI_NovelCraft-",
          "description": "支持大纲、分卷、多章节续写和自然语言优化的长篇创作工具。",
          "icon": "/icons/097627c352c387a4.png",
          "githubRepo": "15673312611/AI_NovelCraft-",
          "features": [
            "从大纲与分卷结构生成长篇小说",
            "连续创作和管理多个章节",
            "优化生成文本的自然度与连贯性"
          ]
        },
        {
          "id": "openficm",
          "name": "OpenFicM",
          "url": "https://github.com/tioners/OpenFicM",
          "description": "基于 OpenFic 构建、面向 Android 的移动小说写作工作区。",
          "icon": "/icons/29130368636da40f.png",
          "githubRepo": "tioners/OpenFicM",
          "features": [
            "在 Android 设备上进行移动写作",
            "继承 OpenFic 的 AI 小说创作流程",
            "随时管理作品、章节与创作上下文"
          ]
        },
        {
          "id": "agentic-writing-workbench",
          "name": "Agentic Writing Workbench",
          "url": "https://github.com/Peter-So/Agentic-Writing-Workbench",
          "description": "本地优先、过程可审计的长篇创作 Agent 工作台。",
          "icon": "/icons/95c70b9ff9f23017.png",
          "githubRepo": "Peter-So/Agentic-Writing-Workbench",
          "features": [
            "使用多个写作 Agent 分工完成长篇内容",
            "保留创作过程与修改依据以供审查",
            "采用本地优先方式管理作品资料"
          ]
        },
        {
          "id": "do-write",
          "name": "Do Write",
          "url": "https://github.com/zhazhahehedian/do-write",
          "description": "面向多种内容场景的开源 AI 写作平台。",
          "icon": "/icons/9c80f73651274972.png",
          "githubRepo": "zhazhahehedian/do-write",
          "features": [
            "通过 AI 辅助生成和改写文本",
            "集中管理写作任务与内容成果",
            "为不同写作场景提供可复用流程"
          ]
        },
        {
          "id": "planet-windows",
          "name": "Planet Windows",
          "url": "https://github.com/Stdq123/planet-windows",
          "description": "去中心化内容写作与订阅客户端 Planet 的 Windows 原生移植版本，基于 Go (MyGo) 构建，支持在 Windows 桌面撰写博客并一键发布至 IPFS 去中心化网络。",
          "icon": "/icons/fd9d24e159843bc5.png",
          "githubRepo": "Stdq123/planet-windows",
          "features": [
            "去中心化博客写作平台：支持在 Windows 桌面撰写 Markdown 博客，一键去中心化发布至 IPFS",
            "内置 Web Feeds 订阅器：一站式聚合订阅去中心化网络上的独立站点与博客更新",
            "基于 MyGo 原生 Windows 移植：纯 Go 语言跨平台桌面底座，摆脱 macOS 独占限制",
            "本地拥有完全自主数据：无中心化服务器审查与封禁风险，创作数据 100% 掌握在本地"
          ]
        }
      ]
    },
    {
      "id": "dsh-agents",
      "icon": ">_",
      "name": "DSH/Harness",
      "order": 5,
      "sites": [
        {
          "id": "dsh-go",
          "name": "DSH Go",
          "url": "https://github.com/ccch1mneyyy/dsh-go",
          "description": "把 DeepSeek Harness 装进手机：Android 版本机跑 Linux 环境与 DSH 引擎，也能一键切到电脑上的 DSH 接着用。",
          "icon": "/icons/36be9754bc7f0f0d.jpg",
          "githubRepo": "ccch1mneyyy/dsh-go",
          "features": [
            "免 Root 本机环境：App 内直接安装 Ubuntu、Node.js 与 DSH 运行时，不必另装 Termux",
            "远程连接：通过 SSH 或 DSHarness Remote 接管电脑、服务器上的 DSH，与官方网页版一键切换且会话不中断",
            "手机操控：可看屏幕、代点操作，三档确认强度，敏感操作默认交还给你",
            "Flutter 原生界面、六套主题配色、对话分享卡与端到端加密的回放链接；iOS / 鸿蒙版在推进中"
          ]
        },
        {
          "id": "anywhere-dsh-desktop",
          "name": "DSH Next (Anywhere Labs)",
          "url": "https://dshdesktop.cn",
          "description": "为 DeepSeek Harness (DSH) 插件生态打造的现代化开源桌面客户端（DSH Next），万物皆插件，开箱即用。",
          "icon": "/icons/1ee328dd0905bdfb.png",
          "githubRepo": "anywhere-labs/dsh-desktop",
          "features": [
            "新一代 DSH Next 原生桌面端：自动管理本地 Web UI 与 Host 运行时，无需预装环境",
            "万物皆「插件」设计哲学：桌面本身即为插件，深度集成 DSH 生态与插件扩展",
            "提供桌面窗口、系统托盘、嵌入式终端与多工作区统一管理",
            "支持 Windows、macOS 与 Linux 跨平台开箱即用（提供 deb、AppImage 等格式）"
          ]
        },
        {
          "id": "dataelement-dsh-desktop",
          "name": "DSH Desktop (DataElement)",
          "url": "https://dshdesktop.com",
          "description": "由 DataElement 打造的开箱即用 DeepSeek Harness 跨平台桌面客户端，集成 Preset 便携包、手机扫码漫游接力与可编辑 PPTX 生成。",
          "icon": "/icons/8eccd936b6ef3245.png",
          "githubRepo": "dataelement/dsh-desktop",
          "features": [
            "开箱即用桌面宿主：自动接管 DeepSeek Harness 运行时，客户端升级时用户数据与配置完全无损隔离",
            "便携式 Preset 资产流通：支持将完整 Agent 配置、Prompt 与插件链打包为 .dshpreset 文件一键导入导出",
            "内置可编辑 PPTX 生成引擎：预置 16 套高质感模板与 192 种版式，将素材直接交付为真实 PowerPoint 文件",
            "多端漫游与手机接力：支持局域网扫码或临时 Cloudflare 隧道，用手机无缝接力桌面端 Harness 会话",
            "故障自愈与安全隔离模式：提供第三方插件异常屏蔽安全模式与 harness.log 诊断引导，已完成双端代码签名认证"
          ]
        },
        {
          "id": "ds-bot",
          "name": "DS Bot",
          "url": "https://dsbot.app",
          "tag": "Bot",
          "description": "基于 DeepSeek Harness 的开源常驻多 Bot 协作团队，由主 Bot 统筹，支持 Bot 间消息、群聊协作与定时任务，提供桌面应用与 DSH 插件两种形态。",
          "icon": "/icons/ba8660e8ae71dd45.png",
          "githubRepo": "Fei-Craft/DS-Bot",
          "features": [
            "常驻 Bot 与主 Bot 统筹：每个 Bot 拥有连续会话、长期记忆、独立工作目录与权限预设，主 Bot「Chief」可对话式创建和管理其他 Bot 与群聊",
            "群聊协作与目标模式：多 Bot 同群并行汇报，共享群记忆、工作目录、任务板与待办；支持 @ 指派、跨 Bot 委派（delegate_work）与 /goal 目标分阶段验收",
            "多模型与本地 Agent：可接入 DeepSeek、ChatGPT 等模型，也能把本机已装的 Claude Code、Codex、Cursor、Gemini CLI 等 24 种 CLI 直接作为 Bot 使用",
            "工具生态与远程接入：每 Bot 独立浏览器、电脑操作、连接器、MCP、网页搜索与 Office 文件读写；本地 API / MCP 网关、iOS/Android 与微信、飞书、钉钉等 IM 远程控制"
          ]
        },
        {
          "id": "alma",
          "name": "Alma",
          "url": "https://alma.now",
          "description": "跨平台 AI Agent Harness 与 herdr 图形客户端，可在电脑和手机上管理 Claude Code、Codex 和 Pi 会话。",
          "icon": "/icons/c0f5dd00b18d080b.png",
          "githubRepo": "yetone/alma",
          "features": [
            "把各个编程助手的运行会话显示为聊天列表，突出需要用户回复的任务",
            "在桌面或手机上查看进度，直接回复正在等待输入的助手",
            "内置独立 Agent，支持多种模型，可调用浏览器并在本地保存记忆",
            "通过技能和 MCP 服务接入外部工具",
            "提供 macOS、Windows、Linux 和 Android 客户端，iPhone 版通过 TestFlight 测试"
          ]
        },
        {
          "id": "lobster-ai",
          "name": "LobsterAI（有道）",
          "url": "https://lobsterai.youdao.com",
          "description": "网易有道开源的本机优先桌面 Agent，基于 DeepSeek Harness，直接改 Office 文档、驱动浏览器，并能从手机与 IM 遥控。",
          "icon": "/icons/1e33b6cf097a9b42.png",
          "githubRepo": "netease-youdao/LobsterAI",
          "features": [
            "真改真存：读写本地表格与文档、跑脚本、操作浏览器与桌面应用，按只读 / 工作区写入 / 全权限分级授权并逐项审批",
            "产物侧栏实时共编：网页、图表、图片、视频、PDF 与 Word/Excel/PPT 在面板里直接改，可分享链接",
            "原生 iOS（SwiftUI）与 Android（Jetpack Compose）遥控，7+ IM 渠道接入，SQLite 调度器跑定时任务",
            "MIT 全栈开源、内置 DSH 运行时、本地存储并关闭遥测；支持自带 Key 或本地 Ollama / LM Studio"
          ]
        },
        {
          "id": "raven",
          "name": "Raven",
          "url": "https://raven.evermind.ai",
          "description": "以记忆为核心、可自我改进的 Agent Harness，支持主动行为、上下文控制与技能演化，构建面向全域协作的自进化多智能体生态。",
          "icon": "/icons/9a90b86bcf586f2b.png",
          "githubRepo": "EverMind-AI/Raven",
          "features": [
            "以记忆为核心与自我演化（RSI）：面向递归自我改进设计，沉淀长效记忆与成功经验，驱动智能体持续自我升级",
            "上下文精准控制与主动行为：具备主动环境感知、动态 DAG 任务编排与长短期上下文精细化治理能力",
            "技能进化与工具自主扩容：支持在真实任务中探索、提炼并沉淀新技能，实现跨域技能网络自我进化",
            "多智能体 Host Agent 协同底座：作为 Harness of Harnesses 调度内置与第三方专业 Agent，实现全域复杂任务协同"
          ]
        },
        {
          "id": "dsh-im",
          "name": "DSH-IM",
          "url": "https://github.com/xmanrui/dsh-im",
          "description": "将飞书、微信、钉钉等九种 IM 渠道连接到 DeepSeek Harness 的插件。",
          "icon": "/icons/58da7dd6517cff56.jpg",
          "githubRepo": "xmanrui/dsh-im",
          "features": [
            "通过扫码、App Manifest 或凭据接入多个 IM 机器人",
            "支持飞书、微信、钉钉、企业微信、QQ、Slack、Telegram、Discord 与 WhatsApp",
            "提供 AI Office Connector、流式回复与文件回传"
          ]
        },
        {
          "id": "penguin-harness",
          "name": "PenguinHarness",
          "url": "https://penguin.ooo/",
          "description": "自进化的 Harness OS：在统一底座上托管多个 Agent 应用并共享模型 Token 与 Agent 记忆，在模型不变的前提下靠 20+ RSI 算法让智能体持续自我提升。",
          "icon": "/icons/3582fe6869e4fc6d.png",
          "githubRepo": "Prism-Shadow/penguin-harness",
          "features": [
            "Harness OS 多应用底座：一个底座上管理多个 Agent 应用并统一调度模型 Token 与 Agent 记忆，提供桌面应用、Web App、CLI 与 SDK",
            "自进化工作台：内置 OPRO、APE、ACE 等 20+ RSI 算法，优化器与并行评估器按基准分数只保留更优版本，一句话即可定制并调优智能体",
            "一句话生成应用并热重载：描述需求即可在 App Center 生成 Agent 应用，每次改动即时生效并保留可恢复的版本；插件市场可安装 Skills、Hooks、MCP 与 App",
            "完整的执行治理能力：内置浏览器与电脑操作、目标模式、公司模式、远程机器、记忆、Vault、沙箱、定时任务与成本中心，并可接入飞书、Telegram、QQ、微信 Bot"
          ]
        },
        {
          "id": "dsh-tauri-desktop",
          "name": "DSH Tauri 桌面版",
          "url": "https://dshtauri.mintlify.site",
          "description": "基于 Tauri 构建的 DeepSeek Harness 跨平台桌面与移动端客户端（MIT），无需手动配置 Node.js、pnpm 或 Docker 环境并内置预置插件。",
          "icon": "/icons/3ecb4aeac4c9d1f0.svg",
          "githubRepo": "dsh-tauri/deepseek-harness-desktop",
          "features": [
            "零环境依赖开箱启动：完整封装 DeepSeek Harness 运行时，无需本地预先搭建 Node.js、pnpm 或 Docker",
            "内置预置插件体系：开箱自带常用增强插件与完善中文文档体系（dshtauri.mintlify.site），支持多语言界面",
            "轻量原生 Tauri 架构：兼具低内存占用与高响应原生交互体验，遵循 MIT 协议完全开源",
            "全桌面与移动端发布：官方 Release 同步提供 Windows（exe/msi）、macOS（dmg）、Linux（deb/AppImage）及 Android APK"
          ]
        },
        {
          "id": "deepseek-harness-uncensored",
          "name": "DeepSeek Harness Uncensored (DSHU)",
          "url": "https://github.com/Water-Run/deepseek-harness-uncensored",
          "description": "基于 DeepSeek Harness 打造的桌面智能体工作台（DSHU），内置开箱即用的破甲提示词与四种按需加载模式的专属工作手册。",
          "icon": "/icons/43da5ec53254114c.jpg",
          "githubRepo": "Water-Run/deepseek-harness-uncensored",
          "features": [
            "四大场景专属模式：缺省、网安（含七类现场手册与案件记录）、逆向（二进制/协议分析）与写作模式随主题色按需加载工具手册",
            "旁问与随问不停机交互：任务长链路执行期间支持随时旁路提问或追加对话，配合输入预测补全提升协作效率",
            "跨对话记忆与额度可视化：内置余额曲线监控、可选额度限制与跨会话记忆持久化机制",
            "全面支持桌面环境：提供 Windows、macOS（Apple Silicon）与 Linux（x64/arm64）多端安装包与使用手册"
          ]
        },
        {
          "id": "pentest-harness",
          "name": "Pentest Harness",
          "url": "https://github.com/S1N6H/pentest-harness",
          "description": "专为渗透测试、漏洞赏金、安全靶场与 CTF 打造的开源自托管 AI Agent Harness（基于 DSH）。",
          "icon": "/icons/8c8503e51e8610f3.png",
          "githubRepo": "S1N6H/pentest-harness",
          "features": [
            "专业安全攻防标准：提供 Pentest 专属模式与完整 Agent 工具集（Shell、文件系统、网络研究、工作流控制）",
            "基于 DSH 架构与插件化设计：会话本地持久化存储（JSONL/SQLite），Token 自动压缩，模型密钥本地安全存储",
            "多模型一键自发现：支持 OpenAI、Anthropic、DeepSeek、Gemini 及任意 OpenAI 兼容端点，提供专注暗黑 Web UI"
          ]
        },
        {
          "id": "minke",
          "name": "Minke",
          "url": "https://github.com/lencx/Minke",
          "description": "面向 DeepSeek Harness 的本地优先跨平台原生桌面工作区。",
          "icon": "/icons/b66c2e7b841a4491.png",
          "githubRepo": "lencx/Minke",
          "features": [
            "在同一界面组织对话、项目文件、终端、浏览器与插件",
            "内置可由用户随时接管的 Agent Browser 与元素标注",
            "支持通过微信、Telegram、Discord 及响应式 Web 页面远程控制",
            "可发现本地模型服务，并安全迁移会话、插件与设置数据"
          ]
        },
        {
          "id": "helixharness",
          "name": "HelixHarness",
          "url": "https://github.com/didi/helixharness",
          "description": "滴滴开源的 AI Coding 工程化基础平台与专属 Harness 底座，支持企业与团队融合业务知识与工程规范，持续构建演进专属智能体。",
          "icon": "/icons/dac3e1f9c39f5731.png",
          "githubRepo": "didi/helixharness",
          "features": [
            "完整 AI Coding 工程底座：提供端到端智能研发基础设施与标准化评估（Evaluation）流程",
            "企业级业务知识融入：支持团队将专有工程规范、研发流程与业务架构注入专属 Harness",
            "主流 Agent 原生扩展套件：为 Codex、Claude Code、OpenCode 等主流环境提供官方 Host Kits",
            "可视化平台与数据看板：提供 Local Web UI 平台，支持版本追踪、基准评测与使用度量分析"
          ]
        },
        {
          "id": "workdsh",
          "name": "WorkDSH",
          "url": "https://techflag.github.io/workdsh/",
          "description": "基于 DeepSeek Harness (DSH) 插件生态打造的 WorkBuddy 风格桌面级智能体工作台，本地优先管理项目、资产、专家角色与技能。",
          "icon": "/icons/26ba8bd43430fe94.png",
          "githubRepo": "techflag/workdsh",
          "features": [
            "DSH 插件生态驱动的桌面工作空间：通过 DeepSeek Harness 插件体系无缝扩展桌面工作台功能",
            "本地优先与数据资产管理：在桌面端私密管理项目文件、知识资产、专家设定、Skills 与 Connectors",
            "WorkBuddy 交互体验：直观可视化调度多智能体角色与专家团队，沉浸式协同完成复杂任务",
            "完全开放与社区可扩展：支持按需加载第三方 DSH 插件并自由定制本地工作流与模型接入"
          ]
        },
        {
          "id": "pilot-harness",
          "name": "Pilot Harness",
          "url": "https://github.com/op7418/pilot-harness",
          "description": "受 CodePilot 启发的 DeepSeek Harness 桌面客户端与插件套件。",
          "icon": "/icons/23a8f55ddfac24c6.jpg",
          "githubRepo": "op7418/pilot-harness",
          "features": [
            "以 Electron 封装 DeepSeek Harness 并管理本地运行时",
            "提供供应商、模型、工作区与会话的可视化管理",
            "通过插件扩展主题、文件侧栏、计划摘要与会话导出"
          ]
        },
        {
          "id": "openfish",
          "name": "OpenFish",
          "url": "https://github.com/Eas00000n/OpenFish",
          "description": "本地优先的个人 Agent Harness，可以养一条有自己作息和长期记忆的数字鱼，也可以自定义其他角色。",
          "icon": "/icons/963f9b62f518de50.png",
          "githubRepo": "Eas00000n/OpenFish",
          "features": [
            "角色养成：通过问答设定性格和作息，角色会随天气换衣服，也会主动发消息",
            "长期记忆：记住偏好和约定，可查看、修改或删除记忆，还能生成每日成长日记",
            "多角色互动：每个角色保留独立记忆，可加入群聊、互相传话或评论彼此的动态",
            "默认使用 DeepSeek，也可接入本地模型和 MCP 工具，支持桌面、网页和 Android 客户端"
          ]
        },
        {
          "id": "dsh-ee",
          "name": "dsh-ee",
          "url": "https://github.com/hikariming/dsh-ee",
          "icon": "/icons/619b4fffac74ee3f.png",
          "githubRepo": "hikariming/dsh-ee",
          "description": "面向 DeepSeek Harness 的自托管企业平台，将企业系统、知识和权限治理接入每位员工的 DSH。",
          "features": [
            "连接 ERP、CRM、数据仓库和内部文档，组装可审查的 AI 微应用与专家",
            "通过 MCP 网关接入企业系统，按部门、角色或个人授权并记录每次调用",
            "集中管理技能、插件、提示词、模型和数据集，并将获批能力同步到员工的 DSH",
            "提供知识库、数据中心、模型网关和带审核的 npm 注册表",
            "以单个 Go 二进制和 Docker 部署，支持企业内网或离线环境"
          ]
        },
        {
          "id": "oi",
          "name": "oi",
          "url": "https://oi.egoist.dev",
          "description": "egoist 用 Zig 写的单二进制编码 Agent：任意模型随切、危险操作先审、会话任意节点连文件一起回退。",
          "icon": "/icons/6897572897a07f9f.jpg",
          "githubRepo": "egoist/oi",
          "features": [
            "一个原生二进制搞定：Zig 编译、零运行时依赖，二进制校验和验证并每日自更新（oi update 立即升级），也可用 mise 全局安装",
            "任意模型与订阅登录：Anthropic、OpenAI、Gemini、DeepSeek、OpenRouter、Ollama、LM Studio 及 models.dev 全量供应商，也能直接用 ChatGPT / Grok 订阅登录，会话中途随意换模型",
            "先看 diff 再放行：文件改动先展示差异，权限规则可预设允许 / 询问 / 拒绝；--sandbox on 时命令跑在 Landlock（Linux）或 Seatbelt（macOS）沙箱内",
            "Rewind 连文件一起回退：回到会话任意节点时工作区文件同步还原，下一条提示自动开新分支；子 Agent 可并行、后台或独占 git worktree 运行",
            "可嵌入可扩展：MCP、Skills、自定义命令、Hooks 与 JavaScript 插件齐全，另有 stdio ACP 接编辑器、本地 HTTP API + Web UI（oi serve --web）与 C 库"
          ]
        },
        {
          "id": "ling-harness",
          "name": "Ling-Harness",
          "url": "https://github.com/inclusionAI/Ling-Harness",
          "githubRepo": "inclusionAI/Ling-Harness",
          "icon": "/icons/885eacaeb730aae8.jpg",
          "description": "基于 Pi 的终端编程 Agent Harness，面向持续数小时的任务，重点处理上下文压缩、结构化输出校验和变更验证。",
          "features": [
            "保留 Pi 的 Agent 循环及文件读取、编辑和命令执行工具",
            "让长期任务在多次上下文压缩后继续保有原始目标和关键证据",
            "校验工具调用格式，对可恢复的输出执行确定性修正",
            "将调查、修复和验证过程纳入任务流程，保留可核查结果",
            "提供 Windows、macOS 和 Linux 的独立终端发行包"
          ]
        },
        {
          "id": "weftrix",
          "name": "Weftrix",
          "url": "https://github.com/suwtyunwei/Weftrix",
          "description": "基于 DeepSeek Harness 的自托管通用智能体平台，在官方 DSH 运行时之上补齐工作区、知识库、多智能体协作、权限审计与一键部署。",
          "icon": "/icons/2649c00811884557.png",
          "githubRepo": "suwtyunwei/Weftrix",
          "features": [
            "DSH 原生双运行时：直接复用官方 DSH Runtime、Skills、Tools、MCP 与子智能体，可在 SDK 运行时与内置本地运行时之间切换，SDK 不可用时自动降级",
            "多智能体协作与 Agent 工坊：主智能体拆解任务、成员并行执行并合成结果；一句话即可生成智能体，并发布为 API 或网页嵌入",
            "企业知识库与长期记忆：文档/问答知识库支持上传或网页解析、Weaviate 向量检索与引用溯源，也可接入 RAGFlow、Dify、WeKnora 等第三方知识库",
            "权限治理与一键部署：支持 LDAP / OIDC / 短信登录、细粒度 RBAC、审计日志、定时任务与 MCP Server，Vue 3 + FastAPI，Docker Compose 开箱即用"
          ]
        },
        {
          "id": "hongfeiyu-dsh-desktop",
          "name": "DeepSeek Harness Desktop",
          "url": "https://github.com/hongfeiyucode/deepseek-harness-desktop",
          "description": "无需终端和 Node.js、双击即可使用完整 DSH Web GUI 的桌面外壳。",
          "icon": "/icons/a1d4f42210d21859.jpg",
          "githubRepo": "hongfeiyucode/deepseek-harness-desktop",
          "features": [
            "双击启动完整 DeepSeek Harness Web GUI",
            "无需预装终端工具或 Node.js 环境",
            "提供 Windows、macOS 与 Linux 发行版本"
          ]
        },
        {
          "id": "deepseek-harness-macos",
          "name": "DeepSeek Harness Native macOS",
          "url": "https://github.com/luochenw/deepseek-harness-macos",
          "description": "非官方原生 SwiftUI/AppKit DeepSeek Harness macOS 客户端，不使用 WebView 或 Electron。",
          "icon": "/icons/57d4d0f0f5a0e1bc.png",
          "githubRepo": "luochenw/deepseek-harness-macos",
          "features": [
            "提供原生三栏界面、流式会话与工作区选择",
            "内置菜单栏、系统通知、Finder 集成与运行诊断",
            "随应用打包 Node.js 与 DSH 运行时，专注 macOS 使用"
          ]
        },
        {
          "id": "breeze-dsh-desktop",
          "name": "DSH Desktop (Breeze)",
          "url": "https://github.com/Breeze-mi/deepseek-harness-desktop",
          "description": "免配置启动 DeepSeek Harness Web UI 的轻量桌面客户端。",
          "icon": "/icons/f87c5d27eaf21c19.jpg",
          "githubRepo": "Breeze-mi/deepseek-harness-desktop",
          "features": [
            "系统托盘常驻并快速启动",
            "平滑打开 DeepSeek Harness Web UI",
            "无需手动配置即可开始使用"
          ]
        },
        {
          "id": "mygo-dsh",
          "name": "MyGo DSH",
          "url": "https://github.com/dhx007/mygo-dsh",
          "description": "用 MyGo 原生自绘 UI 复刻初代 DeepSeek Harness：支持会话按工作区组织、四种模式、时间线工具展开与 Trajectory 轨迹复盘，纯 Go 自绘无 Webview。",
          "icon": "/icons/6699df6ef49b779f.jpg",
          "githubRepo": "dhx007/mygo-dsh",
          "features": [
            "纯 Go 原生自绘 UI：基于 MyGo 原生 GPU 渲染，无 Webview、无 HTML、无 CGO 依赖",
            "初代 DSH 体验复刻：还原经典按工作区分组的会话管理、双栏与状态栏设计",
            "工具调用时间线透视：工具调用每一步在时间线上清晰展开折叠，流式 Markdown 渲染",
            "Trajectory 轨迹回放复盘：内置执行轨迹可视化与复盘面板，便于调试排查复杂决策流程"
          ]
        },
        {
          "id": "deepseek-reasonix",
          "name": "DeepSeek Reasonix",
          "url": "http://reasonix.io/",
          "description": "围绕前缀缓存稳定性设计、可长期运行的终端编码 Agent。",
          "icon": "/icons/8b7539bacc3f483e.jpg",
          "githubRepo": "esengine/DeepSeek-Reasonix",
          "features": [
            "为 DeepSeek 模型原生优化 Agent 循环",
            "通过稳定前缀缓存降低长任务成本",
            "提供终端 TUI、工具调用与插件扩展"
          ]
        },
        {
          "id": "dsh-studio",
          "name": "DSH Studio (已归档)",
          "url": "https://github.com/euanguo/dsh-studio",
          "description": "集项目树、Git 审查、终端与插件市场于一体的 DSH 本地开发工作台（上游项目已进入归档只读状态）。",
          "icon": "/icons/166154b24ba15369.jpg",
          "githubRepo": "euanguo/dsh-studio",
          "features": [
            "整合项目文件树、终端和开发会话",
            "提供 Git 差异审查与版本管理工具",
            "支持 Desktop、Web 与插件市场扩展",
            "注意：上游 GitHub 仓库已设为只读归档（Archived）状态"
          ]
        }
      ]
    },
    {
      "id": "design-agents",
      "icon": "🎨",
      "name": "Design Agent",
      "order": 6,
      "sites": [
        {
          "id": "open-design",
          "name": "OpenDesign",
          "url": "https://open-design.ai",
          "description": "开源 Claude Design 替代方案，本地优先的 AI 设计智能体桌面工作台，将 Coding Agent 转化为专业设计引擎。",
          "icon": "/icons/81e94dbdce63dbfc.png",
          "githubRepo": "nexu-io/open-design",
          "features": [
            "开源 Claude Design 级原生设计体验：本地优先的 macOS / Windows 桌面工作台，提供沙箱实时预览与多格式导出",
            "将 Coding Agent 转化为设计引擎：深度适配 DeepSeek Harness (dsh)、Claude Code、Codex、Cursor、Hermes 等 20+ 终端智能体",
            "全方位设计产物生成：支持生成 Web/移动端高保真交互原型、落地页、仪表盘、演示文稿 (PPTX) 与动效视觉",
            "系统化 DESIGN.md 与组件生态：内置品牌级设计规范体系，支持按需组合 Agent Skills 与设计插件"
          ]
        },
        {
          "id": "penpot",
          "name": "Penpot",
          "url": "https://penpot.app",
          "description": "专为产品与设计研发团队打造的开源协同设计平台，原生基于 Web 标准与 SVG，连接设计原型与代码开发。",
          "icon": "/icons/82b56da9f9ba98e0.png",
          "githubRepo": "penpot/penpot",
          "features": [
            "原生 Web 标准与 SVG 架构：基于开放 Web 技术栈，设计资产无损还原并直接映射为前端代码",
            "多人实时协同设计与原型制作：支持跨团队高并发实时协同、交互式原型演示与设计系统管理",
            "强大的开发交付模式：提供精准 CSS/SVG 样式代码检查与资源一键导出，彻底打通设计与研发",
            "开放插件体系与自托管支持：支持 Docker 容器化私有化部署，可扩展社区插件与自动化设计工作流"
          ]
        },
        {
          "id": "rune",
          "name": "Rune",
          "url": "https://github.com/anomalyco/rune",
          "description": "Anomaly 开源的 GPU 硬件加速原生 Rust UI 框架，具备自研渲染器、排版与物理弹簧动效，专为 AI Agent 无头运行与界面生成驱动设计。",
          "icon": "/icons/2e646f1c9dfc2fa9.png",
          "githubRepo": "anomalyco/rune",
          "features": [
            "原生 GPU 硬件加速渲染：面向 macOS、Windows、Linux 与 Web，拥有自研极速渲染器、文本引擎与弹簧动效",
            "AI Agent 原生交互驱动：每个应用均可 Headless 无头运行，Agent 可渲染出 PNG、转储元素树并脚本化驱动操作",
            "声明式组件系统：提供丰富的开箱即用现代 UI 组件库（rune-kit），支持精细设计系统与极高帧率",
            "界面生成与端到端自动化：为 Coding Agent 生成、预览与自动化测试复杂跨平台桌面界面提供确定性运行底座"
          ]
        },
        {
          "id": "open-pencil",
          "name": "OpenPencil",
          "url": "https://openpencil.dev",
          "description": "开源 AI 原生设计编辑器，直接兼容读写 Figma (.fig) 与 Pencil (.pen) 文件，提供自然语言驱动的交互式设计引擎。",
          "icon": "/icons/3d1bdbc08caf518f.png",
          "githubRepo": "open-pencil/open-pencil",
          "features": [
            "深度兼容 Figma 与 Pencil 格式：直接打开、编辑与导出 .fig 和 .pen 设计文件，支持跨应用复制粘贴设计图层与节点",
            "AI 驱动自然语言设计：在对话中通过自然语言描述界面诉求，内置 100+ 专用设计工具实时生成与修改设计节点",
            "多模型自由接入：支持灵活配置 Anthropic、OpenAI、DeepSeek、Google AI 等主流大模型驱动设计生成",
            "可编程设计工具箱：提供 Headless Vue SDK，支持开发者基于底层渲染引擎定制专属设计编辑器与插件"
          ]
        },
        {
          "id": "open-codesign",
          "name": "Open Codesign",
          "url": "https://opencoworkai.github.io/open-codesign/",
          "description": "开源 Claude Design 替代方案，一键导入 Coding Agent 密钥，通过自然语言对话生成高保真原型、幻灯片与 PDF，本地优先且支持多模型。",
          "icon": "/icons/fbc82cfa584c744a.png",
          "githubRepo": "OpenCoworkAI/open-codesign",
          "features": [
            "开源 Claude Design 替代工作流：一键复用 Claude Code / Codex API Key，无需复杂配置即可体验自然语言设计",
            "提示词一键生成多端设计：支持从自然语言直接生成交互原型、演示文稿与出版级 PDF",
            "多模型自由适配与 BYOK：全面支持 Claude、GPT、Gemini、Kimi、GLM 与 Ollama 本地开源模型",
            "本地优先与完全开源：MIT 开源协议，数据和设计项目全部存储在本地环境，保护核心设计资产与隐私安全"
          ]
        },
        {
          "id": "design-studio-ai",
          "name": "Design Studio AI",
          "url": "https://studio.agentkit.best",
          "description": "面向 AI Agent 与人类设计师的开源协同设计工作区，集成云端编辑、3D 渲染、动态交互、MCP/WebMCP 协议与命令行工具。",
          "icon": "/icons/c59a75ecf3912570.png",
          "githubRepo": "bestagentkits/design-studio-ai",
          "features": [
            "人类与 AI Agent 协同工作区：支持人类设计师与各类 AI 智能体在同一画布中实时双向编辑与生成",
            "3D 与动态交互能力：内置 WebGL 3D 渲染视口与动态动画编辑器，扩展界面设计的视觉表现力",
            "原生 MCP 与 WebMCP 协议打通：通过标准 MCP 协议将设计工具暴露给外部智能体直接调用",
            "CLI 命令行与 BYOK 支持：支持终端自动化构建与自定义大模型 API Key 接入，灵活嵌入 CI/CD 与本地流程"
          ]
        },
        {
          "id": "vibedesign",
          "name": "VibeDesign",
          "url": "https://github.com/dandandujie/vibedesign",
          "description": "本地优先的对话驱动设计工作台（Claude Design 体验复刻），支持 Web 与 Electron 跨平台（Win/Mac），BYOK 自由接入模型。",
          "icon": "/icons/e6059fa112e520e4.png",
          "githubRepo": "dandandujie/vibedesign",
          "features": [
            "Claude Design 本地复刻体验：以对话驱动的交互设计工作台，在自然语言交流中实时生成并微调界面设计",
            "Web + Electron 双形态支持：提供浏览器网页版与 Windows/macOS 桌面应用双端，开箱即用",
            "BYOK 模式与多模型接入：用户自带 API Key，自由配置国内外主流大模型作为设计生成引擎",
            "实时沙箱预览与成果导出：设计产物支持即时高保真交互预览并可导出为标准代码及静态资源"
          ]
        }
      ]
    },
    {
      "id": "closed-source-agents",
      "icon": "🔒",
      "name": "闭源Agent",
      "order": 7,
      "sites": [
        {
          "id": "agently",
          "name": "Agently",
          "url": "https://agently.dev/",
          "description": "为团队打造的托管型 Agent 工作台，公司日常事务由多个 Agent 自主推进，只有需要拍板的决策才交到你手上。",
          "icon": "/icons/716a67bea2c6fbdc.png",
          "features": [
            "「Needs you」决策托盘：Agent 自主推进绝大部分工作，只把需要判断的事项挑出来等你一键处理",
            "分角色 Agent 协同（如 Writer、Deal desk），共用同一份公司事实来源，每条事实都可溯源",
            "Mac 桌面端（Windows / Linux / iOS / Android 规划中），提供 GDPR DPA、传输与静态加密、不用于训练模型"
          ]
        },
        {
          "id": "appubot",
          "name": "AppuBot",
          "url": "https://appubot.com/",
          "description": "跨平台桌面自动化 AI 队友（AI Teammates），能够像真人一样自主操作桌面软件与网页浏览器，执行复杂重复工作流。",
          "icon": "/icons/a42ee048cc0ead59.ico",
          "tag": "Bot",
          "features": [
            "自主桌面与网页操作 (Computer Use)：像真人般登录软件、点击界面、输入数据并完成跨软件业务流",
            "自备已有 AI 模型 (BYO AI)：直接复用用户已订阅的 Claude、ChatGPT、Cursor 或 Grok，无强制额外订阅",
            "高危步骤人工安全审批：关键操作强制确认，支持实时屏幕监控、随时暂停与秒级接管控制权",
            "本地运行与云端虚拟主机：支持本地 Mac/Win/Linux 免费端侧运行，或托管至云端虚拟电脑 7x24 小时执行"
          ]
        },
        {
          "id": "aria",
          "name": "Aria",
          "url": "https://joinariapp.com/",
          "icon": "/icons/8ae306311ea70739.svg",
          "description": "面向 Apple Silicon Mac 的 AI Agent 协作工作台，在菜单栏刘海中集中查看、审批和协同运行中的编程 Agent。",
          "platforms": [
            "macos"
          ],
          "tag": "Mac Only",
          "features": [
            "在菜单栏刘海中查看 Claude Code、Codex 等 Agent 的会话状态、任务位置和运行时长",
            "直接审批或拒绝 Agent 的命令请求，并在运行中发送新的指令",
            "记录每次 Agent 会话的操作、人工介入和交付结果，生成可回放的工作记录",
            "通过 Rooms 让团队成员共享 Agent 状态、交接任务和协同审批",
            "支持 Apple Silicon Mac，要求 macOS 14 或更高版本"
          ]
        },
        {
          "id": "aside",
          "name": "Aside",
          "url": "https://aside.com/",
          "description": "能把手头真事做完的智能体浏览器：复用你的浏览历史、登录态与密码自动填充，跨网站和桌面应用完成任务。",
          "icon": "/icons/b12878b6f131dab2.png",
          "platforms": [
            "windows",
            "macos"
          ],
          "features": [
            "会自己上网干活的浏览器：沿用当前浏览器历史与登录状态，自动填表、回复消息、整理发票并生成报表，必要时还能操作电脑上的其他应用",
            "Aside Vault 凭据保险箱：密码与银行卡信息加密保存在 Secure Enclave 并以抗量子 ML-KEM 保护，AI 全程看不到明文，只代你自动填充，每次访问都有日志",
            "可接已有订阅与外部工具：支持 ChatGPT / Claude 订阅或自有 API Key，提供 CLI 与 MCP 让已有 Agent 调用浏览器，也能从 Slack、Telegram、Grok bot、Muse 等入口下发任务",
            "本地优先与常驻云 Agent：任务、记忆与数据默认留在本机并可选择加密同步；Aside Agents 可在云端 24/7 常驻执行，需要时再切回你的设备"
          ]
        },
        {
          "id": "clawsgo",
          "name": "ClawsGO",
          "url": "https://clawsgo.cn/",
          "description": "面向科研场景的云端 AI 智能体（AI for Science），留下一句话任务即可无人值守地检索文献、分析数据、绘制图表，交付带引用的综述、论文与报告。",
          "icon": "/icons/33b9869bde519d92.png",
          "platforms": [
            "windows",
            "macos",
            "web"
          ],
          "features": [
            "无人值守长时任务：留下一句话任务即可合上电脑，智能体在独立云主机上连续数小时检索、阅读、编码与写作，醒来收取真实文件交付物",
            "全程可溯源与可重放：环境、命令、文件改动与文献检索动作都记录在发生位置，整轮工作可随时重放，报告与手稿中的引用逐条可查",
            "三端同步与混合算力：网页、手机、桌面看到同一任务、同一时刻的状态；可通过 SSH 注册实验室主机，在自有 GPU 上跑重计算并写回云端工作区",
            "云端浏览器与 LaTeX 工作台：云端浏览器与智能体同任务同页面，打开论文、抽取方法并保留可接管轨迹；内置源码与 PDF 并排的 LaTeX 编辑台，支持 SyncTeX 与期刊引擎",
            "出版级可复现图表：每张图都是包含图、代码、环境与版本历史的可复现包；覆盖科研综述、咨询尽调、政策研究、金融投研、工程评估与市场研究等场景"
          ]
        },
        {
          "id": "crommacode",
          "name": "CrommaCode",
          "url": "https://cromma.ai/code",
          "description": "面向 Claude Code、Codex、DeepSeek Harness 与 Antigravity 的游戏化 Agent 开发环境（ADE）与原生 GPUI 控制平面，100% 本地优先。",
          "icon": "/icons/8802ccc40995d6b8.png",
          "platforms": [
            "windows",
            "macos"
          ],
          "features": [
            "Git Worktree 并行调度台：同时运行 Claude Code、Codex、DeepSeek Harness、Antigravity、Cursor 与 OpenCode，各占独立 worktree 与实时 Diff",
            "游戏化舞台可观测（Game View）：将每次读写文件与子智能体调用映射到 Westworld、Loom、Chips、Rhythm 等 7 种动态可视舞台与 Git 地铁图",
            "轻量原生 GPUI 桌面核心：桌面控制平面仅约 32 MB，支持浮动终端、痕迹回放与零云锁定的 ~/.cromma-bees 全本地落盘存储",
            "全桌面支持与极客榜互动：支持 macOS、Windows 与 Linux，可登录参与 VibeLoft 每日建造者榜单并仅上传聚合数据"
          ]
        },
        {
          "id": "eazo",
          "name": "Eazo",
          "url": "https://eazo.ai/zh-CN",
          "description": "一直在线的私人助理，专办跟人的事：拥有自己的邮箱、号码、钱包与云端电脑，可替你在全网找人、联系、约局、分账，并与对方的 Eazo 直接协调。",
          "icon": "/icons/585da9635e45cfcc.ico",
          "platforms": [
            "ios",
            "android",
            "web"
          ],
          "features": [
            "自带身份替你出面：拥有 Eazo 邮箱、电话号码、钱包和云端浏览器电脑，也能用共享社媒账号在 LinkedIn、Facebook、TikTok、X 上找人联系，无需绑定你的账号",
            "约局与分账全代办：交代一个目标而非待办清单，它负责与保姆、餐厅、朋友、候选人来回沟通、订位付款并催收各自份额，任何新联系或付款都先等你批准",
            "Eazo 之间直接协商：双方都在用 Eazo 时，两个助理直接谈妥时间、地点与分账，消息端到端加密，只透露这件事需要的信息；还会听会记结论并把任务派给对应的人",
            "全网深搜与随身小应用：读遍全网与 33 个平台（含评论）并附来源，还能为求职、习惯打卡、行程与待办生成持续更新的小应用；按点数计费，每周赠送免费点数"
          ]
        },
        {
          "id": "inkcraft",
          "name": "InkCraft 墨工",
          "url": "https://inkcraft.cc/",
          "description": "面向长篇小说的本地优先 Windows AI 写作工作台，融合通用 Agent 主循环与 /write、/review、/humanize 三段式写作工作流。",
          "icon": "/icons/244fd1585c2c60cf.svg",
          "features": [
            "体裁化长篇写作工作流 (/write)：按章节范围自动完成细纲到正文候选，匹配 13 类网文体裁文风且支持随时暂停干预",
            "事实审查与去 AI 味 (/review · /humanize)：围绕连续性与设定逐段审查并定位原文，逐条提供降 AI 腔润色建议由作者掌控",
            "通用 Agent 主循环与受控写入：跨轮保留本地设定、人物与伏笔上下文，落笔前先审批确认并支持回收站恢复及安全撤销",
            "本地优先与免登录多模型接入：支持 Ollama/vLLM 本地模型及 BYOK 自有密钥，邮箱登录即可获赠每日 100 万免费官方模型额度"
          ]
        },
        {
          "id": "deeptoai",
          "name": "J Agent",
          "url": "https://j.deeptoai.com/",
          "description": "面向开发者的本地 AI 工作区，支持自带模型与 Provider，在桌面工作空间中使用 AI 辅助开发。",
          "icon": "/icons/8500cbae4a2694f7.png",
          "platforms": [
            "windows",
            "macos",
            "linux"
          ],
          "features": [
            "本地优先的 AI 开发工作区，围绕开发者日常工作组织项目与任务",
            "支持连接用户自选模型和 Provider，灵活复用已有模型服务",
            "以桌面工作空间承载 AI 辅助开发流程，面向开发者提供一体化体验"
          ]
        },
        {
          "id": "metaphor",
          "name": "Metaphor",
          "url": "https://withmetaphor.com/",
          "description": "面向云端软件开发的商业 Coding Agent，在云端工作区中执行编码任务，支持查看变更、直接编辑文件与使用终端，从任意地点持续推进代码交付。",
          "icon": "/icons/20d51bdc87e80ad6.ico",
          "features": [
            "云端编码工作区：在云端启动编码任务，像本地工作区一样浏览项目并推进开发",
            "变更逐行审阅：查看 Agent 产生的文件增删、留下评论并决定哪些修改可以提交",
            "在线文件编辑：直接浏览项目文件树并编辑文件内容，便于快速修复和协作",
            "内置终端：运行测试、安装依赖或检查 Git 状态，直接操作云端工作区"
          ]
        },
        {
          "id": "mira",
          "name": "Mira",
          "url": "https://mira.pro",
          "description": "面向 Claude Code 与 Codex 的多智能体协作工作台，把无限 Agent、内置应用与团队空间收进同一台机器。",
          "icon": "/icons/9c0c862297094bc4.ico",
          "tag": "Bot",
          "features": [
            "Bot 模式与多会话模式二选一：Mira Bot 可连环派发数十条指令，交给 12 个 Agent 同时开工",
            "一个方案覆盖多家前沿模型（Claude、OpenAI、Gemini、Grok、Kimi、DeepSeek、GLM），官方称额度最高达官价 10 倍",
            "Agent 数量不设上限，内置常用桌面应用与工具，任务与产物可跨会话累积",
            "数据保存在本机磁盘、支持私有部署，模型请求只发往自选模型"
          ]
        },
        {
          "id": "nodeway",
          "name": "Nodeway",
          "url": "https://nodeway.app",
          "description": "面向个人与团队的 Agentic 开发环境（ADE）：让 Claude Code、Codex、OpenCode、Antigravity 并排在实时代码地图旁工作，并在合并前看清每处改动影响的范围。",
          "icon": "/icons/43df6583897a85d3.png",
          "platforms": [
            "macos",
            "windows",
            "linux"
          ],
          "features": [
            "实时代码地图与影响分析：为函数、路由与数据表建立可搜索、可追踪的图谱；改动时点亮受影响的路由、界面、表与测试，合并前就能看到波及范围",
            "任务（Tasks）与团队（Crews）：每个任务在独立分支、worktree、终端与端口上运行 Claude Code、Codex、OpenCode 或 Antigravity；Crews 让多个 Agent 围绕同一目标拆分工作并合并到一条干净分支",
            "按影响面评审 PR：分支或 Pull Request 会按可达的路由、表、调用方与测试排序并生成走查，连接 Linear、Jira 或 ClickUp 后可逐条核对工单需求",
            "本地优先与 MCP：代码不离开本机，个人免费、团队按席位收费；内置 MCP Server 让 Claude Code、Codex、Cursor 等直接查询代码地图，可复用已有 Claude / ChatGPT 套餐，支持 macOS / Windows / Linux"
          ]
        },
        {
          "id": "nubobot",
          "name": "NuboBot",
          "url": "https://siteglade.com/zh/NuboBot",
          "tag": "Bot",
          "description": "Siteglade 的 AI 机器人应用，每个机器人都有独立的云端电脑和浏览器，能搜索网页、创建文件并在聊天中汇报进度。",
          "icon": "/icons/008ca92e154ed1e3.ico",
          "platforms": [
            "windows",
            "macos",
            "android",
            "ios",
            "web"
          ],
          "features": [
            "云端电脑：实时查看机器人的浏览器操作，需要时可接管，本机关机后任务仍能继续",
            "任务分工：把制作网站、应用、幻灯片或视频交给 Siteglade 智能体，成果直接发回聊天窗口",
            "自动执行：按日程启动任务，或在收到新邮件、网页内容变化时触发任务",
            "工具接入：提供 130 多种集成，也能通过 MCP 或 API 连接团队内部工具"
          ]
        },
        {
          "id": "octron",
          "name": "Octron",
          "url": "https://www.octron.ai/",
          "icon": "/icons/1a627bb1a50d9047.png",
          "description": "面向产品开发的 AI Agent 编排工作台，用多个助手完成规划、实现和交付，集中管理项目会话与审批。",
          "platforms": [
            "windows",
            "macos",
            "linux"
          ],
          "features": [
            "将项目、Agent 和对话集中到一个桌面工作区",
            "在会话中查看工作进度和文件，回应待确认事项",
            "通过插件添加技能、命令、子 Agent、Hooks 和 MCP 服务",
            "通过 CLI 或 TypeScript、Python 接口在脚本里发起对话并处理文件",
            "提供 macOS 桌面版以及 Windows、Linux 测试版"
          ]
        },
        {
          "id": "pachat",
          "name": "Pachat",
          "url": "https://pachat.ai/",
          "description": "像用 WhatsApp 一样组织多智能体协作，把你已有的 Muse、Codex、Grok、Claude Code 拉进一个群聊里干活。",
          "icon": "/icons/a58c186377ba5ac9.ico",
          "features": [
            "不自带模型与订阅：直接接入你已经在用的 Agent 与套餐，平台不收取 AI 费用",
            "建群即协作：一条消息把 Agent 连进来，@ 指定成员、按任务分工，全程无需写代码",
            "每个 Agent 保留自己的工具、文件与记忆，各自继续原有计划与额度",
            "免费额度支持最多 10 个 Agent，覆盖 iPhone / Mac / Windows / Linux / 浏览器"
          ]
        },
        {
          "id": "poke",
          "name": "Poke",
          "url": "https://poke.com/",
          "description": "常驻于 iMessage、WhatsApp 与 Telegram 等主流通讯软件的主动式 AI 个人助理，像真人发短信般沟通并深度整合工作与生活。",
          "icon": "/icons/9ef2a8be26978cc5.png",
          "features": [
            "主流通讯软件原生接入：无需下载独立 App，直接在 Apple Messages (iMessage)、WhatsApp、Telegram 与 SMS 中如真人般对话",
            "主动式伴随体验 (Proactive)：告别被动一问一答，能基于日程与外部状态主动发消息提醒日程冲突、邮件待办与监测变化",
            "深度工作与生活工具集成：无缝连接 Gmail、Outlook、日历、Notion、Linear 与 GitHub 等日常高频服务",
            "自然语言工作流配方 (Recipes)：通过简短聊天指令轻松编排多步骤自动化流程与定时触发任务"
          ]
        },
        {
          "id": "remio",
          "name": "Remio",
          "url": "https://www.remio.ai/",
          "description": "面向专业人士与研究者的桌面级 AI 知识管理与深度研究智能体，结合端侧私有数据与全网检索自动生成专业分析报告。",
          "icon": "/icons/2c4636c142bd6d72.png",
          "features": [
            "私有知识库与第二大脑：自动索引本地文件、笔记、录音与网页剪藏，支持端侧高精度 RAG 混合检索",
            "深度研究与交付物生成：结合私有上下文与全网实时数据，一键撰写尽调报告、竞品分析与演示文稿",
            "跨端协同与多模态采集：移动端随时录音拍照转写并即时同步桌面，支持多语种无上限语音识别",
            "端侧隐私安全与 BYOK：核心索引与知识处理在本地优先运行，支持用户自带 API Key 保护商业隐私"
          ]
        },
        {
          "id": "timon",
          "name": "Timon",
          "url": "https://timon-ai.com/",
          "description": "面向夜间无人值守交付的 AI 编码智能体工作站，集单窗口多终端、九宫格监控、看板流水线、限额自动切换与移动 Web 审批于一体。",
          "icon": "/icons/7c8becc9adaff1f4.png",
          "features": [
            "九宫格 Multichat 与无损模型切换：单窗口纳管 Claude Code、Codex、Grok、Copilot、OpenCode 与 Hermes，支持线程中途无缝切换模型与配额耗尽自动回退",
            "看板驱动自主编码与交叉评审：需求拆入 Kanban 后各自在独立 Git worktree 中编码、换模型交叉 Review 并等待合并，完整记录可回放轨迹",
            "夜间系统级后台服务与定时触发器：关闭窗口仍以 Daemon 持续运行，支持 Cron 排班、GitHub/GitLab Webhook 触发与可视化工作流画布",
            "内置第二大脑与移动端协同：本地 Markdown 笔记库随任务沉淀规则，手机端 Web 实时接收卡片推送并一键审批，支持签名插件动态扩展"
          ]
        },
        {
          "id": "today",
          "name": "Today AI",
          "url": "https://today.ai/?international=1",
          "description": "了解你的长期记忆型个人助理：持续记住你的日程、人物、偏好与目标，并能在你开口之前主动提醒与代办。",
          "icon": "/icons/99417c580def151a.png",
          "platforms": [
            "windows",
            "macos",
            "linux",
            "ios",
            "android"
          ],
          "features": [
            "有记忆的个人助理：以活记忆系统持续记录每天的经历、重要的人、偏好与反复推进的目标，记忆内容始终由你掌控",
            "先你一步主动行动：结合日程、邮件、健康数据与任务上下文，主动提示接下来该知道、该决定或该做的事，例如调整安排、提前准备评审笔记",
            "能执行任务而非只给建议：理解请求、规划并调用工具、检查进度后交付结果；连接日历、邮件、笔记、文件、消息与项目管理等日常应用",
            "云端常驻电脑与跨设备接续：在云端保持稳定的计算环境，可打开浏览器、处理文件与运行代码；支持跨设备控制与社区 Skills（深研、会议纪要、HRV 分析等）扩展玩法"
          ]
        },
        {
          "id": "turnstone",
          "name": "Turnstone",
          "url": "https://turnstone.bot",
          "tag": "Bot",
          "description": "可免费本地运行的桌面 AI Bot 团队工作台，使用用户已有的 AI 订阅，让 Chief of Staff 协调专职 Agent、连接应用并按计划执行日常工作。",
          "icon": "/icons/3cc0fc8c552c8f24.png",
          "features": [
            "为不同工作配置独立 Agent、模型与记忆，并由 Chief of Staff 协调团队",
            "支持连接 60+ 应用、共享记忆与定时任务，可在一个工作区协作",
            "可使用 ChatGPT、Claude、Gemini、Grok 等订阅或 API，也支持本地 Ollama",
            "桌面端可在 Mac、Windows、Linux 运行，并可选用云端持续运行"
          ]
        },
        {
          "id": "weclaw",
          "name": "WeClaw",
          "url": "https://weclaw.im/",
          "description": "无需下载独立 App、扫码即可在常用聊天应用中呼唤的个人与多专长 Agent 平台，支持定制人格技能并安全联动本机 Codex/Claude Code 执行。",
          "icon": "/icons/5914deacf408223b.ico",
          "platforms": [
            "web"
          ],
          "features": [
            "聊天软件扫码即用：无需安装独立客户端，挑选预设性格/专长角色或自定义 Agent 人设与技能后，扫码即可在熟悉聊天入口随时对话",
            "台前单一入口、幕后团队协作：复杂任务自动拆解给研究、写作与绘图专员协同完成，直接交付海报、图表与成稿回聊天窗",
            "绑定个人电脑本地干活：在 My devices 授权关联个人电脑后，可将代码编写与文件命令交由本机 Claude Code 或 Codex 经审批执行",
            "跨会话持续记忆偏好：自动记住用户身份、进行中的工作与沟通偏好，每次唤醒无需重复交代背景"
          ]
        }
      ]
    },
    {
      "id": "self-hosted-tools",
      "icon": "🛠️",
      "name": "自建工具",
      "order": 8,
      "sites": [
        {
          "id": "4k-wallpaper",
          "name": "4K壁纸",
          "url": "https://wallpaper.step.qzz.io/",
          "description": "面向桌面美化与视觉创作参考的高清 4K/8K 壁纸图库与灵感画廊，收录动漫插画、自然风光、建筑摄影与极简抽象等多元题材，提供按分辨率、主色调与标签快速检索以及无压缩原图预览下载服务。",
          "icon": "/icons/73861b9b4ac10e2a.svg",
          "features": [
            "海量 4K/8K 超高清壁纸库：持续整理动漫、自然景观、赛博美学与极简主义等高分辨率壁纸资源",
            "多维度色彩与规格筛选：支持按分辨率比例、主题分类、标签关键词与主色系快速定位心仪画面",
            "无压缩原图极速下载：保留完整画质与原始色彩细节，一键直出适配桌面与宽屏显示器的高清原图",
            "响应式瀑布流浏览体验：针对桌面端与移动端屏幕自适应排版，支持即时预览与流畅加载翻页"
          ]
        },
        {
          "id": "server-probe",
          "name": "服务器探针",
          "url": "https://tz.step.qzz.io/",
          "description": "自建多节点服务器运行状态与基础性能实时监控探针平台，将分布在不同区域与云厂商的服务器硬件负载、网络吞吐及节点延迟汇总至统一 Web 状态大屏，辅助运维与开发者快速掌握集群健康度。",
          "icon": "/icons/6fad61f5e7aff93e.svg",
          "features": [
            "多维度资源指标实时监控：持续追踪各节点 CPU 使用率、内存占用、磁盘空间与实时上下行带宽曲线",
            "全球多节点网络延迟探测：支持跨区域节点在线状态检查与网络连通性监测，直观反映链路波动",
            "高信息密度状态监控大屏：通过卡片与进度条集中呈现各节点在线时长、系统架构与负载概况",
            "异常状态预警与故障排查：当节点离线或核心资源持续高负载时及时呈现告警标记，便于第一时间介入处置"
          ]
        },
        {
          "id": "simulated-black-hole",
          "name": "模拟黑洞",
          "url": "https://blackhole.pull.eu.org/",
          "description": "由 Hy3 部署的 GARGANTUA 史瓦西黑洞实时光线追踪模拟程序，完全运行于浏览器 WebGL 片元着色器中，通过逐像素积分广义相对论零测地线，实时计算黑洞引力透镜弯曲、爱因斯坦环与吸积盘多普勒效应。",
          "icon": "/icons/8b9e70cb766b179d.svg",
          "features": [
            "WebGL 实时测地线光线追踪：在片元着色器中逐像素积分弯曲时空中的光线轨迹，还原真实引力透镜畸变",
            "吸积盘物理光影与多普勒效应：模拟高速旋转吸积盘的相对论性多普勒频移、光行差与爱因斯坦环视觉特征",
            "60FPS 交互式天体参数调节：支持实时拖动观测视角并动态调节黑洞质量、自旋及渲染画质参数",
            "零安装浏览器原生运行：依托 GPU 并行计算能力在网页端流畅呈现宇宙奇点与事件视界的震撼视觉效果"
          ]
        },
        {
          "id": "deep-research",
          "name": "深度研究",
          "url": "https://research.away.nyc.mn/",
          "description": "自建 AI 深度研究与自动化信息检索工作区（Deep Research），支持灵活接入任意主流大语言模型，围绕复杂研究命题自动拆解子问题、多轮并发检索公开网页与交叉核验信源，最终生成附带引用依据的结构化深度研报。",
          "icon": "/icons/7426c25420147be0.svg",
          "features": [
            "兼容任意大语言模型接入：支持用户配置不同厂商或自建网关 LLM 驱动核心推理、规划与总结撰写",
            "多阶段自主发散与迭代检索：自动将复杂问题拆解为多条检索子路径，并根据中间结果动态追问补全盲区",
            "全流程思考链与证据可追溯：可视化展示检索关键词、已阅读信源列表与推理过程，降低黑箱幻觉风险",
            "结构化长篇综述研报输出：将多源信息去重、对比与交叉验证后，直接整理为逻辑清晰、带来源引用的研究报告"
          ]
        },
        {
          "id": "online-paint",
          "name": "在线画图",
          "url": "https://draw.away.nyc.mn/",
          "description": "基于 Peinture 搭建的免费在线 AI 图像生成与创意画图工具，集成 Z-Image Turbo 与 Qwen 等图像生成模型，提供提示词智能优化、4 倍高清超分放大与历史作品画廊管理，支持浏览器即开即用完成视觉创作。",
          "icon": "/icons/8084948c1c2a1291.svg",
          "features": [
            "多模型 AI 图像生成：内置 Z-Image Turbo 与 Qwen 等图像生成模型，快速响应多样化风格出图需求",
            "智能提示词优化辅助：内置提示词润色与扩展能力，帮助用户将简短灵感转化为高细节描述词",
            "4 倍高清超分放大 (4x Upscaling)：支持对生成图像进行无损感官级清晰度增强，输出更锐利的高分辨率成品",
            "深色创作界面与历史画廊：采用专注视觉呈现的暗色工作区，自动留存历史创作记录便于随时回溯与导出"
          ]
        },
        {
          "id": "aways-api",
          "name": "away's API",
          "url": "https://api.hiing.net/",
          "description": "自建多渠道大模型 API 统一中转与智能路由网关，将多家模型服务商接口聚合为标准兼容端点，提供多 Key 轮询负载均衡、请求鉴权管控与低延迟代理转发，方便各类 AI 客户端与开发工具开箱接入。",
          "icon": "/icons/83b89cbb0222b2a9.svg",
          "features": [
            "主流模型协议统一适配：兼容 OpenAI、Claude、Gemini 等标准接口格式，无缝对接各类开源与桌面客户端",
            "多渠道负载均衡与故障转移：支持按权重分配上游通道与多 Key 轮询调度，提升高并发调用稳定性",
            "精细化鉴权与请求安全过滤：内置 API 令牌分发、模型权限隔离与异常请求拦截，保障个人与团队网关安全",
            "低延迟边缘代理与调用审计：优化跨区域 API 请求链路延迟，支持接口调用用量与消耗统计追踪"
          ]
        },
        {
          "id": "sublink-worker",
          "name": "Sublink Worker",
          "url": "https://sublink1.away.nyc.mn/",
          "description": "基于 Cloudflare Workers 部署的轻量级边缘无服务器订阅链接转换与规则定制工具，支持在线解析、优化与重组网络代理订阅配置，按预设或自定义分流模板即时生成兼容多款主流客户端的订阅输出。",
          "icon": "/icons/1139a1aaf85e0935.ico",
          "features": [
            "Cloudflare Workers 边缘无服务器架构：依托全球边缘节点按需实时处理订阅请求，免维护独立后台服务器",
            "主流客户端格式全面兼容：支持 Clash、Sing-box、Surge 等多种常见客户端配置文件解析与目标格式转换",
            "灵活的节点过滤与分组策略：支持按地区关键词、正则匹配重命名、协议筛选及自定义策略组编排",
            "可视化链接优化与即时导出：支持在线快速预览转换结果并生成可订阅链接，简化多设备配置维护流程"
          ]
        },
        {
          "id": "umami",
          "name": "umami站点统计",
          "url": "https://umami.hiing.net/",
          "description": "基于开源 Umami 构建的自托管轻量级网站访问统计分析平台，坚持无 Cookie 追踪与隐私优先原则，在不采集个人敏感信息的前提下精准呈现站点实时访客、页面流量、引荐来源与终端环境指标。",
          "icon": "/icons/2b7c14a90caee9eb.ico",
          "features": [
            "隐私友好且无 Cookie 追踪：不依赖跨站 Cookie 与指纹识别，默认符合 GDPR 等现代数据隐私合规要求",
            "实时访客与核心指标看板：直观展示站点 PV、UV、跳出率、平均停留时长与热门受访页面排行",
            "来源引荐与受众画像分析：清晰统计搜索引擎、社交媒体与外部链接引荐流量及访客设备、系统与地域分布",
            "极简轻量化自托管部署：超低客户端脚本体积与服务端资源占用，不影响业务站点自身加载速度"
          ]
        }
      ]
    }
  ],
  "title": "AI Agent 导航",
  "search": "bing",
  "icp": ""
}
