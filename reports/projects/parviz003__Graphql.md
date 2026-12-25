# parviz003/Graphql

The scan reported no problems. 1 of the 51 checks stayed open.

| | |
|---|---|
| Project | [parviz003/Graphql](https://github.com/parviz003/Graphql) |
| Commit | [`1886453`](https://github.com/parviz003/Graphql/tree/18864530faae1f3bebfebb7e0400cff5b9e741ce) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 23 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 51 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 47 | The rule does not concern this place or the installed version |
| **Total** | **51** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [parviz003__Graphql.csv](parviz003__Graphql.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-GQL-005` | [src/app.module.ts:16](https://github.com/parviz003/Graphql/blob/18864530faae1f3bebfebb7e0400cff5b9e741ce/src/app.module.ts#L16) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.2.7 | 0 | 0 | 0 | 46 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `@nestjs/graphql` | 14.0.3 | 0 | 0 | 1 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 11.2.7 | 0 | 0 | 0 | 0 |
| `@prisma/client` | 7.10.0 | 0 | 0 | 0 | 0 |
| `graphql` | 17.0.2 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3** | **1** | **47** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 4 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 4 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/core` 11.2.7 (rules cover 12.x), `@nestjs/testing` 11.2.7 (rules cover 12.x).
- **No matching code.** The rules for `@prisma/client`, `graphql`, `rxjs`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@eslint/eslintrc`, `@eslint/js`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `jest`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/parviz003/Graphql.git
cd Graphql
git checkout 18864530faae1f3bebfebb7e0400cff5b9e741ce
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
