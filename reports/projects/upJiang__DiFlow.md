# upJiang/DiFlow

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [upJiang/DiFlow](https://github.com/upJiang/DiFlow) |
| Commit | [`5139356`](https://github.com/upJiang/DiFlow/tree/513935600141f668a29a2cf4c28f34034108e2cd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 61 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `cookie-parser`, `cors`, `jsonwebtoken`, `multer`, `next`, `next-auth`, `openai`, `react`, `react-dom`, `tailwindcss`, `zod`, so their rules did not run.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@langchain/community`, `@langchain/core`, `@langchain/openai`, `@langchain/textsplitters`, `@next-auth/prisma-adapter`, `@playwright/test`, `@tailwindcss/typography`, `@types/bcryptjs`, `@types/cookie-parser`, `@types/cors`, `@types/jsonwebtoken`, `@types/markdown-it`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@types/styled-components`, `autoprefixer`, `bcryptjs`, `clsx`, `eslint`, `eslint-config-next`, `highlight.js`, `langchain`, `markdown-it`, `markdown-it-code-copy`, `markdown-it-highlightjs`, `postcss`, `prisma`, `react-is`, `react-markdown`, `react-syntax-highlighter`, `rehype-highlight`, `rehype-raw`, `remark-gfm`, `sass`, `styled-components`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/upJiang/DiFlow.git
cd DiFlow
git checkout 513935600141f668a29a2cf4c28f34034108e2cd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
