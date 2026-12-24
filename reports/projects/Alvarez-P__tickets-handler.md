# Alvarez-P/tickets-handler

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [Alvarez-P/tickets-handler](https://github.com/Alvarez-P/tickets-handler) |
| Commit | [`3182d3a`](https://github.com/Alvarez-P/tickets-handler/tree/3182d3aba6a464bba3709eb71340d95d3d3b7aaa) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 214 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 585 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 502 | The code follows the rule |
| Open | 71 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **585** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Alvarez-P__tickets-handler.csv](Alvarez-P__tickets-handler.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-008`, 1 place

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Not reviewed |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 46 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 10 | Another function builds it. |
| **Total** | **71** | |

<details>
<summary>All 71 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [src/infrastructure/outbound/persistence/schema.ts:22](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/outbound/persistence/schema.ts#L22) | Unresolved argument of drizzle-orm#sql.join |
| 2 | `DRIZZLE-008` | [src/infrastructure/outbound/persistence/schema.ts:24](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/outbound/persistence/schema.ts#L24) | Unresolved argument of drizzle-orm#sql.raw |
| 3 | `IOREDIS-009` | [src/infrastructure/outbound/cache/redis-cache.ts:8](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/outbound/cache/redis-cache.ts#L8) | Cannot verify ioredis#default protocol |
| 4 | `IOREDIS-010` | [src/infrastructure/outbound/cache/redis-cache.ts:8](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/outbound/cache/redis-cache.ts#L8) | Cannot verify ioredis#default sentinels |
| 5 | `IOREDIS-011` | [src/infrastructure/outbound/cache/redis-cache.ts:8](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/outbound/cache/redis-cache.ts#L8) | Cannot verify ioredis#default name |
| 6 | `IOREDIS-016` | [src/infrastructure/outbound/cache/redis-cache.ts:8](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/outbound/cache/redis-cache.ts#L8) | Cannot verify ioredis#default retryStrategy |
| 7 | `IOREDIS-017` | [src/infrastructure/outbound/cache/redis-cache.ts:8](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/outbound/cache/redis-cache.ts#L8) | Cannot verify ioredis#default maxRetriesPerRequest |
| 8 | `IOREDIS-019` | [src/infrastructure/outbound/cache/redis-cache.ts:8](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/outbound/cache/redis-cache.ts#L8) | Cannot verify ioredis#default himportFieldsets |
| 9 | `NEST-ASYNC-CONTEXT-001` | [src/shared/observability/correlation-context.ts:7](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/shared/observability/correlation-context.ts#L7) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 10 | `NEST-CQRS-004` | [src/infrastructure/inbound/http/admin-agents.controller.ts:33](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/admin-agents.controller.ts#L33) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 11 | `NEST-CQRS-004` | [src/infrastructure/inbound/http/admin-agents.controller.ts:50](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/admin-agents.controller.ts#L50) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 12 | `NEST-CQRS-004` | [src/infrastructure/inbound/http/admin-specialties.controller.ts:32](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/admin-specialties.controller.ts#L32) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 13 | `NEST-CQRS-004` | [src/infrastructure/inbound/http/admin-specialties.controller.ts:45](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/admin-specialties.controller.ts#L45) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 14 | `NEST-CQRS-004` | [src/infrastructure/inbound/http/invitations.controller.ts:28](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/invitations.controller.ts#L28) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 15 | `NEST-CQRS-004` | [src/infrastructure/inbound/http/oauth.controller.ts:54](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/oauth.controller.ts#L54) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 16 | `NEST-CQRS-004` | [src/infrastructure/inbound/http/oauth.controller.ts:59](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/oauth.controller.ts#L59) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 17 | `NEST-CQRS-004` | [src/infrastructure/inbound/http/tickets.controller.ts:47](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/tickets.controller.ts#L47) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 18 | `NEST-CQRS-004` | [src/infrastructure/inbound/http/tickets.controller.ts:63](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/tickets.controller.ts#L63) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 19 | `NEST-CQRS-004` | [src/infrastructure/inbound/http/users.controller.ts:30](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/users.controller.ts#L30) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 20 | `NEST-CQRS-005` | [src/infrastructure/inbound/graphql/tickets.resolver.ts:23](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/graphql/tickets.resolver.ts#L23) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 21 | `NEST-CQRS-005` | [src/infrastructure/inbound/graphql/tickets.resolver.ts:28](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/graphql/tickets.resolver.ts#L28) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 22 | `NEST-CQRS-005` | [src/infrastructure/inbound/http/admin-agents.controller.ts:39](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/admin-agents.controller.ts#L39) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 23 | `NEST-CQRS-005` | [src/infrastructure/inbound/http/admin-agents.controller.ts:44](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/admin-agents.controller.ts#L44) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 24 | `NEST-CQRS-005` | [src/infrastructure/inbound/http/admin-specialties.controller.ts:38](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/admin-specialties.controller.ts#L38) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 25 | `NEST-CQRS-005` | [src/infrastructure/inbound/http/tickets.controller.ts:31](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/tickets.controller.ts#L31) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 26 | `NEST-CQRS-005` | [src/infrastructure/inbound/http/tickets.controller.ts:39](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/tickets.controller.ts#L39) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 27 | `NEST-CQRS-005` | [src/infrastructure/inbound/http/users.controller.ts:35](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/users.controller.ts#L35) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 28 | `NEST-DI-006` | [src/infrastructure/inbound/cqrs/user.cqrs.ts:38](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/cqrs/user.cqrs.ts#L38) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/infrastructure/inbound/graphql/tickets.resolver.ts:19](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/graphql/tickets.resolver.ts#L19) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/infrastructure/inbound/http/admin-agents.controller.ts:26](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/admin-agents.controller.ts#L26) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/infrastructure/inbound/http/admin-agents.controller.ts:27](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/admin-agents.controller.ts#L27) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/infrastructure/inbound/http/admin-specialties.controller.ts:25](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/admin-specialties.controller.ts#L25) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/infrastructure/inbound/http/admin-specialties.controller.ts:26](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/admin-specialties.controller.ts#L26) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/infrastructure/inbound/http/invitations.controller.ts:21](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/invitations.controller.ts#L21) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/infrastructure/inbound/http/oauth.controller.ts:40](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/oauth.controller.ts#L40) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/infrastructure/inbound/http/tickets.controller.ts:23](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/tickets.controller.ts#L23) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/infrastructure/inbound/http/tickets.controller.ts:24](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/tickets.controller.ts#L24) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/infrastructure/inbound/http/users.controller.ts:19](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/users.controller.ts#L19) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/infrastructure/inbound/http/users.controller.ts:20](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/users.controller.ts#L20) | Unsupported or implicit key |
| 40 | `NEST-FILTER-001` | [src/infrastructure/inbound/http/oauth.controller.ts:38](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/oauth.controller.ts#L38) | Unproven argument context |
| 41 | `NEST-GLOBAL-001` | [src/app.module.ts:28](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/app.module.ts#L28) | Unresolved shared registration |
| 42 | `NEST-GLOBAL-002` | [src/app.module.ts:28](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/app.module.ts#L28) | Unresolved shared registration |
| 43 | `NEST-GLOBAL-003` | [src/app.module.ts:28](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/app.module.ts#L28) | Unresolved shared registration |
| 44 | `NEST-GQL-005` | [src/infrastructure/inbound/graphql/graphql.module.ts:13](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/graphql/graphql.module.ts#L13) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 45 | `NEST-MOD-001` | [src/app.module.ts:17](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/app.module.ts#L17) | Unresolved import marker |
| 46 | `NEST-MOD-001` | [src/infrastructure/di/composition.module.ts:56](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/di/composition.module.ts#L56) | Unresolved import marker |
| 47 | `NEST-MOD-001` | [src/infrastructure/inbound/graphql/graphql.module.ts:13](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/graphql/graphql.module.ts#L13) | Unresolved import marker |
| 48 | `NEST-MOD-001` | [src/infrastructure/inbound/http/rest.module.ts:16](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/rest.module.ts#L16) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [src/app.module.ts:17](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/app.module.ts#L17) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [src/infrastructure/di/composition.module.ts:56](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/di/composition.module.ts#L56) | Unresolved import marker |
| 51 | `NEST-MOD-002` | [src/infrastructure/inbound/graphql/graphql.module.ts:13](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/graphql/graphql.module.ts#L13) | Unresolved import marker |
| 52 | `NEST-MOD-002` | [src/infrastructure/inbound/http/rest.module.ts:16](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/rest.module.ts#L16) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [src/app.module.ts:17](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/app.module.ts#L17) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/infrastructure/di/composition.module.ts:56](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/di/composition.module.ts#L56) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [src/infrastructure/inbound/graphql/graphql.module.ts:13](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/graphql/graphql.module.ts#L13) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [src/infrastructure/inbound/http/rest.module.ts:16](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/rest.module.ts#L16) | Unresolved import marker |
| 57 | `NEST-MOD-004` | [src/app.module.ts:17](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/app.module.ts#L17) | Unresolved collection entry |
| 58 | `NEST-MOD-004` | [src/infrastructure/di/composition.module.ts:56](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/di/composition.module.ts#L56) | Unresolved collection entry |
| 59 | `NEST-MOD-004` | [src/infrastructure/inbound/graphql/graphql.module.ts:13](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/graphql/graphql.module.ts#L13) | Unresolved collection entry |
| 60 | `NEST-MOD-004` | [src/infrastructure/inbound/http/rest.module.ts:16](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/rest.module.ts#L16) | Unresolved collection entry |
| 61 | `NEST-MOD-005` | [src/app.module.ts:17](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/app.module.ts#L17) | Unresolved collection entry |
| 62 | `NEST-MOD-005` | [src/infrastructure/di/composition.module.ts:56](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/di/composition.module.ts#L56) | Unresolved collection entry |
| 63 | `NEST-MOD-005` | [src/infrastructure/inbound/graphql/graphql.module.ts:13](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/graphql/graphql.module.ts#L13) | Unresolved collection entry |
| 64 | `NEST-MOD-005` | [src/infrastructure/inbound/http/rest.module.ts:16](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/rest.module.ts#L16) | Unresolved collection entry |
| 65 | `NEST-MOD-008` | [src/infrastructure/di/composition.module.ts:120](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/di/composition.module.ts#L120) | Unresolved collection entry |
| 66 | `NEST-MOD-009` | [src/infrastructure/di/composition.module.ts:120](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/di/composition.module.ts#L120) | Unresolved local export token |
| 67 | `NEST-PASSPORT-001` | [src/infrastructure/inbound/http/auth/local.strategy.ts:9](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/auth/local.strategy.ts#L9) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 68 | `NEST-REFLECTOR-001` | [src/infrastructure/inbound/http/auth/roles.guard.ts:12](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/src/infrastructure/inbound/http/auth/roles.guard.ts#L12) | Unresolved argument of @nestjs/core#Reflector |
| 69 | `SUPERTEST-001` | [test/e2e/staff.spec.ts:14](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/test/e2e/staff.spec.ts#L14) | Unresolved argument of supertest#default |
| 70 | `SUPERTEST-001` | [test/e2e/tickets.spec.ts:17](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/test/e2e/tickets.spec.ts#L17) | Unresolved argument of supertest#default |
| 71 | `SUPERTEST-001` | [test/integration/tickets.flow.spec.ts:33](https://github.com/Alvarez-P/tickets-handler/blob/3182d3aba6a464bba3709eb71340d95d3d3b7aaa/test/integration/tickets.flow.spec.ts#L33) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.2.0 | 0 | 273 | 40 | 0 |
| `supertest` | 7.3.1 | 0 | 95 | 3 | 0 |
| `zod` | 4.6.7 | 0 | 71 | 0 | 0 |
| `@nestjs/cqrs` | 12.1.1 | 0 | 16 | 18 | 0 |
| `drizzle-orm` | 0.45.4 | 1 | 10 | 2 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 6 | 3 |
| `nodemailer` | 10.4.0 | 0 | 5 | 0 | 3 |
| `@nestjs/throttler` | 6.7.1 | 0 | 7 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 4 | 0 | 3 |
| `@nestjs/graphql` | 14.0.3 | 0 | 5 | 1 | 0 |
| `@nestjs/testing` | 12.2.0 | 0 | 5 | 0 | 0 |
| `graphql` | 17.0.2 | 0 | 3 | 0 | 0 |
| `jose` | 6.2.13 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.1 | 0 | 1 | 0 | 1 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 1 |
| `@nestjs/passport` | 12.0.1 | 0 | 0 | 1 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `vitest` | 5.0.5 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **502** | **71** | **11** |

<details>
<summary>Results by rule (87 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 1 | 0 | 1 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 3 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 19 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 19 | 0 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 16 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 10 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 8 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 8 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 19 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 39 | 12 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 51 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 5 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 7 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 43 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 20 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 22 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 5 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 1 | 0 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 21 | 3 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 52 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 21 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 19 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 15 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 32 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@elastic/elasticsearch`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/sdk-node`, `@swc/core`, `@types/node`, `@types/nodemailer`, `@types/passport-local`, `@types/pg`, `@types/supertest`, `dotenv`, `drizzle-kit`, `husky`, `kafkajs`, `oxlint`, `passport-local`, `reflect-metadata`, `ts-node-dev`, `typescript`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Alvarez-P/tickets-handler.git
cd tickets-handler
git checkout 3182d3aba6a464bba3709eb71340d95d3d3b7aaa
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
