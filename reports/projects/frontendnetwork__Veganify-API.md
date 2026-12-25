# frontendnetwork/Veganify-API

The scan reported no problems. 49 of the 154 checks stayed open.

| | |
|---|---|
| Project | [frontendnetwork/Veganify-API](https://github.com/frontendnetwork/Veganify-API), "Veganify API" |
| Commit | [`09661c6`](https://github.com/frontendnetwork/Veganify-API/tree/09661c620b89d7645f380b555f9390658f03ffc2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 43 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 154 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 100 | The code follows the rule |
| Open | 49 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **154** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [frontendnetwork__Veganify-API.csv](frontendnetwork__Veganify-API.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 32 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 11 | Another function builds it. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **49** | |

<details>
<summary>All 49 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-002` | [src/main.ts:12](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/main.ts#L12) | Unresolved lookup lifetime |
| 2 | `NEST-DI-003` | [src/main.ts:12](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/main.ts#L12) | Unresolved lookup lifetime |
| 3 | `NEST-DI-006` | [src/app.module.ts:50](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L50) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/config/redis.config.ts:16](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/config/redis.config.ts#L16) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/grades/grades.controller.ts:19](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/grades/grades.controller.ts#L19) | Unresolved registration path declaration:src/grades/grades.service.ts#GradesService |
| 6 | `NEST-DI-006` | [src/health/health.controller.ts:10](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/health/health.controller.ts#L10) | Unresolved registration path declaration:src/health/health.service.ts#HealthService |
| 7 | `NEST-DI-006` | [src/health/health.service.ts:16](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/health/health.service.ts#L16) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/health/health.service.ts:30](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/health/health.service.ts#L30) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/health/health.service.ts:31](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/health/health.service.ts#L31) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/ingredients/shared/services/translation.service.ts:19](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/ingredients/shared/services/translation.service.ts#L19) | Unresolved registration path declaration:src/config/cache.service.ts#CacheService |
| 11 | `NEST-DI-006` | [src/ingredients/v0/ingredients.controller.ts:28](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/ingredients/v0/ingredients.controller.ts#L28) | Unresolved registration path declaration:src/ingredients/shared/services/translation.service.ts#TranslationService |
| 12 | `NEST-DI-006` | [src/ingredients/v1/ingredients.controller.ts:30](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/ingredients/v1/ingredients.controller.ts#L30) | Unresolved registration path declaration:src/ingredients/shared/services/translation.service.ts#TranslationService |
| 13 | `NEST-DI-006` | [src/product/product.controller.ts:16](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/product/product.controller.ts#L16) | Unresolved registration path declaration:src/product/product.service.ts#ProductService |
| 14 | `NEST-DI-006` | [src/product/product.service.ts:42](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/product/product.service.ts#L42) | Unresolved registration path declaration:src/config/cache.service.ts#CacheService |
| 15 | `NEST-GLOBAL-001` | [src/app.module.ts:47](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L47) | Unresolved shared token |
| 16 | `NEST-GLOBAL-002` | [src/app.module.ts:47](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L47) | Unresolved shared token |
| 17 | `NEST-GLOBAL-003` | [src/app.module.ts:47](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L47) | Unresolved shared token |
| 18 | `NEST-HEALTH-006` | [src/health/health.service.ts:23](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/health/health.service.ts#L23) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 19 | `NEST-MOD-001` | [src/app.module.ts:37](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L37) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [src/app.module.ts:38](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L38) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [src/app.module.ts:43](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L43) | Unresolved import marker |
| 22 | `NEST-MOD-001` | [src/config/redis.module.ts:10](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/config/redis.module.ts#L10) | Unresolved import marker |
| 23 | `NEST-MOD-001` | [src/health/health.module.ts:11](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/health/health.module.ts#L11) | Unresolved import marker |
| 24 | `NEST-MOD-002` | [src/app.module.ts:37](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L37) | Unresolved import marker |
| 25 | `NEST-MOD-002` | [src/app.module.ts:38](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L38) | Unresolved import marker |
| 26 | `NEST-MOD-002` | [src/app.module.ts:43](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L43) | Unresolved import marker |
| 27 | `NEST-MOD-002` | [src/config/redis.module.ts:10](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/config/redis.module.ts#L10) | Unresolved import marker |
| 28 | `NEST-MOD-002` | [src/health/health.module.ts:11](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/health/health.module.ts#L11) | Unresolved import marker |
| 29 | `NEST-MOD-003` | [src/app.module.ts:37](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L37) | Unresolved import marker |
| 30 | `NEST-MOD-003` | [src/app.module.ts:38](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L38) | Unresolved import marker |
| 31 | `NEST-MOD-003` | [src/app.module.ts:43](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L43) | Unresolved import marker |
| 32 | `NEST-MOD-003` | [src/config/redis.module.ts:10](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/config/redis.module.ts#L10) | Unresolved import marker |
| 33 | `NEST-MOD-003` | [src/health/health.module.ts:11](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/health/health.module.ts#L11) | Unresolved import marker |
| 34 | `NEST-MOD-004` | [src/app.module.ts:37](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L37) | Unresolved collection entry |
| 35 | `NEST-MOD-004` | [src/app.module.ts:38](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L38) | Unresolved collection entry |
| 36 | `NEST-MOD-004` | [src/app.module.ts:43](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L43) | Unresolved collection entry |
| 37 | `NEST-MOD-004` | [src/config/redis.module.ts:10](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/config/redis.module.ts#L10) | Unresolved collection entry |
| 38 | `NEST-MOD-004` | [src/health/health.module.ts:11](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/health/health.module.ts#L11) | Unresolved collection entry |
| 39 | `NEST-MOD-005` | [src/app.module.ts:37](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L37) | Unresolved collection entry |
| 40 | `NEST-MOD-005` | [src/app.module.ts:38](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L38) | Unresolved collection entry |
| 41 | `NEST-MOD-005` | [src/app.module.ts:43](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L43) | Unresolved collection entry |
| 42 | `NEST-MOD-005` | [src/config/redis.module.ts:10](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/config/redis.module.ts#L10) | Unresolved collection entry |
| 43 | `NEST-MOD-005` | [src/health/health.module.ts:11](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/health/health.module.ts#L11) | Unresolved collection entry |
| 44 | `NEST-MOD-006` | [src/app.module.ts:47](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L47) | Unresolved collection entry |
| 45 | `NEST-PRV-001` | [src/app.module.ts:47](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/app.module.ts#L47) | Unresolved registration token |
| 46 | `NEST-TEST-001` | [src/errors.controller.spec.ts:17](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/errors.controller.spec.ts#L17) | Unresolved lookup lifetime |
| 47 | `NEST-TEST-001` | [src/errors.controller.spec.ts:17](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/errors.controller.spec.ts#L17) | Unresolved lookup lifetime |
| 48 | `NEST-TEST-001` | [src/peta/tests/peta.controller.spec.ts:19](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/peta/tests/peta.controller.spec.ts#L19) | Unresolved lookup lifetime |
| 49 | `NEST-TEST-001` | [src/peta/tests/peta.controller.spec.ts:19](https://github.com/frontendnetwork/Veganify-API/blob/09661c620b89d7645f380b555f9390658f03ffc2/src/peta/tests/peta.controller.spec.ts#L19) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.3.3 | 0 | 85 | 44 | 0 |
| `@nestjs/testing` | 12.7.2 | 0 | 11 | 4 | 0 |
| `redis` | 6.4.0 | 0 | 1 | 0 | 4 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 1 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 0 | 0 | 0 |
| `express` | 5.3.0 | 0 | 0 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **100** | **49** | **5** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 10 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 8 | 12 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 20 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 5 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 5 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 5 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 5 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 5 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 9 | 1 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 10 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 3 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 2 | 4 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 9 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 1 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/axios`, `@nestjs/cli`, `express`, `pino`, `rxjs` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `axios`, so their rules did not run.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@types/bun`, `@types/express`, `@types/ini`, `@types/jsdom`, `cheerio`, `concurrently`, `deepl`, `husky`, `iconv-lite`, `ini`, `js-yaml`, `jsdom`, `nestjs-pino`, `oxlint`, `pino-http`, `qs`, `reflect-metadata`, `typescript`, `ultracite`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/frontendnetwork/Veganify-API.git
cd Veganify-API
git checkout 09661c620b89d7645f380b555f9390658f03ffc2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
