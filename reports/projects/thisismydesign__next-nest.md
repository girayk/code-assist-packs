# thisismydesign/next-nest

The scan reported no problems. 76 of the 478 checks stayed open.

| | |
|---|---|
| Project | [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest), "Next.js + NestJS MVC monolith" |
| Commit | [`ac575c0`](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 65 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 478 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 187 | The code follows the rule |
| Open | 76 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 215 | The rule does not concern this place or the installed version |
| **Total** | **478** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [thisismydesign__next-nest.csv](thisismydesign__next-nest.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 26 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 16 | Another function builds it. |
| A configuration value cannot be read | 8 | For example, a function builds the configuration. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **76** | |

<details>
<summary>All 76 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CONFIG-005` | [src/server/app/app.module.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L16) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 2 | `NEST-DI-002` | [src/server/main.ts:13](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/main.ts#L13) | Unresolved lookup lifetime |
| 3 | `NEST-DI-003` | [src/server/main.ts:13](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/main.ts#L13) | Unresolved lookup lifetime |
| 4 | `NEST-DI-006` | [src/server/app/auth/cognito.strategy.ts:21](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/cognito.strategy.ts#L21) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/server/app/auth/google.strategy.ts:12](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/google.strategy.ts#L12) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/server/app/auth/jwt.strategy.ts:13](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/jwt.strategy.ts#L13) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/server/app/auth/session.service.ts:11](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/session.service.ts#L11) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/server/app/auth/session.service.ts:12](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/session.service.ts#L12) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/server/app/jobs/jobs.service.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/jobs/jobs.service.ts#L16) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/server/app/orders/orders.service.ts:19](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/orders/orders.service.ts#L19) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/server/app/things/things.service.ts:11](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/things/things.service.ts#L11) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/server/app/users/users.service.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/users/users.service.ts#L16) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/server/view/view.service.ts:13](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/view/view.service.ts#L13) | Unsupported or implicit key |
| 14 | `NEST-GQL-006` | [src/server/app/app.module.ts:17](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L17) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRootAsync |
| 15 | `NEST-GUARD-001` | [src/server/app/auth/auth.controller.ts:12](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.controller.ts#L12) | Unresolved callable member canActivate |
| 16 | `NEST-GUARD-001` | [src/server/app/auth/auth.controller.ts:18](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.controller.ts#L18) | Unresolved callable member canActivate |
| 17 | `NEST-JWT-001` | [src/server/app/auth/session.service.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/session.service.ts#L16) | Unresolved payload or options |
| 18 | `NEST-MOD-001` | [src/server/app/app.module.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L16) | Unresolved import marker |
| 19 | `NEST-MOD-001` | [src/server/app/app.module.ts:17](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L17) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [src/server/app/app.module.ts:26](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L26) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [src/server/app/auth/auth.module.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.module.ts#L16) | Unresolved import marker |
| 22 | `NEST-MOD-001` | [src/server/app/auth/auth.module.ts:17](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.module.ts#L17) | Unresolved import marker |
| 23 | `NEST-MOD-001` | [src/server/app/orders/orders.module.ts:12](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/orders/orders.module.ts#L12) | Unresolved import marker |
| 24 | `NEST-MOD-001` | [src/server/app/things/things.module.ts:9](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/things/things.module.ts#L9) | Unresolved import marker |
| 25 | `NEST-MOD-001` | [src/server/app/users/users.module.ts:9](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/users/users.module.ts#L9) | Unresolved import marker |
| 26 | `NEST-MOD-002` | [src/server/app/app.module.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L16) | Unresolved import marker |
| 27 | `NEST-MOD-002` | [src/server/app/app.module.ts:17](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L17) | Unresolved import marker |
| 28 | `NEST-MOD-002` | [src/server/app/app.module.ts:26](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L26) | Unresolved import marker |
| 29 | `NEST-MOD-002` | [src/server/app/auth/auth.module.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.module.ts#L16) | Unresolved import marker |
| 30 | `NEST-MOD-002` | [src/server/app/auth/auth.module.ts:17](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.module.ts#L17) | Unresolved import marker |
| 31 | `NEST-MOD-002` | [src/server/app/orders/orders.module.ts:12](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/orders/orders.module.ts#L12) | Unresolved import marker |
| 32 | `NEST-MOD-002` | [src/server/app/things/things.module.ts:9](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/things/things.module.ts#L9) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [src/server/app/users/users.module.ts:9](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/users/users.module.ts#L9) | Unresolved import marker |
| 34 | `NEST-MOD-003` | [src/server/app/app.module.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L16) | Unresolved import marker |
| 35 | `NEST-MOD-003` | [src/server/app/app.module.ts:17](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L17) | Unresolved import marker |
| 36 | `NEST-MOD-003` | [src/server/app/app.module.ts:26](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L26) | Unresolved import marker |
| 37 | `NEST-MOD-003` | [src/server/app/auth/auth.module.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.module.ts#L16) | Unresolved import marker |
| 38 | `NEST-MOD-003` | [src/server/app/auth/auth.module.ts:17](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.module.ts#L17) | Unresolved import marker |
| 39 | `NEST-MOD-003` | [src/server/app/orders/orders.module.ts:12](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/orders/orders.module.ts#L12) | Unresolved import marker |
| 40 | `NEST-MOD-003` | [src/server/app/things/things.module.ts:9](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/things/things.module.ts#L9) | Unresolved import marker |
| 41 | `NEST-MOD-003` | [src/server/app/users/users.module.ts:9](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/users/users.module.ts#L9) | Unresolved import marker |
| 42 | `NEST-MOD-004` | [src/server/app/app.module.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L16) | Unresolved collection entry |
| 43 | `NEST-MOD-004` | [src/server/app/app.module.ts:17](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L17) | Unresolved collection entry |
| 44 | `NEST-MOD-004` | [src/server/app/app.module.ts:26](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L26) | Unresolved collection entry |
| 45 | `NEST-MOD-004` | [src/server/app/auth/auth.module.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.module.ts#L16) | Unresolved collection entry |
| 46 | `NEST-MOD-004` | [src/server/app/auth/auth.module.ts:17](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.module.ts#L17) | Unresolved collection entry |
| 47 | `NEST-MOD-004` | [src/server/app/orders/orders.module.ts:12](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/orders/orders.module.ts#L12) | Unresolved collection entry |
| 48 | `NEST-MOD-004` | [src/server/app/things/things.module.ts:9](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/things/things.module.ts#L9) | Unresolved collection entry |
| 49 | `NEST-MOD-004` | [src/server/app/users/users.module.ts:9](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/users/users.module.ts#L9) | Unresolved collection entry |
| 50 | `NEST-MOD-005` | [src/server/app/app.module.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L16) | Unresolved collection entry |
| 51 | `NEST-MOD-005` | [src/server/app/app.module.ts:17](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L17) | Unresolved collection entry |
| 52 | `NEST-MOD-005` | [src/server/app/app.module.ts:26](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.module.ts#L26) | Unresolved collection entry |
| 53 | `NEST-MOD-005` | [src/server/app/auth/auth.module.ts:16](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.module.ts#L16) | Unresolved collection entry |
| 54 | `NEST-MOD-005` | [src/server/app/auth/auth.module.ts:17](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.module.ts#L17) | Unresolved collection entry |
| 55 | `NEST-MOD-005` | [src/server/app/orders/orders.module.ts:12](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/orders/orders.module.ts#L12) | Unresolved collection entry |
| 56 | `NEST-MOD-005` | [src/server/app/things/things.module.ts:9](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/things/things.module.ts#L9) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [src/server/app/users/users.module.ts:9](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/users/users.module.ts#L9) | Unresolved collection entry |
| 58 | `NEST-PASSPORT-001` | [src/server/app/auth/cognito.strategy.ts:17](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/cognito.strategy.ts#L17) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 59 | `NEST-PASSPORT-001` | [src/server/app/auth/google.strategy.ts:10](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/google.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 60 | `NEST-PASSPORT-001` | [src/server/app/auth/jwt.strategy.ts:11](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/jwt.strategy.ts#L11) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 61 | `NEST-RESP-001` | [src/server/app/app.controller.ts:8](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.controller.ts#L8) | Unresolved application route settings |
| 62 | `NEST-RESP-001` | [src/server/app/auth/auth.controller.ts:23](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.controller.ts#L23) | Unresolved application route settings |
| 63 | `NEST-RESP-002` | [src/server/app/app.controller.ts:8](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.controller.ts#L8) | Unresolved application route settings |
| 64 | `NEST-RESP-002` | [src/server/app/auth/auth.controller.ts:23](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.controller.ts#L23) | Unresolved application route settings |
| 65 | `NEST-ROUTE-001` | [src/server/app/app.controller.ts:8](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.controller.ts#L8) | Unresolved application route settings |
| 66 | `NEST-ROUTE-001` | [src/server/app/auth/auth.controller.ts:23](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.controller.ts#L23) | Unresolved application route settings |
| 67 | `NEST-ROUTE-002` | [src/server/app/app.controller.ts:8](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/app.controller.ts#L8) | Unresolved application route settings |
| 68 | `NEST-ROUTE-002` | [src/server/app/auth/auth.controller.ts:23](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/auth/auth.controller.ts#L23) | Unresolved application route settings |
| 69 | `NEXT-LINK-001` | [src/client/components/layout.tsx:21](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/client/components/layout.tsx#L21) | Cannot verify next/link#default href, as |
| 70 | `PGBOSS-002` | [src/server/app/jobs/jobs.service.ts:32](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/jobs/jobs.service.ts#L32) | Unresolved argument of pg-boss#PgBoss |
| 71 | `PGBOSS-003` | [src/server/app/jobs/jobs.service.ts:40](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/jobs/jobs.service.ts#L40) | Unresolved argument of pg-boss#PgBoss |
| 72 | `PGBOSS-007` | [src/server/app/jobs/jobs.service.ts:32](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/jobs/jobs.service.ts#L32) | Unresolved argument of pg-boss#PgBoss |
| 73 | `PGBOSS-008` | [src/server/app/jobs/jobs.service.ts:32](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/jobs/jobs.service.ts#L32) | Unresolved argument of pg-boss#PgBoss |
| 74 | `TYPEORM-007` | [src/server/app/orders/orders.service.ts:26](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/orders/orders.service.ts#L26) | Cannot verify typeorm#Repository where |
| 75 | `TYPEORM-007` | [src/server/app/things/things.service.ts:18](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/things/things.service.ts#L18) | Cannot verify typeorm#Repository where |
| 76 | `TYPEORM-009` | [src/server/app/orders/orders.service.ts:34](https://github.com/thisismydesign/next-nest/blob/ac575c026215d365fd789289f65807a40d6c4ee7/src/server/app/orders/orders.service.ts#L34) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.3 | 0 | 0 | 1 | 198 |
| `@nestjs/core` | 12.3.2 | 0 | 106 | 62 | 0 |
| `supertest` | 7.3.1 | 0 | 33 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `zod` | 4.6.7 | 0 | 11 | 0 | 0 |
| `vitest` | 5.0.5 | 0 | 10 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 8 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 5 | 1 | 0 |
| `pg-boss` | 12.38.0 | 0 | 2 | 4 | 0 |
| `typeorm` | 1.1.2 | 0 | 2 | 3 | 0 |
| `@nestjs/jwt` | 12.0.3 | 0 | 2 | 1 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 3 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 3 | 0 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/graphql` | 14.1.0 | 0 | 0 | 1 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 1 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 1 | 0 | 0 |
| `react` | 19.3.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **187** | **76** | **215** |

<details>
<summary>Results by rule (78 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 11 | 10 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 21 | 0 | 0 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 4 | 2 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 9 | 8 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 9 | 8 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 9 | 8 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 9 | 8 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 9 | 8 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 13 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 4 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 3 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 2 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 2 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 2 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 3 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 3 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 99 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 99 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 1 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 0 | 1 | 0 |
| [`PGBOSS-003`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) | 0 | 0 | 1 | 0 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 1 | 0 | 0 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 0 | 1 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 17 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 7 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 2 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 1 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 9 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `graphql` 16.14.2 (rules cover 17.x), `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `react`, `react-dom`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@eslint/js`, `@faker-js/faker`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@next/eslint-plugin-next`, `@playwright/test`, `@types/cookie-parser`, `@types/express`, `@types/node`, `@types/passport-google-oauth20`, `@types/passport-jwt`, `@types/passport-oauth2`, `@types/react`, `@types/react-dom`, `@types/supertest`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `fishery`, `graphql-zeus`, `nest-commander`, `passport-google-oauth20`, `passport-jwt`, `passport-oauth2`, `prettier`, `reflect-metadata`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/thisismydesign/next-nest.git
cd next-nest
git checkout ac575c026215d365fd789289f65807a40d6c4ee7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
