# DevAbdelrahmanSayed/rest-vs-graphql-nestjs

The scan reported no problems. 23 of the 222 checks stayed open.

| | |
|---|---|
| Project | [DevAbdelrahmanSayed/rest-vs-graphql-nestjs](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs), "REST vs GraphQL side by side in NestJS: caching, errors, versioning, N+1 and rate limiting" |
| Commit | [`c697824`](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/tree/c697824881b6f6bb32bad6504dd67b9a94c00782) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 24 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 222 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 197 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **222** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DevAbdelrahmanSayed__rest-vs-graphql-nestjs.csv](DevAbdelrahmanSayed__rest-vs-graphql-nestjs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-ASYNC-CONTEXT-001` | [src/common/request-context.ts:69](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/common/request-context.ts#L69) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 2 | `NEST-DI-006` | [src/catalog/catalog.service.ts:29](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/catalog/catalog.service.ts#L29) | unavailable value CACHE_MANAGER at src/catalog/catalog.service.ts:29 |
| 3 | `NEST-DI-006` | [src/catalog/graphql/complexity.plugin.ts:23](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/catalog/graphql/complexity.plugin.ts#L23) | Unsupported or implicit key |
| 4 | `NEST-DI-009` | [src/catalog/catalog.service.ts:29](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/catalog/catalog.service.ts#L29) | unavailable value CACHE_MANAGER at src/catalog/catalog.service.ts:29 |
| 5 | `NEST-GQL-006` | [src/app.module.ts:32](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L32) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRootAsync |
| 6 | `NEST-GUARD-001` | [src/catalog/rest/products.controller.ts:24](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/catalog/rest/products.controller.ts#L24) | Unresolved callable member canActivate |
| 7 | `NEST-GUARD-001` | [src/catalog/rest/products.controller.ts:63](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/catalog/rest/products.controller.ts#L63) | Unresolved callable member canActivate |
| 8 | `NEST-GUARD-001` | [src/catalog/rest/sellers.controller.ts:16](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/catalog/rest/sellers.controller.ts#L16) | Unresolved callable member canActivate |
| 9 | `NEST-MOD-001` | [src/app.module.ts:23](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L23) | Unresolved import marker |
| 10 | `NEST-MOD-001` | [src/app.module.ts:31](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L31) | Unresolved import marker |
| 11 | `NEST-MOD-001` | [src/app.module.ts:32](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L32) | Unresolved import marker |
| 12 | `NEST-MOD-002` | [src/app.module.ts:23](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L23) | Unresolved import marker |
| 13 | `NEST-MOD-002` | [src/app.module.ts:31](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L31) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [src/app.module.ts:32](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L32) | Unresolved import marker |
| 15 | `NEST-MOD-003` | [src/app.module.ts:23](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L23) | Unresolved import marker |
| 16 | `NEST-MOD-003` | [src/app.module.ts:31](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L31) | Unresolved import marker |
| 17 | `NEST-MOD-003` | [src/app.module.ts:32](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L32) | Unresolved import marker |
| 18 | `NEST-MOD-004` | [src/app.module.ts:23](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L23) | Unresolved collection entry |
| 19 | `NEST-MOD-004` | [src/app.module.ts:31](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L31) | Unresolved collection entry |
| 20 | `NEST-MOD-004` | [src/app.module.ts:32](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L32) | Unresolved collection entry |
| 21 | `NEST-MOD-005` | [src/app.module.ts:23](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L23) | Unresolved collection entry |
| 22 | `NEST-MOD-005` | [src/app.module.ts:31](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L31) | Unresolved collection entry |
| 23 | `NEST-MOD-005` | [src/app.module.ts:32](https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs/blob/c697824881b6f6bb32bad6504dd67b9a94c00782/src/app.module.ts#L32) | Unresolved collection entry |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 150 | 0 | 0 |
| `@nestjs/core` | 12.3.2 | 0 | 41 | 22 | 0 |
| `@nestjs/graphql` | 14.1.0 | 0 | 3 | 1 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 2 |
| `@nestjs/cache-manager` | 12.0.2 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 1 | 0 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **197** | **23** | **2** |

<details>
<summary>Results by rule (26 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 1 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 6 | 2 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 7 | 1 | 0 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 3 | 0 | 0 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 3 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 24 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 68 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 24 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 34 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `graphql` 16.14.2 (rules cover 17.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/throttler`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/cache-control-types`, `@as-integrations/express5`, `@keyv/redis`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/graphql-depth-limit`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `cache-manager`, `class-transformer`, `class-validator`, `dataloader`, `graphql-depth-limit`, `graphql-query-complexity`, `keyv`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DevAbdelrahmanSayed/rest-vs-graphql-nestjs.git
cd rest-vs-graphql-nestjs
git checkout c697824881b6f6bb32bad6504dd67b9a94c00782
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
