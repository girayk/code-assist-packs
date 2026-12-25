# GBeurier/nirs4all-studio

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [GBeurier/nirs4all-studio](https://github.com/GBeurier/nirs4all-studio), "Unified NIRS analysis desktop application" |
| Commit | [`82a5338`](https://github.com/GBeurier/nirs4all-studio/tree/82a5338f6d8e63b1c0097c3fa72b2b4f506e43bd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,312 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@tanstack/react-query`, `date-fns`, `i18next`, `react`, `react-dom`, `react-hook-form`, `react-i18next`, `tailwindcss`, `vite`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 70 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@eslint/js`, `@fontsource/inter`, `@fontsource/jetbrains-mono`, `@hookform/resolvers`, `@playwright/test`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@react-three/drei`, `@react-three/fiber`, `@sentry/electron`, `@sentry/react`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `@vitejs/plugin-react-swc`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `concurrently`, `cross-env`, `electron`, `electron-builder`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `framer-motion`, `globals`, `i18next-browser-languagedetector`, `i18next-http-backend`, `jsdom`, `lucide-react`, `postcss`, `react-resizable-panels`, `react-router-dom`, `recharts`, `regl`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `three`, `typescript`, `typescript-eslint`, `vite-plugin-electron`, `vite-plugin-electron-renderer`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/GBeurier/nirs4all-studio.git
cd nirs4all-studio
git checkout 82a5338f6d8e63b1c0097c3fa72b2b4f506e43bd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
