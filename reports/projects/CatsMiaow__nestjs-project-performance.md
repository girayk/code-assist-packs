# CatsMiaow/nestjs-project-performance

The scan reported no problems. 10 of the 40 checks stayed open.

| | |
|---|---|
| Project | [CatsMiaow/nestjs-project-performance](https://github.com/CatsMiaow/nestjs-project-performance), "Node.js framework NestJS project for performance" |
| Commit | [`cbaa90e`](https://github.com/CatsMiaow/nestjs-project-performance/tree/cbaa90e378aae45619fe9ac665315b5f2d9a4ca8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 49 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 40 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 29 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **40** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CatsMiaow__nestjs-project-performance.csv](CatsMiaow__nestjs-project-performance.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-008` | [bin/entities.ts:36](https://github.com/CatsMiaow/nestjs-project-performance/blob/cbaa90e378aae45619fe9ac665315b5f2d9a4ca8/bin/entities.ts#L36) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 2 | `MIKRO-008` | [bin/synchronize.ts:30](https://github.com/CatsMiaow/nestjs-project-performance/blob/cbaa90e378aae45619fe9ac665315b5f2d9a4ca8/bin/synchronize.ts#L30) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 3 | `MIKRO-009` | [bin/entities.ts:36](https://github.com/CatsMiaow/nestjs-project-performance/blob/cbaa90e378aae45619fe9ac665315b5f2d9a4ca8/bin/entities.ts#L36) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 4 | `MIKRO-009` | [bin/synchronize.ts:30](https://github.com/CatsMiaow/nestjs-project-performance/blob/cbaa90e378aae45619fe9ac665315b5f2d9a4ca8/bin/synchronize.ts#L30) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 5 | `NEST-INT-002` | [src/app.ts:28](https://github.com/CatsMiaow/nestjs-project-performance/blob/cbaa90e378aae45619fe9ac665315b5f2d9a4ca8/src/app.ts#L28) | Unproven argument context |
| 6 | `NEST-JWT-001` | [src/auth/auth.service.ts:29](https://github.com/CatsMiaow/nestjs-project-performance/blob/cbaa90e378aae45619fe9ac665315b5f2d9a4ca8/src/auth/auth.service.ts#L29) | Unresolved payload or options |
| 7 | `NEST-PASSPORT-001` | [src/auth/strategies/jwt.strategy.ts:8](https://github.com/CatsMiaow/nestjs-project-performance/blob/cbaa90e378aae45619fe9ac665315b5f2d9a4ca8/src/auth/strategies/jwt.strategy.ts#L8) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 8 | `NEST-PASSPORT-001` | [src/auth/strategies/local.strategy.ts:9](https://github.com/CatsMiaow/nestjs-project-performance/blob/cbaa90e378aae45619fe9ac665315b5f2d9a4ca8/src/auth/strategies/local.strategy.ts#L9) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 9 | `NEST-STATIC-002` | [src/app.module.ts:27](https://github.com/CatsMiaow/nestjs-project-performance/blob/cbaa90e378aae45619fe9ac665315b5f2d9a4ca8/src/app.module.ts#L27) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |
| 10 | `NEST-VALIDATE-002` | [src/app.module.ts:56](https://github.com/CatsMiaow/nestjs-project-performance/blob/cbaa90e378aae45619fe9ac665315b5f2d9a4ca8/src/app.module.ts#L56) | Unresolved argument of @nestjs/common#ValidationPipe |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@mikro-orm/core` | 7.2.5 | 0 | 3 | 4 | 0 |
| `vitest` | 5.0.5 | 0 | 7 | 0 | 0 |
| `@nestjs/core` | 12.2.0 | 0 | 3 | 2 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `@nestjs/jwt` | 12.0.3 | 0 | 2 | 1 | 0 |
| `@nestjs/testing` | 12.2.0 | 0 | 3 | 0 | 0 |
| `supertest` | 7.3.1 | 0 | 3 | 0 | 0 |
| `@mikro-orm/nestjs` | 7.1.0 | 0 | 2 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 2 | 0 |
| `@nestjs/swagger` | 12.0.4 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.10 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.0.0 | 0 | 0 | 1 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.2.0 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.7 | 0 | 0 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **29** | **10** | **1** |

<details>
<summary>Results by rule (26 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-001`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) | 0 | 2 | 0 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-008`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L556-L560) | 0 | 0 | 2 | 0 |
| [`MIKRO-009`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 2 | 0 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MIKRO-002`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L83-L119) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 6 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/terminus`, `fastify`, `pino`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/compress`, `@fastify/cookie`, `@fastify/helmet`, `@fastify/passport`, `@fastify/session`, `@fastify/static`, `@inquirer/prompts`, `@mikro-orm/cli`, `@mikro-orm/decorators`, `@mikro-orm/entity-generator`, `@mikro-orm/mysql`, `@nestjs/common`, `@swc-node/register`, `@swc/cli`, `@swc/core`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/supertest`, `class-transformer`, `class-validator`, `nestjs-pino`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `passport-jwt`, `passport-local`, `pino-http`, `pino-pretty`, `reflect-metadata`, `typescript`, `vitest-mock-extended`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CatsMiaow/nestjs-project-performance.git
cd nestjs-project-performance
git checkout cbaa90e378aae45619fe9ac665315b5f2d9a4ca8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
