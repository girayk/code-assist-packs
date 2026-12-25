# secanis/ssl-check-dashboard

The scan reported no problems. 49 of the 109 checks stayed open.

| | |
|---|---|
| Project | [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard) |
| Commit | [`eb7fdf6`](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 58 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 109 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 59 | The code follows the rule |
| Open | 49 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **109** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [secanis__ssl-check-dashboard.csv](secanis__ssl-check-dashboard.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 18 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 12 | Another function builds it. |
| **Total** | **49** | |

<details>
<summary>All 49 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [server/src/auth/auth.controller.ts:10](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.controller.ts#L10) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [server/src/auth/auth.service.ts:12](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.service.ts#L12) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [server/src/auth/auth.service.ts:13](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.service.ts#L13) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [server/src/auth/jwt.strategy.ts:8](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/jwt.strategy.ts#L8) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [server/src/auth/local.strategy.ts:9](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/local.strategy.ts#L9) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [server/src/data/data.controller.ts:15](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/data/data.controller.ts#L15) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [server/src/data/data.controller.ts:16](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/data/data.controller.ts#L16) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [server/src/data/data.gateway.ts:23](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/data/data.gateway.ts#L23) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [server/src/data/data.gateway.ts:24](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/data/data.gateway.ts#L24) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [server/src/users/users.service.ts:12](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/users/users.service.ts#L12) | Unsupported or implicit key |
| 11 | `NEST-DI-009` | [server/src/auth/auth.controller.ts:10](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.controller.ts#L10) | Unsupported or implicit key |
| 12 | `NEST-DI-009` | [server/src/auth/auth.service.ts:12](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.service.ts#L12) | Unsupported or implicit key |
| 13 | `NEST-DI-009` | [server/src/auth/local.strategy.ts:9](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/local.strategy.ts#L9) | Unsupported or implicit key |
| 14 | `NEST-DI-009` | [server/src/data/data.controller.ts:15](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/data/data.controller.ts#L15) | Unsupported or implicit key |
| 15 | `NEST-DI-009` | [server/src/data/data.gateway.ts:23](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/data/data.gateway.ts#L23) | Unsupported or implicit key |
| 16 | `NEST-DI-009` | [server/src/data/data.gateway.ts:24](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/data/data.gateway.ts#L24) | Unsupported or implicit key |
| 17 | `NEST-MOD-001` | [server/src/app.module.ts:17](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L17) | Unresolved import marker |
| 18 | `NEST-MOD-001` | [server/src/app.module.ts:21](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L21) | Unresolved import marker |
| 19 | `NEST-MOD-001` | [server/src/app.module.ts:24](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L24) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [server/src/auth/auth.module.ts:15](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.module.ts#L15) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [server/src/auth/auth.module.ts:16](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 22 | `NEST-MOD-001` | [server/src/data/data.module.ts:10](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/data/data.module.ts#L10) | Unresolved import marker |
| 23 | `NEST-MOD-002` | [server/src/app.module.ts:17](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L17) | Unresolved import marker |
| 24 | `NEST-MOD-002` | [server/src/app.module.ts:21](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L21) | Unresolved import marker |
| 25 | `NEST-MOD-002` | [server/src/app.module.ts:24](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L24) | Unresolved import marker |
| 26 | `NEST-MOD-002` | [server/src/auth/auth.module.ts:15](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.module.ts#L15) | Unresolved import marker |
| 27 | `NEST-MOD-002` | [server/src/auth/auth.module.ts:16](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 28 | `NEST-MOD-002` | [server/src/data/data.module.ts:10](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/data/data.module.ts#L10) | Unresolved import marker |
| 29 | `NEST-MOD-003` | [server/src/app.module.ts:17](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L17) | Unresolved import marker |
| 30 | `NEST-MOD-003` | [server/src/app.module.ts:21](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L21) | Unresolved import marker |
| 31 | `NEST-MOD-003` | [server/src/app.module.ts:24](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L24) | Unresolved import marker |
| 32 | `NEST-MOD-003` | [server/src/auth/auth.module.ts:15](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.module.ts#L15) | Unresolved import marker |
| 33 | `NEST-MOD-003` | [server/src/auth/auth.module.ts:16](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 34 | `NEST-MOD-003` | [server/src/data/data.module.ts:10](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/data/data.module.ts#L10) | Unresolved import marker |
| 35 | `NEST-MOD-004` | [server/src/app.module.ts:17](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L17) | Unresolved collection entry |
| 36 | `NEST-MOD-004` | [server/src/app.module.ts:21](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L21) | Unresolved collection entry |
| 37 | `NEST-MOD-004` | [server/src/app.module.ts:24](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L24) | Unresolved collection entry |
| 38 | `NEST-MOD-004` | [server/src/auth/auth.module.ts:15](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.module.ts#L15) | Unresolved collection entry |
| 39 | `NEST-MOD-004` | [server/src/auth/auth.module.ts:16](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.module.ts#L16) | Unresolved collection entry |
| 40 | `NEST-MOD-004` | [server/src/data/data.module.ts:10](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/data/data.module.ts#L10) | Unresolved collection entry |
| 41 | `NEST-MOD-005` | [server/src/app.module.ts:17](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L17) | Unresolved collection entry |
| 42 | `NEST-MOD-005` | [server/src/app.module.ts:21](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L21) | Unresolved collection entry |
| 43 | `NEST-MOD-005` | [server/src/app.module.ts:24](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L24) | Unresolved collection entry |
| 44 | `NEST-MOD-005` | [server/src/auth/auth.module.ts:15](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.module.ts#L15) | Unresolved collection entry |
| 45 | `NEST-MOD-005` | [server/src/auth/auth.module.ts:16](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/auth.module.ts#L16) | Unresolved collection entry |
| 46 | `NEST-MOD-005` | [server/src/data/data.module.ts:10](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/data/data.module.ts#L10) | Unresolved collection entry |
| 47 | `NEST-PASSPORT-001` | [server/src/auth/jwt.strategy.ts:7](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/jwt.strategy.ts#L7) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 48 | `NEST-PASSPORT-001` | [server/src/auth/local.strategy.ts:8](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/auth/local.strategy.ts#L8) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 49 | `NEST-STATIC-002` | [server/src/app.module.ts:21](https://github.com/secanis/ssl-check-dashboard/blob/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce/server/src/app.module.ts#L21) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 49 | 46 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 0 | 1 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/platform-fastify` | 12.6.3 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **59** | **49** | **1** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 4 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 10 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 4 | 6 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 2 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 3 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 1 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify`, `passport`, `rxjs`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/build-angular`, `@angular/animations`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@fastify/static`, `@nestjs/common`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@ngneat/elf`, `@ngneat/elf-devtools`, `@ngneat/elf-entities`, `@ngneat/elf-persist-state`, `@tailwindcss/postcss`, `@types/bcrypt`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/validator`, `autoprefixer`, `bcrypt`, `core-js`, `cron`, `daisyui`, `eslint`, `eslint-config-prettier`, `eslint-plugin-simple-import-sort`, `http-terminator`, `istanbul-lib-instrument`, `nestjs-graceful-shutdown`, `ngx-socket-io`, `passport-jwt`, `passport-local`, `postcss`, `prettier`, `project-version`, `reflect-metadata`, `tslib`, `typescript`, `typescript-eslint`, `validator`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/secanis/ssl-check-dashboard.git
cd ssl-check-dashboard
git checkout eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
