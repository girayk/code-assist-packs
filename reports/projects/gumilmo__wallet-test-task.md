# gumilmo/wallet-test-task

The scan reported no problems. 88 of the 287 checks stayed open.

| | |
|---|---|
| Project | [gumilmo/wallet-test-task](https://github.com/gumilmo/wallet-test-task) |
| Commit | [`3c2dc50`](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 89 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 287 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 198 | The code follows the rule |
| Open | 88 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **287** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [gumilmo__wallet-test-task.csv](gumilmo__wallet-test-task.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 50 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 18 | Another function builds it. |
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 4 | For example, a function builds the configuration. |
| **Total** | **88** | |

<details>
<summary>All 88 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CQRS-001` | [src/application/modules/transactions/commands/create-charge/create-charge.handler.ts:6](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/commands/create-charge/create-charge.handler.ts#L6) | Unresolved participant shape |
| 2 | `NEST-CQRS-001` | [src/application/modules/transactions/commands/create-deposit/create-deposit.handler.ts:6](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/commands/create-deposit/create-deposit.handler.ts#L6) | Unresolved participant shape |
| 3 | `NEST-CQRS-001` | [src/application/modules/transactions/commands/create-send/create-send.handler.ts:6](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/commands/create-send/create-send.handler.ts#L6) | Unresolved participant shape |
| 4 | `NEST-CQRS-002` | [src/application/modules/account/queries/get-account.handler.ts:5](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/account/queries/get-account.handler.ts#L5) | Unresolved participant shape |
| 5 | `NEST-CQRS-002` | [src/application/modules/statistics/queries/get-statistics.handler.ts:5](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/statistics/queries/get-statistics.handler.ts#L5) | Unresolved participant shape |
| 6 | `NEST-CQRS-002` | [src/application/modules/transactions/queries/get-transaction.handler.ts:5](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/queries/get-transaction.handler.ts#L5) | Unresolved participant shape |
| 7 | `NEST-CQRS-002` | [src/application/modules/user/queries/get-user/get-user.handler.ts:5](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/user/queries/get-user/get-user.handler.ts#L5) | Unresolved participant shape |
| 8 | `NEST-CQRS-002` | [src/application/modules/user/queries/get-users/get-users.handler.ts:5](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/user/queries/get-users/get-users.handler.ts#L5) | Unresolved participant shape |
| 9 | `NEST-CQRS-004` | [src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation.resolver.ts:16](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation.resolver.ts#L16) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 10 | `NEST-CQRS-004` | [src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation.resolver.ts:22](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation.resolver.ts#L22) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 11 | `NEST-CQRS-004` | [src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation.resolver.ts:28](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation.resolver.ts#L28) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 12 | `NEST-CQRS-005` | [src/api/gql/transaction-resolver/transaction-query-resolver/transaction-query.resolver.ts:14](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/transaction-resolver/transaction-query-resolver/transaction-query.resolver.ts#L14) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 13 | `NEST-CQRS-005` | [src/api/gql/user-resolver/user.resolver.ts:19](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/user-resolver/user.resolver.ts#L19) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 14 | `NEST-CQRS-005` | [src/api/gql/user-resolver/user.resolver.ts:25](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/user-resolver/user.resolver.ts#L25) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 15 | `NEST-CQRS-005` | [src/api/gql/user-resolver/user.resolver.ts:30](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/user-resolver/user.resolver.ts#L30) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 16 | `NEST-CQRS-005` | [src/api/gql/user-resolver/user.resolver.ts:35](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/user-resolver/user.resolver.ts#L35) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 17 | `NEST-DI-006` | [src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation.resolver.ts:11](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation.resolver.ts#L11) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/api/gql/transaction-resolver/transaction-query-resolver/transaction-query.resolver.ts:9](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/transaction-resolver/transaction-query-resolver/transaction-query.resolver.ts#L9) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/api/gql/user-resolver/user.resolver.ts:14](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/user-resolver/user.resolver.ts#L14) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/application/modules/transactions/worker/transactions-queue.handler.ts:16](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/worker/transactions-queue.handler.ts#L16) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/application/modules/transactions/worker/transactions-queue.worker.ts:12](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/worker/transactions-queue.worker.ts#L12) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/infrastructure/repositories/account-cache.repository.ts:14](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/infrastructure/repositories/account-cache.repository.ts#L14) | unavailable value CACHE_MANAGER at src/infrastructure/repositories/account-cache.repository.ts:14 |
| 23 | `NEST-DI-009` | [src/infrastructure/repositories/account-cache.repository.ts:14](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/infrastructure/repositories/account-cache.repository.ts#L14) | unavailable value CACHE_MANAGER at src/infrastructure/repositories/account-cache.repository.ts:14 |
| 24 | `NEST-GLOBAL-001` | [src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation-resolver.module.ts:11](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation-resolver.module.ts#L11) | Unresolved shared registration |
| 25 | `NEST-GLOBAL-001` | [src/api/gql/transaction-resolver/transaction-query-resolver/transaction-query-resolver.module.ts:11](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/transaction-resolver/transaction-query-resolver/transaction-query-resolver.module.ts#L11) | Unresolved shared registration |
| 26 | `NEST-GLOBAL-001` | [src/api/gql/user-resolver/user-resolver.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/user-resolver/user-resolver.module.ts#L17) | Unresolved shared registration |
| 27 | `NEST-GLOBAL-002` | [src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation-resolver.module.ts:11](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation-resolver.module.ts#L11) | Unresolved shared registration |
| 28 | `NEST-GLOBAL-002` | [src/api/gql/transaction-resolver/transaction-query-resolver/transaction-query-resolver.module.ts:11](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/transaction-resolver/transaction-query-resolver/transaction-query-resolver.module.ts#L11) | Unresolved shared registration |
| 29 | `NEST-GLOBAL-002` | [src/api/gql/user-resolver/user-resolver.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/user-resolver/user-resolver.module.ts#L17) | Unresolved shared registration |
| 30 | `NEST-GLOBAL-003` | [src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation-resolver.module.ts:11](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/transaction-resolver/transaction-mutation-resolver/transaction-mutation-resolver.module.ts#L11) | Unresolved shared registration |
| 31 | `NEST-GLOBAL-003` | [src/api/gql/transaction-resolver/transaction-query-resolver/transaction-query-resolver.module.ts:11](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/transaction-resolver/transaction-query-resolver/transaction-query-resolver.module.ts#L11) | Unresolved shared registration |
| 32 | `NEST-GLOBAL-003` | [src/api/gql/user-resolver/user-resolver.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/gql/user-resolver/user-resolver.module.ts#L17) | Unresolved shared registration |
| 33 | `NEST-GQL-005` | [src/app.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L17) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 34 | `NEST-MOD-001` | [src/app.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L17) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [src/app.module.ts:25](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L25) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [src/app.module.ts:42](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L42) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [src/app.module.ts:47](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L47) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [src/app.module.ts:48](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L48) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [src/app.module.ts:49](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L49) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [src/application/modules/transactions/transactions.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/transactions.module.ts#L17) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [src/application/modules/transactions/worker/transactions-queue.module.ts:10](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/worker/transactions-queue.module.ts#L10) | Unresolved import marker |
| 42 | `NEST-MOD-001` | [src/infrastructure/redis/redis.module.ts:13](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/infrastructure/redis/redis.module.ts#L13) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [src/app.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L17) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [src/app.module.ts:25](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L25) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [src/app.module.ts:42](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L42) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [src/app.module.ts:47](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L47) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [src/app.module.ts:48](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L48) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [src/app.module.ts:49](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L49) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [src/application/modules/transactions/transactions.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/transactions.module.ts#L17) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [src/application/modules/transactions/worker/transactions-queue.module.ts:10](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/worker/transactions-queue.module.ts#L10) | Unresolved import marker |
| 51 | `NEST-MOD-002` | [src/infrastructure/redis/redis.module.ts:13](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/infrastructure/redis/redis.module.ts#L13) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [src/app.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L17) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [src/app.module.ts:25](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L25) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/app.module.ts:42](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L42) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [src/app.module.ts:47](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L47) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [src/app.module.ts:48](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L48) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [src/app.module.ts:49](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L49) | Unresolved import marker |
| 58 | `NEST-MOD-003` | [src/application/modules/transactions/transactions.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/transactions.module.ts#L17) | Unresolved import marker |
| 59 | `NEST-MOD-003` | [src/application/modules/transactions/worker/transactions-queue.module.ts:10](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/worker/transactions-queue.module.ts#L10) | Unresolved import marker |
| 60 | `NEST-MOD-003` | [src/infrastructure/redis/redis.module.ts:13](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/infrastructure/redis/redis.module.ts#L13) | Unresolved import marker |
| 61 | `NEST-MOD-004` | [src/app.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L17) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [src/app.module.ts:25](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L25) | Unresolved collection entry |
| 63 | `NEST-MOD-004` | [src/app.module.ts:42](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L42) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [src/app.module.ts:47](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L47) | Unresolved collection entry |
| 65 | `NEST-MOD-004` | [src/app.module.ts:48](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L48) | Unresolved collection entry |
| 66 | `NEST-MOD-004` | [src/app.module.ts:49](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L49) | Unresolved collection entry |
| 67 | `NEST-MOD-004` | [src/application/modules/transactions/transactions.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/transactions.module.ts#L17) | Unresolved collection entry |
| 68 | `NEST-MOD-004` | [src/application/modules/transactions/worker/transactions-queue.module.ts:10](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/worker/transactions-queue.module.ts#L10) | Unresolved collection entry |
| 69 | `NEST-MOD-004` | [src/infrastructure/redis/redis.module.ts:13](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/infrastructure/redis/redis.module.ts#L13) | Unresolved collection entry |
| 70 | `NEST-MOD-005` | [src/app.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L17) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [src/app.module.ts:25](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L25) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [src/app.module.ts:42](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L42) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [src/app.module.ts:47](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L47) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [src/app.module.ts:48](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L48) | Unresolved collection entry |
| 75 | `NEST-MOD-005` | [src/app.module.ts:49](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L49) | Unresolved collection entry |
| 76 | `NEST-MOD-005` | [src/application/modules/transactions/transactions.module.ts:17](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/transactions.module.ts#L17) | Unresolved collection entry |
| 77 | `NEST-MOD-005` | [src/application/modules/transactions/worker/transactions-queue.module.ts:10](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/worker/transactions-queue.module.ts#L10) | Unresolved collection entry |
| 78 | `NEST-MOD-005` | [src/infrastructure/redis/redis.module.ts:13](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/infrastructure/redis/redis.module.ts#L13) | Unresolved collection entry |
| 79 | `NEST-QUEUE-001` | [src/application/modules/transactions/worker/transactions-queue.handler.ts:7](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/application/modules/transactions/worker/transactions-queue.handler.ts#L7) | Unresolved participant shape |
| 80 | `NEST-RESP-001` | [src/api/rest/internal/internal.controller.ts:6](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/rest/internal/internal.controller.ts#L6) | Unresolved application route settings |
| 81 | `NEST-RESP-002` | [src/api/rest/internal/internal.controller.ts:6](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/rest/internal/internal.controller.ts#L6) | Unresolved application route settings |
| 82 | `NEST-ROUTE-001` | [src/api/rest/internal/internal.controller.ts:6](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/rest/internal/internal.controller.ts#L6) | Unresolved application route settings |
| 83 | `NEST-ROUTE-002` | [src/api/rest/internal/internal.controller.ts:6](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/api/rest/internal/internal.controller.ts#L6) | Unresolved application route settings |
| 84 | `NEST-SCHED-001` | [src/main.ts:9](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/main.ts#L9) | Unresolved named registration |
| 85 | `NEST-SCHED-001` | [src/main.ts:9](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/main.ts#L9) | Unresolved named registration |
| 86 | `NEST-THROTTLE-001` | [src/app.module.ts:25](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L25) | Unresolved numeric registration |
| 87 | `NEST-THROTTLE-001` | [src/app.module.ts:25](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L25) | Unresolved numeric registration |
| 88 | `NEST-THROTTLE-001` | [src/app.module.ts:25](https://github.com/gumilmo/wallet-test-task/blob/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326/src/app.module.ts#L25) | Unresolved numeric registration |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 169 | 65 | 0 |
| `@nestjs/cqrs` | 12.1.3 | 0 | 8 | 16 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 12 | 3 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 4 | 1 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 2 | 1 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 1 | 0 | 1 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 1 | 0 | 0 |
| `@apollo/server` | 5.5.3 | 0 | 0 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 0 | 0 | 0 |
| `bullmq` | 6.7.13 | 0 | 0 | 0 | 0 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 0 |
| `ioredis` | 6.1.1 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **198** | **88** | **1** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CACHE-001`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/interceptors/cache.interceptor.ts#L77-L110) | 0 | 0 | 0 | 1 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CQRS-001`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L123-L127) | 0 | 0 | 3 | 0 |
| [`NEST-CQRS-002`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L126-L130) | 0 | 0 | 5 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 8 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 3 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 5 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 23 | 6 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 28 | 1 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 1 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 3 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 3 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 3 | 0 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 2 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 15 | 9 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 15 | 9 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 15 | 9 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 15 | 9 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 15 | 9 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 28 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 10 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 0 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 2 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 1 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 1 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 1 | 0 |
| [`NEST-SCHED-001`](https://github.com/nestjs/schedule/blob/3c29c582c4ce17a080d0e9451f64a91c4ccb7cc1/lib/scheduler.orchestrator.ts#L133-L165) | 0 | 0 | 2 | 0 |
| [`NEST-THROTTLE-001`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.guard.ts#L328-L349) | 0 | 0 | 3 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 6 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.3 (rules cover 6.x), `graphql` 16.15.0 (rules cover 17.x).
- **No matching code.** The rules for `@prisma/client`, `bullmq`, `ioredis`, `pg`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@eslint/js`, `@keyv/redis`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@types/node`, `cache-manager`, `cacheable`, `dotenv`, `dotenv-cli`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `graphql-scalars`, `nest-winston`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `typescript`, `typescript-eslint`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/gumilmo/wallet-test-task.git
cd wallet-test-task
git checkout 3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
