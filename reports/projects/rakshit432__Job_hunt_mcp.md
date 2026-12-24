# rakshit432/Job_hunt_mcp

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [rakshit432/Job_hunt_mcp](https://github.com/rakshit432/Job_hunt_mcp) |
| Commit | [`4998e0e`](https://github.com/rakshit432/Job_hunt_mcp/tree/4998e0eef066e048f590d5c5fefd72b1bcfe0bfa) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 25 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 183 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 164 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **183** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rakshit432__Job_hunt_mcp.csv](rakshit432__Job_hunt_mcp.csv).

## Findings

### 1. Warning: `PG-006`, 1 place

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.23.1 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-007` | [src/http.ts:81](https://github.com/rakshit432/Job_hunt_mcp/blob/4998e0eef066e048f590d5c5fefd72b1bcfe0bfa/src/http.ts#L81) | Unresolved argument of express#default |
| 2 | `EXPRESS-007` | [src/http.ts:98](https://github.com/rakshit432/Job_hunt_mcp/blob/4998e0eef066e048f590d5c5fefd72b1bcfe0bfa/src/http.ts#L98) | Unresolved argument of express#default |
| 3 | `EXPRESS-007` | [src/http.ts:238](https://github.com/rakshit432/Job_hunt_mcp/blob/4998e0eef066e048f590d5c5fefd72b1bcfe0bfa/src/http.ts#L238) | Unresolved argument of express#default |
| 4 | `EXPRESS-007` | [src/http.ts:472](https://github.com/rakshit432/Job_hunt_mcp/blob/4998e0eef066e048f590d5c5fefd72b1bcfe0bfa/src/http.ts#L472) | Unresolved argument of express#default |
| 5 | `PG-008` | [src/db/repositories/companies.ts:33](https://github.com/rakshit432/Job_hunt_mcp/blob/4998e0eef066e048f590d5c5fefd72b1bcfe0bfa/src/db/repositories/companies.ts#L33) | Cannot verify pg#default.Pool text |
| 6 | `PG-010` | [src/db/repositories/companies.ts:33](https://github.com/rakshit432/Job_hunt_mcp/blob/4998e0eef066e048f590d5c5fefd72b1bcfe0bfa/src/db/repositories/companies.ts#L33) | Unresolved condition argument of pg#default.Pool |
| 7 | `PG-019` | [src/db/repositories/companies.ts:33](https://github.com/rakshit432/Job_hunt_mcp/blob/4998e0eef066e048f590d5c5fefd72b1bcfe0bfa/src/db/repositories/companies.ts#L33) | Unresolved argument of pg#default.Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 1 | 101 | 3 | 11 |
| `zod` | 4.6.7 | 0 | 41 | 0 | 0 |
| `express` | 5.3.0 | 0 | 22 | 4 | 0 |
| `@supabase/supabase-js` | 2.118.0 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **164** | **7** | **11** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 3 | 4 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 15 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 12 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 12 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 1 | 11 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 11 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 12 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 11 | 1 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 4 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 4 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 11 | 1 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 16 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 6 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 30 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@supabase/supabase-js` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@supabase/ssr`, `@types/express`, `@types/node`, `@types/pg`, `dotenv`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rakshit432/Job_hunt_mcp.git
cd Job_hunt_mcp
git checkout 4998e0eef066e048f590d5c5fefd72b1bcfe0bfa
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
