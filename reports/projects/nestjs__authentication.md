# nestjs/authentication

The scan reported no problems. 25 of the 2,922 checks stayed open.

| | |
|---|---|
| Project | [nestjs/authentication](https://github.com/nestjs/authentication), "Authentication for NestJS: sign-in with passwords, Google and magic links, server-side sessions, JWT bearer tokens, two-factor and API keys." |
| Commit | [`52b2d7c`](https://github.com/nestjs/authentication/tree/52b2d7c55094270417921f2edf455c96f110a575) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 196 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,922 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,870 | The code follows the rule |
| Open | 25 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 27 | The rule does not concern this place or the installed version |
| **Total** | **2,922** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nestjs__authentication.csv](nestjs__authentication.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 22 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **25** | |

<details>
<summary>All 25 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-ASYNC-CONTEXT-001` | [lib/context/authentication-scope.service.ts:27](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/lib/context/authentication-scope.service.ts#L27) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 2 | `NEST-ASYNC-CONTEXT-001` | [lib/context/authentication-scope.service.ts:54](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/lib/context/authentication-scope.service.ts#L54) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 3 | `NEST-GQL-005` | [tests/api-keys.e2e.spec.ts:190](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/api-keys.e2e.spec.ts#L190) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 4 | `NEST-GQL-005` | [tests/authorization-graphql-ws.e2e.spec.ts:82](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-graphql-ws.e2e.spec.ts#L82) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 5 | `NEST-GQL-005` | [tests/authorization-transports.integration.spec.ts:90](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-transports.integration.spec.ts#L90) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 6 | `NEST-GQL-005` | [tests/graphql.e2e.spec.ts:52](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/graphql.e2e.spec.ts#L52) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 7 | `NEST-GQL-005` | [tests/graphql.e2e.spec.ts:71](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/graphql.e2e.spec.ts#L71) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 8 | `NEST-GQL-005` | [tests/graphql.integration.spec.ts:120](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/graphql.integration.spec.ts#L120) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 9 | `NEST-GUARD-001` | [tests/authorization-tutorial.integration.spec.ts:228](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-tutorial.integration.spec.ts#L228) | Unproven argument context |
| 10 | `NEST-GUARD-001` | [tests/authorization-tutorial.integration.spec.ts:236](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-tutorial.integration.spec.ts#L236) | Unproven argument context |
| 11 | `NEST-REFLECTOR-002` | [lib/guards/authentication.guard.ts:129](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/lib/guards/authentication.guard.ts#L129) | Unresolved argument of @nestjs/core#Reflector |
| 12 | `NEST-REFLECTOR-002` | [lib/guards/authentication.guard.ts:130](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/lib/guards/authentication.guard.ts#L130) | Unresolved argument of @nestjs/core#Reflector |
| 13 | `NEST-WS-003` | [tests/authorization-transports.integration.spec.ts:174](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-transports.integration.spec.ts#L174) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 14 | `NEST-WS-003` | [tests/authorization-transports.integration.spec.ts:180](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-transports.integration.spec.ts#L180) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 15 | `NEST-WS-003` | [tests/authorization-transports.integration.spec.ts:187](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-transports.integration.spec.ts#L187) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 16 | `NEST-WS-004` | [tests/authorization-transports.integration.spec.ts:163](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-transports.integration.spec.ts#L163) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 17 | `NEST-WS-005` | [tests/authorization-transports.integration.spec.ts:163](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-transports.integration.spec.ts#L163) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 18 | `NEST-WS-006` | [tests/authorization-transports.integration.spec.ts:174](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-transports.integration.spec.ts#L174) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 19 | `NEST-WS-006` | [tests/authorization-transports.integration.spec.ts:180](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-transports.integration.spec.ts#L180) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 20 | `NEST-WS-006` | [tests/authorization-transports.integration.spec.ts:187](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-transports.integration.spec.ts#L187) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 21 | `RXJS-008` | [lib/interceptors/authentication-scope.interceptor.ts:34](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/lib/interceptors/authentication-scope.interceptor.ts#L34) | A condition decides whether rxjs#throwError runs |
| 22 | `SUPERTEST-007` | [tests/authorization-tutorial.integration.spec.ts:52](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-tutorial.integration.spec.ts#L52) | A condition decides whether supertest#default runs |
| 23 | `SUPERTEST-007` | [tests/authorization-tutorial.integration.spec.ts:252](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-tutorial.integration.spec.ts#L252) | Unresolved argument of supertest#default |
| 24 | `SUPERTEST-009` | [tests/authorization-tutorial.integration.spec.ts:52](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-tutorial.integration.spec.ts#L52) | A condition decides whether supertest#default runs |
| 25 | `SUPERTEST-009` | [tests/authorization-tutorial.integration.spec.ts:252](https://github.com/nestjs/authentication/blob/52b2d7c55094270417921f2edf455c96f110a575/tests/authorization-tutorial.integration.spec.ts#L252) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 2,734 | 4 | 0 |
| `@nestjs/websockets` | 12.7.4 | 0 | 38 | 8 | 0 |
| `@nestjs/core` | 12.7.4 | 0 | 6 | 6 | 25 |
| `vitest` | 5.1.2 | 0 | 27 | 0 | 0 |
| `@nestjs/testing` | 12.7.4 | 0 | 21 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 16 | 1 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 13 | 0 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 1 | 6 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 5 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 5 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 3 | 0 | 0 |
| `@apollo/server` | 5.5.5 | 0 | 0 | 0 | 1 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 1 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.7.4 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,870** | **25** | **27** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 12 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 2 | 2 | 0 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 25 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 1 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 6 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 2 | 2 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 21 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 2 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 14 | 3 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 5 | 1 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 5 | 1 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 14 | 3 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 9 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 6 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 97 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 1,605 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 506 | 2 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 525 | 2 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 2 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 26 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.5 (rules cover 6.x), `graphql` 16.15.0 (rules cover 17.x).
- **No matching code.** The rules for `@nestjs/microservices`, `@nestjs/platform-fastify` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@commitlint/cli`, `@commitlint/config-angular`, `@electric-sql/pglite`, `@electric-sql/pglite-socket`, `@nestjs/apollo`, `@nestjs/authorization`, `@nestjs/common`, `@nestjs/drizzle`, `@nestjs/idempotency`, `@nestjs/mail`, `@nestjs/platform-express`, `@nestjs/platform-ws`, `@nestjs/resilience`, `@types/node`, `@types/pg`, `@types/supertest`, `@types/ws`, `husky`, `lint-staged`, `oxlint`, `prettier`, `reflect-metadata`, `release-it`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nestjs/authentication.git
cd authentication
git checkout 52b2d7c55094270417921f2edf455c96f110a575
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
