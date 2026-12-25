# Ace627/nestjs-admin-template

The scan reported 3 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [Ace627/nestjs-admin-template](https://github.com/Ace627/nestjs-admin-template) |
| Commit | [`5a342fc`](https://github.com/Ace627/nestjs-admin-template/tree/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-24 |
| Source files | 282 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 849 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 550 | The code follows the rule |
| Open | 266 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **849** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Ace627__nestjs-admin-template.csv](Ace627__nestjs-admin-template.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 3 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 3 places</summary>

- [apps/server/src/common/interceptor/operlog.interceptor.ts:2](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/operlog.interceptor.ts#L2)
- [apps/server/src/common/interceptor/response-cache.interceptor.ts:1](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/response-cache.interceptor.ts#L1)
- [apps/server/src/common/interceptor/response-transform.interceptor.ts:2](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/response-transform.interceptor.ts#L2)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 139 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 60 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 32 | Another function builds it. |
| A configuration value cannot be read | 32 | For example, a function builds the configuration. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **266** | |

<details>
<summary>All 266 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [apps/server/src/modules/monitor/job/job.service.ts:309](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L309) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-006` | [apps/server/src/modules/monitor/job/job.service.ts:309](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L309) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 3 | `BULLMQ-007` | [apps/server/src/modules/monitor/job/job.service.ts:309](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L309) | Cannot verify bullmq#Queue priority |
| 4 | `BULLMQ-008` | [apps/server/src/modules/monitor/job/job.service.ts:309](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L309) | Cannot verify bullmq#Queue repeat |
| 5 | `BULLMQ-012` | [apps/server/src/modules/monitor/job/job.service.ts:294](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L294) | Unresolved argument of bullmq#Queue |
| 6 | `BULLMQ-013` | [apps/server/src/modules/monitor/job/job.service.ts:294](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L294) | Cannot verify bullmq#Queue pattern, every |
| 7 | `BULLMQ-014` | [apps/server/src/modules/monitor/job/job.service.ts:294](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L294) | Unresolved argument of bullmq#Queue |
| 8 | `BULLMQ-016` | [apps/server/src/modules/monitor/job/job.service.ts:309](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L309) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 9 | `BULLMQ-017` | [apps/server/src/modules/monitor/job/job.service.ts:309](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L309) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 10 | `IOREDIS-009` | [apps/server/src/shared/redis.service.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/shared/redis.service.ts#L17) | Cannot verify ioredis#Redis protocol |
| 11 | `IOREDIS-010` | [apps/server/src/shared/redis.service.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/shared/redis.service.ts#L17) | Cannot verify ioredis#Redis sentinels |
| 12 | `IOREDIS-011` | [apps/server/src/shared/redis.service.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/shared/redis.service.ts#L17) | Cannot verify ioredis#Redis name |
| 13 | `IOREDIS-016` | [apps/server/src/shared/redis.service.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/shared/redis.service.ts#L17) | Cannot verify ioredis#Redis retryStrategy |
| 14 | `IOREDIS-017` | [apps/server/src/shared/redis.service.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/shared/redis.service.ts#L17) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 15 | `IOREDIS-019` | [apps/server/src/shared/redis.service.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/shared/redis.service.ts#L17) | Cannot verify ioredis#Redis himportFieldsets |
| 16 | `MYSQL2-004` | [apps/server/scripts/init-db.mjs:163](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/scripts/init-db.mjs#L163) | A condition decides whether mysql2/promise#default.createConnection runs |
| 17 | `MYSQL2-004` | [apps/server/scripts/init-db.mjs:199](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/scripts/init-db.mjs#L199) | Unresolved argument of mysql2/promise#default.createConnection |
| 18 | `MYSQL2-004` | [apps/server/scripts/init-db.mjs:201](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/scripts/init-db.mjs#L201) | Unresolved argument of mysql2/promise#default.createConnection |
| 19 | `MYSQL2-004` | [apps/server/scripts/init-db.mjs:214](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/scripts/init-db.mjs#L214) | Unresolved argument of mysql2/promise#default.createConnection |
| 20 | `MYSQL2-004` | [apps/server/scripts/init-db.mjs:218](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/scripts/init-db.mjs#L218) | Unresolved argument of mysql2/promise#default.createConnection |
| 21 | `NEST-DI-002` | [apps/server/src/main.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/main.ts#L14) | Unresolved lookup lifetime |
| 22 | `NEST-DI-003` | [apps/server/src/main.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/main.ts#L14) | Unresolved lookup lifetime |
| 23 | `NEST-DI-006` | [apps/server/src/common/guard/demo-environment.guard.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/demo-environment.guard.ts#L14) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [apps/server/src/common/guard/jwt-auth.guard.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/jwt-auth.guard.ts#L8) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [apps/server/src/common/guard/permission-auth.guard.ts:19](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/permission-auth.guard.ts#L19) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [apps/server/src/common/guard/permission-auth.guard.ts:21](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/permission-auth.guard.ts#L21) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [apps/server/src/common/guard/repeat-submit.guard.ts:24](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/repeat-submit.guard.ts#L24) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [apps/server/src/common/guard/role-auth.guard.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/role-auth.guard.ts#L16) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [apps/server/src/common/guard/throttler-limit.guard.ts:21](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/throttler-limit.guard.ts#L21) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [apps/server/src/common/interceptor/data-scope.interceptor.ts:26](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/data-scope.interceptor.ts#L26) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [apps/server/src/common/interceptor/operlog.interceptor.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/operlog.interceptor.ts#L17) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [apps/server/src/common/interceptor/response-cache.interceptor.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/response-cache.interceptor.ts#L16) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [apps/server/src/common/interceptor/response-transform.interceptor.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/response-transform.interceptor.ts#L14) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [apps/server/src/modules/auth/auth.service.ts:23](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/auth/auth.service.ts#L23) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [apps/server/src/modules/auth/auth.service.ts:28](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/auth/auth.service.ts#L28) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [apps/server/src/modules/auth/strategies/jwt.strategy.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/auth/strategies/jwt.strategy.ts#L14) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [apps/server/src/modules/dashboard/dashboard.service.ts:12](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.service.ts#L12) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [apps/server/src/modules/dashboard/dashboard.service.ts:13](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.service.ts#L13) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [apps/server/src/modules/dashboard/dashboard.service.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.service.ts#L14) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [apps/server/src/modules/dashboard/dashboard.service.ts:15](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.service.ts#L15) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [apps/server/src/modules/monitor/health/health.service.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.service.ts#L9) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [apps/server/src/modules/monitor/health/health.service.ts:10](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.service.ts#L10) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [apps/server/src/modules/monitor/health/health.service.ts:11](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.service.ts#L11) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [apps/server/src/modules/monitor/health/health.service.ts:12](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.service.ts#L12) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [apps/server/src/modules/monitor/job/job.processor.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.processor.ts#L14) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [apps/server/src/modules/monitor/job/job.service.ts:19](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L19) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [apps/server/src/modules/monitor/job/job.service.ts:20](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L20) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [apps/server/src/modules/monitor/job/job.service.ts:22](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L22) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [apps/server/src/modules/monitor/job/job.service.ts:23](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L23) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [apps/server/src/modules/monitor/job/job.service.ts:24](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L24) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [apps/server/src/modules/monitor/log/log.service.ts:18](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.service.ts#L18) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [apps/server/src/modules/monitor/log/log.service.ts:19](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.service.ts#L19) | Unsupported or implicit key |
| 53 | `NEST-DI-006` | [apps/server/src/modules/monitor/log/log.service.ts:20](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.service.ts#L20) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [apps/server/src/modules/monitor/log/log.service.ts:21](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.service.ts#L21) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [apps/server/src/modules/monitor/online/online.service.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/online/online.service.ts#L16) | Unsupported or implicit key |
| 56 | `NEST-DI-006` | [apps/server/src/modules/monitor/server/server.service.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/server/server.service.ts#L8) | Unsupported or implicit key |
| 57 | `NEST-DI-006` | [apps/server/src/modules/system/config/config.service.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/config/config.service.ts#L16) | Unsupported or implicit key |
| 58 | `NEST-DI-006` | [apps/server/src/modules/system/dept/dept.service.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dept/dept.service.ts#L14) | Unsupported or implicit key |
| 59 | `NEST-DI-006` | [apps/server/src/modules/system/dept/dept.service.ts:15](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dept/dept.service.ts#L15) | Unsupported or implicit key |
| 60 | `NEST-DI-006` | [apps/server/src/modules/system/dict/dict-data.service.ts:12](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict-data.service.ts#L12) | Unsupported or implicit key |
| 61 | `NEST-DI-006` | [apps/server/src/modules/system/dict/dict-data.service.ts:13](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict-data.service.ts#L13) | Unsupported or implicit key |
| 62 | `NEST-DI-006` | [apps/server/src/modules/system/dict/dict-data.service.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict-data.service.ts#L14) | Unsupported or implicit key |
| 63 | `NEST-DI-006` | [apps/server/src/modules/system/dict/dict-type.service.ts:11](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict-type.service.ts#L11) | Unsupported or implicit key |
| 64 | `NEST-DI-006` | [apps/server/src/modules/system/dict/dict-type.service.ts:12](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict-type.service.ts#L12) | Unsupported or implicit key |
| 65 | `NEST-DI-006` | [apps/server/src/modules/system/dict/dict-type.service.ts:13](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict-type.service.ts#L13) | Unsupported or implicit key |
| 66 | `NEST-DI-006` | [apps/server/src/modules/system/file/file.service.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/file/file.service.ts#L16) | Unsupported or implicit key |
| 67 | `NEST-DI-006` | [apps/server/src/modules/system/file/file.service.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/file/file.service.ts#L17) | Unsupported or implicit key |
| 68 | `NEST-DI-006` | [apps/server/src/modules/system/menu/menu.service.ts:15](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/menu/menu.service.ts#L15) | Unsupported or implicit key |
| 69 | `NEST-DI-006` | [apps/server/src/modules/system/menu/menu.service.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/menu/menu.service.ts#L16) | Unsupported or implicit key |
| 70 | `NEST-DI-006` | [apps/server/src/modules/system/menu/menu.service.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/menu/menu.service.ts#L17) | Unsupported or implicit key |
| 71 | `NEST-DI-006` | [apps/server/src/modules/system/role/role.service.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/role/role.service.ts#L16) | Unsupported or implicit key |
| 72 | `NEST-DI-006` | [apps/server/src/modules/system/role/role.service.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/role/role.service.ts#L17) | Unsupported or implicit key |
| 73 | `NEST-DI-006` | [apps/server/src/modules/system/role/role.service.ts:18](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/role/role.service.ts#L18) | Unsupported or implicit key |
| 74 | `NEST-DI-006` | [apps/server/src/modules/system/role/role.service.ts:19](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/role/role.service.ts#L19) | Unsupported or implicit key |
| 75 | `NEST-DI-006` | [apps/server/src/modules/system/user/user.service.ts:21](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L21) | Unsupported or implicit key |
| 76 | `NEST-DI-006` | [apps/server/src/modules/system/user/user.service.ts:22](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L22) | Unsupported or implicit key |
| 77 | `NEST-DI-006` | [apps/server/src/modules/system/user/user.service.ts:23](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L23) | Unsupported or implicit key |
| 78 | `NEST-DI-006` | [apps/server/src/modules/system/user/user.service.ts:24](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L24) | Unsupported or implicit key |
| 79 | `NEST-DI-006` | [apps/server/src/shared/redis.service.ts:15](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/shared/redis.service.ts#L15) | Unsupported or implicit key |
| 80 | `NEST-DI-009` | [apps/server/src/common/guard/demo-environment.guard.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/demo-environment.guard.ts#L14) | Unsupported or implicit key |
| 81 | `NEST-DI-009` | [apps/server/src/common/guard/jwt-auth.guard.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/jwt-auth.guard.ts#L8) | Unsupported or implicit key |
| 82 | `NEST-DI-009` | [apps/server/src/common/guard/permission-auth.guard.ts:19](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/permission-auth.guard.ts#L19) | Unsupported or implicit key |
| 83 | `NEST-DI-009` | [apps/server/src/common/guard/permission-auth.guard.ts:21](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/permission-auth.guard.ts#L21) | Unsupported or implicit key |
| 84 | `NEST-DI-009` | [apps/server/src/common/guard/repeat-submit.guard.ts:24](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/repeat-submit.guard.ts#L24) | Unsupported or implicit key |
| 85 | `NEST-DI-009` | [apps/server/src/common/guard/role-auth.guard.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/role-auth.guard.ts#L16) | Unsupported or implicit key |
| 86 | `NEST-DI-009` | [apps/server/src/common/guard/throttler-limit.guard.ts:21](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/throttler-limit.guard.ts#L21) | Unsupported or implicit key |
| 87 | `NEST-DI-009` | [apps/server/src/common/interceptor/data-scope.interceptor.ts:26](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/data-scope.interceptor.ts#L26) | Unsupported or implicit key |
| 88 | `NEST-DI-009` | [apps/server/src/common/interceptor/operlog.interceptor.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/operlog.interceptor.ts#L17) | Unsupported or implicit key |
| 89 | `NEST-DI-009` | [apps/server/src/common/interceptor/response-cache.interceptor.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/response-cache.interceptor.ts#L16) | Unsupported or implicit key |
| 90 | `NEST-DI-009` | [apps/server/src/common/interceptor/response-transform.interceptor.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/response-transform.interceptor.ts#L14) | Unsupported or implicit key |
| 91 | `NEST-GLOBAL-001` | [apps/server/src/app.module.ts:32](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/app.module.ts#L32) | Unresolved shared registration |
| 92 | `NEST-GLOBAL-002` | [apps/server/src/app.module.ts:32](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/app.module.ts#L32) | Unresolved shared registration |
| 93 | `NEST-GLOBAL-003` | [apps/server/src/app.module.ts:32](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/app.module.ts#L32) | Unresolved shared registration |
| 94 | `NEST-HEALTH-002` | [apps/server/src/modules/monitor/health/health.service.ts:32](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.service.ts#L32) | Unresolved unit value |
| 95 | `NEST-HEALTH-002` | [apps/server/src/modules/monitor/health/health.service.ts:37](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.service.ts#L37) | Unresolved unit value |
| 96 | `NEST-HEALTH-002` | [apps/server/src/modules/monitor/health/health.service.ts:50](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.service.ts#L50) | Unresolved unit value |
| 97 | `NEST-HEALTH-002` | [apps/server/src/modules/monitor/health/health.service.ts:51](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.service.ts#L51) | Unresolved unit value |
| 98 | `NEST-HEALTH-004` | [apps/server/src/modules/monitor/health/health.service.ts:42](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.service.ts#L42) | Unresolved argument of @nestjs/terminus#DiskHealthIndicator |
| 99 | `NEST-HEALTH-004` | [apps/server/src/modules/monitor/health/health.service.ts:52](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.service.ts#L52) | Unresolved argument of @nestjs/terminus#DiskHealthIndicator |
| 100 | `NEST-INT-001` | [apps/server/src/modules/common/upload/upload.controller.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L14) | Unresolved callable member intercept |
| 101 | `NEST-INT-001` | [apps/server/src/modules/common/upload/upload.controller.ts:28](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L28) | Unresolved callable member intercept |
| 102 | `NEST-INT-001` | [apps/server/src/modules/system/user/user.controller.ts:50](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.controller.ts#L50) | Unresolved callable member intercept |
| 103 | `NEST-JWT-001` | [apps/server/src/modules/auth/auth.service.ts:117](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/auth/auth.service.ts#L117) | Unresolved payload or options |
| 104 | `NEST-JWT-001` | [apps/server/src/modules/auth/auth.service.ts:120](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/auth/auth.service.ts#L120) | Unresolved payload or options |
| 105 | `NEST-JWT-001` | [apps/server/src/modules/auth/auth.service.ts:188](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/auth/auth.service.ts#L188) | Unresolved payload or options |
| 106 | `NEST-JWT-001` | [apps/server/src/modules/auth/auth.service.ts:189](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/auth/auth.service.ts#L189) | Unresolved payload or options |
| 107 | `NEST-MOD-001` | [apps/server/src/app.module.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/app.module.ts#L17) | Unresolved import marker |
| 108 | `NEST-MOD-001` | [apps/server/src/common/module/database.module.ts:11](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/module/database.module.ts#L11) | Unresolved import marker |
| 109 | `NEST-MOD-001` | [apps/server/src/common/module/token.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/module/token.module.ts#L8) | Unresolved import marker |
| 110 | `NEST-MOD-001` | [apps/server/src/modules/dashboard/dashboard.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.module.ts#L8) | Unresolved import marker |
| 111 | `NEST-MOD-001` | [apps/server/src/modules/monitor/health/health.module.ts:7](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.module.ts#L7) | Unresolved import marker |
| 112 | `NEST-MOD-001` | [apps/server/src/modules/monitor/job/job.module.ts:13](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L13) | Unresolved import marker |
| 113 | `NEST-MOD-001` | [apps/server/src/modules/monitor/job/job.module.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L14) | Unresolved import marker |
| 114 | `NEST-MOD-001` | [apps/server/src/modules/monitor/job/job.module.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L16) | Unresolved import marker |
| 115 | `NEST-MOD-001` | [apps/server/src/modules/monitor/log/log.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.module.ts#L8) | Unresolved import marker |
| 116 | `NEST-MOD-001` | [apps/server/src/modules/system/config/config.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/config/config.module.ts#L8) | Unresolved import marker |
| 117 | `NEST-MOD-001` | [apps/server/src/modules/system/dept/dept.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dept/dept.module.ts#L8) | Unresolved import marker |
| 118 | `NEST-MOD-001` | [apps/server/src/modules/system/dict/dict.module.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict.module.ts#L9) | Unresolved import marker |
| 119 | `NEST-MOD-001` | [apps/server/src/modules/system/file/file.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/file/file.module.ts#L8) | Unresolved import marker |
| 120 | `NEST-MOD-001` | [apps/server/src/modules/system/menu/menu.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/menu/menu.module.ts#L8) | Unresolved import marker |
| 121 | `NEST-MOD-001` | [apps/server/src/modules/system/role/role.module.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/role/role.module.ts#L9) | Unresolved import marker |
| 122 | `NEST-MOD-001` | [apps/server/src/modules/system/user/user.module.ts:10](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.module.ts#L10) | Unresolved import marker |
| 123 | `NEST-MOD-002` | [apps/server/src/app.module.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/app.module.ts#L17) | Unresolved import marker |
| 124 | `NEST-MOD-002` | [apps/server/src/common/module/database.module.ts:11](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/module/database.module.ts#L11) | Unresolved import marker |
| 125 | `NEST-MOD-002` | [apps/server/src/common/module/token.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/module/token.module.ts#L8) | Unresolved import marker |
| 126 | `NEST-MOD-002` | [apps/server/src/modules/dashboard/dashboard.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.module.ts#L8) | Unresolved import marker |
| 127 | `NEST-MOD-002` | [apps/server/src/modules/monitor/health/health.module.ts:7](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.module.ts#L7) | Unresolved import marker |
| 128 | `NEST-MOD-002` | [apps/server/src/modules/monitor/job/job.module.ts:13](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L13) | Unresolved import marker |
| 129 | `NEST-MOD-002` | [apps/server/src/modules/monitor/job/job.module.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L14) | Unresolved import marker |
| 130 | `NEST-MOD-002` | [apps/server/src/modules/monitor/job/job.module.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L16) | Unresolved import marker |
| 131 | `NEST-MOD-002` | [apps/server/src/modules/monitor/log/log.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.module.ts#L8) | Unresolved import marker |
| 132 | `NEST-MOD-002` | [apps/server/src/modules/system/config/config.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/config/config.module.ts#L8) | Unresolved import marker |
| 133 | `NEST-MOD-002` | [apps/server/src/modules/system/dept/dept.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dept/dept.module.ts#L8) | Unresolved import marker |
| 134 | `NEST-MOD-002` | [apps/server/src/modules/system/dict/dict.module.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict.module.ts#L9) | Unresolved import marker |
| 135 | `NEST-MOD-002` | [apps/server/src/modules/system/file/file.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/file/file.module.ts#L8) | Unresolved import marker |
| 136 | `NEST-MOD-002` | [apps/server/src/modules/system/menu/menu.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/menu/menu.module.ts#L8) | Unresolved import marker |
| 137 | `NEST-MOD-002` | [apps/server/src/modules/system/role/role.module.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/role/role.module.ts#L9) | Unresolved import marker |
| 138 | `NEST-MOD-002` | [apps/server/src/modules/system/user/user.module.ts:10](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.module.ts#L10) | Unresolved import marker |
| 139 | `NEST-MOD-003` | [apps/server/src/app.module.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/app.module.ts#L17) | Unresolved import marker |
| 140 | `NEST-MOD-003` | [apps/server/src/common/module/database.module.ts:11](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/module/database.module.ts#L11) | Unresolved import marker |
| 141 | `NEST-MOD-003` | [apps/server/src/common/module/token.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/module/token.module.ts#L8) | Unresolved import marker |
| 142 | `NEST-MOD-003` | [apps/server/src/modules/dashboard/dashboard.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.module.ts#L8) | Unresolved import marker |
| 143 | `NEST-MOD-003` | [apps/server/src/modules/monitor/health/health.module.ts:7](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.module.ts#L7) | Unresolved import marker |
| 144 | `NEST-MOD-003` | [apps/server/src/modules/monitor/job/job.module.ts:13](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L13) | Unresolved import marker |
| 145 | `NEST-MOD-003` | [apps/server/src/modules/monitor/job/job.module.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L14) | Unresolved import marker |
| 146 | `NEST-MOD-003` | [apps/server/src/modules/monitor/job/job.module.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L16) | Unresolved import marker |
| 147 | `NEST-MOD-003` | [apps/server/src/modules/monitor/log/log.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.module.ts#L8) | Unresolved import marker |
| 148 | `NEST-MOD-003` | [apps/server/src/modules/system/config/config.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/config/config.module.ts#L8) | Unresolved import marker |
| 149 | `NEST-MOD-003` | [apps/server/src/modules/system/dept/dept.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dept/dept.module.ts#L8) | Unresolved import marker |
| 150 | `NEST-MOD-003` | [apps/server/src/modules/system/dict/dict.module.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict.module.ts#L9) | Unresolved import marker |
| 151 | `NEST-MOD-003` | [apps/server/src/modules/system/file/file.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/file/file.module.ts#L8) | Unresolved import marker |
| 152 | `NEST-MOD-003` | [apps/server/src/modules/system/menu/menu.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/menu/menu.module.ts#L8) | Unresolved import marker |
| 153 | `NEST-MOD-003` | [apps/server/src/modules/system/role/role.module.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/role/role.module.ts#L9) | Unresolved import marker |
| 154 | `NEST-MOD-003` | [apps/server/src/modules/system/user/user.module.ts:10](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.module.ts#L10) | Unresolved import marker |
| 155 | `NEST-MOD-004` | [apps/server/src/app.module.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/app.module.ts#L17) | Unresolved collection entry |
| 156 | `NEST-MOD-004` | [apps/server/src/common/module/database.module.ts:11](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/module/database.module.ts#L11) | Unresolved collection entry |
| 157 | `NEST-MOD-004` | [apps/server/src/common/module/token.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/module/token.module.ts#L8) | Unresolved collection entry |
| 158 | `NEST-MOD-004` | [apps/server/src/modules/dashboard/dashboard.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.module.ts#L8) | Unresolved collection entry |
| 159 | `NEST-MOD-004` | [apps/server/src/modules/monitor/health/health.module.ts:7](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.module.ts#L7) | Unresolved collection entry |
| 160 | `NEST-MOD-004` | [apps/server/src/modules/monitor/job/job.module.ts:13](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L13) | Unresolved collection entry |
| 161 | `NEST-MOD-004` | [apps/server/src/modules/monitor/job/job.module.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L14) | Unresolved collection entry |
| 162 | `NEST-MOD-004` | [apps/server/src/modules/monitor/job/job.module.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L16) | Unresolved collection entry |
| 163 | `NEST-MOD-004` | [apps/server/src/modules/monitor/log/log.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.module.ts#L8) | Unresolved collection entry |
| 164 | `NEST-MOD-004` | [apps/server/src/modules/system/config/config.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/config/config.module.ts#L8) | Unresolved collection entry |
| 165 | `NEST-MOD-004` | [apps/server/src/modules/system/dept/dept.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dept/dept.module.ts#L8) | Unresolved collection entry |
| 166 | `NEST-MOD-004` | [apps/server/src/modules/system/dict/dict.module.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict.module.ts#L9) | Unresolved collection entry |
| 167 | `NEST-MOD-004` | [apps/server/src/modules/system/file/file.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/file/file.module.ts#L8) | Unresolved collection entry |
| 168 | `NEST-MOD-004` | [apps/server/src/modules/system/menu/menu.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/menu/menu.module.ts#L8) | Unresolved collection entry |
| 169 | `NEST-MOD-004` | [apps/server/src/modules/system/role/role.module.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/role/role.module.ts#L9) | Unresolved collection entry |
| 170 | `NEST-MOD-004` | [apps/server/src/modules/system/user/user.module.ts:10](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.module.ts#L10) | Unresolved collection entry |
| 171 | `NEST-MOD-005` | [apps/server/src/app.module.ts:17](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/app.module.ts#L17) | Unresolved collection entry |
| 172 | `NEST-MOD-005` | [apps/server/src/common/module/database.module.ts:11](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/module/database.module.ts#L11) | Unresolved collection entry |
| 173 | `NEST-MOD-005` | [apps/server/src/common/module/token.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/module/token.module.ts#L8) | Unresolved collection entry |
| 174 | `NEST-MOD-005` | [apps/server/src/modules/dashboard/dashboard.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.module.ts#L8) | Unresolved collection entry |
| 175 | `NEST-MOD-005` | [apps/server/src/modules/monitor/health/health.module.ts:7](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/health/health.module.ts#L7) | Unresolved collection entry |
| 176 | `NEST-MOD-005` | [apps/server/src/modules/monitor/job/job.module.ts:13](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L13) | Unresolved collection entry |
| 177 | `NEST-MOD-005` | [apps/server/src/modules/monitor/job/job.module.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L14) | Unresolved collection entry |
| 178 | `NEST-MOD-005` | [apps/server/src/modules/monitor/job/job.module.ts:16](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.module.ts#L16) | Unresolved collection entry |
| 179 | `NEST-MOD-005` | [apps/server/src/modules/monitor/log/log.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.module.ts#L8) | Unresolved collection entry |
| 180 | `NEST-MOD-005` | [apps/server/src/modules/system/config/config.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/config/config.module.ts#L8) | Unresolved collection entry |
| 181 | `NEST-MOD-005` | [apps/server/src/modules/system/dept/dept.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dept/dept.module.ts#L8) | Unresolved collection entry |
| 182 | `NEST-MOD-005` | [apps/server/src/modules/system/dict/dict.module.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict.module.ts#L9) | Unresolved collection entry |
| 183 | `NEST-MOD-005` | [apps/server/src/modules/system/file/file.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/file/file.module.ts#L8) | Unresolved collection entry |
| 184 | `NEST-MOD-005` | [apps/server/src/modules/system/menu/menu.module.ts:8](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/menu/menu.module.ts#L8) | Unresolved collection entry |
| 185 | `NEST-MOD-005` | [apps/server/src/modules/system/role/role.module.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/role/role.module.ts#L9) | Unresolved collection entry |
| 186 | `NEST-MOD-005` | [apps/server/src/modules/system/user/user.module.ts:10](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.module.ts#L10) | Unresolved collection entry |
| 187 | `NEST-PASSPORT-001` | [apps/server/src/modules/auth/strategies/jwt.strategy.ts:10](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/auth/strategies/jwt.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 188 | `NEST-QUEUE-001` | [apps/server/src/modules/monitor/job/job.processor.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.processor.ts#L9) | Unresolved participant shape |
| 189 | `NEST-QUEUE-004` | [apps/server/src/modules/monitor/job/job.service.ts:22](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L22) | Unresolved token in InjectQueue |
| 190 | `NEST-REFLECTOR-001` | [apps/server/src/common/guard/jwt-auth.guard.ts:14](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/jwt-auth.guard.ts#L14) | Unresolved argument of @nestjs/core#Reflector |
| 191 | `NEST-REFLECTOR-001` | [apps/server/src/common/guard/permission-auth.guard.ts:33](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/permission-auth.guard.ts#L33) | Unresolved argument of @nestjs/core#Reflector |
| 192 | `NEST-REFLECTOR-001` | [apps/server/src/common/guard/role-auth.guard.ts:24](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/role-auth.guard.ts#L24) | Unresolved argument of @nestjs/core#Reflector |
| 193 | `NEST-REFLECTOR-001` | [apps/server/src/common/guard/throttler-limit.guard.ts:33](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/throttler-limit.guard.ts#L33) | Unresolved argument of @nestjs/core#Reflector |
| 194 | `NEST-REFLECTOR-001` | [apps/server/src/common/interceptor/data-scope.interceptor.ts:36](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/data-scope.interceptor.ts#L36) | Unresolved argument of @nestjs/core#Reflector |
| 195 | `NEST-REFLECTOR-001` | [apps/server/src/common/interceptor/response-transform.interceptor.ts:25](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/response-transform.interceptor.ts#L25) | Unresolved argument of @nestjs/core#Reflector |
| 196 | `NEST-REFLECTOR-002` | [apps/server/src/common/guard/repeat-submit.guard.ts:30](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/guard/repeat-submit.guard.ts#L30) | Unresolved argument of @nestjs/core#Reflector |
| 197 | `NEST-REFLECTOR-002` | [apps/server/src/common/interceptor/operlog.interceptor.ts:37](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/operlog.interceptor.ts#L37) | Unresolved argument of @nestjs/core#Reflector |
| 198 | `NEST-REFLECTOR-002` | [apps/server/src/common/interceptor/response-cache.interceptor.ts:24](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/common/interceptor/response-cache.interceptor.ts#L24) | Unresolved argument of @nestjs/core#Reflector |
| 199 | `NEST-RESP-001` | [apps/server/src/modules/auth/auth.controller.ts:42](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/auth/auth.controller.ts#L42) | Unresolved application route settings |
| 200 | `NEST-RESP-001` | [apps/server/src/modules/common/upload/upload.controller.ts:20](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L20) | Unresolved application route settings |
| 201 | `NEST-RESP-001` | [apps/server/src/modules/common/upload/upload.controller.ts:34](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L34) | Unresolved application route settings |
| 202 | `NEST-RESP-001` | [apps/server/src/modules/common/upload/upload.controller.ts:40](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L40) | Unresolved application route settings |
| 203 | `NEST-RESP-001` | [apps/server/src/modules/dashboard/dashboard.controller.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.controller.ts#L9) | Unresolved application route settings |
| 204 | `NEST-RESP-001` | [apps/server/src/modules/monitor/log/log.controller.ts:22](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.controller.ts#L22) | Unresolved application route settings |
| 205 | `NEST-RESP-001` | [apps/server/src/modules/system/dict/dict.controller.ts:103](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict.controller.ts#L103) | Unresolved application route settings |
| 206 | `NEST-RESP-001` | [apps/server/src/modules/system/user/user.controller.ts:88](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.controller.ts#L88) | Unresolved application route settings |
| 207 | `NEST-RESP-002` | [apps/server/src/modules/auth/auth.controller.ts:42](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/auth/auth.controller.ts#L42) | Unresolved application route settings |
| 208 | `NEST-RESP-002` | [apps/server/src/modules/common/upload/upload.controller.ts:20](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L20) | Unresolved application route settings |
| 209 | `NEST-RESP-002` | [apps/server/src/modules/common/upload/upload.controller.ts:34](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L34) | Unresolved application route settings |
| 210 | `NEST-RESP-002` | [apps/server/src/modules/common/upload/upload.controller.ts:40](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L40) | Unresolved application route settings |
| 211 | `NEST-RESP-002` | [apps/server/src/modules/dashboard/dashboard.controller.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.controller.ts#L9) | Unresolved application route settings |
| 212 | `NEST-RESP-002` | [apps/server/src/modules/monitor/log/log.controller.ts:22](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.controller.ts#L22) | Unresolved application route settings |
| 213 | `NEST-RESP-002` | [apps/server/src/modules/system/dict/dict.controller.ts:103](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict.controller.ts#L103) | Unresolved application route settings |
| 214 | `NEST-RESP-002` | [apps/server/src/modules/system/user/user.controller.ts:88](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.controller.ts#L88) | Unresolved application route settings |
| 215 | `NEST-ROUTE-001` | [apps/server/src/modules/auth/auth.controller.ts:42](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/auth/auth.controller.ts#L42) | Unresolved application route settings |
| 216 | `NEST-ROUTE-001` | [apps/server/src/modules/common/upload/upload.controller.ts:20](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L20) | Unresolved application route settings |
| 217 | `NEST-ROUTE-001` | [apps/server/src/modules/common/upload/upload.controller.ts:34](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L34) | Unresolved application route settings |
| 218 | `NEST-ROUTE-001` | [apps/server/src/modules/common/upload/upload.controller.ts:40](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L40) | Unresolved application route settings |
| 219 | `NEST-ROUTE-001` | [apps/server/src/modules/dashboard/dashboard.controller.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.controller.ts#L9) | Unresolved application route settings |
| 220 | `NEST-ROUTE-001` | [apps/server/src/modules/monitor/log/log.controller.ts:22](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.controller.ts#L22) | Unresolved application route settings |
| 221 | `NEST-ROUTE-001` | [apps/server/src/modules/system/dict/dict.controller.ts:103](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict.controller.ts#L103) | Unresolved application route settings |
| 222 | `NEST-ROUTE-001` | [apps/server/src/modules/system/user/user.controller.ts:88](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.controller.ts#L88) | Unresolved application route settings |
| 223 | `NEST-ROUTE-002` | [apps/server/src/modules/auth/auth.controller.ts:42](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/auth/auth.controller.ts#L42) | Unresolved application route settings |
| 224 | `NEST-ROUTE-002` | [apps/server/src/modules/common/upload/upload.controller.ts:20](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L20) | Unresolved application route settings |
| 225 | `NEST-ROUTE-002` | [apps/server/src/modules/common/upload/upload.controller.ts:34](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L34) | Unresolved application route settings |
| 226 | `NEST-ROUTE-002` | [apps/server/src/modules/common/upload/upload.controller.ts:40](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/common/upload/upload.controller.ts#L40) | Unresolved application route settings |
| 227 | `NEST-ROUTE-002` | [apps/server/src/modules/dashboard/dashboard.controller.ts:9](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/dashboard/dashboard.controller.ts#L9) | Unresolved application route settings |
| 228 | `NEST-ROUTE-002` | [apps/server/src/modules/monitor/log/log.controller.ts:22](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.controller.ts#L22) | Unresolved application route settings |
| 229 | `NEST-ROUTE-002` | [apps/server/src/modules/system/dict/dict.controller.ts:103](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict.controller.ts#L103) | Unresolved application route settings |
| 230 | `NEST-ROUTE-002` | [apps/server/src/modules/system/user/user.controller.ts:88](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.controller.ts#L88) | Unresolved application route settings |
| 231 | `NEST-VALIDATE-002` | [apps/server/src/app.module.ts:42](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/app.module.ts#L42) | Unresolved argument of @nestjs/common#ValidationPipe |
| 232 | `TYPEORM-007` | [apps/server/src/modules/monitor/job/job.service.ts:57](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L57) | Cannot verify typeorm#Repository where |
| 233 | `TYPEORM-007` | [apps/server/src/modules/monitor/job/job.service.ts:82](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L82) | Cannot verify typeorm#Repository where |
| 234 | `TYPEORM-007` | [apps/server/src/modules/monitor/job/job.service.ts:125](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L125) | Cannot verify typeorm#Repository where |
| 235 | `TYPEORM-007` | [apps/server/src/modules/monitor/job/job.service.ts:135](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L135) | Cannot verify typeorm#Repository where |
| 236 | `TYPEORM-007` | [apps/server/src/modules/system/user/user.service.ts:37](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L37) | Cannot verify typeorm#Repository where |
| 237 | `TYPEORM-007` | [apps/server/src/modules/system/user/user.service.ts:79](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L79) | Cannot verify typeorm#Repository where |
| 238 | `TYPEORM-007` | [apps/server/src/modules/system/user/user.service.ts:127](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L127) | Cannot verify typeorm#Repository where |
| 239 | `TYPEORM-007` | [apps/server/src/modules/system/user/user.service.ts:254](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L254) | Cannot verify typeorm#Repository where |
| 240 | `TYPEORM-007` | [apps/server/src/modules/system/user/user.service.ts:308](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L308) | Cannot verify typeorm#Repository where |
| 241 | `TYPEORM-007` | [apps/server/src/modules/system/user/user.service.ts:342](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L342) | Cannot verify typeorm#Repository where |
| 242 | `TYPEORM-007` | [apps/server/src/modules/system/user/user.service.ts:352](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L352) | Cannot verify typeorm#Repository where |
| 243 | `TYPEORM-009` | [apps/server/src/modules/monitor/job/job.service.ts:103](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L103) | Unresolved argument of typeorm#Repository |
| 244 | `TYPEORM-009` | [apps/server/src/modules/monitor/job/job.service.ts:104](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L104) | Unresolved argument of typeorm#Repository |
| 245 | `TYPEORM-009` | [apps/server/src/modules/monitor/job/job.service.ts:139](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L139) | Unresolved argument of typeorm#Repository |
| 246 | `TYPEORM-009` | [apps/server/src/modules/monitor/job/job.service.ts:207](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/job/job.service.ts#L207) | Unresolved argument of typeorm#Repository |
| 247 | `TYPEORM-009` | [apps/server/src/modules/monitor/log/log.service.ts:85](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.service.ts#L85) | Unresolved argument of typeorm#Repository |
| 248 | `TYPEORM-009` | [apps/server/src/modules/monitor/log/log.service.ts:133](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.service.ts#L133) | Unresolved argument of typeorm#Repository |
| 249 | `TYPEORM-009` | [apps/server/src/modules/monitor/log/log.service.ts:159](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.service.ts#L159) | Unresolved argument of typeorm#Repository |
| 250 | `TYPEORM-009` | [apps/server/src/modules/monitor/log/log.service.ts:160](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.service.ts#L160) | Unresolved argument of typeorm#Repository |
| 251 | `TYPEORM-009` | [apps/server/src/modules/monitor/log/log.service.ts:161](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/log/log.service.ts#L161) | Unresolved argument of typeorm#Repository |
| 252 | `TYPEORM-009` | [apps/server/src/modules/system/config/config.service.ts:87](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/config/config.service.ts#L87) | Unresolved argument of typeorm#Repository |
| 253 | `TYPEORM-009` | [apps/server/src/modules/system/dict/dict-data.service.ts:97](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict-data.service.ts#L97) | Unresolved argument of typeorm#Repository |
| 254 | `TYPEORM-009` | [apps/server/src/modules/system/dict/dict-type.service.ts:80](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dict/dict-type.service.ts#L80) | Unresolved argument of typeorm#Repository |
| 255 | `TYPEORM-009` | [apps/server/src/modules/system/file/file.service.ts:231](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/file/file.service.ts#L231) | Unresolved argument of typeorm#Repository |
| 256 | `TYPEORM-009` | [apps/server/src/modules/system/menu/menu.service.ts:102](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/menu/menu.service.ts#L102) | Unresolved argument of typeorm#Repository |
| 257 | `TYPEORM-009` | [apps/server/src/modules/system/role/role.service.ts:123](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/role/role.service.ts#L123) | Unresolved argument of typeorm#Repository |
| 258 | `TYPEORM-009` | [apps/server/src/modules/system/role/role.service.ts:152](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/role/role.service.ts#L152) | Unresolved argument of typeorm#Repository |
| 259 | `TYPEORM-009` | [apps/server/src/modules/system/user/user.service.ts:38](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L38) | Unresolved argument of typeorm#Repository |
| 260 | `TYPEORM-009` | [apps/server/src/modules/system/user/user.service.ts:114](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L114) | Unresolved argument of typeorm#Repository |
| 261 | `TYPEORM-009` | [apps/server/src/modules/system/user/user.service.ts:136](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L136) | Unresolved argument of typeorm#Repository |
| 262 | `TYPEORM-009` | [apps/server/src/modules/system/user/user.service.ts:309](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/user/user.service.ts#L309) | Unresolved argument of typeorm#Repository |
| 263 | `TYPEORM-011` | [apps/server/src/modules/monitor/server/server.service.ts:56](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/server/server.service.ts#L56) | Unresolved argument of typeorm#DataSource |
| 264 | `TYPEORM-011` | [apps/server/src/modules/monitor/server/server.service.ts:57](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/monitor/server/server.service.ts#L57) | Unresolved argument of typeorm#DataSource |
| 265 | `TYPEORM-011` | [apps/server/src/modules/system/dept/dept.service.ts:86](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/server/src/modules/system/dept/dept.service.ts#L86) | Unresolved argument of typeorm#DataSource |
| 266 | `VITE-007` | [apps/admin/vite.config.ts:7](https://github.com/Ace627/nestjs-admin-template/blob/5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca/apps/admin/vite.config.ts#L7) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.0 | 0 | 457 | 198 | 10 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 45 | 0 | 0 |
| `typeorm` | 1.1.3 | 0 | 1 | 34 | 0 |
| `mysql2` | 3.24.6 | 0 | 21 | 5 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `axios` | 1.21.1 | 0 | 8 | 0 | 3 |
| `vitest` | 5.1.1 | 0 | 10 | 0 | 0 |
| `bullmq` | 6.7.8 | 0 | 0 | 9 | 0 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 6 | 2 |
| `ioredis` | 6.0.0 | 0 | 0 | 6 | 1 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 4 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 1 | 2 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `rxjs` | 7.8.2 | 3 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 1 | 0 |
| `@nestjs/testing` | 12.5.1 | 0 | 0 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.45 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **550** | **266** | **30** |

<details>
<summary>Results by rule (95 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 1 | 0 |
| [`BULLMQ-012`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L137-L141) | 0 | 0 | 1 | 0 |
| [`BULLMQ-013`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L143-L147) | 0 | 0 | 1 | 0 |
| [`BULLMQ-014`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L149-L153) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 1 | 0 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 1 | 0 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 5 | 5 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 14 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 17 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 61 | 57 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 107 | 11 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 5 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 5 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 5 | 1 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 4 | 0 |
| [`NEST-HEALTH-003`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 0 | 2 |
| [`NEST-HEALTH-004`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/disk/disk.health.ts#L64-L69) | 0 | 0 | 2 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 3 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 4 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 36 | 16 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 36 | 16 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 36 | 16 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 36 | 16 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 36 | 16 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 35 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 17 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 21 | 0 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 1 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 12 | 0 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 6 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 3 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 8 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 8 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 8 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 8 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 22 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 22 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 3 | 0 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 11 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 20 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 3 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/testing`, `multer`, `passport`, `supertest`, `vue` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 61 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@rspack/cli`, `@rspack/core`, `@types/express`, `@types/lodash-es`, `@types/node`, `@types/nprogress`, `@types/passport-jwt`, `@types/supertest`, `@vitejs/plugin-vue`, `@vue/tsconfig`, `@vueuse/core`, `argon2`, `class-transformer`, `class-validator`, `cron-parser`, `cronstrue`, `cross-env`, `dayjs`, `dotenv`, `echarts`, `element-plus`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `esno`, `exceljs`, `globals`, `iconv-lite`, `ip2region-ts`, `lodash-es`, `nest-winston`, `nprogress`, `passport-jwt`, `pinia`, `reflect-metadata`, `sass`, `source-map-support`, `svg-captcha`, `systeminformation`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `ua-parser-js`, `unocss`, `unplugin-auto-import`, `unplugin-element-plus`, `unplugin-vue-components`, `vite-plugin-compression2`, `vue-cropper`, `vue-router`, `vue-tsc`, `webpack-node-externals`, `winston`, `winston-daily-rotate-file`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ace627/nestjs-admin-template.git
cd nestjs-admin-template
git checkout 5a342fc756b4cbacd4f5a5bd2dc6c9b9247afcca
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
