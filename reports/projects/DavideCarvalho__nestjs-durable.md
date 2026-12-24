# DavideCarvalho/nestjs-durable

The scan reported 4 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [DavideCarvalho/nestjs-durable](https://github.com/DavideCarvalho/nestjs-durable), "Durable cross-app workflows for NestJS" |
| Commit | [`314dce1`](https://github.com/DavideCarvalho/nestjs-durable/tree/314dce110f69795e70a548d7cb9f62c8afabdd46) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 988 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,329 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 1,742 | The code follows the rule |
| Open | 299 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 284 | The rule does not concern this place or the installed version |
| **Total** | **2,329** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DavideCarvalho__nestjs-durable.csv](DavideCarvalho__nestjs-durable.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-008`, 3 places

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Not reviewed |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 2. Warning: `TYPEORM-011`, 1 place

| | |
|---|---|
| Rule | `TYPEORM-011` ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535)) |
| Severity | Warning |
| Library | `typeorm` 1.1.4 |
| Review | Not reviewed |

**Problem.** DataSource.query() forwards the SQL text to the driver verbatim, so interpolated runtime values bypass parameter binding.

**Fix.** Use parameters: dataSource.query('SELECT * FROM users WHERE id = $1', [id]), or express the query with the query builder.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 223 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| No separate reason recorded | 31 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 20 | Another function builds it. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| The call cannot be followed | 6 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 6 | It comes from other components or from a condition. |
| **Total** | **299** | |

The scan also recorded these project-wide gaps:

- No verified application entry
- No verified release binding for @nestjs/core (missing lock evidence for @nestjs/common)
- Cannot resolve configuration ([website/next.config.mjs:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/next.config.mjs#L1))
- Incomplete registration scope for AppModule ([packages/diagnostics/test/diagnostics-node.ts:67](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/diagnostics/test/diagnostics-node.ts#L67))
- Unverified application startup ([packages/dashboard/src/server/app-scope.e2e.spec.ts:124](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/server/app-scope.e2e.spec.ts#L124))
- Unverified application startup ([packages/dashboard/src/server/authorization.e2e.spec.ts:80](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/server/authorization.e2e.spec.ts#L80))
- Unverified application startup ([packages/dashboard/src/server/console-authorize.arrow-class.spec.ts:29](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/server/console-authorize.arrow-class.spec.ts#L29))
- Unverified application startup ([packages/dashboard/src/server/console-authorize.spec.ts:475](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/server/console-authorize.spec.ts#L475))
- Unverified application startup ([packages/dashboard/src/server/console-authorize.spec.ts:91](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/server/console-authorize.spec.ts#L91))
- Unverified application startup ([packages/dashboard/src/server/console-http.spec.ts:66](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/server/console-http.spec.ts#L66))
- and 10 more

<details>
<summary>All 299 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [packages/nestjs/src/single-step-consumer.db.spec.ts:118](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/single-step-consumer.db.spec.ts#L118) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-002` | [packages/transport-bullmq/src/bullmq-consumers.db.spec.ts:85](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-consumers.db.spec.ts#L85) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-002` | [packages/transport-bullmq/src/bullmq-consumers.db.spec.ts:108](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-consumers.db.spec.ts#L108) | Unresolved argument of bullmq#Queue |
| 4 | `BULLMQ-002` | [packages/transport-bullmq/src/bullmq-consumers.db.spec.ts:232](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-consumers.db.spec.ts#L232) | Unresolved argument of bullmq#Queue |
| 5 | `BULLMQ-002` | [packages/transport-bullmq/src/bullmq-result-batches.db.spec.ts:133](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-result-batches.db.spec.ts#L133) | Unresolved argument of bullmq#Queue |
| 6 | `BULLMQ-002` | [packages/transport-bullmq/src/bullmq-result-batches.db.spec.ts:214](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-result-batches.db.spec.ts#L214) | Unresolved argument of bullmq#Queue |
| 7 | `BULLMQ-002` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:355](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L355) | Unresolved argument of bullmq#Queue |
| 8 | `BULLMQ-002` | [packages/transport-bullmq/src/bullmq-transport.ts:1032](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L1032) | Unresolved argument of bullmq#Queue |
| 9 | `BULLMQ-002` | [packages/transport-bullmq/src/dispatched-turn-recovery.db.spec.ts:66](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/dispatched-turn-recovery.db.spec.ts#L66) | Unresolved argument of bullmq#Queue |
| 10 | `BULLMQ-002` | [packages/transport-bullmq/src/drain-delay.db.spec.ts:73](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/drain-delay.db.spec.ts#L73) | Unresolved argument of bullmq#Queue |
| 11 | `BULLMQ-002` | [packages/transport-bullmq/src/grouped-task-queues.db.spec.ts:113](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/grouped-task-queues.db.spec.ts#L113) | Unresolved argument of bullmq#Queue |
| 12 | `BULLMQ-002` | [packages/transport-bullmq/src/grouped-task-queues.db.spec.ts:126](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/grouped-task-queues.db.spec.ts#L126) | Unresolved argument of bullmq#Queue |
| 13 | `BULLMQ-002` | [packages/transport-bullmq/src/grouped-task-queues.db.spec.ts:145](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/grouped-task-queues.db.spec.ts#L145) | Unresolved argument of bullmq#Queue |
| 14 | `BULLMQ-002` | [packages/transport-bullmq/src/grouped-task-queues.db.spec.ts:170](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/grouped-task-queues.db.spec.ts#L170) | Unresolved argument of bullmq#Queue |
| 15 | `BULLMQ-002` | [packages/transport-bullmq/src/grouped-task-queues.db.spec.ts:225](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/grouped-task-queues.db.spec.ts#L225) | Unresolved argument of bullmq#Queue |
| 16 | `BULLMQ-002` | [packages/transport-bullmq/src/reply-routing.db.spec.ts:176](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/reply-routing.db.spec.ts#L176) | Unresolved argument of bullmq#Queue |
| 17 | `BULLMQ-002` | [packages/transport-bullmq/src/reply-routing.db.spec.ts:209](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/reply-routing.db.spec.ts#L209) | Unresolved argument of bullmq#Queue |
| 18 | `BULLMQ-002` | [packages/transport-bullmq/src/reply-routing.db.spec.ts:210](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/reply-routing.db.spec.ts#L210) | Unresolved argument of bullmq#Queue |
| 19 | `BULLMQ-002` | [packages/transport-bullmq/src/step-attempt-start.db.spec.ts:96](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/step-attempt-start.db.spec.ts#L96) | Unresolved argument of bullmq#Queue |
| 20 | `BULLMQ-002` | [packages/transport-bullmq/src/workflow-task-state.db.spec.ts:87](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/workflow-task-state.db.spec.ts#L87) | Unresolved argument of bullmq#Queue |
| 21 | `BULLMQ-003` | [packages/transport-bullmq/src/bullmq-result-batches.db.spec.ts:152](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-result-batches.db.spec.ts#L152) | Unresolved argument of bullmq#Worker |
| 22 | `BULLMQ-003` | [packages/transport-bullmq/src/bullmq-result-batches.db.spec.ts:216](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-result-batches.db.spec.ts#L216) | Unresolved argument of bullmq#Worker |
| 23 | `BULLMQ-003` | [packages/transport-bullmq/src/bullmq-transport.ts:918](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L918) | Unresolved argument of bullmq#Worker |
| 24 | `BULLMQ-003` | [packages/transport-bullmq/src/dispatched-turn-recovery.db.spec.ts:89](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/dispatched-turn-recovery.db.spec.ts#L89) | Unresolved argument of bullmq#Worker |
| 25 | `BULLMQ-003` | [packages/transport-bullmq/src/drain-delay.db.spec.ts:69](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/drain-delay.db.spec.ts#L69) | Unresolved argument of bullmq#Worker |
| 26 | `BULLMQ-003` | [packages/transport-bullmq/src/step-attempt-start.db.spec.ts:70](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/step-attempt-start.db.spec.ts#L70) | Unresolved argument of bullmq#Worker |
| 27 | `BULLMQ-003` | [packages/transport-bullmq/src/workflow-task-state.db.spec.ts:61](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/workflow-task-state.db.spec.ts#L61) | Unresolved argument of bullmq#Worker |
| 28 | `BULLMQ-003` | [packages/transport-bullmq/src/workflow-task-state.db.spec.ts:75](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/workflow-task-state.db.spec.ts#L75) | Unresolved argument of bullmq#Worker |
| 29 | `DRIZZLE-005` | [packages/store-drizzle/src/pg/drizzle-pg-state-store.ts:965](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/drizzle-pg-state-store.ts#L965) | Unresolved argument of drizzle-orm#sql.join |
| 30 | `DRIZZLE-005` | [packages/store-drizzle/src/pg/drizzle-pg-state-store.ts:1991](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/drizzle-pg-state-store.ts#L1991) | Unresolved argument of drizzle-orm#sql.join |
| 31 | `DRIZZLE-005` | [packages/store-drizzle/src/pg/drizzle-pg-state-store.ts:2009](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/drizzle-pg-state-store.ts#L2009) | Unresolved argument of drizzle-orm#sql.join |
| 32 | `DRIZZLE-005` | [packages/store-drizzle/src/pg/drizzle-pg-state-store.ts:2053](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/drizzle-pg-state-store.ts#L2053) | Unresolved argument of drizzle-orm#sql.join |
| 33 | `DRIZZLE-005` | [packages/store-drizzle/src/pg/drizzle-pg-state-store.ts:2065](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/drizzle-pg-state-store.ts#L2065) | Unresolved argument of drizzle-orm#sql.join |
| 34 | `DRIZZLE-005` | [packages/store-drizzle/src/pg/executor.ts:30](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/executor.ts#L30) | Unresolved argument of drizzle-orm#sql.join |
| 35 | `DRIZZLE-008` | [packages/store-drizzle/src/drizzle-state-store.ts:1168](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/drizzle-state-store.ts#L1168) | Unresolved argument of drizzle-orm#sql.raw |
| 36 | `DRIZZLE-008` | [packages/store-drizzle/src/pg/ddl.ts:252](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/ddl.ts#L252) | Unresolved argument of drizzle-orm#sql.raw |
| 37 | `DRIZZLE-008` | [packages/store-drizzle/src/pg/ddl.ts:265](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/ddl.ts#L265) | Unresolved argument of drizzle-orm#sql.raw |
| 38 | `DRIZZLE-008` | [packages/store-drizzle/src/pg/ddl.ts:309](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/ddl.ts#L309) | Unresolved argument of drizzle-orm#sql.raw |
| 39 | `DRIZZLE-008` | [packages/store-drizzle/src/pg/ddl.ts:331](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/ddl.ts#L331) | Unresolved argument of drizzle-orm#sql.raw |
| 40 | `DRIZZLE-008` | [packages/store-drizzle/src/pg/drizzle-pg-state-store.ts:1207](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/drizzle-pg-state-store.ts#L1207) | Unresolved argument of drizzle-orm#sql.raw |
| 41 | `DRIZZLE-008` | [packages/store-drizzle/src/pg/drizzle-pg-state-store.ts:2061](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/drizzle-pg-state-store.ts#L2061) | Unresolved argument of drizzle-orm#sql.raw |
| 42 | `DRIZZLE-008` | [packages/store-drizzle/src/pg/executor.ts:26](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/executor.ts#L26) | Unresolved argument of drizzle-orm#sql.raw |
| 43 | `DRIZZLE-008` | [packages/store-drizzle/src/pg/executor.ts:29](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/executor.ts#L29) | Unresolved argument of drizzle-orm#sql.raw |
| 44 | `IOREDIS-009` | [packages/admission-redis/src/redis-admission-backend.ts:192](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/admission-redis/src/redis-admission-backend.ts#L192) | Cannot verify ioredis#Redis protocol |
| 45 | `IOREDIS-009` | [packages/transport-bullmq/src/bullmq-consumers.db.spec.ts:193](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-consumers.db.spec.ts#L193) | Cannot verify ioredis#Redis protocol |
| 46 | `IOREDIS-009` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:194](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L194) | Cannot verify ioredis#Redis protocol |
| 47 | `IOREDIS-009` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:263](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L263) | Cannot verify ioredis#Redis protocol |
| 48 | `IOREDIS-009` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:445](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L445) | Cannot verify ioredis#Redis protocol |
| 49 | `IOREDIS-009` | [packages/transport-bullmq/src/bullmq-transport.ts:1576](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L1576) | Cannot verify ioredis#Redis protocol |
| 50 | `IOREDIS-009` | [packages/transport-bullmq/src/bullmq-transport.ts:2344](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L2344) | Cannot verify ioredis#Redis protocol |
| 51 | `IOREDIS-009` | [packages/transport-bullmq/src/reply-routing.db.spec.ts:249](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/reply-routing.db.spec.ts#L249) | Cannot verify ioredis#Redis protocol |
| 52 | `IOREDIS-009` | [packages/transport-bullmq/src/two-instances-after-sleep.db.spec.ts:71](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/two-instances-after-sleep.db.spec.ts#L71) | Cannot verify ioredis#Redis protocol |
| 53 | `IOREDIS-009` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:55](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L55) | Cannot verify ioredis#Redis protocol |
| 54 | `IOREDIS-009` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:76](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L76) | Cannot verify ioredis#Redis protocol |
| 55 | `IOREDIS-009` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:129](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L129) | Cannot verify ioredis#Redis protocol |
| 56 | `IOREDIS-009` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:223](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L223) | Cannot verify ioredis#Redis protocol |
| 57 | `IOREDIS-010` | [packages/admission-redis/src/redis-admission-backend.ts:192](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/admission-redis/src/redis-admission-backend.ts#L192) | Cannot verify ioredis#Redis sentinels |
| 58 | `IOREDIS-010` | [packages/transport-bullmq/src/bullmq-consumers.db.spec.ts:193](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-consumers.db.spec.ts#L193) | Cannot verify ioredis#Redis sentinels |
| 59 | `IOREDIS-010` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:194](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L194) | Cannot verify ioredis#Redis sentinels |
| 60 | `IOREDIS-010` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:263](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L263) | Cannot verify ioredis#Redis sentinels |
| 61 | `IOREDIS-010` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:445](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L445) | Cannot verify ioredis#Redis sentinels |
| 62 | `IOREDIS-010` | [packages/transport-bullmq/src/bullmq-transport.ts:1576](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L1576) | Cannot verify ioredis#Redis sentinels |
| 63 | `IOREDIS-010` | [packages/transport-bullmq/src/bullmq-transport.ts:2344](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L2344) | Cannot verify ioredis#Redis sentinels |
| 64 | `IOREDIS-010` | [packages/transport-bullmq/src/reply-routing.db.spec.ts:249](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/reply-routing.db.spec.ts#L249) | Cannot verify ioredis#Redis sentinels |
| 65 | `IOREDIS-010` | [packages/transport-bullmq/src/two-instances-after-sleep.db.spec.ts:71](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/two-instances-after-sleep.db.spec.ts#L71) | Cannot verify ioredis#Redis sentinels |
| 66 | `IOREDIS-010` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:55](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L55) | Cannot verify ioredis#Redis sentinels |
| 67 | `IOREDIS-010` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:76](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L76) | Cannot verify ioredis#Redis sentinels |
| 68 | `IOREDIS-010` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:129](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L129) | Cannot verify ioredis#Redis sentinels |
| 69 | `IOREDIS-010` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:223](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L223) | Cannot verify ioredis#Redis sentinels |
| 70 | `IOREDIS-011` | [packages/admission-redis/src/redis-admission-backend.ts:192](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/admission-redis/src/redis-admission-backend.ts#L192) | Cannot verify ioredis#Redis name |
| 71 | `IOREDIS-011` | [packages/transport-bullmq/src/bullmq-consumers.db.spec.ts:193](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-consumers.db.spec.ts#L193) | Cannot verify ioredis#Redis name |
| 72 | `IOREDIS-011` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:194](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L194) | Cannot verify ioredis#Redis name |
| 73 | `IOREDIS-011` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:263](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L263) | Cannot verify ioredis#Redis name |
| 74 | `IOREDIS-011` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:445](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L445) | Cannot verify ioredis#Redis name |
| 75 | `IOREDIS-011` | [packages/transport-bullmq/src/bullmq-transport.ts:1576](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L1576) | Cannot verify ioredis#Redis name |
| 76 | `IOREDIS-011` | [packages/transport-bullmq/src/bullmq-transport.ts:2344](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L2344) | Cannot verify ioredis#Redis name |
| 77 | `IOREDIS-011` | [packages/transport-bullmq/src/reply-routing.db.spec.ts:249](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/reply-routing.db.spec.ts#L249) | Cannot verify ioredis#Redis name |
| 78 | `IOREDIS-011` | [packages/transport-bullmq/src/two-instances-after-sleep.db.spec.ts:71](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/two-instances-after-sleep.db.spec.ts#L71) | Cannot verify ioredis#Redis name |
| 79 | `IOREDIS-011` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:55](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L55) | Cannot verify ioredis#Redis name |
| 80 | `IOREDIS-011` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:76](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L76) | Cannot verify ioredis#Redis name |
| 81 | `IOREDIS-011` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:129](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L129) | Cannot verify ioredis#Redis name |
| 82 | `IOREDIS-011` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:223](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L223) | Cannot verify ioredis#Redis name |
| 83 | `IOREDIS-016` | [packages/admission-redis/src/redis-admission-backend.ts:192](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/admission-redis/src/redis-admission-backend.ts#L192) | Cannot verify ioredis#Redis retryStrategy |
| 84 | `IOREDIS-016` | [packages/transport-bullmq/src/bullmq-consumers.db.spec.ts:193](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-consumers.db.spec.ts#L193) | Cannot verify ioredis#Redis retryStrategy |
| 85 | `IOREDIS-016` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:194](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L194) | Cannot verify ioredis#Redis retryStrategy |
| 86 | `IOREDIS-016` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:263](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L263) | Cannot verify ioredis#Redis retryStrategy |
| 87 | `IOREDIS-016` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:445](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L445) | Cannot verify ioredis#Redis retryStrategy |
| 88 | `IOREDIS-016` | [packages/transport-bullmq/src/bullmq-transport.ts:1576](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L1576) | Cannot verify ioredis#Redis retryStrategy |
| 89 | `IOREDIS-016` | [packages/transport-bullmq/src/bullmq-transport.ts:2344](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L2344) | Cannot verify ioredis#Redis retryStrategy |
| 90 | `IOREDIS-016` | [packages/transport-bullmq/src/reply-routing.db.spec.ts:249](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/reply-routing.db.spec.ts#L249) | Cannot verify ioredis#Redis retryStrategy |
| 91 | `IOREDIS-016` | [packages/transport-bullmq/src/two-instances-after-sleep.db.spec.ts:71](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/two-instances-after-sleep.db.spec.ts#L71) | Cannot verify ioredis#Redis retryStrategy |
| 92 | `IOREDIS-016` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:55](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L55) | Cannot verify ioredis#Redis retryStrategy |
| 93 | `IOREDIS-016` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:76](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L76) | Cannot verify ioredis#Redis retryStrategy |
| 94 | `IOREDIS-016` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:129](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L129) | Cannot verify ioredis#Redis retryStrategy |
| 95 | `IOREDIS-016` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:223](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L223) | Cannot verify ioredis#Redis retryStrategy |
| 96 | `IOREDIS-017` | [packages/admission-redis/src/redis-admission-backend.ts:192](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/admission-redis/src/redis-admission-backend.ts#L192) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 97 | `IOREDIS-017` | [packages/transport-bullmq/src/bullmq-consumers.db.spec.ts:193](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-consumers.db.spec.ts#L193) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 98 | `IOREDIS-017` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:194](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L194) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 99 | `IOREDIS-017` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:263](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L263) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 100 | `IOREDIS-017` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:445](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L445) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 101 | `IOREDIS-017` | [packages/transport-bullmq/src/bullmq-transport.ts:1576](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L1576) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 102 | `IOREDIS-017` | [packages/transport-bullmq/src/bullmq-transport.ts:2344](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L2344) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 103 | `IOREDIS-017` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:55](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L55) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 104 | `IOREDIS-017` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:76](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L76) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 105 | `IOREDIS-017` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:129](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L129) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 106 | `IOREDIS-017` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:223](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L223) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 107 | `IOREDIS-019` | [packages/admission-redis/src/redis-admission-backend.ts:192](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/admission-redis/src/redis-admission-backend.ts#L192) | Cannot verify ioredis#Redis himportFieldsets |
| 108 | `IOREDIS-019` | [packages/transport-bullmq/src/bullmq-consumers.db.spec.ts:193](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-consumers.db.spec.ts#L193) | Cannot verify ioredis#Redis himportFieldsets |
| 109 | `IOREDIS-019` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:194](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L194) | Cannot verify ioredis#Redis himportFieldsets |
| 110 | `IOREDIS-019` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:263](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L263) | Cannot verify ioredis#Redis himportFieldsets |
| 111 | `IOREDIS-019` | [packages/transport-bullmq/src/bullmq-transport.db.spec.ts:445](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.db.spec.ts#L445) | Cannot verify ioredis#Redis himportFieldsets |
| 112 | `IOREDIS-019` | [packages/transport-bullmq/src/bullmq-transport.ts:1576](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L1576) | Cannot verify ioredis#Redis himportFieldsets |
| 113 | `IOREDIS-019` | [packages/transport-bullmq/src/bullmq-transport.ts:2344](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/bullmq-transport.ts#L2344) | Cannot verify ioredis#Redis himportFieldsets |
| 114 | `IOREDIS-019` | [packages/transport-bullmq/src/reply-routing.db.spec.ts:249](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/reply-routing.db.spec.ts#L249) | Cannot verify ioredis#Redis himportFieldsets |
| 115 | `IOREDIS-019` | [packages/transport-bullmq/src/two-instances-after-sleep.db.spec.ts:71](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/two-instances-after-sleep.db.spec.ts#L71) | Cannot verify ioredis#Redis himportFieldsets |
| 116 | `IOREDIS-019` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:55](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L55) | Cannot verify ioredis#Redis himportFieldsets |
| 117 | `IOREDIS-019` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:76](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L76) | Cannot verify ioredis#Redis himportFieldsets |
| 118 | `IOREDIS-019` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:129](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L129) | Cannot verify ioredis#Redis himportFieldsets |
| 119 | `IOREDIS-019` | [packages/transport-bullmq/src/worker-registry.db.spec.ts:223](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-bullmq/src/worker-registry.db.spec.ts#L223) | Cannot verify ioredis#Redis himportFieldsets |
| 120 | `JOSE-011` | [packages/nestjs/src/tenant-auth-guide.spec.ts:154](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenant-auth-guide.spec.ts#L154) | Unresolved argument of jose#SignJWT |
| 121 | `MIKRO-PG-001` | [packages/store-mikro-orm/src/mikro-orm-state-store.db.spec.ts:83](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-mikro-orm/src/mikro-orm-state-store.db.spec.ts#L83) | Unresolved argument of @mikro-orm/postgresql#MikroORM.init |
| 122 | `NEST-ASYNC-CONTEXT-001` | [packages/dashboard/src/server/app-scope.ts:53](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/server/app-scope.ts#L53) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 123 | `NEST-ASYNC-CONTEXT-001` | [packages/dashboard/src/server/federation.ts:69](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/server/federation.ts#L69) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 124 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/context-rehydrate.spec.ts:24](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/context-rehydrate.spec.ts#L24) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 125 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy-chain.spec.ts:86](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy-chain.spec.ts#L86) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 126 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy-chain.spec.ts:96](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy-chain.spec.ts#L96) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 127 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy-chain.spec.ts:105](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy-chain.spec.ts#L105) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 128 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy-chain.spec.ts:116](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy-chain.spec.ts#L116) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 129 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy-chain.spec.ts:128](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy-chain.spec.ts#L128) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 130 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy-chain.spec.ts:129](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy-chain.spec.ts#L129) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 131 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy-chain.spec.ts:137](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy-chain.spec.ts#L137) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 132 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy-chain.spec.ts:215](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy-chain.spec.ts#L215) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 133 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy-chain.spec.ts:219](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy-chain.spec.ts#L219) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 134 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy-chain.spec.ts:268](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy-chain.spec.ts#L268) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 135 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy-chain.spec.ts:279](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy-chain.spec.ts#L279) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 136 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy.spec.ts:36](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy.spec.ts#L36) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 137 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy.spec.ts:42](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy.spec.ts#L42) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 138 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy.spec.ts:69](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy.spec.ts#L69) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 139 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy.spec.ts:198](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy.spec.ts#L198) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 140 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/tenancy.ts:41](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenancy.ts#L41) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 141 | `NEST-FILTER-001` | [packages/dashboard/src/server/durable-api.controller.ts:60](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/server/durable-api.controller.ts#L60) | Unproven argument context |
| 142 | `NEST-GUARD-001` | [packages/dashboard/src/server/authorization.e2e.spec.ts:242](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/server/authorization.e2e.spec.ts#L242) | Unresolved callable member canActivate |
| 143 | `NEST-GUARD-001` | [packages/dashboard/src/server/authorization.e2e.spec.ts:247](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/server/authorization.e2e.spec.ts#L247) | Unresolved callable member canActivate |
| 144 | `NEST-JWT-001` | [packages/nestjs/src/tenant-auth-guide.spec.ts:106](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenant-auth-guide.spec.ts#L106) | Unresolved payload or options |
| 145 | `NEST-JWT-001` | [packages/nestjs/src/tenant-auth-guide.spec.ts:120](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenant-auth-guide.spec.ts#L120) | Unresolved payload or options |
| 146 | `NEST-MOD-001` | [packages/diagnostics/test/diagnostics-node.ts:69](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/diagnostics/test/diagnostics-node.ts#L69) | Unresolved import marker |
| 147 | `NEST-MOD-001` | [packages/diagnostics/test/diagnostics-node.ts:76](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/diagnostics/test/diagnostics-node.ts#L76) | Unresolved import marker |
| 148 | `NEST-MOD-002` | [packages/diagnostics/test/diagnostics-node.ts:69](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/diagnostics/test/diagnostics-node.ts#L69) | Unresolved import marker |
| 149 | `NEST-MOD-002` | [packages/diagnostics/test/diagnostics-node.ts:76](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/diagnostics/test/diagnostics-node.ts#L76) | Unresolved import marker |
| 150 | `NEST-MOD-003` | [packages/diagnostics/test/diagnostics-node.ts:69](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/diagnostics/test/diagnostics-node.ts#L69) | Unresolved import marker |
| 151 | `NEST-MOD-003` | [packages/diagnostics/test/diagnostics-node.ts:76](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/diagnostics/test/diagnostics-node.ts#L76) | Unresolved import marker |
| 152 | `NEST-MOD-004` | [packages/diagnostics/test/diagnostics-node.ts:69](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/diagnostics/test/diagnostics-node.ts#L69) | Unresolved collection entry |
| 153 | `NEST-MOD-004` | [packages/diagnostics/test/diagnostics-node.ts:76](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/diagnostics/test/diagnostics-node.ts#L76) | Unresolved collection entry |
| 154 | `NEST-MOD-005` | [packages/diagnostics/test/diagnostics-node.ts:69](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/diagnostics/test/diagnostics-node.ts#L69) | Unresolved collection entry |
| 155 | `NEST-MOD-005` | [packages/diagnostics/test/diagnostics-node.ts:76](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/diagnostics/test/diagnostics-node.ts#L76) | Unresolved collection entry |
| 156 | `NEXT-APP-001` | [website/app/(home)/page.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/%28home%29/page.tsx#L1) | - |
| 157 | `NEXT-APP-001` | [website/app/api/search/route.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/api/search/route.ts#L1) | - |
| 158 | `NEXT-APP-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 159 | `NEXT-APP-001` | [website/app/llms-full.txt/route.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms-full.txt/route.ts#L1) | - |
| 160 | `NEXT-APP-001` | [website/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 161 | `NEXT-APP-001` | [website/app/llms.txt/route.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms.txt/route.ts#L1) | - |
| 162 | `NEXT-APP-001` | [website/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/og/docs/%5B...slug%5D/route.tsx#L1) | - |
| 163 | `NEXT-CONFIG-001` | [website/next.config.mjs:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 164 | `NEXT-CONFIG-002` | [website/next.config.mjs:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/next.config.mjs#L1) | Unresolved configuration field distDir |
| 165 | `NEXT-CONFIG-003` | [website/next.config.mjs:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/next.config.mjs#L1) | Unresolved configuration field basePath |
| 166 | `NEXT-EXPORT-001` | [website/next.config.mjs:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/next.config.mjs#L1) | Unresolved configuration combination |
| 167 | `NEXT-FETCH-001` | [website/app/(home)/layout.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/%28home%29/layout.tsx#L1) | Unresolved nested view calls |
| 168 | `NEXT-FETCH-001` | [website/app/(home)/page.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/%28home%29/page.tsx#L1) | - |
| 169 | `NEXT-FETCH-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 170 | `NEXT-FETCH-001` | [website/app/docs/layout.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 171 | `NEXT-FETCH-001` | [website/app/layout.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/layout.tsx#L1) | - |
| 172 | `NEXT-GROUP-001` | [website/app/(home)/page.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/%28home%29/page.tsx#L1) | - |
| 173 | `NEXT-GROUP-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 174 | `NEXT-HANDLER-001` | [website/app/api/search/route.ts:6](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/api/search/route.ts#L6) | Unresolved entry GET |
| 175 | `NEXT-HANDLER-001` | [website/app/llms-full.txt/route.ts:5](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms-full.txt/route.ts#L5) | Unresolved result flow for GET |
| 176 | `NEXT-HANDLER-001` | [website/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:6](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L6) | Unresolved result flow for GET |
| 177 | `NEXT-HANDLER-001` | [website/app/llms.txt/route.ts:7](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms.txt/route.ts#L7) | - |
| 178 | `NEXT-HANDLER-001` | [website/app/og/docs/\[...slug\]/route.tsx:9](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/og/docs/%5B...slug%5D/route.tsx#L9) | Unresolved result flow for GET |
| 179 | `NEXT-ISR-001` | [website/app/api/search/route.ts:6](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/api/search/route.ts#L6) | Unresolved entry GET |
| 180 | `NEXT-ISR-001` | [website/app/llms-full.txt/route.ts:5](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms-full.txt/route.ts#L5) | Unresolved invocation target |
| 181 | `NEXT-ISR-001` | [website/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:6](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L6) | Unsupported invocation expression |
| 182 | `NEXT-ISR-001` | [website/app/llms.txt/route.ts:6](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms.txt/route.ts#L6) | Unsupported invocation expression |
| 183 | `NEXT-ISR-001` | [website/app/og/docs/\[...slug\]/route.tsx:9](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/og/docs/%5B...slug%5D/route.tsx#L9) | Unresolved invocation target |
| 184 | `NEXT-LAYOUT-001` | [website/app/layout.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/layout.tsx#L1) | - |
| 185 | `NEXT-LOCALE-001` | [website/next.config.mjs:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/next.config.mjs#L1) | Unresolved configuration combination |
| 186 | `NEXT-META-001` | [website/app/(home)/layout.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/%28home%29/layout.tsx#L1) | - |
| 187 | `NEXT-META-001` | [website/app/(home)/page.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/%28home%29/page.tsx#L1) | - |
| 188 | `NEXT-META-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 189 | `NEXT-META-001` | [website/app/docs/layout.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/docs/layout.tsx#L1) | - |
| 190 | `NEXT-META-001` | [website/app/layout.tsx:10](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/layout.tsx#L10) | - |
| 191 | `NEXT-RENDER-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:47](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L47) | Unresolved return for generateStaticParams |
| 192 | `NEXT-RSC-001` | [website/app/(home)/layout.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/%28home%29/layout.tsx#L1) | Unresolved nested view calls |
| 193 | `NEXT-RSC-001` | [website/app/(home)/page.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/%28home%29/page.tsx#L1) | - |
| 194 | `NEXT-RSC-001` | [website/app/api/search/route.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/api/search/route.ts#L1) | - |
| 195 | `NEXT-RSC-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 196 | `NEXT-RSC-001` | [website/app/docs/layout.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 197 | `NEXT-RSC-001` | [website/app/layout.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/layout.tsx#L1) | - |
| 198 | `NEXT-RSC-001` | [website/app/llms-full.txt/route.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms-full.txt/route.ts#L1) | - |
| 199 | `NEXT-RSC-001` | [website/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 200 | `NEXT-RSC-001` | [website/app/llms.txt/route.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms.txt/route.ts#L1) | - |
| 201 | `NEXT-RSC-001` | [website/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/og/docs/%5B...slug%5D/route.tsx#L1) | - |
| 202 | `NEXT-RSC-001` | [website/components/mdx.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/components/mdx.tsx#L1) | - |
| 203 | `NEXT-RSC-001` | [website/components/screenshot.tsx:6](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/components/screenshot.tsx#L6) | - |
| 204 | `NEXT-RSC-001` | [website/components/tenancy-diagram.tsx:6](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/components/tenancy-diagram.tsx#L6) | - |
| 205 | `NEXT-RSC-001` | [website/lib/layout.shared.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/lib/layout.shared.tsx#L1) | - |
| 206 | `NEXT-RSC-001` | [website/lib/shared.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/lib/shared.ts#L1) | - |
| 207 | `NEXT-RSC-001` | [website/lib/source.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/lib/source.ts#L1) | - |
| 208 | `NEXT-RUNTIME-002` | [website/app/(home)/layout.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/%28home%29/layout.tsx#L1) | Unresolved file contract |
| 209 | `NEXT-RUNTIME-002` | [website/app/(home)/page.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/%28home%29/page.tsx#L1) | Unresolved file contract |
| 210 | `NEXT-RUNTIME-002` | [website/app/api/search/route.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/api/search/route.ts#L1) | Unresolved file contract |
| 211 | `NEXT-RUNTIME-002` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved file contract |
| 212 | `NEXT-RUNTIME-002` | [website/app/docs/layout.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/docs/layout.tsx#L1) | Unresolved file contract |
| 213 | `NEXT-RUNTIME-002` | [website/app/layout.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/layout.tsx#L1) | Unresolved file contract |
| 214 | `NEXT-RUNTIME-002` | [website/app/llms-full.txt/route.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms-full.txt/route.ts#L1) | Unresolved file contract |
| 215 | `NEXT-RUNTIME-002` | [website/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L1) | Unresolved file contract |
| 216 | `NEXT-RUNTIME-002` | [website/app/llms.txt/route.ts:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/llms.txt/route.ts#L1) | Unresolved file contract |
| 217 | `NEXT-RUNTIME-002` | [website/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/app/og/docs/%5B...slug%5D/route.tsx#L1) | Unresolved file contract |
| 218 | `NEXT-TARGET-001` | [website/next.config.mjs:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/next.config.mjs#L1) | Unresolved configuration field target |
| 219 | `NEXT-WORKSPACE-001` | [website/next.config.mjs:1](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 220 | `PG-001` | [packages/store-drizzle/src/pg/test-database.ts:19](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/test-database.ts#L19) | Unresolved argument of pg#default.Client |
| 221 | `PG-004` | [packages/store-drizzle/src/pg/boot-in-use.db.spec.ts:33](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/boot-in-use.db.spec.ts#L33) | Unresolved condition argument of pg#default.Client |
| 222 | `PG-004` | [packages/store-drizzle/src/pg/schema-repair.db.spec.ts:30](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/schema-repair.db.spec.ts#L30) | Unresolved condition argument of pg#default.Client |
| 223 | `PG-004` | [packages/store-drizzle/src/pg/test-database.ts:19](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/test-database.ts#L19) | Unresolved argument of pg#default.Client |
| 224 | `PG-004` | [packages/store-typeorm/src/boot-in-use.db.spec.ts:34](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/boot-in-use.db.spec.ts#L34) | Unresolved condition argument of pg#default.Client |
| 225 | `PG-004` | [packages/store-typeorm/src/lifecycle-index.db.spec.ts:33](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/lifecycle-index.db.spec.ts#L33) | Unresolved condition argument of pg#default.Client |
| 226 | `PG-004` | [packages/store-typeorm/src/schema-repair.db.spec.ts:31](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/schema-repair.db.spec.ts#L31) | Unresolved condition argument of pg#default.Client |
| 227 | `PG-006` | [packages/store-drizzle/src/pg/boot-in-use.db.spec.ts:33](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/boot-in-use.db.spec.ts#L33) | Unresolved argument of pg#default.Client |
| 228 | `PG-006` | [packages/store-drizzle/src/pg/schema-repair.db.spec.ts:30](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/schema-repair.db.spec.ts#L30) | Unresolved argument of pg#default.Client |
| 229 | `PG-006` | [packages/store-drizzle/src/pg/test-database.ts:19](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/test-database.ts#L19) | Unresolved argument of pg#default.Client |
| 230 | `PG-006` | [packages/store-typeorm/src/boot-in-use.db.spec.ts:34](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/boot-in-use.db.spec.ts#L34) | Unresolved argument of pg#default.Client |
| 231 | `PG-006` | [packages/store-typeorm/src/lifecycle-index.db.spec.ts:33](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/lifecycle-index.db.spec.ts#L33) | Unresolved argument of pg#default.Client |
| 232 | `PG-006` | [packages/store-typeorm/src/schema-repair.db.spec.ts:31](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/schema-repair.db.spec.ts#L31) | Unresolved argument of pg#default.Client |
| 233 | `PG-008` | [packages/store-drizzle/src/pg/boot-in-use.db.spec.ts:33](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/boot-in-use.db.spec.ts#L33) | Cannot verify pg#default.Client text |
| 234 | `PG-008` | [packages/store-drizzle/src/pg/schema-repair.db.spec.ts:30](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/schema-repair.db.spec.ts#L30) | Cannot verify pg#default.Client text |
| 235 | `PG-008` | [packages/store-drizzle/src/pg/test-database.ts:19](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/test-database.ts#L19) | Cannot verify pg#default.Client text |
| 236 | `PG-008` | [packages/store-typeorm/src/boot-in-use.db.spec.ts:34](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/boot-in-use.db.spec.ts#L34) | Cannot verify pg#default.Client text |
| 237 | `PG-008` | [packages/store-typeorm/src/lifecycle-index.db.spec.ts:33](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/lifecycle-index.db.spec.ts#L33) | Cannot verify pg#default.Client text |
| 238 | `PG-008` | [packages/store-typeorm/src/schema-repair.db.spec.ts:31](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/schema-repair.db.spec.ts#L31) | Cannot verify pg#default.Client text |
| 239 | `PG-010` | [packages/store-drizzle/src/pg/boot-in-use.db.spec.ts:33](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/boot-in-use.db.spec.ts#L33) | Unresolved condition argument of pg#default.Client |
| 240 | `PG-010` | [packages/store-drizzle/src/pg/schema-repair.db.spec.ts:30](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/schema-repair.db.spec.ts#L30) | Unresolved condition argument of pg#default.Client |
| 241 | `PG-010` | [packages/store-drizzle/src/pg/test-database.ts:19](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/test-database.ts#L19) | Unresolved argument of pg#default.Client |
| 242 | `PG-010` | [packages/store-typeorm/src/boot-in-use.db.spec.ts:34](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/boot-in-use.db.spec.ts#L34) | Unresolved condition argument of pg#default.Client |
| 243 | `PG-010` | [packages/store-typeorm/src/lifecycle-index.db.spec.ts:33](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/lifecycle-index.db.spec.ts#L33) | Unresolved condition argument of pg#default.Client |
| 244 | `PG-010` | [packages/store-typeorm/src/schema-repair.db.spec.ts:31](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/schema-repair.db.spec.ts#L31) | Unresolved condition argument of pg#default.Client |
| 245 | `PG-011` | [packages/store-drizzle/src/pg/boot-in-use.db.spec.ts:30](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/boot-in-use.db.spec.ts#L30) | Cannot verify pg#default.Client sslnegotiation |
| 246 | `PG-011` | [packages/store-drizzle/src/pg/schema-repair.db.spec.ts:27](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/schema-repair.db.spec.ts#L27) | Cannot verify pg#default.Client sslnegotiation |
| 247 | `PG-011` | [packages/store-drizzle/src/pg/test-database.ts:14](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-drizzle/src/pg/test-database.ts#L14) | Cannot verify pg#default.Client sslnegotiation |
| 248 | `PG-011` | [packages/store-typeorm/src/boot-in-use.db.spec.ts:31](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/boot-in-use.db.spec.ts#L31) | Cannot verify pg#default.Client sslnegotiation |
| 249 | `PG-011` | [packages/store-typeorm/src/lifecycle-index.db.spec.ts:30](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/lifecycle-index.db.spec.ts#L30) | Cannot verify pg#default.Client sslnegotiation |
| 250 | `PG-011` | [packages/store-typeorm/src/schema-repair.db.spec.ts:28](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/schema-repair.db.spec.ts#L28) | Cannot verify pg#default.Client sslnegotiation |
| 251 | `REACT-001` | [website/lib/source.ts:20](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/website/lib/source.ts#L20) | Unresolved argument of react#createElement |
| 252 | `REACT-013` | [packages/dashboard/src/app/RunEvents.tsx:74](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/app/RunEvents.tsx#L74) | Unresolved argument of react#useSyncExternalStore |
| 253 | `REACT-014` | [packages/dashboard/src/app/RunEvents.tsx:74](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/app/RunEvents.tsx#L74) | Unresolved argument of react#useSyncExternalStore |
| 254 | `REACT-014` | [packages/dashboard/src/aviary-kit/shell/console-search.tsx:139](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/aviary-kit/shell/console-search.tsx#L139) | Unresolved argument of react#useSyncExternalStore |
| 255 | `TQ-QUERY-007` | [packages/dashboard/src/app/SpansTimeline.tsx:30](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/app/SpansTimeline.tsx#L30) | Cannot verify @tanstack/react-query#useQueries queries |
| 256 | `TQ-QUERY-007` | [packages/dashboard/src/app/SpansTimeline.tsx:605](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/app/SpansTimeline.tsx#L605) | Cannot verify @tanstack/react-query#useQueries queries |
| 257 | `TQ-QUERY-007` | [packages/dashboard/src/app/WorkflowGraph.tsx:89](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/app/WorkflowGraph.tsx#L89) | Cannot verify @tanstack/react-query#useQueries queries |
| 258 | `TQ-QUERY-012` | [packages/dashboard/src/app/SpansTimeline.tsx:207](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/app/SpansTimeline.tsx#L207) | Cannot verify @tanstack/react-query#useQuery enabled |
| 259 | `TQ-QUERY-012` | [packages/dashboard/src/app/runs/RunDetail.tsx:166](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/app/runs/RunDetail.tsx#L166) | Cannot verify @tanstack/react-query#useQuery enabled |
| 260 | `TQ-QUERY-012` | [packages/dashboard/src/app/runs/singleton.ts:28](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/app/runs/singleton.ts#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 261 | `TQ-QUERY-013` | [packages/dashboard/src/app/bench.tsx:194](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/dashboard/src/app/bench.tsx#L194) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 262 | `TYPEORM-011` | [packages/diagnostics/src/delivery/two-process.db.spec.ts:45](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/diagnostics/src/delivery/two-process.db.spec.ts#L45) | Unresolved argument of typeorm#DataSource |
| 263 | `TYPEORM-011` | [packages/store-typeorm/src/conformance.ts:71](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/conformance.ts#L71) | Unresolved argument of typeorm#DataSource |
| 264 | `TYPEORM-011` | [packages/store-typeorm/src/idle-cost.harness.db.spec.ts:77](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/idle-cost.harness.db.spec.ts#L77) | Unresolved argument of typeorm#DataSource |
| 265 | `TYPEORM-011` | [packages/store-typeorm/src/idle-cost.harness.db.spec.ts:83](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/idle-cost.harness.db.spec.ts#L83) | Unresolved argument of typeorm#DataSource |
| 266 | `TYPEORM-011` | [packages/store-typeorm/src/idle-cost.harness.db.spec.ts:85](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/idle-cost.harness.db.spec.ts#L85) | Unresolved argument of typeorm#DataSource |
| 267 | `TYPEORM-011` | [packages/store-typeorm/src/idle-cost.harness.db.spec.ts:114](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/idle-cost.harness.db.spec.ts#L114) | Unresolved argument of typeorm#DataSource |
| 268 | `TYPEORM-011` | [packages/store-typeorm/src/lifecycle-index.db.spec.ts:75](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/lifecycle-index.db.spec.ts#L75) | Unresolved argument of typeorm#DataSource |
| 269 | `TYPEORM-011` | [packages/store-typeorm/src/schema-option.db.spec.ts:47](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/schema-option.db.spec.ts#L47) | Unresolved argument of typeorm#DataSource |
| 270 | `TYPEORM-011` | [packages/store-typeorm/src/schema-option.db.spec.ts:48](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/schema-option.db.spec.ts#L48) | Unresolved argument of typeorm#DataSource |
| 271 | `TYPEORM-011` | [packages/store-typeorm/src/schema-option.db.spec.ts:87](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/schema-option.db.spec.ts#L87) | Unresolved argument of typeorm#DataSource |
| 272 | `TYPEORM-011` | [packages/store-typeorm/src/schema-repair.db.spec.ts:179](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/schema-repair.db.spec.ts#L179) | Unresolved argument of typeorm#DataSource |
| 273 | `TYPEORM-011` | [packages/store-typeorm/src/typeorm-state-store.db.spec.ts:42](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/typeorm-state-store.db.spec.ts#L42) | Unresolved argument of typeorm#DataSource |
| 274 | `TYPEORM-011` | [packages/store-typeorm/src/typeorm-state-store.db.spec.ts:44](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/typeorm-state-store.db.spec.ts#L44) | Unresolved argument of typeorm#DataSource |
| 275 | `TYPEORM-011` | [packages/store-typeorm/src/typeorm-state-store.db.spec.ts:46](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/typeorm-state-store.db.spec.ts#L46) | Unresolved argument of typeorm#DataSource |
| 276 | `TYPEORM-011` | [packages/transport-db/src/schema.db.spec.ts:85](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-db/src/schema.db.spec.ts#L85) | Unresolved argument of typeorm#DataSource |
| 277 | `TYPEORM-013` | [packages/store-typeorm/src/schema-option.db.spec.ts:44](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/schema-option.db.spec.ts#L44) | Unresolved argument of typeorm#DataSource |
| 278 | `TYPEORM-013` | [packages/store-typeorm/src/schema-option.db.spec.ts:85](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/schema-option.db.spec.ts#L85) | Unresolved argument of typeorm#DataSource |
| 279 | `TYPEORM-013` | [packages/store-typeorm/src/schema-option.db.spec.ts:109](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/store-typeorm/src/schema-option.db.spec.ts#L109) | Unresolved argument of typeorm#DataSource |
| 280 | `TYPEORM-013` | [packages/transport-db/src/db-transport.db.spec.ts:33](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-db/src/db-transport.db.spec.ts#L33) | Unresolved argument of typeorm#DataSource |
| 281 | `TYPEORM-013` | [packages/transport-db/src/run-dispatch.db.spec.ts:32](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-db/src/run-dispatch.db.spec.ts#L32) | Unresolved argument of typeorm#DataSource |
| 282 | `TYPEORM-013` | [packages/transport-db/src/schema.db.spec.ts:29](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-db/src/schema.db.spec.ts#L29) | Unresolved argument of typeorm#DataSource |
| 283 | `TYPEORM-013` | [packages/transport-db/src/schema.db.spec.ts:32](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-db/src/schema.db.spec.ts#L32) | Unresolved argument of typeorm#DataSource |
| 284 | `TYPEORM-013` | [packages/transport-db/src/schema.db.spec.ts:40](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-db/src/schema.db.spec.ts#L40) | Unresolved argument of typeorm#DataSource |
| 285 | `TYPEORM-013` | [packages/transport-db/src/schema.db.spec.ts:43](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/transport-db/src/schema.db.spec.ts#L43) | Unresolved argument of typeorm#DataSource |
| 286 | `VITEST-002` | [vitest.db.setup.ts:11](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/vitest.db.setup.ts#L11) | Unresolved argument of vitest#beforeEach |
| 287 | `ZOD-027` | [packages/nestjs/src/step-decorator.spec.ts:244](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/step-decorator.spec.ts#L244) | Unresolved argument of zod#z.object |
| 288 | `ZOD-027` | [packages/nestjs/src/step-decorator.spec.ts:245](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/step-decorator.spec.ts#L245) | Unresolved argument of zod#z.object |
| 289 | `ZOD-027` | [packages/nestjs/src/tenant-options.spec.ts:28](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenant-options.spec.ts#L28) | Unresolved argument of zod#z.object |
| 290 | `ZOD-027` | [packages/nestjs/src/workflow-io.spec.ts:23](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/workflow-io.spec.ts#L23) | Unresolved argument of zod#z.object |
| 291 | `ZOD-027` | [packages/nestjs/src/workflow-io.spec.ts:50](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/workflow-io.spec.ts#L50) | Unresolved argument of zod#z.object |
| 292 | `ZOD-027` | [packages/nestjs/src/workflow-io.spec.ts:64](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/workflow-io.spec.ts#L64) | Unresolved argument of zod#z.object |
| 293 | `ZOD-027` | [packages/nestjs/src/workflow-io.spec.ts:75](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/workflow-io.spec.ts#L75) | Unresolved argument of zod#z.object |
| 294 | `ZOD-056` | [packages/nestjs/src/step-decorator.spec.ts:244](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/step-decorator.spec.ts#L244) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 295 | `ZOD-056` | [packages/nestjs/src/step-decorator.spec.ts:245](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/step-decorator.spec.ts#L245) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 296 | `ZOD-056` | [packages/nestjs/src/tenant-options.spec.ts:28](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/tenant-options.spec.ts#L28) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 297 | `ZOD-056` | [packages/nestjs/src/workflow-io.spec.ts:50](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/workflow-io.spec.ts#L50) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 298 | `ZOD-056` | [packages/nestjs/src/workflow-io.spec.ts:50](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/workflow-io.spec.ts#L50) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 299 | `ZOD-056` | [packages/nestjs/src/workflow-io.spec.ts:75](https://github.com/DavideCarvalho/nestjs-durable/blob/314dce110f69795e70a548d7cb9f62c8afabdd46/packages/nestjs/src/workflow-io.spec.ts#L75) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 605 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 336 | 0 | 87 |
| `next` | 16.5.2 | 0 | 5 | 64 | 152 |
| `react` | 19.3.1 | 0 | 174 | 4 | 0 |
| `@tanstack/react-query` | 5.108.7 | 0 | 161 | 7 | 0 |
| `@nestjs/testing` | 12.7.1 | 0 | 143 | 0 | 0 |
| `ioredis` | 6.2.0 | 0 | 33 | 76 | 19 |
| `bullmq` | 6.7.14, 6.7.15 | 0 | 42 | 28 | 15 |
| `pg` | 8.23.1 | 0 | 43 | 31 | 7 |
| `typeorm` | 1.1.4 | 1 | 49 | 24 | 0 |
| `zod` | 4.6.7 | 0 | 49 | 13 | 0 |
| `drizzle-orm` | 0.45.4 | 3 | 25 | 15 | 0 |
| `@nestjs/core` | 12.7.1 | 0 | 8 | 32 | 0 |
| `vitest` | 5.1.2 | 0 | 28 | 1 | 0 |
| `@mikro-orm/core` | 7.2.14 | 0 | 10 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.14 | 0 | 9 | 1 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 3 | 2 | 2 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `jose` | 6.3.1 | 0 | 5 | 1 | 1 |
| `react-dom` | 19.3.1 | 0 | 3 | 0 | 0 |
| `mysql2` | 3.27.0 | 0 | 2 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 2 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 1 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **4** | **1,742** | **299** | **284** |

<details>
<summary>Results by rule (141 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 3 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 20 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 8 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 9 | 0 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 7 | 0 | 2 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 9 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 9 | 0 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 7 | 0 | 2 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 7 | 0 | 2 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 6 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 3 | 0 | 9 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 16 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 4 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 13 | 6 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 13 | 6 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 13 | 6 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 9 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 6 | 13 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 8 | 11 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 6 | 13 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 8 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 1 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 9 | 1 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 2 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 1 | 19 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 2 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 2 | 0 | 1 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 5 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 143 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 66 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 7 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 66 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 5 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 2 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 4 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 5 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 16 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 10 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 6 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 4 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 6 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 6 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 6 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 7 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 6 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 6 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 6 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 6 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 6 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 7 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 7 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 31 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 38 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 86 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 147 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 270 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 147 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 38 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 83 | 0 | 4 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 87 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 4 | 0 | 83 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 59 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 15 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 87 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 12 | 3 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 7 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 3 | 0 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 1 | 18 | 15 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 28 | 9 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 7 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 12 | 1 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 3 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 6 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 19 | 7 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 10 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 20 | 6 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/event-emitter`, `rxjs`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/core`, so their rules did not run.
- **No rule pack.** 82 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@aws-sdk/client-sqs`, `@base-ui/react`, `@biomejs/biome`, `@changesets/changelog-github`, `@changesets/cli`, `@dudousxd/nestjs-diagnostics`, `@dudousxd/nestjs-filter`, `@dudousxd/nestjs-filter-client`, `@dudousxd/nestjs-telescope`, `@fontsource/jetbrains-mono`, `@fontsource/sora`, `@mikro-orm/decorators`, `@mikro-orm/mysql`, `@mikro-orm/sqlite`, `@nestjs/authorization`, `@nestjs/common`, `@nestjs/idempotency`, `@nestjs/locks`, `@nestjs/outbox`, `@nestjs/platform-express`, `@nestjs/workflows`, `@opentelemetry/api`, `@opentelemetry/core`, `@opentelemetry/sdk-trace-base`, `@orama/orama`, `@prisma/adapter-better-sqlite3`, `@prisma/adapter-mariadb`, `@prisma/adapter-pg`, `@prisma/client-runtime-utils`, `@swc/core`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@tanstack/charts`, `@tanstack/intent`, `@tanstack/react-virtual`, `@testcontainers/mysql`, `@testcontainers/postgresql`, `@testcontainers/redis`, `@testing-library/dom`, `@types/better-sqlite3`, `@types/mdx`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@typescript-eslint/parser`, `@typescript-eslint/utils`, `@typescript/typescript6`, `@xyflow/react`, `better-sqlite3`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `cmdk`, `cron-parser`, `esbuild`, `eslint`, `eventemitter2`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-ui`, `happy-dom`, `lucide-react`, `nuqs`, `postcss`, `postgres`, `prisma`, `publint`, `reflect-metadata`, `serve`, `tailwind-merge`, `testcontainers`, `ts-morph`, `tsup`, `turbo`, `tw-animate-css`, `typescript`, `unplugin-swc`, `vite-node`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DavideCarvalho/nestjs-durable.git
cd nestjs-durable
git checkout 314dce110f69795e70a548d7cb9f62c8afabdd46
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
