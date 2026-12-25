# LeoMartinDev/voy

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [LeoMartinDev/voy](https://github.com/LeoMartinDev/voy) |
| Commit | [`cf007bd`](https://github.com/LeoMartinDev/voy/tree/cf007bd0ac10dacfba04acbbd48617e7f4eded90) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 189 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@tanstack/react-form`, `@tanstack/react-query`, `@tanstack/react-router`, `@testing-library/react`, `@vitejs/plugin-react`, `better-auth`, `drizzle-orm`, `i18next`, `pino`, `react`, `react-dom`, `react-i18next`, `tailwindcss`, `vite`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@stepperize/react`, `@tailwindcss/vite`, `@tanstack/devtools-event-client`, `@tanstack/devtools-vite`, `@tanstack/react-devtools`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tanstack/react-store`, `@tanstack/react-virtual`, `@tanstack/router-plugin`, `@tanstack/store`, `@tanstack/zod-adapter`, `@testing-library/dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `dotenv`, `drizzle-kit`, `drizzle-seed`, `highlight.js`, `husky`, `i18next-browser-languagedetector`, `jsdom`, `lru-cache`, `lucide-react`, `nitro`, `pino-pretty`, `radix-ui`, `react-markdown`, `remark-gfm`, `sonner`, `streamdown`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `vite-tsconfig-paths`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LeoMartinDev/voy.git
cd voy
git checkout cf007bd0ac10dacfba04acbbd48617e7f4eded90
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
