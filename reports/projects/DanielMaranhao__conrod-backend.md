# DanielMaranhao/conrod-backend

The scan reported no problems. 171 of the 587 checks stayed open.

| | |
|---|---|
| Project | [DanielMaranhao/conrod-backend](https://github.com/DanielMaranhao/conrod-backend) |
| Commit | [`a561098`](https://github.com/DanielMaranhao/conrod-backend/tree/a561098a82ee6a92851007b2fc8db052b476aca8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 200 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 587 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 398 | The code follows the rule |
| Open | 171 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 18 | The rule does not concern this place or the installed version |
| **Total** | **587** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DanielMaranhao__conrod-backend.csv](DanielMaranhao__conrod-backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 86 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 46 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 38 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **171** | |

<details>
<summary>All 171 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CONFIG-005` | [src/env/env.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/env/env.module.ts#L6) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 2 | `NEST-CONFIG-005` | [test/domain/users.e2e-spec.ts:44](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/test/domain/users.e2e-spec.ts#L44) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 3 | `NEST-DI-002` | [src/main.ts:15](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/main.ts#L15) | Unresolved lookup lifetime |
| 4 | `NEST-DI-003` | [src/main.ts:15](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/main.ts#L15) | Unresolved lookup lifetime |
| 5 | `NEST-DI-006` | [src/api-doc/response-status-mapper/response-status-mapper.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/api-doc/response-status-mapper/response-status-mapper.ts#L9) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/api-doc/response-status-mapper/response-status-mapper.ts:10](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/api-doc/response-status-mapper/response-status-mapper.ts#L10) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/api-doc/response-status-mapper/response-status-mapper.ts:11](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/api-doc/response-status-mapper/response-status-mapper.ts#L11) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/auth/auth.controller.ts:24](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.controller.ts#L24) | Unresolved registration path declaration:src/auth/auth.service.ts#AuthService |
| 9 | `NEST-DI-006` | [src/auth/auth.service.ts:20](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.service.ts#L20) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/auth/auth.service.ts:22](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.service.ts#L22) | Unresolved registration path declaration:src/auth/cryptography/hashing/hashing.service.ts#HashingService |
| 11 | `NEST-DI-006` | [src/auth/auth.service.ts:23](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.service.ts#L23) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/auth/auth.service.ts:24](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.service.ts#L24) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/auth/guards/jwt-auth/jwt-auth.guard.ts:10](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/guards/jwt-auth/jwt-auth.guard.ts#L10) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/auth/guards/roles/roles.guard.ts:10](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/guards/roles/roles.guard.ts#L10) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/auth/strategies/jwt.strategy.ts:12](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/strategies/jwt.strategy.ts#L12) | unresolved property at src/auth/strategies/jwt.strategy.ts:12 |
| 16 | `NEST-DI-006` | [src/auth/strategies/jwt.strategy.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/strategies/jwt.strategy.ts#L14) | Unresolved registration path declaration:src/auth/auth.service.ts#AuthService |
| 17 | `NEST-DI-006` | [src/auth/strategies/local.strategy.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/strategies/local.strategy.ts#L8) | Unresolved registration path declaration:src/auth/auth.service.ts#AuthService |
| 18 | `NEST-DI-006` | [src/cron/cron.service.ts:11](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/cron/cron.service.ts#L11) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/domain/categories/categories.service.ts:18](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/categories/categories.service.ts#L18) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/domain/orders/orders.service.ts:16](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/orders/orders.service.ts#L16) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/domain/orders/orders.service.ts:18](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/orders/orders.service.ts#L18) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/domain/orders/orders.service.ts:20](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/orders/orders.service.ts#L20) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/domain/payments/payments.service.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/payments/payments.service.ts#L14) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/domain/payments/payments.service.ts:16](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/payments/payments.service.ts#L16) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/domain/payments/payments.service.ts:19](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/payments/payments.service.ts#L19) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/domain/products/products.service.ts:27](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/products/products.service.ts#L27) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/domain/products/products.service.ts:32](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/products/products.service.ts#L32) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/domain/products/subscribers/products.subscriber.ts:15](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/products/subscribers/products.subscriber.ts#L15) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/domain/users/subscribers/users.subscriber.ts:16](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/users/subscribers/users.subscriber.ts#L16) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/domain/users/users.service.ts:21](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/users/users.service.ts#L21) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/health/health.service.ts:7](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/health/health.service.ts#L7) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/health/health.service.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/health/health.service.ts#L8) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/mail/mail.service.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/mail/mail.service.ts#L8) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/profile/profile.service.ts:11](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/profile/profile.service.ts#L11) | Unsupported or implicit key |
| 35 | `NEST-DI-009` | [src/auth/guards/jwt-auth/jwt-auth.guard.ts:10](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/guards/jwt-auth/jwt-auth.guard.ts#L10) | Unsupported or implicit key |
| 36 | `NEST-DI-009` | [src/auth/guards/roles/roles.guard.ts:10](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/guards/roles/roles.guard.ts#L10) | Unsupported or implicit key |
| 37 | `NEST-DI-009` | [src/auth/strategies/jwt.strategy.ts:12](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/strategies/jwt.strategy.ts#L12) | unresolved property at src/auth/strategies/jwt.strategy.ts:12 |
| 38 | `NEST-GLOBAL-001` | [src/auth/auth.module.ts:33](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L33) | Unresolved shared registration |
| 39 | `NEST-GLOBAL-001` | [src/auth/auth.module.ts:34](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L34) | Unresolved shared registration |
| 40 | `NEST-GLOBAL-002` | [src/auth/auth.module.ts:33](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L33) | Unresolved shared registration |
| 41 | `NEST-GLOBAL-002` | [src/auth/auth.module.ts:34](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L34) | Unresolved shared registration |
| 42 | `NEST-GLOBAL-003` | [src/auth/auth.module.ts:33](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L33) | Unresolved shared registration |
| 43 | `NEST-GLOBAL-003` | [src/auth/auth.module.ts:34](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L34) | Unresolved shared registration |
| 44 | `NEST-INT-001` | [src/domain/products/products.controller.ts:73](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/products/products.controller.ts#L73) | Unresolved callable member intercept |
| 45 | `NEST-JWT-001` | [src/auth/auth.service.ts:57](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.service.ts#L57) | Unresolved payload or options |
| 46 | `NEST-JWT-005` | [src/auth/auth.module.ts:23](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L23) | Unresolved argument of @nestjs/jwt#JwtModule.registerAsync |
| 47 | `NEST-MOD-001` | [src/als/als.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/als/als.module.ts#L6) | Unresolved import marker |
| 48 | `NEST-MOD-001` | [src/api-doc/api-doc.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/api-doc/api-doc.module.ts#L6) | Unresolved import marker |
| 49 | `NEST-MOD-001` | [src/auth/auth.module.ts:21](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L21) | Unresolved import marker |
| 50 | `NEST-MOD-001` | [src/auth/auth.module.ts:22](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L22) | Unresolved import marker |
| 51 | `NEST-MOD-001` | [src/auth/auth.module.ts:23](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L23) | Unresolved import marker |
| 52 | `NEST-MOD-001` | [src/auth/auth.module.ts:24](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L24) | Unresolved import marker |
| 53 | `NEST-MOD-001` | [src/auth/auth.module.ts:25](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L25) | Unresolved import marker |
| 54 | `NEST-MOD-001` | [src/cron/cron.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/cron/cron.module.ts#L8) | Unresolved import marker |
| 55 | `NEST-MOD-001` | [src/cron/cron.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/cron/cron.module.ts#L8) | Unresolved import marker |
| 56 | `NEST-MOD-001` | [src/database/database.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/database/database.module.ts#L9) | Unresolved import marker |
| 57 | `NEST-MOD-001` | [src/domain/categories/categories.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/categories/categories.module.ts#L9) | Unresolved import marker |
| 58 | `NEST-MOD-001` | [src/domain/orders/orders.module.ts:12](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/orders/orders.module.ts#L12) | Unresolved import marker |
| 59 | `NEST-MOD-001` | [src/domain/payments/payments.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/payments/payments.module.ts#L9) | Unresolved import marker |
| 60 | `NEST-MOD-001` | [src/domain/products/products.module.ts:11](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/products/products.module.ts#L11) | Unresolved import marker |
| 61 | `NEST-MOD-001` | [src/domain/users/users.module.ts:13](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/users/users.module.ts#L13) | Unresolved import marker |
| 62 | `NEST-MOD-001` | [src/env/env.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/env/env.module.ts#L6) | Unresolved import marker |
| 63 | `NEST-MOD-001` | [src/health/health.module.ts:7](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/health/health.module.ts#L7) | Unresolved import marker |
| 64 | `NEST-MOD-001` | [src/mail/mail.module.ts:7](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/mail/mail.module.ts#L7) | Unresolved import marker |
| 65 | `NEST-MOD-001` | [src/static/static.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/static/static.module.ts#L8) | Unresolved import marker |
| 66 | `NEST-MOD-002` | [src/als/als.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/als/als.module.ts#L6) | Unresolved import marker |
| 67 | `NEST-MOD-002` | [src/api-doc/api-doc.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/api-doc/api-doc.module.ts#L6) | Unresolved import marker |
| 68 | `NEST-MOD-002` | [src/auth/auth.module.ts:21](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L21) | Unresolved import marker |
| 69 | `NEST-MOD-002` | [src/auth/auth.module.ts:22](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L22) | Unresolved import marker |
| 70 | `NEST-MOD-002` | [src/auth/auth.module.ts:23](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L23) | Unresolved import marker |
| 71 | `NEST-MOD-002` | [src/auth/auth.module.ts:24](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L24) | Unresolved import marker |
| 72 | `NEST-MOD-002` | [src/auth/auth.module.ts:25](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L25) | Unresolved import marker |
| 73 | `NEST-MOD-002` | [src/cron/cron.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/cron/cron.module.ts#L8) | Unresolved import marker |
| 74 | `NEST-MOD-002` | [src/cron/cron.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/cron/cron.module.ts#L8) | Unresolved import marker |
| 75 | `NEST-MOD-002` | [src/database/database.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/database/database.module.ts#L9) | Unresolved import marker |
| 76 | `NEST-MOD-002` | [src/domain/categories/categories.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/categories/categories.module.ts#L9) | Unresolved import marker |
| 77 | `NEST-MOD-002` | [src/domain/orders/orders.module.ts:12](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/orders/orders.module.ts#L12) | Unresolved import marker |
| 78 | `NEST-MOD-002` | [src/domain/payments/payments.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/payments/payments.module.ts#L9) | Unresolved import marker |
| 79 | `NEST-MOD-002` | [src/domain/products/products.module.ts:11](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/products/products.module.ts#L11) | Unresolved import marker |
| 80 | `NEST-MOD-002` | [src/domain/users/users.module.ts:13](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/users/users.module.ts#L13) | Unresolved import marker |
| 81 | `NEST-MOD-002` | [src/env/env.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/env/env.module.ts#L6) | Unresolved import marker |
| 82 | `NEST-MOD-002` | [src/health/health.module.ts:7](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/health/health.module.ts#L7) | Unresolved import marker |
| 83 | `NEST-MOD-002` | [src/mail/mail.module.ts:7](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/mail/mail.module.ts#L7) | Unresolved import marker |
| 84 | `NEST-MOD-002` | [src/static/static.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/static/static.module.ts#L8) | Unresolved import marker |
| 85 | `NEST-MOD-003` | [src/als/als.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/als/als.module.ts#L6) | Unresolved import marker |
| 86 | `NEST-MOD-003` | [src/api-doc/api-doc.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/api-doc/api-doc.module.ts#L6) | Unresolved import marker |
| 87 | `NEST-MOD-003` | [src/auth/auth.module.ts:21](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L21) | Unresolved import marker |
| 88 | `NEST-MOD-003` | [src/auth/auth.module.ts:22](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L22) | Unresolved import marker |
| 89 | `NEST-MOD-003` | [src/auth/auth.module.ts:23](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L23) | Unresolved import marker |
| 90 | `NEST-MOD-003` | [src/auth/auth.module.ts:24](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L24) | Unresolved import marker |
| 91 | `NEST-MOD-003` | [src/auth/auth.module.ts:25](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L25) | Unresolved import marker |
| 92 | `NEST-MOD-003` | [src/cron/cron.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/cron/cron.module.ts#L8) | Unresolved import marker |
| 93 | `NEST-MOD-003` | [src/cron/cron.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/cron/cron.module.ts#L8) | Unresolved import marker |
| 94 | `NEST-MOD-003` | [src/database/database.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/database/database.module.ts#L9) | Unresolved import marker |
| 95 | `NEST-MOD-003` | [src/domain/categories/categories.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/categories/categories.module.ts#L9) | Unresolved import marker |
| 96 | `NEST-MOD-003` | [src/domain/orders/orders.module.ts:12](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/orders/orders.module.ts#L12) | Unresolved import marker |
| 97 | `NEST-MOD-003` | [src/domain/payments/payments.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/payments/payments.module.ts#L9) | Unresolved import marker |
| 98 | `NEST-MOD-003` | [src/domain/products/products.module.ts:11](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/products/products.module.ts#L11) | Unresolved import marker |
| 99 | `NEST-MOD-003` | [src/domain/users/users.module.ts:13](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/users/users.module.ts#L13) | Unresolved import marker |
| 100 | `NEST-MOD-003` | [src/env/env.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/env/env.module.ts#L6) | Unresolved import marker |
| 101 | `NEST-MOD-003` | [src/health/health.module.ts:7](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/health/health.module.ts#L7) | Unresolved import marker |
| 102 | `NEST-MOD-003` | [src/mail/mail.module.ts:7](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/mail/mail.module.ts#L7) | Unresolved import marker |
| 103 | `NEST-MOD-003` | [src/static/static.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/static/static.module.ts#L8) | Unresolved import marker |
| 104 | `NEST-MOD-004` | [src/als/als.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/als/als.module.ts#L6) | Unresolved collection entry |
| 105 | `NEST-MOD-004` | [src/api-doc/api-doc.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/api-doc/api-doc.module.ts#L6) | Unresolved collection entry |
| 106 | `NEST-MOD-004` | [src/auth/auth.module.ts:21](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L21) | Unresolved collection entry |
| 107 | `NEST-MOD-004` | [src/auth/auth.module.ts:22](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L22) | Unresolved collection entry |
| 108 | `NEST-MOD-004` | [src/auth/auth.module.ts:23](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L23) | Unresolved collection entry |
| 109 | `NEST-MOD-004` | [src/auth/auth.module.ts:24](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L24) | Unresolved collection entry |
| 110 | `NEST-MOD-004` | [src/auth/auth.module.ts:25](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L25) | Unresolved collection entry |
| 111 | `NEST-MOD-004` | [src/cron/cron.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/cron/cron.module.ts#L8) | Unresolved collection entry |
| 112 | `NEST-MOD-004` | [src/cron/cron.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/cron/cron.module.ts#L8) | Unresolved collection entry |
| 113 | `NEST-MOD-004` | [src/database/database.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/database/database.module.ts#L9) | Unresolved collection entry |
| 114 | `NEST-MOD-004` | [src/domain/categories/categories.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/categories/categories.module.ts#L9) | Unresolved collection entry |
| 115 | `NEST-MOD-004` | [src/domain/orders/orders.module.ts:12](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/orders/orders.module.ts#L12) | Unresolved collection entry |
| 116 | `NEST-MOD-004` | [src/domain/payments/payments.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/payments/payments.module.ts#L9) | Unresolved collection entry |
| 117 | `NEST-MOD-004` | [src/domain/products/products.module.ts:11](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/products/products.module.ts#L11) | Unresolved collection entry |
| 118 | `NEST-MOD-004` | [src/domain/users/users.module.ts:13](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/users/users.module.ts#L13) | Unresolved collection entry |
| 119 | `NEST-MOD-004` | [src/env/env.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/env/env.module.ts#L6) | Unresolved collection entry |
| 120 | `NEST-MOD-004` | [src/health/health.module.ts:7](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/health/health.module.ts#L7) | Unresolved collection entry |
| 121 | `NEST-MOD-004` | [src/mail/mail.module.ts:7](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/mail/mail.module.ts#L7) | Unresolved collection entry |
| 122 | `NEST-MOD-004` | [src/static/static.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/static/static.module.ts#L8) | Unresolved collection entry |
| 123 | `NEST-MOD-005` | [src/als/als.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/als/als.module.ts#L6) | Unresolved collection entry |
| 124 | `NEST-MOD-005` | [src/api-doc/api-doc.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/api-doc/api-doc.module.ts#L6) | Unresolved collection entry |
| 125 | `NEST-MOD-005` | [src/auth/auth.module.ts:21](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L21) | Unresolved collection entry |
| 126 | `NEST-MOD-005` | [src/auth/auth.module.ts:22](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L22) | Unresolved collection entry |
| 127 | `NEST-MOD-005` | [src/auth/auth.module.ts:23](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L23) | Unresolved collection entry |
| 128 | `NEST-MOD-005` | [src/auth/auth.module.ts:24](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L24) | Unresolved collection entry |
| 129 | `NEST-MOD-005` | [src/auth/auth.module.ts:25](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L25) | Unresolved collection entry |
| 130 | `NEST-MOD-005` | [src/cron/cron.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/cron/cron.module.ts#L8) | Unresolved collection entry |
| 131 | `NEST-MOD-005` | [src/cron/cron.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/cron/cron.module.ts#L8) | Unresolved collection entry |
| 132 | `NEST-MOD-005` | [src/database/database.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/database/database.module.ts#L9) | Unresolved collection entry |
| 133 | `NEST-MOD-005` | [src/domain/categories/categories.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/categories/categories.module.ts#L9) | Unresolved collection entry |
| 134 | `NEST-MOD-005` | [src/domain/orders/orders.module.ts:12](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/orders/orders.module.ts#L12) | Unresolved collection entry |
| 135 | `NEST-MOD-005` | [src/domain/payments/payments.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/payments/payments.module.ts#L9) | Unresolved collection entry |
| 136 | `NEST-MOD-005` | [src/domain/products/products.module.ts:11](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/products/products.module.ts#L11) | Unresolved collection entry |
| 137 | `NEST-MOD-005` | [src/domain/users/users.module.ts:13](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/users/users.module.ts#L13) | Unresolved collection entry |
| 138 | `NEST-MOD-005` | [src/env/env.module.ts:6](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/env/env.module.ts#L6) | Unresolved collection entry |
| 139 | `NEST-MOD-005` | [src/health/health.module.ts:7](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/health/health.module.ts#L7) | Unresolved collection entry |
| 140 | `NEST-MOD-005` | [src/mail/mail.module.ts:7](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/mail/mail.module.ts#L7) | Unresolved collection entry |
| 141 | `NEST-MOD-005` | [src/static/static.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/static/static.module.ts#L8) | Unresolved collection entry |
| 142 | `NEST-PASSPORT-001` | [src/auth/strategies/jwt.strategy.ts:10](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/strategies/jwt.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 143 | `NEST-PASSPORT-001` | [src/auth/strategies/local.strategy.ts:7](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/strategies/local.strategy.ts#L7) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 144 | `NEST-PRV-001` | [src/auth/auth.module.ts:33](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L33) | Unresolved registration strategy |
| 145 | `NEST-PRV-001` | [src/common/common.module.ts:15](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/common/common.module.ts#L15) | Unresolved registration strategy |
| 146 | `NEST-REFLECTOR-001` | [src/api-doc/response-status-mapper/response-status-mapper.ts:38](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/api-doc/response-status-mapper/response-status-mapper.ts#L38) | Unresolved argument of @nestjs/core#Reflector |
| 147 | `NEST-REFLECTOR-001` | [src/auth/guards/jwt-auth/jwt-auth.guard.ts:15](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/guards/jwt-auth/jwt-auth.guard.ts#L15) | Unresolved argument of @nestjs/core#Reflector |
| 148 | `NEST-REFLECTOR-001` | [src/auth/guards/roles/roles.guard.ts:13](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/guards/roles/roles.guard.ts#L13) | Unresolved argument of @nestjs/core#Reflector |
| 149 | `NEST-STATIC-002` | [src/static/static.module.ts:8](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/static/static.module.ts#L8) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |
| 150 | `NEST-TEST-001` | [src/auth/auth.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 151 | `NEST-TEST-001` | [src/auth/auth.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 152 | `NEST-TEST-001` | [src/domain/categories/categories.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/categories/categories.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 153 | `NEST-TEST-001` | [src/domain/categories/categories.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/categories/categories.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 154 | `NEST-TEST-001` | [src/domain/orders/orders.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/orders/orders.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 155 | `NEST-TEST-001` | [src/domain/orders/orders.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/orders/orders.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 156 | `NEST-TEST-001` | [src/domain/payments/payments.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/payments/payments.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 157 | `NEST-TEST-001` | [src/domain/payments/payments.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/payments/payments.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 158 | `NEST-TEST-001` | [src/domain/products/products.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/products/products.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 159 | `NEST-TEST-001` | [src/domain/products/products.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/products/products.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 160 | `NEST-TEST-001` | [src/health/health.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/health/health.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 161 | `NEST-TEST-001` | [src/health/health.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/health/health.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 162 | `NEST-TEST-001` | [src/profile/profile.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/profile/profile.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 163 | `NEST-TEST-001` | [src/profile/profile.controller.spec.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/profile/profile.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 164 | `NEST-THROTTLE-004` | [src/auth/auth.module.ts:25](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.module.ts#L25) | Unresolved argument of @nestjs/throttler#ThrottlerModule.forRootAsync |
| 165 | `NEST-TYPEORM-005` | [src/database/database.module.ts:9](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/database/database.module.ts#L9) | Unresolved argument of @nestjs/typeorm#TypeOrmModule.forRootAsync |
| 166 | `NEST-TYPEORM-005` | [test/domain/users.e2e-spec.ts:48](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/test/domain/users.e2e-spec.ts#L48) | Unresolved argument of @nestjs/typeorm#TypeOrmModule.forRootAsync |
| 167 | `NEST-VALIDATE-002` | [src/common/common.module.ts:13](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/common/common.module.ts#L13) | Unresolved argument of @nestjs/common#ValidationPipe |
| 168 | `NEST-VALIDATE-002` | [test/domain/users.e2e-spec.ts:53](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/test/domain/users.e2e-spec.ts#L53) | Unresolved argument of @nestjs/common#ValidationPipe |
| 169 | `RXJS-007` | [src/auth/guards/local-auth/local-auth.guard.ts:14](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/guards/local-auth/local-auth.guard.ts#L14) | A condition decides whether rxjs#lastValueFrom runs |
| 170 | `TYPEORM-007` | [src/auth/auth.service.ts:28](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/auth/auth.service.ts#L28) | Cannot verify typeorm#Repository where |
| 171 | `TYPEORM-007` | [src/domain/users/users.service.ts:71](https://github.com/DanielMaranhao/conrod-backend/blob/a561098a82ee6a92851007b2fc8db052b476aca8/src/domain/users/users.service.ts#L71) | Cannot verify typeorm#Repository where |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.2 | 0 | 261 | 144 | 2 |
| `@nestjs/testing` | 12.1.2 | 0 | 64 | 14 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 24 | 2 | 0 |
| `supertest` | 7.3.1 | 0 | 23 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `@nestjs/config` | 12.0.1 | 0 | 10 | 2 | 0 |
| `zod` | 4.6.5 | 0 | 11 | 0 | 0 |
| `@nestjs/jwt` | 12.0.2 | 0 | 1 | 2 | 1 |
| `typeorm` | 1.1.1 | 0 | 1 | 2 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 2 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 1 | 0 | 1 |
| `@nestjs/throttler` | 6.7.1 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.0.0 | 0 | 0 | 1 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 1 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `nodemailer` | 10.0.14 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **398** | **171** | **18** |

<details>
<summary>Results by rule (65 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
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
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-002`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/create-config-factory.util.ts#L10-L18) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 5 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 2 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 8 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 19 | 30 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 46 | 3 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 27 | 19 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 27 | 19 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 27 | 19 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 27 | 19 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 27 | 19 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 29 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 6 | 0 | 0 |
| [`NEST-OAS-005`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L219-L235) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 8 | 2 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 3 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 36 | 14 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 28 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 0 | 1 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 11 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 11 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 0 | 2 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 2 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 7 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 9 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 7 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 2 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/schedule`, `@nestjs/terminus`, `date-fns`, `nodemailer`, `passport`, `pg`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@faker-js/faker`, `@nestjs-modules/mailer`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/bcrypt`, `@types/bytes`, `@types/express`, `@types/fs-extra`, `@types/lodash`, `@types/mime-types`, `@types/multer`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/supertest`, `@vitest/coverage-v8`, `bcrypt`, `class-transformer`, `class-validator`, `fishery`, `fs-extra`, `handlebars`, `lodash`, `nest-commander`, `nestjs-cls`, `oxlint`, `oxlint-tsgolint`, `passport-jwt`, `passport-local`, `prettier`, `prettier-plugin-organize-imports`, `reflect-metadata`, `source-map-support`, `typescript`, `vitest-mock-extended`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DanielMaranhao/conrod-backend.git
cd conrod-backend
git checkout a561098a82ee6a92851007b2fc8db052b476aca8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
