# aristoteliss/ddd-cqrs

The scan reported no problems. 218 of the 1,868 checks stayed open.

| | |
|---|---|
| Project | [aristoteliss/ddd-cqrs](https://github.com/aristoteliss/ddd-cqrs), "Framework-neutral DDD, CQRS and pipeline behavior packages" |
| Commit | [`83dd308`](https://github.com/aristoteliss/ddd-cqrs/tree/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 824 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,868 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,577 | The code follows the rule |
| Open | 218 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 73 | The rule does not concern this place or the installed version |
| **Total** | **1,868** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aristoteliss__ddd-cqrs.csv](aristoteliss__ddd-cqrs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 207 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| **Total** | **218** | |

<details>
<summary>All 218 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-010` | [api/src/http/express.ts:26](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/http/express.ts#L26) | A condition decides whether express#default runs |
| 2 | `EXPRESS-011` | [api/src/http/express.ts:26](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/http/express.ts#L26) | A condition decides whether express#default runs |
| 3 | `FASTIFY-004` | [api/src/http/fastify.ts:62](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/http/fastify.ts#L62) | Cannot verify fastify#default handler |
| 4 | `FASTIFY-011` | [api/src/http/fastify.ts:41](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/http/fastify.ts#L41) | Unresolved argument of fastify#default |
| 5 | `FASTIFY-020` | [api/src/http/fastify.ts:62](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/http/fastify.ts#L62) | Cannot verify fastify#default method |
| 6 | `JOSE-005` | [api/src/auths/infrastructure/authentication-adapters.spec.ts:105](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/infrastructure/authentication-adapters.spec.ts#L105) | Unresolved argument of jose#decodeJwt |
| 7 | `JOSE-005` | [api/src/auths/infrastructure/permissions-in-token.spec.ts:65](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/infrastructure/permissions-in-token.spec.ts#L65) | Unresolved argument of jose#decodeJwt |
| 8 | `JOSE-005` | [api/src/auths/infrastructure/permissions-in-token.spec.ts:83](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/infrastructure/permissions-in-token.spec.ts#L83) | Unresolved argument of jose#decodeJwt |
| 9 | `JOSE-005` | [api/src/auths/infrastructure/permissions-in-token.spec.ts:108](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/infrastructure/permissions-in-token.spec.ts#L108) | Unresolved argument of jose#decodeJwt |
| 10 | `JOSE-005` | [api/test/e2e/job-context.e2e-spec.ts:130](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/job-context.e2e-spec.ts#L130) | Unresolved argument of jose#decodeJwt |
| 11 | `JOSE-005` | [api/test/e2e/job-context.e2e-spec.ts:155](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/job-context.e2e-spec.ts#L155) | Unresolved argument of jose#decodeJwt |
| 12 | `JOSE-005` | [api/test/e2e/permissions-in-token.e2e-spec.ts:110](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/permissions-in-token.e2e-spec.ts#L110) | Unresolved argument of jose#decodeJwt |
| 13 | `JOSE-005` | [api/test/e2e/permissions-in-token.e2e-spec.ts:135](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/permissions-in-token.e2e-spec.ts#L135) | Unresolved argument of jose#decodeJwt |
| 14 | `JOSE-005` | [api/test/e2e/permissions-in-token.e2e-spec.ts:150](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/permissions-in-token.e2e-spec.ts#L150) | Unresolved argument of jose#decodeJwt |
| 15 | `JOSE-005` | [api/test/e2e/permissions-in-token.e2e-spec.ts:236](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/permissions-in-token.e2e-spec.ts#L236) | Unresolved argument of jose#decodeJwt |
| 16 | `JOSE-005` | [api/test/e2e/permissions-in-token.e2e-spec.ts:253](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/permissions-in-token.e2e-spec.ts#L253) | Unresolved argument of jose#decodeJwt |
| 17 | `JOSE-005` | [api/test/e2e/permissions-in-token.e2e-spec.ts:270](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/permissions-in-token.e2e-spec.ts#L270) | Unresolved argument of jose#decodeJwt |
| 18 | `MIKRO-001` | [api/src/persistence/mikro-orm.store.ts:54](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/persistence/mikro-orm.store.ts#L54) | A condition decides whether @mikro-orm/core#MikroORM.init runs |
| 19 | `MIKRO-001` | [api/src/persistence/tenant-orms.ts:26](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/persistence/tenant-orms.ts#L26) | A condition decides whether @mikro-orm/core#MikroORM.init runs |
| 20 | `MIKRO-008` | [api/src/persistence/mikro-orm.store.ts:48](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/persistence/mikro-orm.store.ts#L48) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 21 | `MIKRO-008` | [api/src/persistence/mikro-orm.store.ts:54](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/persistence/mikro-orm.store.ts#L54) | A condition decides whether @mikro-orm/core#MikroORM.init runs |
| 22 | `MIKRO-008` | [api/src/persistence/tenant-orms.ts:25](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/persistence/tenant-orms.ts#L25) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 23 | `MIKRO-008` | [api/src/persistence/tenant-orms.ts:26](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/persistence/tenant-orms.ts#L26) | A condition decides whether @mikro-orm/core#MikroORM.init runs |
| 24 | `MIKRO-008` | [api/test/support/permission-rules-db.ts:23](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/support/permission-rules-db.ts#L23) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 25 | `MIKRO-009` | [api/src/persistence/mikro-orm.store.ts:48](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/persistence/mikro-orm.store.ts#L48) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 26 | `MIKRO-009` | [api/src/persistence/mikro-orm.store.ts:54](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/persistence/mikro-orm.store.ts#L54) | A condition decides whether @mikro-orm/core#MikroORM.init runs |
| 27 | `MIKRO-009` | [api/src/persistence/tenant-orms.ts:25](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/persistence/tenant-orms.ts#L25) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 28 | `MIKRO-009` | [api/src/persistence/tenant-orms.ts:26](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/persistence/tenant-orms.ts#L26) | A condition decides whether @mikro-orm/core#MikroORM.init runs |
| 29 | `MIKRO-009` | [api/test/support/permission-rules-db.ts:23](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/support/permission-rules-db.ts#L23) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 30 | `MIKRO-010` | [api/src/persistence/mikro-orm.store.spec.ts:17](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/persistence/mikro-orm.store.spec.ts#L17) | Cannot verify @mikro-orm/core#MikroORM driver |
| 31 | `MIKRO-011` | [api/src/persistence/mikro-orm.store.spec.ts:17](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/persistence/mikro-orm.store.spec.ts#L17) | Cannot verify @mikro-orm/core#MikroORM dbName, clientUrl |
| 32 | `NEST-ASYNC-CONTEXT-001` | [integration/nestjs/app.ts:63](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/integration/nestjs/app.ts#L63) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 33 | `NEST-ASYNC-CONTEXT-001` | [integration/payments/composition.ts:58](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/integration/payments/composition.ts#L58) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 34 | `NEST-CQRS-003` | [packages/nestjs/src/pipeline/pipeline.bootstrap.spec.ts:141](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/nestjs/src/pipeline/pipeline.bootstrap.spec.ts#L141) | Unresolved argument of @nestjs/cqrs#CommandHandler |
| 35 | `NEST-CQRS-003` | [packages/nestjs/src/pipeline/pipeline.bootstrap.spec.ts:167](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/nestjs/src/pipeline/pipeline.bootstrap.spec.ts#L167) | Unresolved argument of @nestjs/cqrs#CommandHandler |
| 36 | `NEST-CQRS-003` | [packages/nestjs/src/pipeline/pipeline.bootstrap.spec.ts:206](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/nestjs/src/pipeline/pipeline.bootstrap.spec.ts#L206) | Unresolved argument of @nestjs/cqrs#CommandHandler |
| 37 | `NEST-CQRS-003` | [packages/nestjs/src/pipeline/pipeline.bootstrap.spec.ts:227](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/nestjs/src/pipeline/pipeline.bootstrap.spec.ts#L227) | Unresolved argument of @nestjs/cqrs#CommandHandler |
| 38 | `NEST-CQRS-003` | [packages/nestjs/src/pipeline/pipeline.bootstrap.spec.ts:257](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/nestjs/src/pipeline/pipeline.bootstrap.spec.ts#L257) | Unresolved argument of @nestjs/cqrs#CommandHandler |
| 39 | `NEST-CQRS-003` | [packages/nestjs/src/pipeline/pipeline.bootstrap.spec.ts:311](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/nestjs/src/pipeline/pipeline.bootstrap.spec.ts#L311) | Unresolved argument of @nestjs/cqrs#CommandHandler |
| 40 | `NEST-CQRS-004` | [integration/nestjs/app.ts:89](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/integration/nestjs/app.ts#L89) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 41 | `NEST-CQRS-004` | [integration/nestjs/app.ts:98](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/integration/nestjs/app.ts#L98) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 42 | `NEST-CQRS-005` | [integration/nestjs/app.ts:106](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/integration/nestjs/app.ts#L106) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 43 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:44](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L44) | Unresolved argument of pg#Pool |
| 44 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:45](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L45) | Unresolved argument of pg#Pool |
| 45 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:86](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L86) | Unresolved argument of pg#Pool |
| 46 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:156](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L156) | Unresolved argument of pg#Pool |
| 47 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:164](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L164) | Unresolved argument of pg#Pool |
| 48 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:165](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L165) | Unresolved argument of pg#Pool |
| 49 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:171](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L171) | Unresolved argument of pg#Pool |
| 50 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:253](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L253) | Unresolved argument of pg#Pool |
| 51 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:254](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L254) | Unresolved argument of pg#Pool |
| 52 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:258](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L258) | Unresolved argument of pg#Pool |
| 53 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:293](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L293) | Unresolved argument of pg#Pool |
| 54 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:324](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L324) | Unresolved argument of pg#Pool |
| 55 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:331](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L331) | Unresolved argument of pg#Pool |
| 56 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:332](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L332) | Unresolved argument of pg#Pool |
| 57 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:339](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L339) | Unresolved argument of pg#Pool |
| 58 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:385](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L385) | Unresolved argument of pg#Pool |
| 59 | `PG-002` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:396](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L396) | Unresolved argument of pg#Pool |
| 60 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:44](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L44) | Unresolved argument of pg#Pool |
| 61 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:45](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L45) | Unresolved argument of pg#Pool |
| 62 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:86](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L86) | Unresolved argument of pg#Pool |
| 63 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:156](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L156) | Unresolved argument of pg#Pool |
| 64 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:164](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L164) | Unresolved argument of pg#Pool |
| 65 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:165](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L165) | Unresolved argument of pg#Pool |
| 66 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:171](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L171) | Unresolved argument of pg#Pool |
| 67 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:253](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L253) | Unresolved argument of pg#Pool |
| 68 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:254](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L254) | Unresolved argument of pg#Pool |
| 69 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:258](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L258) | Unresolved argument of pg#Pool |
| 70 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:293](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L293) | Unresolved argument of pg#Pool |
| 71 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:324](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L324) | Unresolved argument of pg#Pool |
| 72 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:331](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L331) | Unresolved argument of pg#Pool |
| 73 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:332](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L332) | Unresolved argument of pg#Pool |
| 74 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:339](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L339) | Unresolved argument of pg#Pool |
| 75 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:385](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L385) | Unresolved argument of pg#Pool |
| 76 | `PG-005` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:396](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L396) | Unresolved argument of pg#Pool |
| 77 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:44](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L44) | Unresolved argument of pg#Pool |
| 78 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:45](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L45) | Unresolved argument of pg#Pool |
| 79 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:86](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L86) | Unresolved argument of pg#Pool |
| 80 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:156](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L156) | Unresolved argument of pg#Pool |
| 81 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:164](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L164) | Unresolved argument of pg#Pool |
| 82 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:165](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L165) | Unresolved argument of pg#Pool |
| 83 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:171](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L171) | Unresolved argument of pg#Pool |
| 84 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:253](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L253) | Unresolved argument of pg#Pool |
| 85 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:254](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L254) | Unresolved argument of pg#Pool |
| 86 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:258](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L258) | Unresolved argument of pg#Pool |
| 87 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:293](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L293) | Unresolved argument of pg#Pool |
| 88 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:324](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L324) | Unresolved argument of pg#Pool |
| 89 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:331](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L331) | Unresolved argument of pg#Pool |
| 90 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:332](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L332) | Unresolved argument of pg#Pool |
| 91 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:339](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L339) | Unresolved argument of pg#Pool |
| 92 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:385](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L385) | Unresolved argument of pg#Pool |
| 93 | `PG-006` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:396](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L396) | Unresolved argument of pg#Pool |
| 94 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:44](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L44) | Cannot verify pg#Pool text |
| 95 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:45](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L45) | Cannot verify pg#Pool text |
| 96 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:86](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L86) | Cannot verify pg#Pool text |
| 97 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:156](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L156) | Cannot verify pg#Pool text |
| 98 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:164](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L164) | Cannot verify pg#Pool text |
| 99 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:165](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L165) | Cannot verify pg#Pool text |
| 100 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:171](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L171) | Cannot verify pg#Pool text |
| 101 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:253](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L253) | Cannot verify pg#Pool text |
| 102 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:254](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L254) | Cannot verify pg#Pool text |
| 103 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:258](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L258) | Cannot verify pg#Pool text |
| 104 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:293](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L293) | Cannot verify pg#Pool text |
| 105 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:324](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L324) | Cannot verify pg#Pool text |
| 106 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:331](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L331) | Cannot verify pg#Pool text |
| 107 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:332](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L332) | Cannot verify pg#Pool text |
| 108 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:339](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L339) | Cannot verify pg#Pool text |
| 109 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:385](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L385) | Cannot verify pg#Pool text |
| 110 | `PG-008` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:396](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L396) | Cannot verify pg#Pool text |
| 111 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:44](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L44) | Unresolved argument of pg#Pool |
| 112 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:45](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L45) | Unresolved argument of pg#Pool |
| 113 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:86](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L86) | Unresolved argument of pg#Pool |
| 114 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:156](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L156) | Unresolved argument of pg#Pool |
| 115 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:164](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L164) | Unresolved argument of pg#Pool |
| 116 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:165](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L165) | Unresolved argument of pg#Pool |
| 117 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:171](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L171) | Unresolved argument of pg#Pool |
| 118 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:253](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L253) | Unresolved argument of pg#Pool |
| 119 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:254](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L254) | Unresolved argument of pg#Pool |
| 120 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:258](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L258) | Unresolved argument of pg#Pool |
| 121 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:293](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L293) | Unresolved argument of pg#Pool |
| 122 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:324](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L324) | Unresolved argument of pg#Pool |
| 123 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:331](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L331) | Unresolved argument of pg#Pool |
| 124 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:332](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L332) | Unresolved argument of pg#Pool |
| 125 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:339](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L339) | Unresolved argument of pg#Pool |
| 126 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:385](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L385) | Unresolved argument of pg#Pool |
| 127 | `PG-010` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:396](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L396) | Unresolved argument of pg#Pool |
| 128 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:44](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L44) | Unresolved argument of pg#Pool |
| 129 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:45](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L45) | Unresolved argument of pg#Pool |
| 130 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:86](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L86) | Unresolved argument of pg#Pool |
| 131 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:156](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L156) | Unresolved argument of pg#Pool |
| 132 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:164](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L164) | Unresolved argument of pg#Pool |
| 133 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:165](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L165) | Unresolved argument of pg#Pool |
| 134 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:171](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L171) | Unresolved argument of pg#Pool |
| 135 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:253](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L253) | Unresolved argument of pg#Pool |
| 136 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:254](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L254) | Unresolved argument of pg#Pool |
| 137 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:258](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L258) | Unresolved argument of pg#Pool |
| 138 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:293](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L293) | Unresolved argument of pg#Pool |
| 139 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:324](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L324) | Unresolved argument of pg#Pool |
| 140 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:331](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L331) | Unresolved argument of pg#Pool |
| 141 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:332](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L332) | Unresolved argument of pg#Pool |
| 142 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:339](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L339) | Unresolved argument of pg#Pool |
| 143 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:385](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L385) | Unresolved argument of pg#Pool |
| 144 | `PG-019` | [api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts:396](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/infrastructure/postgres-audit-dead-letter.e2e-spec.ts#L396) | Unresolved argument of pg#Pool |
| 145 | `PINO-007` | [api/src/common/logger.ts:19](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/common/logger.ts#L19) | Cannot verify pino#default transport.targets |
| 146 | `PINO-011` | [api/src/common/logger.ts:19](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/common/logger.ts#L19) | Cannot verify pino#default redact.paths |
| 147 | `SUPERTEST-001` | [api/test/e2e/cache-stale-resurrection.e2e-spec.ts:94](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/cache-stale-resurrection.e2e-spec.ts#L94) | A condition decides whether supertest#default runs |
| 148 | `SUPERTEST-001` | [api/test/e2e/cache-stale-resurrection.e2e-spec.ts:171](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/cache-stale-resurrection.e2e-spec.ts#L171) | A condition decides whether supertest#default runs |
| 149 | `SUPERTEST-007` | [api/src/http/http.spec.ts:113](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/http/http.spec.ts#L113) | Unresolved argument of supertest#default |
| 150 | `SUPERTEST-007` | [api/src/roles/routes.spec.ts:142](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/roles/routes.spec.ts#L142) | Unresolved argument of supertest#default |
| 151 | `SUPERTEST-007` | [api/src/roles/routes.spec.ts:189](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/roles/routes.spec.ts#L189) | Unresolved argument of supertest#default |
| 152 | `SUPERTEST-007` | [api/src/users/routes.spec.ts:197](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/routes.spec.ts#L197) | Unresolved argument of supertest#default |
| 153 | `SUPERTEST-007` | [api/test/e2e/cache-stale-resurrection.e2e-spec.ts:94](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/cache-stale-resurrection.e2e-spec.ts#L94) | Unresolved argument of supertest#default |
| 154 | `SUPERTEST-007` | [api/test/e2e/cache-stale-resurrection.e2e-spec.ts:171](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/cache-stale-resurrection.e2e-spec.ts#L171) | A condition decides whether supertest#default runs |
| 155 | `SUPERTEST-007` | [api/test/e2e/cache-stale-resurrection.e2e-spec.ts:215](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/cache-stale-resurrection.e2e-spec.ts#L215) | Unresolved argument of supertest#default |
| 156 | `SUPERTEST-007` | [api/test/e2e/casl-permission-source.e2e-spec.ts:130](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/casl-permission-source.e2e-spec.ts#L130) | Unresolved argument of supertest#default |
| 157 | `SUPERTEST-007` | [api/test/e2e/delete-resilience-boundary.e2e-spec.ts:36](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/delete-resilience-boundary.e2e-spec.ts#L36) | Unresolved argument of supertest#default |
| 158 | `SUPERTEST-007` | [api/test/e2e/not-found-boundary.e2e-spec.ts:47](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/not-found-boundary.e2e-spec.ts#L47) | Unresolved argument of supertest#default |
| 159 | `SUPERTEST-007` | [api/test/e2e/pipeline-packages.e2e-spec.ts:41](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/pipeline-packages.e2e-spec.ts#L41) | Unresolved argument of supertest#default |
| 160 | `SUPERTEST-007` | [api/test/e2e/roles.e2e-spec.ts:38](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/roles.e2e-spec.ts#L38) | Unresolved argument of supertest#default |
| 161 | `SUPERTEST-007` | [api/test/e2e/roles.e2e-spec.ts:321](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/roles.e2e-spec.ts#L321) | Unresolved argument of supertest#default |
| 162 | `SUPERTEST-007` | [api/test/e2e/users.e2e-spec.ts:47](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/test/e2e/users.e2e-spec.ts#L47) | Unresolved argument of supertest#default |
| 163 | `ZOD-015` | [api/src/auths/application/cqrs/queries/get-user-permission-rules.query.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/queries/get-user-permission-rules.query.ts#L9) | Unresolved argument of zod#z.union |
| 164 | `ZOD-015` | [api/src/users/application/cqrs/queries/get-user-capabilities.query.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/queries/get-user-capabilities.query.ts#L9) | Unresolved argument of zod#z.union |
| 165 | `ZOD-027` | [api/src/auths/application/cqrs/commands/refresh-auth.command.ts:8](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/commands/refresh-auth.command.ts#L8) | Unresolved argument of zod#z.object |
| 166 | `ZOD-027` | [api/src/auths/application/cqrs/commands/revoke-auth.command.ts:8](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/commands/revoke-auth.command.ts#L8) | Unresolved argument of zod#z.object |
| 167 | `ZOD-027` | [api/src/auths/application/cqrs/commands/start-auth.command.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/commands/start-auth.command.ts#L9) | Unresolved argument of zod#z.object |
| 168 | `ZOD-027` | [api/src/auths/application/cqrs/queries/get-auth-by-consumed-token-hash.query.ts:8](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/queries/get-auth-by-consumed-token-hash.query.ts#L8) | Unresolved argument of zod#z.object |
| 169 | `ZOD-027` | [api/src/auths/application/cqrs/queries/get-auth-by-token-hash.query.ts:8](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/queries/get-auth-by-token-hash.query.ts#L8) | Unresolved argument of zod#z.object |
| 170 | `ZOD-027` | [api/src/auths/application/cqrs/queries/get-user-permission-rules.query.ts:8](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/queries/get-user-permission-rules.query.ts#L8) | Unresolved argument of zod#z.object |
| 171 | `ZOD-027` | [api/src/roles/application/cqrs/commands/create-role.command.ts:10](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/roles/application/cqrs/commands/create-role.command.ts#L10) | Unresolved argument of zod#z.object |
| 172 | `ZOD-027` | [api/src/roles/application/cqrs/commands/delete-role.command.ts:8](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/roles/application/cqrs/commands/delete-role.command.ts#L8) | Unresolved argument of zod#z.object |
| 173 | `ZOD-027` | [api/src/roles/application/cqrs/commands/rename-role.command.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/roles/application/cqrs/commands/rename-role.command.ts#L9) | Unresolved argument of zod#z.object |
| 174 | `ZOD-027` | [api/src/roles/application/cqrs/queries/get-role.query.ts:8](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/roles/application/cqrs/queries/get-role.query.ts#L8) | Unresolved argument of zod#z.object |
| 175 | `ZOD-027` | [api/src/roles/application/cqrs/queries/get-roles.query.ts:8](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/roles/application/cqrs/queries/get-roles.query.ts#L8) | Unresolved argument of zod#z.object |
| 176 | `ZOD-027` | [api/src/users/application/cqrs/commands/create-user.command.ts:11](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/commands/create-user.command.ts#L11) | Unresolved argument of zod#z.object |
| 177 | `ZOD-027` | [api/src/users/application/cqrs/commands/delete-user.command.ts:8](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/commands/delete-user.command.ts#L8) | Unresolved argument of zod#z.object |
| 178 | `ZOD-027` | [api/src/users/application/cqrs/queries/get-user-capabilities.query.ts:8](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/queries/get-user-capabilities.query.ts#L8) | Unresolved argument of zod#z.object |
| 179 | `ZOD-027` | [api/src/users/application/cqrs/queries/get-user-overview.query.ts:8](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/queries/get-user-overview.query.ts#L8) | Unresolved argument of zod#z.object |
| 180 | `ZOD-027` | [api/src/users/application/cqrs/queries/get-user.query.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/queries/get-user.query.ts#L9) | Unresolved argument of zod#z.object |
| 181 | `ZOD-027` | [api/src/users/application/cqrs/queries/get-users.query.ts:7](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/queries/get-users.query.ts#L7) | Unresolved argument of zod#z.object |
| 182 | `ZOD-027` | [integration/nestjs/invoices.ts:21](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/integration/nestjs/invoices.ts#L21) | Unresolved argument of zod#z.object |
| 183 | `ZOD-027` | [integration/nestjs/tickets.ts:25](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/integration/nestjs/tickets.ts#L25) | Unresolved argument of zod#z.object |
| 184 | `ZOD-027` | [integration/standard-decorators/create-user.mts:27](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/integration/standard-decorators/create-user.mts#L27) | Unresolved argument of zod#z.object |
| 185 | `ZOD-027` | [packages/pipeline-zod/src/updatable.spec.ts:11](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/pipeline-zod/src/updatable.spec.ts#L11) | Unresolved argument of zod#z.object |
| 186 | `ZOD-027` | [packages/pipeline-zod/src/updatable.spec.ts:81](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/pipeline-zod/src/updatable.spec.ts#L81) | Unresolved argument of zod#z.object |
| 187 | `ZOD-027` | [packages/pipeline-zod/src/updatable.spec.ts:83](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/pipeline-zod/src/updatable.spec.ts#L83) | Unresolved argument of zod#z.object |
| 188 | `ZOD-027` | [packages/pipeline-zod/src/updatable.spec.ts:113](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/pipeline-zod/src/updatable.spec.ts#L113) | Unresolved argument of zod#z.object |
| 189 | `ZOD-027` | [packages/pipeline-zod/src/updatable.spec.ts:115](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/pipeline-zod/src/updatable.spec.ts#L115) | Unresolved argument of zod#z.object |
| 190 | `ZOD-027` | [packages/pipeline-zod/src/zod-validation.behavior.spec.ts:55](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/pipeline-zod/src/zod-validation.behavior.spec.ts#L55) | Unresolved argument of zod#z.object |
| 191 | `ZOD-031` | [api/src/roles/application/cqrs/queries/get-roles.query.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/roles/application/cqrs/queries/get-roles.query.ts#L9) | Unresolved argument of zod#z.array |
| 192 | `ZOD-056` | [api/src/auths/application/cqrs/commands/refresh-auth.command.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/commands/refresh-auth.command.ts#L9) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 193 | `ZOD-056` | [api/src/auths/application/cqrs/commands/refresh-auth.command.ts:10](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/commands/refresh-auth.command.ts#L10) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 194 | `ZOD-056` | [api/src/auths/application/cqrs/commands/revoke-auth.command.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/commands/revoke-auth.command.ts#L9) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 195 | `ZOD-056` | [api/src/auths/application/cqrs/commands/revoke-auth.command.ts:10](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/commands/revoke-auth.command.ts#L10) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 196 | `ZOD-056` | [api/src/auths/application/cqrs/commands/start-auth.command.ts:11](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/commands/start-auth.command.ts#L11) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 197 | `ZOD-056` | [api/src/auths/application/cqrs/commands/start-auth.command.ts:12](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/commands/start-auth.command.ts#L12) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 198 | `ZOD-056` | [api/src/auths/application/cqrs/queries/get-auth-by-consumed-token-hash.query.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/queries/get-auth-by-consumed-token-hash.query.ts#L9) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 199 | `ZOD-056` | [api/src/auths/application/cqrs/queries/get-auth-by-token-hash.query.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/queries/get-auth-by-token-hash.query.ts#L9) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 200 | `ZOD-056` | [api/src/auths/application/cqrs/queries/get-user-permission-rules.query.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/queries/get-user-permission-rules.query.ts#L9) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 201 | `ZOD-056` | [api/src/auths/application/cqrs/queries/get-user-permission-rules.query.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/auths/application/cqrs/queries/get-user-permission-rules.query.ts#L9) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 202 | `ZOD-056` | [api/src/roles/application/cqrs/commands/create-role.command.ts:11](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/roles/application/cqrs/commands/create-role.command.ts#L11) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 203 | `ZOD-056` | [api/src/roles/application/cqrs/commands/rename-role.command.ts:11](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/roles/application/cqrs/commands/rename-role.command.ts#L11) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 204 | `ZOD-056` | [api/src/roles/application/cqrs/queries/get-roles.query.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/roles/application/cqrs/queries/get-roles.query.ts#L9) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 205 | `ZOD-056` | [api/src/users/application/cqrs/commands/create-user.command.ts:12](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/commands/create-user.command.ts#L12) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 206 | `ZOD-056` | [api/src/users/application/cqrs/commands/create-user.command.ts:18](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/commands/create-user.command.ts#L18) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 207 | `ZOD-056` | [api/src/users/application/cqrs/queries/get-user-capabilities.query.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/queries/get-user-capabilities.query.ts#L9) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 208 | `ZOD-056` | [api/src/users/application/cqrs/queries/get-user-capabilities.query.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/queries/get-user-capabilities.query.ts#L9) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 209 | `ZOD-056` | [api/src/users/application/cqrs/queries/get-user-overview.query.ts:9](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/queries/get-user-overview.query.ts#L9) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 210 | `ZOD-056` | [api/src/users/application/cqrs/queries/get-user.query.ts:13](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/api/src/users/application/cqrs/queries/get-user.query.ts#L13) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 211 | `ZOD-056` | [integration/nestjs/invoices.ts:21](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/integration/nestjs/invoices.ts#L21) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 212 | `ZOD-056` | [integration/nestjs/invoices.ts:21](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/integration/nestjs/invoices.ts#L21) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 213 | `ZOD-056` | [integration/nestjs/tickets.ts:25](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/integration/nestjs/tickets.ts#L25) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 214 | `ZOD-056` | [packages/pipeline-zod/src/updatable.spec.ts:13](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/pipeline-zod/src/updatable.spec.ts#L13) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 215 | `ZOD-056` | [packages/pipeline-zod/src/updatable.spec.ts:15](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/pipeline-zod/src/updatable.spec.ts#L15) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 216 | `ZOD-056` | [packages/pipeline-zod/src/updatable.spec.ts:113](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/pipeline-zod/src/updatable.spec.ts#L113) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 217 | `ZOD-056` | [packages/pipeline-zod/src/zod-validation.behavior.spec.ts:57](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/pipeline-zod/src/zod-validation.behavior.spec.ts#L57) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 218 | `ZOD-056` | [packages/pipeline-zod/src/zod-validation.behavior.spec.ts:58](https://github.com/aristoteliss/ddd-cqrs/blob/83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1/packages/pipeline-zod/src/zod-validation.behavior.spec.ts#L58) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 857 | 16 | 0 |
| `vitest` | 5.1.1 | 0 | 365 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 236 | 56 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 102 | 36 |
| `pino` | 10.4.0 | 0 | 28 | 2 | 27 |
| `jose` | 6.2.18 | 0 | 44 | 12 | 0 |
| `@mikro-orm/core` | 7.2.11 | 0 | 19 | 14 | 0 |
| `@nestjs/cqrs` | 12.1.3 | 0 | 7 | 9 | 0 |
| `fastify` | 5.12.8 | 0 | 6 | 3 | 3 |
| `express` | 5.3.0 | 0 | 5 | 2 | 1 |
| `bullmq` | 5.81.5 | 0 | 0 | 0 | 6 |
| `astro` | 7.4.13 | 0 | 5 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.11 | 0 | 4 | 0 | 0 |
| `@nestjs/core` | 12.5.1 | 0 | 1 | 2 | 0 |
| `@nestjs/platform-fastify` | 12.5.1 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,577** | **218** | **73** |

<details>
<summary>Results by rule (77 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 4 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 5 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 1 | 0 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-004`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L224-L226) | 0 | 0 | 1 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-009`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L228-L230) | 0 | 0 | 0 | 1 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 0 | 1 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 0 | 0 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 1 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 0 | 0 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 1 |
| [`FASTIFY-020`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L667-L670) | 0 | 0 | 1 | 0 |
| [`FASTIFY-023`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L285-L294) | 0 | 1 | 0 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 12 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 20 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 4 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 20 | 0 | 0 |
| [`MIKRO-001`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) | 0 | 3 | 2 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-004`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33) | 0 | 1 | 0 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 13 | 0 | 0 |
| [`MIKRO-008`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L556-L560) | 0 | 0 | 5 | 0 |
| [`MIKRO-009`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565) | 0 | 0 | 5 | 0 |
| [`MIKRO-010`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L556-L560) | 0 | 0 | 1 | 0 |
| [`MIKRO-011`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565) | 0 | 0 | 1 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 1 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 4 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 2 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 7 | 6 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 2 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 17 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 17 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 17 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 17 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 0 | 17 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 17 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 0 | 0 | 1 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 17 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 17 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 7 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 7 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 7 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 6 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 8 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 7 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 7 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 6 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 177 | 2 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 498 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 170 | 14 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 12 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 89 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 226 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 17 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 21 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 10 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 2 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 95 | 26 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 6 | 1 | 0 |
| [`ZOD-039`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2079-L2088) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 127 | 27 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `bullmq` 5.81.5 (rules cover 6.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `cookie-parser`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/starlight`, `@biomejs/biome`, `@casl/ability`, `@fastify/secure-session`, `@keyv/redis`, `@libsql/client`, `@mikro-orm/libsql`, `@mikro-orm/migrations`, `@mikro-orm/sql`, `@nestjs/common`, `@nestjs/platform-express`, `@openfeature/server-sdk`, `@opentelemetry/api`, `@opentelemetry/core`, `@opentelemetry/exporter-trace-otlp-grpc`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@redis/client`, `@testcontainers/redis`, `@types/cookie-parser`, `@types/express`, `@types/node`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `cache-manager`, `cockatiel`, `keyv`, `pino-http`, `pino-pretty`, `rate-limiter-flexible`, `reflect-metadata`, `starlight-links-validator`, `starlight-theme-nova`, `starlight-typedoc`, `testcontainers`, `typedoc`, `typedoc-plugin-markdown`, `typedoc-plugin-mdn-links`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aristoteliss/ddd-cqrs.git
cd ddd-cqrs
git checkout 83dd3080a5d11b6a99cfbc6c6cbbb2b0779477e1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
