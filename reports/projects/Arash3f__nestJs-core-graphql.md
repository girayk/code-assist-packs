# Arash3f/nestJs-core-graphql

The scan reported 2 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [Arash3f/nestJs-core-graphql](https://github.com/Arash3f/nestJs-core-graphql), "NestJs Core Graphql" |
| Commit | [`9361bb8`](https://github.com/Arash3f/nestJs-core-graphql/tree/9361bb8a43ae17d0ae822929e1e33708341d9e4a) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 87 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 229 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 181 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **229** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Arash3f__nestJs-core-graphql.csv](Arash3f__nestJs-core-graphql.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PG-006`, 2 places

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.22.0 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 8 | Another function builds it. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-002` | [src/app.setup.ts:15](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.setup.ts#L15) | Unresolved lookup lifetime |
| 2 | `NEST-DI-003` | [src/app.setup.ts:15](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.setup.ts#L15) | Unresolved lookup lifetime |
| 3 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:33](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/auth/auth.service.ts#L33) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/modules/config/env-config.service.ts:10](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/config/env-config.service.ts#L10) | Unsupported or implicit key |
| 5 | `NEST-GQL-006` | [src/app.module.ts:41](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.module.ts#L41) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRootAsync |
| 6 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:251](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/auth/auth.service.ts#L251) | Unresolved payload or options |
| 7 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:253](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/auth/auth.service.ts#L253) | Unresolved payload or options |
| 8 | `NEST-MOD-001` | [src/app.module.ts:29](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.module.ts#L29) | Unresolved import marker |
| 9 | `NEST-MOD-001` | [src/app.module.ts:41](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.module.ts#L41) | Unresolved import marker |
| 10 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:16](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 11 | `NEST-MOD-001` | [src/modules/config/env-config.module.ts:9](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/config/env-config.module.ts#L9) | Unresolved import marker |
| 12 | `NEST-MOD-002` | [src/app.module.ts:29](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.module.ts#L29) | Unresolved import marker |
| 13 | `NEST-MOD-002` | [src/app.module.ts:41](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.module.ts#L41) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:16](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 15 | `NEST-MOD-002` | [src/modules/config/env-config.module.ts:9](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/config/env-config.module.ts#L9) | Unresolved import marker |
| 16 | `NEST-MOD-003` | [src/app.module.ts:29](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.module.ts#L29) | Unresolved import marker |
| 17 | `NEST-MOD-003` | [src/app.module.ts:41](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.module.ts#L41) | Unresolved import marker |
| 18 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:16](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 19 | `NEST-MOD-003` | [src/modules/config/env-config.module.ts:9](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/config/env-config.module.ts#L9) | Unresolved import marker |
| 20 | `NEST-MOD-004` | [src/app.module.ts:29](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.module.ts#L29) | Unresolved collection entry |
| 21 | `NEST-MOD-004` | [src/app.module.ts:41](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.module.ts#L41) | Unresolved collection entry |
| 22 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:16](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/auth/auth.module.ts#L16) | Unresolved collection entry |
| 23 | `NEST-MOD-004` | [src/modules/config/env-config.module.ts:9](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/config/env-config.module.ts#L9) | Unresolved collection entry |
| 24 | `NEST-MOD-005` | [src/app.module.ts:29](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.module.ts#L29) | Unresolved collection entry |
| 25 | `NEST-MOD-005` | [src/app.module.ts:41](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/app.module.ts#L41) | Unresolved collection entry |
| 26 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:16](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/auth/auth.module.ts#L16) | Unresolved collection entry |
| 27 | `NEST-MOD-005` | [src/modules/config/env-config.module.ts:9](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/src/modules/config/env-config.module.ts#L9) | Unresolved collection entry |
| 28 | `PG-004` | [tests/e2e/helpers/test-database.ts:40](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/tests/e2e/helpers/test-database.ts#L40) | Unresolved condition argument of pg#Client |
| 29 | `PG-004` | [tests/e2e/helpers/test-database.ts:52](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/tests/e2e/helpers/test-database.ts#L52) | Unresolved condition argument of pg#Client |
| 30 | `PG-007` | [tests/e2e/helpers/test-database.ts:32](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/tests/e2e/helpers/test-database.ts#L32) | Unresolved argument of pg#escapeIdentifier |
| 31 | `PG-008` | [tests/e2e/helpers/test-database.ts:40](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/tests/e2e/helpers/test-database.ts#L40) | Cannot verify pg#Client text |
| 32 | `PG-008` | [tests/e2e/helpers/test-database.ts:52](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/tests/e2e/helpers/test-database.ts#L52) | Cannot verify pg#Client text |
| 33 | `PG-010` | [tests/e2e/helpers/test-database.ts:40](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/tests/e2e/helpers/test-database.ts#L40) | Unresolved condition argument of pg#Client |
| 34 | `PG-010` | [tests/e2e/helpers/test-database.ts:52](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/tests/e2e/helpers/test-database.ts#L52) | Unresolved condition argument of pg#Client |
| 35 | `PG-011` | [tests/e2e/helpers/test-database.ts:35](https://github.com/Arash3f/nestJs-core-graphql/blob/9361bb8a43ae17d0ae822929e1e33708341d9e4a/tests/e2e/helpers/test-database.ts#L35) | Cannot verify pg#Client sslnegotiation |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.3 | 0 | 143 | 24 | 0 |
| `pg` | 8.22.0 | 2 | 15 | 8 | 4 |
| `vitest` | 5.1.2 | 0 | 9 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 7 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 2 | 2 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 3 |
| `@nestjs/graphql` | 14.2.2 | 0 | 1 | 1 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@prisma/client` | 7.8.0 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.3 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.7.3 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.10 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **181** | **35** | **11** |

<details>
<summary>Results by rule (54 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 12 | 2 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 14 | 0 | 0 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 1 | 0 | 0 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 12 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 17 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 17 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 17 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 17 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 17 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 9 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 7 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 2 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 3 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 2 | 1 | 0 | 0 |
| [`PG-007`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/utils.js#L179-L181) | 0 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 0 | 0 | 1 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 3 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 1 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 7 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `graphql` 16.14.2 (rules cover 17.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/testing`, `fastify`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/fastify`, `@commitlint/cli`, `@nestjs/apollo`, `@nestjs/common`, `@prisma/adapter-pg`, `@swc/cli`, `@swc/core`, `@swc/helpers`, `@types/graphql-depth-limit`, `@types/node`, `@types/pg`, `@vitest/coverage-v8`, `argon2`, `chokidar`, `class-transformer`, `class-validator`, `clean-deep`, `commitizen`, `commitlint-config-gitmoji`, `cz-customizable`, `env-cmd`, `graphql-depth-limit`, `graphql-query-complexity`, `graphql-zeus`, `husky`, `lint-staged`, `oxlint`, `prettier`, `prisma`, `reflect-metadata`, `run-script-webpack-plugin`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tslib`, `typescript`, `unplugin-swc`, `uuid`, `webpack`, `webpack-node-externals`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Arash3f/nestJs-core-graphql.git
cd nestJs-core-graphql
git checkout 9361bb8a43ae17d0ae822929e1e33708341d9e4a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
