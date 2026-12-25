# apaguilar25/catalogo-muestras-planetarias

The scan reported no problems. 20 of the 47 checks stayed open.

| | |
|---|---|
| Project | [apaguilar25/catalogo-muestras-planetarias](https://github.com/apaguilar25/catalogo-muestras-planetarias), "Catalogo de muestras planetarias" |
| Commit | [`9478874`](https://github.com/apaguilar25/catalogo-muestras-planetarias/tree/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 22 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 47 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 26 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **47** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [apaguilar25__catalogo-muestras-planetarias.csv](apaguilar25__catalogo-muestras-planetarias.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-GQL-005` | [src/app.module.ts:19](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L19) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 2 | `NEST-INT-002` | [src/main.ts:28](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/main.ts#L28) | Unresolved callable member intercept |
| 3 | `NEST-LOG-001` | [src/samples/samples.service.spec.ts:42](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/samples/samples.service.spec.ts#L42) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 4 | `NEST-MOD-001` | [src/app.module.ts:12](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L12) | Unresolved import marker |
| 5 | `NEST-MOD-001` | [src/app.module.ts:14](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L14) | Unresolved import marker |
| 6 | `NEST-MOD-001` | [src/app.module.ts:19](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L19) | Unresolved import marker |
| 7 | `NEST-MOD-002` | [src/app.module.ts:12](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L12) | Unresolved import marker |
| 8 | `NEST-MOD-002` | [src/app.module.ts:14](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L14) | Unresolved import marker |
| 9 | `NEST-MOD-002` | [src/app.module.ts:19](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L19) | Unresolved import marker |
| 10 | `NEST-MOD-003` | [src/app.module.ts:12](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L12) | Unresolved import marker |
| 11 | `NEST-MOD-003` | [src/app.module.ts:14](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L14) | Unresolved import marker |
| 12 | `NEST-MOD-003` | [src/app.module.ts:19](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L19) | Unresolved import marker |
| 13 | `NEST-MOD-004` | [src/app.module.ts:12](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L12) | Unresolved collection entry |
| 14 | `NEST-MOD-004` | [src/app.module.ts:14](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L14) | Unresolved collection entry |
| 15 | `NEST-MOD-004` | [src/app.module.ts:19](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L19) | Unresolved collection entry |
| 16 | `NEST-MOD-005` | [src/app.module.ts:12](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L12) | Unresolved collection entry |
| 17 | `NEST-MOD-005` | [src/app.module.ts:14](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L14) | Unresolved collection entry |
| 18 | `NEST-MOD-005` | [src/app.module.ts:19](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L19) | Unresolved collection entry |
| 19 | `NEST-PIPE-002` | [src/main.ts:19](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/main.ts#L19) | Unresolved callable member transform |
| 20 | `NEST-STATIC-002` | [src/app.module.ts:14](https://github.com/apaguilar25/catalogo-muestras-planetarias/blob/9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0/src/app.module.ts#L14) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 18 | 18 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 3 | 1 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 12.6.3 | 0 | 1 | 0 | 0 |
| `@apollo/server` | 5.5.4 | 0 | 0 | 0 | 0 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **26** | **20** | **1** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 3 | 0 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 3 | 0 | 0 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 3 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.4 (rules cover 6.x), `graphql` 16.15.0 (rules cover 17.x).
- **No matching code.** The rules for `rxjs`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `class-transformer`, `class-validator`, `jest`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/apaguilar25/catalogo-muestras-planetarias.git
cd catalogo-muestras-planetarias
git checkout 9478874a2285f5f9c0e23c1b310f7f87ee2e0ae0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
