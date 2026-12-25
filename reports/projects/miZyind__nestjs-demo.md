# miZyind/nestjs-demo

The scan reported no problems. 65 of the 208 checks stayed open.

| | |
|---|---|
| Project | [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo), "A demo project for NestJS" |
| Commit | [`4672c9b`](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 64 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 208 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 143 | The code follows the rule |
| Open | 65 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **208** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [miZyind__nestjs-demo.csv](miZyind__nestjs-demo.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 32 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 16 | Another function builds it. |
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **65** | |

<details>
<summary>All 65 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-002` | [src/main.ts:15](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/main.ts#L15) | Unresolved lookup lifetime |
| 2 | `NEST-DI-003` | [src/main.ts:15](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/main.ts#L15) | Unresolved lookup lifetime |
| 3 | `NEST-DI-006` | [src/app/app.base.controller.ts:8](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/app/app.base.controller.ts#L8) | dynamic template at src/app/app.base.controller.ts:8 |
| 4 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:16](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/auth.service.ts#L16) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/modules/auth/strategies/jwt.strategy.ts:24](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/strategies/jwt.strategy.ts#L24) | dynamic template at src/modules/auth/strategies/jwt.strategy.ts:24 |
| 6 | `NEST-DI-006` | [src/modules/auth/strategies/secret.strategy.ts:40](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/strategies/secret.strategy.ts#L40) | dynamic template at src/modules/auth/strategies/secret.strategy.ts:40 |
| 7 | `NEST-DI-006` | [src/modules/system-log/system-log.service.ts:13](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/system-log/system-log.service.ts#L13) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/modules/terms-of-service/terms-of-service.service.ts:18](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/terms-of-service/terms-of-service.service.ts#L18) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/modules/terms-of-service/terms-of-service.service.ts:20](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/terms-of-service/terms-of-service.service.ts#L20) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/modules/todo/todo.service.ts:18](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/todo/todo.service.ts#L18) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/modules/user/user.service.ts:18](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/user/user.service.ts#L18) | Unsupported or implicit key |
| 12 | `NEST-DI-009` | [src/app/app.base.controller.ts:8](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/app/app.base.controller.ts#L8) | dynamic template at src/app/app.base.controller.ts:8 |
| 13 | `NEST-DI-009` | [src/modules/auth/strategies/jwt.strategy.ts:24](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/strategies/jwt.strategy.ts#L24) | dynamic template at src/modules/auth/strategies/jwt.strategy.ts:24 |
| 14 | `NEST-DI-009` | [src/modules/auth/strategies/secret.strategy.ts:40](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/strategies/secret.strategy.ts#L40) | dynamic template at src/modules/auth/strategies/secret.strategy.ts:40 |
| 15 | `NEST-INT-001` | [src/platforms/admin/admin.protected.controller.ts:51](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/platforms/admin/admin.protected.controller.ts#L51) | Unresolved callable member intercept |
| 16 | `NEST-INT-001` | [src/platforms/web/web.protected.controller.ts:52](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/platforms/web/web.protected.controller.ts#L52) | Unresolved callable member intercept |
| 17 | `NEST-INT-002` | [src/main.ts:21](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/main.ts#L21) | Unresolved callable member intercept |
| 18 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:31](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/auth.service.ts#L31) | Unresolved payload or options |
| 19 | `NEST-MOD-001` | [src/app/app.module.ts:19](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/app/app.module.ts#L19) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [src/app/app.module.ts:20](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/app/app.module.ts#L20) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:17](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/auth.module.ts#L17) | Unresolved import marker |
| 22 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:22](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/auth.module.ts#L22) | Unresolved import marker |
| 23 | `NEST-MOD-001` | [src/modules/system-log/system-log.module.ts:7](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/system-log/system-log.module.ts#L7) | Unresolved import marker |
| 24 | `NEST-MOD-001` | [src/modules/terms-of-service/terms-of-service.module.ts:9](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/terms-of-service/terms-of-service.module.ts#L9) | Unresolved import marker |
| 25 | `NEST-MOD-001` | [src/modules/todo/todo.module.ts:7](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/todo/todo.module.ts#L7) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [src/modules/user/user.module.ts:9](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/user/user.module.ts#L9) | Unresolved import marker |
| 27 | `NEST-MOD-002` | [src/app/app.module.ts:19](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/app/app.module.ts#L19) | Unresolved import marker |
| 28 | `NEST-MOD-002` | [src/app/app.module.ts:20](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/app/app.module.ts#L20) | Unresolved import marker |
| 29 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:17](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/auth.module.ts#L17) | Unresolved import marker |
| 30 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:22](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/auth.module.ts#L22) | Unresolved import marker |
| 31 | `NEST-MOD-002` | [src/modules/system-log/system-log.module.ts:7](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/system-log/system-log.module.ts#L7) | Unresolved import marker |
| 32 | `NEST-MOD-002` | [src/modules/terms-of-service/terms-of-service.module.ts:9](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/terms-of-service/terms-of-service.module.ts#L9) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [src/modules/todo/todo.module.ts:7](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/todo/todo.module.ts#L7) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [src/modules/user/user.module.ts:9](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/user/user.module.ts#L9) | Unresolved import marker |
| 35 | `NEST-MOD-003` | [src/app/app.module.ts:19](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/app/app.module.ts#L19) | Unresolved import marker |
| 36 | `NEST-MOD-003` | [src/app/app.module.ts:20](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/app/app.module.ts#L20) | Unresolved import marker |
| 37 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:17](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/auth.module.ts#L17) | Unresolved import marker |
| 38 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:22](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/auth.module.ts#L22) | Unresolved import marker |
| 39 | `NEST-MOD-003` | [src/modules/system-log/system-log.module.ts:7](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/system-log/system-log.module.ts#L7) | Unresolved import marker |
| 40 | `NEST-MOD-003` | [src/modules/terms-of-service/terms-of-service.module.ts:9](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/terms-of-service/terms-of-service.module.ts#L9) | Unresolved import marker |
| 41 | `NEST-MOD-003` | [src/modules/todo/todo.module.ts:7](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/todo/todo.module.ts#L7) | Unresolved import marker |
| 42 | `NEST-MOD-003` | [src/modules/user/user.module.ts:9](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/user/user.module.ts#L9) | Unresolved import marker |
| 43 | `NEST-MOD-004` | [src/app/app.module.ts:19](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/app/app.module.ts#L19) | Unresolved collection entry |
| 44 | `NEST-MOD-004` | [src/app/app.module.ts:20](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/app/app.module.ts#L20) | Unresolved collection entry |
| 45 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:17](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/auth.module.ts#L17) | Unresolved collection entry |
| 46 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:22](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/auth.module.ts#L22) | Unresolved collection entry |
| 47 | `NEST-MOD-004` | [src/modules/system-log/system-log.module.ts:7](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/system-log/system-log.module.ts#L7) | Unresolved collection entry |
| 48 | `NEST-MOD-004` | [src/modules/terms-of-service/terms-of-service.module.ts:9](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/terms-of-service/terms-of-service.module.ts#L9) | Unresolved collection entry |
| 49 | `NEST-MOD-004` | [src/modules/todo/todo.module.ts:7](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/todo/todo.module.ts#L7) | Unresolved collection entry |
| 50 | `NEST-MOD-004` | [src/modules/user/user.module.ts:9](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/user/user.module.ts#L9) | Unresolved collection entry |
| 51 | `NEST-MOD-005` | [src/app/app.module.ts:19](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/app/app.module.ts#L19) | Unresolved collection entry |
| 52 | `NEST-MOD-005` | [src/app/app.module.ts:20](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/app/app.module.ts#L20) | Unresolved collection entry |
| 53 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:17](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/auth.module.ts#L17) | Unresolved collection entry |
| 54 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:22](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/auth/auth.module.ts#L22) | Unresolved collection entry |
| 55 | `NEST-MOD-005` | [src/modules/system-log/system-log.module.ts:7](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/system-log/system-log.module.ts#L7) | Unresolved collection entry |
| 56 | `NEST-MOD-005` | [src/modules/terms-of-service/terms-of-service.module.ts:9](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/terms-of-service/terms-of-service.module.ts#L9) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [src/modules/todo/todo.module.ts:7](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/todo/todo.module.ts#L7) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [src/modules/user/user.module.ts:9](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/user/user.module.ts#L9) | Unresolved collection entry |
| 59 | `NEST-PIPE-002` | [src/main.ts:19](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/main.ts#L19) | Unresolved callable member transform |
| 60 | `TYPEORM-007` | [src/modules/terms-of-service/terms-of-service.service.ts:52](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/terms-of-service/terms-of-service.service.ts#L52) | Cannot verify typeorm#Repository where |
| 61 | `TYPEORM-009` | [src/modules/todo/todo.service.ts:61](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/todo/todo.service.ts#L61) | Unresolved argument of typeorm#Repository |
| 62 | `TYPEORM-009` | [src/modules/todo/todo.service.ts:65](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/todo/todo.service.ts#L65) | Unresolved argument of typeorm#Repository |
| 63 | `TYPEORM-009` | [src/modules/user/user.service.ts:47](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/user/user.service.ts#L47) | Unresolved argument of typeorm#Repository |
| 64 | `TYPEORM-009` | [src/modules/user/user.service.ts:51](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/modules/user/user.service.ts#L51) | Unresolved argument of typeorm#Repository |
| 65 | `TYPEORM-013` | [src/db.ts:7](https://github.com/miZyind/nestjs-demo/blob/4672c9b80bcd830d3c222015123ef7af3a385fa9/src/db.ts#L7) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 125 | 58 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 12 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 1 | 6 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 3 | 1 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `mysql2` | 3.26.1 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **143** | **65** | **0** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 10 | 9 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 16 | 3 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 2 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 15 | 8 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 15 | 8 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 15 | 8 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 15 | 8 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 15 | 8 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 4 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 5 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 5 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 1 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 4 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/microservices`, `@nestjs/schedule`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@nestjs/common`, `@nestjs/platform-express`, `@types/bcrypt`, `@types/node`, `@types/passport-jwt`, `amqp-connection-manager`, `amqplib`, `bcrypt`, `eslint-plugin-mizyind`, `husky`, `nestjs-xion`, `passport-jwt`, `reflect-metadata`, `ts-node`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/miZyind/nestjs-demo.git
cd nestjs-demo
git checkout 4672c9b80bcd830d3c222015123ef7af3a385fa9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
