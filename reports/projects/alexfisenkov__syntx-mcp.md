# alexfisenkov/syntx-mcp

The scan reported no problems. 19 of the 9,553 checks stayed open.

| | |
|---|---|
| Project | [alexfisenkov/syntx-mcp](https://github.com/alexfisenkov/syntx-mcp), "Extensible MCP integration for the owner-authorized SYNTX AI catalog, per-user linking, account reads, and generation workflows." |
| Commit | [`ff3b562`](https://github.com/alexfisenkov/syntx-mcp/tree/ff3b5626450697810653c058e0e86ec237211304) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,934 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9,553 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 9,531 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **9,553** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [alexfisenkov__syntx-mcp.csv.gz](alexfisenkov__syntx-mcp.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/transports/https-owner.ts:140](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/transports/https-owner.ts#L140) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-007` | [src/transports/https-owner.ts:71](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/transports/https-owner.ts#L71) | A condition decides whether express#default.Router runs |
| 3 | `EXPRESS-007` | [src/transports/https-owner.ts:109](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/transports/https-owner.ts#L109) | A condition decides whether express#default.Router runs |
| 4 | `EXPRESS-007` | [src/transports/https-owner.ts:136](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/transports/https-owner.ts#L136) | A condition decides whether express#default.Router runs |
| 5 | `EXPRESS-013` | [src/transports/https-owner.ts:71](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/transports/https-owner.ts#L71) | A condition decides whether express#default.Router runs |
| 6 | `EXPRESS-022` | [src/transports/https-owner.ts:117](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/transports/https-owner.ts#L117) | Unresolved argument of express#default.Router |
| 7 | `ZOD-016` | [src/mcp/owner-grok-t2i-image-tools.ts:81](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/mcp/owner-grok-t2i-image-tools.ts#L81) | Unresolved argument of zod/v4#z.union |
| 8 | `ZOD-016` | [src/mcp/owner-ideogram-image-tools.ts:159](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/mcp/owner-ideogram-image-tools.ts#L159) | Unresolved argument of zod/v4#z.union |
| 9 | `ZOD-016` | [src/mcp/owner-ideogram-image-tools.ts:189](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/mcp/owner-ideogram-image-tools.ts#L189) | Unresolved argument of zod/v4#z.union |
| 10 | `ZOD-018` | [src/mcp/owner-kling-keyframes-generation-tools.ts:29](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/mcp/owner-kling-keyframes-generation-tools.ts#L29) | A condition decides whether zod/v4#z.tuple runs |
| 11 | `ZOD-018` | [src/mcp/owner-kling-keyframes-generation-tools.ts:29](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/mcp/owner-kling-keyframes-generation-tools.ts#L29) | A condition decides whether zod/v4#z.tuple runs |
| 12 | `ZOD-018` | [src/mcp/owner-wan27-r2v-reference-tools.ts:243](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/mcp/owner-wan27-r2v-reference-tools.ts#L243) | A condition decides whether zod/v4#z.tuple runs |
| 13 | `ZOD-028` | [src/catalog/normalized-settings-parser-generic-form-vocabulary.ts:265](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/catalog/normalized-settings-parser-generic-form-vocabulary.ts#L265) | Unresolved argument of zod/v4#z.object |
| 14 | `ZOD-028` | [src/mcp/advertised-input-schema.ts:35](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/mcp/advertised-input-schema.ts#L35) | Unresolved argument of zod/v4#z.object |
| 15 | `ZOD-028` | [src/mcp/owner-ideogram-image-tools.ts:508](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/mcp/owner-ideogram-image-tools.ts#L508) | Unresolved argument of zod/v4#z.object |
| 16 | `ZOD-028` | [src/mcp/owner-kling-keyframes-generation-tools.ts:31](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/mcp/owner-kling-keyframes-generation-tools.ts#L31) | A condition decides whether zod/v4#z.object runs |
| 17 | `ZOD-028` | [src/mcp/owner-seedream-image-tools.ts:266](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/mcp/owner-seedream-image-tools.ts#L266) | A condition decides whether zod/v4#z.object runs |
| 18 | `ZOD-028` | [src/mcp/owner-seedream-image-tools.ts:267](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/mcp/owner-seedream-image-tools.ts#L267) | A condition decides whether zod/v4#z.object runs |
| 19 | `ZOD-028` | [src/mcp/owner-wan27-r2v-reference-tools.ts:247](https://github.com/alexfisenkov/syntx-mcp/blob/ff3b5626450697810653c058e0e86ec237211304/src/mcp/owner-wan27-r2v-reference-tools.ts#L247) | Unresolved argument of zod/v4#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 9,513 | 13 | 1 |
| `express` | 5.2.1 | 0 | 18 | 6 | 2 |
| **Total** | | **0** | **9,531** | **19** | **3** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 5 | 3 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 1 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 3 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 5 | 1 | 0 |
| [`ZOD-004`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 125 | 0 | 1 |
| [`ZOD-014`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 6 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-016`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 164 | 3 | 0 |
| [`ZOD-018`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 159 | 3 | 0 |
| [`ZOD-020`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 21 | 0 | 0 |
| [`ZOD-022`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 21 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 11 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2,302 | 7 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1,193 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 857 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 4,646 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 4 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@types/express`, `@types/node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/alexfisenkov/syntx-mcp.git
cd syntx-mcp
git checkout ff3b5626450697810653c058e0e86ec237211304
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
