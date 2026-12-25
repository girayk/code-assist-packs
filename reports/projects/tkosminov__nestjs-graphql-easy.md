# tkosminov/nestjs-graphql-easy

The scan reported no problems. 29 of the 105 checks stayed open.

| | |
|---|---|
| Project | [tkosminov/nestjs-graphql-easy](https://github.com/tkosminov/nestjs-graphql-easy), "A library for NestJS that implements a dataloader (including for polymorphic relation) for graphql, as well as automatic generation of arguments for filters, sorting and pagination, and their processi" |
| Commit | [`960e488`](https://github.com/tkosminov/nestjs-graphql-easy/tree/960e4888645bf9533b86aaedafc0fb744e3c2c4b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 66 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 105 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 55 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 21 | The rule does not concern this place or the installed version |
| **Total** | **105** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [tkosminov__nestjs-graphql-easy.csv](tkosminov__nestjs-graphql-easy.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 8 | Another function builds it. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-002` | [src/main.ts:13](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/main.ts#L13) | Unresolved lookup lifetime |
| 2 | `NEST-DI-003` | [src/main.ts:13](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/main.ts#L13) | Unresolved lookup lifetime |
| 3 | `NEST-DI-006` | [src/models/author/author.resolver.ts:13](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/models/author/author.resolver.ts#L13) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/models/author/author.resolver.ts:14](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/models/author/author.resolver.ts#L14) | Unsupported or implicit key |
| 5 | `NEST-GLOBAL-001` | [src/graphql/graphql.pubsub.ts:7](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/graphql/graphql.pubsub.ts#L7) | Unresolved shared token |
| 6 | `NEST-GLOBAL-002` | [src/graphql/graphql.pubsub.ts:7](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/graphql/graphql.pubsub.ts#L7) | Unresolved shared token |
| 7 | `NEST-GLOBAL-003` | [src/graphql/graphql.pubsub.ts:7](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/graphql/graphql.pubsub.ts#L7) | Unresolved shared token |
| 8 | `NEST-GQL-001` | [lib/store/graphql.ts:215](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/lib/store/graphql.ts#L215) | Cannot verify @nestjs/graphql#registerEnumType name |
| 9 | `NEST-GQL-006` | [src/graphql/graphql.module.ts:10](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/graphql/graphql.module.ts#L10) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRootAsync |
| 10 | `NEST-MOD-001` | [src/app.module.ts:10](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/app.module.ts#L10) | Unresolved import marker |
| 11 | `NEST-MOD-001` | [src/graphql/graphql.module.ts:10](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/graphql/graphql.module.ts#L10) | Unresolved import marker |
| 12 | `NEST-MOD-001` | [src/typeorm/typeorm.module.ts:13](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/typeorm/typeorm.module.ts#L13) | Unresolved import marker |
| 13 | `NEST-MOD-002` | [src/app.module.ts:10](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/app.module.ts#L10) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [src/graphql/graphql.module.ts:10](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/graphql/graphql.module.ts#L10) | Unresolved import marker |
| 15 | `NEST-MOD-002` | [src/typeorm/typeorm.module.ts:13](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/typeorm/typeorm.module.ts#L13) | Unresolved import marker |
| 16 | `NEST-MOD-003` | [src/app.module.ts:10](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/app.module.ts#L10) | Unresolved import marker |
| 17 | `NEST-MOD-003` | [src/graphql/graphql.module.ts:10](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/graphql/graphql.module.ts#L10) | Unresolved import marker |
| 18 | `NEST-MOD-003` | [src/typeorm/typeorm.module.ts:13](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/typeorm/typeorm.module.ts#L13) | Unresolved import marker |
| 19 | `NEST-MOD-004` | [src/app.module.ts:10](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/app.module.ts#L10) | Unresolved collection entry |
| 20 | `NEST-MOD-004` | [src/graphql/graphql.module.ts:10](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/graphql/graphql.module.ts#L10) | Unresolved collection entry |
| 21 | `NEST-MOD-004` | [src/typeorm/typeorm.module.ts:13](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/typeorm/typeorm.module.ts#L13) | Unresolved collection entry |
| 22 | `NEST-MOD-005` | [src/app.module.ts:10](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/app.module.ts#L10) | Unresolved collection entry |
| 23 | `NEST-MOD-005` | [src/graphql/graphql.module.ts:10](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/graphql/graphql.module.ts#L10) | Unresolved collection entry |
| 24 | `NEST-MOD-005` | [src/typeorm/typeorm.module.ts:13](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/typeorm/typeorm.module.ts#L13) | Unresolved collection entry |
| 25 | `NEST-MOD-008` | [src/graphql/graphql.pubsub.ts:12](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/graphql/graphql.pubsub.ts#L12) | Unresolved collection entry |
| 26 | `NEST-MOD-009` | [src/graphql/graphql.pubsub.ts:12](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/graphql/graphql.pubsub.ts#L12) | Unresolved local export token |
| 27 | `NEST-PIPE-002` | [src/main.ts:31](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/main.ts#L31) | Unresolved callable member transform |
| 28 | `NEST-PRV-001` | [src/graphql/graphql.pubsub.ts:7](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/graphql/graphql.pubsub.ts#L7) | Unresolved registration token |
| 29 | `TYPEORM-009` | [src/models/author/author.resolver.ts:64](https://github.com/tkosminov/nestjs-graphql-easy/blob/960e4888645bf9533b86aaedafc0fb744e3c2c4b/src/models/author/author.resolver.ts#L64) | Unresolved argument of typeorm#DataSource.getRepository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.4 | 0 | 50 | 26 | 3 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `@nestjs/graphql` | 14.0.1 | 0 | 2 | 2 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 4 |
| `typeorm` | 1.1.1 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 12.0.3 | 0 | 1 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.1 | 0 | 1 | 0 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.0.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **55** | **29** | **21** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 2 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 2 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 2 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 0 | 1 | 0 |
| [`NEST-GQL-002`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80) | 0 | 1 | 0 | 0 |
| [`NEST-GQL-003`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80) | 0 | 1 | 0 | 0 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 8 | 3 | 1 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 8 | 3 | 1 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 8 | 3 | 1 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 9 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 9 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 1 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 1 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `graphql` 16.14.2 (rules cover 17.x), `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `pg`, `rxjs`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@vitest/coverage-v8`, `body-parser`, `class-transformer`, `class-validator`, `dataloader`, `dotenv-flow`, `graphql-scalars`, `graphql-subscriptions`, `graphql-ws`, `nanoid`, `oxlint`, `prettier`, `reflect-metadata`, `source-map-support`, `tslib`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/tkosminov/nestjs-graphql-easy.git
cd nestjs-graphql-easy
git checkout 960e4888645bf9533b86aaedafc0fb744e3c2c4b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
