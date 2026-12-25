# hodfords-solutions/nestjs-api-gateway

The scan reported no problems. 18 of the 52 checks stayed open.

| | |
|---|---|
| Project | [hodfords-solutions/nestjs-api-gateway](https://github.com/hodfords-solutions/nestjs-api-gateway), "The API Gateway houses the source code and documentation for the API Gateway - a powerful and versatile solution for managing and deploying APIs within a distributed and microservices-oriented archite" |
| Commit | [`07d56aa`](https://github.com/hodfords-solutions/nestjs-api-gateway/tree/07d56aabb91bb84c340c604fbd4efef1127fca72) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 100 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 52 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 21 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **52** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [hodfords-solutions__nestjs-api-gateway.csv](hodfords-solutions__nestjs-api-gateway.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-AXIOS-003` | [libs/api-gateway/restful/services/open-api.service.ts:48](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/libs/api-gateway/restful/services/open-api.service.ts#L48) | Unresolved argument of @nestjs/axios#HttpService |
| 2 | `NEST-AXIOS-003` | [libs/api-gateway/restful/services/open-api.service.ts:188](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/libs/api-gateway/restful/services/open-api.service.ts#L188) | Unresolved argument of @nestjs/axios#HttpService |
| 3 | `NEST-DI-006` | [src/app.controller.ts:10](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.controller.ts#L10) | Unresolved registration path declaration:libs/api-gateway/restful/services/open-api.service.ts#OpenApiService |
| 4 | `NEST-MOD-001` | [src/app.module.ts:14](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L14) | Unresolved import marker |
| 5 | `NEST-MOD-001` | [src/app.module.ts:15](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L15) | Unresolved import marker |
| 6 | `NEST-MOD-001` | [src/app.module.ts:16](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L16) | Unresolved import marker |
| 7 | `NEST-MOD-002` | [src/app.module.ts:14](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L14) | Unresolved import marker |
| 8 | `NEST-MOD-002` | [src/app.module.ts:15](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L15) | Unresolved import marker |
| 9 | `NEST-MOD-002` | [src/app.module.ts:16](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L16) | Unresolved import marker |
| 10 | `NEST-MOD-003` | [src/app.module.ts:14](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L14) | Unresolved import marker |
| 11 | `NEST-MOD-003` | [src/app.module.ts:15](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L15) | Unresolved import marker |
| 12 | `NEST-MOD-003` | [src/app.module.ts:16](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L16) | Unresolved import marker |
| 13 | `NEST-MOD-004` | [src/app.module.ts:14](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L14) | Unresolved collection entry |
| 14 | `NEST-MOD-004` | [src/app.module.ts:15](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L15) | Unresolved collection entry |
| 15 | `NEST-MOD-004` | [src/app.module.ts:16](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L16) | Unresolved collection entry |
| 16 | `NEST-MOD-005` | [src/app.module.ts:14](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L14) | Unresolved collection entry |
| 17 | `NEST-MOD-005` | [src/app.module.ts:15](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L15) | Unresolved collection entry |
| 18 | `NEST-MOD-005` | [src/app.module.ts:16](https://github.com/hodfords-solutions/nestjs-api-gateway/blob/07d56aabb91bb84c340c604fbd4efef1127fca72/src/app.module.ts#L16) | Unresolved collection entry |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.3 | 0 | 8 | 16 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 9 |
| `ioredis` | 6.0.0 | 0 | 4 | 0 | 3 |
| `@nestjs/testing` | 12.1.3 | 0 | 4 | 0 | 0 |
| `@nestjs/axios` | 12.0.1 | 0 | 0 | 2 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 1 | 0 | 1 |
| `rxjs` | 7.8.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `express` | 5.2.1 | 0 | 1 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **21** | **18** | **13** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 0 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 0 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 1 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 2 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 3 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 4 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/cache-manager`, `@nestjs/schedule`, `axios` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/swagger`, so their rules did not run.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hodfords/nestjs-eslint-config`, `@hodfords/nestjs-prettier-config`, `@keyv/redis`, `@modelcontextprotocol/sdk`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-trace-otlp-grpc`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/resources`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@swc/core`, `@types/express`, `@types/http-proxy`, `@types/node`, `camelcase-keys`, `dotenv`, `es-toolkit`, `eslint`, `hbs`, `path-to-regexp`, `prettier`, `reflect-metadata`, `rimraf`, `source-map-support`, `ts-loader`, `typescript`, `undici`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hodfords-solutions/nestjs-api-gateway.git
cd nestjs-api-gateway
git checkout 07d56aabb91bb84c340c604fbd4efef1127fca72
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
