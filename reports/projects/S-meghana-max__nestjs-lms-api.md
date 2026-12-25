# S-meghana-max/nestjs-lms-api

The scan reported no problems. 44 of the 473 checks stayed open.

| | |
|---|---|
| Project | [S-meghana-max/nestjs-lms-api](https://github.com/S-meghana-max/nestjs-lms-api) |
| Commit | [`800ae9e`](https://github.com/S-meghana-max/nestjs-lms-api/tree/800ae9ee33be40fa3c9cd3d49f159991c96c888d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 59 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 473 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 427 | The code follows the rule |
| Open | 44 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **473** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [S-meghana-max__nestjs-lms-api.csv](S-meghana-max__nestjs-lms-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 24 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 12 | Another function builds it. |
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **44** | |

<details>
<summary>All 44 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/app.service.ts:6](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.service.ts#L6) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/categories/categories.service.ts:21](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/categories/categories.service.ts#L21) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/categories/categories.service.ts:24](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/categories/categories.service.ts#L24) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/courses/courses.service.ts:22](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/courses/courses.service.ts#L22) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/user/users.service.ts:21](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/user/users.service.ts#L21) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/user/users.service.ts:23](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/user/users.service.ts#L23) | Unsupported or implicit key |
| 7 | `NEST-MOD-001` | [src/app.module.ts:18](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L18) | Unresolved import marker |
| 8 | `NEST-MOD-001` | [src/app.module.ts:21](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L21) | Unresolved import marker |
| 9 | `NEST-MOD-001` | [src/app.module.ts:28](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L28) | Unresolved import marker |
| 10 | `NEST-MOD-001` | [src/categories/categories.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/categories/categories.module.ts#L9) | Unresolved import marker |
| 11 | `NEST-MOD-001` | [src/courses/courses.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/courses/courses.module.ts#L9) | Unresolved import marker |
| 12 | `NEST-MOD-001` | [src/user/users.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/user/users.module.ts#L9) | Unresolved import marker |
| 13 | `NEST-MOD-002` | [src/app.module.ts:18](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L18) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [src/app.module.ts:21](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L21) | Unresolved import marker |
| 15 | `NEST-MOD-002` | [src/app.module.ts:28](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L28) | Unresolved import marker |
| 16 | `NEST-MOD-002` | [src/categories/categories.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/categories/categories.module.ts#L9) | Unresolved import marker |
| 17 | `NEST-MOD-002` | [src/courses/courses.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/courses/courses.module.ts#L9) | Unresolved import marker |
| 18 | `NEST-MOD-002` | [src/user/users.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/user/users.module.ts#L9) | Unresolved import marker |
| 19 | `NEST-MOD-003` | [src/app.module.ts:18](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L18) | Unresolved import marker |
| 20 | `NEST-MOD-003` | [src/app.module.ts:21](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L21) | Unresolved import marker |
| 21 | `NEST-MOD-003` | [src/app.module.ts:28](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L28) | Unresolved import marker |
| 22 | `NEST-MOD-003` | [src/categories/categories.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/categories/categories.module.ts#L9) | Unresolved import marker |
| 23 | `NEST-MOD-003` | [src/courses/courses.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/courses/courses.module.ts#L9) | Unresolved import marker |
| 24 | `NEST-MOD-003` | [src/user/users.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/user/users.module.ts#L9) | Unresolved import marker |
| 25 | `NEST-MOD-004` | [src/app.module.ts:18](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L18) | Unresolved collection entry |
| 26 | `NEST-MOD-004` | [src/app.module.ts:21](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L21) | Unresolved collection entry |
| 27 | `NEST-MOD-004` | [src/app.module.ts:28](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L28) | Unresolved collection entry |
| 28 | `NEST-MOD-004` | [src/categories/categories.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/categories/categories.module.ts#L9) | Unresolved collection entry |
| 29 | `NEST-MOD-004` | [src/courses/courses.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/courses/courses.module.ts#L9) | Unresolved collection entry |
| 30 | `NEST-MOD-004` | [src/user/users.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/user/users.module.ts#L9) | Unresolved collection entry |
| 31 | `NEST-MOD-005` | [src/app.module.ts:18](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L18) | Unresolved collection entry |
| 32 | `NEST-MOD-005` | [src/app.module.ts:21](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L21) | Unresolved collection entry |
| 33 | `NEST-MOD-005` | [src/app.module.ts:28](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L28) | Unresolved collection entry |
| 34 | `NEST-MOD-005` | [src/categories/categories.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/categories/categories.module.ts#L9) | Unresolved collection entry |
| 35 | `NEST-MOD-005` | [src/courses/courses.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/courses/courses.module.ts#L9) | Unresolved collection entry |
| 36 | `NEST-MOD-005` | [src/user/users.module.ts:9](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/user/users.module.ts#L9) | Unresolved collection entry |
| 37 | `NEST-PIPE-002` | [src/main.ts:17](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/main.ts#L17) | Unresolved callable member transform |
| 38 | `NEST-STATIC-002` | [src/app.module.ts:18](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/app.module.ts#L18) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |
| 39 | `NEST-TEST-001` | [src/categories/categories.controller.spec.ts:14](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/categories/categories.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 40 | `NEST-TEST-001` | [src/categories/categories.controller.spec.ts:14](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/categories/categories.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 41 | `NEST-TEST-001` | [src/courses/courses.controller.spec.ts:15](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/courses/courses.controller.spec.ts#L15) | Unresolved lookup lifetime |
| 42 | `NEST-TEST-001` | [src/courses/courses.controller.spec.ts:15](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/courses/courses.controller.spec.ts#L15) | Unresolved lookup lifetime |
| 43 | `NEST-TEST-001` | [src/product/product.controller.spec.ts:12](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/product/product.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 44 | `NEST-TEST-001` | [src/product/product.controller.spec.ts:12](https://github.com/S-meghana-max/nestjs-lms-api/blob/800ae9ee33be40fa3c9cd3d49f159991c96c888d/src/product/product.controller.spec.ts#L12) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 329 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 65 | 37 | 1 |
| `@nestjs/testing` | 12.6.3 | 0 | 19 | 6 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 9 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `typeorm` | 1.1.4 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **427** | **44** | **2** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 5 | 6 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 11 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 3 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 8 | 6 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 11 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 57 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 155 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 57 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 60 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `pg`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/S-meghana-max/nestjs-lms-api.git
cd nestjs-lms-api
git checkout 800ae9ee33be40fa3c9cd3d49f159991c96c888d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
