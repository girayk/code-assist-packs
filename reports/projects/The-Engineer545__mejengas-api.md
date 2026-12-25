# The-Engineer545/mejengas-api

The scan reported no problems. 49 of the 118 checks stayed open.

| | |
|---|---|
| Project | [The-Engineer545/mejengas-api](https://github.com/The-Engineer545/mejengas-api) |
| Commit | [`6e9f659`](https://github.com/The-Engineer545/mejengas-api/tree/6e9f65903015e582f16875039d8d219286c65d87) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 27 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 118 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 68 | The code follows the rule |
| Open | 49 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **118** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [The-Engineer545__mejengas-api.csv](The-Engineer545__mejengas-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 20 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 14 | Another function builds it. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 4 | For example, a function builds the configuration. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **49** | |

<details>
<summary>All 49 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/auth/auth.guard.ts:14](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.guard.ts#L14) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/auth/auth.service.ts:21](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.service.ts#L21) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/fotos/fotos.service.ts:24](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/fotos/fotos.service.ts#L24) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/mejengas/mejengas.service.ts:20](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/mejengas/mejengas.service.ts#L20) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/usuarios/usuarios.service.ts:9](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/usuarios/usuarios.service.ts#L9) | Unsupported or implicit key |
| 6 | `NEST-INT-001` | [src/auth/auth.controller.ts:60](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.controller.ts#L60) | Unresolved callable member intercept |
| 7 | `NEST-JWT-001` | [src/auth/auth.service.ts:98](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.service.ts#L98) | Unresolved payload or options |
| 8 | `NEST-MOD-001` | [src/app.module.ts:12](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L12) | Unresolved import marker |
| 9 | `NEST-MOD-001` | [src/app.module.ts:14](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L14) | Unresolved import marker |
| 10 | `NEST-MOD-001` | [src/app.module.ts:21](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L21) | Unresolved import marker |
| 11 | `NEST-MOD-001` | [src/auth/auth.module.ts:16](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 12 | `NEST-MOD-001` | [src/mejengas/mejengas.module.ts:12](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/mejengas/mejengas.module.ts#L12) | Unresolved import marker |
| 13 | `NEST-MOD-001` | [src/usuarios/usuarios.module.ts:8](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/usuarios/usuarios.module.ts#L8) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [src/app.module.ts:12](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L12) | Unresolved import marker |
| 15 | `NEST-MOD-002` | [src/app.module.ts:14](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L14) | Unresolved import marker |
| 16 | `NEST-MOD-002` | [src/app.module.ts:21](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L21) | Unresolved import marker |
| 17 | `NEST-MOD-002` | [src/auth/auth.module.ts:16](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 18 | `NEST-MOD-002` | [src/mejengas/mejengas.module.ts:12](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/mejengas/mejengas.module.ts#L12) | Unresolved import marker |
| 19 | `NEST-MOD-002` | [src/usuarios/usuarios.module.ts:8](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/usuarios/usuarios.module.ts#L8) | Unresolved import marker |
| 20 | `NEST-MOD-003` | [src/app.module.ts:12](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L12) | Unresolved import marker |
| 21 | `NEST-MOD-003` | [src/app.module.ts:14](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L14) | Unresolved import marker |
| 22 | `NEST-MOD-003` | [src/app.module.ts:21](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L21) | Unresolved import marker |
| 23 | `NEST-MOD-003` | [src/auth/auth.module.ts:16](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 24 | `NEST-MOD-003` | [src/mejengas/mejengas.module.ts:12](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/mejengas/mejengas.module.ts#L12) | Unresolved import marker |
| 25 | `NEST-MOD-003` | [src/usuarios/usuarios.module.ts:8](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/usuarios/usuarios.module.ts#L8) | Unresolved import marker |
| 26 | `NEST-MOD-004` | [src/app.module.ts:12](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L12) | Unresolved collection entry |
| 27 | `NEST-MOD-004` | [src/app.module.ts:14](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L14) | Unresolved collection entry |
| 28 | `NEST-MOD-004` | [src/app.module.ts:21](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L21) | Unresolved collection entry |
| 29 | `NEST-MOD-004` | [src/auth/auth.module.ts:16](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.module.ts#L16) | Unresolved collection entry |
| 30 | `NEST-MOD-004` | [src/mejengas/mejengas.module.ts:12](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/mejengas/mejengas.module.ts#L12) | Unresolved collection entry |
| 31 | `NEST-MOD-004` | [src/usuarios/usuarios.module.ts:8](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/usuarios/usuarios.module.ts#L8) | Unresolved collection entry |
| 32 | `NEST-MOD-005` | [src/app.module.ts:12](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L12) | Unresolved collection entry |
| 33 | `NEST-MOD-005` | [src/app.module.ts:14](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L14) | Unresolved collection entry |
| 34 | `NEST-MOD-005` | [src/app.module.ts:21](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L21) | Unresolved collection entry |
| 35 | `NEST-MOD-005` | [src/auth/auth.module.ts:16](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.module.ts#L16) | Unresolved collection entry |
| 36 | `NEST-MOD-005` | [src/mejengas/mejengas.module.ts:12](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/mejengas/mejengas.module.ts#L12) | Unresolved collection entry |
| 37 | `NEST-MOD-005` | [src/usuarios/usuarios.module.ts:8](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/usuarios/usuarios.module.ts#L8) | Unresolved collection entry |
| 38 | `NEST-MOD-008` | [src/auth/auth.module.ts:27](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.module.ts#L27) | Unresolved collection entry |
| 39 | `NEST-MOD-009` | [src/auth/auth.module.ts:27](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.module.ts#L27) | Unresolved local export token |
| 40 | `NEST-MONGOOSE-002` | [src/mejengas/mejengas.service.ts:20](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/mejengas/mejengas.service.ts#L20) | Unresolved token in InjectModel |
| 41 | `NEST-MONGOOSE-002` | [src/usuarios/usuarios.service.ts:9](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/usuarios/usuarios.service.ts#L9) | Unresolved token in InjectModel |
| 42 | `NEST-MONGOOSE-005` | [src/mejengas/mejengas.service.ts:20](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/mejengas/mejengas.service.ts#L20) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 43 | `NEST-MONGOOSE-005` | [src/usuarios/usuarios.service.ts:9](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/usuarios/usuarios.service.ts#L9) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 44 | `NEST-PIPE-002` | [src/main.ts:14](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/main.ts#L14) | Unresolved callable member transform |
| 45 | `NEST-RESP-001` | [src/auth/auth.controller.ts:28](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.controller.ts#L28) | Unresolved application route settings |
| 46 | `NEST-RESP-002` | [src/auth/auth.controller.ts:28](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.controller.ts#L28) | Unresolved application route settings |
| 47 | `NEST-ROUTE-001` | [src/auth/auth.controller.ts:28](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.controller.ts#L28) | Unresolved application route settings |
| 48 | `NEST-ROUTE-002` | [src/auth/auth.controller.ts:28](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/auth/auth.controller.ts#L28) | Unresolved application route settings |
| 49 | `NEST-STATIC-002` | [src/app.module.ts:21](https://github.com/The-Engineer545/mejengas-api/blob/6e9f65903015e582f16875039d8d219286c65d87/src/app.module.ts#L21) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.4.0 | 0 | 56 | 43 | 0 |
| `@nestjs/mongoose` | 12.0.1 | 0 | 6 | 4 | 0 |
| `@nestjs/jwt` | 12.0.4 | 0 | 2 | 1 | 1 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.12 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/testing` | 12.4.0 | 0 | 0 | 0 | 0 |
| `mongoose` | 9.12.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.6 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **68** | **49** | **1** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 4 | 5 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 9 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 5 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 3 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 2 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 2 | 0 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 2 | 0 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 3 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 1 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 1 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 1 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/testing`, `mongoose`, `rxjs`, `supertest`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `bcryptjs`, `class-transformer`, `class-validator`, `cloudinary`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/The-Engineer545/mejengas-api.git
cd mejengas-api
git checkout 6e9f65903015e582f16875039d8d219286c65d87
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
