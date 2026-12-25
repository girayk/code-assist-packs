# protokol/nestjs-template

The scan reported no problems. 22 of the 138 checks stayed open.

| | |
|---|---|
| Project | [protokol/nestjs-template](https://github.com/protokol/nestjs-template), "Protokol Template for Nestjs Framework" |
| Commit | [`76e74c8`](https://github.com/protokol/nestjs-template/tree/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 34 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 138 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 110 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **138** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [protokol__nestjs-template.csv](protokol__nestjs-template.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-002` | [src/main.ts:11](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/main.ts#L11) | Unresolved lookup lifetime |
| 2 | `NEST-DI-003` | [src/main.ts:11](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/main.ts#L11) | Unresolved lookup lifetime |
| 3 | `NEST-DI-006` | [src/notes/notes.service.ts:11](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/notes/notes.service.ts#L11) | Unsupported or implicit key |
| 4 | `NEST-MOD-001` | [src/app.module.ts:14](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/app.module.ts#L14) | Unresolved import marker |
| 5 | `NEST-MOD-001` | [src/app.module.ts:19](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/app.module.ts#L19) | Unresolved import marker |
| 6 | `NEST-MOD-001` | [src/notes/notes.module.ts:9](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/notes/notes.module.ts#L9) | Unresolved import marker |
| 7 | `NEST-MOD-002` | [src/app.module.ts:14](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/app.module.ts#L14) | Unresolved import marker |
| 8 | `NEST-MOD-002` | [src/app.module.ts:19](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/app.module.ts#L19) | Unresolved import marker |
| 9 | `NEST-MOD-002` | [src/notes/notes.module.ts:9](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/notes/notes.module.ts#L9) | Unresolved import marker |
| 10 | `NEST-MOD-003` | [src/app.module.ts:14](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/app.module.ts#L14) | Unresolved import marker |
| 11 | `NEST-MOD-003` | [src/app.module.ts:19](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/app.module.ts#L19) | Unresolved import marker |
| 12 | `NEST-MOD-003` | [src/notes/notes.module.ts:9](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/notes/notes.module.ts#L9) | Unresolved import marker |
| 13 | `NEST-MOD-004` | [src/app.module.ts:14](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/app.module.ts#L14) | Unresolved collection entry |
| 14 | `NEST-MOD-004` | [src/app.module.ts:19](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/app.module.ts#L19) | Unresolved collection entry |
| 15 | `NEST-MOD-004` | [src/notes/notes.module.ts:9](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/notes/notes.module.ts#L9) | Unresolved collection entry |
| 16 | `NEST-MOD-005` | [src/app.module.ts:14](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/app.module.ts#L14) | Unresolved collection entry |
| 17 | `NEST-MOD-005` | [src/app.module.ts:19](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/app.module.ts#L19) | Unresolved collection entry |
| 18 | `NEST-MOD-005` | [src/notes/notes.module.ts:9](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/notes/notes.module.ts#L9) | Unresolved collection entry |
| 19 | `NEST-PIPE-002` | [src/main.ts:21](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/src/main.ts#L21) | Unproven argument context |
| 20 | `NEST-TEST-001` | [\_\_tests\_\_/unit/app.controller.test.ts:19](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/__tests__/unit/app.controller.test.ts#L19) | Unresolved lookup lifetime |
| 21 | `NEST-TEST-001` | [\_\_tests\_\_/unit/app.controller.test.ts:19](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/__tests__/unit/app.controller.test.ts#L19) | Unresolved lookup lifetime |
| 22 | `SUPERTEST-007` | [\_\_tests\_\_/e2e/notes.e2e-spec.ts:69](https://github.com/protokol/nestjs-template/blob/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08/__tests__/e2e/notes.e2e-spec.ts#L69) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 69 | 1 | 0 |
| `@nestjs/core` | 12.0.1 | 0 | 26 | 19 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 5 | 2 | 0 |
| `@nestjs/typeorm` | 12.0.1 | 0 | 6 | 0 | 0 |
| `typeorm` | 0.3.31 | 0 | 0 | 0 | 5 |
| `@nestjs/config` | 12.0.0 | 0 | 2 | 0 | 1 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **110** | **22** | **6** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 2 | 1 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 5 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 12 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 31 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 11 | 1 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 14 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 0 | 0 | 1 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 0 | 1 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 0 | 2 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `typeorm` 0.3.31 (rules cover 1.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/jest`, `@types/node`, `@types/pg`, `@types/supertest`, `class-transformer`, `class-validator`, `cross-env`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jest`, `eslint-plugin-simple-import-sort`, `husky`, `jest`, `lint-staged`, `prettier`, `reflect-metadata`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/protokol/nestjs-template.git
cd nestjs-template
git checkout 76e74c878a05a11b8bb6acc3e9aaf0e183abfe08
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
