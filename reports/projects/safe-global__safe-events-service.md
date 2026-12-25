# safe-global/safe-events-service

The scan reported no problems. 96 of the 446 checks stayed open.

| | |
|---|---|
| Project | [safe-global/safe-events-service](https://github.com/safe-global/safe-events-service) |
| Commit | [`06e35a9`](https://github.com/safe-global/safe-events-service/tree/06e35a97fc52ffe07019107da3950539be5bb4ef) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 73 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 446 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 350 | The code follows the rule |
| Open | 96 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **446** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [safe-global__safe-events-service.csv](safe-global__safe-events-service.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 52 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 25 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 18 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **96** | |

<details>
<summary>All 96 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CIRC-002` | [src/modules/webhook/webhook.module.ts:93](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L93) | Unresolved factory cycle |
| 2 | `NEST-CIRC-003` | [src/modules/webhook/webhook.module.ts:93](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L93) | Unresolved factory cycle |
| 3 | `NEST-CONFIG-001` | [src/app.module.ts:20](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L20) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 4 | `NEST-CONFIG-001` | [src/config/environment.spec.ts:201](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/config/environment.spec.ts#L201) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 5 | `NEST-CONFIG-001` | [src/datasources/queue/queue.provider.spec.ts:21](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/queue/queue.provider.spec.ts#L21) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 6 | `NEST-CONFIG-001` | [src/modules/events/events.controller.spec.ts:18](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/events/events.controller.spec.ts#L18) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 7 | `NEST-CONFIG-001` | [src/modules/events/events.service.spec.ts:32](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/events/events.service.spec.ts#L32) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 8 | `NEST-CONFIG-001` | [src/modules/health/health.controller.spec.ts:25](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/health/health.controller.spec.ts#L25) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 9 | `NEST-CONFIG-001` | [src/modules/health/health.controller.spec.ts:66](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/health/health.controller.spec.ts#L66) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 10 | `NEST-CONFIG-001` | [src/modules/webhook/webhook.service.spec.ts:41](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.service.spec.ts#L41) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 11 | `NEST-CONFIG-001` | [src/modules/webhook/webhookDispatcher.service.spec.ts:63](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhookDispatcher.service.spec.ts#L63) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 12 | `NEST-CONFIG-004` | [src/app.module.ts:20](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L20) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 13 | `NEST-CONFIG-004` | [src/config/environment.spec.ts:201](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/config/environment.spec.ts#L201) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 14 | `NEST-CONFIG-004` | [src/datasources/queue/queue.provider.spec.ts:21](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/queue/queue.provider.spec.ts#L21) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 15 | `NEST-CONFIG-004` | [src/modules/events/events.controller.spec.ts:18](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/events/events.controller.spec.ts#L18) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 16 | `NEST-CONFIG-004` | [src/modules/events/events.service.spec.ts:32](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/events/events.service.spec.ts#L32) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 17 | `NEST-CONFIG-004` | [src/modules/health/health.controller.spec.ts:25](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/health/health.controller.spec.ts#L25) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 18 | `NEST-CONFIG-004` | [src/modules/health/health.controller.spec.ts:66](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/health/health.controller.spec.ts#L66) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 19 | `NEST-CONFIG-004` | [src/modules/webhook/webhook.service.spec.ts:41](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.service.spec.ts#L41) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 20 | `NEST-CONFIG-004` | [src/modules/webhook/webhookDispatcher.service.spec.ts:63](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhookDispatcher.service.spec.ts#L63) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 21 | `NEST-CONFIG-005` | [src/app.module.ts:20](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L20) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 22 | `NEST-CONFIG-005` | [src/config/environment.spec.ts:201](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/config/environment.spec.ts#L201) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 23 | `NEST-CONFIG-005` | [src/datasources/queue/queue.provider.spec.ts:21](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/queue/queue.provider.spec.ts#L21) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 24 | `NEST-CONFIG-005` | [src/modules/events/events.controller.spec.ts:18](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/events/events.controller.spec.ts#L18) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 25 | `NEST-CONFIG-005` | [src/modules/events/events.service.spec.ts:32](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/events/events.service.spec.ts#L32) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 26 | `NEST-CONFIG-005` | [src/modules/health/health.controller.spec.ts:25](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/health/health.controller.spec.ts#L25) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 27 | `NEST-CONFIG-005` | [src/modules/health/health.controller.spec.ts:66](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/health/health.controller.spec.ts#L66) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 28 | `NEST-CONFIG-005` | [src/modules/webhook/webhook.service.spec.ts:41](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.service.spec.ts#L41) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 29 | `NEST-CONFIG-005` | [src/modules/webhook/webhookDispatcher.service.spec.ts:63](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhookDispatcher.service.spec.ts#L63) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 30 | `NEST-DI-001` | [src/modules/webhook/webhook.module.ts:95](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L95) | unavailable value ConfigService at src/modules/webhook/webhook.module.ts:95 |
| 31 | `NEST-DI-002` | [src/main.ts:67](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/main.ts#L67) | Unresolved lookup lifetime |
| 32 | `NEST-DI-003` | [src/main.ts:67](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/main.ts#L67) | Unresolved lookup lifetime |
| 33 | `NEST-DI-006` | [src/datasources/db/database.health.ts:16](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/db/database.health.ts#L16) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/datasources/db/database.health.ts:17](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/db/database.health.ts#L17) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/datasources/db/database.health.ts:18](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/db/database.health.ts#L18) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/datasources/queue/queue.health.ts:14](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/queue/queue.health.ts#L14) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/datasources/queue/queue.provider.ts:45](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/queue/queue.provider.ts#L45) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/modules/about/about.service.ts:12](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/about/about.service.ts#L12) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/modules/events/events.service.ts:21](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/events/events.service.ts#L21) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/modules/health/health.controller.ts:12](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/health/health.controller.ts#L12) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/modules/webhook/webhook.module.ts:95](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L95) | unavailable value ConfigService at src/modules/webhook/webhook.module.ts:95 |
| 42 | `NEST-DI-006` | [src/modules/webhook/webhook.service.ts:27](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.service.ts#L27) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/modules/webhook/webhook.service.ts:29](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.service.ts#L29) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/modules/webhook/webhookDispatcher.service.ts:63](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhookDispatcher.service.ts#L63) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [src/modules/webhook/webhookDispatcher.service.ts:65](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhookDispatcher.service.ts#L65) | unavailable value CACHE_MANAGER at src/modules/webhook/webhookDispatcher.service.ts:65 |
| 46 | `NEST-DI-006` | [src/modules/webhook/webhookDispatcher.service.ts:66](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhookDispatcher.service.ts#L66) | Unsupported or implicit key |
| 47 | `NEST-DI-009` | [src/modules/webhook/webhook.module.ts:95](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L95) | unavailable value ConfigService at src/modules/webhook/webhook.module.ts:95 |
| 48 | `NEST-DI-009` | [src/modules/webhook/webhookDispatcher.service.ts:65](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhookDispatcher.service.ts#L65) | unavailable value CACHE_MANAGER at src/modules/webhook/webhookDispatcher.service.ts:65 |
| 49 | `NEST-HEALTH-006` | [src/datasources/db/database.health.ts:35](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/db/database.health.ts#L35) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 50 | `NEST-HEALTH-006` | [src/datasources/queue/queue.health.ts:26](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/queue/queue.health.ts#L26) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 51 | `NEST-HEALTH-006` | [src/datasources/queue/queue.health.ts:30](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/queue/queue.health.ts#L30) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 52 | `NEST-HEALTH-006` | [src/datasources/queue/queue.health.ts:34](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/queue/queue.health.ts#L34) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 53 | `NEST-MOD-001` | [src/app.module.ts:20](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L20) | Unresolved import marker |
| 54 | `NEST-MOD-001` | [src/app.module.ts:24](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L24) | Unresolved import marker |
| 55 | `NEST-MOD-001` | [src/app.module.ts:36](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L36) | Unresolved import marker |
| 56 | `NEST-MOD-001` | [src/datasources/db/database.module.ts:4](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/db/database.module.ts#L4) | Unresolved import marker |
| 57 | `NEST-MOD-001` | [src/modules/health/health.module.ts:9](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/health/health.module.ts#L9) | Unresolved import marker |
| 58 | `NEST-MOD-001` | [src/modules/webhook/webhook.module.ts:88](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L88) | Unresolved import marker |
| 59 | `NEST-MOD-001` | [src/modules/webhook/webhook.module.ts:88](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L88) | Unresolved import marker |
| 60 | `NEST-MOD-002` | [src/app.module.ts:20](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L20) | Unresolved import marker |
| 61 | `NEST-MOD-002` | [src/app.module.ts:24](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L24) | Unresolved import marker |
| 62 | `NEST-MOD-002` | [src/app.module.ts:36](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L36) | Unresolved import marker |
| 63 | `NEST-MOD-002` | [src/datasources/db/database.module.ts:4](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/db/database.module.ts#L4) | Unresolved import marker |
| 64 | `NEST-MOD-002` | [src/modules/health/health.module.ts:9](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/health/health.module.ts#L9) | Unresolved import marker |
| 65 | `NEST-MOD-002` | [src/modules/webhook/webhook.module.ts:88](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L88) | Unresolved import marker |
| 66 | `NEST-MOD-002` | [src/modules/webhook/webhook.module.ts:88](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L88) | Unresolved import marker |
| 67 | `NEST-MOD-003` | [src/app.module.ts:20](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L20) | Unresolved import marker |
| 68 | `NEST-MOD-003` | [src/app.module.ts:24](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L24) | Unresolved import marker |
| 69 | `NEST-MOD-003` | [src/app.module.ts:36](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L36) | Unresolved import marker |
| 70 | `NEST-MOD-003` | [src/datasources/db/database.module.ts:4](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/db/database.module.ts#L4) | Unresolved import marker |
| 71 | `NEST-MOD-003` | [src/modules/health/health.module.ts:9](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/health/health.module.ts#L9) | Unresolved import marker |
| 72 | `NEST-MOD-003` | [src/modules/webhook/webhook.module.ts:88](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L88) | Unresolved import marker |
| 73 | `NEST-MOD-003` | [src/modules/webhook/webhook.module.ts:88](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L88) | Unresolved import marker |
| 74 | `NEST-MOD-004` | [src/app.module.ts:20](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L20) | Unresolved collection entry |
| 75 | `NEST-MOD-004` | [src/app.module.ts:24](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L24) | Unresolved collection entry |
| 76 | `NEST-MOD-004` | [src/app.module.ts:36](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L36) | Unresolved collection entry |
| 77 | `NEST-MOD-004` | [src/datasources/db/database.module.ts:4](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/db/database.module.ts#L4) | Unresolved collection entry |
| 78 | `NEST-MOD-004` | [src/modules/health/health.module.ts:9](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/health/health.module.ts#L9) | Unresolved collection entry |
| 79 | `NEST-MOD-004` | [src/modules/webhook/webhook.module.ts:88](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L88) | Unresolved collection entry |
| 80 | `NEST-MOD-004` | [src/modules/webhook/webhook.module.ts:88](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L88) | Unresolved collection entry |
| 81 | `NEST-MOD-005` | [src/app.module.ts:20](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L20) | Unresolved collection entry |
| 82 | `NEST-MOD-005` | [src/app.module.ts:24](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L24) | Unresolved collection entry |
| 83 | `NEST-MOD-005` | [src/app.module.ts:36](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/app.module.ts#L36) | Unresolved collection entry |
| 84 | `NEST-MOD-005` | [src/datasources/db/database.module.ts:4](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/db/database.module.ts#L4) | Unresolved collection entry |
| 85 | `NEST-MOD-005` | [src/modules/health/health.module.ts:9](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/health/health.module.ts#L9) | Unresolved collection entry |
| 86 | `NEST-MOD-005` | [src/modules/webhook/webhook.module.ts:88](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L88) | Unresolved collection entry |
| 87 | `NEST-MOD-005` | [src/modules/webhook/webhook.module.ts:88](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L88) | Unresolved collection entry |
| 88 | `NEST-MOD-008` | [src/datasources/db/database.module.ts:5](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/db/database.module.ts#L5) | Unresolved collection entry |
| 89 | `NEST-MOD-008` | [src/modules/webhook/webhook.module.ts:99](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L99) | Unresolved collection entry |
| 90 | `NEST-MOD-009` | [src/datasources/db/database.module.ts:5](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/datasources/db/database.module.ts#L5) | Unresolved local export token |
| 91 | `NEST-MOD-009` | [src/modules/webhook/webhook.module.ts:99](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.module.ts#L99) | Unresolved local export token |
| 92 | `NEST-PIPE-002` | [src/main.ts:71](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/main.ts#L71) | Unresolved callable member transform |
| 93 | `TYPEORM-007` | [src/modules/webhook/webhook.service.spec.ts:155](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.service.spec.ts#L155) | Cannot verify typeorm#Repository where |
| 94 | `TYPEORM-007` | [src/modules/webhook/webhook.service.spec.ts:172](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.service.spec.ts#L172) | Cannot verify typeorm#Repository where |
| 95 | `TYPEORM-009` | [src/modules/webhook/webhook.service.ts:132](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhook.service.ts#L132) | Unresolved argument of typeorm#Repository |
| 96 | `TYPEORM-009` | [src/modules/webhook/webhookDispatcher.service.ts:123](https://github.com/safe-global/safe-events-service/blob/06e35a97fc52ffe07019107da3950539be5bb4ef/src/modules/webhook/webhookDispatcher.service.ts#L123) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 226 | 0 | 0 |
| `@nestjs/core` | 12.7.1 | 0 | 98 | 61 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 0 | 27 | 0 |
| `@nestjs/testing` | 12.7.1 | 0 | 13 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 6 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 2 | 4 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 4 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 1 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **350** | **96** | **0** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 9 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 9 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 9 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 4 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 1 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 10 | 14 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 22 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 2 | 0 | 0 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 4 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 8 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 8 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 8 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 8 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 8 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 3 | 2 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 2 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 13 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 36 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 110 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 36 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 43 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 2 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 2 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/cache-manager`, `@nestjs/schedule` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@faker-js/faker`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `amqp-connection-manager`, `amqplib`, `cache-manager`, `class-transformer`, `class-validator`, `dd-trace`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-prettier`, `eventsource`, `globals`, `husky`, `jest`, `lint-staged`, `nestjs-pino`, `pino-http`, `pino-pretty`, `prettier`, `reflect-metadata`, `ts-jest`, `ts-node`, `tsconfig-paths`, `typescript`, `undici`, `viem`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/safe-global/safe-events-service.git
cd safe-events-service
git checkout 06e35a97fc52ffe07019107da3950539be5bb4ef
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
