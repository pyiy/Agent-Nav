# Agent-Nav 安全审查

日期：2026-10-02（Asia/Shanghai）。代码基线：`652d9c4`。范围：当前源码、三套服务端 API、本地开发中间件、数据导入、静态生成、同步脚本、依赖与有限线上请求。

本报告是风险分析，未修改业务代码、部署设置或远程仓库。模拟写入测试全部拦截了网络或文件系统，没有执行真实写入。未进行密码猜测、压力测试或私有文件读取。

## 结论与边界

没有证据证明 GitHub Token 已泄露，也没有证据证明站点已被入侵。线上不带凭证的管理请求返回 401。私有仓库 `pyiy/Agent-Nav` 在上一轮公开查询验证中返回 404，公开仓库对照返回 200。

主要问题在权限边界和防护组合：管理会话长期有效、同源 JavaScript 可读取会话、管理接口允许指定仓库及任意文件、静态生成存在脚本上下文转义缺口。若恶意内容被导入并发布，管理员访问受影响页面，可能从内容注入扩大为管理权限滥用。

Cloudflare 后台的 WAF、Access、限流规则、生产/预览环境变量、Token 权限和部署版本未读取。代码结论不能替代这些配置的验证。未扫描全部 Git 历史，有限格式扫描未发现常见 GitHub Token 或私钥标记，不代表所有类型的历史秘密都不存在。

## 1. 高优先级：JSON-LD 输出存在存储型脚本注入缺口

- 位置：`scripts/generate-seo-assets.mjs:97`、`:530`、`:811`；备份入口 `src/components/admin/SystemSettings.vue:380`。
- 证据：JSON-LD 直接将 `JSON.stringify(jsonLd)` 嵌入 HTML script 元素，没有转义 `<`。产品名称、描述、分类和 URL 会进入 JSON-LD。导入仅检查 categories 是数组。
- 验证：在内存中提取实际 `buildHead`，传入含 script 结束标记的模拟数据，输出保留了原始结束标记，并生成第二个 script 标签。未向线上植入，也未做浏览器执行验证。
- 触发条件：不可信内容进入导航配置或目录字段，被构建并发布，访客访问对应页面。普通访客不能直接匿名修改数据。恶意备份被管理员导入是需要防范的入口。
- 影响：脚本可能在站点同源环境中执行；管理员在同一来源保存的 `admin_token` 可被读取或直接用于接口调用。
- 注意：构建仅验证 AMP 首页、更新页和一个固定产品样本，不足以拦截其他产品页的内容注入；普通 HTML 同样存在此缺口。
- 修复：统一 JSON-LD 序列化，将 `<` 转为 JSON Unicode 转义；按 HTML、URL、JSON 三种上下文分别处理。给导入数据增加 schema 校验。
- 验收：含 HTML 结束标记的名称、分类、描述仍是普通数据；用 HTML 解析器或浏览器确认没有新增可执行元素；覆盖普通页和 AMP 页。

## 2. 高优先级：管理接口的能力超过导航管理需要

- 位置：`functions/api/github.js:51`、`:61`、`:92`、`:171`；`api/github.js` 和 `cloud-functions/api/github.js` 存在同类实现。
- 证据：请求体的 owner、repo、branch 优先于环境变量；读写 path、workflow_id 没有服务端业务白名单。前端固定路径不构成服务端权限限制。
- 验证：使用模拟管理员密码和模拟 fetch，环境配置指向仓库 A，请求指定仓库 B 的 `functions/api/verify.js`，接口仍向 B 构造 PUT，并返回 200。真实 GitHub 是否允许取决于 Token 权限和分支保护。
- 触发条件：攻击者已经获得管理员凭证，或管理员会话受到脚本注入影响。不是匿名绕过。
- 影响：可读取或修改 Token 能访问的其他文件/仓库；若可修改部署源码，则可能植入后门。若可修改并运行构建代码，还可能访问该构建环境可见的秘密。不能据此推断所有 Cloudflare 运行时秘密都对构建可见。
- 修复：服务端固定仓库与分支；只允许导航数据、必要图标目录及指定工作流；对路径标准化后校验；上传校验实际格式和大小。Token 使用限定仓库的最小权限。
- 更稳妥的设计：导航内容存为 JSON，服务端按 schema 序列化；不要允许后台提交任意 JavaScript 数据文件或任意源码。
- 验收：其他仓库、分支、源码路径、路径穿越及未知工作流在调用 GitHub 前返回 400/403。

## 3. 高优先级：本地开发接口固定凭证与目录越界

- 位置：`vite.config.js:79`、`:121`、`:139`、`:208`。
- 证据：无论设置什么管理员密码，仍接受固定的 `local-dev-admin-token`；文件路径直接 `path.resolve(process.cwd(), params.path)`，没有限制在允许目录。
- 验证：提取实际开发插件，使用模拟文件系统；设置非默认密码后，固定凭证仍接受 `../audit-outside.txt` 写入，解析目标在项目目录之外。没有创建该文件。
- 影响：能访问开发接口的进程或攻击者可读取/覆盖当前用户权限范围内的文件。本地读文件按 UTF-8 读取，会限制二进制读取准确性，但不能保护文本秘密。
- 条件：开发服务器运行且攻击者能够发出请求。默认监听 127.0.0.1，不等于 Cloudflare 生产服务器存在任意文件写入；浏览器跨站可达性受版本和浏览器策略影响，未完成端到端验证。
- 修复：删除固定凭证；使用开发会话；对路径、符号链接/目录联接做边界校验；检查 Origin；避免开发接口自动推送远程仓库。
- 验收：固定凭证返回 401，绝对路径、`..`、目录联接越界返回 403；允许目录仍能正常操作。

## 4. 高优先级：管理员会话没有过期和服务端注销

- 位置：`functions/api/verify.js:14`、`functions/api/github.js:14`、`src/apis/useGitHubAPI.js:3`、`src/views/AdminView.vue:270`。
- 证据：凭证是密码加固定后缀的 SHA-256，重复登录生成相同凭证；无有效期、会话 ID、服务端注销或撤销记录；退出仅删除浏览器 localStorage；仍接受旧版本后缀。
- 验证：用模拟密码连续调用验证函数，两次凭证完全一致。日志未输出凭证值。
- 影响：凭证被窃取后，退出登录不会使其失效；可重放直到密码变更。弱密码还可被离线字典验证。localStorage 自身不会自动泄露，但同源脚本一旦失控就能读取它。
- 修复：可过期、可撤销的随机会话；使用 Secure、HttpOnly、SameSite Cookie，并同时设计 CSRF 防护；或者以 Cloudflare Access 保护后台及管理 API，并验证身份断言。
- 验收：注销后旧会话被拒绝，过期后返回 401，前端脚本无法读取凭证；不同登录会话能单独撤销。

## 5. 中优先级：登录及公开查询没有应用级滥用限制

- 位置：`functions/api/verify.js:23`、`functions/api/repository-update.js:14`。
- 证据：源码没有登录失败计数、速率限制或机器人校验；公开查询允许任意格式正确的仓库，携带服务端 Token；查询没有显式上游超时。
- 影响：弱密码猜测、GitHub API 配额消耗、函数调用资源消耗。未进行压力测试；Cloudflare WAF 或限流可能已提供外部保护。
- 修复：对登录添加按来源与全局组合限流、渐进退避；公开查询限制目录内仓库，使用实际服务端缓存、并发上限和超时；监测连续失败及 GitHub 配额。
- 注意：Cache-Control 声明本身不证明函数请求已经由边缘缓存复用。
- 验收：受控环境重复失败触发 429；上游超时快速结束；相同查询复用缓存且不会无限占用并发。

## 6. 中优先级、条件性：私有仓库元数据可能被公开

- 位置：`functions/api/repository-update.js:29`、`:43`；`scripts/sync-repository-catalog.mjs:382`、`:465`。
- 证据：查询接口使用 Token 后不检查 `data.private`，返回仓库名称、地址和更新时间；同步脚本也不拒绝私有仓库，并把生成的摘要、发布信息及平台证据写入 public 数据。
- 当前事实：用户仓库确认为 PRIVATE；上一轮不登录查询它返回 404，没有观察到该仓库信息泄露。不能从这个响应确定 Token 的全部权限。
- 触发条件：Token 能读取目标私有仓库，且接口被请求该仓库，或该仓库被加入同步目录。同步使用的 GitHub Actions Token 与 Cloudflare Token 不是同一权限来源。
- 修复：公开接口与同步脚本均拒绝私有仓库；私有用途单独鉴权并禁止公共缓存。清理曾公开的数据需同时考虑静态产物、缓存及历史。
- 验收：模拟 GitHub 返回 `private: true`，接口返回 404，公开目录不生成其内容。

## 7. 中优先级：数据及 URL 缺少统一校验

- 位置：`src/components/admin/SystemSettings.vue:380`、`scripts/generate-seo-assets.mjs:542`、`:558`、`:672`；多个 Vue 组件直接绑定数据中的 URL。
- 证据：导入只检查顶层分类数组；category.id 和 site.id 直接参与输出路径；URL 转义了引号但没有协议白名单。
- 影响：异常结构导致构建/页面失败；恶意 ID 可改变静态输出位置，极端情况下越出 dist；危险协议链接可能在点击时执行脚本，具体受浏览器和目标窗口行为限制。外部图片会向第三方发送访问信息。
- 修复：限制字段类型、长度、条目数量、唯一 ID；ID 使用安全字符集；输出文件必须留在 dist；URL 仅允许明确需要的协议；图片限制来源或使用受控缓存。
- 验收：危险协议、相对路径穿越、重复 ID、错误类型、超大导入被拒绝；合法中文内容仍可用。

## 8. 中优先级：缺少防嵌入及脚本来源约束

- 线上验证：本次 `/admin/` 返回 200，包含 `X-Content-Type-Options: nosniff` 和 `Referrer-Policy: strict-origin-when-cross-origin`，未见 CSP 或 X-Frame-Options 响应头。
- 影响：缺少 frame-ancestors 限制可增加点击劫持风险；没有 CSP 时脚本注入缺少额外阻断层。未实际演示点击劫持，浏览器状态分区等机制可能限制利用。
- CORS：API 使用 `Access-Control-Allow-Origin: *`，不会自动泄露 localStorage，也不会替跨站请求自动附带 Bearer 凭证；不应单凭星号认定认证绕过。
- 修复：为管理页设 `frame-ancestors 'none'`，逐步落地兼容现有页面的 CSP；管理 API 收紧 CORS，敏感响应明确 `Cache-Control: no-store`。Cloudflare 静态资源头与 Functions 响应需要分别覆盖。
- 验收：管理页无法嵌入，正常脚本不受影响，管理 API 响应不可缓存；AMP 的 CSP 需单独兼容。

## 9. 中优先级：依赖存在已公布安全通告

- 当前镜像不支持 npm 安全审计，改用官方 npm registry，未更改项目 registry 配置或依赖。
- `npm audit --registry=https://registry.npmjs.org --json`：16 个受影响依赖包，10 high、3 moderate、3 low、0 critical；这不是 16 个已验证可攻击入口。
- `--omit=dev`：2 个 high，分别为 nanoid、postcss。`npm explain` 显示它们通过 Vue 的 compiler-sfc 编译链被生产依赖图包含，不代表在浏览器中存在可利用路径。
- 本地 Vite 5.4.10 命中多个开发服务文件访问和来源校验通告，Windows 开发环境尤其应升级。生产 Cloudflare Pages 静态托管不运行 Vite 开发服务器。
- 参考：Vite [GHSA-vg6x-rcgg-rjx6](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6)、[GHSA-fx2h-pf6j-xcff](https://github.com/advisories/GHSA-fx2h-pf6j-xcff)，Rollup [GHSA-mw96-cpmx-2vgc](https://github.com/advisories/GHSA-mw96-cpmx-2vgc)。其余依赖包括 Babel、ESLint 工具、humanfs、ajv、brace-expansion、browserslist、esbuild、flatted、js-yaml、picomatch、postcss-selector-parser。
- 修复：按兼容性升级工具链与锁文件，再做构建、功能和审计回归；不要直接依赖强制升级命令。

## 10. 中优先级：后台可能静默覆盖远端数据

- 位置：`src/views/AdminView.vue:278`、`:355`；`src/apis/useGitHubAPI.js:125`。
- 证据：编辑从构建时 mockData 初始化，提交前读取最新 SHA 后用旧数据覆盖；没有以编辑时的基线 SHA 做冲突判断。
- 影响：自动同步或其他会话的更新被覆盖，属于完整性风险，不是匿名权限漏洞。
- 修复：加载远端快照作为编辑基线；使用该 SHA 提交；409 提示冲突、合并与备份。
- 验收：两个编辑会话先后提交，第二个不能静默覆盖第一个。

## 11. 条件性：配置缺失与前端锁屏不是可靠安全边界

- `functions/api/github.js:204` 在 ADMIN_PASSWORD 缺失时仍计算凭证，缺失配置应立即拒绝；上一轮已用模拟环境验证。用户已说明 Cloudflare 设置了该变量，因此不作为当前线上绕过结论。
- `src/views/NavHomeView.vue:178` 的锁屏是客户端状态；导航数据仍在 JS、静态产品页、AMP 和 public 数据中。生产 API 目录没有 verify-lock 实现，只有开发插件提供。
- 如导航内容本来公开，锁屏只是一项体验功能；如要保密，应在边缘统一保护所有 HTML、JS、数据和 API，不能依赖前端遮罩。

## 12. 后续加固：构建供应链、日志与回归测试

- `.github/workflows/sync-repository-catalog.yml` 直接使用 contents:write，Actions 引用使用版本标签而非完整提交 SHA；建议固定 SHA、保护部署分支、限制预览部署秘密、保留变更追踪。
- 当前同步会将远端材料转为公开数据，建议增加内容 schema、私有仓库拒绝、输出路径检查、异常更新告警。
- 当前测试大多覆盖搜索、样式和 AMP；管理相关测试以源码字符串检查为主，没有实际认证/授权回归。
- 建议新增行为测试：未授权写入、过期/注销凭证、错误配置、跨仓库/跨路径、私有元数据、脚本上下文转义、导入 schema、并发保存。
- 管理日志记录时间、请求 ID、目标和结果，禁止记录密码、Authorization 和完整秘密内容。没有读取 Cloudflare 日志，不能判断是否已有平台级审计。

## 建议实施顺序

1. 修复 JSON-LD 转义和管理接口文件/仓库白名单；删除开发固定凭证并限制本地路径。
2. 加入会话过期/撤销，保护后台与管理 API，配置登录限流和防嵌入策略。
3. 升级依赖，补充导入校验、私有仓库拒绝、公开查询缓存及超时。
4. 修复并发保存，加入 CI 安全行为测试和发布监控。

验收不能只看 build/test 通过：每个安全边界都应有失败用例，确认请求在访问 GitHub、写文件或发布 HTML 之前被拒绝。
