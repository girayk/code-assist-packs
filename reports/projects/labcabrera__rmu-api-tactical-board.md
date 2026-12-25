# labcabrera/rmu-api-tactical-board

The scan reported no problems. 60 of the 330 checks stayed open.

| | |
|---|---|
| Project | [labcabrera/rmu-api-tactical-board](https://github.com/labcabrera/rmu-api-tactical-board), "Tactical Board API for RMU" |
| Commit | [`88de9b7`](https://github.com/labcabrera/rmu-api-tactical-board/tree/88de9b7295773743c2d8f10df92cbd581706464e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 62 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 330 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 240 | The code follows the rule |
| Open | 60 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **330** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [labcabrera__rmu-api-tactical-board.csv](labcabrera__rmu-api-tactical-board.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 27 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 12 | Another function builds it. |
| **Total** | **60** | |

<details>
<summary>All 60 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CONFIG-005` | [src/app.module.ts:10](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/app.module.ts#L10) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 2 | `NEST-CQRS-004` | [src/modules/boards/interfaces/http/boards.controller.ts:148](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/interfaces/http/boards.controller.ts#L148) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 3 | `NEST-CQRS-004` | [src/modules/boards/interfaces/http/boards.controller.ts:173](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/interfaces/http/boards.controller.ts#L173) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 4 | `NEST-CQRS-004` | [src/modules/boards/interfaces/http/boards.controller.ts:199](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/interfaces/http/boards.controller.ts#L199) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 5 | `NEST-CQRS-004` | [src/modules/boards/interfaces/http/boards.controller.ts:225](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/interfaces/http/boards.controller.ts#L225) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 6 | `NEST-CQRS-004` | [src/modules/boards/interfaces/http/boards.controller.ts:252](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/interfaces/http/boards.controller.ts#L252) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 7 | `NEST-CQRS-004` | [src/modules/boards/interfaces/messaging/kafka.tactical-game.consumer.ts:32](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/interfaces/messaging/kafka.tactical-game.consumer.ts#L32) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 8 | `NEST-CQRS-005` | [src/modules/boards/interfaces/http/boards.controller.ts:124](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/interfaces/http/boards.controller.ts#L124) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 9 | `NEST-DI-002` | [src/bootstrap/http.ts:20](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/bootstrap/http.ts#L20) | Unresolved lookup lifetime |
| 10 | `NEST-DI-002` | [src/main.ts:16](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/main.ts#L16) | Unresolved lookup lifetime |
| 11 | `NEST-DI-003` | [src/bootstrap/http.ts:20](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/bootstrap/http.ts#L20) | Unresolved lookup lifetime |
| 12 | `NEST-DI-003` | [src/main.ts:16](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/main.ts#L16) | Unresolved lookup lifetime |
| 13 | `NEST-DI-006` | [src/modules/boards/infrastructure/db/mongo.board.repository.ts:11](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/infrastructure/db/mongo.board.repository.ts#L11) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/modules/boards/infrastructure/http/http-tactical-game.adapter.ts:37](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/infrastructure/http/http-tactical-game.adapter.ts#L37) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/modules/boards/interfaces/http/boards.controller.ts:60](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/interfaces/http/boards.controller.ts#L60) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/modules/boards/interfaces/http/boards.controller.ts:61](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/interfaces/http/boards.controller.ts#L61) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/modules/boards/interfaces/messaging/kafka.tactical-game.consumer.ts:17](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/interfaces/messaging/kafka.tactical-game.consumer.ts#L17) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/modules/shared/infrastructure/http/http-client.ts:19](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/infrastructure/http/http-client.ts#L19) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/modules/shared/infrastructure/security/jwt.strategy.ts:20](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/infrastructure/security/jwt.strategy.ts#L20) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/modules/shared/interfaces/http/health.controller.ts:12](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/interfaces/http/health.controller.ts#L12) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/modules/shared/interfaces/http/health.controller.ts:13](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/interfaces/http/health.controller.ts#L13) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/modules/shared/interfaces/http/health.controller.ts:14](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/interfaces/http/health.controller.ts#L14) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [src/modules/boards/infrastructure/db/mongo.board.repository.ts:11](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/infrastructure/db/mongo.board.repository.ts#L11) | Unsupported or implicit key |
| 24 | `NEST-DI-009` | [src/modules/boards/infrastructure/http/http-tactical-game.adapter.ts:37](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/infrastructure/http/http-tactical-game.adapter.ts#L37) | Unsupported or implicit key |
| 25 | `NEST-GLOBAL-001` | [src/modules/shared/shared.module.ts:29](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L29) | Unresolved shared registration |
| 26 | `NEST-GLOBAL-002` | [src/modules/shared/shared.module.ts:29](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L29) | Unresolved shared registration |
| 27 | `NEST-GLOBAL-003` | [src/modules/shared/shared.module.ts:29](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L29) | Unresolved shared registration |
| 28 | `NEST-HEALTH-002` | [src/modules/shared/interfaces/http/health.controller.ts:22](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/interfaces/http/health.controller.ts#L22) | Unresolved unit value |
| 29 | `NEST-HEALTH-002` | [src/modules/shared/interfaces/http/health.controller.ts:23](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/interfaces/http/health.controller.ts#L23) | Unresolved unit value |
| 30 | `NEST-MOD-001` | [src/app.module.ts:10](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/app.module.ts#L10) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [src/app.module.ts:11](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/app.module.ts#L11) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [src/modules/boards/boards.module.ts:25](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/boards.module.ts#L25) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [src/modules/boards/boards.module.ts:25](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/boards.module.ts#L25) | Unresolved import marker |
| 34 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:17](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L17) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L19) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [src/app.module.ts:10](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/app.module.ts#L10) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [src/app.module.ts:11](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/app.module.ts#L11) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [src/modules/boards/boards.module.ts:25](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/boards.module.ts#L25) | Unresolved import marker |
| 39 | `NEST-MOD-002` | [src/modules/boards/boards.module.ts:25](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/boards.module.ts#L25) | Unresolved import marker |
| 40 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:17](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L17) | Unresolved import marker |
| 41 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L19) | Unresolved import marker |
| 42 | `NEST-MOD-003` | [src/app.module.ts:10](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/app.module.ts#L10) | Unresolved import marker |
| 43 | `NEST-MOD-003` | [src/app.module.ts:11](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/app.module.ts#L11) | Unresolved import marker |
| 44 | `NEST-MOD-003` | [src/modules/boards/boards.module.ts:25](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/boards.module.ts#L25) | Unresolved import marker |
| 45 | `NEST-MOD-003` | [src/modules/boards/boards.module.ts:25](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/boards.module.ts#L25) | Unresolved import marker |
| 46 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:17](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L17) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L19) | Unresolved import marker |
| 48 | `NEST-MOD-004` | [src/app.module.ts:10](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/app.module.ts#L10) | Unresolved collection entry |
| 49 | `NEST-MOD-004` | [src/app.module.ts:11](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/app.module.ts#L11) | Unresolved collection entry |
| 50 | `NEST-MOD-004` | [src/modules/boards/boards.module.ts:25](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/boards.module.ts#L25) | Unresolved collection entry |
| 51 | `NEST-MOD-004` | [src/modules/boards/boards.module.ts:25](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/boards.module.ts#L25) | Unresolved collection entry |
| 52 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:17](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L17) | Unresolved collection entry |
| 53 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L19) | Unresolved collection entry |
| 54 | `NEST-MOD-005` | [src/app.module.ts:10](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/app.module.ts#L10) | Unresolved collection entry |
| 55 | `NEST-MOD-005` | [src/app.module.ts:11](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/app.module.ts#L11) | Unresolved collection entry |
| 56 | `NEST-MOD-005` | [src/modules/boards/boards.module.ts:25](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/boards.module.ts#L25) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [src/modules/boards/boards.module.ts:25](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/boards/boards.module.ts#L25) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:17](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L17) | Unresolved collection entry |
| 59 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/shared.module.ts#L19) | Unresolved collection entry |
| 60 | `NEST-PASSPORT-001` | [src/modules/shared/infrastructure/security/jwt.strategy.ts:19](https://github.com/labcabrera/rmu-api-tactical-board/blob/88de9b7295773743c2d8f10df92cbd581706464e/src/modules/shared/infrastructure/security/jwt.strategy.ts#L19) | Unresolved argument of @nestjs/passport#PassportStrategy |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.3.2 | 0 | 96 | 49 | 0 |
| `supertest` | 7.3.1 | 0 | 106 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 29 |
| `@nestjs/cqrs` | 12.1.2 | 0 | 7 | 7 | 0 |
| `@nestjs/swagger` | 12.1.0 | 0 | 9 | 0 | 1 |
| `vitest` | 5.1.0 | 0 | 6 | 0 | 0 |
| `@nestjs/mongoose` | 12.0.0 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 1 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 3 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 3 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 1 | 0 | 0 |
| `mongoose` | 9.13.2 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **240** | **60** | **30** |

<details>
<summary>Results by rule (67 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 2 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 2 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 2 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 2 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 2 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 2 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 2 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 2 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 2 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 2 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 2 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 2 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 2 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 7 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 6 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 4 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 16 | 10 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 24 | 2 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 3 | 0 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 4 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 4 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 4 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 4 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 4 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 16 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 0 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-002`](https://github.com/nestjs/swagger/blob/37db774e171896d77b61c85e3c8218648a5e835d/lib/document-builder.ts#L153-L171) | 0 | 4 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-004`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L153-L171) | 0 | 4 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 57 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 11 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 36 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 4 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/microservices` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-kafkajs`, `@opentelemetry/instrumentation-mongodb`, `@opentelemetry/instrumentation-mongoose`, `@opentelemetry/instrumentation-runtime-node`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/sdk-node`, `@semantic-release/changelog`, `@semantic-release/git`, `@stoplight/spectral-cli`, `@swc/cli`, `@swc/core`, `@types/express`, `@types/node`, `@types/passport-jwt`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `husky`, `import-in-the-middle`, `joi`, `jwks-rsa`, `kafkajs`, `mongodb-memory-server`, `passport-jwt`, `prettier`, `reflect-metadata`, `semantic-release`, `semver`, `swagger-ui-express`, `typescript`, `typescript-eslint`, `unplugin-swc`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/labcabrera/rmu-api-tactical-board.git
cd rmu-api-tactical-board
git checkout 88de9b7295773743c2d8f10df92cbd581706464e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
