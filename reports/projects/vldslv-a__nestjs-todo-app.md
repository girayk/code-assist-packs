# vldslv-a/nestjs-todo-app

The scan reported no problems. 62 of the 247 checks stayed open.

| | |
|---|---|
| Project | [vldslv-a/nestjs-todo-app](https://github.com/vldslv-a/nestjs-todo-app) |
| Commit | [`180e7fd`](https://github.com/vldslv-a/nestjs-todo-app/tree/180e7fd4d104b2331ba413f5ae9ffa300136a27a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 77 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 247 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 181 | The code follows the rule |
| Open | 62 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **247** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [vldslv-a__nestjs-todo-app.csv](vldslv-a__nestjs-todo-app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 28 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 16 | Another function builds it. |
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **62** | |

<details>
<summary>All 62 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-002` | [src/main.ts:13](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/main.ts#L13) | Unresolved lookup lifetime |
| 2 | `NEST-DI-003` | [src/main.ts:13](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/main.ts#L13) | Unresolved lookup lifetime |
| 3 | `NEST-DI-006` | [src/auth/strategies/jwt.strategy.ts:12](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/auth/strategies/jwt.strategy.ts#L12) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/cookie/services/cookie.service.ts:7](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/cookie/services/cookie.service.ts#L7) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/mail/services/mail.service.ts:14](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/mail/services/mail.service.ts#L14) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/mail/services/mail.service.ts:15](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/mail/services/mail.service.ts#L15) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/oauth/controllers/oauth.controller.ts:17](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/oauth/controllers/oauth.controller.ts#L17) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/oauth/strategies/google.strategy.ts:10](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/oauth/strategies/google.strategy.ts#L10) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/token/guards/jwt-auth.guard.ts:9](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/token/guards/jwt-auth.guard.ts#L9) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/token/services/jwt.service.ts:18](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/token/services/jwt.service.ts#L18) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/token/services/jwt.service.ts:19](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/token/services/jwt.service.ts#L19) | Unsupported or implicit key |
| 12 | `NEST-DI-009` | [src/token/guards/jwt-auth.guard.ts:9](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/token/guards/jwt-auth.guard.ts#L9) | Unsupported or implicit key |
| 13 | `NEST-GLOBAL-001` | [src/app.module.ts:39](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L39) | Unresolved shared registration |
| 14 | `NEST-GLOBAL-002` | [src/app.module.ts:39](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L39) | Unresolved shared registration |
| 15 | `NEST-GLOBAL-003` | [src/app.module.ts:39](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L39) | Unresolved shared registration |
| 16 | `NEST-GUARD-001` | [src/oauth/controllers/oauth.controller.ts:28](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/oauth/controllers/oauth.controller.ts#L28) | Unresolved callable member canActivate |
| 17 | `NEST-GUARD-001` | [src/oauth/controllers/oauth.controller.ts:36](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/oauth/controllers/oauth.controller.ts#L36) | Unresolved callable member canActivate |
| 18 | `NEST-INT-001` | [src/users/controllers/users.controller.ts:114](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/users/controllers/users.controller.ts#L114) | Unresolved callable member intercept |
| 19 | `NEST-JWT-001` | [src/token/services/jwt.service.ts:78](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/token/services/jwt.service.ts#L78) | Unresolved payload or options |
| 20 | `NEST-MOD-001` | [src/app.module.ts:19](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L19) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [src/app.module.ts:23](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L23) | Unresolved import marker |
| 22 | `NEST-MOD-001` | [src/auth/auth.module.ts:14](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/auth/auth.module.ts#L14) | Unresolved import marker |
| 23 | `NEST-MOD-001` | [src/files/files.module.ts:18](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/files/files.module.ts#L18) | Unresolved import marker |
| 24 | `NEST-MOD-001` | [src/mail/mail.module.ts:13](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/mail/mail.module.ts#L13) | Unresolved import marker |
| 25 | `NEST-MOD-001` | [src/oauth/oauth.module.ts:14](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/oauth/oauth.module.ts#L14) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [src/token/token.module.ts:12](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/token/token.module.ts#L12) | Unresolved import marker |
| 27 | `NEST-MOD-002` | [src/app.module.ts:19](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L19) | Unresolved import marker |
| 28 | `NEST-MOD-002` | [src/app.module.ts:23](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L23) | Unresolved import marker |
| 29 | `NEST-MOD-002` | [src/auth/auth.module.ts:14](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/auth/auth.module.ts#L14) | Unresolved import marker |
| 30 | `NEST-MOD-002` | [src/files/files.module.ts:18](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/files/files.module.ts#L18) | Unresolved import marker |
| 31 | `NEST-MOD-002` | [src/mail/mail.module.ts:13](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/mail/mail.module.ts#L13) | Unresolved import marker |
| 32 | `NEST-MOD-002` | [src/oauth/oauth.module.ts:14](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/oauth/oauth.module.ts#L14) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [src/token/token.module.ts:12](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/token/token.module.ts#L12) | Unresolved import marker |
| 34 | `NEST-MOD-003` | [src/app.module.ts:19](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L19) | Unresolved import marker |
| 35 | `NEST-MOD-003` | [src/app.module.ts:23](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L23) | Unresolved import marker |
| 36 | `NEST-MOD-003` | [src/auth/auth.module.ts:14](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/auth/auth.module.ts#L14) | Unresolved import marker |
| 37 | `NEST-MOD-003` | [src/files/files.module.ts:18](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/files/files.module.ts#L18) | Unresolved import marker |
| 38 | `NEST-MOD-003` | [src/mail/mail.module.ts:13](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/mail/mail.module.ts#L13) | Unresolved import marker |
| 39 | `NEST-MOD-003` | [src/oauth/oauth.module.ts:14](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/oauth/oauth.module.ts#L14) | Unresolved import marker |
| 40 | `NEST-MOD-003` | [src/token/token.module.ts:12](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/token/token.module.ts#L12) | Unresolved import marker |
| 41 | `NEST-MOD-004` | [src/app.module.ts:19](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L19) | Unresolved collection entry |
| 42 | `NEST-MOD-004` | [src/app.module.ts:23](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L23) | Unresolved collection entry |
| 43 | `NEST-MOD-004` | [src/auth/auth.module.ts:14](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/auth/auth.module.ts#L14) | Unresolved collection entry |
| 44 | `NEST-MOD-004` | [src/files/files.module.ts:18](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/files/files.module.ts#L18) | Unresolved collection entry |
| 45 | `NEST-MOD-004` | [src/mail/mail.module.ts:13](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/mail/mail.module.ts#L13) | Unresolved collection entry |
| 46 | `NEST-MOD-004` | [src/oauth/oauth.module.ts:14](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/oauth/oauth.module.ts#L14) | Unresolved collection entry |
| 47 | `NEST-MOD-004` | [src/token/token.module.ts:12](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/token/token.module.ts#L12) | Unresolved collection entry |
| 48 | `NEST-MOD-005` | [src/app.module.ts:19](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L19) | Unresolved collection entry |
| 49 | `NEST-MOD-005` | [src/app.module.ts:23](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/app.module.ts#L23) | Unresolved collection entry |
| 50 | `NEST-MOD-005` | [src/auth/auth.module.ts:14](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/auth/auth.module.ts#L14) | Unresolved collection entry |
| 51 | `NEST-MOD-005` | [src/files/files.module.ts:18](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/files/files.module.ts#L18) | Unresolved collection entry |
| 52 | `NEST-MOD-005` | [src/mail/mail.module.ts:13](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/mail/mail.module.ts#L13) | Unresolved collection entry |
| 53 | `NEST-MOD-005` | [src/oauth/oauth.module.ts:14](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/oauth/oauth.module.ts#L14) | Unresolved collection entry |
| 54 | `NEST-MOD-005` | [src/token/token.module.ts:12](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/token/token.module.ts#L12) | Unresolved collection entry |
| 55 | `NEST-MOD-008` | [src/files/files.module.ts:16](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/files/files.module.ts#L16) | Unresolved collection entry |
| 56 | `NEST-MOD-009` | [src/files/files.module.ts:16](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/files/files.module.ts#L16) | Unresolved local export token |
| 57 | `NEST-PASSPORT-001` | [src/auth/strategies/jwt.strategy.ts:10](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/auth/strategies/jwt.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 58 | `NEST-PASSPORT-001` | [src/oauth/strategies/google.strategy.ts:9](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/oauth/strategies/google.strategy.ts#L9) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 59 | `NEST-REFLECTOR-001` | [src/token/guards/jwt-auth.guard.spec.ts:65](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/token/guards/jwt-auth.guard.spec.ts#L65) | Unresolved argument of @nestjs/core#Reflector |
| 60 | `NEST-REFLECTOR-001` | [src/token/guards/jwt-auth.guard.ts:14](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/token/guards/jwt-auth.guard.ts#L14) | Unresolved argument of @nestjs/core#Reflector |
| 61 | `NEST-TEST-001` | [src/prisma/prisma.service.spec.ts:15](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/prisma/prisma.service.spec.ts#L15) | Unresolved lookup lifetime |
| 62 | `NEST-TEST-001` | [src/prisma/prisma.service.spec.ts:15](https://github.com/vldslv-a/nestjs-todo-app/blob/180e7fd4d104b2331ba413f5ae9ffa300136a27a/src/prisma/prisma.service.spec.ts#L15) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.3 | 0 | 155 | 57 | 0 |
| `@nestjs/testing` | 12.7.3 | 0 | 16 | 2 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 6 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 1 | 2 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 2 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 1 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `nodemailer` | 10.6.8 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **181** | **62** | **4** |

<details>
<summary>Results by rule (35 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 2 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 18 | 9 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 26 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 2 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 17 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 17 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 17 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 17 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 17 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 11 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 7 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 2 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-STATIC-001`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/serve-static.module.ts#L45-L55) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 16 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@prisma/client`, `cookie-parser`, `nodemailer`, `passport`, `rxjs`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs-modules/mailer`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/bcrypt`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/passport-google-oauth20`, `@types/passport-jwt`, `@types/supertest`, `@types/uuid`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bcrypt`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jest`, `eslint-plugin-perfectionist`, `eslint-plugin-prettier`, `eslint-plugin-sonarjs`, `handlebars`, `husky`, `install`, `jest`, `jest-junit`, `knip`, `npm`, `passport-google-oauth20`, `passport-jwt`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/vldslv-a/nestjs-todo-app.git
cd nestjs-todo-app
git checkout 180e7fd4d104b2331ba413f5ae9ffa300136a27a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
