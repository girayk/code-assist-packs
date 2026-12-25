# Sai-guru/NestJS-Microservices-Riders

The scan reported no problems. 57 of the 178 checks stayed open.

| | |
|---|---|
| Project | [Sai-guru/NestJS-Microservices-Riders](https://github.com/Sai-guru/NestJS-Microservices-Riders) |
| Commit | [`aba7730`](https://github.com/Sai-guru/NestJS-Microservices-Riders/tree/aba77305ea866cd84187e59228c0626e23e111e9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 178 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 116 | The code follows the rule |
| Open | 57 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **178** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Sai-guru__NestJS-Microservices-Riders.csv](Sai-guru__NestJS-Microservices-Riders.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 29 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 12 | For example, a function builds the configuration. |
| An export or result cannot be read | 10 | Another function builds it. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **57** | |

<details>
<summary>All 57 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [apps/gateway/src/auth/jwt-auth-guard.ts:14](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/auth/jwt-auth-guard.ts#L14) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [apps/gateway/src/gateway.controller.ts:11](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.controller.ts#L11) | Unresolved registration path string:CATALOG_CLIENT |
| 3 | `NEST-DI-006` | [apps/gateway/src/gateway.controller.ts:12](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.controller.ts#L12) | Unresolved registration path string:SEARCH_CLIENT |
| 4 | `NEST-DI-006` | [apps/gateway/src/gateway.controller.ts:13](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.controller.ts#L13) | Unresolved registration path string:MEDIA_CLIENT |
| 5 | `NEST-DI-006` | [apps/gateway/src/users/user.service.ts:17](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/users/user.service.ts#L17) | Unsupported or implicit key |
| 6 | `NEST-DI-009` | [apps/gateway/src/auth/jwt-auth-guard.ts:14](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/auth/jwt-auth-guard.ts#L14) | Unsupported or implicit key |
| 7 | `NEST-MOD-001` | [apps/gateway/src/gateway.module.ts:15](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L15) | Unresolved import marker |
| 8 | `NEST-MOD-001` | [apps/gateway/src/gateway.module.ts:18](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L18) | Unresolved import marker |
| 9 | `NEST-MOD-001` | [apps/gateway/src/gateway.module.ts:60](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L60) | Unresolved import marker |
| 10 | `NEST-MOD-001` | [apps/gateway/src/users/user.module.ts:10](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/users/user.module.ts#L10) | Unresolved import marker |
| 11 | `NEST-MOD-001` | [apps/nestjs-microservices-Riders/src/app.module.ts:12](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/nestjs-microservices-Riders/src/app.module.ts#L12) | Unresolved import marker |
| 12 | `NEST-MOD-002` | [apps/gateway/src/gateway.module.ts:15](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L15) | Unresolved import marker |
| 13 | `NEST-MOD-002` | [apps/gateway/src/gateway.module.ts:18](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L18) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [apps/gateway/src/gateway.module.ts:60](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L60) | Unresolved import marker |
| 15 | `NEST-MOD-002` | [apps/gateway/src/users/user.module.ts:10](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/users/user.module.ts#L10) | Unresolved import marker |
| 16 | `NEST-MOD-002` | [apps/nestjs-microservices-Riders/src/app.module.ts:12](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/nestjs-microservices-Riders/src/app.module.ts#L12) | Unresolved import marker |
| 17 | `NEST-MOD-003` | [apps/gateway/src/gateway.module.ts:15](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L15) | Unresolved import marker |
| 18 | `NEST-MOD-003` | [apps/gateway/src/gateway.module.ts:18](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L18) | Unresolved import marker |
| 19 | `NEST-MOD-003` | [apps/gateway/src/gateway.module.ts:60](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L60) | Unresolved import marker |
| 20 | `NEST-MOD-003` | [apps/gateway/src/users/user.module.ts:10](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/users/user.module.ts#L10) | Unresolved import marker |
| 21 | `NEST-MOD-003` | [apps/nestjs-microservices-Riders/src/app.module.ts:12](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/nestjs-microservices-Riders/src/app.module.ts#L12) | Unresolved import marker |
| 22 | `NEST-MOD-004` | [apps/gateway/src/gateway.module.ts:15](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L15) | Unresolved collection entry |
| 23 | `NEST-MOD-004` | [apps/gateway/src/gateway.module.ts:18](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L18) | Unresolved collection entry |
| 24 | `NEST-MOD-004` | [apps/gateway/src/gateway.module.ts:60](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L60) | Unresolved collection entry |
| 25 | `NEST-MOD-004` | [apps/gateway/src/users/user.module.ts:10](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/users/user.module.ts#L10) | Unresolved collection entry |
| 26 | `NEST-MOD-004` | [apps/nestjs-microservices-Riders/src/app.module.ts:12](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/nestjs-microservices-Riders/src/app.module.ts#L12) | Unresolved collection entry |
| 27 | `NEST-MOD-005` | [apps/gateway/src/gateway.module.ts:15](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L15) | Unresolved collection entry |
| 28 | `NEST-MOD-005` | [apps/gateway/src/gateway.module.ts:18](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L18) | Unresolved collection entry |
| 29 | `NEST-MOD-005` | [apps/gateway/src/gateway.module.ts:60](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.module.ts#L60) | Unresolved collection entry |
| 30 | `NEST-MOD-005` | [apps/gateway/src/users/user.module.ts:10](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/users/user.module.ts#L10) | Unresolved collection entry |
| 31 | `NEST-MOD-005` | [apps/nestjs-microservices-Riders/src/app.module.ts:12](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/nestjs-microservices-Riders/src/app.module.ts#L12) | Unresolved collection entry |
| 32 | `NEST-MONGOOSE-002` | [apps/gateway/src/users/user.service.ts:17](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/users/user.service.ts#L17) | Unresolved token in InjectModel |
| 33 | `NEST-MONGOOSE-005` | [apps/gateway/src/users/user.service.ts:17](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/users/user.service.ts#L17) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 34 | `NEST-REFLECTOR-001` | [apps/gateway/src/auth/jwt-auth-guard.ts:23](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/auth/jwt-auth-guard.ts#L23) | Unresolved argument of @nestjs/core#Reflector |
| 35 | `NEST-REFLECTOR-001` | [apps/gateway/src/auth/jwt-auth-guard.ts:66](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/auth/jwt-auth-guard.ts#L66) | Unresolved argument of @nestjs/core#Reflector |
| 36 | `NEST-RESP-001` | [apps/gateway/src/auth/auth.controller.ts:10](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/auth/auth.controller.ts#L10) | Unresolved application route settings |
| 37 | `NEST-RESP-001` | [apps/gateway/src/gateway.controller.ts:17](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.controller.ts#L17) | Unresolved application route settings |
| 38 | `NEST-RESP-001` | [apps/nestjs-microservices-Riders/src/app.controller.ts:8](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/nestjs-microservices-Riders/src/app.controller.ts#L8) | Unresolved application route settings |
| 39 | `NEST-RESP-002` | [apps/gateway/src/auth/auth.controller.ts:10](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/auth/auth.controller.ts#L10) | Unresolved application route settings |
| 40 | `NEST-RESP-002` | [apps/gateway/src/gateway.controller.ts:17](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.controller.ts#L17) | Unresolved application route settings |
| 41 | `NEST-RESP-002` | [apps/nestjs-microservices-Riders/src/app.controller.ts:8](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/nestjs-microservices-Riders/src/app.controller.ts#L8) | Unresolved application route settings |
| 42 | `NEST-ROUTE-001` | [apps/gateway/src/auth/auth.controller.ts:10](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/auth/auth.controller.ts#L10) | Unresolved application route settings |
| 43 | `NEST-ROUTE-001` | [apps/gateway/src/gateway.controller.ts:17](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.controller.ts#L17) | Unresolved application route settings |
| 44 | `NEST-ROUTE-001` | [apps/nestjs-microservices-Riders/src/app.controller.ts:8](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/nestjs-microservices-Riders/src/app.controller.ts#L8) | Unresolved application route settings |
| 45 | `NEST-ROUTE-002` | [apps/gateway/src/auth/auth.controller.ts:10](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/auth/auth.controller.ts#L10) | Unresolved application route settings |
| 46 | `NEST-ROUTE-002` | [apps/gateway/src/gateway.controller.ts:17](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.controller.ts#L17) | Unresolved application route settings |
| 47 | `NEST-ROUTE-002` | [apps/nestjs-microservices-Riders/src/app.controller.ts:8](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/nestjs-microservices-Riders/src/app.controller.ts#L8) | Unresolved application route settings |
| 48 | `NEST-TEST-001` | [apps/catalog/src/catalog.controller.spec.ts:14](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/catalog/src/catalog.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 49 | `NEST-TEST-001` | [apps/catalog/src/catalog.controller.spec.ts:14](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/catalog/src/catalog.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 50 | `NEST-TEST-001` | [apps/gateway/src/gateway.controller.spec.ts:14](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 51 | `NEST-TEST-001` | [apps/gateway/src/gateway.controller.spec.ts:14](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/gateway/src/gateway.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 52 | `NEST-TEST-001` | [apps/media/src/media.controller.spec.ts:14](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/media/src/media.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 53 | `NEST-TEST-001` | [apps/media/src/media.controller.spec.ts:14](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/media/src/media.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 54 | `NEST-TEST-001` | [apps/nestjs-microservices-Riders/src/app.controller.spec.ts:14](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/nestjs-microservices-Riders/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 55 | `NEST-TEST-001` | [apps/nestjs-microservices-Riders/src/app.controller.spec.ts:14](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/nestjs-microservices-Riders/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 56 | `NEST-TEST-001` | [apps/search/src/search.controller.spec.ts:14](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/search/src/search.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 57 | `NEST-TEST-001` | [apps/search/src/search.controller.spec.ts:14](https://github.com/Sai-guru/NestJS-Microservices-Riders/blob/aba77305ea866cd84187e59228c0626e23e111e9/apps/search/src/search.controller.spec.ts#L14) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.3.3 | 0 | 61 | 45 | 2 |
| `supertest` | 7.3.1 | 0 | 35 | 0 | 0 |
| `@nestjs/testing` | 12.3.3 | 0 | 10 | 10 | 0 |
| `@nestjs/microservices` | 12.3.3 | 0 | 3 | 0 | 3 |
| `@nestjs/mongoose` | 12.0.0 | 0 | 2 | 2 | 0 |
| `@nestjs/config` | 12.1.0 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 1 | 0 | 0 |
| `mongoose` | 9.12.0 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **116** | **57** | **5** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 8 | 5 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 12 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 0 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 1 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 1 | 0 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 1 | 0 | 0 |
| [`NEST-MS-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/microservices/microservices-module.ts#L76-L112) | 0 | 3 | 0 | 0 |
| [`NEST-MS-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/microservices/exceptions/rpc-exceptions-handler.ts#L31-L69) | 0 | 0 | 0 | 3 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 3 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 3 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 3 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 3 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 10 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 10 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 15 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 10 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `mongoose` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clerk/backend`, `@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@rspack/core`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `amqp-connection-manager`, `amqplib`, `fork-ts-checker-webpack-plugin`, `oxlint`, `prettier`, `reflect-metadata`, `source-map-support`, `tsconfig-paths-webpack-plugin`, `typescript`, `vite-tsconfig-paths`, `webpack-node-externals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Sai-guru/NestJS-Microservices-Riders.git
cd NestJS-Microservices-Riders
git checkout aba77305ea866cd84187e59228c0626e23e111e9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
