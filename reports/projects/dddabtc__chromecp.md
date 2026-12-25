# dddabtc/chromecp

The scan reported no problems. 5 of the 10 checks stayed open.

| | |
|---|---|
| Project | [dddabtc/chromecp](https://github.com/dddabtc/chromecp), "Chrome MCP Server - Standalone version of mcp-chrome-bridge by hangye" |
| Commit | [`18ca5f2`](https://github.com/dddabtc/chromecp/tree/18ca5f2fb70839509d1d7c61dc0a3a2759013567) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 415 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 10 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **10** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dddabtc__chromecp.csv](dddabtc__chromecp.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [dist/server.js:17](https://github.com/dddabtc/chromecp/blob/18ca5f2fb70839509d1d7c61dc0a3a2759013567/dist/server.js#L17) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [dist/server.js:22](https://github.com/dddabtc/chromecp/blob/18ca5f2fb70839509d1d7c61dc0a3a2759013567/dist/server.js#L22) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-016` | [dist/server.js:17](https://github.com/dddabtc/chromecp/blob/18ca5f2fb70839509d1d7c61dc0a3a2759013567/dist/server.js#L17) | Cannot verify fastify#default bodyLimit |
| 4 | `FASTIFY-016` | [dist/server.js:22](https://github.com/dddabtc/chromecp/blob/18ca5f2fb70839509d1d7c61dc0a3a2759013567/dist/server.js#L22) | Cannot verify fastify#default bodyLimit |
| 5 | `FASTIFY-021` | [dist/server.js:17](https://github.com/dddabtc/chromecp/blob/18ca5f2fb70839509d1d7c61dc0a3a2759013567/dist/server.js#L17) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.7.4 | 0 | 1 | 5 | 4 |
| `drizzle-orm` | 0.38.4 | 0 | 0 | 0 | 0 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1** | **5** | **4** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.38.4 (rules cover 0.x), `pino` 9.14.0 (rules cover 10.x), `zod` 3.25.76 (rules cover 4.x).
- **Version not found.** The lock file does not show a usable version of `date-fns`, `drizzle-orm`, `fastify`, `pino`, `supertest`, `tailwindcss`, `vitest`, `vue`, `zod`, so their rules did not run.
- **No rule pack.** 47 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/claude-agent-sdk`, `@fastify/cors`, `@iconify-json/lucide`, `@jest/globals`, `@modelcontextprotocol/sdk`, `@tailwindcss/vite`, `@types/better-sqlite3`, `@types/chrome`, `@types/jest`, `@types/node`, `@types/node-fetch`, `@types/supertest`, `@typescript-eslint/parser`, `@vue-flow/background`, `@vue-flow/controls`, `@vue-flow/core`, `@vue-flow/minimap`, `@wxt-dev/module-vue`, `@xenova/transformers`, `better-sqlite3`, `chalk`, `chrome-devtools-frontend`, `commander`, `cross-env`, `dotenv`, `elkjs`, `fake-indexeddb`, `gifenc`, `hnswlib-wasm-static`, `husky`, `is-admin`, `jest`, `jsdom`, `lint-staged`, `markstream-vue`, `node-fetch`, `nodemon`, `pino-pretty`, `rimraf`, `ts-jest`, `ts-node`, `unplugin-icons`, `unplugin-vue-components`, `uuid`, `vite-plugin-static-copy`, `vue-tsc`, `wxt`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dddabtc/chromecp.git
cd chromecp
git checkout 18ca5f2fb70839509d1d7c61dc0a3a2759013567
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
