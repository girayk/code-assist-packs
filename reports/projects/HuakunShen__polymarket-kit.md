# HuakunShen/polymarket-kit

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [HuakunShen/polymarket-kit](https://github.com/HuakunShen/polymarket-kit) |
| Commit | [`6f19422`](https://github.com/HuakunShen/polymarket-kit/tree/6f194224682bb425e70f906dfb0937305f1cf108) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 44 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `elysia`, `hono`, `zod`, so their rules did not run.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@cloudflare/containers`, `@elysiajs/cors`, `@elysiajs/eden`, `@elysiajs/openapi`, `@elysiajs/swagger`, `@ethersproject/wallet`, `@modelcontextprotocol/sdk`, `@polymarket/builder-signing-sdk`, `@polymarket/clob-client`, `@polymarket/clob-client-v2`, `@sinclair/typebox`, `@types/bun`, `@types/ws`, `effect`, `https-proxy-agent`, `lru-cache`, `tslib`, `undici`, `wrangler`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HuakunShen/polymarket-kit.git
cd polymarket-kit
git checkout 6f194224682bb425e70f906dfb0937305f1cf108
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
