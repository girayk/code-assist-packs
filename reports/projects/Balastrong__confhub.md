# Balastrong/confhub

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Balastrong/confhub](https://github.com/Balastrong/confhub) |
| Commit | [`090b043`](https://github.com/Balastrong/confhub/tree/090b043d2d51b6f9415db9df03191722d45713ee) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 135 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@tanstack/react-form`, `@tanstack/react-query`, `@tanstack/react-router`, `@vitejs/plugin-react`, `better-auth`, `date-fns`, `drizzle-orm`, `i18next`, `openai`, `pg`, `react`, `react-dom`, `react-i18next`, `tailwindcss`, `vite`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@netlify/vite-plugin-tanstack-start`, `@radix-ui/react-accordion`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@tailwindcss/postcss`, `@tanstack/react-router-devtools`, `@tanstack/react-router-with-query`, `@tanstack/react-start`, `@tanstack/router-core`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `dotenv`, `drizzle-kit`, `drizzle-zod`, `i18next-browser-languagedetector`, `lucide-react`, `postcss`, `postgres`, `react-day-picker`, `react-error-boundary`, `sitemap`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `tanstack-router-sitemap`, `tsx`, `typescript`, `vite-tsconfig-paths`, `zod-validation-error`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Balastrong/confhub.git
cd confhub
git checkout 090b043d2d51b6f9415db9df03191722d45713ee
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
