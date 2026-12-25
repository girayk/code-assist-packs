# ZhFahim/anchor

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [ZhFahim/anchor](https://github.com/ZhFahim/anchor) |
| Commit | [`c147d1a`](https://github.com/ZhFahim/anchor/tree/c147d1a0a0388b594a42526842828c386bd241d4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 595 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,664 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 2,678 | The code follows the rule |
| Open | 287 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,698 | The rule does not concern this place or the installed version |
| **Total** | **4,664** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ZhFahim__anchor.csv.gz](ZhFahim__anchor.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by reading the code |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [server/src/sync/sync-events.service.ts:12](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/sync/sync-events.service.ts#L12)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 148 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| No separate reason recorded | 70 | Usually a project-wide gap, listed below, keeps these checks open. |
| A module or registration cannot be read | 30 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 24 | For example, a function builds the configuration. |
| An export or result cannot be read | 12 | Another function builds it. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **287** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([web/next.config.ts:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/next.config.ts#L1))

<details>
<summary>All 287 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-007` | [server/src/auth/oidc/oidc-client.service.ts:315](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/oidc/oidc-client.service.ts#L315) | A condition decides whether jose#createRemoteJWKSet runs |
| 2 | `JOSE-009` | [server/src/auth/oidc/oidc-client.service.ts:315](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/oidc/oidc-client.service.ts#L315) | A condition decides whether jose#createRemoteJWKSet runs |
| 3 | `JOSE-011` | [server/src/auth/oidc/oidc-client.service.spec.ts:263](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/oidc/oidc-client.service.spec.ts#L263) | Unresolved argument of jose#SignJWT |
| 4 | `NEST-CONFIG-004` | [server/src/app.module.ts:23](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/app.module.ts#L23) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 5 | `NEST-CONFIG-005` | [server/src/app.module.ts:23](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/app.module.ts#L23) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 6 | `NEST-DI-002` | [server/src/app.setup.ts:14](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/app.setup.ts#L14) | Unresolved lookup lifetime |
| 7 | `NEST-DI-002` | [server/src/app.setup.ts:15](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/app.setup.ts#L15) | Unresolved lookup lifetime |
| 8 | `NEST-DI-003` | [server/src/app.setup.ts:14](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/app.setup.ts#L14) | Unresolved lookup lifetime |
| 9 | `NEST-DI-003` | [server/src/app.setup.ts:15](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/app.setup.ts#L15) | Unresolved lookup lifetime |
| 10 | `NEST-DI-006` | [server/src/auth/auth.service.ts:47](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.service.ts#L47) | unresolved property at server/src/auth/auth.service.ts:47 |
| 11 | `NEST-DI-006` | [server/src/auth/jwt.strategy.ts:18](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/jwt.strategy.ts#L18) | unresolved property at server/src/auth/jwt.strategy.ts:18 |
| 12 | `NEST-DI-006` | [server/src/auth/oauth/oauth-authorization.service.ts:52](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/oauth/oauth-authorization.service.ts#L52) | unresolved property at server/src/auth/oauth/oauth-authorization.service.ts:52 |
| 13 | `NEST-DI-006` | [server/src/auth/oauth/oauth-well-known.controller.ts:16](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/oauth/oauth-well-known.controller.ts#L16) | unresolved property at server/src/auth/oauth/oauth-well-known.controller.ts:16 |
| 14 | `NEST-DI-006` | [server/src/auth/oidc/oidc-config.service.ts:14](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/oidc/oidc-config.service.ts#L14) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [server/src/auth/oidc/oidc-config.service.ts:16](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/oidc/oidc-config.service.ts#L16) | unresolved property at server/src/auth/oidc/oidc-config.service.ts:16 |
| 16 | `NEST-DI-006` | [server/src/auth/oidc/oidc-user.service.ts:22](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/oidc/oidc-user.service.ts#L22) | unresolved property at server/src/auth/oidc/oidc-user.service.ts:22 |
| 17 | `NEST-DI-006` | [server/src/auth/sessions/session.service.ts:60](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/sessions/session.service.ts#L60) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [server/src/auth/token-resolver.service.ts:40](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/token-resolver.service.ts#L40) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [server/src/auth/two-factor/two-factor-crypto.service.ts:19](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/two-factor/two-factor-crypto.service.ts#L19) | unresolved property at server/src/auth/two-factor/two-factor-crypto.service.ts:19 |
| 20 | `NEST-DI-006` | [server/src/common/filters/global-exception.filter.ts:21](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/common/filters/global-exception.filter.ts#L21) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [server/src/common/protocol/protocol.guard.ts:21](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/common/protocol/protocol.guard.ts#L21) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [server/src/import-export/export.service.ts:55](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/import-export/export.service.ts#L55) | unresolved property at server/src/import-export/export.service.ts:55 |
| 23 | `NEST-DI-006` | [server/src/import-export/import.service.ts:57](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/import-export/import.service.ts#L57) | unresolved property at server/src/import-export/import.service.ts:57 |
| 24 | `NEST-DI-006` | [server/src/mcp/mcp-auth.guard.ts:34](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/mcp/mcp-auth.guard.ts#L34) | unresolved property at server/src/mcp/mcp-auth.guard.ts:34 |
| 25 | `NEST-DI-006` | [server/src/mcp/mcp-settings.service.ts:15](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/mcp/mcp-settings.service.ts#L15) | unresolved property at server/src/mcp/mcp-settings.service.ts:15 |
| 26 | `NEST-DI-006` | [server/src/mcp/mcp.controller.ts:46](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/mcp/mcp.controller.ts#L46) | unresolved property at server/src/mcp/mcp.controller.ts:46 |
| 27 | `NEST-DI-006` | [server/src/notes/services/note-attachments.service.ts:45](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/notes/services/note-attachments.service.ts#L45) | unresolved property at server/src/notes/services/note-attachments.service.ts:45 |
| 28 | `NEST-DI-006` | [server/src/prisma/prisma.service.ts:15](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/prisma/prisma.service.ts#L15) | unresolved property at server/src/prisma/prisma.service.ts:15 |
| 29 | `NEST-DI-006` | [server/src/settings/settings.service.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/settings/settings.service.ts#L17) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [server/src/users/user-deletion.service.ts:24](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/users/user-deletion.service.ts#L24) | unresolved property at server/src/users/user-deletion.service.ts:24 |
| 31 | `NEST-DI-009` | [server/src/auth/auth.service.ts:47](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.service.ts#L47) | unresolved property at server/src/auth/auth.service.ts:47 |
| 32 | `NEST-DI-009` | [server/src/auth/jwt.strategy.ts:18](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/jwt.strategy.ts#L18) | unresolved property at server/src/auth/jwt.strategy.ts:18 |
| 33 | `NEST-DI-009` | [server/src/auth/oauth/oauth-authorization.service.ts:52](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/oauth/oauth-authorization.service.ts#L52) | unresolved property at server/src/auth/oauth/oauth-authorization.service.ts:52 |
| 34 | `NEST-DI-009` | [server/src/auth/oauth/oauth-well-known.controller.ts:16](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/oauth/oauth-well-known.controller.ts#L16) | unresolved property at server/src/auth/oauth/oauth-well-known.controller.ts:16 |
| 35 | `NEST-DI-009` | [server/src/auth/oidc/oidc-config.service.ts:16](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/oidc/oidc-config.service.ts#L16) | unresolved property at server/src/auth/oidc/oidc-config.service.ts:16 |
| 36 | `NEST-DI-009` | [server/src/auth/oidc/oidc-user.service.ts:22](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/oidc/oidc-user.service.ts#L22) | unresolved property at server/src/auth/oidc/oidc-user.service.ts:22 |
| 37 | `NEST-DI-009` | [server/src/auth/two-factor/two-factor-crypto.service.ts:19](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/two-factor/two-factor-crypto.service.ts#L19) | unresolved property at server/src/auth/two-factor/two-factor-crypto.service.ts:19 |
| 38 | `NEST-DI-009` | [server/src/common/filters/global-exception.filter.ts:21](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/common/filters/global-exception.filter.ts#L21) | Unsupported or implicit key |
| 39 | `NEST-DI-009` | [server/src/common/protocol/protocol.guard.ts:21](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/common/protocol/protocol.guard.ts#L21) | Unsupported or implicit key |
| 40 | `NEST-DI-009` | [server/src/import-export/export.service.ts:55](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/import-export/export.service.ts#L55) | unresolved property at server/src/import-export/export.service.ts:55 |
| 41 | `NEST-DI-009` | [server/src/import-export/import.service.ts:57](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/import-export/import.service.ts#L57) | unresolved property at server/src/import-export/import.service.ts:57 |
| 42 | `NEST-DI-009` | [server/src/mcp/mcp-auth.guard.ts:34](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/mcp/mcp-auth.guard.ts#L34) | unresolved property at server/src/mcp/mcp-auth.guard.ts:34 |
| 43 | `NEST-DI-009` | [server/src/mcp/mcp-settings.service.ts:15](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/mcp/mcp-settings.service.ts#L15) | unresolved property at server/src/mcp/mcp-settings.service.ts:15 |
| 44 | `NEST-DI-009` | [server/src/mcp/mcp.controller.ts:46](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/mcp/mcp.controller.ts#L46) | unresolved property at server/src/mcp/mcp.controller.ts:46 |
| 45 | `NEST-DI-009` | [server/src/notes/services/note-attachments.service.ts:45](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/notes/services/note-attachments.service.ts#L45) | unresolved property at server/src/notes/services/note-attachments.service.ts:45 |
| 46 | `NEST-DI-009` | [server/src/prisma/prisma.service.ts:15](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/prisma/prisma.service.ts#L15) | unresolved property at server/src/prisma/prisma.service.ts:15 |
| 47 | `NEST-DI-009` | [server/src/users/user-deletion.service.ts:24](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/users/user-deletion.service.ts#L24) | unresolved property at server/src/users/user-deletion.service.ts:24 |
| 48 | `NEST-INT-001` | [server/src/auth/auth.controller.ts:143](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.controller.ts#L143) | Unresolved callable member intercept |
| 49 | `NEST-INT-001` | [server/src/import-export/import.controller.ts:31](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/import-export/import.controller.ts#L31) | Unresolved callable member intercept |
| 50 | `NEST-INT-001` | [server/src/notes/controllers/note-attachments.controller.ts:36](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/notes/controllers/note-attachments.controller.ts#L36) | Unresolved callable member intercept |
| 51 | `NEST-MOD-001` | [server/src/app.module.ts:23](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/app.module.ts#L23) | Unresolved import marker |
| 52 | `NEST-MOD-001` | [server/src/auth/auth.module.ts:33](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.module.ts#L33) | Unresolved import marker |
| 53 | `NEST-MOD-001` | [server/src/auth/auth.module.ts:34](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.module.ts#L34) | Unresolved import marker |
| 54 | `NEST-MOD-001` | [server/src/notes/notes.module.ts:20](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/notes/notes.module.ts#L20) | Unresolved import marker |
| 55 | `NEST-MOD-001` | [server/src/tasks/tasks.module.ts:12](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/tasks/tasks.module.ts#L12) | Unresolved import marker |
| 56 | `NEST-MOD-002` | [server/src/app.module.ts:23](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/app.module.ts#L23) | Unresolved import marker |
| 57 | `NEST-MOD-002` | [server/src/auth/auth.module.ts:33](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.module.ts#L33) | Unresolved import marker |
| 58 | `NEST-MOD-002` | [server/src/auth/auth.module.ts:34](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.module.ts#L34) | Unresolved import marker |
| 59 | `NEST-MOD-002` | [server/src/notes/notes.module.ts:20](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/notes/notes.module.ts#L20) | Unresolved import marker |
| 60 | `NEST-MOD-002` | [server/src/tasks/tasks.module.ts:12](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/tasks/tasks.module.ts#L12) | Unresolved import marker |
| 61 | `NEST-MOD-003` | [server/src/app.module.ts:23](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/app.module.ts#L23) | Unresolved import marker |
| 62 | `NEST-MOD-003` | [server/src/auth/auth.module.ts:33](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.module.ts#L33) | Unresolved import marker |
| 63 | `NEST-MOD-003` | [server/src/auth/auth.module.ts:34](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.module.ts#L34) | Unresolved import marker |
| 64 | `NEST-MOD-003` | [server/src/notes/notes.module.ts:20](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/notes/notes.module.ts#L20) | Unresolved import marker |
| 65 | `NEST-MOD-003` | [server/src/tasks/tasks.module.ts:12](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/tasks/tasks.module.ts#L12) | Unresolved import marker |
| 66 | `NEST-MOD-004` | [server/src/app.module.ts:23](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/app.module.ts#L23) | Unresolved collection entry |
| 67 | `NEST-MOD-004` | [server/src/auth/auth.module.ts:33](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.module.ts#L33) | Unresolved collection entry |
| 68 | `NEST-MOD-004` | [server/src/auth/auth.module.ts:34](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.module.ts#L34) | Unresolved collection entry |
| 69 | `NEST-MOD-004` | [server/src/notes/notes.module.ts:20](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/notes/notes.module.ts#L20) | Unresolved collection entry |
| 70 | `NEST-MOD-004` | [server/src/tasks/tasks.module.ts:12](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/tasks/tasks.module.ts#L12) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [server/src/app.module.ts:23](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/app.module.ts#L23) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [server/src/auth/auth.module.ts:33](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.module.ts#L33) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [server/src/auth/auth.module.ts:34](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.module.ts#L34) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [server/src/notes/notes.module.ts:20](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/notes/notes.module.ts#L20) | Unresolved collection entry |
| 75 | `NEST-MOD-005` | [server/src/tasks/tasks.module.ts:12](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/tasks/tasks.module.ts#L12) | Unresolved collection entry |
| 76 | `NEST-MOD-008` | [server/src/auth/auth.module.ts:69](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.module.ts#L69) | Unresolved collection entry |
| 77 | `NEST-MOD-009` | [server/src/auth/auth.module.ts:69](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/auth.module.ts#L69) | Unresolved local export token |
| 78 | `NEST-PASSPORT-001` | [server/src/auth/jwt.strategy.ts:16](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/src/auth/jwt.strategy.ts#L16) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 79 | `NEXT-APP-001` | [web/app/(app)/\[...missing\]/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/%5B...missing%5D/page.tsx#L1) | - |
| 80 | `NEXT-APP-001` | [web/app/(app)/admin/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/admin/page.tsx#L1) | - |
| 81 | `NEXT-APP-001` | [web/app/(app)/archive/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L1) | - |
| 82 | `NEXT-APP-001` | [web/app/(app)/notes/\[id\]/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/notes/%5Bid%5D/page.tsx#L1) | - |
| 83 | `NEXT-APP-001` | [web/app/(app)/notes/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/notes/page.tsx#L1) | - |
| 84 | `NEXT-APP-001` | [web/app/(app)/settings/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/settings/page.tsx#L1) | - |
| 85 | `NEXT-APP-001` | [web/app/(app)/trash/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/trash/page.tsx#L1) | - |
| 86 | `NEXT-APP-001` | [web/app/(auth)/login/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/login/page.tsx#L1) | - |
| 87 | `NEXT-APP-001` | [web/app/(auth)/register/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/register/page.tsx#L1) | - |
| 88 | `NEXT-APP-001` | [web/app/(connect)/oauth/authorize/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28connect%29/oauth/authorize/page.tsx#L1) | - |
| 89 | `NEXT-APP-001` | [web/app/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/page.tsx#L1) | - |
| 90 | `NEXT-CLIENT-001` | [web/app/(app)/\[...missing\]/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/%5B...missing%5D/page.tsx#L1) | - |
| 91 | `NEXT-CLIENT-001` | [web/app/(app)/\[...missing\]/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/%5B...missing%5D/page.tsx#L1) | - |
| 92 | `NEXT-CLIENT-001` | [web/app/(app)/admin/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/admin/page.tsx#L1) | - |
| 93 | `NEXT-CLIENT-001` | [web/app/(app)/admin/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/admin/page.tsx#L1) | - |
| 94 | `NEXT-CLIENT-001` | [web/app/(app)/archive/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L1) | - |
| 95 | `NEXT-CLIENT-001` | [web/app/(app)/archive/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L1) | - |
| 96 | `NEXT-CLIENT-001` | [web/app/(app)/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/layout.tsx#L1) | - |
| 97 | `NEXT-CLIENT-001` | [web/app/(app)/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/layout.tsx#L1) | - |
| 98 | `NEXT-CLIENT-001` | [web/app/(app)/notes/\[id\]/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/notes/%5Bid%5D/page.tsx#L1) | - |
| 99 | `NEXT-CLIENT-001` | [web/app/(app)/notes/\[id\]/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/notes/%5Bid%5D/page.tsx#L1) | - |
| 100 | `NEXT-CLIENT-001` | [web/app/(app)/notes/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/notes/page.tsx#L1) | - |
| 101 | `NEXT-CLIENT-001` | [web/app/(app)/notes/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/notes/page.tsx#L1) | - |
| 102 | `NEXT-CLIENT-001` | [web/app/(app)/settings/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/settings/page.tsx#L1) | - |
| 103 | `NEXT-CLIENT-001` | [web/app/(app)/settings/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/settings/page.tsx#L1) | - |
| 104 | `NEXT-CLIENT-001` | [web/app/(app)/trash/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/trash/page.tsx#L1) | - |
| 105 | `NEXT-CLIENT-001` | [web/app/(app)/trash/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/trash/page.tsx#L1) | - |
| 106 | `NEXT-CLIENT-001` | [web/app/(auth)/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/layout.tsx#L1) | - |
| 107 | `NEXT-CLIENT-001` | [web/app/(auth)/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/layout.tsx#L1) | - |
| 108 | `NEXT-CLIENT-001` | [web/app/(auth)/login/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/login/page.tsx#L1) | - |
| 109 | `NEXT-CLIENT-001` | [web/app/(auth)/login/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/login/page.tsx#L1) | - |
| 110 | `NEXT-CLIENT-001` | [web/app/(auth)/register/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/register/page.tsx#L1) | - |
| 111 | `NEXT-CLIENT-001` | [web/app/(auth)/register/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/register/page.tsx#L1) | - |
| 112 | `NEXT-CLIENT-001` | [web/app/(connect)/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28connect%29/layout.tsx#L1) | - |
| 113 | `NEXT-CLIENT-001` | [web/app/(connect)/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28connect%29/layout.tsx#L1) | - |
| 114 | `NEXT-CLIENT-001` | [web/app/(connect)/oauth/authorize/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28connect%29/oauth/authorize/page.tsx#L1) | - |
| 115 | `NEXT-CLIENT-001` | [web/app/(connect)/oauth/authorize/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28connect%29/oauth/authorize/page.tsx#L1) | - |
| 116 | `NEXT-CLIENT-001` | [web/app/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/page.tsx#L1) | - |
| 117 | `NEXT-CLIENT-001` | [web/app/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/page.tsx#L1) | - |
| 118 | `NEXT-CONFIG-001` | [web/next.config.ts:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 119 | `NEXT-CONFIG-002` | [web/next.config.ts:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/next.config.ts#L1) | Unresolved configuration field distDir |
| 120 | `NEXT-CONFIG-003` | [web/next.config.ts:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/next.config.ts#L1) | Unresolved configuration field basePath |
| 121 | `NEXT-EXPORT-001` | [web/next.config.ts:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/next.config.ts#L1) | Unresolved configuration combination |
| 122 | `NEXT-FETCH-001` | [web/app/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/layout.tsx#L1) | - |
| 123 | `NEXT-FILE-002` | [web/app/global-error.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/global-error.tsx#L1) | - |
| 124 | `NEXT-GROUP-001` | [web/app/(app)/admin/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/admin/page.tsx#L1) | - |
| 125 | `NEXT-GROUP-001` | [web/app/(app)/archive/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L1) | - |
| 126 | `NEXT-GROUP-001` | [web/app/(app)/notes/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/notes/page.tsx#L1) | - |
| 127 | `NEXT-GROUP-001` | [web/app/(app)/settings/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/settings/page.tsx#L1) | - |
| 128 | `NEXT-GROUP-001` | [web/app/(app)/trash/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/trash/page.tsx#L1) | - |
| 129 | `NEXT-GROUP-001` | [web/app/(auth)/login/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/login/page.tsx#L1) | - |
| 130 | `NEXT-GROUP-001` | [web/app/(auth)/register/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/register/page.tsx#L1) | - |
| 131 | `NEXT-GROUP-001` | [web/app/(connect)/oauth/authorize/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28connect%29/oauth/authorize/page.tsx#L1) | - |
| 132 | `NEXT-GROUP-001` | [web/app/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/page.tsx#L1) | - |
| 133 | `NEXT-LAYOUT-001` | [web/app/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/layout.tsx#L1) | - |
| 134 | `NEXT-LINK-001` | [web/components/layout/brand.tsx:32](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/components/layout/brand.tsx#L32) | Cannot verify next/link#default href, as |
| 135 | `NEXT-LINK-001` | [web/components/layout/sidebar.tsx:359](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/components/layout/sidebar.tsx#L359) | Cannot verify next/link#default href, as |
| 136 | `NEXT-LOCALE-001` | [web/next.config.ts:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/next.config.ts#L1) | Unresolved configuration combination |
| 137 | `NEXT-META-001` | [web/app/(app)/\[...missing\]/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/%5B...missing%5D/page.tsx#L1) | - |
| 138 | `NEXT-META-001` | [web/app/(app)/admin/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/admin/page.tsx#L1) | - |
| 139 | `NEXT-META-001` | [web/app/(app)/archive/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L1) | - |
| 140 | `NEXT-META-001` | [web/app/(app)/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/layout.tsx#L1) | - |
| 141 | `NEXT-META-001` | [web/app/(app)/notes/\[id\]/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/notes/%5Bid%5D/page.tsx#L1) | - |
| 142 | `NEXT-META-001` | [web/app/(app)/notes/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/notes/page.tsx#L1) | - |
| 143 | `NEXT-META-001` | [web/app/(app)/settings/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/settings/page.tsx#L1) | - |
| 144 | `NEXT-META-001` | [web/app/(app)/trash/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/trash/page.tsx#L1) | - |
| 145 | `NEXT-META-001` | [web/app/(auth)/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/layout.tsx#L1) | - |
| 146 | `NEXT-META-001` | [web/app/(auth)/login/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/login/page.tsx#L1) | - |
| 147 | `NEXT-META-001` | [web/app/(auth)/register/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/register/page.tsx#L1) | - |
| 148 | `NEXT-META-001` | [web/app/(connect)/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28connect%29/layout.tsx#L1) | - |
| 149 | `NEXT-META-001` | [web/app/(connect)/oauth/authorize/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28connect%29/oauth/authorize/page.tsx#L1) | - |
| 150 | `NEXT-META-001` | [web/app/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/layout.tsx#L1) | - |
| 151 | `NEXT-META-001` | [web/app/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/page.tsx#L1) | - |
| 152 | `NEXT-RSC-001` | [web/app/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/layout.tsx#L1) | - |
| 153 | `NEXT-RSC-001` | [web/lib/design/tokens.ts:4](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/lib/design/tokens.ts#L4) | - |
| 154 | `NEXT-RSC-001` | [web/lib/motion.ts:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/lib/motion.ts#L1) | - |
| 155 | `NEXT-RSC-001` | [web/lib/theme.ts:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/lib/theme.ts#L1) | - |
| 156 | `NEXT-RUNTIME-002` | [web/app/(app)/\[...missing\]/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/%5B...missing%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 157 | `NEXT-RUNTIME-002` | [web/app/(app)/admin/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/admin/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 158 | `NEXT-RUNTIME-002` | [web/app/(app)/archive/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 159 | `NEXT-RUNTIME-002` | [web/app/(app)/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 160 | `NEXT-RUNTIME-002` | [web/app/(app)/notes/\[id\]/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/notes/%5Bid%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 161 | `NEXT-RUNTIME-002` | [web/app/(app)/notes/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/notes/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 162 | `NEXT-RUNTIME-002` | [web/app/(app)/settings/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/settings/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 163 | `NEXT-RUNTIME-002` | [web/app/(app)/trash/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/trash/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 164 | `NEXT-RUNTIME-002` | [web/app/(auth)/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 165 | `NEXT-RUNTIME-002` | [web/app/(auth)/login/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/login/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 166 | `NEXT-RUNTIME-002` | [web/app/(auth)/register/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28auth%29/register/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 167 | `NEXT-RUNTIME-002` | [web/app/(connect)/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28connect%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 168 | `NEXT-RUNTIME-002` | [web/app/(connect)/oauth/authorize/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28connect%29/oauth/authorize/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 169 | `NEXT-RUNTIME-002` | [web/app/layout.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 170 | `NEXT-RUNTIME-002` | [web/app/page.tsx:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 171 | `NEXT-TARGET-001` | [web/next.config.ts:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/next.config.ts#L1) | Unresolved configuration field target |
| 172 | `NEXT-WORKSPACE-001` | [web/next.config.ts:1](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 173 | `PG-001` | [server/test/e2e/specs/database.e2e-spec.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L17) | Unresolved argument of pg#Client |
| 174 | `PG-001` | [server/test/e2e/specs/database.e2e-spec.ts:22](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L22) | Unresolved argument of pg#Client |
| 175 | `PG-001` | [server/test/e2e/specs/database.e2e-spec.ts:40](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L40) | Unresolved argument of pg#Client |
| 176 | `PG-001` | [server/test/e2e/specs/database.e2e-spec.ts:46](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L46) | Unresolved argument of pg#Client |
| 177 | `PG-001` | [server/test/e2e/specs/database.e2e-spec.ts:53](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L53) | Unresolved argument of pg#Client |
| 178 | `PG-001` | [server/test/e2e/specs/database.e2e-spec.ts:60](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L60) | Unresolved argument of pg#Client |
| 179 | `PG-001` | [server/test/e2e/specs/database.e2e-spec.ts:74](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L74) | Unresolved argument of pg#Client |
| 180 | `PG-001` | [server/test/e2e/specs/database.e2e-spec.ts:80](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L80) | Unresolved argument of pg#Client |
| 181 | `PG-001` | [server/test/e2e/specs/database.e2e-spec.ts:90](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L90) | Unresolved argument of pg#Client |
| 182 | `PG-001` | [server/test/e2e/specs/database.e2e-spec.ts:91](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L91) | Unresolved argument of pg#Client |
| 183 | `PG-001` | [server/test/e2e/specs/database.e2e-spec.ts:108](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L108) | Unresolved argument of pg#Client |
| 184 | `PG-001` | [server/test/e2e/specs/database.e2e-spec.ts:112](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L112) | Unresolved argument of pg#Client |
| 185 | `PG-004` | [server/test/e2e/specs/database.e2e-spec.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L17) | Unresolved argument of pg#Client |
| 186 | `PG-004` | [server/test/e2e/specs/database.e2e-spec.ts:22](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L22) | Unresolved argument of pg#Client |
| 187 | `PG-004` | [server/test/e2e/specs/database.e2e-spec.ts:40](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L40) | Unresolved argument of pg#Client |
| 188 | `PG-004` | [server/test/e2e/specs/database.e2e-spec.ts:46](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L46) | Unresolved argument of pg#Client |
| 189 | `PG-004` | [server/test/e2e/specs/database.e2e-spec.ts:53](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L53) | Unresolved argument of pg#Client |
| 190 | `PG-004` | [server/test/e2e/specs/database.e2e-spec.ts:60](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L60) | Unresolved argument of pg#Client |
| 191 | `PG-004` | [server/test/e2e/specs/database.e2e-spec.ts:74](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L74) | Unresolved argument of pg#Client |
| 192 | `PG-004` | [server/test/e2e/specs/database.e2e-spec.ts:80](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L80) | Unresolved argument of pg#Client |
| 193 | `PG-004` | [server/test/e2e/specs/database.e2e-spec.ts:90](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L90) | Unresolved argument of pg#Client |
| 194 | `PG-004` | [server/test/e2e/specs/database.e2e-spec.ts:91](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L91) | Unresolved argument of pg#Client |
| 195 | `PG-004` | [server/test/e2e/specs/database.e2e-spec.ts:108](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L108) | Unresolved argument of pg#Client |
| 196 | `PG-004` | [server/test/e2e/specs/database.e2e-spec.ts:112](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L112) | Unresolved argument of pg#Client |
| 197 | `PG-006` | [server/test/e2e/specs/database.e2e-spec.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L17) | Unresolved argument of pg#Client |
| 198 | `PG-006` | [server/test/e2e/specs/database.e2e-spec.ts:22](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L22) | Unresolved argument of pg#Client |
| 199 | `PG-006` | [server/test/e2e/specs/database.e2e-spec.ts:40](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L40) | Unresolved argument of pg#Client |
| 200 | `PG-006` | [server/test/e2e/specs/database.e2e-spec.ts:46](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L46) | Unresolved argument of pg#Client |
| 201 | `PG-006` | [server/test/e2e/specs/database.e2e-spec.ts:53](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L53) | Unresolved argument of pg#Client |
| 202 | `PG-006` | [server/test/e2e/specs/database.e2e-spec.ts:60](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L60) | Unresolved argument of pg#Client |
| 203 | `PG-006` | [server/test/e2e/specs/database.e2e-spec.ts:74](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L74) | Unresolved argument of pg#Client |
| 204 | `PG-006` | [server/test/e2e/specs/database.e2e-spec.ts:80](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L80) | Unresolved argument of pg#Client |
| 205 | `PG-006` | [server/test/e2e/specs/database.e2e-spec.ts:90](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L90) | Unresolved argument of pg#Client |
| 206 | `PG-006` | [server/test/e2e/specs/database.e2e-spec.ts:91](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L91) | Unresolved argument of pg#Client |
| 207 | `PG-006` | [server/test/e2e/specs/database.e2e-spec.ts:108](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L108) | Unresolved argument of pg#Client |
| 208 | `PG-006` | [server/test/e2e/specs/database.e2e-spec.ts:112](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L112) | Unresolved argument of pg#Client |
| 209 | `PG-008` | [server/test/e2e/specs/database.e2e-spec.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L17) | Cannot verify pg#Client text |
| 210 | `PG-008` | [server/test/e2e/specs/database.e2e-spec.ts:22](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L22) | Cannot verify pg#Client text |
| 211 | `PG-008` | [server/test/e2e/specs/database.e2e-spec.ts:40](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L40) | Cannot verify pg#Client text |
| 212 | `PG-008` | [server/test/e2e/specs/database.e2e-spec.ts:46](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L46) | Cannot verify pg#Client text |
| 213 | `PG-008` | [server/test/e2e/specs/database.e2e-spec.ts:53](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L53) | Cannot verify pg#Client text |
| 214 | `PG-008` | [server/test/e2e/specs/database.e2e-spec.ts:60](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L60) | Cannot verify pg#Client text |
| 215 | `PG-008` | [server/test/e2e/specs/database.e2e-spec.ts:74](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L74) | Cannot verify pg#Client text |
| 216 | `PG-008` | [server/test/e2e/specs/database.e2e-spec.ts:80](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L80) | Cannot verify pg#Client text |
| 217 | `PG-008` | [server/test/e2e/specs/database.e2e-spec.ts:90](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L90) | Cannot verify pg#Client text |
| 218 | `PG-008` | [server/test/e2e/specs/database.e2e-spec.ts:91](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L91) | Cannot verify pg#Client text |
| 219 | `PG-008` | [server/test/e2e/specs/database.e2e-spec.ts:108](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L108) | Cannot verify pg#Client text |
| 220 | `PG-008` | [server/test/e2e/specs/database.e2e-spec.ts:112](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L112) | Cannot verify pg#Client text |
| 221 | `PG-010` | [server/test/e2e/specs/database.e2e-spec.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L17) | Unresolved argument of pg#Client |
| 222 | `PG-010` | [server/test/e2e/specs/database.e2e-spec.ts:22](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L22) | Unresolved argument of pg#Client |
| 223 | `PG-010` | [server/test/e2e/specs/database.e2e-spec.ts:40](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L40) | Unresolved argument of pg#Client |
| 224 | `PG-010` | [server/test/e2e/specs/database.e2e-spec.ts:46](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L46) | Unresolved argument of pg#Client |
| 225 | `PG-010` | [server/test/e2e/specs/database.e2e-spec.ts:53](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L53) | Unresolved argument of pg#Client |
| 226 | `PG-010` | [server/test/e2e/specs/database.e2e-spec.ts:60](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L60) | Unresolved argument of pg#Client |
| 227 | `PG-010` | [server/test/e2e/specs/database.e2e-spec.ts:74](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L74) | Unresolved argument of pg#Client |
| 228 | `PG-010` | [server/test/e2e/specs/database.e2e-spec.ts:80](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L80) | Unresolved argument of pg#Client |
| 229 | `PG-010` | [server/test/e2e/specs/database.e2e-spec.ts:90](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L90) | Unresolved argument of pg#Client |
| 230 | `PG-010` | [server/test/e2e/specs/database.e2e-spec.ts:91](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L91) | Unresolved argument of pg#Client |
| 231 | `PG-010` | [server/test/e2e/specs/database.e2e-spec.ts:108](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L108) | Unresolved argument of pg#Client |
| 232 | `PG-010` | [server/test/e2e/specs/database.e2e-spec.ts:112](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L112) | Unresolved argument of pg#Client |
| 233 | `PG-011` | [server/test/e2e/setup/global-setup.ts:22](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/setup/global-setup.ts#L22) | Cannot verify pg#Client sslnegotiation |
| 234 | `PG-011` | [server/test/e2e/specs/database.e2e-spec.ts:8](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L8) | Cannot verify pg#Client sslnegotiation |
| 235 | `PG-011` | [server/test/e2e/specs/database.e2e-spec.ts:84](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/database.e2e-spec.ts#L84) | Cannot verify pg#Client sslnegotiation |
| 236 | `REACT-DOM-003` | [web/components/ui/toast.tsx:380](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/components/ui/toast.tsx#L380) | A condition decides whether react-dom#createPortal runs |
| 237 | `REACT-DOM-003` | [web/features/notes/components/attachments/attachment-strip.tsx:744](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/components/attachments/attachment-strip.tsx#L744) | A condition decides whether react-dom#createPortal runs |
| 238 | `REACT-DOM-003` | [web/features/notes/components/note-editor/note-editor-content.tsx:304](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/components/note-editor/note-editor-content.tsx#L304) | A condition decides whether react-dom#createPortal runs |
| 239 | `SUPERTEST-001` | [server/test/e2e/specs/protocol.e2e-spec.ts:133](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/protocol.e2e-spec.ts#L133) | Unresolved argument of supertest#default |
| 240 | `SUPERTEST-009` | [server/test/e2e/specs/two-factor-hardening.e2e-spec.ts:130](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/two-factor-hardening.e2e-spec.ts#L130) | A condition decides whether supertest#default runs |
| 241 | `SUPERTEST-009` | [server/test/e2e/specs/two-factor-hardening.e2e-spec.ts:131](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/two-factor-hardening.e2e-spec.ts#L131) | A condition decides whether supertest#default runs |
| 242 | `SUPERTEST-009` | [server/test/e2e/specs/two-factor-hardening.e2e-spec.ts:132](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/two-factor-hardening.e2e-spec.ts#L132) | A condition decides whether supertest#default runs |
| 243 | `SUPERTEST-009` | [server/test/e2e/specs/two-factor-hardening.e2e-spec.ts:178](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/two-factor-hardening.e2e-spec.ts#L178) | A condition decides whether supertest#default runs |
| 244 | `SUPERTEST-009` | [server/test/e2e/specs/two-factor-hardening.e2e-spec.ts:179](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/two-factor-hardening.e2e-spec.ts#L179) | A condition decides whether supertest#default runs |
| 245 | `SUPERTEST-009` | [server/test/e2e/specs/two-factor-hardening.e2e-spec.ts:180](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/server/test/e2e/specs/two-factor-hardening.e2e-spec.ts#L180) | A condition decides whether supertest#default runs |
| 246 | `TQ-QUERY-001` | [web/app/(app)/archive/page.tsx:47](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L47) | Unresolved argument of @tanstack/react-query#useQuery |
| 247 | `TQ-QUERY-002` | [web/app/providers.tsx:35](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/providers.tsx#L35) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 248 | `TQ-QUERY-006` | [web/app/(app)/admin/page.tsx:34](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/admin/page.tsx#L34) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 249 | `TQ-QUERY-006` | [web/app/(app)/admin/page.tsx:38](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/admin/page.tsx#L38) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 250 | `TQ-QUERY-006` | [web/app/(app)/admin/page.tsx:42](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/admin/page.tsx#L42) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 251 | `TQ-QUERY-006` | [web/app/(app)/archive/page.tsx:47](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L47) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 252 | `TQ-QUERY-006` | [web/features/admin/components/ai-apps-setting.tsx:28](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/admin/components/ai-apps-setting.tsx#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 253 | `TQ-QUERY-006` | [web/features/admin/components/people-tab.tsx:168](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/admin/components/people-tab.tsx#L168) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 254 | `TQ-QUERY-006` | [web/features/admin/components/people-tab.tsx:181](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/admin/components/people-tab.tsx#L181) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 255 | `TQ-QUERY-006` | [web/features/admin/components/people-tab.tsx:187](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/admin/components/people-tab.tsx#L187) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 256 | `TQ-QUERY-006` | [web/features/admin/components/people-tab.tsx:192](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/admin/components/people-tab.tsx#L192) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 257 | `TQ-QUERY-006` | [web/features/admin/components/sign-in-tab.tsx:30](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/admin/components/sign-in-tab.tsx#L30) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 258 | `TQ-QUERY-006` | [web/features/admin/components/single-sign-on.tsx:56](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/admin/components/single-sign-on.tsx#L56) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 259 | `TQ-QUERY-006` | [web/features/admin/components/two-factor-section.tsx:82](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/admin/components/two-factor-section.tsx#L82) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 260 | `TQ-QUERY-006` | [web/features/admin/components/two-factor-section.tsx:88](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/admin/components/two-factor-section.tsx#L88) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 261 | `TQ-QUERY-006` | [web/features/ai-apps/components/ai-apps-section.tsx:32](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/ai-apps/components/ai-apps-section.tsx#L32) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 262 | `TQ-QUERY-006` | [web/features/ai-apps/hooks/use-ai-apps.ts:13](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/ai-apps/hooks/use-ai-apps.ts#L13) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 263 | `TQ-QUERY-006` | [web/features/notes/components/share-dialog.tsx:119](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/components/share-dialog.tsx#L119) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 264 | `TQ-QUERY-006` | [web/features/notes/hooks/use-archived-notes.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/hooks/use-archived-notes.ts#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 265 | `TQ-QUERY-006` | [web/features/settings/hooks/use-two-factor.ts:18](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/settings/hooks/use-two-factor.ts#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 266 | `TQ-QUERY-012` | [web/app/(app)/archive/page.tsx:47](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L47) | Cannot verify @tanstack/react-query#useQuery enabled |
| 267 | `TQ-QUERY-012` | [web/app/(app)/notes/\[id\]/page.tsx:121](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/notes/%5Bid%5D/page.tsx#L121) | Cannot verify @tanstack/react-query#useQuery enabled |
| 268 | `TQ-QUERY-012` | [web/features/ai-apps/components/ai-apps-section.tsx:32](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/ai-apps/components/ai-apps-section.tsx#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 269 | `TQ-QUERY-012` | [web/features/ai-apps/components/authorize-app.tsx:68](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/ai-apps/components/authorize-app.tsx#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 270 | `TQ-QUERY-012` | [web/features/notes/components/attachments/attachment-strip.tsx:189](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/components/attachments/attachment-strip.tsx#L189) | Cannot verify @tanstack/react-query#useQuery enabled |
| 271 | `TQ-QUERY-012` | [web/features/notes/components/history-view.tsx:128](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/components/history-view.tsx#L128) | Cannot verify @tanstack/react-query#useQuery enabled |
| 272 | `TQ-QUERY-012` | [web/features/notes/components/history-view.tsx:133](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/components/history-view.tsx#L133) | Cannot verify @tanstack/react-query#useQuery enabled |
| 273 | `TQ-QUERY-012` | [web/features/notes/components/share-dialog.tsx:119](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/components/share-dialog.tsx#L119) | Cannot verify @tanstack/react-query#useQuery enabled |
| 274 | `TQ-QUERY-012` | [web/features/notes/hooks/use-archived-notes.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/hooks/use-archived-notes.ts#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 275 | `TQ-QUERY-012` | [web/features/notes/hooks/use-attachment-blob.ts:63](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/hooks/use-attachment-blob.ts#L63) | Cannot verify @tanstack/react-query#useQuery enabled |
| 276 | `TQ-QUERY-012` | [web/features/notes/hooks/use-note-editor.ts:174](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/hooks/use-note-editor.ts#L174) | Cannot verify @tanstack/react-query#useQuery enabled |
| 277 | `TQ-QUERY-012` | [web/features/settings/hooks/use-two-factor.ts:18](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/settings/hooks/use-two-factor.ts#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 278 | `TQ-QUERY-014` | [web/app/(app)/archive/page.tsx:47](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L47) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 279 | `TQ-QUERY-014` | [web/features/notes/hooks/use-archived-notes.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/hooks/use-archived-notes.ts#L17) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 280 | `TQ-QUERY-015` | [web/app/(app)/archive/page.tsx:47](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L47) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 281 | `TQ-QUERY-015` | [web/features/notes/hooks/use-archived-notes.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/hooks/use-archived-notes.ts#L17) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 282 | `TQ-QUERY-016` | [web/app/(app)/archive/page.tsx:47](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L47) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 283 | `TQ-QUERY-016` | [web/features/notes/hooks/use-archived-notes.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/hooks/use-archived-notes.ts#L17) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 284 | `TQ-QUERY-017` | [web/app/(app)/archive/page.tsx:47](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L47) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 285 | `TQ-QUERY-017` | [web/features/notes/hooks/use-archived-notes.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/hooks/use-archived-notes.ts#L17) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 286 | `TQ-QUERY-019` | [web/app/(app)/archive/page.tsx:47](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/app/%28app%29/archive/page.tsx#L47) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 287 | `TQ-QUERY-019` | [web/features/notes/hooks/use-archived-notes.ts:17](https://github.com/ZhFahim/anchor/blob/c147d1a0a0388b594a42526842828c386bd241d4/web/features/notes/hooks/use-archived-notes.ts#L17) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 17 | 94 | 1,649 |
| `supertest` | 7.3.2 | 0 | 912 | 7 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 677 | 72 | 3 |
| `react` | 19.3.1 | 0 | 473 | 0 | 0 |
| `@tanstack/react-query` | 5.108.4 | 0 | 324 | 42 | 0 |
| `vitest` | 5.1.2 | 0 | 179 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 16 | 63 | 31 |
| `zod` | 4.6.7 | 0 | 34 | 0 | 0 |
| `zustand` | 5.1.0 | 0 | 20 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `jose` | 6.2.18 | 0 | 10 | 3 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 6 | 2 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 3 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 0 | 1 |
| `rxjs` | 7.8.2 | 1 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 1 | 0 |
| `date-fns` | 4.4.0 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 0 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **2,678** | **287** | **1,698** |

<details>
<summary>Results by rule (127 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 0 | 0 |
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
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 3 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 4 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 5 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 1 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 18 | 0 | 0 |
| [`NEST-CTRL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L360-L391) | 0 | 0 | 0 | 1 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 134 | 21 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 138 | 17 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 36 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 3 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 51 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 51 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 51 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 51 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 51 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 48 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 18 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 25 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 801 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 11 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 801 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 28 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 1 | 14 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 9 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 16 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 15 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 4 | 14 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 15 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 14 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 2 | 12 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 12 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 12 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 12 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 12 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 12 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 3 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 3 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 1 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 1 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 12 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 157 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 28 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 271 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 3 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 114 | 1 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 458 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 116 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 224 | 6 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 75 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 17 | 18 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 22 | 12 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 33 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 74 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 33 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 33 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 33 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 22 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 137 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 7 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 12 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 25 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 10 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 10 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/schedule`, `@prisma/client`, `multer`, `passport`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 61 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@eslint/js`, `@modelcontextprotocol/sdk`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@swc/core`, `@tailwindcss/postcss`, `@tanstack/react-query-devtools`, `@testcontainers/postgresql`, `@types/archiver`, `@types/bcrypt`, `@types/express`, `@types/multer`, `@types/node`, `@types/passport-jwt`, `@types/pg`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-v8`, `archiver`, `bcrypt`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `fflate`, `globals`, `ky`, `lucide-react`, `next-intl`, `next-themes`, `openid-client`, `passport-jwt`, `prettier`, `prisma`, `qrcode`, `quill-delta`, `react-quill-new`, `reflect-metadata`, `tailwind-merge`, `typescript`, `typescript-eslint`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ZhFahim/anchor.git
cd anchor
git checkout c147d1a0a0388b594a42526842828c386bd241d4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
