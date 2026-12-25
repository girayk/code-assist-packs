# baphometnxg/aloha-fyi-mcp

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [baphometnxg/aloha-fyi-mcp](https://github.com/baphometnxg/aloha-fyi-mcp), "Hawaii tourism MCP server — tours, events, restaurants, deals across 4 islands. 2,583 bookable experiences with affiliate tracking. Powered by aloha.fyi." |
| Commit | [`2dd2e5e`](https://github.com/baphometnxg/aloha-fyi-mcp/tree/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 11 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 174 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 46 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 113 | The rule does not concern this place or the installed version |
| **Total** | **174** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [baphometnxg__aloha-fyi-mcp.csv](baphometnxg__aloha-fyi-mcp.csv).

## Findings

### 1. Warning: `PG-018`, 2 places

| | |
|---|---|
| Rule | `PG-018` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499)) |
| Severity | Warning |
| Library | `pg` 8.20.0 |
| Review | Confirmed by reading the code |

**Problem.** pool.end() returns a promise when no callback is passed; a bare statement leaves drain failures (and a second end()) unobserved.

**Fix.** Await the drain, return or assign its promise, or pass a callback: await pool.end().

<details>
<summary>All 2 places</summary>

- [index.ts:36](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/index.ts#L36)
- [scripts/check-telemetry.ts:141](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/scripts/check-telemetry.ts#L141)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-007` | [http.ts:1565](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/http.ts#L1565) | A condition decides whether express#default runs |
| 2 | `EXPRESS-007` | [http.ts:1601](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/http.ts#L1601) | A condition decides whether express#default runs |
| 3 | `EXPRESS-007` | [http.ts:1619](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/http.ts#L1619) | A condition decides whether express#default runs |
| 4 | `EXPRESS-007` | [http.ts:1657](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/http.ts#L1657) | A condition decides whether express#default runs |
| 5 | `EXPRESS-015` | [http.ts:1545](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/http.ts#L1545) | Unresolved argument of express#default |
| 6 | `EXPRESS-015` | [http.ts:1547](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/http.ts#L1547) | Unresolved argument of express#default |
| 7 | `EXPRESS-015` | [http.ts:1552](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/http.ts#L1552) | Unresolved argument of express#default |
| 8 | `EXPRESS-015` | [http.ts:1555](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/http.ts#L1555) | Unresolved argument of express#default |
| 9 | `EXPRESS-015` | [http.ts:1556](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/http.ts#L1556) | A condition decides whether express#default runs |
| 10 | `PG-006` | [index.ts:35](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/index.ts#L35) | Unresolved argument of pg#Pool |
| 11 | `PG-008` | [index.ts:35](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/index.ts#L35) | Cannot verify pg#Pool text |
| 12 | `PG-010` | [index.ts:35](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/index.ts#L35) | Unresolved condition argument of pg#Pool |
| 13 | `PG-019` | [index.ts:35](https://github.com/baphometnxg/aloha-fyi-mcp/blob/2dd2e5ec2dab9052282c6776deedb3ae1e7341a8/index.ts#L35) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76 | 0 | 0 | 0 | 109 |
| `pg` | 8.20.0 | 2 | 34 | 4 | 4 |
| `express` | 5.2.1 | 0 | 12 | 9 | 0 |
| **Total** | | **2** | **46** | **13** | **113** |

<details>
<summary>Results by rule (22 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 4 | 4 | 0 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 5 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 6 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 5 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 5 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 4 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 4 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 5 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 4 | 1 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 2 | 0 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 4 | 1 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 5 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 1 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 0 | 0 | 2 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 16 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 19 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 4 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 65 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@types/express`, `@types/node`, `typescript`, `zod-to-json-schema`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/baphometnxg/aloha-fyi-mcp.git
cd aloha-fyi-mcp
git checkout 2dd2e5ec2dab9052282c6776deedb3ae1e7341a8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
