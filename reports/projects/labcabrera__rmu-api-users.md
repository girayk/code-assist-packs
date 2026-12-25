# labcabrera/rmu-api-users

The scan reported no problems. 170 of the 1,267 checks stayed open.

| | |
|---|---|
| Project | [labcabrera/rmu-api-users](https://github.com/labcabrera/rmu-api-users), "User API for RMU" |
| Commit | [`0d0ce2d`](https://github.com/labcabrera/rmu-api-users/tree/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 226 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,267 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,062 | The code follows the rule |
| Open | 170 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 35 | The rule does not concern this place or the installed version |
| **Total** | **1,267** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [labcabrera__rmu-api-users.csv](labcabrera__rmu-api-users.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 78 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 60 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 32 | Another function builds it. |
| **Total** | **170** | |

<details>
<summary>All 170 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CONFIG-005` | [src/app.module.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/app.module.ts#L15) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 2 | `NEST-CQRS-004` | [src/modules/activation-code/interfaces/http/activation-code.controller.ts:53](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/interfaces/http/activation-code.controller.ts#L53) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 3 | `NEST-CQRS-004` | [src/modules/activation-code/interfaces/http/activation-code.controller.ts:134](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/interfaces/http/activation-code.controller.ts#L134) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 4 | `NEST-CQRS-004` | [src/modules/activation-code/interfaces/http/activation-code.controller.ts:152](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/interfaces/http/activation-code.controller.ts#L152) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 5 | `NEST-CQRS-004` | [src/modules/activation-code/interfaces/http/activation-code.controller.ts:172](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/interfaces/http/activation-code.controller.ts#L172) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 6 | `NEST-CQRS-004` | [src/modules/friendship/interfaces/http/friend-invite.controller.ts:45](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friend-invite.controller.ts#L45) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 7 | `NEST-CQRS-004` | [src/modules/friendship/interfaces/http/friend-invite.controller.ts:95](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friend-invite.controller.ts#L95) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 8 | `NEST-CQRS-004` | [src/modules/friendship/interfaces/http/friend-invite.controller.ts:112](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friend-invite.controller.ts#L112) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 9 | `NEST-CQRS-004` | [src/modules/friendship/interfaces/http/friendship.controller.ts:49](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friendship.controller.ts#L49) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 10 | `NEST-CQRS-004` | [src/modules/friendship/interfaces/http/friendship.controller.ts:126](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friendship.controller.ts#L126) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 11 | `NEST-CQRS-004` | [src/modules/friendship/interfaces/http/friendship.controller.ts:144](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friendship.controller.ts#L144) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 12 | `NEST-CQRS-004` | [src/modules/user-message/interfaces/http/user-message.controller.ts:62](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/interfaces/http/user-message.controller.ts#L62) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 13 | `NEST-CQRS-004` | [src/modules/user-message/interfaces/http/user-message.controller.ts:78](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/interfaces/http/user-message.controller.ts#L78) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 14 | `NEST-CQRS-004` | [src/modules/user-message/interfaces/http/user-message.controller.ts:97](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/interfaces/http/user-message.controller.ts#L97) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 15 | `NEST-CQRS-004` | [src/modules/user/application/cqrs/handlers/update-current-user.handler.ts:53](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/application/cqrs/handlers/update-current-user.handler.ts#L53) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 16 | `NEST-CQRS-004` | [src/modules/user/interfaces/http/user.controller.ts:76](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/interfaces/http/user.controller.ts#L76) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 17 | `NEST-CQRS-004` | [src/modules/user/interfaces/http/user.controller.ts:126](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/interfaces/http/user.controller.ts#L126) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 18 | `NEST-CQRS-004` | [src/modules/user/interfaces/http/user.controller.ts:145](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/interfaces/http/user.controller.ts#L145) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 19 | `NEST-CQRS-005` | [src/modules/activation-code/interfaces/http/activation-code.controller.ts:70](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/interfaces/http/activation-code.controller.ts#L70) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 20 | `NEST-CQRS-005` | [src/modules/activation-code/interfaces/http/activation-code.controller.ts:85](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/interfaces/http/activation-code.controller.ts#L85) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 21 | `NEST-CQRS-005` | [src/modules/activation-code/interfaces/http/activation-code.controller.ts:100](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/interfaces/http/activation-code.controller.ts#L100) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 22 | `NEST-CQRS-005` | [src/modules/friendship/interfaces/http/friend-invite.controller.ts:60](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friend-invite.controller.ts#L60) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 23 | `NEST-CQRS-005` | [src/modules/friendship/interfaces/http/friend-invite.controller.ts:75](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friend-invite.controller.ts#L75) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 24 | `NEST-CQRS-005` | [src/modules/friendship/interfaces/http/friendship.controller.ts:64](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friendship.controller.ts#L64) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 25 | `NEST-CQRS-005` | [src/modules/friendship/interfaces/http/friendship.controller.ts:86](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friendship.controller.ts#L86) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 26 | `NEST-CQRS-005` | [src/modules/friendship/interfaces/http/friendship.controller.ts:103](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friendship.controller.ts#L103) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 27 | `NEST-CQRS-005` | [src/modules/stats/interfaces/http/stats.controller.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/interfaces/http/stats.controller.ts#L28) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 28 | `NEST-CQRS-005` | [src/modules/user-message/interfaces/http/user-message.controller.ts:42](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/interfaces/http/user-message.controller.ts#L42) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 29 | `NEST-CQRS-005` | [src/modules/user/interfaces/http/user.controller.ts:57](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/interfaces/http/user.controller.ts#L57) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 30 | `NEST-CQRS-005` | [src/modules/user/interfaces/http/user.controller.ts:91](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/interfaces/http/user.controller.ts#L91) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 31 | `NEST-CQRS-005` | [src/modules/user/interfaces/http/user.controller.ts:106](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/interfaces/http/user.controller.ts#L106) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 32 | `NEST-DI-002` | [src/bootstrap/http.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/bootstrap/http.ts#L20) | Unresolved lookup lifetime |
| 33 | `NEST-DI-003` | [src/bootstrap/http.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/bootstrap/http.ts#L20) | Unresolved lookup lifetime |
| 34 | `NEST-DI-006` | [src/modules/activation-code/application/cqrs/handlers/create-activation-code.handler.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/application/cqrs/handlers/create-activation-code.handler.ts#L28) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/modules/activation-code/infrastructure/db/mongo.activation-code.repository.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/infrastructure/db/mongo.activation-code.repository.ts#L15) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/modules/activation-code/interfaces/http/activation-code.controller.ts:30](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/interfaces/http/activation-code.controller.ts#L30) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/modules/activation-code/interfaces/http/activation-code.controller.ts:31](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/interfaces/http/activation-code.controller.ts#L31) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/modules/friendship/infrastructure/db/mongo.friend-invite.repository.ts:12](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/infrastructure/db/mongo.friend-invite.repository.ts#L12) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/modules/friendship/infrastructure/db/mongo.friendship.repository.ts:14](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/infrastructure/db/mongo.friendship.repository.ts#L14) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/modules/friendship/interfaces/http/friend-invite.controller.ts:27](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friend-invite.controller.ts#L27) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/modules/friendship/interfaces/http/friend-invite.controller.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friend-invite.controller.ts#L28) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [src/modules/friendship/interfaces/http/friendship.controller.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friendship.controller.ts#L28) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/modules/friendship/interfaces/http/friendship.controller.ts:29](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/interfaces/http/friendship.controller.ts#L29) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/modules/shared/infrastructure/http/http-client.ts:65](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/infrastructure/http/http-client.ts#L65) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [src/modules/shared/infrastructure/messaging/kafka-producer.service.ts:17](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/infrastructure/messaging/kafka-producer.service.ts#L17) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/modules/shared/infrastructure/security/jwt.strategy.ts:43](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/infrastructure/security/jwt.strategy.ts#L43) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [src/modules/shared/infrastructure/security/token.service.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/infrastructure/security/token.service.ts#L20) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [src/modules/shared/interfaces/http/health.controller.ts:11](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/interfaces/http/health.controller.ts#L11) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [src/modules/shared/interfaces/http/health.controller.ts:12](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/interfaces/http/health.controller.ts#L12) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [src/modules/shared/interfaces/http/health.controller.ts:13](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/interfaces/http/health.controller.ts#L13) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [src/modules/stats/infrastructure/db/mongo.stats.reader.ts:16](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/infrastructure/db/mongo.stats.reader.ts#L16) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [src/modules/stats/infrastructure/db/mongo.stats.reader.ts:17](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/infrastructure/db/mongo.stats.reader.ts#L17) | Unsupported or implicit key |
| 53 | `NEST-DI-006` | [src/modules/stats/interfaces/http/stats.controller.ts:16](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/interfaces/http/stats.controller.ts#L16) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [src/modules/user-message/infrastructure/db/mongo.user-message.repository.ts:12](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/infrastructure/db/mongo.user-message.repository.ts#L12) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [src/modules/user-message/interfaces/http/user-message.controller.ts:25](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/interfaces/http/user-message.controller.ts#L25) | Unsupported or implicit key |
| 56 | `NEST-DI-006` | [src/modules/user-message/interfaces/http/user-message.controller.ts:26](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/interfaces/http/user-message.controller.ts#L26) | Unsupported or implicit key |
| 57 | `NEST-DI-006` | [src/modules/user/application/cqrs/handlers/update-current-user.handler.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/application/cqrs/handlers/update-current-user.handler.ts#L20) | Unsupported or implicit key |
| 58 | `NEST-DI-006` | [src/modules/user/infrastructure/api-clients/keycloak.iam-user.adapter.ts:25](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/infrastructure/api-clients/keycloak.iam-user.adapter.ts#L25) | Unsupported or implicit key |
| 59 | `NEST-DI-006` | [src/modules/user/infrastructure/db/mongo.user.repository.ts:24](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/infrastructure/db/mongo.user.repository.ts#L24) | Unsupported or implicit key |
| 60 | `NEST-DI-006` | [src/modules/user/interfaces/http/user.controller.ts:43](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/interfaces/http/user.controller.ts#L43) | Unsupported or implicit key |
| 61 | `NEST-DI-006` | [src/modules/user/interfaces/http/user.controller.ts:44](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/interfaces/http/user.controller.ts#L44) | Unsupported or implicit key |
| 62 | `NEST-DI-009` | [src/modules/activation-code/infrastructure/db/mongo.activation-code.repository.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/infrastructure/db/mongo.activation-code.repository.ts#L15) | Unsupported or implicit key |
| 63 | `NEST-DI-009` | [src/modules/friendship/infrastructure/db/mongo.friend-invite.repository.ts:12](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/infrastructure/db/mongo.friend-invite.repository.ts#L12) | Unsupported or implicit key |
| 64 | `NEST-DI-009` | [src/modules/friendship/infrastructure/db/mongo.friendship.repository.ts:14](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/infrastructure/db/mongo.friendship.repository.ts#L14) | Unsupported or implicit key |
| 65 | `NEST-DI-009` | [src/modules/stats/infrastructure/db/mongo.stats.reader.ts:16](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/infrastructure/db/mongo.stats.reader.ts#L16) | Unsupported or implicit key |
| 66 | `NEST-DI-009` | [src/modules/stats/infrastructure/db/mongo.stats.reader.ts:17](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/infrastructure/db/mongo.stats.reader.ts#L17) | Unsupported or implicit key |
| 67 | `NEST-DI-009` | [src/modules/user-message/infrastructure/db/mongo.user-message.repository.ts:12](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/infrastructure/db/mongo.user-message.repository.ts#L12) | Unsupported or implicit key |
| 68 | `NEST-DI-009` | [src/modules/user/infrastructure/api-clients/keycloak.iam-user.adapter.ts:25](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/infrastructure/api-clients/keycloak.iam-user.adapter.ts#L25) | Unsupported or implicit key |
| 69 | `NEST-DI-009` | [src/modules/user/infrastructure/db/mongo.user.repository.ts:24](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/infrastructure/db/mongo.user.repository.ts#L24) | Unsupported or implicit key |
| 70 | `NEST-GLOBAL-001` | [src/modules/shared/shared.module.ts:34](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L34) | Unresolved shared registration |
| 71 | `NEST-GLOBAL-002` | [src/modules/shared/shared.module.ts:34](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L34) | Unresolved shared registration |
| 72 | `NEST-GLOBAL-003` | [src/modules/shared/shared.module.ts:34](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L34) | Unresolved shared registration |
| 73 | `NEST-HEALTH-002` | [src/modules/shared/interfaces/http/health.controller.ts:21](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/interfaces/http/health.controller.ts#L21) | Unresolved unit value |
| 74 | `NEST-HEALTH-002` | [src/modules/shared/interfaces/http/health.controller.ts:22](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/interfaces/http/health.controller.ts#L22) | Unresolved unit value |
| 75 | `NEST-MOD-001` | [src/app.module.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/app.module.ts#L15) | Unresolved import marker |
| 76 | `NEST-MOD-001` | [src/app.module.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/app.module.ts#L20) | Unresolved import marker |
| 77 | `NEST-MOD-001` | [src/modules/activation-code/activation-code.module.ts:31](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/activation-code.module.ts#L31) | Unresolved import marker |
| 78 | `NEST-MOD-001` | [src/modules/activation-code/activation-code.module.ts:32](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/activation-code.module.ts#L32) | Unresolved import marker |
| 79 | `NEST-MOD-001` | [src/modules/friendship/friendship.module.ts:50](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/friendship.module.ts#L50) | Unresolved import marker |
| 80 | `NEST-MOD-001` | [src/modules/friendship/friendship.module.ts:51](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/friendship.module.ts#L51) | Unresolved import marker |
| 81 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L19) | Unresolved import marker |
| 82 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L20) | Unresolved import marker |
| 83 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:21](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L21) | Unresolved import marker |
| 84 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:23](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L23) | Unresolved import marker |
| 85 | `NEST-MOD-001` | [src/modules/stats/stats.module.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/stats.module.ts#L15) | Unresolved import marker |
| 86 | `NEST-MOD-001` | [src/modules/stats/stats.module.ts:16](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/stats.module.ts#L16) | Unresolved import marker |
| 87 | `NEST-MOD-001` | [src/modules/user-message/user-message.module.ts:23](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/user-message.module.ts#L23) | Unresolved import marker |
| 88 | `NEST-MOD-001` | [src/modules/user-message/user-message.module.ts:24](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/user-message.module.ts#L24) | Unresolved import marker |
| 89 | `NEST-MOD-001` | [src/modules/user/user.module.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/user.module.ts#L28) | Unresolved import marker |
| 90 | `NEST-MOD-001` | [src/modules/user/user.module.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/user.module.ts#L28) | Unresolved import marker |
| 91 | `NEST-MOD-002` | [src/app.module.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/app.module.ts#L15) | Unresolved import marker |
| 92 | `NEST-MOD-002` | [src/app.module.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/app.module.ts#L20) | Unresolved import marker |
| 93 | `NEST-MOD-002` | [src/modules/activation-code/activation-code.module.ts:31](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/activation-code.module.ts#L31) | Unresolved import marker |
| 94 | `NEST-MOD-002` | [src/modules/activation-code/activation-code.module.ts:32](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/activation-code.module.ts#L32) | Unresolved import marker |
| 95 | `NEST-MOD-002` | [src/modules/friendship/friendship.module.ts:50](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/friendship.module.ts#L50) | Unresolved import marker |
| 96 | `NEST-MOD-002` | [src/modules/friendship/friendship.module.ts:51](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/friendship.module.ts#L51) | Unresolved import marker |
| 97 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L19) | Unresolved import marker |
| 98 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L20) | Unresolved import marker |
| 99 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:21](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L21) | Unresolved import marker |
| 100 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:23](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L23) | Unresolved import marker |
| 101 | `NEST-MOD-002` | [src/modules/stats/stats.module.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/stats.module.ts#L15) | Unresolved import marker |
| 102 | `NEST-MOD-002` | [src/modules/stats/stats.module.ts:16](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/stats.module.ts#L16) | Unresolved import marker |
| 103 | `NEST-MOD-002` | [src/modules/user-message/user-message.module.ts:23](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/user-message.module.ts#L23) | Unresolved import marker |
| 104 | `NEST-MOD-002` | [src/modules/user-message/user-message.module.ts:24](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/user-message.module.ts#L24) | Unresolved import marker |
| 105 | `NEST-MOD-002` | [src/modules/user/user.module.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/user.module.ts#L28) | Unresolved import marker |
| 106 | `NEST-MOD-002` | [src/modules/user/user.module.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/user.module.ts#L28) | Unresolved import marker |
| 107 | `NEST-MOD-003` | [src/app.module.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/app.module.ts#L15) | Unresolved import marker |
| 108 | `NEST-MOD-003` | [src/app.module.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/app.module.ts#L20) | Unresolved import marker |
| 109 | `NEST-MOD-003` | [src/modules/activation-code/activation-code.module.ts:31](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/activation-code.module.ts#L31) | Unresolved import marker |
| 110 | `NEST-MOD-003` | [src/modules/activation-code/activation-code.module.ts:32](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/activation-code.module.ts#L32) | Unresolved import marker |
| 111 | `NEST-MOD-003` | [src/modules/friendship/friendship.module.ts:50](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/friendship.module.ts#L50) | Unresolved import marker |
| 112 | `NEST-MOD-003` | [src/modules/friendship/friendship.module.ts:51](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/friendship.module.ts#L51) | Unresolved import marker |
| 113 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L19) | Unresolved import marker |
| 114 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L20) | Unresolved import marker |
| 115 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:21](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L21) | Unresolved import marker |
| 116 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:23](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L23) | Unresolved import marker |
| 117 | `NEST-MOD-003` | [src/modules/stats/stats.module.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/stats.module.ts#L15) | Unresolved import marker |
| 118 | `NEST-MOD-003` | [src/modules/stats/stats.module.ts:16](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/stats.module.ts#L16) | Unresolved import marker |
| 119 | `NEST-MOD-003` | [src/modules/user-message/user-message.module.ts:23](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/user-message.module.ts#L23) | Unresolved import marker |
| 120 | `NEST-MOD-003` | [src/modules/user-message/user-message.module.ts:24](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/user-message.module.ts#L24) | Unresolved import marker |
| 121 | `NEST-MOD-003` | [src/modules/user/user.module.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/user.module.ts#L28) | Unresolved import marker |
| 122 | `NEST-MOD-003` | [src/modules/user/user.module.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/user.module.ts#L28) | Unresolved import marker |
| 123 | `NEST-MOD-004` | [src/app.module.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/app.module.ts#L15) | Unresolved collection entry |
| 124 | `NEST-MOD-004` | [src/app.module.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/app.module.ts#L20) | Unresolved collection entry |
| 125 | `NEST-MOD-004` | [src/modules/activation-code/activation-code.module.ts:31](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/activation-code.module.ts#L31) | Unresolved collection entry |
| 126 | `NEST-MOD-004` | [src/modules/activation-code/activation-code.module.ts:32](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/activation-code.module.ts#L32) | Unresolved collection entry |
| 127 | `NEST-MOD-004` | [src/modules/friendship/friendship.module.ts:50](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/friendship.module.ts#L50) | Unresolved collection entry |
| 128 | `NEST-MOD-004` | [src/modules/friendship/friendship.module.ts:51](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/friendship.module.ts#L51) | Unresolved collection entry |
| 129 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L19) | Unresolved collection entry |
| 130 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L20) | Unresolved collection entry |
| 131 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:21](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L21) | Unresolved collection entry |
| 132 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:23](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L23) | Unresolved collection entry |
| 133 | `NEST-MOD-004` | [src/modules/stats/stats.module.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/stats.module.ts#L15) | Unresolved collection entry |
| 134 | `NEST-MOD-004` | [src/modules/stats/stats.module.ts:16](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/stats.module.ts#L16) | Unresolved collection entry |
| 135 | `NEST-MOD-004` | [src/modules/user-message/user-message.module.ts:23](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/user-message.module.ts#L23) | Unresolved collection entry |
| 136 | `NEST-MOD-004` | [src/modules/user-message/user-message.module.ts:24](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/user-message.module.ts#L24) | Unresolved collection entry |
| 137 | `NEST-MOD-004` | [src/modules/user/user.module.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/user.module.ts#L28) | Unresolved collection entry |
| 138 | `NEST-MOD-004` | [src/modules/user/user.module.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/user.module.ts#L28) | Unresolved collection entry |
| 139 | `NEST-MOD-005` | [src/app.module.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/app.module.ts#L15) | Unresolved collection entry |
| 140 | `NEST-MOD-005` | [src/app.module.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/app.module.ts#L20) | Unresolved collection entry |
| 141 | `NEST-MOD-005` | [src/modules/activation-code/activation-code.module.ts:31](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/activation-code.module.ts#L31) | Unresolved collection entry |
| 142 | `NEST-MOD-005` | [src/modules/activation-code/activation-code.module.ts:32](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/activation-code.module.ts#L32) | Unresolved collection entry |
| 143 | `NEST-MOD-005` | [src/modules/friendship/friendship.module.ts:50](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/friendship.module.ts#L50) | Unresolved collection entry |
| 144 | `NEST-MOD-005` | [src/modules/friendship/friendship.module.ts:51](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/friendship.module.ts#L51) | Unresolved collection entry |
| 145 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L19) | Unresolved collection entry |
| 146 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:20](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L20) | Unresolved collection entry |
| 147 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:21](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L21) | Unresolved collection entry |
| 148 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:23](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/shared.module.ts#L23) | Unresolved collection entry |
| 149 | `NEST-MOD-005` | [src/modules/stats/stats.module.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/stats.module.ts#L15) | Unresolved collection entry |
| 150 | `NEST-MOD-005` | [src/modules/stats/stats.module.ts:16](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/stats.module.ts#L16) | Unresolved collection entry |
| 151 | `NEST-MOD-005` | [src/modules/user-message/user-message.module.ts:23](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/user-message.module.ts#L23) | Unresolved collection entry |
| 152 | `NEST-MOD-005` | [src/modules/user-message/user-message.module.ts:24](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/user-message.module.ts#L24) | Unresolved collection entry |
| 153 | `NEST-MOD-005` | [src/modules/user/user.module.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/user.module.ts#L28) | Unresolved collection entry |
| 154 | `NEST-MOD-005` | [src/modules/user/user.module.ts:28](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/user.module.ts#L28) | Unresolved collection entry |
| 155 | `NEST-MONGOOSE-002` | [src/modules/stats/infrastructure/db/mongo.stats.reader.ts:16](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/infrastructure/db/mongo.stats.reader.ts#L16) | Unresolved token in InjectModel |
| 156 | `NEST-MONGOOSE-002` | [src/modules/stats/infrastructure/db/mongo.stats.reader.ts:17](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/infrastructure/db/mongo.stats.reader.ts#L17) | Unresolved token in InjectModel |
| 157 | `NEST-MONGOOSE-005` | [src/modules/activation-code/infrastructure/db/mongo.activation-code.repository.ts:15](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/activation-code/infrastructure/db/mongo.activation-code.repository.ts#L15) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 158 | `NEST-MONGOOSE-005` | [src/modules/friendship/infrastructure/db/mongo.friend-invite.repository.ts:12](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/infrastructure/db/mongo.friend-invite.repository.ts#L12) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 159 | `NEST-MONGOOSE-005` | [src/modules/friendship/infrastructure/db/mongo.friendship.repository.ts:14](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/friendship/infrastructure/db/mongo.friendship.repository.ts#L14) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 160 | `NEST-MONGOOSE-005` | [src/modules/stats/infrastructure/db/mongo.stats.reader.ts:16](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/infrastructure/db/mongo.stats.reader.ts#L16) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 161 | `NEST-MONGOOSE-005` | [src/modules/stats/infrastructure/db/mongo.stats.reader.ts:17](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/stats/infrastructure/db/mongo.stats.reader.ts#L17) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 162 | `NEST-MONGOOSE-005` | [src/modules/user-message/infrastructure/db/mongo.user-message.repository.ts:12](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user-message/infrastructure/db/mongo.user-message.repository.ts#L12) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 163 | `NEST-MONGOOSE-005` | [src/modules/user/infrastructure/db/mongo.user.repository.ts:24](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/user/infrastructure/db/mongo.user.repository.ts#L24) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 164 | `NEST-PASSPORT-001` | [src/modules/shared/infrastructure/security/jwt.strategy.ts:42](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/src/modules/shared/infrastructure/security/jwt.strategy.ts#L42) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 165 | `SUPERTEST-001` | [test/e2e/activation-codes.e2e-spec.ts:264](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/test/e2e/activation-codes.e2e-spec.ts#L264) | Unresolved argument of supertest#default |
| 166 | `SUPERTEST-001` | [test/e2e/friendships.e2e-spec.ts:380](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/test/e2e/friendships.e2e-spec.ts#L380) | A condition decides whether supertest#default runs |
| 167 | `SUPERTEST-001` | [test/e2e/validation.e2e-spec.ts:10](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/test/e2e/validation.e2e-spec.ts#L10) | Unresolved argument of supertest#default |
| 168 | `SUPERTEST-007` | [test/e2e/activation-codes.e2e-spec.ts:264](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/test/e2e/activation-codes.e2e-spec.ts#L264) | Unresolved argument of supertest#default |
| 169 | `SUPERTEST-007` | [test/e2e/friendships.e2e-spec.ts:380](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/test/e2e/friendships.e2e-spec.ts#L380) | A condition decides whether supertest#default runs |
| 170 | `SUPERTEST-009` | [test/e2e/friendships.e2e-spec.ts:380](https://github.com/labcabrera/rmu-api-users/blob/0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe/test/e2e/friendships.e2e-spec.ts#L380) | A condition decides whether supertest#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 624 | 6 | 0 |
| `@nestjs/core` | 12.3.2 | 0 | 358 | 121 | 0 |
| `@nestjs/cqrs` | 12.1.2 | 0 | 30 | 30 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 29 |
| `@nestjs/mongoose` | 12.0.0 | 0 | 11 | 9 | 5 |
| `vitest` | 5.1.0 | 0 | 13 | 0 | 0 |
| `@nestjs/swagger` | 12.1.0 | 0 | 9 | 0 | 1 |
| `mongoose` | 9.13.2 | 0 | 7 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 1 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 3 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 2 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1,062** | **170** | **35** |

<details>
<summary>Results by rule (71 rules)</summary>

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
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 3 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 3 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 30 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 17 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 13 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 8 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 71 | 28 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 91 | 8 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 7 | 0 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 21 | 16 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 21 | 16 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 21 | 16 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 21 | 16 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 21 | 16 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 48 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 9 | 0 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 5 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 2 | 5 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 7 | 0 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 5 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-002`](https://github.com/nestjs/swagger/blob/37db774e171896d77b61c85e3c8218648a5e835d/lib/document-builder.ts#L153-L171) | 0 | 4 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-004`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L153-L171) | 0 | 4 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 9 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 144 | 3 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 328 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 144 | 2 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 7 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 5 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 6 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-kafkajs`, `@opentelemetry/instrumentation-mongodb`, `@opentelemetry/instrumentation-mongoose`, `@opentelemetry/instrumentation-runtime-node`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/sdk-node`, `@rsql/parser`, `@semantic-release/changelog`, `@semantic-release/git`, `@stoplight/spectral-cli`, `@swc/cli`, `@swc/core`, `@types/express`, `@types/node`, `@types/passport-jwt`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `husky`, `import-in-the-middle`, `joi`, `jwks-rsa`, `kafkajs`, `mongodb-memory-server`, `passport-jwt`, `prettier`, `reflect-metadata`, `semantic-release`, `semver`, `swagger-ui-express`, `typescript`, `typescript-eslint`, `unplugin-swc`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/labcabrera/rmu-api-users.git
cd rmu-api-users
git checkout 0d0ce2d3c4c2b7bc22553923ab418ffcd0e50bfe
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
