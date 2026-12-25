# vaseem148/property-rental-platform-be

The scan reported no problems. 43 of the 756 checks stayed open.

| | |
|---|---|
| Project | [vaseem148/property-rental-platform-be](https://github.com/vaseem148/property-rental-platform-be), "Sakan API: Dubai property rentals with AI natural-language search (NestJS, Drizzle, PostgreSQL/PGlite, Socket.io)" |
| Commit | [`8b5081f`](https://github.com/vaseem148/property-rental-platform-be/tree/8b5081ffb4f15dba495324ba0230f8c82e3ab441) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 116 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 756 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 704 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **756** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [vaseem148__property-rental-platform-be.csv](vaseem148__property-rental-platform-be.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 8 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-008` | [src/modules/chat/chat.service.ts:166](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/chat/chat.service.ts#L166) | Unresolved argument of drizzle-orm#sql.raw |
| 2 | `DRIZZLE-010` | [src/database/open-database.ts:27](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/database/open-database.ts#L27) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 3 | `NEST-DI-002` | [src/app.setup.ts:15](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/app.setup.ts#L15) | Unresolved lookup lifetime |
| 4 | `NEST-DI-003` | [src/app.setup.ts:15](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/app.setup.ts#L15) | Unresolved lookup lifetime |
| 5 | `NEST-DI-006` | [src/common/guards/access-token.guard.ts:17](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/common/guards/access-token.guard.ts#L17) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/common/guards/access-token.guard.ts:18](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/common/guards/access-token.guard.ts#L18) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/common/guards/roles.guard.ts:15](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/common/guards/roles.guard.ts#L15) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/config/app-config.service.ts:8](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/config/app-config.service.ts#L8) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:34](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/auth/auth.service.ts#L34) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/modules/chat/chat.gateway.ts:49](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/chat/chat.gateway.ts#L49) | Unsupported or implicit key |
| 11 | `NEST-DI-009` | [src/common/guards/access-token.guard.ts:17](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/common/guards/access-token.guard.ts#L17) | Unsupported or implicit key |
| 12 | `NEST-DI-009` | [src/common/guards/access-token.guard.ts:18](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/common/guards/access-token.guard.ts#L18) | Unsupported or implicit key |
| 13 | `NEST-DI-009` | [src/common/guards/roles.guard.ts:15](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/common/guards/roles.guard.ts#L15) | Unsupported or implicit key |
| 14 | `NEST-GLOBAL-001` | [src/app.module.ts:47](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/app.module.ts#L47) | Unresolved shared registration |
| 15 | `NEST-GLOBAL-002` | [src/app.module.ts:47](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/app.module.ts#L47) | Unresolved shared registration |
| 16 | `NEST-GLOBAL-003` | [src/app.module.ts:47](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/app.module.ts#L47) | Unresolved shared registration |
| 17 | `NEST-INT-001` | [src/modules/uploads/uploads.controller.ts:35](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/uploads/uploads.controller.ts#L35) | Unresolved callable member intercept |
| 18 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:90](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/auth/auth.service.ts#L90) | Unresolved payload or options |
| 19 | `NEST-MOD-001` | [src/app.module.ts:25](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/app.module.ts#L25) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [src/config/config.module.ts:8](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/config/config.module.ts#L8) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:13](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/auth/auth.module.ts#L13) | Unresolved import marker |
| 22 | `NEST-MOD-002` | [src/app.module.ts:25](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/app.module.ts#L25) | Unresolved import marker |
| 23 | `NEST-MOD-002` | [src/config/config.module.ts:8](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/config/config.module.ts#L8) | Unresolved import marker |
| 24 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:13](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/auth/auth.module.ts#L13) | Unresolved import marker |
| 25 | `NEST-MOD-003` | [src/app.module.ts:25](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/app.module.ts#L25) | Unresolved import marker |
| 26 | `NEST-MOD-003` | [src/config/config.module.ts:8](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/config/config.module.ts#L8) | Unresolved import marker |
| 27 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:13](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/auth/auth.module.ts#L13) | Unresolved import marker |
| 28 | `NEST-MOD-004` | [src/app.module.ts:25](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/app.module.ts#L25) | Unresolved collection entry |
| 29 | `NEST-MOD-004` | [src/config/config.module.ts:8](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/config/config.module.ts#L8) | Unresolved collection entry |
| 30 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:13](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/auth/auth.module.ts#L13) | Unresolved collection entry |
| 31 | `NEST-MOD-005` | [src/app.module.ts:25](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/app.module.ts#L25) | Unresolved collection entry |
| 32 | `NEST-MOD-005` | [src/config/config.module.ts:8](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/config/config.module.ts#L8) | Unresolved collection entry |
| 33 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:13](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/auth/auth.module.ts#L13) | Unresolved collection entry |
| 34 | `NEST-MOD-008` | [src/modules/auth/auth.module.ts:23](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/auth/auth.module.ts#L23) | Unresolved collection entry |
| 35 | `NEST-MOD-009` | [src/modules/auth/auth.module.ts:23](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/auth/auth.module.ts#L23) | Unresolved local export token |
| 36 | `NEST-OAS-006` | [src/app.setup.ts:50](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/app.setup.ts#L50) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 37 | `NEST-REFLECTOR-001` | [src/common/guards/access-token.guard.ts:24](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/common/guards/access-token.guard.ts#L24) | Unresolved argument of @nestjs/core#Reflector |
| 38 | `NEST-REFLECTOR-001` | [src/common/guards/roles.guard.ts:18](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/common/guards/roles.guard.ts#L18) | Unresolved argument of @nestjs/core#Reflector |
| 39 | `NEST-WS-006` | [src/modules/chat/chat.gateway.ts:78](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/chat/chat.gateway.ts#L78) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 40 | `NEST-WS-006` | [src/modules/chat/chat.gateway.ts:86](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/chat/chat.gateway.ts#L86) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 41 | `NEST-WS-006` | [src/modules/chat/chat.gateway.ts:93](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/chat/chat.gateway.ts#L93) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 42 | `NEST-WS-006` | [src/modules/chat/chat.gateway.ts:105](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/chat/chat.gateway.ts#L105) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 43 | `NEST-WS-006` | [src/modules/chat/chat.gateway.ts:121](https://github.com/vaseem148/property-rental-platform-be/blob/8b5081ffb4f15dba495324ba0230f8c82e3ab441/src/modules/chat/chat.gateway.ts#L121) | Unresolved argument of @nestjs/websockets#SubscribeMessage |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 390 | 0 | 0 |
| `@nestjs/core` | 12.7.0 | 0 | 230 | 34 | 4 |
| `zod` | 4.6.7 | 0 | 26 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 15 | 0 | 0 |
| `@nestjs/websockets` | 12.7.0 | 0 | 7 | 5 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 10 | 2 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 11 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 3 | 1 | 3 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `pg` | 8.23.1 | 0 | 3 | 0 | 0 |
| `@anthropic-ai/sdk` | 1.21.0 | 0 | 1 | 0 | 1 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 1 | 0 |
| `@nestjs/testing` | 12.7.0 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **704** | **43** | **9** |

<details>
<summary>Results by rule (80 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 1 | 0 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 1 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 10 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 1 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 12 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 2 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 39 | 6 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 42 | 3 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 2 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 1 | 0 | 3 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 16 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 16 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 16 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 16 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 16 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 21 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 12 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 7 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 7 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 4 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 4 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 5 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 5 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 237 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 75 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 76 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 15 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@electric-sql/pglite`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/multer`, `@types/node`, `@types/pg`, `@types/supertest`, `bcryptjs`, `class-transformer`, `class-validator`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `globals`, `jest`, `prettier`, `reflect-metadata`, `socket.io-client`, `source-map-support`, `ts-jest`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/vaseem148/property-rental-platform-be.git
cd property-rental-platform-be
git checkout 8b5081ffb4f15dba495324ba0230f8c82e3ab441
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
