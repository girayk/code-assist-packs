# 0xDxTz/WhatsMulti

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [0xDxTz/WhatsMulti](https://github.com/0xDxTz/WhatsMulti), "Multi-session WhatsApp orchestration for Node.js, built on Baileys" |
| Commit | [`8c027c0`](https://github.com/0xDxTz/WhatsMulti/tree/8c027c0015d54a022189ac7cc54e217fc64506a6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 121 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `drizzle-orm`, `hono`, `ioredis`, `pino`, `vitest`, so their rules did not run.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@eslint/js`, `@hono/node-server`, `@types/better-sqlite3`, `@types/node`, `@types/qrcode`, `@vitest/coverage-v8`, `@whiskeysockets/baileys`, `ajv`, `better-sqlite3`, `eslint`, `globals`, `mongodb`, `prettier`, `publint`, `qrcode`, `tsx`, `typedoc`, `typescript`, `typescript-eslint`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/0xDxTz/WhatsMulti.git
cd WhatsMulti
git checkout 8c027c0015d54a022189ac7cc54e217fc64506a6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
