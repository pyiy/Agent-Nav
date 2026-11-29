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
