# Cydonian10/template-nestjs-cqrs

The scan reported no problems. 83 of the 278 checks stayed open.

| | |
|---|---|
| Project | [Cydonian10/template-nestjs-cqrs](https://github.com/Cydonian10/template-nestjs-cqrs) |
| Commit | [`18f3d7b`](https://github.com/Cydonian10/template-nestjs-cqrs/tree/18f3d7b74b10a8022542ffe1aeae1798401e046d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 57 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 278 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 193 | The code follows the rule |
| Open | 83 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **278** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Cydonian10__template-nestjs-cqrs.csv](Cydonian10__template-nestjs-cqrs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 39 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 27 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 16 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **83** | |

<details>
<summary>All 83 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CQRS-001` | [src/auth/commands/login/login.handler.ts:10](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/commands/login/login.handler.ts#L10) | Unresolved participant shape |
| 2 | `NEST-CQRS-001` | [src/auth/commands/register/register.handler.ts:8](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/commands/register/register.handler.ts#L8) | Unresolved participant shape |
| 3 | `NEST-CQRS-001` | [src/users/commands/create-user/create-user.handler.ts:11](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/commands/create-user/create-user.handler.ts#L11) | Unresolved participant shape |
| 4 | `NEST-CQRS-002` | [src/users/queries/list-users/list-users.handler.ts:17](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/queries/list-users/list-users.handler.ts#L17) | Unresolved participant shape |
| 5 | `NEST-CQRS-004` | [src/auth/commands/register/register.handler.ts:16](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/commands/register/register.handler.ts#L16) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 6 | `NEST-CQRS-004` | [src/auth/controllers/auth.controller.ts:60](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/controllers/auth.controller.ts#L60) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 7 | `NEST-CQRS-004` | [src/auth/controllers/auth.controller.ts:84](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/controllers/auth.controller.ts#L84) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 8 | `NEST-CQRS-004` | [src/users/controllers/users.controller.ts:84](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/controllers/users.controller.ts#L84) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 9 | `NEST-CQRS-005` | [src/users/controllers/users.controller.ts:78](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/controllers/users.controller.ts#L78) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 10 | `NEST-DI-002` | [src/main.ts:11](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/main.ts#L11) | Unresolved lookup lifetime |
| 11 | `NEST-DI-003` | [src/main.ts:11](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/main.ts#L11) | Unresolved lookup lifetime |
| 12 | `NEST-DI-006` | [src/auth/commands/login/login.handler.ts:13](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/commands/login/login.handler.ts#L13) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/auth/commands/login/login.handler.ts:14](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/commands/login/login.handler.ts#L14) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/auth/commands/login/login.handler.ts:15](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/commands/login/login.handler.ts#L15) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/auth/commands/register/register.handler.ts:11](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/commands/register/register.handler.ts#L11) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/auth/commands/register/register.handler.ts:12](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/commands/register/register.handler.ts#L12) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/auth/controllers/auth.controller.ts:26](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/controllers/auth.controller.ts#L26) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/auth/controllers/auth.controller.ts:27](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/controllers/auth.controller.ts#L27) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/auth/controllers/email-verification.controller.ts:31](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/controllers/email-verification.controller.ts#L31) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/auth/controllers/email-verification.controller.ts:32](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/controllers/email-verification.controller.ts#L32) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/auth/controllers/password-reset.controller.ts:21](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/controllers/password-reset.controller.ts#L21) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/auth/providers/email-verification.handler.ts:15](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/email-verification.handler.ts#L15) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/auth/providers/email-verification.handler.ts:16](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/email-verification.handler.ts#L16) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/auth/providers/email-verification.handler.ts:17](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/email-verification.handler.ts#L17) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/auth/providers/google-account.resolver.ts:13](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/google-account.resolver.ts#L13) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/auth/providers/google-account.resolver.ts:14](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/google-account.resolver.ts#L14) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/auth/providers/google-oidc.client.ts:13](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/google-oidc.client.ts#L13) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/auth/providers/jwt-auth.provider.ts:14](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/jwt-auth.provider.ts#L14) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/auth/providers/jwt-auth.provider.ts:16](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/jwt-auth.provider.ts#L16) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/auth/providers/password-reset.handler.ts:15](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/password-reset.handler.ts#L15) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/auth/providers/password-reset.handler.ts:16](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/password-reset.handler.ts#L16) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/auth/providers/password-reset.handler.ts:18](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/password-reset.handler.ts#L18) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/auth/services/google-login.service.ts:19](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/services/google-login.service.ts#L19) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/auth/services/google-login.service.ts:23](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/services/google-login.service.ts#L23) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/auth/services/google-login.service.ts:24](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/services/google-login.service.ts#L24) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/auth/services/oidc-flow.store.ts:7](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/services/oidc-flow.store.ts#L7) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/users/commands/create-user/create-user.handler.ts:14](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/commands/create-user/create-user.handler.ts#L14) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/users/commands/create-user/create-user.handler.ts:15](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/commands/create-user/create-user.handler.ts#L15) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/users/controllers/users.controller.ts:38](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/controllers/users.controller.ts#L38) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/users/controllers/users.controller.ts:39](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/controllers/users.controller.ts#L39) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/users/queries/list-users/list-users.handler.ts:20](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/queries/list-users/list-users.handler.ts#L20) | Unsupported or implicit key |
| 42 | `NEST-MOD-001` | [src/app.module.ts:13](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/app.module.ts#L13) | Unresolved import marker |
| 43 | `NEST-MOD-001` | [src/app.module.ts:14](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/app.module.ts#L14) | Unresolved import marker |
| 44 | `NEST-MOD-001` | [src/auth/auth.module.ts:20](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/auth.module.ts#L20) | Unresolved import marker |
| 45 | `NEST-MOD-001` | [src/config/authentication-config.module.ts:7](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/config/authentication-config.module.ts#L7) | Unresolved import marker |
| 46 | `NEST-MOD-001` | [src/config/mail-config.module.ts:7](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/config/mail-config.module.ts#L7) | Unresolved import marker |
| 47 | `NEST-MOD-001` | [src/database/database.module.ts:10](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/database/database.module.ts#L10) | Unresolved import marker |
| 48 | `NEST-MOD-001` | [src/users/users.module.ts:10](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/users.module.ts#L10) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [src/app.module.ts:13](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/app.module.ts#L13) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [src/app.module.ts:14](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/app.module.ts#L14) | Unresolved import marker |
| 51 | `NEST-MOD-002` | [src/auth/auth.module.ts:20](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/auth.module.ts#L20) | Unresolved import marker |
| 52 | `NEST-MOD-002` | [src/config/authentication-config.module.ts:7](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/config/authentication-config.module.ts#L7) | Unresolved import marker |
| 53 | `NEST-MOD-002` | [src/config/mail-config.module.ts:7](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/config/mail-config.module.ts#L7) | Unresolved import marker |
| 54 | `NEST-MOD-002` | [src/database/database.module.ts:10](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/database/database.module.ts#L10) | Unresolved import marker |
| 55 | `NEST-MOD-002` | [src/users/users.module.ts:10](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/users.module.ts#L10) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [src/app.module.ts:13](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/app.module.ts#L13) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [src/app.module.ts:14](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/app.module.ts#L14) | Unresolved import marker |
| 58 | `NEST-MOD-003` | [src/auth/auth.module.ts:20](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/auth.module.ts#L20) | Unresolved import marker |
| 59 | `NEST-MOD-003` | [src/config/authentication-config.module.ts:7](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/config/authentication-config.module.ts#L7) | Unresolved import marker |
| 60 | `NEST-MOD-003` | [src/config/mail-config.module.ts:7](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/config/mail-config.module.ts#L7) | Unresolved import marker |
| 61 | `NEST-MOD-003` | [src/database/database.module.ts:10](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/database/database.module.ts#L10) | Unresolved import marker |
| 62 | `NEST-MOD-003` | [src/users/users.module.ts:10](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/users.module.ts#L10) | Unresolved import marker |
| 63 | `NEST-MOD-004` | [src/app.module.ts:13](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/app.module.ts#L13) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [src/app.module.ts:14](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/app.module.ts#L14) | Unresolved collection entry |
| 65 | `NEST-MOD-004` | [src/auth/auth.module.ts:20](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/auth.module.ts#L20) | Unresolved collection entry |
| 66 | `NEST-MOD-004` | [src/config/authentication-config.module.ts:7](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/config/authentication-config.module.ts#L7) | Unresolved collection entry |
| 67 | `NEST-MOD-004` | [src/config/mail-config.module.ts:7](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/config/mail-config.module.ts#L7) | Unresolved collection entry |
| 68 | `NEST-MOD-004` | [src/database/database.module.ts:10](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/database/database.module.ts#L10) | Unresolved collection entry |
| 69 | `NEST-MOD-004` | [src/users/users.module.ts:10](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/users.module.ts#L10) | Unresolved collection entry |
| 70 | `NEST-MOD-005` | [src/app.module.ts:13](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/app.module.ts#L13) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [src/app.module.ts:14](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/app.module.ts#L14) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [src/auth/auth.module.ts:20](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/auth.module.ts#L20) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [src/config/authentication-config.module.ts:7](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/config/authentication-config.module.ts#L7) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [src/config/mail-config.module.ts:7](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/config/mail-config.module.ts#L7) | Unresolved collection entry |
| 75 | `NEST-MOD-005` | [src/database/database.module.ts:10](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/database/database.module.ts#L10) | Unresolved collection entry |
| 76 | `NEST-MOD-005` | [src/users/users.module.ts:10](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/users/users.module.ts#L10) | Unresolved collection entry |
| 77 | `NEST-MOD-008` | [src/database/database.module.ts:16](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/database/database.module.ts#L16) | Unresolved collection entry |
| 78 | `NEST-MOD-009` | [src/database/database.module.ts:16](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/database/database.module.ts#L16) | Unresolved local export token |
| 79 | `NEST-PIPE-002` | [src/main.ts:20](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/main.ts#L20) | Unresolved callable member transform |
| 80 | `TYPEORM-009` | [src/auth/commands/login/login.handler.ts:33](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/commands/login/login.handler.ts#L33) | Unresolved argument of typeorm#Repository |
| 81 | `TYPEORM-009` | [src/auth/providers/email-verification.handler.ts:32](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/email-verification.handler.ts#L32) | Unresolved argument of typeorm#Repository |
| 82 | `TYPEORM-009` | [src/auth/providers/password-reset.handler.ts:34](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/auth/providers/password-reset.handler.ts#L34) | Unresolved argument of typeorm#Repository |
| 83 | `TYPEORM-013` | [src/database/data-source.ts:6](https://github.com/Cydonian10/template-nestjs-cqrs/blob/18f3d7b74b10a8022542ffe1aeae1798401e046d/src/database/data-source.ts#L6) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.5.1 | 0 | 92 | 70 | 0 |
| `supertest` | 7.3.2 | 0 | 48 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 26 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 14 | 0 | 0 |
| `@nestjs/cqrs` | 12.1.3 | 0 | 4 | 9 | 0 |
| `typeorm` | 1.1.3 | 0 | 1 | 4 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 4 | 0 | 0 |
| `@nestjs/testing` | 12.5.1 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 12.0.13 | 0 | 1 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **193** | **83** | **2** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CQRS-001`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L123-L127) | 0 | 0 | 3 | 0 |
| [`NEST-CQRS-002`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L126-L130) | 0 | 0 | 1 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 4 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 4 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 4 | 30 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 34 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 6 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 6 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 6 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 6 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 6 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 11 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 2 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 6 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 6 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 23 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 13 | 0 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 3 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 16 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/jwt`, `pg`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/authentication`, `@nestjs/common`, `@nestjs/mail`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `dotenv`, `openid-client`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Cydonian10/template-nestjs-cqrs.git
cd template-nestjs-cqrs
git checkout 18f3d7b74b10a8022542ffe1aeae1798401e046d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
