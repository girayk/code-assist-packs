# dhatzipouflis/game-library-api

The scan reported no problems. 107 of the 418 checks stayed open.

| | |
|---|---|
| Project | [dhatzipouflis/game-library-api](https://github.com/dhatzipouflis/game-library-api) |
| Commit | [`d0d6c57`](https://github.com/dhatzipouflis/game-library-api/tree/d0d6c57b58c7e851f5b918ea315a6123655c4985) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 91 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 418 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 287 | The code follows the rule |
| Open | 107 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 24 | The rule does not concern this place or the installed version |
| **Total** | **418** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dhatzipouflis__game-library-api.csv](dhatzipouflis__game-library-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 41 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 37 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 28 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **107** | |

<details>
<summary>All 107 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-AXIOS-003` | [src/integrations/cheapshark/cheapshark.service.ts:39](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.service.ts#L39) | Unresolved argument of @nestjs/axios#HttpService |
| 2 | `NEST-AXIOS-003` | [src/integrations/cheapshark/cheapshark.service.ts:84](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.service.ts#L84) | Unresolved argument of @nestjs/axios#HttpService |
| 3 | `NEST-AXIOS-003` | [src/integrations/cheapshark/cheapshark.service.ts:114](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.service.ts#L114) | Unresolved argument of @nestjs/axios#HttpService |
| 4 | `NEST-AXIOS-003` | [src/integrations/rawg/rawg.service.ts:44](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/rawg/rawg.service.ts#L44) | Unresolved argument of @nestjs/axios#HttpService |
| 5 | `NEST-AXIOS-003` | [src/integrations/rawg/rawg.service.ts:84](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/rawg/rawg.service.ts#L84) | Unresolved argument of @nestjs/axios#HttpService |
| 6 | `NEST-DI-006` | [src/auth/auth.service.ts:18](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/auth.service.ts#L18) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/auth/guards/roles.guard.ts:12](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/guards/roles.guard.ts#L12) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/auth/strategies/jwt.strategy.ts:11](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/strategies/jwt.strategy.ts#L11) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/cache/app-cache.service.ts:13](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/cache/app-cache.service.ts#L13) | unavailable value CACHE_MANAGER at src/cache/app-cache.service.ts:13 |
| 10 | `NEST-DI-006` | [src/common/filters/all-exceptions.filter.ts:15](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/common/filters/all-exceptions.filter.ts#L15) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/email/email.service.ts:13](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/email/email.service.ts#L13) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/games/repositories/games.repository.ts:14](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/games/repositories/games.repository.ts#L14) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/health/health.controller.ts:22](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/health/health.controller.ts#L22) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/health/health.controller.ts:24](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/health/health.controller.ts#L24) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/health/redis-health.indicator.ts:10](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/health/redis-health.indicator.ts#L10) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/integrations/cheapshark/cheapshark.service.ts:20](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.service.ts#L20) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/integrations/rawg/rawg.service.ts:21](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/rawg/rawg.service.ts#L21) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/integrations/rawg/rawg.service.ts:22](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/rawg/rawg.service.ts#L22) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/price-alerts/repositories/price-alerts.repository.ts:14](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/price-alerts/repositories/price-alerts.repository.ts#L14) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/user-games/repositories/user-games.repository.ts:14](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/user-games/repositories/user-games.repository.ts#L14) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/users/repositories/users.repository.ts:11](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/users/repositories/users.repository.ts#L11) | Unsupported or implicit key |
| 22 | `NEST-DI-009` | [src/cache/app-cache.service.ts:13](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/cache/app-cache.service.ts#L13) | unavailable value CACHE_MANAGER at src/cache/app-cache.service.ts:13 |
| 23 | `NEST-DI-009` | [src/common/filters/all-exceptions.filter.ts:15](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/common/filters/all-exceptions.filter.ts#L15) | Unsupported or implicit key |
| 24 | `NEST-DI-009` | [src/games/repositories/games.repository.ts:14](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/games/repositories/games.repository.ts#L14) | Unsupported or implicit key |
| 25 | `NEST-DI-009` | [src/price-alerts/repositories/price-alerts.repository.ts:14](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/price-alerts/repositories/price-alerts.repository.ts#L14) | Unsupported or implicit key |
| 26 | `NEST-DI-009` | [src/user-games/repositories/user-games.repository.ts:14](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/user-games/repositories/user-games.repository.ts#L14) | Unsupported or implicit key |
| 27 | `NEST-DI-009` | [src/users/repositories/users.repository.ts:11](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/users/repositories/users.repository.ts#L11) | Unsupported or implicit key |
| 28 | `NEST-JWT-001` | [src/auth/auth.service.ts:70](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/auth.service.ts#L70) | Unresolved payload or options |
| 29 | `NEST-MOD-001` | [src/app.module.ts:18](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L18) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [src/app.module.ts:22](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L22) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [src/app.module.ts:40](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L40) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [src/auth/auth.module.ts:16](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [src/cache/app-cache.module.ts:14](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/cache/app-cache.module.ts#L14) | Unresolved import marker |
| 34 | `NEST-MOD-001` | [src/games/games.module.ts:12](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/games/games.module.ts#L12) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [src/health/health.module.ts:10](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/health/health.module.ts#L10) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [src/integrations/cheapshark/cheapshark.module.ts:17](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.module.ts#L17) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [src/integrations/cheapshark/cheapshark.module.ts:19](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.module.ts#L19) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [src/integrations/rawg/rawg.module.ts:13](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/rawg/rawg.module.ts#L13) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [src/price-alerts/price-alerts.module.ts:27](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/price-alerts/price-alerts.module.ts#L27) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [src/user-games/user-games.module.ts:19](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/user-games/user-games.module.ts#L19) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [src/users/users.module.ts:10](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/users/users.module.ts#L10) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [src/app.module.ts:18](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L18) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [src/app.module.ts:22](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L22) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [src/app.module.ts:40](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L40) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [src/auth/auth.module.ts:16](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [src/cache/app-cache.module.ts:14](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/cache/app-cache.module.ts#L14) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [src/games/games.module.ts:12](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/games/games.module.ts#L12) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [src/health/health.module.ts:10](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/health/health.module.ts#L10) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [src/integrations/cheapshark/cheapshark.module.ts:17](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.module.ts#L17) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [src/integrations/cheapshark/cheapshark.module.ts:19](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.module.ts#L19) | Unresolved import marker |
| 51 | `NEST-MOD-002` | [src/integrations/rawg/rawg.module.ts:13](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/rawg/rawg.module.ts#L13) | Unresolved import marker |
| 52 | `NEST-MOD-002` | [src/price-alerts/price-alerts.module.ts:27](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/price-alerts/price-alerts.module.ts#L27) | Unresolved import marker |
| 53 | `NEST-MOD-002` | [src/user-games/user-games.module.ts:19](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/user-games/user-games.module.ts#L19) | Unresolved import marker |
| 54 | `NEST-MOD-002` | [src/users/users.module.ts:10](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/users/users.module.ts#L10) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [src/app.module.ts:18](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L18) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [src/app.module.ts:22](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L22) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [src/app.module.ts:40](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L40) | Unresolved import marker |
| 58 | `NEST-MOD-003` | [src/auth/auth.module.ts:16](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 59 | `NEST-MOD-003` | [src/cache/app-cache.module.ts:14](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/cache/app-cache.module.ts#L14) | Unresolved import marker |
| 60 | `NEST-MOD-003` | [src/games/games.module.ts:12](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/games/games.module.ts#L12) | Unresolved import marker |
| 61 | `NEST-MOD-003` | [src/health/health.module.ts:10](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/health/health.module.ts#L10) | Unresolved import marker |
| 62 | `NEST-MOD-003` | [src/integrations/cheapshark/cheapshark.module.ts:17](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.module.ts#L17) | Unresolved import marker |
| 63 | `NEST-MOD-003` | [src/integrations/cheapshark/cheapshark.module.ts:19](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.module.ts#L19) | Unresolved import marker |
| 64 | `NEST-MOD-003` | [src/integrations/rawg/rawg.module.ts:13](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/rawg/rawg.module.ts#L13) | Unresolved import marker |
| 65 | `NEST-MOD-003` | [src/price-alerts/price-alerts.module.ts:27](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/price-alerts/price-alerts.module.ts#L27) | Unresolved import marker |
| 66 | `NEST-MOD-003` | [src/user-games/user-games.module.ts:19](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/user-games/user-games.module.ts#L19) | Unresolved import marker |
| 67 | `NEST-MOD-003` | [src/users/users.module.ts:10](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/users/users.module.ts#L10) | Unresolved import marker |
| 68 | `NEST-MOD-004` | [src/app.module.ts:18](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L18) | Unresolved collection entry |
| 69 | `NEST-MOD-004` | [src/app.module.ts:22](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L22) | Unresolved collection entry |
| 70 | `NEST-MOD-004` | [src/app.module.ts:40](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L40) | Unresolved collection entry |
| 71 | `NEST-MOD-004` | [src/auth/auth.module.ts:16](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/auth.module.ts#L16) | Unresolved collection entry |
| 72 | `NEST-MOD-004` | [src/cache/app-cache.module.ts:14](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/cache/app-cache.module.ts#L14) | Unresolved collection entry |
| 73 | `NEST-MOD-004` | [src/games/games.module.ts:12](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/games/games.module.ts#L12) | Unresolved collection entry |
| 74 | `NEST-MOD-004` | [src/health/health.module.ts:10](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/health/health.module.ts#L10) | Unresolved collection entry |
| 75 | `NEST-MOD-004` | [src/integrations/cheapshark/cheapshark.module.ts:17](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.module.ts#L17) | Unresolved collection entry |
| 76 | `NEST-MOD-004` | [src/integrations/cheapshark/cheapshark.module.ts:19](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.module.ts#L19) | Unresolved collection entry |
| 77 | `NEST-MOD-004` | [src/integrations/rawg/rawg.module.ts:13](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/rawg/rawg.module.ts#L13) | Unresolved collection entry |
| 78 | `NEST-MOD-004` | [src/price-alerts/price-alerts.module.ts:27](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/price-alerts/price-alerts.module.ts#L27) | Unresolved collection entry |
| 79 | `NEST-MOD-004` | [src/user-games/user-games.module.ts:19](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/user-games/user-games.module.ts#L19) | Unresolved collection entry |
| 80 | `NEST-MOD-004` | [src/users/users.module.ts:10](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/users/users.module.ts#L10) | Unresolved collection entry |
| 81 | `NEST-MOD-005` | [src/app.module.ts:18](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L18) | Unresolved collection entry |
| 82 | `NEST-MOD-005` | [src/app.module.ts:22](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L22) | Unresolved collection entry |
| 83 | `NEST-MOD-005` | [src/app.module.ts:40](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/app.module.ts#L40) | Unresolved collection entry |
| 84 | `NEST-MOD-005` | [src/auth/auth.module.ts:16](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/auth.module.ts#L16) | Unresolved collection entry |
| 85 | `NEST-MOD-005` | [src/cache/app-cache.module.ts:14](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/cache/app-cache.module.ts#L14) | Unresolved collection entry |
| 86 | `NEST-MOD-005` | [src/games/games.module.ts:12](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/games/games.module.ts#L12) | Unresolved collection entry |
| 87 | `NEST-MOD-005` | [src/health/health.module.ts:10](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/health/health.module.ts#L10) | Unresolved collection entry |
| 88 | `NEST-MOD-005` | [src/integrations/cheapshark/cheapshark.module.ts:17](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.module.ts#L17) | Unresolved collection entry |
| 89 | `NEST-MOD-005` | [src/integrations/cheapshark/cheapshark.module.ts:19](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.module.ts#L19) | Unresolved collection entry |
| 90 | `NEST-MOD-005` | [src/integrations/rawg/rawg.module.ts:13](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/rawg/rawg.module.ts#L13) | Unresolved collection entry |
| 91 | `NEST-MOD-005` | [src/price-alerts/price-alerts.module.ts:27](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/price-alerts/price-alerts.module.ts#L27) | Unresolved collection entry |
| 92 | `NEST-MOD-005` | [src/user-games/user-games.module.ts:19](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/user-games/user-games.module.ts#L19) | Unresolved collection entry |
| 93 | `NEST-MOD-005` | [src/users/users.module.ts:10](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/users/users.module.ts#L10) | Unresolved collection entry |
| 94 | `NEST-MOD-008` | [src/auth/auth.module.ts:37](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/auth.module.ts#L37) | Unresolved collection entry |
| 95 | `NEST-MOD-009` | [src/auth/auth.module.ts:37](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/auth.module.ts#L37) | Unresolved local export token |
| 96 | `NEST-PASSPORT-001` | [src/auth/strategies/jwt.strategy.ts:10](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/strategies/jwt.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 97 | `NEST-PIPE-002` | [src/main.ts:13](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/main.ts#L13) | Unresolved callable member transform |
| 98 | `NEST-REFLECTOR-001` | [src/auth/guards/roles.guard.ts:15](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/auth/guards/roles.guard.ts#L15) | Unresolved argument of @nestjs/core#Reflector |
| 99 | `NODEMAILER-009` | [src/email/email.service.ts:26](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/email/email.service.ts#L26) | Cannot verify nodemailer#default.createTransport secure |
| 100 | `RXJS-006` | [src/integrations/cheapshark/cheapshark.service.ts:38](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/cheapshark/cheapshark.service.ts#L38) | A condition decides whether rxjs#firstValueFrom runs |
| 101 | `RXJS-006` | [src/integrations/rawg/rawg.service.ts:43](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/integrations/rawg/rawg.service.ts#L43) | A condition decides whether rxjs#firstValueFrom runs |
| 102 | `TYPEORM-007` | [src/games/repositories/games.repository.ts:32](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/games/repositories/games.repository.ts#L32) | Cannot verify typeorm#Repository where |
| 103 | `TYPEORM-007` | [src/games/repositories/games.repository.ts:54](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/games/repositories/games.repository.ts#L54) | Cannot verify typeorm#Repository where |
| 104 | `TYPEORM-007` | [src/price-alerts/repositories/price-alerts.repository.ts:19](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/price-alerts/repositories/price-alerts.repository.ts#L19) | Cannot verify typeorm#Repository where |
| 105 | `TYPEORM-007` | [src/user-games/repositories/user-games.repository.ts:35](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/user-games/repositories/user-games.repository.ts#L35) | Cannot verify typeorm#Repository where |
| 106 | `TYPEORM-007` | [src/users/repositories/users.repository.ts:16](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/users/repositories/users.repository.ts#L16) | Cannot verify typeorm#Repository where |
| 107 | `TYPEORM-007` | [src/users/repositories/users.repository.ts:22](https://github.com/dhatzipouflis/game-library-api/blob/d0d6c57b58c7e851f5b918ea315a6123655c4985/src/users/repositories/users.repository.ts#L22) | Cannot verify typeorm#Repository where |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.0 | 0 | 227 | 91 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 19 |
| `@nestjs/testing` | 12.1.0 | 0 | 13 | 0 | 0 |
| `typeorm` | 1.1.1 | 0 | 5 | 6 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 10 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 8 | 2 | 0 |
| `nodemailer` | 10.0.14 | 0 | 4 | 1 | 3 |
| `supertest` | 7.3.0 | 0 | 8 | 0 | 0 |
| `@nestjs/axios` | 12.0.1 | 0 | 2 | 5 | 0 |
| `@nestjs/jwt` | 12.0.2 | 0 | 2 | 1 | 1 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 1 | 0 | 1 |
| `@nestjs/cache-manager` | 12.0.0 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.5 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **287** | **107** | **24** |

<details>
<summary>Results by rule (64 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-AXIOS-001`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-002`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L50-L55) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 5 | 0 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 8 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 27 | 16 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 37 | 6 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 10 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 20 | 13 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 20 | 13 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 20 | 13 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 20 | 13 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 20 | 13 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 21 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 8 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 5 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 13 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 3 | 2 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 2 | 6 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 2 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 15 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/schedule`, `@nestjs/terminus`, `axios` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@keyv/redis`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/bcrypt`, `@types/express`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `bcrypt`, `cache-manager`, `class-transformer`, `class-validator`, `dotenv`, `open`, `oxlint`, `passport-jwt`, `prettier`, `reflect-metadata`, `source-map-support`, `ts-node`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dhatzipouflis/game-library-api.git
cd game-library-api
git checkout d0d6c57b58c7e851f5b918ea315a6123655c4985
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
