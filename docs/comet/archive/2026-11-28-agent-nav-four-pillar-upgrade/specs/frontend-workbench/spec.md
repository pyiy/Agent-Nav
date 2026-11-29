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
