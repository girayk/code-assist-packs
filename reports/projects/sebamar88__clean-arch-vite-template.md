# sebamar88/clean-arch-vite-template

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [sebamar88/clean-arch-vite-template](https://github.com/sebamar88/clean-arch-vite-template) |
| Commit | [`5d77109`](https://github.com/sebamar88/clean-arch-vite-template/tree/5d771092c12be2d92db574349bca5d2761e9d807) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 49 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@tanstack/react-form`, `@tanstack/react-query`, `@tanstack/react-router`, `@testing-library/react`, `@vitejs/plugin-react`, `react`, `react-dom`, `tailwindcss`, `vite`, `vitest`, `zod`, `zustand`, so their rules did not run.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@biomejs/biome`, `@radix-ui/react-slot`, `@rolldown/plugin-babel`, `@tailwindcss/postcss`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@testing-library/jest-dom`, `@types/babel__core`, `@types/node`, `@types/react`, `@types/react-dom`, `babel-plugin-react-compiler`, `bytekit`, `class-variance-authority`, `clsx`, `husky`, `intlayer`, `jsdom`, `lucide-react`, `react-intlayer`, `shadcn`, `tailwind-merge`, `tw-animate-css`, `typescript`, `vite-intlayer`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sebamar88/clean-arch-vite-template.git
cd clean-arch-vite-template
git checkout 5d771092c12be2d92db574349bca5d2761e9d807
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
