# mohamedmasoud3030-tech/nilesys

The scan reported no problems. 61 of the 487 checks stayed open.

| | |
|---|---|
| Project | [mohamedmasoud3030-tech/nilesys](https://github.com/mohamedmasoud3030-tech/nilesys), "Nile demo-platform — engines extracted from Mohamed's production codebases (see docs/REUSE.md). Stack per docs/adr/0001-0006." |
| Commit | [`a69d094`](https://github.com/mohamedmasoud3030-tech/nilesys/tree/a69d0942ba2e72ebba8fa96eb38d97c575dce86f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 167 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 487 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 340 | The code follows the rule |
| Open | 61 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 86 | The rule does not concern this place or the installed version |
| **Total** | **487** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mohamedmasoud3030-tech__nilesys.csv](mohamedmasoud3030-tech__nilesys.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 54 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **61** | |

<details>
<summary>All 61 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [engines/platform/src/auth/auth.ts:52](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/platform/src/auth/auth.ts#L52) | Cannot verify better-auth#betterAuth secret |
| 2 | `DRIZZLE-005` | [engines/transactions/test/refund-concurrency.pg.test.ts:65](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/transactions/test/refund-concurrency.pg.test.ts#L65) | A condition decides whether drizzle-orm#sql.join runs |
| 3 | `DRIZZLE-008` | [apps/api/src/demo-audit.ts:124](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/apps/api/src/demo-audit.ts#L124) | Unresolved argument of drizzle-orm#sql.raw |
| 4 | `DRIZZLE-008` | [apps/api/src/demo-audit.ts:125](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/apps/api/src/demo-audit.ts#L125) | Unresolved argument of drizzle-orm#sql.raw |
| 5 | `DRIZZLE-008` | [engines/db/test/rls.test.ts:158](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/db/test/rls.test.ts#L158) | Unresolved argument of drizzle-orm#sql.raw |
| 6 | `DRIZZLE-008` | [engines/db/test/rls.test.ts:159](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/db/test/rls.test.ts#L159) | Unresolved argument of drizzle-orm#sql.raw |
| 7 | `DRIZZLE-010` | [engines/db/open.ts:89](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/db/open.ts#L89) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 8 | `PG-001` | [apps/api/src/audit-target.ts:101](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/apps/api/src/audit-target.ts#L101) | A condition decides whether pg#default.Client runs |
| 9 | `PG-001` | [engines/catalog/test/lead-service.pg.test.ts:113](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/lead-service.pg.test.ts#L113) | Unresolved argument of pg#default.Client |
| 10 | `PG-001` | [engines/people/test/people-service.pg.test.ts:146](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/people/test/people-service.pg.test.ts#L146) | Unresolved argument of pg#default.Client |
| 11 | `PG-004` | [apps/api/src/audit-target.ts:101](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/apps/api/src/audit-target.ts#L101) | A condition decides whether pg#default.Client runs |
| 12 | `PG-004` | [apps/api/src/audit-target.ts:164](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/apps/api/src/audit-target.ts#L164) | Unresolved condition argument of pg#default.Client |
| 13 | `PG-004` | [engines/catalog/test/lead-service.pg.test.ts:113](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/lead-service.pg.test.ts#L113) | Unresolved argument of pg#default.Client |
| 14 | `PG-004` | [engines/catalog/test/pg-harness.ts:99](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L99) | Unresolved condition argument of pg#default.Client |
| 15 | `PG-004` | [engines/catalog/test/pg-harness.ts:100](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L100) | Unresolved condition argument of pg#default.Client |
| 16 | `PG-004` | [engines/catalog/test/pg-harness.ts:101](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L101) | Unresolved condition argument of pg#default.Client |
| 17 | `PG-004` | [engines/catalog/test/pg-harness.ts:106](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L106) | Unresolved condition argument of pg#default.Client |
| 18 | `PG-004` | [engines/catalog/test/pg-harness.ts:107](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L107) | Unresolved condition argument of pg#default.Client |
| 19 | `PG-004` | [engines/catalog/test/pg-harness.ts:109](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L109) | Unresolved condition argument of pg#default.Client |
| 20 | `PG-004` | [engines/catalog/test/pg-harness.ts:110](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L110) | Unresolved condition argument of pg#default.Client |
| 21 | `PG-004` | [engines/catalog/test/pg-harness.ts:159](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L159) | Unresolved condition argument of pg#default.Client |
| 22 | `PG-004` | [engines/people/test/people-service.pg.test.ts:146](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/people/test/people-service.pg.test.ts#L146) | Unresolved argument of pg#default.Client |
| 23 | `PG-006` | [apps/api/src/audit-target.ts:101](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/apps/api/src/audit-target.ts#L101) | A condition decides whether pg#default.Client runs |
| 24 | `PG-006` | [apps/api/src/audit-target.ts:164](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/apps/api/src/audit-target.ts#L164) | Unresolved argument of pg#default.Client |
| 25 | `PG-006` | [engines/catalog/test/lead-service.pg.test.ts:113](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/lead-service.pg.test.ts#L113) | Unresolved argument of pg#default.Client |
| 26 | `PG-006` | [engines/catalog/test/pg-harness.ts:99](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L99) | Unresolved argument of pg#default.Client |
| 27 | `PG-006` | [engines/catalog/test/pg-harness.ts:100](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L100) | Unresolved argument of pg#default.Client |
| 28 | `PG-006` | [engines/catalog/test/pg-harness.ts:101](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L101) | Unresolved argument of pg#default.Client |
| 29 | `PG-006` | [engines/catalog/test/pg-harness.ts:106](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L106) | Unresolved argument of pg#default.Client |
| 30 | `PG-006` | [engines/catalog/test/pg-harness.ts:107](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L107) | Unresolved argument of pg#default.Client |
| 31 | `PG-006` | [engines/catalog/test/pg-harness.ts:109](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L109) | Unresolved argument of pg#default.Client |
| 32 | `PG-006` | [engines/catalog/test/pg-harness.ts:110](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L110) | Unresolved argument of pg#default.Client |
| 33 | `PG-006` | [engines/catalog/test/pg-harness.ts:159](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L159) | Unresolved argument of pg#default.Client |
| 34 | `PG-006` | [engines/people/test/people-service.pg.test.ts:146](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/people/test/people-service.pg.test.ts#L146) | Unresolved argument of pg#default.Client |
| 35 | `PG-008` | [apps/api/src/audit-target.ts:101](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/apps/api/src/audit-target.ts#L101) | A condition decides whether pg#default.Client runs |
| 36 | `PG-008` | [apps/api/src/audit-target.ts:164](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/apps/api/src/audit-target.ts#L164) | Cannot verify pg#default.Client text |
| 37 | `PG-008` | [engines/catalog/test/lead-service.pg.test.ts:113](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/lead-service.pg.test.ts#L113) | Cannot verify pg#default.Client text |
| 38 | `PG-008` | [engines/catalog/test/pg-harness.ts:99](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L99) | Cannot verify pg#default.Client text |
| 39 | `PG-008` | [engines/catalog/test/pg-harness.ts:100](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L100) | Cannot verify pg#default.Client text |
| 40 | `PG-008` | [engines/catalog/test/pg-harness.ts:101](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L101) | Cannot verify pg#default.Client text |
| 41 | `PG-008` | [engines/catalog/test/pg-harness.ts:106](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L106) | Cannot verify pg#default.Client text |
| 42 | `PG-008` | [engines/catalog/test/pg-harness.ts:107](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L107) | Cannot verify pg#default.Client text |
| 43 | `PG-008` | [engines/catalog/test/pg-harness.ts:109](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L109) | Cannot verify pg#default.Client text |
| 44 | `PG-008` | [engines/catalog/test/pg-harness.ts:110](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L110) | Cannot verify pg#default.Client text |
| 45 | `PG-008` | [engines/catalog/test/pg-harness.ts:159](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L159) | Cannot verify pg#default.Client text |
| 46 | `PG-008` | [engines/people/test/people-service.pg.test.ts:146](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/people/test/people-service.pg.test.ts#L146) | Cannot verify pg#default.Client text |
| 47 | `PG-010` | [apps/api/src/audit-target.ts:101](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/apps/api/src/audit-target.ts#L101) | A condition decides whether pg#default.Client runs |
| 48 | `PG-010` | [apps/api/src/audit-target.ts:164](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/apps/api/src/audit-target.ts#L164) | Unresolved condition argument of pg#default.Client |
| 49 | `PG-010` | [engines/catalog/test/lead-service.pg.test.ts:113](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/lead-service.pg.test.ts#L113) | Unresolved argument of pg#default.Client |
| 50 | `PG-010` | [engines/catalog/test/pg-harness.ts:99](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L99) | Unresolved condition argument of pg#default.Client |
| 51 | `PG-010` | [engines/catalog/test/pg-harness.ts:100](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L100) | Unresolved condition argument of pg#default.Client |
| 52 | `PG-010` | [engines/catalog/test/pg-harness.ts:101](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L101) | Unresolved condition argument of pg#default.Client |
| 53 | `PG-010` | [engines/catalog/test/pg-harness.ts:106](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L106) | Unresolved condition argument of pg#default.Client |
| 54 | `PG-010` | [engines/catalog/test/pg-harness.ts:107](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L107) | Unresolved condition argument of pg#default.Client |
| 55 | `PG-010` | [engines/catalog/test/pg-harness.ts:109](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L109) | Unresolved condition argument of pg#default.Client |
| 56 | `PG-010` | [engines/catalog/test/pg-harness.ts:110](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L110) | Unresolved condition argument of pg#default.Client |
| 57 | `PG-010` | [engines/catalog/test/pg-harness.ts:159](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L159) | Unresolved condition argument of pg#default.Client |
| 58 | `PG-010` | [engines/people/test/people-service.pg.test.ts:146](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/people/test/people-service.pg.test.ts#L146) | Unresolved argument of pg#default.Client |
| 59 | `PG-011` | [apps/api/src/audit-target.ts:97](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/apps/api/src/audit-target.ts#L97) | Cannot verify pg#default.Client sslnegotiation |
| 60 | `PG-011` | [engines/catalog/test/pg-harness.ts:132](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/engines/catalog/test/pg-harness.ts#L132) | Cannot verify pg#default.Client sslnegotiation |
| 61 | `PG-011` | [tools/check-sku-conflicts.ts:30](https://github.com/mohamedmasoud3030-tech/nilesys/blob/a69d0942ba2e72ebba8fa96eb38d97c575dce86f/tools/check-sku-conflicts.ts#L30) | Cannot verify pg#default.Client sslnegotiation |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 180 | 54 | 24 |
| `zod` | 4.6.7 | 0 | 130 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 61 |
| `drizzle-orm` | 0.45.4 | 0 | 27 | 6 | 0 |
| `better-auth` | 1.7.7 | 0 | 1 | 1 | 1 |
| `@nestjs/core` | 12.1.3 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.1.3 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.1.3 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **340** | **61** | **86** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 26 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 4 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 30 | 3 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 21 | 12 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 21 | 12 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 12 | 21 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 33 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 21 | 12 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 3 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 3 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 7 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 9 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 33 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 59 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 27 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 90 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/testing`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/drizzle-adapter`, `@electric-sql/pglite`, `@nestjs/common`, `@types/node`, `@types/pg`, `decimal.js`, `drizzle-kit`, `reflect-metadata`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mohamedmasoud3030-tech/nilesys.git
cd nilesys
git checkout a69d0942ba2e72ebba8fa96eb38d97c575dce86f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
