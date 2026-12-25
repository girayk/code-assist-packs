# mubarakar95/huffaz-api

The scan reported no problems. 161 of the 318 checks stayed open.

| | |
|---|---|
| Project | [mubarakar95/huffaz-api](https://github.com/mubarakar95/huffaz-api) |
| Commit | [`c68ccf1`](https://github.com/mubarakar95/huffaz-api/tree/c68ccf114b820a2243a5823124a8f02d0d1f7fc4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 35 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 318 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 153 | The code follows the rule |
| Open | 161 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **318** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mubarakar95__huffaz-api.csv](mubarakar95__huffaz-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 81 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 36 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 28 | Another function builds it. |
| A configuration value cannot be read | 16 | For example, a function builds the configuration. |
| **Total** | **161** | |

<details>
<summary>All 161 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [src/notifications/notifications.queue.ts:13](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/notifications/notifications.queue.ts#L13) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-006` | [src/notifications/notifications.queue.ts:13](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/notifications/notifications.queue.ts#L13) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 3 | `BULLMQ-007` | [src/notifications/notifications.queue.ts:13](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/notifications/notifications.queue.ts#L13) | Cannot verify bullmq#Queue priority |
| 4 | `BULLMQ-008` | [src/notifications/notifications.queue.ts:13](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/notifications/notifications.queue.ts#L13) | Cannot verify bullmq#Queue repeat |
| 5 | `BULLMQ-016` | [src/notifications/notifications.queue.ts:13](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/notifications/notifications.queue.ts#L13) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 6 | `BULLMQ-017` | [src/notifications/notifications.queue.ts:13](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/notifications/notifications.queue.ts#L13) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 7 | `IOREDIS-009` | [src/common/redis.module.ts:8](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/common/redis.module.ts#L8) | Cannot verify ioredis#Redis protocol |
| 8 | `IOREDIS-010` | [src/common/redis.module.ts:8](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/common/redis.module.ts#L8) | Cannot verify ioredis#Redis sentinels |
| 9 | `IOREDIS-011` | [src/common/redis.module.ts:8](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/common/redis.module.ts#L8) | Cannot verify ioredis#Redis name |
| 10 | `IOREDIS-016` | [src/common/redis.module.ts:8](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/common/redis.module.ts#L8) | Cannot verify ioredis#Redis retryStrategy |
| 11 | `IOREDIS-019` | [src/common/redis.module.ts:8](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/common/redis.module.ts#L8) | Cannot verify ioredis#Redis himportFieldsets |
| 12 | `NEST-DI-006` | [src/activity/activity.service.ts:26](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/activity/activity.service.ts#L26) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/auth/auth.controller.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/auth/auth.controller.ts#L32) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/auth/auth.controller.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/auth/auth.controller.ts#L32) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/auth/auth.guard.ts:22](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/auth/auth.guard.ts#L22) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/auth/auth.guard.ts:22](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/auth/auth.guard.ts#L22) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/health/health.controller.ts:14](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/health/health.controller.ts#L14) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/health/health.controller.ts:15](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/health/health.controller.ts#L15) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/health/health.controller.ts:16](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/health/health.controller.ts#L16) | Unresolved registration path declaration:src/common/redis.module.ts#RedisService |
| 20 | `NEST-DI-006` | [src/live/live.gateway.ts:13](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/live/live.gateway.ts#L13) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/notifications/notifications.processor.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/notifications/notifications.processor.ts#L20) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/notifications/notifications.processor.ts:21](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/notifications/notifications.processor.ts#L21) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/notifications/notifications.processor.ts:22](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/notifications/notifications.processor.ts#L22) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/notifications/notifications.queue.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/notifications/notifications.queue.ts#L10) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/students/students.controller.ts:23](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L23) | Unresolved registration path declaration:src/students/students.service.ts#StudentsService |
| 26 | `NEST-DI-006` | [src/students/students.service.ts:23](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.service.ts#L23) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/students/students.service.ts:24](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.service.ts#L24) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/students/students.service.ts:25](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.service.ts#L25) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/students/students.service.ts:26](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.service.ts#L26) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/students/students.service.ts:27](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.service.ts#L27) | Unresolved registration path declaration:src/common/redis.module.ts#RedisService |
| 31 | `NEST-DI-006` | [src/students/students.service.ts:28](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.service.ts#L28) | Unresolved registration path declaration:src/activity/activity.service.ts#ActivityService |
| 32 | `NEST-DI-006` | [src/students/students.service.ts:29](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.service.ts#L29) | Unresolved registration path declaration:src/notifications/notifications.queue.ts#NotificationsQueue |
| 33 | `NEST-DI-006` | [src/students/students.service.ts:30](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.service.ts#L30) | Unresolved registration path declaration:src/live/live.gateway.ts#LiveGateway |
| 34 | `NEST-DI-006` | [src/users/users.controller.ts:23](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/users/users.controller.ts#L23) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/users/users.controller.ts:24](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/users/users.controller.ts#L24) | Unresolved registration path declaration:src/activity/activity.service.ts#ActivityService |
| 36 | `NEST-DI-009` | [src/activity/activity.service.ts:26](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/activity/activity.service.ts#L26) | Unsupported or implicit key |
| 37 | `NEST-DI-009` | [src/auth/auth.guard.ts:22](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/auth/auth.guard.ts#L22) | Unsupported or implicit key |
| 38 | `NEST-DI-009` | [src/auth/auth.guard.ts:22](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/auth/auth.guard.ts#L22) | Unsupported or implicit key |
| 39 | `NEST-DI-009` | [src/health/health.controller.ts:15](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/health/health.controller.ts#L15) | Unsupported or implicit key |
| 40 | `NEST-GLOBAL-001` | [src/app.module.ts:41](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L41) | Unresolved shared registration |
| 41 | `NEST-GLOBAL-002` | [src/app.module.ts:41](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L41) | Unresolved shared registration |
| 42 | `NEST-GLOBAL-003` | [src/app.module.ts:41](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L41) | Unresolved shared registration |
| 43 | `NEST-MOD-001` | [src/activity/activity.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/activity/activity.module.ts#L20) | Unresolved import marker |
| 44 | `NEST-MOD-001` | [src/app.module.ts:23](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L23) | Unresolved import marker |
| 45 | `NEST-MOD-001` | [src/app.module.ts:25](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L25) | Unresolved import marker |
| 46 | `NEST-MOD-001` | [src/app.module.ts:26](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L26) | Unresolved import marker |
| 47 | `NEST-MOD-001` | [src/app.module.ts:27](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L27) | Unresolved import marker |
| 48 | `NEST-MOD-001` | [src/app.module.ts:28](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L28) | Unresolved import marker |
| 49 | `NEST-MOD-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved import marker |
| 50 | `NEST-MOD-001` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved import marker |
| 51 | `NEST-MOD-001` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved import marker |
| 52 | `NEST-MOD-001` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved import marker |
| 53 | `NEST-MOD-001` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved import marker |
| 54 | `NEST-MOD-001` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved import marker |
| 55 | `NEST-MOD-002` | [src/activity/activity.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/activity/activity.module.ts#L20) | Unresolved import marker |
| 56 | `NEST-MOD-002` | [src/app.module.ts:23](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L23) | Unresolved import marker |
| 57 | `NEST-MOD-002` | [src/app.module.ts:25](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L25) | Unresolved import marker |
| 58 | `NEST-MOD-002` | [src/app.module.ts:26](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L26) | Unresolved import marker |
| 59 | `NEST-MOD-002` | [src/app.module.ts:27](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L27) | Unresolved import marker |
| 60 | `NEST-MOD-002` | [src/app.module.ts:28](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L28) | Unresolved import marker |
| 61 | `NEST-MOD-002` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved import marker |
| 62 | `NEST-MOD-002` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved import marker |
| 63 | `NEST-MOD-002` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved import marker |
| 64 | `NEST-MOD-002` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved import marker |
| 65 | `NEST-MOD-002` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved import marker |
| 66 | `NEST-MOD-002` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved import marker |
| 67 | `NEST-MOD-003` | [src/activity/activity.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/activity/activity.module.ts#L20) | Unresolved import marker |
| 68 | `NEST-MOD-003` | [src/app.module.ts:23](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L23) | Unresolved import marker |
| 69 | `NEST-MOD-003` | [src/app.module.ts:25](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L25) | Unresolved import marker |
| 70 | `NEST-MOD-003` | [src/app.module.ts:26](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L26) | Unresolved import marker |
| 71 | `NEST-MOD-003` | [src/app.module.ts:27](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L27) | Unresolved import marker |
| 72 | `NEST-MOD-003` | [src/app.module.ts:28](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L28) | Unresolved import marker |
| 73 | `NEST-MOD-003` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved import marker |
| 74 | `NEST-MOD-003` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved import marker |
| 75 | `NEST-MOD-003` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved import marker |
| 76 | `NEST-MOD-003` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved import marker |
| 77 | `NEST-MOD-003` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved import marker |
| 78 | `NEST-MOD-003` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved import marker |
| 79 | `NEST-MOD-004` | [src/activity/activity.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/activity/activity.module.ts#L20) | Unresolved collection entry |
| 80 | `NEST-MOD-004` | [src/app.module.ts:23](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L23) | Unresolved collection entry |
| 81 | `NEST-MOD-004` | [src/app.module.ts:25](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L25) | Unresolved collection entry |
| 82 | `NEST-MOD-004` | [src/app.module.ts:26](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L26) | Unresolved collection entry |
| 83 | `NEST-MOD-004` | [src/app.module.ts:27](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L27) | Unresolved collection entry |
| 84 | `NEST-MOD-004` | [src/app.module.ts:28](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L28) | Unresolved collection entry |
| 85 | `NEST-MOD-004` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved collection entry |
| 86 | `NEST-MOD-004` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved collection entry |
| 87 | `NEST-MOD-004` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved collection entry |
| 88 | `NEST-MOD-004` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved collection entry |
| 89 | `NEST-MOD-004` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved collection entry |
| 90 | `NEST-MOD-004` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved collection entry |
| 91 | `NEST-MOD-005` | [src/activity/activity.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/activity/activity.module.ts#L20) | Unresolved collection entry |
| 92 | `NEST-MOD-005` | [src/app.module.ts:23](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L23) | Unresolved collection entry |
| 93 | `NEST-MOD-005` | [src/app.module.ts:25](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L25) | Unresolved collection entry |
| 94 | `NEST-MOD-005` | [src/app.module.ts:26](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L26) | Unresolved collection entry |
| 95 | `NEST-MOD-005` | [src/app.module.ts:27](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L27) | Unresolved collection entry |
| 96 | `NEST-MOD-005` | [src/app.module.ts:28](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L28) | Unresolved collection entry |
| 97 | `NEST-MOD-005` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved collection entry |
| 98 | `NEST-MOD-005` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved collection entry |
| 99 | `NEST-MOD-005` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved collection entry |
| 100 | `NEST-MOD-005` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved collection entry |
| 101 | `NEST-MOD-005` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved collection entry |
| 102 | `NEST-MOD-005` | [src/worker.module.ts:10](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/worker.module.ts#L10) | Unresolved collection entry |
| 103 | `NEST-MOD-008` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved collection entry |
| 104 | `NEST-MOD-008` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved collection entry |
| 105 | `NEST-MOD-009` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved local export token |
| 106 | `NEST-MOD-009` | [src/database/database.module.ts:20](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/database/database.module.ts#L20) | Unresolved local export token |
| 107 | `NEST-PRV-001` | [src/app.module.ts:41](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L41) | Unresolved registration strategy |
| 108 | `NEST-QUEUE-001` | [src/notifications/notifications.processor.ts:15](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/notifications/notifications.processor.ts#L15) | Unresolved participant shape |
| 109 | `NEST-REFLECTOR-001` | [src/auth/auth.guard.ts:26](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/auth/auth.guard.ts#L26) | Unresolved argument of @nestjs/core#Reflector |
| 110 | `NEST-REFLECTOR-001` | [src/auth/auth.guard.ts:37](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/auth/auth.guard.ts#L37) | Unresolved argument of @nestjs/core#Reflector |
| 111 | `NEST-RESP-001` | [src/auth/auth.controller.ts:67](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/auth/auth.controller.ts#L67) | Unresolved application route settings |
| 112 | `NEST-RESP-001` | [src/students/students.controller.ts:25](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L25) | Unresolved application route settings |
| 113 | `NEST-RESP-001` | [src/students/students.controller.ts:40](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L40) | Unresolved application route settings |
| 114 | `NEST-RESP-001` | [src/students/students.controller.ts:45](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L45) | Unresolved application route settings |
| 115 | `NEST-RESP-002` | [src/auth/auth.controller.ts:67](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/auth/auth.controller.ts#L67) | Unresolved application route settings |
| 116 | `NEST-RESP-002` | [src/students/students.controller.ts:25](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L25) | Unresolved application route settings |
| 117 | `NEST-RESP-002` | [src/students/students.controller.ts:40](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L40) | Unresolved application route settings |
| 118 | `NEST-RESP-002` | [src/students/students.controller.ts:45](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L45) | Unresolved application route settings |
| 119 | `NEST-ROUTE-001` | [src/auth/auth.controller.ts:67](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/auth/auth.controller.ts#L67) | Unresolved application route settings |
| 120 | `NEST-ROUTE-001` | [src/students/students.controller.ts:25](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L25) | Unresolved application route settings |
| 121 | `NEST-ROUTE-001` | [src/students/students.controller.ts:40](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L40) | Unresolved application route settings |
| 122 | `NEST-ROUTE-001` | [src/students/students.controller.ts:45](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L45) | Unresolved application route settings |
| 123 | `NEST-ROUTE-002` | [src/auth/auth.controller.ts:67](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/auth/auth.controller.ts#L67) | Unresolved application route settings |
| 124 | `NEST-ROUTE-002` | [src/students/students.controller.ts:25](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L25) | Unresolved application route settings |
| 125 | `NEST-ROUTE-002` | [src/students/students.controller.ts:40](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L40) | Unresolved application route settings |
| 126 | `NEST-ROUTE-002` | [src/students/students.controller.ts:45](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/students/students.controller.ts#L45) | Unresolved application route settings |
| 127 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 128 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 129 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 130 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 131 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 132 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 133 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 134 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 135 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 136 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 137 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 138 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 139 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 140 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 141 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 142 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 143 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 144 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 145 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 146 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 147 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 148 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 149 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 150 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 151 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 152 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 153 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 154 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 155 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 156 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 157 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 158 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 159 | `NEST-THROTTLE-001` | [src/app.module.ts:32](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/app.module.ts#L32) | Unresolved numeric registration |
| 160 | `TYPEORM-009` | [src/notifications/notifications.processor.ts:42](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/notifications/notifications.processor.ts#L42) | Unresolved argument of typeorm#Repository |
| 161 | `TYPEORM-011` | [src/health/health.controller.ts:30](https://github.com/mubarakar95/huffaz-api/blob/c68ccf114b820a2243a5823124a8f02d0d1f7fc4/src/health/health.controller.ts#L30) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 67 | 114 | 2 |
| `supertest` | 7.3.2 | 0 | 48 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 4 | 33 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 17 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 4 | 0 | 2 |
| `bullmq` | 6.7.12 | 0 | 0 | 6 | 0 |
| `ioredis` | 6.1.1 | 0 | 1 | 5 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 4 | 1 | 0 |
| `@nestjs/mongoose` | 12.0.2 | 0 | 4 | 0 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 2 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `mongoose` | 9.13.2 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **153** | **161** | **4** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 0 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 1 | 24 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 21 | 4 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 2 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 4 | 12 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 4 | 12 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 4 | 12 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 4 | 12 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 4 | 12 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 2 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 1 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 1 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 2 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 4 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 4 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 4 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 4 | 0 |
| [`NEST-THROTTLE-001`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.guard.ts#L328-L349) | 0 | 0 | 33 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 8 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 8 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 28 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 11 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 8 | 0 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 1 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/testing`, `pg`, `rxjs`, `socket.io`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@playwright/test`, `@types/express`, `@types/node`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `mongodb-memory-server`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `socket.io-client`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mubarakar95/huffaz-api.git
cd huffaz-api
git checkout c68ccf114b820a2243a5823124a8f02d0d1f7fc4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
