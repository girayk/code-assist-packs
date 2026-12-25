# Cadenway/cadenway-service-kit

The scan reported no problems. 131 of the 1,201 checks stayed open.

| | |
|---|---|
| Project | [Cadenway/cadenway-service-kit](https://github.com/Cadenway/cadenway-service-kit), "Shared runtime packages for Cadenway NestJS services and gateways." |
| Commit | [`d70bafa`](https://github.com/Cadenway/cadenway-service-kit/tree/d70bafa3387555666dec26be77dbac3c09e632a5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-24 |
| Source files | 310 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,201 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,020 | The code follows the rule |
| Open | 131 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 50 | The rule does not concern this place or the installed version |
| **Total** | **1,201** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Cadenway__cadenway-service-kit.csv](Cadenway__cadenway-service-kit.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 115 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **131** | |

<details>
<summary>All 131 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-010` | [packages/nest-common/src/database/transactions/transaction-database.ts:43](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/database/transactions/transaction-database.ts#L43) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 2 | `IOREDIS-009` | [packages/nest-common/src/health/checks/health-indicators.int-spec.ts:74](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/health/checks/health-indicators.int-spec.ts#L74) | Cannot verify ioredis#Redis protocol |
| 3 | `IOREDIS-010` | [packages/nest-common/src/health/checks/health-indicators.int-spec.ts:74](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/health/checks/health-indicators.int-spec.ts#L74) | Cannot verify ioredis#Redis sentinels |
| 4 | `IOREDIS-016` | [packages/nest-common/src/health/checks/health-indicators.int-spec.ts:74](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/health/checks/health-indicators.int-spec.ts#L74) | Cannot verify ioredis#Redis retryStrategy |
| 5 | `IOREDIS-017` | [packages/nest-common/src/health/checks/health-indicators.int-spec.ts:74](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/health/checks/health-indicators.int-spec.ts#L74) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 6 | `IOREDIS-019` | [packages/nest-common/src/health/checks/health-indicators.int-spec.ts:74](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/health/checks/health-indicators.int-spec.ts#L74) | Cannot verify ioredis#Redis himportFieldsets |
| 7 | `JOSE-002` | [packages/nest-common/src/auth/internal-token/internal-token.spec.ts:156](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/auth/internal-token/internal-token.spec.ts#L156) | Unresolved argument of jose#importJWK |
| 8 | `JOSE-002` | [packages/nest-common/src/auth/internal-token/internal-token.spec.ts:233](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/auth/internal-token/internal-token.spec.ts#L233) | Unresolved argument of jose#importJWK |
| 9 | `JOSE-005` | [packages/nest-common/src/auth/internal-token/internal-token-verifier.ts:238](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/auth/internal-token/internal-token-verifier.ts#L238) | Unresolved argument of jose#decodeJwt |
| 10 | `NEST-ASYNC-CONTEXT-001` | [packages/nest-common/src/auth/context/organization-context.ts:164](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/auth/context/organization-context.ts#L164) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 11 | `NEST-ASYNC-CONTEXT-001` | [packages/nest-common/src/http/deadline/request-deadline.ts:113](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/http/deadline/request-deadline.ts#L113) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 12 | `NEST-ASYNC-CONTEXT-001` | [packages/nest-common/src/http/deadline/request-deadline.ts:169](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/http/deadline/request-deadline.ts#L169) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 13 | `NEST-ASYNC-CONTEXT-001` | [packages/nest-jobs/src/runtime/nest/jobs.service.int-spec.ts:282](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.service.int-spec.ts#L282) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 14 | `NEST-GUARD-001` | [packages/nest-common/src/auth/internal-token/internal-token.guard.spec.ts:256](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/auth/internal-token/internal-token.guard.spec.ts#L256) | Unresolved callable member canActivate |
| 15 | `NEST-LOG-001` | [packages/nest-common/src/bootstrap/application/create-application.ts:215](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/bootstrap/application/create-application.ts#L215) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 16 | `NEST-LOG-001` | [packages/nest-jobs/src/provisioning/provision-jobs.int-spec.ts:213](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/provisioning/provision-jobs.int-spec.ts#L213) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 17 | `NEST-LOG-001` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:149](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L149) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 18 | `NEST-LOG-001` | [packages/nest-jobs/src/runtime/nest/jobs.service.int-spec.ts:273](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.service.int-spec.ts#L273) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 19 | `NEST-LOG-001` | [packages/nest-jobs/src/runtime/postgres/runtime-boss-options.int-spec.ts:43](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/postgres/runtime-boss-options.int-spec.ts#L43) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 20 | `NEST-REFLECTOR-001` | [packages/nest-common/src/auth/internal-token/internal-token.guard.ts:187](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/auth/internal-token/internal-token.guard.ts#L187) | Unresolved argument of @nestjs/core#Reflector |
| 21 | `NEST-REFLECTOR-002` | [packages/nest-common/src/auth/internal-token/internal-token.guard.ts:211](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/auth/internal-token/internal-token.guard.ts#L211) | Unresolved argument of @nestjs/core#Reflector |
| 22 | `NEST-REFLECTOR-002` | [packages/nest-common/src/auth/internal-token/internal-token.guard.ts:215](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/auth/internal-token/internal-token.guard.ts#L215) | Unresolved argument of @nestjs/core#Reflector |
| 23 | `NEST-REFLECTOR-002` | [packages/nest-common/src/database/idempotency/idempotency.interceptor.ts:413](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/database/idempotency/idempotency.interceptor.ts#L413) | Unresolved argument of @nestjs/core#Reflector |
| 24 | `PG-001` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:252](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L252) | Unresolved argument of pg#Client |
| 25 | `PG-001` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:254](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L254) | Unresolved argument of pg#Client |
| 26 | `PG-002` | [packages/nest-common/src/testing/postgres.ts:115](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L115) | Unresolved argument of pg#default.Pool |
| 27 | `PG-002` | [packages/nest-common/src/testing/postgres.ts:135](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L135) | Unresolved argument of pg#default.Pool |
| 28 | `PG-002` | [packages/nest-common/src/testing/postgres.ts:138](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L138) | Unresolved argument of pg#default.Pool |
| 29 | `PG-002` | [packages/nest-common/src/testing/postgres.ts:140](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L140) | Unresolved argument of pg#default.Pool |
| 30 | `PG-004` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:252](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L252) | Unresolved argument of pg#Client |
| 31 | `PG-004` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:254](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L254) | Unresolved argument of pg#Client |
| 32 | `PG-004` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:284](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L284) | Unresolved condition argument of pg#Client |
| 33 | `PG-004` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:659](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L659) | Unresolved condition argument of pg#Client |
| 34 | `PG-004` | [packages/nest-jobs/src/testing/jobs-database.ts:151](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L151) | Unresolved condition argument of pg#Client |
| 35 | `PG-004` | [packages/nest-jobs/src/testing/jobs-database.ts:243](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L243) | Unresolved condition argument of pg#Client |
| 36 | `PG-004` | [packages/nest-jobs/src/testing/jobs-database.ts:247](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L247) | Unresolved condition argument of pg#Client |
| 37 | `PG-005` | [packages/nest-common/src/testing/postgres.ts:115](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L115) | Unresolved argument of pg#default.Pool |
| 38 | `PG-005` | [packages/nest-common/src/testing/postgres.ts:135](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L135) | Unresolved argument of pg#default.Pool |
| 39 | `PG-005` | [packages/nest-common/src/testing/postgres.ts:138](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L138) | Unresolved argument of pg#default.Pool |
| 40 | `PG-005` | [packages/nest-common/src/testing/postgres.ts:140](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L140) | Unresolved argument of pg#default.Pool |
| 41 | `PG-006` | [packages/nest-common/src/testing/postgres.ts:115](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L115) | Unresolved argument of pg#default.Pool |
| 42 | `PG-006` | [packages/nest-common/src/testing/postgres.ts:135](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L135) | Unresolved argument of pg#default.Pool |
| 43 | `PG-006` | [packages/nest-common/src/testing/postgres.ts:138](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L138) | Unresolved argument of pg#default.Pool |
| 44 | `PG-006` | [packages/nest-common/src/testing/postgres.ts:140](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L140) | Unresolved argument of pg#default.Pool |
| 45 | `PG-006` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:252](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L252) | Unresolved argument of pg#Client |
| 46 | `PG-006` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:254](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L254) | Unresolved argument of pg#Client |
| 47 | `PG-006` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:284](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L284) | Unresolved argument of pg#Client |
| 48 | `PG-006` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:659](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L659) | Unresolved argument of pg#Client |
| 49 | `PG-006` | [packages/nest-jobs/src/testing/jobs-database.ts:151](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L151) | Unresolved argument of pg#Client |
| 50 | `PG-006` | [packages/nest-jobs/src/testing/jobs-database.ts:243](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L243) | Unresolved argument of pg#Client |
| 51 | `PG-006` | [packages/nest-jobs/src/testing/jobs-database.ts:247](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L247) | Unresolved argument of pg#Client |
| 52 | `PG-006` | [packages/nest-messaging/src/testing/postgres.ts:115](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-messaging/src/testing/postgres.ts#L115) | Unresolved argument of pg#default.Pool |
| 53 | `PG-006` | [packages/nest-messaging/src/testing/postgres.ts:135](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-messaging/src/testing/postgres.ts#L135) | Unresolved argument of pg#default.Pool |
| 54 | `PG-006` | [packages/nest-messaging/src/testing/postgres.ts:138](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-messaging/src/testing/postgres.ts#L138) | Unresolved argument of pg#default.Pool |
| 55 | `PG-007` | [packages/nest-jobs/src/provisioning/schema/runtime-grants.ts:42](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/provisioning/schema/runtime-grants.ts#L42) | Unresolved argument of pg#escapeIdentifier |
| 56 | `PG-008` | [packages/nest-common/src/testing/postgres.ts:115](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L115) | Cannot verify pg#default.Pool text |
| 57 | `PG-008` | [packages/nest-common/src/testing/postgres.ts:135](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L135) | Cannot verify pg#default.Pool text |
| 58 | `PG-008` | [packages/nest-common/src/testing/postgres.ts:138](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L138) | Cannot verify pg#default.Pool text |
| 59 | `PG-008` | [packages/nest-common/src/testing/postgres.ts:140](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L140) | Cannot verify pg#default.Pool text |
| 60 | `PG-008` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:252](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L252) | Cannot verify pg#Client text |
| 61 | `PG-008` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:254](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L254) | Cannot verify pg#Client text |
| 62 | `PG-008` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:284](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L284) | Cannot verify pg#Client text |
| 63 | `PG-008` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:659](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L659) | Cannot verify pg#Client text |
| 64 | `PG-008` | [packages/nest-jobs/src/runtime/postgres/jobs-startup-checks.ts:286](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/postgres/jobs-startup-checks.ts#L286) | Cannot verify pg#Client text |
| 65 | `PG-008` | [packages/nest-jobs/src/testing/jobs-database.ts:151](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L151) | Cannot verify pg#Client text |
| 66 | `PG-008` | [packages/nest-jobs/src/testing/jobs-database.ts:243](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L243) | Cannot verify pg#Client text |
| 67 | `PG-008` | [packages/nest-jobs/src/testing/jobs-database.ts:247](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L247) | Cannot verify pg#Client text |
| 68 | `PG-008` | [packages/nest-messaging/src/testing/postgres.ts:115](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-messaging/src/testing/postgres.ts#L115) | Cannot verify pg#default.Pool text |
| 69 | `PG-008` | [packages/nest-messaging/src/testing/postgres.ts:135](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-messaging/src/testing/postgres.ts#L135) | Cannot verify pg#default.Pool text |
| 70 | `PG-008` | [packages/nest-messaging/src/testing/postgres.ts:138](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-messaging/src/testing/postgres.ts#L138) | Cannot verify pg#default.Pool text |
| 71 | `PG-010` | [packages/nest-common/src/testing/postgres.ts:115](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L115) | Unresolved argument of pg#default.Pool |
| 72 | `PG-010` | [packages/nest-common/src/testing/postgres.ts:135](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L135) | Unresolved argument of pg#default.Pool |
| 73 | `PG-010` | [packages/nest-common/src/testing/postgres.ts:138](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L138) | Unresolved argument of pg#default.Pool |
| 74 | `PG-010` | [packages/nest-common/src/testing/postgres.ts:140](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L140) | Unresolved argument of pg#default.Pool |
| 75 | `PG-010` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:252](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L252) | Unresolved argument of pg#Client |
| 76 | `PG-010` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:254](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L254) | Unresolved argument of pg#Client |
| 77 | `PG-010` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:284](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L284) | Unresolved condition argument of pg#Client |
| 78 | `PG-010` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:659](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L659) | Unresolved condition argument of pg#Client |
| 79 | `PG-010` | [packages/nest-jobs/src/testing/jobs-database.ts:151](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L151) | Unresolved condition argument of pg#Client |
| 80 | `PG-010` | [packages/nest-jobs/src/testing/jobs-database.ts:243](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L243) | Unresolved condition argument of pg#Client |
| 81 | `PG-010` | [packages/nest-jobs/src/testing/jobs-database.ts:247](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L247) | Unresolved condition argument of pg#Client |
| 82 | `PG-010` | [packages/nest-messaging/src/testing/postgres.ts:115](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-messaging/src/testing/postgres.ts#L115) | Unresolved condition argument of pg#default.Pool |
| 83 | `PG-010` | [packages/nest-messaging/src/testing/postgres.ts:135](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-messaging/src/testing/postgres.ts#L135) | Unresolved condition argument of pg#default.Pool |
| 84 | `PG-010` | [packages/nest-messaging/src/testing/postgres.ts:138](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-messaging/src/testing/postgres.ts#L138) | Unresolved condition argument of pg#default.Pool |
| 85 | `PG-011` | [packages/nest-jobs/src/provisioning/provision-jobs.ts:171](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/provisioning/provision-jobs.ts#L171) | Cannot verify pg#Client sslnegotiation |
| 86 | `PG-011` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:104](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L104) | Cannot verify pg#Client sslnegotiation |
| 87 | `PG-011` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:177](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L177) | Cannot verify pg#Client sslnegotiation |
| 88 | `PG-011` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:247](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L247) | Cannot verify pg#Client sslnegotiation |
| 89 | `PG-011` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:248](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L248) | Cannot verify pg#Client sslnegotiation |
| 90 | `PG-011` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:67](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L67) | Cannot verify pg#Client sslnegotiation |
| 91 | `PG-011` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:204](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L204) | Cannot verify pg#Client sslnegotiation |
| 92 | `PG-011` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:386](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L386) | Cannot verify pg#Client sslnegotiation |
| 93 | `PG-011` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:455](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L455) | Cannot verify pg#Client sslnegotiation |
| 94 | `PG-011` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:550](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L550) | Cannot verify pg#Client sslnegotiation |
| 95 | `PG-011` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:640](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L640) | Cannot verify pg#Client sslnegotiation |
| 96 | `PG-011` | [packages/nest-jobs/src/runtime/postgres/jobs-startup-checks.ts:268](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/postgres/jobs-startup-checks.ts#L268) | Cannot verify pg#Client sslnegotiation |
| 97 | `PG-011` | [packages/nest-jobs/src/testing/jobs-database.ts:148](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L148) | Cannot verify pg#Client sslnegotiation |
| 98 | `PG-011` | [packages/nest-jobs/src/testing/jobs-database.ts:241](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L241) | Cannot verify pg#Client sslnegotiation |
| 99 | `PG-014` | [packages/nest-jobs/src/provisioning/provision-jobs.ts:171](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/provisioning/provision-jobs.ts#L171) | Cannot verify pg#Client ssl |
| 100 | `PG-014` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:104](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L104) | Cannot verify pg#Client ssl |
| 101 | `PG-014` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:177](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L177) | Cannot verify pg#Client ssl |
| 102 | `PG-014` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:247](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L247) | Cannot verify pg#Client ssl |
| 103 | `PG-014` | [packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts:248](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs-runtime.module.int-spec.ts#L248) | Cannot verify pg#Client ssl |
| 104 | `PG-014` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:67](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L67) | Cannot verify pg#Client ssl |
| 105 | `PG-014` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:204](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L204) | Cannot verify pg#Client ssl |
| 106 | `PG-014` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:386](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L386) | Cannot verify pg#Client ssl |
| 107 | `PG-014` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:455](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L455) | Cannot verify pg#Client ssl |
| 108 | `PG-014` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:550](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L550) | Cannot verify pg#Client ssl |
| 109 | `PG-014` | [packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts:640](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/nest/jobs.module.int-spec.ts#L640) | Cannot verify pg#Client ssl |
| 110 | `PG-014` | [packages/nest-jobs/src/runtime/postgres/jobs-startup-checks.ts:268](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/runtime/postgres/jobs-startup-checks.ts#L268) | Cannot verify pg#Client ssl |
| 111 | `PG-014` | [packages/nest-jobs/src/testing/jobs-database.ts:148](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L148) | Cannot verify pg#Client ssl |
| 112 | `PG-014` | [packages/nest-jobs/src/testing/jobs-database.ts:241](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-jobs/src/testing/jobs-database.ts#L241) | Cannot verify pg#Client ssl |
| 113 | `PG-019` | [packages/nest-common/src/testing/postgres.ts:115](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L115) | Unresolved argument of pg#default.Pool |
| 114 | `PG-019` | [packages/nest-common/src/testing/postgres.ts:135](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L135) | Unresolved argument of pg#default.Pool |
| 115 | `PG-019` | [packages/nest-common/src/testing/postgres.ts:138](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L138) | Unresolved argument of pg#default.Pool |
| 116 | `PG-019` | [packages/nest-common/src/testing/postgres.ts:140](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/testing/postgres.ts#L140) | Unresolved argument of pg#default.Pool |
| 117 | `PG-019` | [packages/nest-messaging/src/testing/postgres.ts:135](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-messaging/src/testing/postgres.ts#L135) | Unresolved argument of pg#default.Pool |
| 118 | `PINO-001` | [packages/nest-common/src/logging/logging.module.ts:372](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L372) | A condition decides whether pino#default runs |
| 119 | `PINO-001` | [packages/nest-common/src/logging/logging.module.ts:373](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L373) | A condition decides whether pino#default runs |
| 120 | `PINO-002` | [packages/nest-common/src/logging/logging.module.ts:372](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L372) | A condition decides whether pino#default runs |
| 121 | `PINO-002` | [packages/nest-common/src/logging/logging.module.ts:373](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L373) | A condition decides whether pino#default runs |
| 122 | `PINO-003` | [packages/nest-common/src/logging/logging.module.ts:372](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L372) | A condition decides whether pino#default runs |
| 123 | `PINO-003` | [packages/nest-common/src/logging/logging.module.ts:373](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L373) | A condition decides whether pino#default runs |
| 124 | `PINO-007` | [packages/nest-common/src/logging/logging.module.ts:372](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L372) | A condition decides whether pino#default runs |
| 125 | `PINO-007` | [packages/nest-common/src/logging/logging.module.ts:373](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L373) | A condition decides whether pino#default runs |
| 126 | `PINO-009` | [packages/nest-common/src/logging/logging.module.ts:372](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L372) | A condition decides whether pino#default runs |
| 127 | `PINO-009` | [packages/nest-common/src/logging/logging.module.ts:373](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L373) | A condition decides whether pino#default runs |
| 128 | `PINO-010` | [packages/nest-common/src/logging/logging.module.ts:372](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L372) | A condition decides whether pino#default runs |
| 129 | `PINO-010` | [packages/nest-common/src/logging/logging.module.ts:373](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L373) | A condition decides whether pino#default runs |
| 130 | `PINO-011` | [packages/nest-common/src/logging/logging.module.ts:372](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L372) | A condition decides whether pino#default runs |
| 131 | `PINO-011` | [packages/nest-common/src/logging/logging.module.ts:373](https://github.com/Cadenway/cadenway-service-kit/blob/d70bafa3387555666dec26be77dbac3c09e632a5/packages/nest-common/src/logging/logging.module.ts#L373) | A condition decides whether pino#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 562 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 287 | 94 | 45 |
| `zod` | 4.6.7 | 0 | 98 | 0 | 0 |
| `jose` | 6.2.17 | 0 | 17 | 3 | 4 |
| `@nestjs/core` | 12.4.2 | 0 | 4 | 14 | 0 |
| `pg-boss` | 12.38.2 | 0 | 17 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 14 | 0 |
| `rxjs` | 7.8.2 | 0 | 14 | 0 | 0 |
| `@nestjs/testing` | 12.4.2 | 0 | 12 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 7 | 1 | 0 |
| `ioredis` | 6.0.0 | 0 | 0 | 5 | 1 |
| `vite` | 8.3.7 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.0 | 0 | 1 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,020** | **131** | **50** |

<details>
<summary>Results by rule (70 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 5 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 1 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 2 | 2 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 1 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 0 | 4 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 4 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 7 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 4 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 2 | 4 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 1 | 0 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 5 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 3 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 12 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 37 | 2 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 5 | 4 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 32 | 7 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 5 | 4 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 34 | 14 | 0 |
| [`PG-007`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/utils.js#L179-L181) | 0 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 15 | 33 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 48 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 34 | 14 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 14 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 0 | 1 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 14 | 0 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 14 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 14 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 0 | 0 | 1 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 9 | 0 | 1 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 4 | 5 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 39 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 5 | 0 | 5 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 7 | 0 | 3 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 0 | 0 | 1 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 11 | 0 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 2 | 0 | 0 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 2 | 0 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 2 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 2 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 2 | 0 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 2 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 2 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 2 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 2 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 2 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 13 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 99 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 274 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 99 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 90 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 30 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 9 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 49 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/terminus` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cadenway/nest-testing`, `@changesets/cli`, `@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@nats-io/jetstream`, `@nats-io/transport-node`, `@nestjs/common`, `@nestjs/platform-express`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-ioredis`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@testcontainers/nats`, `@testcontainers/postgresql`, `@testcontainers/redis`, `@types/body-parser`, `@types/node`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `body-parser`, `cockatiel`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jsdoc`, `globals`, `nestjs-pino`, `pino-http`, `prettier`, `reflect-metadata`, `rimraf`, `testcontainers`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Cadenway/cadenway-service-kit.git
cd cadenway-service-kit
git checkout d70bafa3387555666dec26be77dbac3c09e632a5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
