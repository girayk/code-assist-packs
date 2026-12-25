# CatsMiaow/nestjs-project-structure

The scan reported no problems. 18 of the 89 checks stayed open.

| | |
|---|---|
| Project | [CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure), "Node.js framework NestJS project structure" |
| Commit | [`1a75480`](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 119 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 89 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 62 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **89** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CatsMiaow__nestjs-project-structure.csv](CatsMiaow__nestjs-project-structure.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-GQL-006` | [src/gql/gql.module.ts:17](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/gql/gql.module.ts#L17) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRootAsync |
| 2 | `NEST-INT-002` | [src/app.ts:25](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/app.ts#L25) | Unproven argument context |
| 3 | `NEST-JWT-001` | [src/auth/auth.service.ts:51](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/auth/auth.service.ts#L51) | Unresolved payload or options |
| 4 | `NEST-JWT-001` | [src/auth/auth.service.ts:71](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/auth/auth.service.ts#L71) | Unresolved payload or options |
| 5 | `NEST-PASSPORT-001` | [src/auth/strategies/jwt-verify.strategy.ts:9](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/auth/strategies/jwt-verify.strategy.ts#L9) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 6 | `NEST-PASSPORT-001` | [src/auth/strategies/jwt.strategy.ts:9](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/auth/strategies/jwt.strategy.ts#L9) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 7 | `NEST-PASSPORT-001` | [src/auth/strategies/local.strategy.ts:9](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/auth/strategies/local.strategy.ts#L9) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 8 | `NEST-REFLECTOR-001` | [src/common/guards/roles.guard.ts:11](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/common/guards/roles.guard.ts#L11) | Unresolved argument of @nestjs/core#Reflector |
| 9 | `NEST-REFLECTOR-002` | [src/auth/guards/authenticated.guard.ts:12](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/auth/guards/authenticated.guard.ts#L12) | Unresolved argument of @nestjs/core#Reflector |
| 10 | `NEST-REFLECTOR-002` | [src/debug/debug.explorer.ts:31](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/debug/debug.explorer.ts#L31) | Unresolved argument of @nestjs/core#Reflector |
| 11 | `NEST-REFLECTOR-002` | [src/debug/debug.explorer.ts:52](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/debug/debug.explorer.ts#L52) | Unresolved argument of @nestjs/core#Reflector |
| 12 | `NEST-REFLECTOR-002` | [src/debug/debug.explorer.ts:53](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/debug/debug.explorer.ts#L53) | Unresolved argument of @nestjs/core#Reflector |
| 13 | `NEST-REFLECTOR-002` | [src/debug/debug.explorer.ts:65](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/debug/debug.explorer.ts#L65) | Unresolved argument of @nestjs/core#Reflector |
| 14 | `NEST-STATIC-002` | [src/app.module.ts:39](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/app.module.ts#L39) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |
| 15 | `NEST-VALIDATE-002` | [src/app.module.ts:73](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/app.module.ts#L73) | Unresolved argument of @nestjs/common#ValidationPipe |
| 16 | `TYPEORM-009` | [src/gql/providers/simple.service.ts:52](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/gql/providers/simple.service.ts#L52) | Unresolved argument of typeorm#Repository |
| 17 | `TYPEORM-009` | [src/sample/providers/crud.service.ts:23](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/sample/providers/crud.service.ts#L23) | Unresolved argument of typeorm#Repository |
| 18 | `TYPEORM-009` | [src/sample/providers/crud.service.ts:27](https://github.com/CatsMiaow/nestjs-project-structure/blob/1a75480c6ffd0dbe9ba0562ed9f2367070125c24/src/sample/providers/crud.service.ts#L27) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.2 | 0 | 20 | 0 | 0 |
| `@nestjs/core` | 12.1.1 | 0 | 8 | 8 | 3 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 10 | 0 | 2 |
| `@nestjs/testing` | 12.1.1 | 0 | 8 | 0 | 0 |
| `@nestjs/jwt` | 12.0.2 | 0 | 3 | 2 | 1 |
| `typeorm` | 1.1.1 | 0 | 2 | 3 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 3 | 0 |
| `supertest` | 7.3.0 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 1 | 0 | 1 |
| `passport` | 0.7.0 | 0 | 2 | 0 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `@nestjs/graphql` | 14.0.3 | 0 | 0 | 1 | 0 |
| `@nestjs/serve-static` | 12.0.0 | 0 | 0 | 1 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 1 |
| `mysql2` | 3.24.4 | 0 | 1 | 0 | 0 |
| `@nestjs/axios` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| `pino` | 10.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **62** | **18** | **9** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 3 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 7 | 0 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 0 | 1 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 3 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 5 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 8 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 2 | 0 | 2 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 3 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 18 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `graphql` 16.14.2 (rules cover 17.x).
- **No matching code.** The rules for `@nestjs/axios`, `@nestjs/terminus`, `axios`, `pino`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@compodoc/compodoc`, `@eslint/js`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@types/compression`, `@types/express`, `@types/express-session`, `@types/node`, `@types/passport`, `@types/passport-jwt`, `@types/passport-local`, `@types/prompts`, `@types/supertest`, `@vitest/coverage-v8`, `@vitest/eslint-plugin`, `class-transformer`, `class-validator`, `compression`, `esbuild`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-prettier`, `eslint-plugin-sonarjs`, `eslint-plugin-unicorn`, `express-session`, `nanoid`, `neostandard`, `nestjs-pino`, `passport-jwt`, `passport-local`, `pino-http`, `pino-pretty`, `prettier`, `prompts`, `reflect-metadata`, `rimraf`, `typeorm-model-generator`, `typescript`, `typescript-eslint`, `vite-node`, `vitest-mock-extended`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CatsMiaow/nestjs-project-structure.git
cd nestjs-project-structure
git checkout 1a75480c6ffd0dbe9ba0562ed9f2367070125c24
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
