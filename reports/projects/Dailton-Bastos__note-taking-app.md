# Dailton-Bastos/note-taking-app

The scan reported no problems. 77 of the 466 checks stayed open.

| | |
|---|---|
| Project | [Dailton-Bastos/note-taking-app](https://github.com/Dailton-Bastos/note-taking-app) |
| Commit | [`f88ab9e`](https://github.com/Dailton-Bastos/note-taking-app/tree/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 93 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 466 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 376 | The code follows the rule |
| Open | 77 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **466** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Dailton-Bastos__note-taking-app.csv](Dailton-Bastos__note-taking-app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 47 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 19 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 10 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **77** | |

<details>
<summary>All 77 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CONFIG-004` | [apps/api/src/app.module.ts:19](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L19) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 2 | `NEST-CONFIG-005` | [apps/api/src/app.module.ts:19](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L19) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 3 | `NEST-DI-006` | [apps/api/src/auth/auth.controller.ts:32](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/auth.controller.ts#L32) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [apps/api/src/auth/auth.controller.ts:33](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/auth.controller.ts#L33) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [apps/api/src/auth/auth.controller.ts:34](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/auth.controller.ts#L34) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [apps/api/src/auth/credentials.service.ts:9](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/credentials.service.ts#L9) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [apps/api/src/auth/credentials.service.ts:10](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/credentials.service.ts#L10) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [apps/api/src/auth/email-verification.controller.ts:29](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/email-verification.controller.ts#L29) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [apps/api/src/auth/email-verification.mailer.ts:25](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/email-verification.mailer.ts#L25) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [apps/api/src/auth/email-verification.mailer.ts:26](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/email-verification.mailer.ts#L26) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [apps/api/src/auth/email-verification.mailer.ts:27](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/email-verification.mailer.ts#L27) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [apps/api/src/auth/password-reset.controller.ts:18](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/password-reset.controller.ts#L18) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [apps/api/src/auth/password-reset.mailer.ts:24](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/password-reset.mailer.ts#L24) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [apps/api/src/auth/password-reset.mailer.ts:25](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/password-reset.mailer.ts#L25) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [apps/api/src/auth/password-reset.mailer.ts:26](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/password-reset.mailer.ts#L26) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [apps/api/src/database/database.health.ts:10](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/database/database.health.ts#L10) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [apps/api/src/database/database.health.ts:11](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/database/database.health.ts#L11) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [apps/api/src/email-tokens/email-token-auth.store.ts:13](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/email-tokens/email-token-auth.store.ts#L13) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [apps/api/src/email-tokens/email-token-auth.store.ts:14](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/email-tokens/email-token-auth.store.ts#L14) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [apps/api/src/email-tokens/email-token.repository.ts:14](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/email-tokens/email-token.repository.ts#L14) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [apps/api/src/env/env.service.ts:7](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/env/env.service.ts#L7) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [apps/api/src/health/health.controller.ts:17](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.controller.ts#L17) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [apps/api/src/health/health.controller.ts:18](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.controller.ts#L18) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [apps/api/src/health/health.controller.ts:19](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.controller.ts#L19) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [apps/api/src/health/health.controller.ts:20](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.controller.ts#L20) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [apps/api/src/health/health.controller.ts:21](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.controller.ts#L21) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [apps/api/src/sessions/session-auth.provider.ts:13](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/sessions/session-auth.provider.ts#L13) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [apps/api/src/sessions/session-auth.provider.ts:14](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/sessions/session-auth.provider.ts#L14) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [apps/api/src/sessions/session-auth.store.ts:8](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/sessions/session-auth.store.ts#L8) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [apps/api/src/sessions/session-auth.store.ts:9](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/sessions/session-auth.store.ts#L9) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [apps/api/src/sessions/sessions.controller.ts:13](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/sessions/sessions.controller.ts#L13) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [apps/api/src/sessions/sessions.repository.ts:11](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/sessions/sessions.repository.ts#L11) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [apps/api/src/users/users.repository.ts:10](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/users/users.repository.ts#L10) | Unsupported or implicit key |
| 34 | `NEST-DI-009` | [apps/api/src/auth/auth.controller.ts:32](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/auth.controller.ts#L32) | Unsupported or implicit key |
| 35 | `NEST-DI-009` | [apps/api/src/auth/credentials.service.ts:9](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/credentials.service.ts#L9) | Unsupported or implicit key |
| 36 | `NEST-DI-009` | [apps/api/src/auth/email-verification.mailer.ts:26](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/email-verification.mailer.ts#L26) | Unsupported or implicit key |
| 37 | `NEST-DI-009` | [apps/api/src/auth/password-reset.mailer.ts:25](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/auth/password-reset.mailer.ts#L25) | Unsupported or implicit key |
| 38 | `NEST-DI-009` | [apps/api/src/database/database.health.ts:11](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/database/database.health.ts#L11) | Unsupported or implicit key |
| 39 | `NEST-DI-009` | [apps/api/src/email-tokens/email-token-auth.store.ts:13](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/email-tokens/email-token-auth.store.ts#L13) | Unsupported or implicit key |
| 40 | `NEST-DI-009` | [apps/api/src/email-tokens/email-token.repository.ts:14](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/email-tokens/email-token.repository.ts#L14) | Unsupported or implicit key |
| 41 | `NEST-DI-009` | [apps/api/src/health/health.controller.ts:20](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.controller.ts#L20) | Unsupported or implicit key |
| 42 | `NEST-DI-009` | [apps/api/src/health/health.controller.ts:21](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.controller.ts#L21) | Unsupported or implicit key |
| 43 | `NEST-DI-009` | [apps/api/src/sessions/session-auth.provider.ts:13](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/sessions/session-auth.provider.ts#L13) | Unsupported or implicit key |
| 44 | `NEST-DI-009` | [apps/api/src/sessions/session-auth.store.ts:8](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/sessions/session-auth.store.ts#L8) | Unsupported or implicit key |
| 45 | `NEST-DI-009` | [apps/api/src/sessions/sessions.repository.ts:11](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/sessions/sessions.repository.ts#L11) | Unsupported or implicit key |
| 46 | `NEST-DI-009` | [apps/api/src/users/users.repository.ts:10](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/users/users.repository.ts#L10) | Unsupported or implicit key |
| 47 | `NEST-HEALTH-002` | [apps/api/src/health/health.controller.ts:35](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.controller.ts#L35) | Unresolved unit value |
| 48 | `NEST-HEALTH-002` | [apps/api/src/health/health.controller.ts:36](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.controller.ts#L36) | Unresolved unit value |
| 49 | `NEST-HEALTH-004` | [apps/api/src/health/health.controller.ts:31](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.controller.ts#L31) | Unresolved argument of @nestjs/terminus#DiskHealthIndicator |
| 50 | `NEST-MOD-001` | [apps/api/src/app.module.ts:19](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L19) | Unresolved import marker |
| 51 | `NEST-MOD-001` | [apps/api/src/app.module.ts:23](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L23) | Unresolved import marker |
| 52 | `NEST-MOD-001` | [apps/api/src/app.module.ts:27](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L27) | Unresolved import marker |
| 53 | `NEST-MOD-001` | [apps/api/src/app.module.ts:45](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L45) | Unresolved import marker |
| 54 | `NEST-MOD-001` | [apps/api/src/health/health.module.ts:8](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.module.ts#L8) | Unresolved import marker |
| 55 | `NEST-MOD-002` | [apps/api/src/app.module.ts:19](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L19) | Unresolved import marker |
| 56 | `NEST-MOD-002` | [apps/api/src/app.module.ts:23](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L23) | Unresolved import marker |
| 57 | `NEST-MOD-002` | [apps/api/src/app.module.ts:27](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L27) | Unresolved import marker |
| 58 | `NEST-MOD-002` | [apps/api/src/app.module.ts:45](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L45) | Unresolved import marker |
| 59 | `NEST-MOD-002` | [apps/api/src/health/health.module.ts:8](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.module.ts#L8) | Unresolved import marker |
| 60 | `NEST-MOD-003` | [apps/api/src/app.module.ts:19](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L19) | Unresolved import marker |
| 61 | `NEST-MOD-003` | [apps/api/src/app.module.ts:23](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L23) | Unresolved import marker |
| 62 | `NEST-MOD-003` | [apps/api/src/app.module.ts:27](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L27) | Unresolved import marker |
| 63 | `NEST-MOD-003` | [apps/api/src/app.module.ts:45](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L45) | Unresolved import marker |
| 64 | `NEST-MOD-003` | [apps/api/src/health/health.module.ts:8](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.module.ts#L8) | Unresolved import marker |
| 65 | `NEST-MOD-004` | [apps/api/src/app.module.ts:19](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L19) | Unresolved collection entry |
| 66 | `NEST-MOD-004` | [apps/api/src/app.module.ts:23](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L23) | Unresolved collection entry |
| 67 | `NEST-MOD-004` | [apps/api/src/app.module.ts:27](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L27) | Unresolved collection entry |
| 68 | `NEST-MOD-004` | [apps/api/src/app.module.ts:45](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L45) | Unresolved collection entry |
| 69 | `NEST-MOD-004` | [apps/api/src/health/health.module.ts:8](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.module.ts#L8) | Unresolved collection entry |
| 70 | `NEST-MOD-005` | [apps/api/src/app.module.ts:19](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L19) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [apps/api/src/app.module.ts:23](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L23) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [apps/api/src/app.module.ts:27](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L27) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [apps/api/src/app.module.ts:45](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/app.module.ts#L45) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [apps/api/src/health/health.module.ts:8](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/health/health.module.ts#L8) | Unresolved collection entry |
| 75 | `NEST-PIPE-002` | [apps/api/src/main.ts:13](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/main.ts#L13) | Unresolved callable member transform |
| 76 | `NEST-TEST-001` | [apps/api/src/users/\_\_tests\_\_/me.controller.spec.ts:14](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/users/__tests__/me.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 77 | `NEST-TEST-001` | [apps/api/src/users/\_\_tests\_\_/me.controller.spec.ts:14](https://github.com/Dailton-Bastos/note-taking-app/blob/f88ab9ec9cb0005caa5c804079c79e7e7c0e4331/apps/api/src/users/__tests__/me.controller.spec.ts#L14) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 164 | 0 | 0 |
| `@nestjs/core` | 12.0.1 | 0 | 87 | 70 | 0 |
| `vitest` | 5.0.3 | 0 | 79 | 0 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 20 | 2 | 0 |
| `zod` | 4.6.5 | 0 | 19 | 0 | 0 |
| `drizzle-orm` | 1.0.0-rc.4 | 0 | 0 | 0 | 8 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 4 | 0 | 2 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 3 | 1 |
| `@nestjs/config` | 12.0.0 | 0 | 1 | 2 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 0 | 0 | 0 |
| `react` | 19.2.8 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **376** | **77** | **13** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 5 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 1 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 6 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 31 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 18 | 13 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 2 | 0 |
| [`NEST-HEALTH-003`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 0 | 1 |
| [`NEST-HEALTH-004`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/disk/disk.health.ts#L64-L69) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 8 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 8 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 8 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 8 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 8 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 11 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 3 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 2 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 20 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 42 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 79 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 42 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 49 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 27 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 2 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.4 (rules cover 0.x).
- **No matching code.** The rules for `pg`, `react`, `rxjs`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@nestjs/authentication`, `@nestjs/common`, `@nestjs/drizzle`, `@nestjs/mail`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@tailwindcss/cli`, `@tailwindcss/vite`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-istanbul`, `@vitest/coverage-v8`, `concurrently`, `dotenv`, `drizzle-kit`, `husky`, `jsdom`, `lint-staged`, `nodemon`, `open-cli`, `oxfmt`, `oxlint`, `reflect-metadata`, `source-map-support`, `turbo`, `typescript`, `zod-openapi`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Dailton-Bastos/note-taking-app.git
cd note-taking-app
git checkout f88ab9ec9cb0005caa5c804079c79e7e7c0e4331
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
