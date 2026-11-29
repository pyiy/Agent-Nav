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
