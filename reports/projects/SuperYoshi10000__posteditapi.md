# SuperYoshi10000/posteditapi

The scan reported 1 warning. The review could not say for certain whether it is right.

| | |
|---|---|
| Project | [SuperYoshi10000/posteditapi](https://github.com/SuperYoshi10000/posteditapi) |
| Commit | [`1f63878`](https://github.com/SuperYoshi10000/posteditapi/tree/1f63878067da54b051ed444eb7b14d972a3abb33) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 86 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 73 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **86** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SuperYoshi10000__posteditapi.csv](SuperYoshi10000__posteditapi.csv).

## Findings

### 1. Warning: `PG-012`, 1 place

| | |
|---|---|
| Rule | `PG-012` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28)) |
| Severity | Warning |
| Library | `pg` 8.16.3 |
| Review | Unclear |

**Problem.** A client acquired with await pool.connect() must be released with client.release(); a leaked handle exhausts the pool and a second release throws.

**Fix.** Call client.release() when done, ideally in a finally block: const client = await pool.connect(); try { ... } finally { client.release(); }.

<details>
<summary>The place</summary>

- [index.ts:653](https://github.com/SuperYoshi10000/posteditapi/blob/1f63878067da54b051ed444eb7b14d972a3abb33/index.ts#L653). The client is kept for the whole life of the process on purpose.

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [index.ts:22](https://github.com/SuperYoshi10000/posteditapi/blob/1f63878067da54b051ed444eb7b14d972a3abb33/index.ts#L22) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-007` | [index.ts:95](https://github.com/SuperYoshi10000/posteditapi/blob/1f63878067da54b051ed444eb7b14d972a3abb33/index.ts#L95) | A condition decides whether express#default runs |
| 3 | `EXPRESS-007` | [index.ts:301](https://github.com/SuperYoshi10000/posteditapi/blob/1f63878067da54b051ed444eb7b14d972a3abb33/index.ts#L301) | A condition decides whether express#default runs |
| 4 | `EXPRESS-007` | [index.ts:597](https://github.com/SuperYoshi10000/posteditapi/blob/1f63878067da54b051ed444eb7b14d972a3abb33/index.ts#L597) | A condition decides whether express#default runs |
| 5 | `EXPRESS-013` | [index.ts:27](https://github.com/SuperYoshi10000/posteditapi/blob/1f63878067da54b051ed444eb7b14d972a3abb33/index.ts#L27) | A condition decides whether express#default runs |
| 6 | `JWT-002` | [util.ts:162](https://github.com/SuperYoshi10000/posteditapi/blob/1f63878067da54b051ed444eb7b14d972a3abb33/util.ts#L162) | Unresolved argument of jsonwebtoken#default.sign |
| 7 | `JWT-003` | [util.ts:175](https://github.com/SuperYoshi10000/posteditapi/blob/1f63878067da54b051ed444eb7b14d972a3abb33/util.ts#L175) | Unresolved argument of jsonwebtoken#default.verify |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.1.0 | 0 | 59 | 5 | 3 |
| `jsonwebtoken` | 9.0.2 | 0 | 12 | 2 | 2 |
| `pg` | 8.16.3 | 1 | 2 | 0 | 0 |
| **Total** | | **1** | **73** | **7** | **5** |

<details>
<summary>Results by rule (27 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 1 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 5 | 3 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 1 | 0 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 50 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 1 | 0 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Compiled files.** 5 bundled or binary files were left out.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcrypt`, `@types/express`, `@types/jsonwebtoken`, `@types/pg`, `@types/swagger-ui`, `@types/swagger-ui-dist`, `bcrypt`, `dotenv`, `node-postgres`, `swagger-ui`, `swagger-ui-dist`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SuperYoshi10000/posteditapi.git
cd posteditapi
git checkout 1f63878067da54b051ed444eb7b14d972a3abb33
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
