# tejastn10/hearth

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [tejastn10/hearth](https://github.com/tejastn10/hearth) |
| Commit | [`63b8e41`](https://github.com/tejastn10/hearth/tree/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 47 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 53 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 23 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10 | The rule does not concern this place or the installed version |
| **Total** | **53** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [tejastn10__hearth.csv](tejastn10__hearth.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [src/interceptors/exception.interceptor.ts:12](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/interceptors/exception.interceptor.ts#L12)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/cache/redis/redis.service.ts:20](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/cache/redis/redis.service.ts#L20) | Cannot verify ioredis#default protocol |
| 2 | `IOREDIS-010` | [src/cache/redis/redis.service.ts:20](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/cache/redis/redis.service.ts#L20) | Cannot verify ioredis#default sentinels |
| 3 | `IOREDIS-016` | [src/cache/redis/redis.service.ts:20](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/cache/redis/redis.service.ts#L20) | Cannot verify ioredis#default retryStrategy |
| 4 | `IOREDIS-017` | [src/cache/redis/redis.service.ts:20](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/cache/redis/redis.service.ts#L20) | Cannot verify ioredis#default maxRetriesPerRequest |
| 5 | `IOREDIS-019` | [src/cache/redis/redis.service.ts:20](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/cache/redis/redis.service.ts#L20) | Cannot verify ioredis#default himportFieldsets |
| 6 | `MONGOOSE-005` | [src/database/database.connection.ts:30](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/database/database.connection.ts#L30) | A condition decides whether mongoose#default.connect runs |
| 7 | `MONGOOSE-012` | [src/database/database.connection.ts:30](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/database/database.connection.ts#L30) | A condition decides whether mongoose#default.connect runs |
| 8 | `NEST-HEALTH-002` | [src/app.controller.ts:47](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/app.controller.ts#L47) | Unresolved unit value |
| 9 | `NEST-HEALTH-004` | [src/app.controller.ts:49](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/app.controller.ts#L49) | Unresolved argument of @nestjs/terminus#DiskHealthIndicator |
| 10 | `NEST-INT-002` | [src/main.ts:58](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/main.ts#L58) | Unproven argument context |
| 11 | `NEST-MONGOOSE-002` | [src/crux/v1/services/crux.service.ts:24](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/crux/v1/services/crux.service.ts#L24) | Unresolved token in InjectModel |
| 12 | `NEST-MONGOOSE-005` | [src/crux/v1/services/crux.service.ts:24](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/crux/v1/services/crux.service.ts#L24) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 13 | `NEST-PIPE-001` | [src/core/v1/controllers/core.controller.ts:26](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/core/v1/controllers/core.controller.ts#L26) | Unproven argument context |
| 14 | `NEST-PIPE-001` | [src/crux/v1/controllers/crux.controller.ts:26](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/crux/v1/controllers/crux.controller.ts#L26) | Unproven argument context |
| 15 | `NEST-PIPE-002` | [src/main.ts:57](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/main.ts#L57) | Unproven argument context |
| 16 | `NEST-UPLOAD-003` | [src/main.ts:27](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/main.ts#L27) | A condition decides whether @nestjs/platform-fastify#FastifyAdapter runs |
| 17 | `NEST-VALIDATE-002` | [src/core/v1/controllers/core.controller.ts:26](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/core/v1/controllers/core.controller.ts#L26) | Unresolved argument of @nestjs/common#ValidationPipe |
| 18 | `NEST-VALIDATE-002` | [src/crux/v1/controllers/crux.controller.ts:26](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/crux/v1/controllers/crux.controller.ts#L26) | Unresolved argument of @nestjs/common#ValidationPipe |
| 19 | `RXJS-008` | [src/interceptors/exception.interceptor.ts:41](https://github.com/tejastn10/hearth/blob/63b8e41df95e3bfd6dd4cbaddb966776054a7bd8/src/interceptors/exception.interceptor.ts#L41) | A condition decides whether rxjs#throwError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 1 | 5 | 8 |
| `@nestjs/core` | 12.0.1 | 0 | 2 | 6 | 0 |
| `@nestjs/mongoose` | 12.0.0 | 0 | 3 | 2 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 4 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.1 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.0.0 | 0 | 3 | 0 | 0 |
| `@nestjs/terminus` | 12.0.0 | 0 | 0 | 2 | 1 |
| `mongoose` | 9.9.5 | 0 | 1 | 2 | 0 |
| `rxjs` | 7.8.2 | 1 | 1 | 1 | 0 |
| `@nestjs/swagger` | 12.0.1 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.0.1 | 0 | 0 | 1 | 0 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 1 | 0 | 0 |
| **Total** | | **1** | **23** | **19** | **10** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 7 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 1 | 0 |
| [`NEST-HEALTH-003`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 0 | 1 |
| [`NEST-HEALTH-004`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/disk/disk.health.ts#L64-L69) | 0 | 0 | 1 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 1 | 0 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 1 | 0 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 2 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 2 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-UPLOAD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/platform-fastify/adapters/fastify-adapter.ts#L1194-L1212) | 0 | 0 | 1 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 2 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 1 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@fastify/helmet`, `@fastify/static`, `@nestjs/common`, `@nestjs/schematics`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `@types/uuid`, `class-transformer`, `class-validator`, `husky`, `jest`, `lint-staged`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/tejastn10/hearth.git
cd hearth
git checkout 63b8e41df95e3bfd6dd4cbaddb966776054a7bd8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
