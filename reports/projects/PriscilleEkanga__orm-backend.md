# PriscilleEkanga/orm-backend

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [PriscilleEkanga/orm-backend](https://github.com/PriscilleEkanga/orm-backend) |
| Commit | [`d2dde82`](https://github.com/PriscilleEkanga/orm-backend/tree/d2dde82c7c851981aac1d832fe10e0434e2ee31b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `hono`, `valibot`, `zod`, so their rules did not run.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ag-ui/core`, `@hono/mcp`, `@modelcontextprotocol/sdk`, `@tanstack/ai`, `@tanstack/ai-mcp`, `@tanstack/ai-openai`, `@types/bun`, `@valibot/to-json-schema`, `eventsource-parser`, `oxfmt`, `oxlint`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/PriscilleEkanga/orm-backend.git
cd orm-backend
git checkout d2dde82c7c851981aac1d832fe10e0434e2ee31b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
