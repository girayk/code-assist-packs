# Voj-Aswwin/DecisionTool

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Voj-Aswwin/DecisionTool](https://github.com/Voj-Aswwin/DecisionTool), "This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app)." |
| Commit | [`26ad9ca`](https://github.com/Voj-Aswwin/DecisionTool/tree/26ad9ca81dca5ff08fdf36b420709e2b92f932e4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 35 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `date-fns`, `next`, `react`, `react-dom`, `react-hook-form`, `tailwindcss`, `zod`, `zustand`, so their rules did not run.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@excalidraw/excalidraw`, `@google/generative-ai`, `@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@tailwindcss/nesting`, `@tailwindcss/postcss7-compat`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `framer-motion`, `lucide-react`, `next-themes`, `postcss`, `postcss-flexbugs-fixes`, `postcss-import`, `postcss-nesting`, `postcss-preset-env`, `reactflow`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Voj-Aswwin/DecisionTool.git
cd DecisionTool
git checkout 26ad9ca81dca5ff08fdf36b420709e2b92f932e4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
