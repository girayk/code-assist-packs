# iamolegga/nestjs-pino

The scan reported no problems. 34 of the 94 checks stayed open.

| | |
|---|---|
| Project | [iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino), "Pino logger for NestJS" |
| Commit | [`454a759`](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 49 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 94 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 56 | The code follows the rule |
| Open | 34 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **94** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [iamolegga__nestjs-pino.csv](iamolegga__nestjs-pino.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 7 | Another function builds it. |
| **Total** | **34** | |

<details>
<summary>All 34 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-ASYNC-CONTEXT-001` | [src/LoggerModule.ts:325](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L325) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 2 | `NEST-ASYNC-CONTEXT-001` | [src/PinoLogger.ts:189](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/PinoLogger.ts#L189) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 3 | `NEST-CIRC-002` | [src/LoggerModule.ts:76](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L76) | Unresolved factory cycle in open module |
| 4 | `NEST-CIRC-003` | [src/LoggerModule.ts:76](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L76) | Unresolved factory cycle in open module |
| 5 | `NEST-DI-006` | [src/Logger.ts:11](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/Logger.ts#L11) | Unresolved registration path declaration:src/PinoLogger.ts#PinoLogger |
| 6 | `NEST-DI-006` | [src/Logger.ts:12](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/Logger.ts#L12) | Unresolved registration path string:pino-params |
| 7 | `NEST-DI-006` | [src/LoggerModule.ts:131](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L131) | Unresolved registration path string:pino-params |
| 8 | `NEST-DI-006` | [src/LoggerModule.ts:132](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L132) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/LoggerModule.ts:133](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L133) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/LoggerModule.ts:247](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L247) | Unresolved registration path string:pino-params |
| 11 | `NEST-DI-006` | [src/NativeLogger.ts:134](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/NativeLogger.ts#L134) | Unresolved registration path declaration:src/PinoLogger.ts#PinoLogger |
| 12 | `NEST-DI-006` | [src/NativeLogger.ts:135](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/NativeLogger.ts#L135) | Unresolved registration path string:pino-params |
| 13 | `NEST-FILTER-001` | [\_\_tests\_\_/microservice.spec.ts:83](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/__tests__/microservice.spec.ts#L83) | Unproven argument context |
| 14 | `NEST-GLOBAL-001` | [src/InjectPinoLogger.ts:26](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/InjectPinoLogger.ts#L26) | Unresolved shared token |
| 15 | `NEST-GLOBAL-001` | [src/LoggerModule.ts:74](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L74) | Unresolved shared token |
| 16 | `NEST-GLOBAL-002` | [src/InjectPinoLogger.ts:26](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/InjectPinoLogger.ts#L26) | Unresolved shared token |
| 17 | `NEST-GLOBAL-002` | [src/LoggerModule.ts:74](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L74) | Unresolved shared token |
| 18 | `NEST-GLOBAL-003` | [src/InjectPinoLogger.ts:26](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/InjectPinoLogger.ts#L26) | Unresolved shared token |
| 19 | `NEST-GLOBAL-003` | [src/LoggerModule.ts:74](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L74) | Unresolved shared token |
| 20 | `NEST-MOD-006` | [src/InjectPinoLogger.ts:26](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/InjectPinoLogger.ts#L26) | Unresolved collection entry |
| 21 | `NEST-MOD-006` | [src/LoggerModule.ts:74](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L74) | Unresolved collection entry |
| 22 | `NEST-MOD-007` | [example/app.module.ts:12](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/example/app.module.ts#L12) | Unresolved collection entry |
| 23 | `NEST-MOD-008` | [src/InjectPinoLogger.ts:26](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/InjectPinoLogger.ts#L26) | Unresolved collection entry |
| 24 | `NEST-MOD-008` | [src/LoggerModule.ts:82](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L82) | Unresolved collection entry |
| 25 | `NEST-MOD-009` | [src/InjectPinoLogger.ts:26](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/InjectPinoLogger.ts#L26) | Unresolved local export token |
| 26 | `NEST-MOD-009` | [src/LoggerModule.ts:82](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L82) | Unresolved local export token |
| 27 | `NEST-PRV-001` | [src/InjectPinoLogger.ts:26](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/InjectPinoLogger.ts#L26) | Unresolved registration token |
| 28 | `NEST-PRV-001` | [src/LoggerModule.ts:74](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/src/LoggerModule.ts#L74) | Unresolved registration token |
| 29 | `PINO-001` | [\_\_tests\_\_/use-existing.spec.ts:87](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/__tests__/use-existing.spec.ts#L87) | Cannot verify pino#default prettyPrint |
| 30 | `PINO-002` | [\_\_tests\_\_/use-existing.spec.ts:87](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/__tests__/use-existing.spec.ts#L87) | Cannot verify pino#default customLevels |
| 31 | `PINO-007` | [\_\_tests\_\_/use-existing.spec.ts:87](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/__tests__/use-existing.spec.ts#L87) | Cannot verify pino#default transport.targets |
| 32 | `PINO-009` | [\_\_tests\_\_/use-existing.spec.ts:87](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/__tests__/use-existing.spec.ts#L87) | Cannot verify pino#default mixin |
| 33 | `PINO-010` | [\_\_tests\_\_/use-existing.spec.ts:87](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/__tests__/use-existing.spec.ts#L87) | Cannot verify pino#default levelComparison |
| 34 | `PINO-011` | [\_\_tests\_\_/use-existing.spec.ts:87](https://github.com/iamolegga/nestjs-pino/blob/454a759449384e841eb262f59b6826d890e04b59/__tests__/use-existing.spec.ts#L87) | Cannot verify pino#default redact.paths |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.5.1 | 0 | 29 | 28 | 3 |
| `rxjs` | 7.8.2 | 0 | 19 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 6 | 1 |
| `supertest` | 7.3.2 | 0 | 6 | 0 | 0 |
| `@nestjs/testing` | 12.5.1 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.1 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.5.1 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.5.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **56** | **34** | **4** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 1 | 2 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 8 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 8 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 7 | 2 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 6 | 2 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 2 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 1 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 1 | 0 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 1 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 1 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 1 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 16 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/microservices`, `@nestjs/platform-fastify` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@nestjs/common`, `@nestjs/platform-express`, `@swc/core`, `@types/express`, `@types/memorystream`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `memorystream`, `pino-http`, `reflect-metadata`, `rimraf`, `typescript`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/iamolegga/nestjs-pino.git
cd nestjs-pino
git checkout 454a759449384e841eb262f59b6826d890e04b59
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
