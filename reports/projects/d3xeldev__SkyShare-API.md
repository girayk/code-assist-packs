# d3xeldev/SkyShare-API

The scan reported 10 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [d3xeldev/SkyShare-API](https://github.com/d3xeldev/SkyShare-API), "The API that serves SkyShare" |
| Commit | [`976485a`](https://github.com/d3xeldev/SkyShare-API/tree/976485a40684f749a647ffb24a8dc06db3ad4ded) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 10 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 149 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 10 | Code Assist found that the code breaks the rule |
| Passed | 96 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 22 | The rule does not concern this place or the installed version |
| **Total** | **149** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [d3xeldev__SkyShare-API.csv](d3xeldev__SkyShare-API.csv).

## Findings

### 1. Warning: `PG-009`, 9 places

| | |
|---|---|
| Rule | `PG-009` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.16.0 |
| Review | Confirmed by reading the code |

**Problem.** query() returns a promise when no callback is passed; a bare statement leaves rejections unhandled.

**Fix.** Await the query, return or assign its promise, or pass a completion callback, for example await pool.query('SELECT $1', [id]).

<details>
<summary>All 9 places</summary>

- [src/data.ts:12](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L12)
- [src/data.ts:43](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L43)
- [src/data.ts:47](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L47)
- [src/data.ts:51](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L51)
- [src/data.ts:55](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L55)
- [src/data.ts:68](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L68)
- [src/data.ts:73](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L73)
- [src/data.ts:80](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L80)
- [src/data.ts:128](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L128)

</details>

### 2. Warning: `PG-006`, 1 place

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.16.0 |
| Review | Confirmed by reading the code |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-003` | [src/services.ts:212](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/services.ts#L212) | Unresolved argument of jsonwebtoken#default.verify |
| 2 | `JWT-003` | [src/services.ts:264](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/services.ts#L264) | Unresolved argument of jsonwebtoken#default.verify |
| 3 | `JWT-003` | [src/services.ts:330](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/services.ts#L330) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-003` | [src/services.ts:351](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/services.ts#L351) | Unresolved argument of jsonwebtoken#default.verify |
| 5 | `JWT-003` | [src/services.ts:381](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/services.ts#L381) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `PG-004` | [src/data.ts:68](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L68) | Unresolved condition argument of pg#Client |
| 7 | `PG-004` | [src/data.ts:73](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L73) | Unresolved condition argument of pg#Client |
| 8 | `PG-004` | [src/data.ts:80](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L80) | Unresolved condition argument of pg#Client |
| 9 | `PG-004` | [src/data.ts:109](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L109) | Unresolved condition argument of pg#Client |
| 10 | `PG-006` | [src/data.ts:68](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L68) | Unresolved argument of pg#Client |
| 11 | `PG-006` | [src/data.ts:73](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L73) | Unresolved argument of pg#Client |
| 12 | `PG-006` | [src/data.ts:109](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L109) | Unresolved argument of pg#Client |
| 13 | `PG-008` | [src/data.ts:68](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L68) | Cannot verify pg#Client text |
| 14 | `PG-008` | [src/data.ts:73](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L73) | Cannot verify pg#Client text |
| 15 | `PG-008` | [src/data.ts:80](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L80) | Cannot verify pg#Client text |
| 16 | `PG-008` | [src/data.ts:109](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L109) | Cannot verify pg#Client text |
| 17 | `PG-010` | [src/data.ts:68](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L68) | Unresolved condition argument of pg#Client |
| 18 | `PG-010` | [src/data.ts:73](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L73) | Unresolved condition argument of pg#Client |
| 19 | `PG-010` | [src/data.ts:80](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L80) | Unresolved condition argument of pg#Client |
| 20 | `PG-010` | [src/data.ts:109](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L109) | Unresolved condition argument of pg#Client |
| 21 | `PG-011` | [src/data.ts:6](https://github.com/d3xeldev/SkyShare-API/blob/976485a40684f749a647ffb24a8dc06db3ad4ded/src/data.ts#L6) | Cannot verify pg#Client sslnegotiation |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.16.0 | 10 | 70 | 16 | 12 |
| `jsonwebtoken` | 9.0.2 | 0 | 25 | 5 | 10 |
| `fastify` | 5.3.3 | 0 | 1 | 0 | 0 |
| **Total** | | **10** | **96** | **21** | **22** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 5 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 5 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 5 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 5 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 5 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 5 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 5 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 5 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 15 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 11 | 4 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 1 | 11 | 3 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 4 | 11 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 9 | 6 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 11 | 4 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 15 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cookie`, `@fastify/cors`, `@fastify/session`, `@fastify/websocket`, `@types/jsonwebtoken`, `@types/pg`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/d3xeldev/SkyShare-API.git
cd SkyShare-API
git checkout 976485a40684f749a647ffb24a8dc06db3ad4ded
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
