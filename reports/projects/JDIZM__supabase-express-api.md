# JDIZM/supabase-express-api

The scan reported 4 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [JDIZM/supabase-express-api](https://github.com/JDIZM/supabase-express-api), "Multi-tenant Express API with Supabase auth, Drizzle ORM and audit logging" |
| Commit | [`bc157a7`](https://github.com/JDIZM/supabase-express-api/tree/bc157a70394eebe274c212718bdd1108f667c379) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 83 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,345 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 1,297 | The code follows the rule |
| Open | 33 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **1,345** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JDIZM__supabase-express-api.csv](JDIZM__supabase-express-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-008`, 2 places

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Not reviewed |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 2. Warning: `PG-006`, 2 places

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
| A value cannot be read with certainty | 33 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **33** | |

<details>
<summary>All 33 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/helpers/permissions.startup-guard.test.ts:115](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/helpers/permissions.startup-guard.test.ts#L115) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [src/helpers/permissions.startup-guard.test.ts:124](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/helpers/permissions.startup-guard.test.ts#L124) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-022` | [src/helpers/permissions.startup-guard.test.ts:89](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/helpers/permissions.startup-guard.test.ts#L89) | Unresolved argument of express#default |
| 4 | `EXPRESS-022` | [src/helpers/permissions.startup-guard.test.ts:100](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/helpers/permissions.startup-guard.test.ts#L100) | Unresolved argument of express#default |
| 5 | `PG-004` | [src/test-support/real-app.ts:156](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/test-support/real-app.ts#L156) | Unresolved condition argument of pg#default.Client |
| 6 | `PG-004` | [src/test-support/real-app.ts:162](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/test-support/real-app.ts#L162) | Unresolved condition argument of pg#default.Client |
| 7 | `PG-008` | [src/test-support/real-app.ts:156](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/test-support/real-app.ts#L156) | Cannot verify pg#default.Client text |
| 8 | `PG-008` | [src/test-support/real-app.ts:162](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/test-support/real-app.ts#L162) | Cannot verify pg#default.Client text |
| 9 | `PG-010` | [src/test-support/real-app.ts:156](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/test-support/real-app.ts#L156) | Unresolved condition argument of pg#default.Client |
| 10 | `PG-010` | [src/test-support/real-app.ts:162](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/test-support/real-app.ts#L162) | Unresolved condition argument of pg#default.Client |
| 11 | `PG-011` | [src/schema.migration-0008.test.ts:45](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/schema.migration-0008.test.ts#L45) | Cannot verify pg#default.Client sslnegotiation |
| 12 | `PG-011` | [src/test-support/real-app.ts:178](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/test-support/real-app.ts#L178) | Cannot verify pg#default.Client sslnegotiation |
| 13 | `PG-014` | [src/schema.migration-0008.test.ts:45](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/schema.migration-0008.test.ts#L45) | Cannot verify pg#default.Client ssl |
| 14 | `PG-014` | [src/test-support/real-app.ts:178](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/test-support/real-app.ts#L178) | Cannot verify pg#default.Client ssl |
| 15 | `PINO-003` | [src/helpers/logger.ts:3](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/helpers/logger.ts#L3) | Cannot verify pino#pino transport |
| 16 | `SENTRY-NODE-007` | [src/services/sentry.ts:9](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/services/sentry.ts#L9) | Cannot verify @sentry/node#init sendDefaultPii, skipOpenTelemetrySetup, enableLogs, enableMetrics |
| 17 | `SUPABASE-002` | [scripts/token-test.ts:38](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/scripts/token-test.ts#L38) | Unresolved argument of @supabase/supabase-js#createClient |
| 18 | `SUPABASE-002` | [src/services/supabase.ts:10](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/services/supabase.ts#L10) | Unresolved argument of @supabase/supabase-js#createClient |
| 19 | `SUPABASE-002` | [src/services/supabase.ts:34](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/services/supabase.ts#L34) | Unresolved argument of @supabase/supabase-js#createClient |
| 20 | `SUPABASE-003` | [scripts/token-test.ts:38](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/scripts/token-test.ts#L38) | Unresolved argument of @supabase/supabase-js#createClient |
| 21 | `SUPABASE-003` | [src/services/supabase.ts:10](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/services/supabase.ts#L10) | Unresolved argument of @supabase/supabase-js#createClient |
| 22 | `SUPABASE-003` | [src/services/supabase.ts:34](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/services/supabase.ts#L34) | Unresolved argument of @supabase/supabase-js#createClient |
| 23 | `SUPERTEST-001` | [src/app.settings.test.ts:82](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/app.settings.test.ts#L82) | Unresolved argument of supertest#default |
| 24 | `ZOD-027` | [src/docs/openapi-schemas.ts:22](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/docs/openapi-schemas.ts#L22) | Unresolved argument of zod#z.object |
| 25 | `ZOD-027` | [src/docs/openapi-schemas.ts:27](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/docs/openapi-schemas.ts#L27) | Unresolved argument of zod#z.object |
| 26 | `ZOD-027` | [src/docs/openapi-schemas.ts:32](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/docs/openapi-schemas.ts#L32) | Unresolved argument of zod#z.object |
| 27 | `ZOD-027` | [src/docs/openapi-schemas.ts:37](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/docs/openapi-schemas.ts#L37) | Unresolved argument of zod#z.object |
| 28 | `ZOD-027` | [src/docs/openapi-schemas.ts:42](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/docs/openapi-schemas.ts#L42) | Unresolved argument of zod#z.object |
| 29 | `ZOD-027` | [src/docs/openapi-schemas.ts:74](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/docs/openapi-schemas.ts#L74) | Unresolved argument of zod#z.object |
| 30 | `ZOD-027` | [src/request-schemas.ts:44](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/request-schemas.ts#L44) | Unresolved argument of zod#z.object |
| 31 | `ZOD-027` | [src/request-schemas.ts:64](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/request-schemas.ts#L64) | Unresolved argument of zod#z.object |
| 32 | `ZOD-056` | [src/config.ts:41](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/config.ts#L41) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 33 | `ZOD-056` | [src/config.ts:76](https://github.com/JDIZM/supabase-express-api/blob/bc157a70394eebe274c212718bdd1108f667c379/src/config.ts#L76) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 932 | 1 | 0 |
| `zod` | 4.6.7 | 0 | 138 | 10 | 0 |
| `vitest` | 5.1.2 | 0 | 82 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 2 | 76 | 0 | 0 |
| `pg` | 8.23.1 | 2 | 21 | 10 | 2 |
| `express` | 5.3.0 | 0 | 22 | 4 | 5 |
| `helmet` | 9.0.0 | 0 | 15 | 0 | 0 |
| `@supabase/supabase-js` | 2.121.0 | 0 | 4 | 6 | 0 |
| `pino` | 10.4.0 | 0 | 3 | 1 | 3 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 1 |
| `@sentry/node` | 11.27.0 | 0 | 1 | 1 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| **Total** | | **4** | **1,297** | **33** | **11** |

<details>
<summary>Results by rule (81 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 5 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 2 | 0 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 45 | 0 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 12 | 2 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 3 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 5 | 2 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 2 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 2 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 1 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 2 | 1 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 1 | 2 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 2 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 3 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 3 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 1 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 3 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 3 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 211 | 1 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 508 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 211 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 67 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 3 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 10 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 55 | 8 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 13 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 63 | 2 | 0 |

</details>

## Not covered

- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@asteasolutions/zod-to-openapi`, `@eslint/js`, `@sentry/profiling-node`, `@types/cors`, `@types/express`, `@types/node`, `@types/pg`, `@types/supertest`, `@types/swagger-ui-express`, `@vitest/coverage-v8`, `dotenv`, `drizzle-kit`, `drizzle-zod`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `express-rate-limit`, `globals`, `pino-http`, `pino-pretty`, `pkgroll`, `prettier`, `swagger-ui-express`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JDIZM/supabase-express-api.git
cd supabase-express-api
git checkout bc157a70394eebe274c212718bdd1108f667c379
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
