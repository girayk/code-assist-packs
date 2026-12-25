# AbdelrhmanElswah/service-request-backend

The scan reported no problems. 80 of the 344 checks stayed open.

| | |
|---|---|
| Project | [AbdelrhmanElswah/service-request-backend](https://github.com/AbdelrhmanElswah/service-request-backend), "Service request and assignment backend" |
| Commit | [`c9208b9`](https://github.com/AbdelrhmanElswah/service-request-backend/tree/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 64 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 344 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 259 | The code follows the rule |
| Open | 80 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **344** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AbdelrhmanElswah__service-request-backend.csv](AbdelrhmanElswah__service-request-backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 50 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 18 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 12 | Another function builds it. |
| **Total** | **80** | |

<details>
<summary>All 80 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CQRS-004` | [src/auth/presentation/auth.controller.ts:15](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/presentation/auth.controller.ts#L15) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 2 | `NEST-CQRS-004` | [src/requests/presentation/requests.controller.ts:29](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/presentation/requests.controller.ts#L29) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 3 | `NEST-CQRS-004` | [src/requests/presentation/requests.controller.ts:55](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/presentation/requests.controller.ts#L55) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 4 | `NEST-CQRS-004` | [src/requests/presentation/requests.controller.ts:62](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/presentation/requests.controller.ts#L62) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 5 | `NEST-CQRS-004` | [src/requests/presentation/requests.controller.ts:69](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/presentation/requests.controller.ts#L69) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 6 | `NEST-CQRS-004` | [src/users/presentation/providers.controller.ts:18](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/users/presentation/providers.controller.ts#L18) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 7 | `NEST-CQRS-005` | [src/requests/presentation/requests.controller.ts:42](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/presentation/requests.controller.ts#L42) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 8 | `NEST-CQRS-005` | [src/requests/presentation/requests.controller.ts:43](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/presentation/requests.controller.ts#L43) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 9 | `NEST-CQRS-005` | [src/requests/presentation/requests.controller.ts:48](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/presentation/requests.controller.ts#L48) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 10 | `NEST-DI-006` | [src/auth/infrastructure/jwt-token-service.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/infrastructure/jwt-token-service.ts#L14) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/auth/presentation/auth.controller.ts:9](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/presentation/auth.controller.ts#L9) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/auth/presentation/auth.guard.ts:20](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/presentation/auth.guard.ts#L20) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/requests/infrastructure/typeorm-request-read.repository.ts:15](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/infrastructure/typeorm-request-read.repository.ts#L15) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/requests/infrastructure/typeorm-request.repository.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/infrastructure/typeorm-request.repository.ts#L14) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/requests/presentation/requests.controller.ts:22](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/presentation/requests.controller.ts#L22) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/requests/presentation/requests.controller.ts:23](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/presentation/requests.controller.ts#L23) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/users/infrastructure/typeorm-user.repository.ts:11](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/users/infrastructure/typeorm-user.repository.ts#L11) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/users/presentation/providers.controller.ts:13](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/users/presentation/providers.controller.ts#L13) | Unsupported or implicit key |
| 19 | `NEST-DI-009` | [src/auth/infrastructure/jwt-token-service.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/infrastructure/jwt-token-service.ts#L14) | Unsupported or implicit key |
| 20 | `NEST-DI-009` | [src/auth/presentation/auth.guard.ts:20](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/presentation/auth.guard.ts#L20) | Unsupported or implicit key |
| 21 | `NEST-DI-009` | [src/requests/infrastructure/typeorm-request-read.repository.ts:15](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/infrastructure/typeorm-request-read.repository.ts#L15) | Unsupported or implicit key |
| 22 | `NEST-DI-009` | [src/requests/infrastructure/typeorm-request.repository.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/infrastructure/typeorm-request.repository.ts#L14) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [src/users/infrastructure/typeorm-user.repository.ts:11](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/users/infrastructure/typeorm-user.repository.ts#L11) | Unsupported or implicit key |
| 24 | `NEST-JWT-001` | [src/auth/infrastructure/jwt-token-service.ts:18](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/infrastructure/jwt-token-service.ts#L18) | Unresolved payload or options |
| 25 | `NEST-MOD-001` | [src/app.module.ts:13](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/app.module.ts#L13) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [src/app.module.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/app.module.ts#L14) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [src/auth/auth.module.ts:16](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [src/database/database.module.ts:11](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/database/database.module.ts#L11) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [src/requests/requests.module.ts:20](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/requests.module.ts#L20) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [src/users/users.module.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/users/users.module.ts#L14) | Unresolved import marker |
| 31 | `NEST-MOD-002` | [src/app.module.ts:13](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/app.module.ts#L13) | Unresolved import marker |
| 32 | `NEST-MOD-002` | [src/app.module.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/app.module.ts#L14) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [src/auth/auth.module.ts:16](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [src/database/database.module.ts:11](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/database/database.module.ts#L11) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [src/requests/requests.module.ts:20](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/requests.module.ts#L20) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [src/users/users.module.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/users/users.module.ts#L14) | Unresolved import marker |
| 37 | `NEST-MOD-003` | [src/app.module.ts:13](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/app.module.ts#L13) | Unresolved import marker |
| 38 | `NEST-MOD-003` | [src/app.module.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/app.module.ts#L14) | Unresolved import marker |
| 39 | `NEST-MOD-003` | [src/auth/auth.module.ts:16](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 40 | `NEST-MOD-003` | [src/database/database.module.ts:11](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/database/database.module.ts#L11) | Unresolved import marker |
| 41 | `NEST-MOD-003` | [src/requests/requests.module.ts:20](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/requests.module.ts#L20) | Unresolved import marker |
| 42 | `NEST-MOD-003` | [src/users/users.module.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/users/users.module.ts#L14) | Unresolved import marker |
| 43 | `NEST-MOD-004` | [src/app.module.ts:13](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/app.module.ts#L13) | Unresolved collection entry |
| 44 | `NEST-MOD-004` | [src/app.module.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/app.module.ts#L14) | Unresolved collection entry |
| 45 | `NEST-MOD-004` | [src/auth/auth.module.ts:16](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/auth.module.ts#L16) | Unresolved collection entry |
| 46 | `NEST-MOD-004` | [src/database/database.module.ts:11](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/database/database.module.ts#L11) | Unresolved collection entry |
| 47 | `NEST-MOD-004` | [src/requests/requests.module.ts:20](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/requests.module.ts#L20) | Unresolved collection entry |
| 48 | `NEST-MOD-004` | [src/users/users.module.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/users/users.module.ts#L14) | Unresolved collection entry |
| 49 | `NEST-MOD-005` | [src/app.module.ts:13](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/app.module.ts#L13) | Unresolved collection entry |
| 50 | `NEST-MOD-005` | [src/app.module.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/app.module.ts#L14) | Unresolved collection entry |
| 51 | `NEST-MOD-005` | [src/auth/auth.module.ts:16](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/auth.module.ts#L16) | Unresolved collection entry |
| 52 | `NEST-MOD-005` | [src/database/database.module.ts:11](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/database/database.module.ts#L11) | Unresolved collection entry |
| 53 | `NEST-MOD-005` | [src/requests/requests.module.ts:20](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/requests.module.ts#L20) | Unresolved collection entry |
| 54 | `NEST-MOD-005` | [src/users/users.module.ts:14](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/users/users.module.ts#L14) | Unresolved collection entry |
| 55 | `NEST-REFLECTOR-001` | [src/auth/presentation/auth.guard.ts:25](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/presentation/auth.guard.ts#L25) | Unresolved argument of @nestjs/core#Reflector |
| 56 | `NEST-REFLECTOR-001` | [src/auth/presentation/auth.guard.ts:34](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/auth/presentation/auth.guard.ts#L34) | Unresolved argument of @nestjs/core#Reflector |
| 57 | `NEST-VALIDATE-002` | [src/app.module.ts:25](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/app.module.ts#L25) | Unresolved argument of @nestjs/common#ValidationPipe |
| 58 | `TYPEORM-007` | [src/users/infrastructure/typeorm-user.repository.ts:15](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/users/infrastructure/typeorm-user.repository.ts#L15) | Cannot verify typeorm#Repository where |
| 59 | `TYPEORM-007` | [src/users/infrastructure/typeorm-user.repository.ts:27](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/users/infrastructure/typeorm-user.repository.ts#L27) | Cannot verify typeorm#Repository where |
| 60 | `TYPEORM-009` | [src/requests/infrastructure/typeorm-request.repository.ts:68](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/requests/infrastructure/typeorm-request.repository.ts#L68) | Unresolved argument of typeorm#Repository |
| 61 | `TYPEORM-009` | [src/users/infrastructure/typeorm-user.repository.ts:23](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/src/users/infrastructure/typeorm-user.repository.ts#L23) | Unresolved argument of typeorm#Repository |
| 62 | `TYPEORM-011` | [test/app.e2e-spec.ts:54](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/app.e2e-spec.ts#L54) | Unresolved argument of typeorm#DataSource |
| 63 | `TYPEORM-011` | [test/app.e2e-spec.ts:64](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/app.e2e-spec.ts#L64) | Unresolved argument of typeorm#DataSource |
| 64 | `TYPEORM-011` | [test/app.e2e-spec.ts:169](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/app.e2e-spec.ts#L169) | Unresolved argument of typeorm#DataSource |
| 65 | `TYPEORM-011` | [test/integration/request-pagination.int-spec.ts:58](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request-pagination.int-spec.ts#L58) | Unresolved argument of typeorm#DataSource |
| 66 | `TYPEORM-011` | [test/integration/request-pagination.int-spec.ts:60](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request-pagination.int-spec.ts#L60) | Unresolved argument of typeorm#DataSource |
| 67 | `TYPEORM-011` | [test/integration/request-pagination.int-spec.ts:67](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request-pagination.int-spec.ts#L67) | Unresolved argument of typeorm#DataSource |
| 68 | `TYPEORM-011` | [test/integration/request-pagination.int-spec.ts:81](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request-pagination.int-spec.ts#L81) | Unresolved argument of typeorm#DataSource |
| 69 | `TYPEORM-011` | [test/integration/request-pagination.int-spec.ts:94](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request-pagination.int-spec.ts#L94) | Unresolved argument of typeorm#DataSource |
| 70 | `TYPEORM-011` | [test/integration/request-pagination.int-spec.ts:95](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request-pagination.int-spec.ts#L95) | Unresolved argument of typeorm#DataSource |
| 71 | `TYPEORM-011` | [test/integration/request.repository.int-spec.ts:25](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request.repository.int-spec.ts#L25) | Unresolved argument of typeorm#DataSource |
| 72 | `TYPEORM-011` | [test/integration/request.repository.int-spec.ts:46](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request.repository.int-spec.ts#L46) | Unresolved argument of typeorm#DataSource |
| 73 | `TYPEORM-011` | [test/integration/request.repository.int-spec.ts:106](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request.repository.int-spec.ts#L106) | Unresolved argument of typeorm#DataSource |
| 74 | `TYPEORM-011` | [test/support/in-flight-accept.ts:32](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/support/in-flight-accept.ts#L32) | Unresolved argument of typeorm#DataSource |
| 75 | `TYPEORM-012` | [test/integration/request-pagination.int-spec.ts:41](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request-pagination.int-spec.ts#L41) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 76 | `TYPEORM-012` | [test/integration/request-pagination.int-spec.ts:42](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request-pagination.int-spec.ts#L42) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 77 | `TYPEORM-012` | [test/integration/request-pagination.int-spec.ts:43](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request-pagination.int-spec.ts#L43) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 78 | `TYPEORM-012` | [test/integration/request-pagination.int-spec.ts:46](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request-pagination.int-spec.ts#L46) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 79 | `TYPEORM-012` | [test/integration/request-pagination.int-spec.ts:47](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/integration/request-pagination.int-spec.ts#L47) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 80 | `TYPEORM-012` | [test/support/in-flight-accept.ts:12](https://github.com/AbdelrhmanElswah/service-request-backend/blob/c9208b9fc3295d9d9bb7152cbd92b034f26ae2de/test/support/in-flight-accept.ts#L12) | Unresolved argument of typeorm#DataSource.createQueryRunner |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.6 | 0 | 105 | 47 | 2 |
| `supertest` | 7.3.2 | 0 | 118 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 1 | 23 | 0 |
| `@nestjs/cqrs` | 12.2.0 | 0 | 9 | 9 | 0 |
| `@nestjs/config` | 12.1.2 | 0 | 9 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.4 | 0 | 8 | 0 | 0 |
| `@nestjs/jwt` | 12.0.6 | 0 | 2 | 1 | 2 |
| `@nestjs/testing` | 12.7.6 | 0 | 4 | 0 | 0 |
| `@nestjs/swagger` | 12.2.0 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.1.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **259** | **80** | **5** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 3 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 3 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 3 | 0 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 9 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 6 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 3 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 16 | 9 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 20 | 5 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 6 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 6 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 6 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 6 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 6 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 19 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 10 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 3 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 3 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 67 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 14 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 34 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 2 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 2 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 13 | 0 |
| [`TYPEORM-012`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/query-runner/QueryRunner.ts#L131) | 0 | 0 | 6 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `bcryptjs`, `class-transformer`, `class-validator`, `jest`, `reflect-metadata`, `ts-jest`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AbdelrhmanElswah/service-request-backend.git
cd service-request-backend
git checkout c9208b9fc3295d9d9bb7152cbd92b034f26ae2de
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
