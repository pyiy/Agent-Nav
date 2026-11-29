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
