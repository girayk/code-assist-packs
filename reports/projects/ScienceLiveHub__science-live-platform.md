# ScienceLiveHub/science-live-platform

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [ScienceLiveHub/science-live-platform](https://github.com/ScienceLiveHub/science-live-platform) |
| Commit | [`c8ef128`](https://github.com/ScienceLiveHub/science-live-platform/tree/c8ef128a259454015bca24f323725b761184060a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 353 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@tanstack/react-form`, `@vitejs/plugin-react`, `better-auth`, `date-fns`, `drizzle-orm`, `hono`, `playwright`, `react`, `react-dom`, `react-hook-form`, `resend`, `tailwindcss`, `vite`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 113 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/drizzle-adapter`, `@captchafox/react`, `@cloudflare/vite-plugin`, `@daveyplate/better-auth-ui`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@eslint/js`, `@hono/vite-dev-server`, `@hookform/resolvers`, `@icons-pack/react-simple-icons`, `@marsidev/react-turnstile`, `@nanopub/nanopub-js`, `@radix-ui/react-accordion`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@tanstack/ai`, `@tanstack/ai-anthropic`, `@tanstack/ai-ollama`, `@tanstack/ai-openai`, `@tanstack/ai-openrouter`, `@tanstack/form-core`, `@terraformer/wkt`, `@trivago/prettier-plugin-sort-imports`, `@types/chai`, `@types/geojson`, `@types/leaflet`, `@types/leaflet-draw`, `@types/leaflet.markercluster`, `@types/mocha`, `@types/n3`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/showdown`, `@uiw/react-textarea-code-editor`, `@vitest/browser-playwright`, `@zotero-plugin/eslint-config`, `bun`, `chai`, `class-variance-authority`, `clsx`, `cmdk`, `date-fns-tz`, `dayjs`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-plugin-jsonc`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `gatsby`, `gatsby-plugin-postcss`, `globals`, `html-react-parser`, `input-otp`, `jsdom`, `ky`, `leaflet`, `leaflet-draw`, `leaflet.fullscreen`, `leaflet.markercluster`, `lit-html`, `lucide-react`, `marked`, `marked-gfm-heading-id`, `mocha`, `n3`, `next-themes`, `postcss`, `postgres`, `prettier`, `prettier-plugin-organize-imports`, `radix-ui`, `react-day-picker`, `react-error-boundary`, `react-error-overlay`, `react-leaflet`, `react-leaflet-markercluster`, `react-router-dom`, `rehype-prism-plus`, `showdown`, `smol-toml`, `sonner`, `swr`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `typescript-eslint`, `vitest-browser-react`, `wrangler`, `zotero-plugin-scaffold`, `zotero-plugin-toolkit`, `zotero-types`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ScienceLiveHub/science-live-platform.git
cd science-live-platform
git checkout c8ef128a259454015bca24f323725b761184060a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
