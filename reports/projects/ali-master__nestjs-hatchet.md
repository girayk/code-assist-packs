# ali-master/nestjs-hatchet

The scan reported no problems. 27 of the 109 checks stayed open.

| | |
|---|---|
| Project | [ali-master/nestjs-hatchet](https://github.com/ali-master/nestjs-hatchet), "Hatchet tasks, workflows and managed workers for NestJS" |
| Commit | [`2e1ad39`](https://github.com/ali-master/nestjs-hatchet/tree/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 155 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 109 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 71 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **109** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ali-master__nestjs-hatchet.csv](ali-master__nestjs-hatchet.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| An export or result cannot be read | 2 | Another function builds it. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-ASYNC-CONTEXT-001` | [lib/context/execution.ts:51](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/lib/context/execution.ts#L51) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 2 | `NEST-FILTER-001` | [sample/src/features/exceptions.ts:8](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/sample/src/features/exceptions.ts#L8) | Unresolved callable member catch |
| 3 | `NEST-GQL-005` | [sample/graphql/app.ts:53](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/sample/graphql/app.ts#L53) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 4 | `NEST-GQL-005` | [sample/graphql/app.ts:57](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/sample/graphql/app.ts#L57) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 5 | `NEST-INT-001` | [sample/src/features/tracing.ts:9](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/sample/src/features/tracing.ts#L9) | Unresolved callable member intercept |
| 6 | `NEST-MOD-001` | [sample/src/features/demo.ts:25](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/sample/src/features/demo.ts#L25) | Unresolved import marker |
| 7 | `NEST-MOD-002` | [sample/src/features/demo.ts:25](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/sample/src/features/demo.ts#L25) | Unresolved import marker |
| 8 | `NEST-MOD-003` | [sample/src/features/demo.ts:25](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/sample/src/features/demo.ts#L25) | Unresolved import marker |
| 9 | `NEST-MOD-004` | [sample/src/features/demo.ts:25](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/sample/src/features/demo.ts#L25) | Unresolved collection entry |
| 10 | `NEST-MOD-005` | [sample/src/features/demo.ts:25](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/sample/src/features/demo.ts#L25) | Unresolved collection entry |
| 11 | `NEST-PIPE-001` | [sample/src/features/dto.ts:9](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/sample/src/features/dto.ts#L9) | Unproven argument context |
| 12 | `NEST-PIPE-001` | [tests/dto.spec.ts:11](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/dto.spec.ts#L11) | Unproven argument context |
| 13 | `NEST-PIPE-001` | [tests/fixtures/tasks.ts:55](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/fixtures/tasks.ts#L55) | Unproven argument context |
| 14 | `NEST-VALIDATE-002` | [sample/src/features/dto.ts:10](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/sample/src/features/dto.ts#L10) | Unresolved argument of @nestjs/common#ValidationPipe |
| 15 | `NEST-VALIDATE-002` | [tests/dto.spec.ts:11](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/dto.spec.ts#L11) | Unresolved argument of @nestjs/common#ValidationPipe |
| 16 | `PG-002` | [tests/outbox.spec.ts:45](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/outbox.spec.ts#L45) | Unresolved argument of pg#Pool |
| 17 | `PG-005` | [tests/outbox.spec.ts:45](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/outbox.spec.ts#L45) | Unresolved argument of pg#Pool |
| 18 | `PG-006` | [tests/outbox.spec.ts:14](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/outbox.spec.ts#L14) | Unresolved argument of pg#Pool |
| 19 | `PG-006` | [tests/outbox.spec.ts:15](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/outbox.spec.ts#L15) | Unresolved argument of pg#Pool |
| 20 | `PG-006` | [tests/outbox.spec.ts:45](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/outbox.spec.ts#L45) | Unresolved argument of pg#Pool |
| 21 | `PG-008` | [tests/outbox.spec.ts:15](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/outbox.spec.ts#L15) | Cannot verify pg#Pool text |
| 22 | `PG-008` | [tests/outbox.spec.ts:45](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/outbox.spec.ts#L45) | Cannot verify pg#Pool text |
| 23 | `PG-010` | [tests/outbox.spec.ts:15](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/outbox.spec.ts#L15) | Unresolved condition argument of pg#Pool |
| 24 | `PG-010` | [tests/outbox.spec.ts:45](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/outbox.spec.ts#L45) | Unresolved argument of pg#Pool |
| 25 | `PG-019` | [tests/outbox.spec.ts:15](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/outbox.spec.ts#L15) | Unresolved argument of pg#Pool |
| 26 | `PG-019` | [tests/outbox.spec.ts:45](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/outbox.spec.ts#L45) | Unresolved argument of pg#Pool |
| 27 | `ZOD-056` | [tests/schema.spec.ts:7](https://github.com/ali-master/nestjs-hatchet/blob/2e1ad394dfdc92fc1d0fa8f62ea155a42585593b/tests/schema.spec.ts#L7) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 19 | 11 | 1 |
| `@nestjs/testing` | 12.7.4 | 0 | 29 | 0 | 0 |
| `@nestjs/core` | 12.7.4 | 0 | 4 | 13 | 0 |
| `@nestjs/websockets` | 12.7.4 | 0 | 8 | 0 | 0 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 8 |
| `rxjs` | 7.8.2 | 0 | 6 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 2 | 1 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 0 | 2 | 0 |
| `@mikro-orm/postgresql` | 6.6.21 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 12.2.0 | 0 | 1 | 0 | 0 |
| `typeorm` | 0.3.31 | 0 | 0 | 0 | 1 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `@apollo/server` | 5.5.5 | 0 | 0 | 0 | 0 |
| `@mikro-orm/core` | 6.6.21 | 0 | 0 | 0 | 0 |
| `@nestjs/cli` | 12.1.0 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 12.7.4 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.4 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.10 | 0 | 0 | 0 | 0 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **71** | **27** | **11** |

<details>
<summary>Results by rule (51 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 0 | 0 | 1 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 1 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 3 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 29 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 2 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 2 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 2 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 2 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 2 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 3 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 2 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 1 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 1 | 2 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 4 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 4 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.5 (rules cover 6.x), `@mikro-orm/core` 6.6.21 (rules cover 7.x), `@mikro-orm/postgresql` 6.6.21 (rules cover 7.x), `@prisma/client` 6.19.3 (rules cover 7.x), `graphql` 16.15.0 (rules cover 17.x), `typeorm` 0.3.31 (rules cover 1.x).
- **No matching code.** The rules for `@nestjs/cli`, `@nestjs/microservices`, `@nestjs/platform-fastify`, `@nestjs/terminus`, `fastify` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/schematics`, `@as-integrations/express5`, `@as-integrations/fastify`, `@commitlint/cli`, `@commitlint/config-angular`, `@hatchet-dev/sandbox`, `@hatchet-dev/serverless`, `@hatchet-dev/typescript-sdk`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/mercurius`, `@nestjs/platform-express`, `@nestjs/platform-ws`, `@opentelemetry/api`, `@testcontainers/postgresql`, `@types/node`, `@types/pg`, `@vercel/functions`, `@viz-js/viz`, `class-transformer`, `class-validator`, `husky`, `lint-staged`, `mercurius`, `oxlint`, `prettier`, `prisma`, `prom-client`, `reflect-metadata`, `release-it`, `testcontainers`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ali-master/nestjs-hatchet.git
cd nestjs-hatchet
git checkout 2e1ad394dfdc92fc1d0fa8f62ea155a42585593b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
