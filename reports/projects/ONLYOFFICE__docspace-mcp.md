# ONLYOFFICE/docspace-mcp

The scan reported no problems. 20 of the 595 checks stayed open.

| | |
|---|---|
| Project | [ONLYOFFICE/docspace-mcp](https://github.com/ONLYOFFICE/docspace-mcp), "ONLYOFFICE Apps Model Context Protocol Server" |
| Commit | [`c5dae62`](https://github.com/ONLYOFFICE/docspace-mcp/tree/c5dae62202b97e1326b1589b99d4b304bca1b5e7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 109 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 595 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 568 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **595** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ONLYOFFICE__docspace-mcp.csv](ONLYOFFICE__docspace-mcp.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [lib/util/express/cors.ts:44](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/util/express/cors.ts#L44) | Cannot verify cors#default origin |
| 2 | `CORS-003` | [lib/util/express/cors.ts:44](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/util/express/cors.ts#L44) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 3 | `EXPRESS-005` | [app/main.ts:700](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/app/main.ts#L700) | A condition decides whether express#default runs |
| 4 | `EXPRESS-005` | [app/main.ts:704](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/app/main.ts#L704) | A condition decides whether express#default runs |
| 5 | `EXPRESS-005` | [app/main.ts:708](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/app/main.ts#L708) | A condition decides whether express#default runs |
| 6 | `EXPRESS-010` | [app/main.ts:690](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/app/main.ts#L690) | A condition decides whether express#default runs |
| 7 | `EXPRESS-011` | [app/main.ts:690](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/app/main.ts#L690) | A condition decides whether express#default runs |
| 8 | `EXPRESS-022` | [app/main.ts:712](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/app/main.ts#L712) | A condition decides whether express#default runs |
| 9 | `EXPRESS-022` | [lib/mcp/sse-server.ts:154](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/mcp/sse-server.ts#L154) | Unresolved argument of express#default.Router |
| 10 | `EXPRESS-022` | [lib/mcp/sse-server.ts:172](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/mcp/sse-server.ts#L172) | Unresolved argument of express#default.Router |
| 11 | `EXPRESS-022` | [lib/mcp/streamable-server.ts:167](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/mcp/streamable-server.ts#L167) | Unresolved argument of express#default.Router |
| 12 | `EXPRESS-022` | [lib/mcp/streamable-server.ts:168](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/mcp/streamable-server.ts#L168) | Unresolved argument of express#default.Router |
| 13 | `EXPRESS-022` | [lib/mcp/streamable-server.ts:169](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/mcp/streamable-server.ts#L169) | Unresolved argument of express#default.Router |
| 14 | `EXPRESS-022` | [lib/oauth/server.ts:297](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/oauth/server.ts#L297) | Unresolved argument of express#default.Router |
| 15 | `EXPRESS-022` | [lib/oauth/server.ts:317](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/oauth/server.ts#L317) | Unresolved argument of express#default.Router |
| 16 | `ZOD-015` | [lib/mcp/server.ts:79](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/mcp/server.ts#L79) | Unresolved argument of zod#union |
| 17 | `ZOD-015` | [lib/mcp/server.ts:85](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/mcp/server.ts#L85) | Unresolved argument of zod#union |
| 18 | `ZOD-015` | [lib/util/zod.ts:27](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/util/zod.ts#L27) | Unresolved argument of zod#union |
| 19 | `ZOD-027` | [lib/config/settings.ts:52](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/config/settings.ts#L52) | A condition decides whether zod#object runs |
| 20 | `ZOD-027` | [lib/config/settings.ts:80](https://github.com/ONLYOFFICE/docspace-mcp/blob/c5dae62202b97e1326b1589b99d4b304bca1b5e7/lib/config/settings.ts#L80) | A condition decides whether zod#object runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 552 | 5 | 0 |
| `express` | 5.3.0 | 0 | 14 | 13 | 7 |
| `cors` | 2.8.6 | 0 | 1 | 2 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **568** | **20** | **7** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 8 | 3 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 3 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 1 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 1 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 4 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 8 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 34 | 3 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 86 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 60 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 365 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/mcpb`, `@eslint/js`, `@modelcontextprotocol/inspector`, `@modelcontextprotocol/sdk`, `@stylistic/eslint-plugin`, `@types/content-type`, `@types/cors`, `@types/express`, `@types/express-serve-static-core`, `@types/jsonwebtoken`, `@types/logfmt`, `@types/node`, `@types/web`, `ajv`, `ajv-formats`, `content-type`, `esbuild`, `eslint`, `eslint-plugin-import-x`, `express-rate-limit`, `logfmt`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ONLYOFFICE/docspace-mcp.git
cd docspace-mcp
git checkout c5dae62202b97e1326b1589b99d4b304bca1b5e7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
