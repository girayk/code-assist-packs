# JJWayne119/taller-3-muestras-planetarias

The scan reported no problems. 30 of the 106 checks stayed open.

| | |
|---|---|
| Project | [JJWayne119/taller-3-muestras-planetarias](https://github.com/JJWayne119/taller-3-muestras-planetarias) |
| Commit | [`f93e89e`](https://github.com/JJWayne119/taller-3-muestras-planetarias/tree/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 17 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 106 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 74 | The code follows the rule |
| Open | 30 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **106** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JJWayne119__taller-3-muestras-planetarias.csv](JJWayne119__taller-3-muestras-planetarias.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A configuration value cannot be read | 16 | For example, a function builds the configuration. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 4 | Another function builds it. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **30** | |

<details>
<summary>All 30 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-GQL-005` | [src/app.module.ts:22](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/app.module.ts#L22) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 2 | `NEST-INT-002` | [src/main.ts:24](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/main.ts#L24) | Unresolved callable member intercept |
| 3 | `NEST-MOD-001` | [src/app.module.ts:17](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/app.module.ts#L17) | Unresolved import marker |
| 4 | `NEST-MOD-001` | [src/app.module.ts:22](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/app.module.ts#L22) | Unresolved import marker |
| 5 | `NEST-MOD-002` | [src/app.module.ts:17](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/app.module.ts#L17) | Unresolved import marker |
| 6 | `NEST-MOD-002` | [src/app.module.ts:22](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/app.module.ts#L22) | Unresolved import marker |
| 7 | `NEST-MOD-003` | [src/app.module.ts:17](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/app.module.ts#L17) | Unresolved import marker |
| 8 | `NEST-MOD-003` | [src/app.module.ts:22](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/app.module.ts#L22) | Unresolved import marker |
| 9 | `NEST-MOD-004` | [src/app.module.ts:17](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/app.module.ts#L17) | Unresolved collection entry |
| 10 | `NEST-MOD-004` | [src/app.module.ts:22](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/app.module.ts#L22) | Unresolved collection entry |
| 11 | `NEST-MOD-005` | [src/app.module.ts:17](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/app.module.ts#L17) | Unresolved collection entry |
| 12 | `NEST-MOD-005` | [src/app.module.ts:22](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/app.module.ts#L22) | Unresolved collection entry |
| 13 | `NEST-PIPE-002` | [src/main.ts:17](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/main.ts#L17) | Unresolved callable member transform |
| 14 | `NEST-RESP-001` | [src/samples/samples.controller.ts:28](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L28) | Unresolved application route settings |
| 15 | `NEST-RESP-001` | [src/samples/samples.controller.ts:38](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L38) | Unresolved application route settings |
| 16 | `NEST-RESP-001` | [src/samples/samples.controller.ts:60](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L60) | Unresolved application route settings |
| 17 | `NEST-RESP-001` | [src/samples/samples.controller.ts:73](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L73) | Unresolved application route settings |
| 18 | `NEST-RESP-002` | [src/samples/samples.controller.ts:28](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L28) | Unresolved application route settings |
| 19 | `NEST-RESP-002` | [src/samples/samples.controller.ts:38](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L38) | Unresolved application route settings |
| 20 | `NEST-RESP-002` | [src/samples/samples.controller.ts:60](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L60) | Unresolved application route settings |
| 21 | `NEST-RESP-002` | [src/samples/samples.controller.ts:73](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L73) | Unresolved application route settings |
| 22 | `NEST-ROUTE-001` | [src/samples/samples.controller.ts:28](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L28) | Unresolved application route settings |
| 23 | `NEST-ROUTE-001` | [src/samples/samples.controller.ts:38](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L38) | Unresolved application route settings |
| 24 | `NEST-ROUTE-001` | [src/samples/samples.controller.ts:60](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L60) | Unresolved application route settings |
| 25 | `NEST-ROUTE-001` | [src/samples/samples.controller.ts:73](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L73) | Unresolved application route settings |
| 26 | `NEST-ROUTE-002` | [src/samples/samples.controller.ts:28](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L28) | Unresolved application route settings |
| 27 | `NEST-ROUTE-002` | [src/samples/samples.controller.ts:38](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L38) | Unresolved application route settings |
| 28 | `NEST-ROUTE-002` | [src/samples/samples.controller.ts:60](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L60) | Unresolved application route settings |
| 29 | `NEST-ROUTE-002` | [src/samples/samples.controller.ts:73](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/samples/samples.controller.ts#L73) | Unresolved application route settings |
| 30 | `NEST-STATIC-002` | [src/app.module.ts:17](https://github.com/JJWayne119/taller-3-muestras-planetarias/blob/f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe/src/app.module.ts#L17) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 52 | 0 | 0 |
| `@nestjs/core` | 12.7.0 | 0 | 16 | 28 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 3 | 1 | 0 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 1 | 0 | 0 |
| `@apollo/server` | 5.5.4 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.3 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **74** | **30** | **2** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 2 | 0 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 2 | 0 | 0 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 3 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 4 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 4 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 4 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 4 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 26 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 9 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.4 (rules cover 6.x), `graphql` 16.15.0 (rules cover 17.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JJWayne119/taller-3-muestras-planetarias.git
cd taller-3-muestras-planetarias
git checkout f93e89ea9d0eb2698bfd0d6628dd218dd45bcbbe
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
