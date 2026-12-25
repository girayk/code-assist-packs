# julianmaggio/mantou

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [julianmaggio/mantou](https://github.com/julianmaggio/mantou), "Full-stack Bun + ElysiaJS + Vite + React boilerplate with CLI scaffolding and framework updater." |
| Commit | [`15a1f0f`](https://github.com/julianmaggio/mantou/tree/15a1f0fcf406d5e0e46a1aaf4b426b9bb8e1f682) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 57 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `elysia`, `react`, `react-dom`, `react-router`, `vite`, so their rules did not run.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clack/prompts`, `@elysia/openapi`, `@elysiajs/cors`, `@elysiajs/eden`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `oxfmt`, `oxlint`, `sass`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/julianmaggio/mantou.git
cd mantou
git checkout 15a1f0fcf406d5e0e46a1aaf4b426b9bb8e1f682
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
