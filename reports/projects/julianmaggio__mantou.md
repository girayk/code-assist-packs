# julianmaggio/mantou

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [julianmaggio/mantou](https://github.com/julianmaggio/mantou), "Full-stack Bun + ElysiaJS + Vite + React boilerplate with CLI scaffolding and framework updater." |
| Commit | [`15a1f0f`](https://github.com/julianmaggio/mantou/tree/15a1f0fcf406d5e0e46a1aaf4b426b9bb8e1f682) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 57 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `elysia`, `react`, `react-dom`, `react-router`, `vite`, so their rules did not run.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clack/prompts`, `@elysia/openapi`, `@elysiajs/cors`, `@elysiajs/eden`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `oxfmt`, `oxlint`, `sass`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/julianmaggio/mantou.git
cd mantou
git checkout 15a1f0fcf406d5e0e46a1aaf4b426b9bb8e1f682
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
