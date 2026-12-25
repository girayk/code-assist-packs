# bymaxone/nest-core

The scan reported no problems. 30 of the 1,417 checks stayed open.

| | |
|---|---|
| Project | [bymaxone/nest-core](https://github.com/bymaxone/nest-core), "Zero-dependency NestJS 12 application foundation kit: error-envelope exception filter, request-timing middleware, pagination helpers, health endpoints with indicator discovery, an optional Prometheus " |
| Commit | [`09bf43f`](https://github.com/bymaxone/nest-core/tree/09bf43f9b42c2f9a4451c021adc3ec562813f86a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 488 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,417 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,387 | The code follows the rule |
| Open | 30 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **1,417** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bymaxone__nest-core.csv](bymaxone__nest-core.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 29 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **30** | |

<details>
<summary>All 30 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-LOG-001` | [src/log-logger-throws.spec.ts:45](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/log-logger-throws.spec.ts#L45) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 2 | `NEST-LOG-001` | [src/log-logger-throws.spec.ts:51](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/log-logger-throws.spec.ts#L51) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 3 | `NEST-LOG-001` | [src/log-logger-throws.spec.ts:71](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/log-logger-throws.spec.ts#L71) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 4 | `NEST-LOG-001` | [src/metrics/metrics.contribution.spec.ts:292](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/metrics/metrics.contribution.spec.ts#L292) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 5 | `NEST-LOG-001` | [src/metrics/metrics.contribution.spec.ts:350](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/metrics/metrics.contribution.spec.ts#L350) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 6 | `NEST-LOG-001` | [src/metrics/metrics.contribution.spec.ts:378](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/metrics/metrics.contribution.spec.ts#L378) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 7 | `NEST-LOG-001` | [src/metrics/metrics.controller.spec.ts:389](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/metrics/metrics.controller.spec.ts#L389) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 8 | `NEST-LOG-001` | [src/metrics/metrics.controller.spec.ts:402](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/metrics/metrics.controller.spec.ts#L402) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 9 | `NEST-LOG-001` | [src/openapi/\_\_tests\_\_/bootstrap.harness.ts:75](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/openapi/__tests__/bootstrap.harness.ts#L75) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 10 | `NEST-LOG-001` | [src/openapi/openapi.bootstrap.listed.spec.ts:23](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/openapi/openapi.bootstrap.listed.spec.ts#L23) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 11 | `NEST-LOG-001` | [src/openapi/openapi.bootstrap.spec.ts:128](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/openapi/openapi.bootstrap.spec.ts#L128) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 12 | `NEST-LOG-001` | [src/openapi/openapi.logger-throws.spec.ts:36](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/openapi/openapi.logger-throws.spec.ts#L36) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 13 | `NEST-LOG-001` | [src/openapi/openapi.logger-throws.spec.ts:51](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/openapi/openapi.logger-throws.spec.ts#L51) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 14 | `NEST-LOG-001` | [src/openapi/openapi.logger-throws.spec.ts:59](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/openapi/openapi.logger-throws.spec.ts#L59) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 15 | `NEST-LOG-001` | [src/write-log.spec.ts:28](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/write-log.spec.ts#L28) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 16 | `NEST-LOG-001` | [src/write-log.spec.ts:31](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/write-log.spec.ts#L31) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 17 | `NEST-LOG-001` | [src/write-log.spec.ts:37](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/write-log.spec.ts#L37) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 18 | `NEST-LOG-001` | [test/e2e/route-catalogue.e2e-spec.ts:101](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/test/e2e/route-catalogue.e2e-spec.ts#L101) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 19 | `NEST-PIPE-001` | [src/body-depth/body-depth.integration.spec.ts:30](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/body-depth/body-depth.integration.spec.ts#L30) | Unresolved callable member transform |
| 20 | `NEST-REFLECTOR-001` | [src/handler-timeout/handler-timeout.interceptor.ts:144](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/handler-timeout/handler-timeout.interceptor.ts#L144) | Unresolved argument of @nestjs/core#Reflector |
| 21 | `NEST-REFLECTOR-002` | [src/handler-timeout/handler-timeout.interceptor.ts:142](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/handler-timeout/handler-timeout.interceptor.ts#L142) | Unresolved argument of @nestjs/core#Reflector |
| 22 | `NEST-REFLECTOR-002` | [src/idempotency/idempotency.interceptor.ts:68](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/idempotency/idempotency.interceptor.ts#L68) | Unresolved argument of @nestjs/core#Reflector |
| 23 | `NEST-TEST-002` | [test/e2e/capabilities.e2e-spec.ts:92](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/test/e2e/capabilities.e2e-spec.ts#L92) | Unresolved argument of @nestjs/testing#Test.createTestingModule |
| 24 | `NEST-VALIDATE-002` | [src/body-depth/body-depth.integration.spec.ts:30](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/body-depth/body-depth.integration.spec.ts#L30) | Unresolved argument of @nestjs/common#ValidationPipe |
| 25 | `SUPERTEST-001` | [src/openapi/openapi.bootstrap.spec.ts:344](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/openapi/openapi.bootstrap.spec.ts#L344) | Unresolved argument of supertest#default |
| 26 | `SUPERTEST-001` | [src/openapi/openapi.bootstrap.spec.ts:373](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/openapi/openapi.bootstrap.spec.ts#L373) | Unresolved argument of supertest#default |
| 27 | `SUPERTEST-001` | [src/openapi/openapi.bootstrap.spec.ts:394](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/openapi/openapi.bootstrap.spec.ts#L394) | Unresolved argument of supertest#default |
| 28 | `SUPERTEST-007` | [src/openapi/openapi.bootstrap.spec.ts:344](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/openapi/openapi.bootstrap.spec.ts#L344) | Unresolved argument of supertest#default |
| 29 | `SUPERTEST-007` | [src/openapi/openapi.bootstrap.spec.ts:373](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/openapi/openapi.bootstrap.spec.ts#L373) | Unresolved argument of supertest#default |
| 30 | `SUPERTEST-007` | [src/openapi/openapi.bootstrap.spec.ts:394](https://github.com/bymaxone/nest-core/blob/09bf43f9b42c2f9a4451c021adc3ec562813f86a/src/openapi/openapi.bootstrap.spec.ts#L394) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 1,210 | 6 | 0 |
| `@nestjs/testing` | 12.7.3 | 0 | 123 | 1 | 0 |
| `@nestjs/core` | 12.7.3 | 0 | 21 | 23 | 0 |
| `rxjs` | 7.8.2 | 0 | 31 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.3 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.10 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,387** | **30** | **0** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 4 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 9 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 3 | 0 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 18 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 4 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 123 | 1 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 3 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 20 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 8 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 291 | 3 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 513 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 291 | 3 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 114 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify`, `fastify` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@prometheus-io/client`, `@stryker-mutator/core`, `@stryker-mutator/jest-runner`, `@stryker-mutator/typescript-checker`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript/native`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import-x`, `eslint-plugin-prettier`, `eslint-plugin-security`, `globals`, `husky`, `jest`, `lint-staged`, `prettier`, `reflect-metadata`, `ts-jest`, `ts-node`, `tsup`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bymaxone/nest-core.git
cd nest-core
git checkout 09bf43f9b42c2f9a4451c021adc3ec562813f86a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
