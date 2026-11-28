# specs/design-a11y/spec.md

# Design System Tokens & Accessibility Gate Specification

## 1. Unified Light/Dark & Semantic Status Token Contract
- Both `src/assets/base.css` (`:root` / `.dark`) and `src/views/AdminView.vue` (`.shadcn-admin-root` / `.shadcn-admin-root.dark`, keeping existing `--surface: #ffffff` / `--surface: #111827` expectations for `tests/adminThemeAndApi.test.js`) MUST define consistent semantic status & elevation tokens alongside existing base/admin tokens:
  - `--color-success`, `--color-success-bg`, `--color-success-border`
  - `--color-warning`, `--color-warning-bg`, `--color-warning-border`
  - `--color-danger`, `--color-danger-bg`, `--color-danger-border`, `--color-danger-hover`
  - `--color-on-primary`, `--shadow-card`, `--shadow-elevated`, `--overlay-backdrop`
- Preserve all 5 Design Primitives (`.nav-card-shell`, `.cli-command-capsule`, `.tag-pill`, `.data-table-evidence`, `.view-mode-toggle`) and existing `--color-*` / `--bg` / `--surface` variables in `src/assets/base.css`.

## 2. Zero Hardcoded Hex Colors Across All Vue Components
- Remove all hardcoded hex color values (`#xxx`, `#xxxxxx`, `#xxxxxxxx`) from `<style>` / `<style scoped>` blocks in ALL `.vue` files across `src/views/` and `src/components/` (replacing with `var(--...)` tokens from `base.css` or `.shadcn-admin-root`).
- Both light mode and dark mode MUST maintain legible contrast and avoid decorative fake-status elements or broken layout under long titles.

## 3. Accessibility Remediation
- Add explicit `aria-label` (or clear visible label) to every icon-only, `✕`, close, clear, and SVG-only `<button>` across all Vue files (specifically closing the 6 missing buttons in `AdminAgentSheet.vue`, `CategoryManager.vue`, `SiteManager.vue`, `NavOmniSearch.vue`, `McpView.vue`, `SkillsView.vue`, plus any others discovered).
- Ensure interactive non-button elements in `NavSidebar.vue`, `PinnedFavorites.vue`, `NavOmniSearch.vue`, and `Admin*` drawers are keyboard operable (`button` or `role="button"` + `tabindex="0"` + Enter/Space), and dialogs expose `role="dialog"` + `aria-modal="true"`.

## 4. Strict `verify-design-tokens.mjs` & `designRules.test.js` Enforcement
- Upgrade `scripts/verify-design-tokens.mjs` into an automated failure gate (`process.exit(1)` on violation):
  - Scan `<style>` blocks of every `.vue` component under `src/views/` and `src/components/` for hardcoded hex color literals (`#[0-9a-fA-F]{3,8}`, skipping `url(data:...)` / CSS variable fallbacks if none needed — target is **0** occurrences).
  - Scan `<template>` blocks of every `.vue` component for buttons lacking accessible text or `aria-label`/`title` (covering `<span class="icon|emoji">`, `✕`/`×` symbols, and inline `<svg>`-only buttons).
- Expand `tests/designRules.test.js` to verify `.dark` parity for new status tokens and invoke/validate the design-token and A11y rules across all components.


# specs/edge-admin-security/spec.md

# Edge APIs, Admin Security & Sync Automation Specification

## 1. Dependency Security Upgrade
- Upgrade `vite` (currently `^5.4.10`) and affected toolchain/transitive dependencies flagged in `docs/security-review-2026-10-02.md` item #9 to compatible stable releases (matching `@vitejs/plugin-vue@^6.0.0` and Node >= 18/22 in CI).
- Refresh `package-lock.json` cleanly and verify `npm run build`, `npm test`, `npm run check:design`, and `npm audit` against official/configured registry behavior.

## 2. Three-Runtime Auth, Session & Lock Screen Parity
- Unify `functions/api/` (Cloudflare Pages), `api/` (Vercel), `cloud-functions/api/` (EdgeOne), and `vite.config.js` local dev middleware:
  - Replace static deterministic `SHA-256(password + ':agent-nav-auth')` and `:mao-nav-auth` legacy salt with **HMAC-SHA256 signed expiring session tokens** (`exp`, `iat`, `ver` tied to optional `ADMIN_TOKEN_VERSION` env) stored in **`HttpOnly; SameSite=Lax; Path=/`** Cookies (`Secure` when HTTPS).
  - Add `/api/logout` across all 3 serverless platforms and dev middleware to clear the auth Cookie (`Max-Age=0`) and invalidate the client session server-side.
  - Implement `/api/verify` (also supporting authenticated `GET` session check), `/api/verify-lock` across all 3 platforms + dev middleware (`LOCK_PASSWORD || ADMIN_PASSWORD`), and remove hardcoded `'local-dev-admin-token'` in `vite.config.js`.
  - Reject missing `ADMIN_PASSWORD` immediately across all protected routes (`verify`, `github`) instead of hashing `'undefined:...'`.
  - Add sliding-window login rate limiting returning HTTP `429` on repeated failures, strict same-origin `Origin` validation on authenticated state-changing endpoints, non-wildcard strict CORS, and `Cache-Control: no-store` on auth/admin API responses.

## 3. Admin `/api/github`, `/api/repository-update` & Dev Middleware Hardening
- Enforce strict server-side repository/branch configuration from environment variables (`GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH`) across `functions/api/github.js`, `api/github.js`, and `cloud-functions/api/github.js`; reject any request attempting to override `owner`, `repo`, or `branch` with HTTP `400`/`403`.
- Enforce normalized path allowlist (`src/mock/user_data/pyiy_agent_nav.js`, `public/logo.png`, `public/sitelogo/*.ico`), workflow allowlist (`sync-repository-catalog.yml`), and binary PNG magic-byte + `<= 2MB` validation on `uploadBinary`. Port `dispatchWorkflow` to `cloud-functions/api/github.js`.
- Harden `/api/repository-update` across all 3 runtimes: restrict queried repos to the catalog allowlist (or explicitly validated catalog targets), add `AbortController` upstream timeouts, and reject `private === true` GitHub API payloads with HTTP `404`.
- Harden `vite.config.js` local dev middleware: resolve paths via `fs.realpathSync` containment checks restricted to project allowlisted data/public paths (blocking `..` and symlink traversal with `403`), check `Origin`, and keep local writes strictly local (disable silent GitHub remote pushes from dev saves).

## 4. Admin Frontend Security, Conflict Guard & Import Validation
- Update `src/apis/useGitHubAPI.js` and `src/views/AdminView.vue` to authenticate via `credentials: 'include'` HttpOnly Cookies + `/api/logout`, keeping 401 session invalidation (`clearAuthToken()` / `clearAuthState()`).
- Fix silent remote overwrite: `AdminView.vue` loads remote baseline data + baseline SHA when connected, and `saveCategoriesToGitHub` compares baseline SHA against remote SHA before/at commit time, surfacing HTTP `409` conflict prompts instead of silently clobbering background updates.
- Harden `src/components/admin/SystemSettings.vue` JSON backup import with strict schema validation (object shape, finite category/site limits, string lengths, `^[a-z0-9-]+$` ID charset, uniqueness, and `https:`/`http:` URL protocol allowlist).
- Replace stale `"189"` / `"8 大垂直方向"` text in `AdminSyncCenter.vue` and `AdminDashboard.vue` with live metrics, and migrate all scoped hex colors & unlabeled `✕` buttons inside `AdminView.vue` and `src/components/admin/*` per `specs/design-a11y/spec.md`.

## 5. Catalog Sync Script Hardening & Behavioral Security Tests
- Upgrade `scripts/sync-repository-catalog.mjs`:
  - Support CLI `--repo <owner/repo>` (single-repo incremental sync) and `--changed-only` (skipping redundant README/release fetches when repo `pushed_at` & catalog record match), preserving full `npm run sync:repositories` mode.
  - Eliminate case-variant duplicate repository keys, enforce `AbortController` timeouts, handle `X-RateLimit-Remaining` and retry/backoff on `403`/`429`/`5xx`, and reject `metadata.private === true`.
- Pin Actions in `.github/workflows/sync-repository-catalog.yml` (`actions/checkout`, `actions/setup-node`) to full immutable commit SHAs.
- Update `tests/adminThemeAndApi.test.js` and create `tests/securityBoundaries.test.js` executing real handler logic with mocked fetch/env/fs to prove 401/403/404/409/429 rejections prior to any GitHub write or filesystem mutation.


# specs/frontend-workbench/spec.md

# Frontend Workbench Specification

## 1. Navigation Home, Favorites, Compare & Detail Consistency
- **Scenario: Compare drawer field rendering & layout clearance**
  - `src/components/nav/CompareDrawer.vue` MUST read `entry.category?.name` for `所属分类` and `entry.catalogInfo?.language` for `技术栈`, and display `stars` when available.
  - Opening `CompareDrawer` MUST reserve bottom clearance or scroll padding so page/footer content is not occluded; exceeding 4 items MUST show non-blocking feedback instead of browser `alert()`.
  - Remove/clear buttons MUST declare explicit `aria-label` attributes.
- **Scenario: Favorites bulk clear & keyboard navigation**
  - Clearing all favorites MUST remove every pinned key without loop-mutation skipping.
  - Favorite cards MUST support keyboard activation (`<button>` or `role="button"` + `tabindex="0"` + Enter/Space).
- **Scenario: Unified catalog helper across directory, cards, and product detail**
  - `src/utils/catalogHelpers.js` MUST provide the single source of truth for `platforms`, `shortDescription`, and capability extraction used by `NavHomeView.vue`, `SiteCard.vue`, `ProductDetailView.vue`, and `GlobalCommandPalette.vue`.
  - When `catalogInfo?.platforms` is empty (`[]`), fall back cleanly to `site.platforms` or `['web']` without breaking `PlatformSupport` rendering.
  - `SiteCard.vue` MUST accept `catalogInfo: null` cleanly without Vue prop warnings, and `DirectoryToolbar.vue` MUST include sorting by GitHub `stars`.
- **Scenario: URL query synchronization & anchor resolution**
  - `NavHomeView.vue` MUST synchronize search query, category, platform, capability, and sort state with route query parameters (`?q=&cat=&plat=&cap=&sort=`), wait for `nextTick` before scrolling on category switch, and align section anchors using `#category-${category.id}`.
  - `ProductDetailView.vue` MUST render `stars`, `topics`, inferred capabilities, a clickable category breadcrumb linking back to the filtered category, a "加入对比" action, and related tools; `isLeaving` MUST not remain stuck if navigation aborts.
- **Scenario: Update history accuracy & error recovery**
  - `UpdateHistoryView.vue` MUST derive category/project totals from `useNavigation()` instead of hardcoded `"7 大分类"` / `149`, handle `/data/update-history.json` fetch errors with a visible retry state, and compute relative days cleanly in local calendar dates without UTC day-boundary skew.

## 2. Unified Search, Pinyin Support & Command Palette
- **Scenario: Exclusive shortcut & command palette rendering**
  - `Cmd+K` / `Ctrl+K` MUST be handled exclusively by `GlobalCommandPalette.vue`; `NavOmniSearch.vue` retains `/` focus shortcut and drops legacy `'away Nav'` brand fallback text and unused props/emits.
  - `GlobalCommandPalette.vue` MUST render HTTPS image icons (`<img>` with clean error/emoji fallback) rather than raw URL text, display a balanced mix of system actions (including `/updates`, `/about`, `/privacy`, `/admin`), Agents, Skills, and MCPs on empty query, and reset `activeIndex` whenever `searchQuery` or `activeFilter` changes.
  - `LockOverlay` state MUST prevent command palette interaction while locked.
- **Scenario: Zero-dependency Pinyin + extended Fuse.js search**
  - `src/utils/pinyinSearch.js` and `src/utils/directorySearch.js` MUST support lightweight zero-dependency Chinese full pinyin and initial-letter matching alongside Fuse.js weighted fuzzy/multi-term search (`includeMatches: true`, populating `matchedField` for `SiteCard` match badges) and direct platform filtering.
  - `tests/directorySearch.test.js` MUST cover pinyin matching, initial letters, multi-term queries, platform filtering, empty/no-match queries, and ranking precedence.

## 3. Skills/MCP Workbench & Catalog Enrichment
- **Scenario: Skills & MCP feature completion and deep-linking**
  - `SkillsView.vue` MUST unify CLI fallback to `npx skills add <name>`, generate domain tabs dynamically from `skillCategories`, add host ecosystem filter pills (`Antigravity`, `Claude Code`, `Codex`, `Cursor`), render `triggers` metadata, support `?skill=`/`?id=` deep-link selection from `GlobalCommandPalette`, and provide `role="dialog"` + keyboard navigation in the detail drawer.
  - `McpView.vue` MUST wrap all client configs consistently under `{ mcpServers: ... }` (including `configs.claude` in `src/mock/skills_and_mcp_seeds.js`), index tool/config keywords in search, display non-misleading protocol/status UI, and support `?mcp=`/`?id=` deep-link selection.
- **Scenario: Deduplication and 210+ char enrichment for all 11 thin entries**
  - `src/mock/user_data/pyiy_agent_nav.js` MUST deduplicate repeated `orbital` and `pi-desktop` entries.
  - All 11 entries previously below 210 characters (`pingdotgg/t3code`, `capybara-zy/xiaoye-ai`, `vladelaina/vlaina`, plus the 8 tools in `category-1784791842398`) MUST receive grounded, accurate Chinese descriptions and feature lists bringing every item cleanly to >= 210 body characters without fabricating false capabilities.


# specs/seo-geo-discovery/spec.md

# SEO, GEO, AMP & Agent Discovery Specification

## 1. Static Generator Security, Escaping & Index Consistency
- Refactor `scripts/generate-seo-assets.mjs`:
  - Escape `<` as `\u003c` across ALL JSON-LD `<script type="application/ld+json">` injections in both canonical HTML (`buildHead`) and AMP (`renderAmpPage`) outputs.
  - Validate category/site IDs (`^[a-z0-9-]+$` / safe path segments), enforce canonical URL `http:`/`https:` protocol allowlists, and verify all generated output paths resolve strictly inside `dist/`.
  - Guarantee duplicate product entries never collide silently in output generation or emit duplicate `sitemap.xml` URLs.
  - Align static prerendered section IDs (`id="category-${category.id}"`) with `NavHomeView.vue` hydrated DOM anchors and `llms.txt` category links.
  - Keep canonical HTML `noindex` and AMP `noindex` logic strictly identical; ensure all 11 previously thin entries now exceed `THIN_CONTENT_THRESHOLD` (210 chars) cleanly and appear in `dist/sitemap.xml` and indexable AMP pages with 0 unintended thin pages.

## 2. Dynamic `llms.txt`, `llms-full.txt` & `.well-known/*` Sync
- Generate `dist/llms.txt` (and sync `public/llms.txt`), `dist/llms-full.txt` / `public/llms-full.txt`, `public/.well-known/agent-skills/index.json`, `public/.well-known/mcp/server-card.json`, and `public/.well-known/api-catalog` dynamically during build from live `pyiy_agent_nav.js`, `repository-catalog.json`, and `skills_and_mcp_seeds.js`:
  - Fix stale `"200+"` counts, broken `#cat-*` anchors, and missing category entries (`closed-source-agents`) in `llms.txt`.
  - Populate real skill entries (`id`, `name`, `category`, `install`, `description`, `triggers`) inside `.well-known/agent-skills/index.json` and real MCP server/tool capabilities inside `.well-known/mcp/server-card.json` while keeping root test fields (`name: "agent-nav-skills"`, `name: "agent-nav-catalog"`) intact.
  - Keep `.well-known/api-catalog` clean and accurate (including linkset/endpoint metadata).

## 3. Edge Security Headers (`public/_headers`) & Expanded Verification
- Harden `public/_headers`:
  - Add dedicated `/admin` and `/admin/*` header rules enforcing `X-Frame-Options: DENY`, `Content-Security-Policy` with `frame-ancestors 'none'`, and `Cache-Control: no-store`.
  - Keep `/*` global security headers (`HSTS`, `nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, hardened CSP compatible with Vue/Vite & AMP) and `.well-known/*` content-type/CORS rules cleanly tested.
- Expand `tests/geoOptimization.test.js` & `tests/ampValidator.test.js`:
  - Verify JSON-LD `<` script-context escaping holds against malicious `<\/script>` inputs across HTML & AMP builders.
  - Verify `llms.txt` links resolve to real `#category-*` sections in `dist/index.html`, verify `.well-known/*` contains dynamic entries matching `skills_and_mcp_seeds.js`, verify zero duplicate URLs and zero unintended `noindex` product pages in `dist/sitemap.xml`, and verify `/admin` `_headers` hardening.
  - Handle AMP validation thoroughly across home, updates, and multiple product pages (and surface offline network failures explicitly rather than skipping silently).
- After Wave 1 merges, refresh any updated `public/data/repository-catalog.json` entries cleanly via `--repo` / targeted sync and run full `npm run build` so `dist/`, `public/llms*`, and `public/.well-known/*` match the final repo state.
