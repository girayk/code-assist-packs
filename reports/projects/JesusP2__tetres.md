# JesusP2/tetres

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [JesusP2/tetres](https://github.com/JesusP2/tetres), "A template for building a React application with Vite, Hono, and Cloudflare Workers" |
| Commit | [`06e1152`](https://github.com/JesusP2/tetres/tree/06e1152c260128442856155358682fdb24bc240f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 163 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@tanstack/react-router`, `@vitejs/plugin-react`, `ai`, `better-auth`, `date-fns`, `drizzle-orm`, `hono`, `openai`, `react`, `react-dom`, `react-hook-form`, `resend`, `tailwindcss`, `vite`, `zod`, so their rules did not run.
- **No rule pack.** 113 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/vite-plugin`, `@daveyplate/better-auth-instantdb`, `@daveyplate/better-auth-ui`, `@eslint/js`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@hono-rate-limiter/cloudflare`, `@hono/vite-dev-server`, `@hono/zod-validator`, `@hookform/resolvers`, `@icons-pack/react-simple-icons`, `@instantdb/admin`, `@instantdb/core`, `@instantdb/react`, `@mdit/plugin-katex`, `@olets/markdown-it-wrapperless-fence-rule`, `@openrouter/ai-sdk-provider`, `@polar-sh/better-auth`, `@polar-sh/sdk`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@radix-ui/react-use-controllable-state`, `@radix-ui/react-visually-hidden`, `@rocicorp/zero`, `@shikijs/markdown-it`, `@shikijs/transformers`, `@tabler/icons-react`, `@tailwindcss/vite`, `@tanstack/router-devtools`, `@tanstack/router-plugin`, `@trivago/prettier-plugin-sort-imports`, `@types/jsesc`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/recordrtc`, `@uploadthing/react`, `@upstash/ratelimit`, `@vite-pwa/assets-generator`, `babel-plugin-react-compiler`, `better-sqlite3`, `class-variance-authority`, `clsx`, `cmdk`, `depcheck`, `embla-carousel-react`, `eslint`, `eslint-plugin-react-compiler`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `hono-rate-limiter`, `input-otp`, `lucide-react`, `markdown-it-async`, `miniflare`, `motion`, `postcss`, `prettier`, `prettier-plugin-packagejson`, `prettier-plugin-tailwindcss`, `react-day-picker`, `react-markdown`, `react-resizable-panels`, `react-scan`, `recharts`, `recordrtc`, `remark`, `remark-gfm`, `remark-html`, `remark-sugar-high`, `remeda`, `shiki`, `sonner`, `sugar-high`, `superjson`, `tailwind-merge`, `tm-themes`, `tw-animate-css`, `typescript`, `typescript-eslint`, `ulidx`, `uploadthing`, `use-stick-to-bottom`, `vaul`, `vite-plugin-html`, `vite-plugin-pwa`, `vite-tsconfig-paths`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JesusP2/tetres.git
cd tetres
git checkout 06e1152c260128442856155358682fdb24bc240f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
