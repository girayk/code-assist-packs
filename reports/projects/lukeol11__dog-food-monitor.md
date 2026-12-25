# lukeol11/dog-food-monitor

The scan reported no problems. 45 of the 722 checks stayed open.

| | |
|---|---|
| Project | [lukeol11/dog-food-monitor](https://github.com/lukeol11/dog-food-monitor) |
| Commit | [`833a042`](https://github.com/lukeol11/dog-food-monitor/tree/833a042255d5973f2b91133902aa8a53165dbed1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 118 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 722 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 633 | The code follows the rule |
| Open | 45 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 44 | The rule does not concern this place or the installed version |
| **Total** | **722** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lukeol11__dog-food-monitor.csv](lukeol11__dog-food-monitor.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 22 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 10 | Another function builds it. |
| **Total** | **45** | |

<details>
<summary>All 45 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [server/src/api-clients/open-weather-map/open-weather-map-api-client.service.ts:25](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/api-clients/open-weather-map/open-weather-map-api-client.service.ts#L25) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [server/src/api-clients/tractive/tractive-api-client.service.ts:88](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/api-clients/tractive/tractive-api-client.service.ts#L88) | unavailable value CACHE_MANAGER at server/src/api-clients/tractive/tractive-api-client.service.ts:88 |
| 3 | `NEST-DI-006` | [server/src/api-clients/tractive/tractive-http.ts:75](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/api-clients/tractive/tractive-http.ts#L75) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [server/src/auth/auth.guard.ts:34](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/auth/auth.guard.ts#L34) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [server/src/auth/auth.guard.ts:35](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/auth/auth.guard.ts#L35) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [server/src/auth/firebase-auth.service.ts:10](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/auth/firebase-auth.service.ts#L10) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [server/src/crypto/encryption.service.ts:14](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/crypto/encryption.service.ts#L14) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [server/src/health/firebase.health.ts:9](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/health/firebase.health.ts#L9) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [server/src/health/health.controller.ts:12](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/health/health.controller.ts#L12) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [server/src/health/health.controller.ts:15](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/health/health.controller.ts#L15) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [server/src/health/tractive.health.ts:7](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/health/tractive.health.ts#L7) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [server/src/pets/pets.service.ts:32](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/pets/pets.service.ts#L32) | unavailable value CACHE_MANAGER at server/src/pets/pets.service.ts:32 |
| 13 | `NEST-DI-006` | [server/src/prisma/prisma.service.ts:11](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/prisma/prisma.service.ts#L11) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [server/src/weather/weather.service.ts:23](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/weather/weather.service.ts#L23) | unavailable value CACHE_MANAGER at server/src/weather/weather.service.ts:23 |
| 15 | `NEST-DI-009` | [server/src/api-clients/tractive/tractive-api-client.service.ts:88](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/api-clients/tractive/tractive-api-client.service.ts#L88) | unavailable value CACHE_MANAGER at server/src/api-clients/tractive/tractive-api-client.service.ts:88 |
| 16 | `NEST-DI-009` | [server/src/pets/pets.service.ts:32](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/pets/pets.service.ts#L32) | unavailable value CACHE_MANAGER at server/src/pets/pets.service.ts:32 |
| 17 | `NEST-DI-009` | [server/src/weather/weather.service.ts:23](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/weather/weather.service.ts#L23) | unavailable value CACHE_MANAGER at server/src/weather/weather.service.ts:23 |
| 18 | `NEST-MOD-001` | [server/src/api-clients/api-clients.module.ts:13](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/api-clients/api-clients.module.ts#L13) | Unresolved import marker |
| 19 | `NEST-MOD-001` | [server/src/app.module.ts:17](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/app.module.ts#L17) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [server/src/app.module.ts:18](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/app.module.ts#L18) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [server/src/health/health.module.ts:8](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/health/health.module.ts#L8) | Unresolved import marker |
| 22 | `NEST-MOD-002` | [server/src/api-clients/api-clients.module.ts:13](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/api-clients/api-clients.module.ts#L13) | Unresolved import marker |
| 23 | `NEST-MOD-002` | [server/src/app.module.ts:17](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/app.module.ts#L17) | Unresolved import marker |
| 24 | `NEST-MOD-002` | [server/src/app.module.ts:18](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/app.module.ts#L18) | Unresolved import marker |
| 25 | `NEST-MOD-002` | [server/src/health/health.module.ts:8](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/health/health.module.ts#L8) | Unresolved import marker |
| 26 | `NEST-MOD-003` | [server/src/api-clients/api-clients.module.ts:13](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/api-clients/api-clients.module.ts#L13) | Unresolved import marker |
| 27 | `NEST-MOD-003` | [server/src/app.module.ts:17](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/app.module.ts#L17) | Unresolved import marker |
| 28 | `NEST-MOD-003` | [server/src/app.module.ts:18](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/app.module.ts#L18) | Unresolved import marker |
| 29 | `NEST-MOD-003` | [server/src/health/health.module.ts:8](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/health/health.module.ts#L8) | Unresolved import marker |
| 30 | `NEST-MOD-004` | [server/src/api-clients/api-clients.module.ts:13](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/api-clients/api-clients.module.ts#L13) | Unresolved collection entry |
| 31 | `NEST-MOD-004` | [server/src/app.module.ts:17](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/app.module.ts#L17) | Unresolved collection entry |
| 32 | `NEST-MOD-004` | [server/src/app.module.ts:18](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/app.module.ts#L18) | Unresolved collection entry |
| 33 | `NEST-MOD-004` | [server/src/health/health.module.ts:8](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/health/health.module.ts#L8) | Unresolved collection entry |
| 34 | `NEST-MOD-005` | [server/src/api-clients/api-clients.module.ts:13](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/api-clients/api-clients.module.ts#L13) | Unresolved collection entry |
| 35 | `NEST-MOD-005` | [server/src/app.module.ts:17](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/app.module.ts#L17) | Unresolved collection entry |
| 36 | `NEST-MOD-005` | [server/src/app.module.ts:18](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/app.module.ts#L18) | Unresolved collection entry |
| 37 | `NEST-MOD-005` | [server/src/health/health.module.ts:8](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/health/health.module.ts#L8) | Unresolved collection entry |
| 38 | `NEST-MOD-008` | [server/src/api-clients/api-clients.module.ts:22](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/api-clients/api-clients.module.ts#L22) | Unresolved collection entry |
| 39 | `NEST-MOD-009` | [server/src/api-clients/api-clients.module.ts:22](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/api-clients/api-clients.module.ts#L22) | Unresolved local export token |
| 40 | `NEST-REFLECTOR-001` | [server/src/auth/auth.guard.ts:53](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/auth/auth.guard.ts#L53) | Unresolved argument of @nestjs/core#Reflector |
| 41 | `NEST-REFLECTOR-001` | [server/src/auth/auth.guard.ts:68](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/auth/auth.guard.ts#L68) | A condition decides whether @nestjs/core#Reflector runs |
| 42 | `NEST-VALIDATE-002` | [server/src/app.module.ts:31](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/server/src/app.module.ts#L31) | Unresolved argument of @nestjs/common#ValidationPipe |
| 43 | `VUE-005` | [client/src/main.ts:13](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/client/src/main.ts#L13) | Unresolved argument of vue#createApp |
| 44 | `VUE-007` | [client/src/main.ts:15](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/client/src/main.ts#L15) | Unresolved argument of vue#createApp |
| 45 | `VUE-007` | [client/src/main.ts:16](https://github.com/lukeol11/dog-food-monitor/blob/833a042255d5973f2b91133902aa8a53165dbed1/client/src/main.ts#L16) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 401 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 212 | 42 | 3 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 40 |
| `@nestjs/testing` | 12.6.3 | 0 | 9 | 0 | 0 |
| `vue` | 3.5.47 | 0 | 4 | 3 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/terminus` | 12.2.0 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `vite` | 8.4.1 | 0 | 1 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **633** | **45** | **44** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 6 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 33 | 14 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 44 | 3 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 0 | 0 |
| [`NEST-HEALTH-005`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/http/fetch.health.ts#L134-L138) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 18 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 18 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 18 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 18 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 18 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 21 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 6 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/parse-enum.pipe.ts#L43-L51) | 0 | 1 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 9 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 72 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 173 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 72 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 84 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 18 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 2 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 15 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 2 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 2 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/cache-manager`, `@nestjs/schedule`, `@prisma/client`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 51 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cspell/eslint-plugin`, `@hey-api/openapi-ts`, `@hey-api/vite-plugin`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@tsconfig/node24`, `@types/express`, `@types/jsdom`, `@types/node`, `@types/supertest`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `@vitest/eslint-plugin`, `@vue/eslint-config-typescript`, `@vue/test-utils`, `@vue/tsconfig`, `cache-manager`, `chart.js`, `class-transformer`, `class-validator`, `dayjs`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-oxlint`, `eslint-plugin-vue`, `firebase`, `firebase-admin`, `husky`, `jsdom`, `keyv`, `leaflet`, `lint-staged`, `npm-run-all2`, `openweather-api-node`, `oxlint`, `oxlint-tsgolint`, `pinia`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `typescript`, `typescript-eslint`, `vite-plugin-vue-devtools`, `vue-chartjs`, `vue-eslint-parser`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lukeol11/dog-food-monitor.git
cd dog-food-monitor
git checkout 833a042255d5973f2b91133902aa8a53165dbed1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
