# 0dd431c8/groundwork

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [0dd431c8/groundwork](https://github.com/0dd431c8/groundwork) |
| Commit | [`5f2c858`](https://github.com/0dd431c8/groundwork/tree/5f2c85853cf24636a1abb3da5de434f40a8620e1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 79 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@tanstack/react-form`, `@tanstack/react-query`, `@tanstack/react-router`, `@testing-library/react`, `@testing-library/user-event`, `@vitejs/plugin-react`, `react`, `react-dom`, `tailwindcss`, `vite`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@fontsource-variable/noto-sans`, `@fontsource-variable/playfair-display`, `@tailwindcss/vite`, `@tanstack/eslint-plugin-query`, `@tanstack/eslint-plugin-router`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/router-plugin`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/bun`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `@vitest/ui`, `class-variance-authority`, `clsx`, `eslint-plugin-jest-dom`, `eslint-plugin-testing-library`, `jotai`, `jscpd`, `jsdom`, `lucide-react`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `shadcn`, `sharp`, `sonner`, `svgo`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/0dd431c8/groundwork.git
cd groundwork
git checkout 5f2c85853cf24636a1abb3da5de434f40a8620e1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
