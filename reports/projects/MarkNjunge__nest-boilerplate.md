# MarkNjunge/nest-boilerplate

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate), "A starter template for NestJS with support for database, swagger, config, logging, validation, exception handling, docker, testing and CI." |
| Commit | [`2afe8dc`](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 130 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 758 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 726 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **758** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MarkNjunge__nest-boilerplate.csv](MarkNjunge__nest-boilerplate.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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

- [src/interceptors/global.interceptor.ts:9](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/interceptors/global.interceptor.ts#L9)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-REFLECTOR-001` | [src/guards/auth.guard.ts:21](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/guards/auth.guard.ts#L21) | Unresolved argument of @nestjs/core#Reflector |
| 2 | `NEST-REFLECTOR-001` | [src/guards/auth.guard.ts:29](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/guards/auth.guard.ts#L29) | Unresolved argument of @nestjs/core#Reflector |
| 3 | `NEST-REFLECTOR-002` | [src/interceptors/global.interceptor.ts:33](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/interceptors/global.interceptor.ts#L33) | Unresolved argument of @nestjs/core#Reflector |
| 4 | `NEST-TYPEORM-002` | [src/modules/user/user.service.ts:10](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/modules/user/user.service.ts#L10) | Unresolved argument of @nestjs/typeorm#InjectRepository |
| 5 | `SUPERTEST-001` | [e2e-test/spec/pagination.e2e-spec.ts:62](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/e2e-test/spec/pagination.e2e-spec.ts#L62) | A condition decides whether supertest#default runs |
| 6 | `SUPERTEST-001` | [e2e-test/spec/pagination.e2e-spec.ts:91](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/e2e-test/spec/pagination.e2e-spec.ts#L91) | A condition decides whether supertest#default runs |
| 7 | `SUPERTEST-001` | [e2e-test/spec/pagination.e2e-spec.ts:96](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/e2e-test/spec/pagination.e2e-spec.ts#L96) | A condition decides whether supertest#default runs |
| 8 | `SUPERTEST-007` | [e2e-test/spec/pagination.e2e-spec.ts:62](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/e2e-test/spec/pagination.e2e-spec.ts#L62) | A condition decides whether supertest#default runs |
| 9 | `SUPERTEST-007` | [e2e-test/spec/pagination.e2e-spec.ts:91](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/e2e-test/spec/pagination.e2e-spec.ts#L91) | A condition decides whether supertest#default runs |
| 10 | `SUPERTEST-007` | [e2e-test/spec/pagination.e2e-spec.ts:96](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/e2e-test/spec/pagination.e2e-spec.ts#L96) | A condition decides whether supertest#default runs |
| 11 | `TYPEORM-007` | [src/lib/crud/service/base.service.ts:116](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/lib/crud/service/base.service.ts#L116) | Cannot verify typeorm#Repository where |
| 12 | `TYPEORM-007` | [src/lib/crud/service/base.service.ts:127](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/lib/crud/service/base.service.ts#L127) | Cannot verify typeorm#Repository where |
| 13 | `TYPEORM-007` | [src/lib/crud/service/base.service.ts:260](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/lib/crud/service/base.service.ts#L260) | Cannot verify typeorm#Repository where |
| 14 | `TYPEORM-007` | [src/lib/crud/service/base.service.ts:280](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/lib/crud/service/base.service.ts#L280) | Cannot verify typeorm#Repository where |
| 15 | `TYPEORM-007` | [src/lib/crud/service/crud.service.spec.ts:171](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/lib/crud/service/crud.service.spec.ts#L171) | Cannot verify typeorm#Repository where |
| 16 | `TYPEORM-007` | [src/lib/crud/service/crud.service.spec.ts:245](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/lib/crud/service/crud.service.spec.ts#L245) | Cannot verify typeorm#Repository where |
| 17 | `TYPEORM-009` | [src/lib/crud/service/crud.service.ts:141](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/lib/crud/service/crud.service.ts#L141) | Unresolved argument of typeorm#Repository |
| 18 | `TYPEORM-009` | [src/lib/crud/service/crud.service.ts:161](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/lib/crud/service/crud.service.ts#L161) | Unresolved argument of typeorm#Repository |
| 19 | `TYPEORM-009` | [src/lib/crud/service/crud.service.ts:176](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/lib/crud/service/crud.service.ts#L176) | Unresolved argument of typeorm#Repository |
| 20 | `TYPEORM-009` | [src/lib/crud/service/crud.service.ts:179](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/lib/crud/service/crud.service.ts#L179) | Unresolved argument of typeorm#Repository |
| 21 | `TYPEORM-009` | [src/lib/crud/service/crud.service.ts:196](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/lib/crud/service/crud.service.ts#L196) | Unresolved argument of typeorm#Repository |
| 22 | `TYPEORM-011` | [src/modules/\_db/db.service.ts:17](https://github.com/MarkNjunge/nest-boilerplate/blob/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb/src/modules/_db/db.service.ts#L17) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 671 | 6 | 0 |
| `vitest` | 5.0.5 | 0 | 34 | 0 | 0 |
| `typeorm` | 1.1.2 | 0 | 6 | 12 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 9 | 1 | 0 |
| `redis` | 6.3.0 | 0 | 2 | 0 | 8 |
| `@nestjs/core` | 12.3.2 | 0 | 3 | 3 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.0.5 | 0 | 0 | 0 | 1 |
| `rxjs` | 7.8.2 | 1 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.3.2 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 0 | 0 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **726** | **22** | **9** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 2 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 4 | 1 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 5 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 2 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 163 | 3 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 344 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 163 | 3 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 6 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 5 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 1 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 6 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 7 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 27 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/testing`, `@nestjs/throttler`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@faker-js/faker`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/static`, `@marknjunge/eslint-config-ts`, `@nestjs/common`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/core`, `@opentelemetry/exporter-logs-otlp-proto`, `@opentelemetry/exporter-metrics-otlp-proto`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@swc/cli`, `@swc/core`, `@testcontainers/postgresql`, `@testcontainers/redis`, `@types/lodash`, `@types/node`, `@types/pluralize`, `@types/supertest`, `@vitest/coverage-v8`, `artillery`, `chokidar`, `class-transformer`, `class-validator`, `config`, `cross-env`, `dayjs`, `eslint`, `globals`, `husky`, `live-server`, `lodash`, `plop`, `pluralize`, `reflect-metadata`, `rimraf`, `ts-node`, `tsconfig-paths`, `tsx`, `typescript`, `typescript-eslint`, `ulid`, `unplugin-swc`, `winston`, `winston-transport`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MarkNjunge/nest-boilerplate.git
cd nest-boilerplate
git checkout 2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
