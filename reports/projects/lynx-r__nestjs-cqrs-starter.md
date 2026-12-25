# lynx-r/nestjs-cqrs-starter

The scan reported no problems. 35 of the 106 checks stayed open.

| | |
|---|---|
| Project | [lynx-r/nestjs-cqrs-starter](https://github.com/lynx-r/nestjs-cqrs-starter) |
| Commit | [`423efaa`](https://github.com/lynx-r/nestjs-cqrs-starter/tree/423efaa2c39976fe305fc4ba4b976695a150f327) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 42 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 106 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 67 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **106** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lynx-r__nestjs-cqrs-starter.csv](lynx-r__nestjs-cqrs-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 8 | Another function builds it. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CQRS-004` | [src/polls/presenters/http/polls.controller.ts:30](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/polls/presenters/http/polls.controller.ts#L30) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 2 | `NEST-CQRS-005` | [src/polls/presenters/graphql/polls.resolver.ts:20](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/polls/presenters/graphql/polls.resolver.ts#L20) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 3 | `NEST-CQRS-005` | [src/polls/presenters/http/polls.controller.ts:38](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/polls/presenters/http/polls.controller.ts#L38) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 4 | `NEST-DI-002` | [src/main.ts:24](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/main.ts#L24) | Unresolved lookup lifetime |
| 5 | `NEST-DI-003` | [src/main.ts:24](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/main.ts#L24) | Unresolved lookup lifetime |
| 6 | `NEST-DI-006` | [src/infrastructure/config/env-config.service.ts:7](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/infrastructure/config/env-config.service.ts#L7) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/polls/application/commands/handlers/cast-vote.handler.ts:11](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/polls/application/commands/handlers/cast-vote.handler.ts#L11) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/polls/presenters/graphql/polls.resolver.ts:11](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/polls/presenters/graphql/polls.resolver.ts#L11) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/polls/presenters/graphql/polls.resolver.ts:12](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/polls/presenters/graphql/polls.resolver.ts#L12) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/polls/presenters/http/polls.controller.ts:19](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/polls/presenters/http/polls.controller.ts#L19) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/polls/presenters/http/polls.controller.ts:20](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/polls/presenters/http/polls.controller.ts#L20) | Unsupported or implicit key |
| 12 | `NEST-GQL-006` | [src/presentation/graphql/graphql.module.ts:12](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/presentation/graphql/graphql.module.ts#L12) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRootAsync |
| 13 | `NEST-MOD-001` | [src/app.module.ts:24](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/app.module.ts#L24) | Unresolved import marker |
| 14 | `NEST-MOD-001` | [src/app.module.ts:39](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/app.module.ts#L39) | Unresolved import marker |
| 15 | `NEST-MOD-001` | [src/infrastructure/config/env-config.module.ts:9](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/infrastructure/config/env-config.module.ts#L9) | Unresolved import marker |
| 16 | `NEST-MOD-001` | [src/presentation/graphql/graphql.module.ts:12](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/presentation/graphql/graphql.module.ts#L12) | Unresolved import marker |
| 17 | `NEST-MOD-002` | [src/app.module.ts:24](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/app.module.ts#L24) | Unresolved import marker |
| 18 | `NEST-MOD-002` | [src/app.module.ts:39](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/app.module.ts#L39) | Unresolved import marker |
| 19 | `NEST-MOD-002` | [src/infrastructure/config/env-config.module.ts:9](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/infrastructure/config/env-config.module.ts#L9) | Unresolved import marker |
| 20 | `NEST-MOD-002` | [src/presentation/graphql/graphql.module.ts:12](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/presentation/graphql/graphql.module.ts#L12) | Unresolved import marker |
| 21 | `NEST-MOD-003` | [src/app.module.ts:24](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/app.module.ts#L24) | Unresolved import marker |
| 22 | `NEST-MOD-003` | [src/app.module.ts:39](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/app.module.ts#L39) | Unresolved import marker |
| 23 | `NEST-MOD-003` | [src/infrastructure/config/env-config.module.ts:9](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/infrastructure/config/env-config.module.ts#L9) | Unresolved import marker |
| 24 | `NEST-MOD-003` | [src/presentation/graphql/graphql.module.ts:12](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/presentation/graphql/graphql.module.ts#L12) | Unresolved import marker |
| 25 | `NEST-MOD-004` | [src/app.module.ts:24](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/app.module.ts#L24) | Unresolved collection entry |
| 26 | `NEST-MOD-004` | [src/app.module.ts:39](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/app.module.ts#L39) | Unresolved collection entry |
| 27 | `NEST-MOD-004` | [src/infrastructure/config/env-config.module.ts:9](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/infrastructure/config/env-config.module.ts#L9) | Unresolved collection entry |
| 28 | `NEST-MOD-004` | [src/presentation/graphql/graphql.module.ts:12](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/presentation/graphql/graphql.module.ts#L12) | Unresolved collection entry |
| 29 | `NEST-MOD-005` | [src/app.module.ts:24](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/app.module.ts#L24) | Unresolved collection entry |
| 30 | `NEST-MOD-005` | [src/app.module.ts:39](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/app.module.ts#L39) | Unresolved collection entry |
| 31 | `NEST-MOD-005` | [src/infrastructure/config/env-config.module.ts:9](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/infrastructure/config/env-config.module.ts#L9) | Unresolved collection entry |
| 32 | `NEST-MOD-005` | [src/presentation/graphql/graphql.module.ts:12](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/presentation/graphql/graphql.module.ts#L12) | Unresolved collection entry |
| 33 | `NEST-SERIALIZE-001` | [src/main.ts:93](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/main.ts#L93) | Unresolved argument of @nestjs/common#ClassSerializerInterceptor |
| 34 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 35 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/lynx-r/nestjs-cqrs-starter/blob/423efaa2c39976fe305fc4ba4b976695a150f327/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.1 | 0 | 50 | 29 | 0 |
| `supertest` | 7.3.1 | 0 | 7 | 0 | 0 |
| `@nestjs/cqrs` | 12.1.0 | 0 | 2 | 3 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 2 | 2 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 0 | 1 |
| `@nestjs/throttler` | 6.7.1 | 0 | 2 | 0 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `@nestjs/graphql` | 14.0.3 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 0 | 0 | 1 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **67** | **35** | **4** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 2 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 1 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 2 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 6 | 6 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 12 | 0 | 0 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 9 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 0 | 0 |
| [`NEST-SERIALIZE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/serializer/class-serializer.interceptor.ts) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `graphql` 16.14.2 (rules cover 17.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `oxlint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lynx-r/nestjs-cqrs-starter.git
cd nestjs-cqrs-starter
git checkout 423efaa2c39976fe305fc4ba4b976695a150f327
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
