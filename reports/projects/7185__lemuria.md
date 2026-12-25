# 7185/lemuria

The scan reported no problems. 45 of the 270 checks stayed open.

| | |
|---|---|
| Project | [7185/lemuria](https://github.com/7185/lemuria) |
| Commit | [`d94d067`](https://github.com/7185/lemuria/tree/d94d0675096cfd3fa41ae98efa580de3a600da37) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 125 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 270 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 218 | The code follows the rule |
| Open | 45 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **270** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [7185__lemuria.csv](7185__lemuria.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 20 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 12 | Another function builds it. |
| **Total** | **45** | |

<details>
<summary>All 45 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [backend/src/auth/auth.guard.ts:22](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/auth/auth.guard.ts#L22) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [backend/src/auth/auth.service.ts:10](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/auth/auth.service.ts#L10) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [backend/src/health/health.controller.ts:8](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/health/health.controller.ts#L8) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [backend/src/health/health.controller.ts:9](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/health/health.controller.ts#L9) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [backend/src/proxy/proxy.service.ts:88](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/proxy/proxy.service.ts#L88) | unavailable value CACHE_MANAGER at backend/src/proxy/proxy.service.ts:88 |
| 6 | `NEST-DI-006` | [backend/src/proxy/proxy.service.ts:89](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/proxy/proxy.service.ts#L89) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [backend/src/world/world.service.ts:53](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/world/world.service.ts#L53) | unavailable value CACHE_MANAGER at backend/src/world/world.service.ts:53 |
| 8 | `NEST-DI-009` | [backend/src/proxy/proxy.service.ts:88](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/proxy/proxy.service.ts#L88) | unavailable value CACHE_MANAGER at backend/src/proxy/proxy.service.ts:88 |
| 9 | `NEST-DI-009` | [backend/src/world/world.service.ts:53](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/world/world.service.ts#L53) | unavailable value CACHE_MANAGER at backend/src/world/world.service.ts:53 |
| 10 | `NEST-JWT-001` | [backend/src/auth/auth.service.spec.ts:32](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/auth/auth.service.spec.ts#L32) | Unresolved payload or options |
| 11 | `NEST-JWT-006` | [backend/src/auth/auth.module.ts:10](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/auth/auth.module.ts#L10) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 12 | `NEST-MOD-001` | [backend/src/app.module.ts:18](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L18) | Unresolved import marker |
| 13 | `NEST-MOD-001` | [backend/src/app.module.ts:28](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L28) | Unresolved import marker |
| 14 | `NEST-MOD-001` | [backend/src/app.module.ts:31](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L31) | Unresolved import marker |
| 15 | `NEST-MOD-001` | [backend/src/auth/auth.module.ts:10](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/auth/auth.module.ts#L10) | Unresolved import marker |
| 16 | `NEST-MOD-001` | [backend/src/health/health.module.ts:7](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/health/health.module.ts#L7) | Unresolved import marker |
| 17 | `NEST-MOD-001` | [backend/src/proxy/proxy.module.ts:10](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/proxy/proxy.module.ts#L10) | Unresolved import marker |
| 18 | `NEST-MOD-002` | [backend/src/app.module.ts:18](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L18) | Unresolved import marker |
| 19 | `NEST-MOD-002` | [backend/src/app.module.ts:28](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L28) | Unresolved import marker |
| 20 | `NEST-MOD-002` | [backend/src/app.module.ts:31](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L31) | Unresolved import marker |
| 21 | `NEST-MOD-002` | [backend/src/auth/auth.module.ts:10](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/auth/auth.module.ts#L10) | Unresolved import marker |
| 22 | `NEST-MOD-002` | [backend/src/health/health.module.ts:7](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/health/health.module.ts#L7) | Unresolved import marker |
| 23 | `NEST-MOD-002` | [backend/src/proxy/proxy.module.ts:10](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/proxy/proxy.module.ts#L10) | Unresolved import marker |
| 24 | `NEST-MOD-003` | [backend/src/app.module.ts:18](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L18) | Unresolved import marker |
| 25 | `NEST-MOD-003` | [backend/src/app.module.ts:28](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L28) | Unresolved import marker |
| 26 | `NEST-MOD-003` | [backend/src/app.module.ts:31](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L31) | Unresolved import marker |
| 27 | `NEST-MOD-003` | [backend/src/auth/auth.module.ts:10](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/auth/auth.module.ts#L10) | Unresolved import marker |
| 28 | `NEST-MOD-003` | [backend/src/health/health.module.ts:7](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/health/health.module.ts#L7) | Unresolved import marker |
| 29 | `NEST-MOD-003` | [backend/src/proxy/proxy.module.ts:10](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/proxy/proxy.module.ts#L10) | Unresolved import marker |
| 30 | `NEST-MOD-004` | [backend/src/app.module.ts:18](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L18) | Unresolved collection entry |
| 31 | `NEST-MOD-004` | [backend/src/app.module.ts:28](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L28) | Unresolved collection entry |
| 32 | `NEST-MOD-004` | [backend/src/app.module.ts:31](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L31) | Unresolved collection entry |
| 33 | `NEST-MOD-004` | [backend/src/auth/auth.module.ts:10](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/auth/auth.module.ts#L10) | Unresolved collection entry |
| 34 | `NEST-MOD-004` | [backend/src/health/health.module.ts:7](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/health/health.module.ts#L7) | Unresolved collection entry |
| 35 | `NEST-MOD-004` | [backend/src/proxy/proxy.module.ts:10](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/proxy/proxy.module.ts#L10) | Unresolved collection entry |
| 36 | `NEST-MOD-005` | [backend/src/app.module.ts:18](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L18) | Unresolved collection entry |
| 37 | `NEST-MOD-005` | [backend/src/app.module.ts:28](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L28) | Unresolved collection entry |
| 38 | `NEST-MOD-005` | [backend/src/app.module.ts:31](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L31) | Unresolved collection entry |
| 39 | `NEST-MOD-005` | [backend/src/auth/auth.module.ts:10](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/auth/auth.module.ts#L10) | Unresolved collection entry |
| 40 | `NEST-MOD-005` | [backend/src/health/health.module.ts:7](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/health/health.module.ts#L7) | Unresolved collection entry |
| 41 | `NEST-MOD-005` | [backend/src/proxy/proxy.module.ts:10](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/proxy/proxy.module.ts#L10) | Unresolved collection entry |
| 42 | `NEST-REFLECTOR-001` | [backend/src/auth/auth.guard.ts:27](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/auth/auth.guard.ts#L27) | Unresolved argument of @nestjs/core#Reflector |
| 43 | `NEST-STATIC-002` | [backend/src/app.module.ts:28](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.module.ts#L28) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |
| 44 | `NEST-TEST-001` | [backend/src/app.controller.spec.ts:13](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.controller.spec.ts#L13) | Unresolved lookup lifetime |
| 45 | `NEST-TEST-001` | [backend/src/app.controller.spec.ts:13](https://github.com/7185/lemuria/blob/d94d0675096cfd3fa41ae98efa580de3a600da37/backend/src/app.controller.spec.ts#L13) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 104 | 40 | 0 |
| `supertest` | 7.3.2 | 0 | 60 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 18 | 2 | 0 |
| `rxjs` | 7.8.2 | 0 | 14 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 8 | 0 | 4 |
| `@nestjs/jwt` | 12.0.5 | 0 | 3 | 2 | 3 |
| `drizzle-orm` | 0.45.4 | 0 | 4 | 0 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 3 | 0 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 1 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **218** | **45** | **7** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 4 | 0 | 0 |
| [`NEST-AXIOS-001`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 2 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 11 | 7 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 16 | 2 | 0 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 1 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 3 | 0 | 0 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 2 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 11 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 11 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 11 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 11 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 11 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 4 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 4 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 14 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 5 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 8 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 10 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 29 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 10 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/cache-manager`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 58 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/material`, `@angular/platform-browser`, `@angular/router`, `@cacheable/memory`, `@eslint/js`, `@fontsource/arimo`, `@fortawesome/angular-fontawesome`, `@fortawesome/free-solid-svg-icons`, `@iharbeck/ngx-virtual-scroller`, `@jsverse/transloco`, `@nestjs/common`, `@nestjs/platform-node`, `@nestjs/platform-ws`, `@nestjs/schematics`, `@swc/cli`, `@swc/core`, `@tweenjs/tween.js`, `@types/better-sqlite3`, `@types/node`, `@types/supertest`, `@types/three`, `@types/webgl2`, `@types/ws`, `@typescript-eslint/types`, `@vitest/coverage-v8`, `angular-eslint`, `aw-sequence-parser`, `better-sqlite3`, `cache-manager`, `chevrotain`, `drizzle-kit`, `eslint`, `fflate`, `ipaddr.js`, `jiti`, `linkify-string`, `linkifyjs`, `nestjs-pino`, `oxfmt`, `pino-http`, `pino-pretty`, `reflect-metadata`, `three`, `three-mesh-bvh`, `ts-node`, `tslib`, `typescript`, `typescript-eslint`, `unplugin-swc`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/7185/lemuria.git
cd lemuria
git checkout d94d0675096cfd3fa41ae98efa580de3a600da37
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
