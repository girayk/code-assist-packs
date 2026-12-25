# Sync-in/server

The scan reported 37 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [Sync-in/server](https://github.com/Sync-in/server), "The sovereign platform for file storage, sharing, synchronization, and collaboration" |
| Commit | [`f179239`](https://github.com/Sync-in/server/tree/f17923906d69961c387ea2a4c2759ca3154b6120) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,051 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 799 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 37 | Code Assist found that the code breaks the rule |
| Passed | 635 | The code follows the rule |
| Open | 108 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **799** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Sync-in__server.csv](Sync-in__server.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 37 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 36, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 37 places</summary>

- [frontend/src/app/applications/admin/components/admin-groups.component.ts:25](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/admin/components/admin-groups.component.ts#L25)
- [frontend/src/app/applications/admin/components/admin-spaces.component.ts:10](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/admin/components/admin-spaces.component.ts#L10)
- [frontend/src/app/applications/admin/components/admin-users.component.ts:21](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/admin/components/admin-users.component.ts#L21)
- [frontend/src/app/applications/admin/components/dialogs/admin-user-dialog.component.ts:31](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/admin/components/dialogs/admin-user-dialog.component.ts#L31)
- [frontend/src/app/applications/favorites/components/favorites.component.ts:21](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/favorites/components/favorites.component.ts#L21)
- [frontend/src/app/applications/files/components/sidebar/files-clipboard.component.ts:11](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/files/components/sidebar/files-clipboard.component.ts#L11)
- [frontend/src/app/applications/files/components/sidebar/files-selection.component.ts:10](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/files/components/sidebar/files-selection.component.ts#L10)
- [frontend/src/app/applications/files/components/utils/files-summary.component.ts:5](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/files/components/utils/files-summary.component.ts#L5)
- [frontend/src/app/applications/files/services/files-tasks.service.ts:15](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/files/services/files-tasks.service.ts#L15)
- [frontend/src/app/applications/links/components/links.component.ts:23](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/links/components/links.component.ts#L23)
- [frontend/src/app/applications/links/components/public/public-link-auth.component.ts:7](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/links/components/public/public-link-auth.component.ts#L7)
- [frontend/src/app/applications/links/services/links.service.ts:27](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/links/services/links.service.ts#L27)
- [frontend/src/app/applications/notifications/notifications.service.ts:6](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/notifications/notifications.service.ts#L6)
- [frontend/src/app/applications/search/components/search.component.ts:11](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/search/components/search.component.ts#L11)
- [frontend/src/app/applications/shares/components/dialogs/share-dialog.component.ts:13](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/shares/components/dialogs/share-dialog.component.ts#L13)
- [frontend/src/app/applications/shares/components/dialogs/shared-children-dialog.component.ts:9](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/shares/components/dialogs/shared-children-dialog.component.ts#L9)
- [frontend/src/app/applications/shares/components/shared.component.ts:23](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/shares/components/shared.component.ts#L23)
- [frontend/src/app/applications/spaces/components/dialogs/space-dialog.component.ts:24](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/spaces/components/dialogs/space-dialog.component.ts#L24)
- [frontend/src/app/applications/spaces/components/dialogs/space-user-anchors-dialog.component.ts:9](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/spaces/components/dialogs/space-user-anchors-dialog.component.ts#L9)
- [frontend/src/app/applications/spaces/components/spaces-browser.component.ts:52](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/spaces/components/spaces-browser.component.ts#L52)
- [frontend/src/app/applications/spaces/components/spaces.component.ts:23](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/spaces/components/spaces.component.ts#L23)
- [frontend/src/app/applications/sync/components/sync-clients.component.ts:21](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/sync/components/sync-clients.component.ts#L21)
- [frontend/src/app/applications/sync/components/sync-transfers.component.ts:9](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/sync/components/sync-transfers.component.ts#L9)
- [frontend/src/app/applications/users/components/dialogs/user-auth-manage-app-passwords-dialog.component.ts:12](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/users/components/dialogs/user-auth-manage-app-passwords-dialog.component.ts#L12)
- [frontend/src/app/applications/users/components/user-account.component.ts:15](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/users/components/user-account.component.ts#L15)
- [frontend/src/app/applications/users/components/user-groups.component.ts:26](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/users/components/user-groups.component.ts#L26)
- [frontend/src/app/applications/users/components/user-guests.component.ts:10](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/users/components/user-guests.component.ts#L10)
- [frontend/src/app/applications/users/components/user-preferences.component.ts:22](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/users/components/user-preferences.component.ts#L22)
- [frontend/src/app/applications/users/components/utils/user-search.component.ts:12](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/users/components/utils/user-search.component.ts#L12)
- [frontend/src/app/auth/auth.component.ts:13](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/auth/auth.component.ts#L13)
- [frontend/src/app/auth/auth.interceptor.ts:10](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/auth/auth.interceptor.ts#L10)
- [frontend/src/app/auth/auth.service.ts:20](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/auth/auth.service.ts#L20)
- [frontend/src/app/common/components/filter.component.ts:6](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/common/components/filter.component.ts#L6)
- [frontend/src/app/common/components/select/select.component.ts:7](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/common/components/select/select.component.ts#L7)
- [frontend/src/app/layout/layout.service.ts:12](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/layout/layout.service.ts#L12)
- [frontend/src/app/layout/sidebar/sidebar.left.component.ts:11](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/layout/sidebar/sidebar.left.component.ts#L11)
- [frontend/src/i18n/l10n.ts:15](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/i18n/l10n.ts#L15)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 84 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 12 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **108** | |

<details>
<summary>All 108 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [backend/src/applications/files/search/services/adapters/files-content-store-mysql.service.ts:185](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/search/services/adapters/files-content-store-mysql.service.ts#L185) | Unresolved argument of drizzle-orm#sql.join |
| 2 | `DRIZZLE-005` | [backend/src/applications/files/search/services/adapters/files-content-store-mysql.service.ts:230](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/search/services/adapters/files-content-store-mysql.service.ts#L230) | Unresolved argument of drizzle-orm#sql.join |
| 3 | `DRIZZLE-005` | [backend/src/applications/files/search/services/adapters/files-content-store-mysql.service.ts:461](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/search/services/adapters/files-content-store-mysql.service.ts#L461) | Unresolved argument of drizzle-orm#sql.join |
| 4 | `DRIZZLE-005` | [backend/src/applications/files/search/services/adapters/files-content-store-mysql.service.ts:470](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/search/services/adapters/files-content-store-mysql.service.ts#L470) | Unresolved argument of drizzle-orm#sql.join |
| 5 | `DRIZZLE-005` | [backend/src/applications/files/trash/services/files-trash-retention.service.ts:432](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/trash/services/files-trash-retention.service.ts#L432) | Unresolved argument of drizzle-orm#sql.join |
| 6 | `DRIZZLE-008` | [backend/src/applications/files/search/schemas/files-content.schema.ts:13](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/search/schemas/files-content.schema.ts#L13) | Unresolved argument of drizzle-orm#sql.raw |
| 7 | `DRIZZLE-008` | [backend/src/applications/files/search/schemas/files-content.schema.ts:13](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/search/schemas/files-content.schema.ts#L13) | Unresolved argument of drizzle-orm#sql.raw |
| 8 | `DRIZZLE-008` | [backend/src/applications/files/search/schemas/files-content.schema.ts:14](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/search/schemas/files-content.schema.ts#L14) | Unresolved argument of drizzle-orm#sql.raw |
| 9 | `DRIZZLE-008` | [backend/src/applications/files/search/schemas/files-content.schema.ts:14](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/search/schemas/files-content.schema.ts#L14) | Unresolved argument of drizzle-orm#sql.raw |
| 10 | `DRIZZLE-008` | [backend/src/applications/files/search/schemas/files-content.schema.ts:23](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/search/schemas/files-content.schema.ts#L23) | Unresolved argument of drizzle-orm#sql.raw |
| 11 | `DRIZZLE-008` | [backend/src/applications/files/trash/schemas/files-trash.schema.ts:19](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/trash/schemas/files-trash.schema.ts#L19) | Unresolved argument of drizzle-orm#sql.raw |
| 12 | `DRIZZLE-008` | [backend/src/applications/files/trash/schemas/files-trash.schema.ts:20](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/trash/schemas/files-trash.schema.ts#L20) | Unresolved argument of drizzle-orm#sql.raw |
| 13 | `DRIZZLE-008` | [backend/src/applications/users/services/users-queries.service.ts:931](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/services/users-queries.service.ts#L931) | Unresolved argument of drizzle-orm#sql.raw |
| 14 | `DRIZZLE-008` | [backend/src/applications/users/services/users-queries.service.ts:932](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/services/users-queries.service.ts#L932) | Unresolved argument of drizzle-orm#sql.raw |
| 15 | `DRIZZLE-008` | [backend/src/applications/users/services/users-queries.service.ts:969](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/services/users-queries.service.ts#L969) | Unresolved argument of drizzle-orm#sql.raw |
| 16 | `DRIZZLE-008` | [backend/src/infrastructure/database/scripts/migrate.ts:12](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/infrastructure/database/scripts/migrate.ts#L12) | Unresolved argument of drizzle-orm#sql.raw |
| 17 | `DRIZZLE-018` | [backend/src/infrastructure/database/scripts/create-user.ts:32](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/infrastructure/database/scripts/create-user.ts#L32) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 18 | `DRIZZLE-018` | [backend/src/infrastructure/database/scripts/seed/usersgroups.ts:63](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/infrastructure/database/scripts/seed/usersgroups.ts#L63) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 19 | `DRIZZLE-018` | [backend/src/infrastructure/database/scripts/seed/usersgroups.ts:65](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/infrastructure/database/scripts/seed/usersgroups.ts#L65) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 20 | `DRIZZLE-018` | [backend/src/infrastructure/database/scripts/seed/usersgroups.ts:71](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/infrastructure/database/scripts/seed/usersgroups.ts#L71) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 21 | `MYSQL2-003` | [backend/src/infrastructure/database/database.module.ts:168](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/infrastructure/database/database.module.ts#L168) | Cannot verify mysql2#createConnection maxPreparedStatements |
| 22 | `MYSQL2-003` | [backend/src/infrastructure/database/scripts/db.ts:16](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/infrastructure/database/scripts/db.ts#L16) | Cannot verify mysql2/promise#createConnection maxPreparedStatements |
| 23 | `NEST-ASYNC-CONTEXT-001` | [backend/src/infrastructure/context/services/context-manager.service.ts:24](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/infrastructure/context/services/context-manager.service.ts#L24) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 24 | `NEST-GUARD-001` | [backend/src/applications/users/admin-users.controller.ts:52](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/admin-users.controller.ts#L52) | Unresolved callable member canActivate |
| 25 | `NEST-GUARD-001` | [backend/src/applications/users/admin-users.controller.ts:58](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/admin-users.controller.ts#L58) | Unresolved callable member canActivate |
| 26 | `NEST-GUARD-001` | [backend/src/applications/users/admin-users.controller.ts:67](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/admin-users.controller.ts#L67) | Unresolved callable member canActivate |
| 27 | `NEST-GUARD-001` | [backend/src/applications/users/admin-users.controller.ts:86](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/admin-users.controller.ts#L86) | Unresolved callable member canActivate |
| 28 | `NEST-GUARD-001` | [backend/src/applications/users/admin-users.controller.ts:92](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/admin-users.controller.ts#L92) | Unresolved callable member canActivate |
| 29 | `NEST-GUARD-001` | [backend/src/applications/users/admin-users.controller.ts:101](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/admin-users.controller.ts#L101) | Unresolved callable member canActivate |
| 30 | `NEST-GUARD-001` | [backend/src/applications/users/admin-users.controller.ts:170](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/admin-users.controller.ts#L170) | Unresolved callable member canActivate |
| 31 | `NEST-GUARD-001` | [backend/src/applications/users/users.controller.ts:75](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/users.controller.ts#L75) | Unresolved callable member canActivate |
| 32 | `NEST-GUARD-001` | [backend/src/applications/users/users.controller.ts:85](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/users.controller.ts#L85) | Unresolved callable member canActivate |
| 33 | `NEST-GUARD-001` | [backend/src/applications/users/users.controller.ts:97](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/users.controller.ts#L97) | Unresolved callable member canActivate |
| 34 | `NEST-GUARD-001` | [backend/src/authentication/auth.controller.ts:65](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/auth.controller.ts#L65) | Unresolved callable member canActivate |
| 35 | `NEST-GUARD-001` | [backend/src/authentication/auth.controller.ts:137](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/auth.controller.ts#L137) | Unresolved callable member canActivate |
| 36 | `NEST-INT-002` | [backend/src/app.bootstrap.ts:55](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/app.bootstrap.ts#L55) | Unproven argument context |
| 37 | `NEST-JWT-001` | [backend/src/applications/files/editors/collabora-online/collabora-online-manager.service.ts:283](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/editors/collabora-online/collabora-online-manager.service.ts#L283) | Unresolved payload or options |
| 38 | `NEST-JWT-001` | [backend/src/applications/files/editors/collabora-online/collabora-online.guard.spec.ts:38](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/editors/collabora-online/collabora-online.guard.spec.ts#L38) | Unresolved payload or options |
| 39 | `NEST-JWT-001` | [backend/src/applications/files/editors/collabora-online/collabora-online.guard.spec.ts:45](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/editors/collabora-online/collabora-online.guard.spec.ts#L45) | Unresolved payload or options |
| 40 | `NEST-JWT-001` | [backend/src/applications/files/editors/only-office/only-office-manager.service.ts:315](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/editors/only-office/only-office-manager.service.ts#L315) | Unresolved payload or options |
| 41 | `NEST-JWT-001` | [backend/src/applications/files/editors/only-office/only-office-manager.service.ts:320](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/editors/only-office/only-office-manager.service.ts#L320) | Unresolved payload or options |
| 42 | `NEST-JWT-001` | [backend/src/applications/files/editors/only-office/only-office.guard.spec.ts:39](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/editors/only-office/only-office.guard.spec.ts#L39) | Unresolved payload or options |
| 43 | `NEST-JWT-001` | [backend/src/applications/files/editors/only-office/only-office.guard.spec.ts:43](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/editors/only-office/only-office.guard.spec.ts#L43) | Unresolved payload or options |
| 44 | `NEST-JWT-001` | [backend/src/authentication/auth.controller.spec.ts:458](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/auth.controller.spec.ts#L458) | Unresolved payload or options |
| 45 | `NEST-JWT-001` | [backend/src/authentication/auth.service.ts:189](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/auth.service.ts#L189) | Unresolved payload or options |
| 46 | `NEST-JWT-001` | [backend/src/authentication/auth.service.ts:222](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/auth.service.ts#L222) | Unresolved payload or options |
| 47 | `NEST-JWT-001` | [backend/src/authentication/guards/auth-token-access.guard.spec.ts:74](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-access.guard.spec.ts#L74) | Unresolved payload or options |
| 48 | `NEST-JWT-001` | [backend/src/authentication/guards/auth-token-access.guard.spec.ts:81](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-access.guard.spec.ts#L81) | Unresolved payload or options |
| 49 | `NEST-JWT-001` | [backend/src/authentication/guards/auth-token-access.guard.spec.ts:85](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-access.guard.spec.ts#L85) | Unresolved payload or options |
| 50 | `NEST-JWT-001` | [backend/src/authentication/guards/auth-token-refresh.guard.spec.ts:53](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-refresh.guard.spec.ts#L53) | Unresolved payload or options |
| 51 | `NEST-JWT-001` | [backend/src/authentication/guards/auth-token-refresh.guard.spec.ts:60](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-refresh.guard.spec.ts#L60) | Unresolved payload or options |
| 52 | `NEST-JWT-001` | [backend/src/authentication/guards/auth-token-refresh.guard.spec.ts:64](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-refresh.guard.spec.ts#L64) | Unresolved payload or options |
| 53 | `NEST-LOG-001` | [backend/src/app.service.spec.ts:17](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/app.service.spec.ts#L17) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 54 | `NEST-LOG-001` | [backend/src/applications/files/scheduler/files-scheduler.service.spec.ts:15](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/scheduler/files-scheduler.service.spec.ts#L15) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 55 | `NEST-LOG-001` | [backend/src/applications/users/guards/permissions.guard.spec.ts:11](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/guards/permissions.guard.spec.ts#L11) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 56 | `NEST-LOG-001` | [backend/src/applications/users/guards/roles.guard.spec.ts:11](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/guards/roles.guard.spec.ts#L11) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 57 | `NEST-LOG-001` | [backend/src/applications/users/services/users-queries.service.spec.ts:10](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/services/users-queries.service.spec.ts#L10) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 58 | `NEST-LOG-001` | [backend/src/infrastructure/cache/adapters/mysql-cache.adapter.spec.ts:10](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/infrastructure/cache/adapters/mysql-cache.adapter.spec.ts#L10) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 59 | `NEST-PASSPORT-001` | [backend/src/applications/files/editors/collabora-online/collabora-online.strategy.ts:12](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/editors/collabora-online/collabora-online.strategy.ts#L12) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 60 | `NEST-PASSPORT-001` | [backend/src/applications/files/editors/only-office/only-office.strategy.ts:12](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/editors/only-office/only-office.strategy.ts#L12) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 61 | `NEST-PASSPORT-001` | [backend/src/authentication/guards/auth-anonymous.strategy.ts:6](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-anonymous.strategy.ts#L6) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 62 | `NEST-PASSPORT-001` | [backend/src/authentication/guards/auth-local.strategy.ts:10](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-local.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 63 | `NEST-PASSPORT-001` | [backend/src/authentication/guards/auth-token-access.strategy.ts:13](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-access.strategy.ts#L13) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 64 | `NEST-PASSPORT-001` | [backend/src/authentication/guards/auth-token-refresh.strategy.ts:14](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-refresh.strategy.ts#L14) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 65 | `NEST-PASSPORT-001` | [backend/src/authentication/providers/two-fa/guards/auth-token-two-fa.strategy.ts:13](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/providers/two-fa/guards/auth-token-two-fa.strategy.ts#L13) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 66 | `NEST-PIPE-002` | [backend/src/app.bootstrap.ts:58](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/app.bootstrap.ts#L58) | Unproven argument context |
| 67 | `NEST-REFLECTOR-001` | [backend/src/applications/spaces/guards/space.guard.ts:77](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/spaces/guards/space.guard.ts#L77) | Unresolved argument of @nestjs/core#Reflector |
| 68 | `NEST-REFLECTOR-001` | [backend/src/applications/spaces/guards/space.guard.ts:82](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/spaces/guards/space.guard.ts#L82) | Unresolved argument of @nestjs/core#Reflector |
| 69 | `NEST-REFLECTOR-001` | [backend/src/applications/spaces/guards/space.guard.ts:83](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/spaces/guards/space.guard.ts#L83) | Unresolved argument of @nestjs/core#Reflector |
| 70 | `NEST-REFLECTOR-001` | [backend/src/applications/spaces/guards/space.guard.ts:84](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/spaces/guards/space.guard.ts#L84) | Unresolved argument of @nestjs/core#Reflector |
| 71 | `NEST-REFLECTOR-001` | [backend/src/applications/spaces/guards/space.guard.ts:100](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/spaces/guards/space.guard.ts#L100) | Unresolved argument of @nestjs/core#Reflector |
| 72 | `NEST-REFLECTOR-001` | [backend/src/applications/spaces/guards/space.guard.ts:102](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/spaces/guards/space.guard.ts#L102) | Unresolved argument of @nestjs/core#Reflector |
| 73 | `NEST-REFLECTOR-001` | [backend/src/applications/spaces/guards/space.guard.ts:103](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/spaces/guards/space.guard.ts#L103) | Unresolved argument of @nestjs/core#Reflector |
| 74 | `NEST-REFLECTOR-001` | [backend/src/applications/users/guards/permissions.guard.ts:14](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/guards/permissions.guard.ts#L14) | Unresolved argument of @nestjs/core#Reflector |
| 75 | `NEST-REFLECTOR-001` | [backend/src/applications/users/guards/roles.guard.ts:14](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/guards/roles.guard.ts#L14) | Unresolved argument of @nestjs/core#Reflector |
| 76 | `NEST-REFLECTOR-001` | [backend/src/authentication/auth.controller.spec.ts:305](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/auth.controller.spec.ts#L305) | Unresolved argument of @nestjs/core#Reflector |
| 77 | `NEST-REFLECTOR-001` | [backend/src/authentication/guards/auth-token-access.guard.spec.ts:285](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-access.guard.spec.ts#L285) | Unresolved argument of @nestjs/core#Reflector |
| 78 | `NEST-REFLECTOR-001` | [backend/src/authentication/guards/auth-token-access.guard.spec.ts:298](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-access.guard.spec.ts#L298) | Unresolved argument of @nestjs/core#Reflector |
| 79 | `NEST-REFLECTOR-001` | [backend/src/authentication/guards/auth-token-access.guard.spec.ts:299](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-access.guard.spec.ts#L299) | Unresolved argument of @nestjs/core#Reflector |
| 80 | `NEST-REFLECTOR-001` | [backend/src/authentication/guards/auth-token-access.guard.spec.ts:313](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-access.guard.spec.ts#L313) | Unresolved argument of @nestjs/core#Reflector |
| 81 | `NEST-REFLECTOR-001` | [backend/src/authentication/guards/auth-token-access.guard.ts:30](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-access.guard.ts#L30) | Unresolved argument of @nestjs/core#Reflector |
| 82 | `NEST-REFLECTOR-001` | [backend/src/authentication/guards/auth-token-access.guard.ts:31](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-access.guard.ts#L31) | Unresolved argument of @nestjs/core#Reflector |
| 83 | `NEST-REFLECTOR-001` | [backend/src/authentication/guards/auth-token-access.guard.ts:32](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-access.guard.ts#L32) | Unresolved argument of @nestjs/core#Reflector |
| 84 | `NEST-REFLECTOR-001` | [backend/src/authentication/guards/auth-token-access.guard.ts:33](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/guards/auth-token-access.guard.ts#L33) | Unresolved argument of @nestjs/core#Reflector |
| 85 | `NEST-REFLECTOR-001` | [backend/src/infrastructure/availability/availability.guard.ts:14](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/infrastructure/availability/availability.guard.ts#L14) | Unresolved argument of @nestjs/core#Reflector |
| 86 | `NEST-REFLECTOR-002` | [backend/src/applications/files/operations/files-operations.controller.spec.ts:72](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/operations/files-operations.controller.spec.ts#L72) | Unresolved argument of @nestjs/core#Reflector |
| 87 | `NEST-REFLECTOR-002` | [backend/src/applications/files/operations/files-operations.controller.spec.ts:73](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/files/operations/files-operations.controller.spec.ts#L73) | Unresolved argument of @nestjs/core#Reflector |
| 88 | `NEST-REFLECTOR-002` | [backend/src/applications/sync/sync.controller.spec.ts:65](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/sync/sync.controller.spec.ts#L65) | Unresolved argument of @nestjs/core#Reflector |
| 89 | `NEST-REFLECTOR-002` | [backend/src/applications/sync/sync.controller.spec.ts:70](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/sync/sync.controller.spec.ts#L70) | Unresolved argument of @nestjs/core#Reflector |
| 90 | `NEST-TEST-001` | [backend/src/applications/webdav/filters/webdav.filter.spec.ts:32](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/webdav/filters/webdav.filter.spec.ts#L32) | Unresolved lookup lifetime |
| 91 | `NEST-TEST-001` | [backend/src/applications/webdav/filters/webdav.filter.spec.ts:32](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/webdav/filters/webdav.filter.spec.ts#L32) | Unresolved lookup lifetime |
| 92 | `NEST-WS-006` | [backend/src/applications/users/users.gateway.ts:72](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/users.gateway.ts#L72) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 93 | `RXJS-006` | [frontend/src/app/applications/files/components/viewers/files-viewer-drawio.component.ts:361](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/files/components/viewers/files-viewer-drawio.component.ts#L361) | A condition decides whether rxjs#firstValueFrom runs |
| 94 | `RXJS-006` | [frontend/src/app/applications/files/components/viewers/files-viewer-drawio.component.ts:364](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/files/components/viewers/files-viewer-drawio.component.ts#L364) | A condition decides whether rxjs#firstValueFrom runs |
| 95 | `RXJS-006` | [frontend/src/app/applications/files/services/files.service.ts:540](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/files/services/files.service.ts#L540) | A condition decides whether rxjs#firstValueFrom runs |
| 96 | `RXJS-006` | [frontend/src/app/applications/files/services/files.service.ts:558](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/files/services/files.service.ts#L558) | A condition decides whether rxjs#firstValueFrom runs |
| 97 | `RXJS-008` | [frontend/src/app/applications/links/services/links.service.ts:142](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/links/services/links.service.ts#L142) | A condition decides whether rxjs#throwError runs |
| 98 | `RXJS-008` | [frontend/src/app/applications/versions/components/sidebar/versions-selection.component.ts:315](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/applications/versions/components/sidebar/versions-selection.component.ts#L315) | A condition decides whether rxjs#throwError runs |
| 99 | `RXJS-008` | [frontend/src/app/auth/auth.interceptor.ts:45](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/auth/auth.interceptor.ts#L45) | A condition decides whether rxjs#throwError runs |
| 100 | `RXJS-008` | [frontend/src/app/auth/auth.interceptor.ts:58](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/auth/auth.interceptor.ts#L58) | A condition decides whether rxjs#throwError runs |
| 101 | `RXJS-008` | [frontend/src/app/auth/auth.service.ts:149](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/frontend/src/app/auth/auth.service.ts#L149) | A condition decides whether rxjs#throwError runs |
| 102 | `SOCKETIO-001` | [backend/src/applications/notifications/notifications.gateway.ts:12](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/notifications/notifications.gateway.ts#L12) | Unresolved argument of socket.io#Server |
| 103 | `SOCKETIO-001` | [backend/src/applications/users/users.gateway.ts:83](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/users.gateway.ts#L83) | Unresolved argument of socket.io#Server |
| 104 | `SOCKETIO-003` | [backend/src/applications/users/users.gateway.ts:153](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/applications/users/users.gateway.ts#L153) | Unresolved argument of socket.io#Server |
| 105 | `SOCKETIO-009` | [backend/src/infrastructure/websocket/adapters/web-socket.adapter.ts:50](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/infrastructure/websocket/adapters/web-socket.adapter.ts#L50) | Unresolved argument of socket.io#Namespace |
| 106 | `ZOD-023` | [backend/src/authentication/providers/ldap/auth-ldap.config.ts:31](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/providers/ldap/auth-ldap.config.ts#L31) | Unresolved argument of zod#z.preprocess |
| 107 | `ZOD-023` | [backend/src/authentication/providers/ldap/auth-ldap.config.ts:32](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/providers/ldap/auth-ldap.config.ts#L32) | Unresolved argument of zod#z.preprocess |
| 108 | `ZOD-023` | [backend/src/authentication/providers/oidc/auth-oidc.config.ts:36](https://github.com/Sync-in/server/blob/f17923906d69961c387ea2a4c2759ca3154b6120/backend/src/authentication/providers/oidc/auth-oidc.config.ts#L36) | Unresolved argument of zod#z.preprocess |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 417 | 3 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 59 | 44 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 86 | 2 | 0 |
| `rxjs` | 7.8.2 | 37 | 15 | 9 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 31 | 20 | 1 |
| `@nestjs/jwt` | 12.0.5 | 0 | 13 | 16 | 18 |
| `@nestjs/passport` | 12.0.2 | 0 | 1 | 7 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 5 | 1 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 4 | 0 | 0 |
| `mysql2` | 3.26.6 | 0 | 2 | 2 | 0 |
| `socket.io` | 4.8.4 | 0 | 0 | 4 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `nodemailer` | 10.6.7 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `redis` | 6.4.0 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **37** | **635** | **108** | **19** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 20 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 1 | 5 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 11 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 10 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 4 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 2 | 0 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 2 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-AXIOS-001`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 45 | 12 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 4 | 0 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 16 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 6 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 7 | 0 | 12 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 0 | 6 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 6 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 1 | 7 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 19 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 2 | 4 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 4 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 82 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 8 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 1 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 2 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 2 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 1 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 7 | 4 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 6 | 5 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 37 | 0 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 2 | 0 |
| [`SOCKETIO-003`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L64-L66) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 0 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 10 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 7 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 7 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 16 | 3 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 19 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 58 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 29 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 22 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 246 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/schedule`, `nodemailer`, `passport`, `pino`, `redis`, `supertest`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 107 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@acrodata/code-editor`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/router`, `@codemirror/language-data`, `@eslint-community/regexpp`, `@eslint/js`, `@faker-js/faker`, `@fastify/cookie`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/send`, `@fastify/static`, `@fontsource-variable/inter`, `@golevelup/ts-vitest`, `@knaadh/nestjs-drizzle-mysql2`, `@lucide/angular`, `@lukeed/ms`, `@nestjs/common`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@perfectmemory/ngx-contextmenu`, `@rspack/core`, `@socket.io/cluster-adapter`, `@socket.io/redis-adapter`, `@swc/core`, `@tiptap/core`, `@tiptap/extension-image`, `@tiptap/extension-list`, `@tiptap/extension-table`, `@tiptap/extension-task-list`, `@tiptap/markdown`, `@tiptap/starter-kit`, `@types/fs-extra`, `@types/html-to-text`, `@types/mime-types`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/passport-strategy`, `@types/sax`, `@types/supertest`, `@types/text-to-svg`, `@videojs/html`, `@vitest/coverage-v8`, `@zip.js/zip.js`, `angular-eslint`, `angular-l10n`, `bcryptjs`, `bootstrap`, `codemirror`, `commit-and-tag-version`, `dayjs`, `deepmerge`, `drizzle-kit`, `entities`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `fast-xml-builder`, `fast-xml-parser`, `fast-xml-validator`, `fs-extra`, `html-to-text`, `husky`, `ipaddr.js`, `js-yaml`, `ldapts`, `mime-types`, `nestjs-pino`, `ngx-bootstrap`, `ngx-clipboard`, `ngx-socket-io`, `ngx-tiptap`, `noop3`, `openid-client`, `passport-jwt`, `passport-local`, `pdfjs-dist`, `pino-abstract-transport`, `pino-http`, `pino-pretty`, `prettier`, `qrcode-generator`, `re2js`, `sax`, `sharp`, `source-map-support`, `tar`, `tesseract.js`, `text-to-svg`, `time2fa`, `ts-node`, `tsconfig-paths`, `tslib`, `typescript`, `typescript-eslint`, `unpdf`, `unplugin-swc`, `webpack-node-externals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Sync-in/server.git
cd server
git checkout f17923906d69961c387ea2a4c2759ca3154b6120
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
