# badruti94/nest-boilerplate

The scan reported no problems. 5 of the 206 checks stayed open.

| | |
|---|---|
| Project | [badruti94/nest-boilerplate](https://github.com/badruti94/nest-boilerplate) |
| Commit | [`f04a1a2`](https://github.com/badruti94/nest-boilerplate/tree/f04a1a2dcc895fe6d9bfdfe0bd1e21fc497283f1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 67 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 206 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 188 | The rule does not concern this place or the installed version |
| **Total** | **206** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [badruti94__nest-boilerplate.csv](badruti94__nest-boilerplate.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-AXIOS-003` | [src/Infrastructures/service/wallet-pakasir.ts:54](https://github.com/badruti94/nest-boilerplate/blob/f04a1a2dcc895fe6d9bfdfe0bd1e21fc497283f1/src/Infrastructures/service/wallet-pakasir.ts#L54) | Unresolved argument of @nestjs/axios#HttpService |
| 2 | `TYPEORM-009` | [src/Infrastructures/repositories/product.repository.ts:107](https://github.com/badruti94/nest-boilerplate/blob/f04a1a2dcc895fe6d9bfdfe0bd1e21fc497283f1/src/Infrastructures/repositories/product.repository.ts#L107) | Unresolved argument of typeorm#Repository |
| 3 | `TYPEORM-009` | [src/Infrastructures/repositories/product.repository.ts:117](https://github.com/badruti94/nest-boilerplate/blob/f04a1a2dcc895fe6d9bfdfe0bd1e21fc497283f1/src/Infrastructures/repositories/product.repository.ts#L117) | Unresolved argument of typeorm#Repository |
| 4 | `TYPEORM-009` | [src/Infrastructures/repositories/refresh.repository.ts:32](https://github.com/badruti94/nest-boilerplate/blob/f04a1a2dcc895fe6d9bfdfe0bd1e21fc497283f1/src/Infrastructures/repositories/refresh.repository.ts#L32) | Unresolved argument of typeorm#Repository |
| 5 | `TYPEORM-009` | [src/Infrastructures/repositories/user.repository.ts:48](https://github.com/badruti94/nest-boilerplate/blob/f04a1a2dcc895fe6d9bfdfe0bd1e21fc497283f1/src/Infrastructures/repositories/user.repository.ts#L48) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.2.3 | 0 | 0 | 0 | 159 |
| `@nestjs/testing` | 11.2.3 | 0 | 0 | 0 | 8 |
| `@nestjs/typeorm` | 11.0.3 | 0 | 0 | 0 | 7 |
| `supertest` | 7.2.2 | 0 | 7 | 0 | 0 |
| `@nestjs/jwt` | 11.0.2 | 0 | 0 | 0 | 5 |
| `@nestjs/throttler` | 6.5.0 | 0 | 4 | 0 | 0 |
| `typeorm` | 1.1.0 | 0 | 0 | 4 | 0 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 3 |
| `@nestjs/websockets` | 11.2.3 | 0 | 0 | 0 | 2 |
| `rxjs` | 7.8.2 | 0 | 2 | 0 | 0 |
| `@nestjs/axios` | 12.0.0 | 0 | 0 | 1 | 0 |
| `@nestjs/cache-manager` | 3.1.3 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `@nestjs/passport` | 11.0.5 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 11.4.7 | 0 | 0 | 0 | 1 |
| `@nestjs/microservices` | 11.2.3 | 0 | 0 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 0 | 0 | 0 |
| `zod` | 4.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **13** | **5** | **188** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 1 | 0 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 4 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 20 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 20 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 1 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 3 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 14 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 14 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 14 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 14 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 14 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 13 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 4 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 2 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 0 | 10 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 7 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 6 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 0 | 0 | 3 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 0 | 0 | 3 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 0 | 0 | 1 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 0 | 1 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 0 | 1 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 4 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cache-manager` 3.1.3 (rules cover 12.x), `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.2.3 (rules cover 12.x), `@nestjs/jwt` 11.0.2 (rules cover 12.x), `@nestjs/microservices` 11.2.3 (rules cover 12.x), `@nestjs/passport` 11.0.5 (rules cover 12.x), `@nestjs/swagger` 11.4.7 (rules cover 12.x), `@nestjs/testing` 11.2.3 (rules cover 12.x), `@nestjs/typeorm` 11.0.3 (rules cover 12.x), `@nestjs/websockets` 11.2.3 (rules cover 12.x).
- **No matching code.** The rules for `axios`, `passport`, `pg`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@keyv/redis`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@types/bcrypt`, `@types/express`, `@types/jest`, `@types/multer`, `@types/node`, `@types/passport-jwt`, `@types/socket.io`, `@types/streamifier`, `@types/supertest`, `amqp-connection-manager`, `amqplib`, `bcrypt`, `cache-manager`, `cloudinary`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `jest`, `nest-winston`, `passport-jwt`, `prettier`, `reflect-metadata`, `source-map-support`, `streamifier`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/badruti94/nest-boilerplate.git
cd nest-boilerplate
git checkout f04a1a2dcc895fe6d9bfdfe0bd1e21fc497283f1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
