# mahmudul-elahi/salamatinnovation-backend

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [mahmudul-elahi/salamatinnovation-backend](https://github.com/mahmudul-elahi/salamatinnovation-backend), "Salamat Innovation POS & ERP backend (NestJS)" |
| Commit | [`6480a0d`](https://github.com/mahmudul-elahi/salamatinnovation-backend/tree/6480a0df5279b1aaf87be8c67723ca79a6623bc3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 855 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7,320 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 6,959 | The code follows the rule |
| Open | 298 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 61 | The rule does not concern this place or the installed version |
| **Total** | **7,320** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mahmudul-elahi__salamatinnovation-backend.csv.gz](mahmudul-elahi__salamatinnovation-backend.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 2 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 2 places</summary>

- [src/common/interceptors/logging.interceptor.ts:9](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/interceptors/logging.interceptor.ts#L9)
- [src/common/interceptors/transform.interceptor.ts:9](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/interceptors/transform.interceptor.ts#L9)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 130 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 95 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 64 | Another function builds it. |
| The call cannot be followed | 8 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A configuration value cannot be read | 1 | For example, a function builds the configuration. |
| **Total** | **298** | |

<details>
<summary>All 298 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-ASYNC-CONTEXT-001` | [src/common/context/request-context.ts:26](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/context/request-context.ts#L26) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 2 | `NEST-ASYNC-CONTEXT-001` | [src/common/context/request-context.ts:46](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/context/request-context.ts#L46) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 3 | `NEST-DI-006` | [src/common/filters/all-exceptions.filter.ts:21](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/filters/all-exceptions.filter.ts#L21) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/common/guards/jwt-auth.guard.ts:8](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/guards/jwt-auth.guard.ts#L8) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/common/guards/permissions.guard.ts:12](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/guards/permissions.guard.ts#L12) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/common/interceptors/transform.interceptor.ts:24](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/interceptors/transform.interceptor.ts#L24) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/database/prisma.service.ts:12](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/database/prisma.service.ts#L12) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/infrastructure/crypto/secret-box.ts:46](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/crypto/secret-box.ts#L46) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/infrastructure/mail/mail-transport.service.ts:44](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail-transport.service.ts#L44) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/infrastructure/mail/mail.service.ts:33](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail.service.ts#L33) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/infrastructure/realtime/realtime.service.ts:26](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/realtime/realtime.service.ts#L26) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/infrastructure/redis/redis-idempotency.store.ts:65](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/redis/redis-idempotency.store.ts#L65) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/infrastructure/redis/redis-lock.store.ts:48](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/redis/redis-lock.store.ts#L48) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/infrastructure/redis/redis.service.ts:29](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/redis/redis.service.ts#L29) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/infrastructure/scanner/malware-scanner.service.ts:27](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/scanner/malware-scanner.service.ts#L27) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/infrastructure/storage/bucket-bootstrap.service.ts:20](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/storage/bucket-bootstrap.service.ts#L20) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/infrastructure/storage/bucket-bootstrap.service.ts:21](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/storage/bucket-bootstrap.service.ts#L21) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/modules/accounting/services/payments.service.ts:145](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/accounting/services/payments.service.ts#L145) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/modules/accounts/services/account-rules.service.ts:47](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/accounts/services/account-rules.service.ts#L47) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/modules/attendance/services/corrections.service.ts:86](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/attendance/services/corrections.service.ts#L86) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/modules/audit/audit.service.ts:86](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/audit/audit.service.ts#L86) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/modules/auth/guards/mfa-enrollment.guard.ts:27](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/guards/mfa-enrollment.guard.ts#L27) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/modules/auth/guards/mfa-enrollment.guard.ts:28](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/guards/mfa-enrollment.guard.ts#L28) | Unresolved registration path declaration:src/modules/settings/settings.service.ts#SettingsService |
| 24 | `NEST-DI-006` | [src/modules/auth/services/auth.service.ts:48](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/services/auth.service.ts#L48) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/modules/auth/services/passkey.service.ts:59](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/services/passkey.service.ts#L59) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/modules/auth/services/security-notice.service.ts:24](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/services/security-notice.service.ts#L24) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/modules/auth/services/token.service.ts:78](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/services/token.service.ts#L78) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/modules/auth/services/token.service.ts:83](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/services/token.service.ts#L83) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/modules/auth/strategies/jwt.strategy.ts:15](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/strategies/jwt.strategy.ts#L15) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/modules/branches/branch-context.guard.ts:37](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/branches/branch-context.guard.ts#L37) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/modules/branches/branch-context.guard.ts:38](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/branches/branch-context.guard.ts#L38) | Unresolved registration path declaration:src/modules/branches/branches.service.ts#BranchesService |
| 32 | `NEST-DI-006` | [src/modules/branches/branches.service.ts:37](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/branches/branches.service.ts#L37) | unavailable value CACHE_MANAGER at src/modules/branches/branches.service.ts:37 |
| 33 | `NEST-DI-006` | [src/modules/branches/branches.service.ts:38](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/branches/branches.service.ts#L38) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/modules/catalog/services/brands.service.ts:73](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/catalog/services/brands.service.ts#L73) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/modules/catalog/services/categories.service.ts:73](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/catalog/services/categories.service.ts#L73) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/modules/catalog/services/products.service.ts:119](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/catalog/services/products.service.ts#L119) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/modules/chat/chat-meta.service.ts:43](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/chat/chat-meta.service.ts#L43) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/modules/chat/chat.service.ts:104](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/chat/chat.service.ts#L104) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/modules/cms/refresh/website-refresh.service.ts:47](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/refresh/website-refresh.service.ts#L47) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/modules/couriers/courier-imports.service.ts:131](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/couriers/courier-imports.service.ts#L131) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/modules/couriers/courier-webhooks.service.ts:31](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/couriers/courier-webhooks.service.ts#L31) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [src/modules/documents/document-jobs.service.ts:93](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/documents/document-jobs.service.ts#L93) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/modules/documents/document-jobs.service.ts:94](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/documents/document-jobs.service.ts#L94) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/modules/documents/document-jobs.service.ts:95](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/documents/document-jobs.service.ts#L95) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [src/modules/email-templates/email-templates.service.ts:49](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/email-templates/email-templates.service.ts#L49) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/modules/employees/services/job-history.service.ts:98](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/employees/services/job-history.service.ts#L98) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [src/modules/files/files.service.ts:135](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.service.ts#L135) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [src/modules/files/files.service.ts:136](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.service.ts#L136) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [src/modules/files/files.service.ts:138](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.service.ts#L138) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [src/modules/files/files.service.ts:140](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.service.ts#L140) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [src/modules/files/public-files.controller.ts:40](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/public-files.controller.ts#L40) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [src/modules/health/health.controller.ts:24](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/health/health.controller.ts#L24) | Unsupported or implicit key |
| 53 | `NEST-DI-006` | [src/modules/health/health.controller.ts:25](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/health/health.controller.ts#L25) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [src/modules/health/health.controller.ts:26](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/health/health.controller.ts#L26) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [src/modules/health/health.controller.ts:27](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/health/health.controller.ts#L27) | Unsupported or implicit key |
| 56 | `NEST-DI-006` | [src/modules/integrations/api-clients.service.ts:83](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/integrations/api-clients.service.ts#L83) | Unsupported or implicit key |
| 57 | `NEST-DI-006` | [src/modules/integrations/webhook-dispatcher.service.ts:78](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/integrations/webhook-dispatcher.service.ts#L78) | Unsupported or implicit key |
| 58 | `NEST-DI-006` | [src/modules/integrations/webhook-dispatcher.service.ts:79](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/integrations/webhook-dispatcher.service.ts#L79) | Unsupported or implicit key |
| 59 | `NEST-DI-006` | [src/modules/integrations/webhook-endpoints.service.ts:57](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/integrations/webhook-endpoints.service.ts#L57) | Unsupported or implicit key |
| 60 | `NEST-DI-006` | [src/modules/inventory/ledger/inventory-ledger.service.ts:23](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/inventory/ledger/inventory-ledger.service.ts#L23) | Unsupported or implicit key |
| 61 | `NEST-DI-006` | [src/modules/leave/leave-requests.service.ts:89](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/leave/leave-requests.service.ts#L89) | Unsupported or implicit key |
| 62 | `NEST-DI-006` | [src/modules/notifications/notifications.service.ts:62](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/notifications/notifications.service.ts#L62) | Unsupported or implicit key |
| 63 | `NEST-DI-006` | [src/modules/orders/services/order-access.service.ts:18](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/services/order-access.service.ts#L18) | Unsupported or implicit key |
| 64 | `NEST-DI-006` | [src/modules/orders/services/order-approval.service.ts:55](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/services/order-approval.service.ts#L55) | Unsupported or implicit key |
| 65 | `NEST-DI-006` | [src/modules/orders/services/order-payments.service.ts:76](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/services/order-payments.service.ts#L76) | Unsupported or implicit key |
| 66 | `NEST-DI-006` | [src/modules/orders/services/order-payments.service.ts:79](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/services/order-payments.service.ts#L79) | Unsupported or implicit key |
| 67 | `NEST-DI-006` | [src/modules/orders/services/order-webhooks.service.ts:20](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/services/order-webhooks.service.ts#L20) | Unsupported or implicit key |
| 68 | `NEST-DI-006` | [src/modules/orders/services/orders.service.ts:113](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/services/orders.service.ts#L113) | Unsupported or implicit key |
| 69 | `NEST-DI-006` | [src/modules/partners/partners.service.ts:91](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/partners/partners.service.ts#L91) | Unsupported or implicit key |
| 70 | `NEST-DI-006` | [src/modules/payroll/payruns.service.ts:114](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/payroll/payruns.service.ts#L114) | Unsupported or implicit key |
| 71 | `NEST-DI-006` | [src/modules/payroll/payslips.service.ts:124](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/payroll/payslips.service.ts#L124) | Unsupported or implicit key |
| 72 | `NEST-DI-006` | [src/modules/product-content/barcodes/barcodes.service.ts:34](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/product-content/barcodes/barcodes.service.ts#L34) | Unsupported or implicit key |
| 73 | `NEST-DI-006` | [src/modules/product-content/product-content.shared.ts:24](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/product-content/product-content.shared.ts#L24) | Unsupported or implicit key |
| 74 | `NEST-DI-006` | [src/modules/product-content/services/seo.service.ts:44](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/product-content/services/seo.service.ts#L44) | Unsupported or implicit key |
| 75 | `NEST-DI-006` | [src/modules/realtime/realtime.gateway.ts:56](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/realtime/realtime.gateway.ts#L56) | Unsupported or implicit key |
| 76 | `NEST-DI-006` | [src/modules/storefront/hero/hero-campaigns.service.ts:72](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/storefront/hero/hero-campaigns.service.ts#L72) | Unsupported or implicit key |
| 77 | `NEST-DI-006` | [src/modules/storefront/hero/hero-experiments.service.ts:58](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/storefront/hero/hero-experiments.service.ts#L58) | Unsupported or implicit key |
| 78 | `NEST-DI-009` | [src/common/filters/all-exceptions.filter.ts:21](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/filters/all-exceptions.filter.ts#L21) | Unsupported or implicit key |
| 79 | `NEST-DI-009` | [src/common/guards/jwt-auth.guard.ts:8](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/guards/jwt-auth.guard.ts#L8) | Unsupported or implicit key |
| 80 | `NEST-DI-009` | [src/common/guards/permissions.guard.ts:12](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/guards/permissions.guard.ts#L12) | Unsupported or implicit key |
| 81 | `NEST-DI-009` | [src/common/interceptors/transform.interceptor.ts:24](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/interceptors/transform.interceptor.ts#L24) | Unsupported or implicit key |
| 82 | `NEST-DI-009` | [src/infrastructure/mail/mail.service.ts:33](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail.service.ts#L33) | Unsupported or implicit key |
| 83 | `NEST-DI-009` | [src/infrastructure/storage/bucket-bootstrap.service.ts:21](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/storage/bucket-bootstrap.service.ts#L21) | Unsupported or implicit key |
| 84 | `NEST-DI-009` | [src/modules/auth/guards/mfa-enrollment.guard.ts:27](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/guards/mfa-enrollment.guard.ts#L27) | Unsupported or implicit key |
| 85 | `NEST-DI-009` | [src/modules/branches/branch-context.guard.ts:37](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/branches/branch-context.guard.ts#L37) | Unsupported or implicit key |
| 86 | `NEST-DI-009` | [src/modules/branches/branches.service.ts:37](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/branches/branches.service.ts#L37) | unavailable value CACHE_MANAGER at src/modules/branches/branches.service.ts:37 |
| 87 | `NEST-DI-009` | [src/modules/chat/chat-meta.service.ts:43](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/chat/chat-meta.service.ts#L43) | Unsupported or implicit key |
| 88 | `NEST-DI-009` | [src/modules/chat/chat.service.ts:104](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/chat/chat.service.ts#L104) | Unsupported or implicit key |
| 89 | `NEST-DI-009` | [src/modules/cms/refresh/website-refresh.service.ts:47](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/refresh/website-refresh.service.ts#L47) | Unsupported or implicit key |
| 90 | `NEST-DI-009` | [src/modules/couriers/courier-imports.service.ts:131](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/couriers/courier-imports.service.ts#L131) | Unsupported or implicit key |
| 91 | `NEST-DI-009` | [src/modules/couriers/courier-webhooks.service.ts:31](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/couriers/courier-webhooks.service.ts#L31) | Unsupported or implicit key |
| 92 | `NEST-DI-009` | [src/modules/documents/document-jobs.service.ts:94](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/documents/document-jobs.service.ts#L94) | Unsupported or implicit key |
| 93 | `NEST-DI-009` | [src/modules/documents/document-jobs.service.ts:95](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/documents/document-jobs.service.ts#L95) | Unsupported or implicit key |
| 94 | `NEST-DI-009` | [src/modules/files/files.service.ts:135](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.service.ts#L135) | Unsupported or implicit key |
| 95 | `NEST-DI-009` | [src/modules/files/files.service.ts:136](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.service.ts#L136) | Unsupported or implicit key |
| 96 | `NEST-DI-009` | [src/modules/files/files.service.ts:138](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.service.ts#L138) | Unsupported or implicit key |
| 97 | `NEST-DI-009` | [src/modules/files/public-files.controller.ts:40](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/public-files.controller.ts#L40) | Unsupported or implicit key |
| 98 | `NEST-DI-009` | [src/modules/integrations/webhook-dispatcher.service.ts:79](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/integrations/webhook-dispatcher.service.ts#L79) | Unsupported or implicit key |
| 99 | `NEST-DI-009` | [src/modules/orders/services/order-webhooks.service.ts:20](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/services/order-webhooks.service.ts#L20) | Unsupported or implicit key |
| 100 | `NEST-DI-009` | [src/modules/payroll/payslips.service.ts:124](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/payroll/payslips.service.ts#L124) | Unsupported or implicit key |
| 101 | `NEST-GLOBAL-001` | [src/app.module.ts:225](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L225) | Unresolved shared registration |
| 102 | `NEST-GLOBAL-001` | [src/app.module.ts:226](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L226) | Unresolved shared registration |
| 103 | `NEST-GLOBAL-002` | [src/app.module.ts:225](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L225) | Unresolved shared registration |
| 104 | `NEST-GLOBAL-002` | [src/app.module.ts:226](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L226) | Unresolved shared registration |
| 105 | `NEST-GLOBAL-003` | [src/app.module.ts:225](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L225) | Unresolved shared registration |
| 106 | `NEST-GLOBAL-003` | [src/app.module.ts:226](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L226) | Unresolved shared registration |
| 107 | `NEST-HEALTH-002` | [src/modules/health/health.controller.ts:40](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/health/health.controller.ts#L40) | Unresolved unit value |
| 108 | `NEST-HEALTH-006` | [src/modules/health/health.controller.ts:54](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/health/health.controller.ts#L54) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 109 | `NEST-HEALTH-006` | [src/modules/health/health.controller.ts:60](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/health/health.controller.ts#L60) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 110 | `NEST-INT-001` | [src/modules/catalog/controllers/products.controller.ts:108](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/catalog/controllers/products.controller.ts#L108) | Unresolved callable member intercept |
| 111 | `NEST-INT-001` | [src/modules/chat/chat.controllers.ts:374](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/chat/chat.controllers.ts#L374) | Unresolved callable member intercept |
| 112 | `NEST-INT-001` | [src/modules/couriers/couriers.controllers.ts:139](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/couriers/couriers.controllers.ts#L139) | Unresolved callable member intercept |
| 113 | `NEST-INT-001` | [src/modules/employees/controllers/employee-details.controller.ts:222](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/employees/controllers/employee-details.controller.ts#L222) | Unresolved callable member intercept |
| 114 | `NEST-INT-001` | [src/modules/files/files.controller.ts:144](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.controller.ts#L144) | Unresolved callable member intercept |
| 115 | `NEST-INT-001` | [src/modules/finance/controllers/directors.controller.ts:122](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/finance/controllers/directors.controller.ts#L122) | Unresolved callable member intercept |
| 116 | `NEST-INT-001` | [src/modules/finance/controllers/money-entry.controllers.ts:128](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/finance/controllers/money-entry.controllers.ts#L128) | Unproven argument context |
| 117 | `NEST-INT-001` | [src/modules/partners/partners.controller.ts:238](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/partners/partners.controller.ts#L238) | Unresolved callable member intercept |
| 118 | `NEST-INT-001` | [src/modules/storefront/content.controllers.ts:297](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/storefront/content.controllers.ts#L297) | Unresolved callable member intercept |
| 119 | `NEST-JWT-001` | [src/modules/auth/services/token.service.ts:244](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/services/token.service.ts#L244) | Unresolved payload or options |
| 120 | `NEST-JWT-001` | [src/modules/auth/services/token.service.ts:245](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/services/token.service.ts#L245) | Unresolved payload or options |
| 121 | `NEST-JWT-001` | [src/modules/integrations/api-clients.service.ts:370](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/integrations/api-clients.service.ts#L370) | Unresolved payload or options |
| 122 | `NEST-JWT-001` | [test/unit/modules/auth/services/token.service.spec.ts:308](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/test/unit/modules/auth/services/token.service.spec.ts#L308) | Unresolved payload or options |
| 123 | `NEST-MOD-001` | [src/app.module.ts:87](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L87) | Unresolved import marker |
| 124 | `NEST-MOD-001` | [src/app.module.ts:95](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L95) | Unresolved import marker |
| 125 | `NEST-MOD-001` | [src/app.module.ts:122](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L122) | Unresolved import marker |
| 126 | `NEST-MOD-001` | [src/app.module.ts:130](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L130) | Unresolved import marker |
| 127 | `NEST-MOD-001` | [src/app.module.ts:138](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L138) | Unresolved import marker |
| 128 | `NEST-MOD-001` | [src/app.module.ts:158](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L158) | Unresolved import marker |
| 129 | `NEST-MOD-001` | [src/app.module.ts:166](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L166) | Unresolved import marker |
| 130 | `NEST-MOD-001` | [src/app.module.ts:169](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L169) | Unresolved import marker |
| 131 | `NEST-MOD-001` | [src/app.module.ts:172](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L172) | Unresolved import marker |
| 132 | `NEST-MOD-001` | [src/app.module.ts:174](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L174) | Unresolved import marker |
| 133 | `NEST-MOD-001` | [src/infrastructure/mail/mail.module.ts:14](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail.module.ts#L14) | Unresolved import marker |
| 134 | `NEST-MOD-001` | [src/infrastructure/storage/app-storage.module.ts:39](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/storage/app-storage.module.ts#L39) | Unresolved import marker |
| 135 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:32](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/auth.module.ts#L32) | Unresolved import marker |
| 136 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:34](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/auth.module.ts#L34) | Unresolved import marker |
| 137 | `NEST-MOD-001` | [src/modules/chat/chat.module.ts:19](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/chat/chat.module.ts#L19) | Unresolved import marker |
| 138 | `NEST-MOD-001` | [src/modules/cms/cms.module.ts:29](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/cms.module.ts#L29) | Unresolved import marker |
| 139 | `NEST-MOD-001` | [src/modules/couriers/couriers.module.ts:21](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/couriers/couriers.module.ts#L21) | Unresolved import marker |
| 140 | `NEST-MOD-001` | [src/modules/documents/documents.module.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/documents/documents.module.ts#L17) | Unresolved import marker |
| 141 | `NEST-MOD-001` | [src/modules/files/files.module.ts:19](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.module.ts#L19) | Unresolved import marker |
| 142 | `NEST-MOD-001` | [src/modules/health/health.module.ts:7](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/health/health.module.ts#L7) | Unresolved import marker |
| 143 | `NEST-MOD-001` | [src/modules/integrations/integrations.module.ts:25](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/integrations/integrations.module.ts#L25) | Unresolved import marker |
| 144 | `NEST-MOD-001` | [src/modules/orders/orders.module.ts:41](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/orders.module.ts#L41) | Unresolved import marker |
| 145 | `NEST-MOD-001` | [src/modules/payroll/payroll.module.ts:23](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/payroll/payroll.module.ts#L23) | Unresolved import marker |
| 146 | `NEST-MOD-002` | [src/app.module.ts:87](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L87) | Unresolved import marker |
| 147 | `NEST-MOD-002` | [src/app.module.ts:95](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L95) | Unresolved import marker |
| 148 | `NEST-MOD-002` | [src/app.module.ts:122](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L122) | Unresolved import marker |
| 149 | `NEST-MOD-002` | [src/app.module.ts:130](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L130) | Unresolved import marker |
| 150 | `NEST-MOD-002` | [src/app.module.ts:138](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L138) | Unresolved import marker |
| 151 | `NEST-MOD-002` | [src/app.module.ts:158](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L158) | Unresolved import marker |
| 152 | `NEST-MOD-002` | [src/app.module.ts:166](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L166) | Unresolved import marker |
| 153 | `NEST-MOD-002` | [src/app.module.ts:169](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L169) | Unresolved import marker |
| 154 | `NEST-MOD-002` | [src/app.module.ts:172](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L172) | Unresolved import marker |
| 155 | `NEST-MOD-002` | [src/app.module.ts:174](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L174) | Unresolved import marker |
| 156 | `NEST-MOD-002` | [src/infrastructure/mail/mail.module.ts:14](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail.module.ts#L14) | Unresolved import marker |
| 157 | `NEST-MOD-002` | [src/infrastructure/storage/app-storage.module.ts:39](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/storage/app-storage.module.ts#L39) | Unresolved import marker |
| 158 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:32](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/auth.module.ts#L32) | Unresolved import marker |
| 159 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:34](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/auth.module.ts#L34) | Unresolved import marker |
| 160 | `NEST-MOD-002` | [src/modules/chat/chat.module.ts:19](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/chat/chat.module.ts#L19) | Unresolved import marker |
| 161 | `NEST-MOD-002` | [src/modules/cms/cms.module.ts:29](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/cms.module.ts#L29) | Unresolved import marker |
| 162 | `NEST-MOD-002` | [src/modules/couriers/couriers.module.ts:21](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/couriers/couriers.module.ts#L21) | Unresolved import marker |
| 163 | `NEST-MOD-002` | [src/modules/documents/documents.module.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/documents/documents.module.ts#L17) | Unresolved import marker |
| 164 | `NEST-MOD-002` | [src/modules/files/files.module.ts:19](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.module.ts#L19) | Unresolved import marker |
| 165 | `NEST-MOD-002` | [src/modules/health/health.module.ts:7](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/health/health.module.ts#L7) | Unresolved import marker |
| 166 | `NEST-MOD-002` | [src/modules/integrations/integrations.module.ts:25](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/integrations/integrations.module.ts#L25) | Unresolved import marker |
| 167 | `NEST-MOD-002` | [src/modules/orders/orders.module.ts:41](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/orders.module.ts#L41) | Unresolved import marker |
| 168 | `NEST-MOD-002` | [src/modules/payroll/payroll.module.ts:23](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/payroll/payroll.module.ts#L23) | Unresolved import marker |
| 169 | `NEST-MOD-003` | [src/app.module.ts:87](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L87) | Unresolved import marker |
| 170 | `NEST-MOD-003` | [src/app.module.ts:95](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L95) | Unresolved import marker |
| 171 | `NEST-MOD-003` | [src/app.module.ts:122](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L122) | Unresolved import marker |
| 172 | `NEST-MOD-003` | [src/app.module.ts:130](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L130) | Unresolved import marker |
| 173 | `NEST-MOD-003` | [src/app.module.ts:138](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L138) | Unresolved import marker |
| 174 | `NEST-MOD-003` | [src/app.module.ts:158](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L158) | Unresolved import marker |
| 175 | `NEST-MOD-003` | [src/app.module.ts:166](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L166) | Unresolved import marker |
| 176 | `NEST-MOD-003` | [src/app.module.ts:169](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L169) | Unresolved import marker |
| 177 | `NEST-MOD-003` | [src/app.module.ts:172](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L172) | Unresolved import marker |
| 178 | `NEST-MOD-003` | [src/app.module.ts:174](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L174) | Unresolved import marker |
| 179 | `NEST-MOD-003` | [src/infrastructure/mail/mail.module.ts:14](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail.module.ts#L14) | Unresolved import marker |
| 180 | `NEST-MOD-003` | [src/infrastructure/storage/app-storage.module.ts:39](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/storage/app-storage.module.ts#L39) | Unresolved import marker |
| 181 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:32](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/auth.module.ts#L32) | Unresolved import marker |
| 182 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:34](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/auth.module.ts#L34) | Unresolved import marker |
| 183 | `NEST-MOD-003` | [src/modules/chat/chat.module.ts:19](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/chat/chat.module.ts#L19) | Unresolved import marker |
| 184 | `NEST-MOD-003` | [src/modules/cms/cms.module.ts:29](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/cms.module.ts#L29) | Unresolved import marker |
| 185 | `NEST-MOD-003` | [src/modules/couriers/couriers.module.ts:21](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/couriers/couriers.module.ts#L21) | Unresolved import marker |
| 186 | `NEST-MOD-003` | [src/modules/documents/documents.module.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/documents/documents.module.ts#L17) | Unresolved import marker |
| 187 | `NEST-MOD-003` | [src/modules/files/files.module.ts:19](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.module.ts#L19) | Unresolved import marker |
| 188 | `NEST-MOD-003` | [src/modules/health/health.module.ts:7](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/health/health.module.ts#L7) | Unresolved import marker |
| 189 | `NEST-MOD-003` | [src/modules/integrations/integrations.module.ts:25](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/integrations/integrations.module.ts#L25) | Unresolved import marker |
| 190 | `NEST-MOD-003` | [src/modules/orders/orders.module.ts:41](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/orders.module.ts#L41) | Unresolved import marker |
| 191 | `NEST-MOD-003` | [src/modules/payroll/payroll.module.ts:23](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/payroll/payroll.module.ts#L23) | Unresolved import marker |
| 192 | `NEST-MOD-004` | [src/app.module.ts:87](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L87) | Unresolved collection entry |
| 193 | `NEST-MOD-004` | [src/app.module.ts:95](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L95) | Unresolved collection entry |
| 194 | `NEST-MOD-004` | [src/app.module.ts:122](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L122) | Unresolved collection entry |
| 195 | `NEST-MOD-004` | [src/app.module.ts:130](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L130) | Unresolved collection entry |
| 196 | `NEST-MOD-004` | [src/app.module.ts:138](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L138) | Unresolved collection entry |
| 197 | `NEST-MOD-004` | [src/app.module.ts:158](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L158) | Unresolved collection entry |
| 198 | `NEST-MOD-004` | [src/app.module.ts:166](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L166) | Unresolved collection entry |
| 199 | `NEST-MOD-004` | [src/app.module.ts:169](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L169) | Unresolved collection entry |
| 200 | `NEST-MOD-004` | [src/app.module.ts:172](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L172) | Unresolved collection entry |
| 201 | `NEST-MOD-004` | [src/app.module.ts:174](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L174) | Unresolved collection entry |
| 202 | `NEST-MOD-004` | [src/infrastructure/mail/mail.module.ts:14](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail.module.ts#L14) | Unresolved collection entry |
| 203 | `NEST-MOD-004` | [src/infrastructure/storage/app-storage.module.ts:39](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/storage/app-storage.module.ts#L39) | Unresolved collection entry |
| 204 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:32](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/auth.module.ts#L32) | Unresolved collection entry |
| 205 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:34](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/auth.module.ts#L34) | Unresolved collection entry |
| 206 | `NEST-MOD-004` | [src/modules/chat/chat.module.ts:19](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/chat/chat.module.ts#L19) | Unresolved collection entry |
| 207 | `NEST-MOD-004` | [src/modules/cms/cms.module.ts:29](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/cms.module.ts#L29) | Unresolved collection entry |
| 208 | `NEST-MOD-004` | [src/modules/couriers/couriers.module.ts:21](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/couriers/couriers.module.ts#L21) | Unresolved collection entry |
| 209 | `NEST-MOD-004` | [src/modules/documents/documents.module.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/documents/documents.module.ts#L17) | Unresolved collection entry |
| 210 | `NEST-MOD-004` | [src/modules/files/files.module.ts:19](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.module.ts#L19) | Unresolved collection entry |
| 211 | `NEST-MOD-004` | [src/modules/health/health.module.ts:7](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/health/health.module.ts#L7) | Unresolved collection entry |
| 212 | `NEST-MOD-004` | [src/modules/integrations/integrations.module.ts:25](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/integrations/integrations.module.ts#L25) | Unresolved collection entry |
| 213 | `NEST-MOD-004` | [src/modules/orders/orders.module.ts:41](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/orders.module.ts#L41) | Unresolved collection entry |
| 214 | `NEST-MOD-004` | [src/modules/payroll/payroll.module.ts:23](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/payroll/payroll.module.ts#L23) | Unresolved collection entry |
| 215 | `NEST-MOD-005` | [src/app.module.ts:87](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L87) | Unresolved collection entry |
| 216 | `NEST-MOD-005` | [src/app.module.ts:95](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L95) | Unresolved collection entry |
| 217 | `NEST-MOD-005` | [src/app.module.ts:122](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L122) | Unresolved collection entry |
| 218 | `NEST-MOD-005` | [src/app.module.ts:130](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L130) | Unresolved collection entry |
| 219 | `NEST-MOD-005` | [src/app.module.ts:138](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L138) | Unresolved collection entry |
| 220 | `NEST-MOD-005` | [src/app.module.ts:158](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L158) | Unresolved collection entry |
| 221 | `NEST-MOD-005` | [src/app.module.ts:166](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L166) | Unresolved collection entry |
| 222 | `NEST-MOD-005` | [src/app.module.ts:169](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L169) | Unresolved collection entry |
| 223 | `NEST-MOD-005` | [src/app.module.ts:172](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L172) | Unresolved collection entry |
| 224 | `NEST-MOD-005` | [src/app.module.ts:174](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L174) | Unresolved collection entry |
| 225 | `NEST-MOD-005` | [src/infrastructure/mail/mail.module.ts:14](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail.module.ts#L14) | Unresolved collection entry |
| 226 | `NEST-MOD-005` | [src/infrastructure/storage/app-storage.module.ts:39](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/storage/app-storage.module.ts#L39) | Unresolved collection entry |
| 227 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:32](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/auth.module.ts#L32) | Unresolved collection entry |
| 228 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:34](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/auth.module.ts#L34) | Unresolved collection entry |
| 229 | `NEST-MOD-005` | [src/modules/chat/chat.module.ts:19](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/chat/chat.module.ts#L19) | Unresolved collection entry |
| 230 | `NEST-MOD-005` | [src/modules/cms/cms.module.ts:29](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/cms.module.ts#L29) | Unresolved collection entry |
| 231 | `NEST-MOD-005` | [src/modules/couriers/couriers.module.ts:21](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/couriers/couriers.module.ts#L21) | Unresolved collection entry |
| 232 | `NEST-MOD-005` | [src/modules/documents/documents.module.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/documents/documents.module.ts#L17) | Unresolved collection entry |
| 233 | `NEST-MOD-005` | [src/modules/files/files.module.ts:19](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/files/files.module.ts#L19) | Unresolved collection entry |
| 234 | `NEST-MOD-005` | [src/modules/health/health.module.ts:7](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/health/health.module.ts#L7) | Unresolved collection entry |
| 235 | `NEST-MOD-005` | [src/modules/integrations/integrations.module.ts:25](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/integrations/integrations.module.ts#L25) | Unresolved collection entry |
| 236 | `NEST-MOD-005` | [src/modules/orders/orders.module.ts:41](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/orders.module.ts#L41) | Unresolved collection entry |
| 237 | `NEST-MOD-005` | [src/modules/payroll/payroll.module.ts:23](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/payroll/payroll.module.ts#L23) | Unresolved collection entry |
| 238 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:413](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L413) | Unresolved collection entry |
| 239 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:414](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L414) | Unresolved collection entry |
| 240 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:415](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L415) | Unresolved collection entry |
| 241 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:416](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L416) | Unresolved collection entry |
| 242 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:417](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L417) | Unresolved collection entry |
| 243 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:418](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L418) | Unresolved collection entry |
| 244 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:419](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L419) | Unresolved collection entry |
| 245 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:420](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L420) | Unresolved collection entry |
| 246 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:421](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L421) | Unresolved collection entry |
| 247 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:422](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L422) | Unresolved collection entry |
| 248 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:423](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L423) | Unresolved collection entry |
| 249 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:424](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L424) | Unresolved collection entry |
| 250 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:425](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L425) | Unresolved collection entry |
| 251 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:426](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L426) | Unresolved collection entry |
| 252 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:427](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L427) | Unresolved collection entry |
| 253 | `NEST-MOD-007` | [src/modules/cms/definitions.ts:428](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/cms/definitions.ts#L428) | Unresolved collection entry |
| 254 | `NEST-MOD-008` | [src/modules/auth/auth.module.ts:66](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/auth.module.ts#L66) | Unresolved collection entry |
| 255 | `NEST-MOD-009` | [src/modules/auth/auth.module.ts:66](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/auth.module.ts#L66) | Unresolved local export token |
| 256 | `NEST-OAS-006` | [src/app.setup.ts:73](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.setup.ts#L73) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 257 | `NEST-PASSPORT-001` | [src/modules/auth/strategies/jwt.strategy.ts:13](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/strategies/jwt.strategy.ts#L13) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 258 | `NEST-PIPE-003` | [src/modules/couriers/couriers.controllers.ts:76](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/couriers/couriers.controllers.ts#L76) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 259 | `NEST-PIPE-003` | [src/modules/orders/orders.controllers.ts:422](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/orders/orders.controllers.ts#L422) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 260 | `NEST-PIPE-003` | [src/modules/partners/partners.controller.ts:271](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/partners/partners.controller.ts#L271) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 261 | `NEST-PIPE-003` | [src/modules/partners/partners.controller.ts:288](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/partners/partners.controller.ts#L288) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 262 | `NEST-PIPE-003` | [src/modules/storefront/hero/hero.controllers.ts:523](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/storefront/hero/hero.controllers.ts#L523) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 263 | `NEST-PIPE-003` | [src/modules/storefront/promotions.controllers.ts:95](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/storefront/promotions.controllers.ts#L95) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 264 | `NEST-PIPE-003` | [src/modules/storefront/storefront.controllers.ts:123](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/storefront/storefront.controllers.ts#L123) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 265 | `NEST-PRV-001` | [src/app.module.ts:225](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/app.module.ts#L225) | Unresolved registration strategy |
| 266 | `NEST-REFLECTOR-001` | [src/common/guards/jwt-auth.guard.ts:13](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/guards/jwt-auth.guard.ts#L13) | Unresolved argument of @nestjs/core#Reflector |
| 267 | `NEST-REFLECTOR-001` | [src/common/guards/permissions.guard.ts:15](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/guards/permissions.guard.ts#L15) | Unresolved argument of @nestjs/core#Reflector |
| 268 | `NEST-REFLECTOR-001` | [src/common/interceptors/transform.interceptor.ts:30](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/common/interceptors/transform.interceptor.ts#L30) | Unresolved argument of @nestjs/core#Reflector |
| 269 | `NEST-REFLECTOR-001` | [src/modules/auth/guards/mfa-enrollment.guard.ts:33](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/guards/mfa-enrollment.guard.ts#L33) | Unresolved argument of @nestjs/core#Reflector |
| 270 | `NEST-REFLECTOR-001` | [src/modules/auth/guards/mfa-enrollment.guard.ts:41](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/auth/guards/mfa-enrollment.guard.ts#L41) | Unresolved argument of @nestjs/core#Reflector |
| 271 | `NEST-REFLECTOR-001` | [src/modules/branches/branch-context.guard.ts:61](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/branches/branch-context.guard.ts#L61) | Unresolved argument of @nestjs/core#Reflector |
| 272 | `NEST-SCHED-001` | [src/worker.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/worker.ts#L17) | Unresolved named registration |
| 273 | `NEST-SCHED-001` | [src/worker.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/worker.ts#L17) | Unresolved named registration |
| 274 | `NEST-SCHED-001` | [src/worker.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/worker.ts#L17) | Unresolved named registration |
| 275 | `NEST-SCHED-001` | [src/worker.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/worker.ts#L17) | Unresolved named registration |
| 276 | `NEST-SCHED-001` | [src/worker.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/worker.ts#L17) | Unresolved named registration |
| 277 | `NEST-SCHED-001` | [src/worker.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/worker.ts#L17) | Unresolved named registration |
| 278 | `NEST-SCHED-001` | [src/worker.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/worker.ts#L17) | Unresolved named registration |
| 279 | `NEST-SCHED-001` | [src/worker.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/worker.ts#L17) | Unresolved named registration |
| 280 | `NEST-SCHED-001` | [src/worker.ts:17](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/worker.ts#L17) | Unresolved named registration |
| 281 | `NODEMAILER-002` | [src/infrastructure/mail/mail-transport.service.ts:126](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail-transport.service.ts#L126) | A condition decides whether nodemailer#default.createTransport runs |
| 282 | `NODEMAILER-003` | [src/infrastructure/mail/mail-transport.service.ts:126](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail-transport.service.ts#L126) | A condition decides whether nodemailer#default.createTransport runs |
| 283 | `NODEMAILER-004` | [src/infrastructure/mail/mail-transport.service.ts:126](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail-transport.service.ts#L126) | A condition decides whether nodemailer#default.createTransport runs |
| 284 | `NODEMAILER-007` | [src/infrastructure/mail/mail-transport.service.ts:126](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail-transport.service.ts#L126) | A condition decides whether nodemailer#default.createTransport runs |
| 285 | `NODEMAILER-008` | [src/infrastructure/mail/mail-transport.service.ts:126](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail-transport.service.ts#L126) | A condition decides whether nodemailer#default.createTransport runs |
| 286 | `NODEMAILER-009` | [src/infrastructure/mail/mail-transport.service.ts:126](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail-transport.service.ts#L126) | A condition decides whether nodemailer#default.createTransport runs |
| 287 | `NODEMAILER-010` | [src/infrastructure/mail/mail-transport.service.ts:126](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/infrastructure/mail/mail-transport.service.ts#L126) | A condition decides whether nodemailer#default.createTransport runs |
| 288 | `PRISMA-001` | [prisma/seeds/inventory.seed.ts:137](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/prisma/seeds/inventory.seed.ts#L137) | Unresolved argument of @prisma/client#PrismaClient |
| 289 | `PRISMA-001` | [prisma/seeds/inventory.seed.ts:224](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/prisma/seeds/inventory.seed.ts#L224) | Unresolved argument of @prisma/client#PrismaClient |
| 290 | `PRISMA-001` | [prisma/seeds/inventory.seed.ts:296](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/prisma/seeds/inventory.seed.ts#L296) | Unresolved argument of @prisma/client#PrismaClient |
| 291 | `SUPERTEST-001` | [test/attendance.e2e-spec.ts:68](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/test/attendance.e2e-spec.ts#L68) | Unresolved argument of supertest#default |
| 292 | `SUPERTEST-001` | [test/couriers.e2e-spec.ts:169](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/test/couriers.e2e-spec.ts#L169) | Unresolved argument of supertest#default |
| 293 | `SUPERTEST-001` | [test/hr.e2e-spec.ts:74](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/test/hr.e2e-spec.ts#L74) | Unresolved argument of supertest#default |
| 294 | `SUPERTEST-001` | [test/orders.e2e-spec.ts:98](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/test/orders.e2e-spec.ts#L98) | Unresolved argument of supertest#default |
| 295 | `SUPERTEST-001` | [test/payroll.e2e-spec.ts:62](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/test/payroll.e2e-spec.ts#L62) | Unresolved argument of supertest#default |
| 296 | `SUPERTEST-001` | [test/promotions.e2e-spec.ts:68](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/test/promotions.e2e-spec.ts#L68) | Unresolved argument of supertest#default |
| 297 | `SUPERTEST-001` | [test/website.e2e-spec.ts:71](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/test/website.e2e-spec.ts#L71) | Unresolved argument of supertest#default |
| 298 | `ZOD-027` | [src/modules/reports/report-filters.ts:62](https://github.com/mahmudul-elahi/salamatinnovation-backend/blob/6480a0df5279b1aaf87be8c67723ca79a6623bc3/src/modules/reports/report-filters.ts#L62) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 3,474 | 7 | 0 |
| `@nestjs/core` | 12.6.0 | 0 | 3,047 | 262 | 24 |
| `zod` | 4.6.7 | 0 | 219 | 1 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 68 | 0 | 0 |
| `@nestjs/testing` | 12.6.0 | 0 | 36 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 28 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 24 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 21 | 3 | 0 |
| `vitest` | 5.1.1 | 0 | 24 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 9 | 0 | 12 |
| `@nestjs/jwt` | 12.0.5 | 0 | 3 | 4 | 10 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 9 | 0 |
| `nodemailer` | 10.6.1 | 0 | 0 | 7 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 3 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 2 | 0 | 0 |
| `rxjs` | 7.8.2 | 2 | 0 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 0 | 1 | 0 |
| `bullmq` | 6.7.8 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **6,959** | **298** | **61** |

<details>
<summary>Results by rule (103 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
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
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 3 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 3 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 3 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 3 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 3 | 0 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 3 | 0 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 3 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 2 | 0 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 6 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 6 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 12 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 928 | 75 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 980 | 23 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 28 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 3 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 3 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 3 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 3 | 0 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 1 | 0 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 2 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 9 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 4 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 1 | 0 | 10 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 118 | 23 | 6 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 118 | 23 | 6 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 118 | 23 | 6 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 124 | 23 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 124 | 23 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 249 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 143 | 16 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 94 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/parse-enum.pipe.ts#L43-L51) | 0 | 0 | 7 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 19 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 11 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 12 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 6 | 0 |
| [`NEST-SCHED-001`](https://github.com/nestjs/schedule/blob/3c29c582c4ce17a080d0e9451f64a91c4ccb7cc1/lib/scheduler.orchestrator.ts#L133-L165) | 0 | 0 | 9 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 36 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 33 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 33 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 3 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 3 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 3 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 3 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 3 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 3 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 3 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 3 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 40 | 7 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 2,443 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 981 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 10 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 21 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 5 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 20 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 20 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 36 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 23 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 15 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 99 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `bullmq`, `passport`, `pg`, `socket.io`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@keyv/redis`, `@nestjs/common`, `@nestjs/idempotency`, `@nestjs/locks`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@nestjs/storage`, `@node-rs/bcrypt`, `@prisma/adapter-pg`, `@simplewebauthn/server`, `@socket.io/redis-adapter`, `@socket.io/redis-emitter`, `@types/express`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/pdfmake`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `bwip-js`, `cache-manager`, `cheerio`, `class-transformer`, `class-validator`, `dayjs`, `decimal.js`, `exceljs`, `file-type`, `libphonenumber-js`, `minio`, `oxlint`, `oxlint-tsgolint`, `passport-jwt`, `pdfmake`, `prettier`, `prisma`, `reflect-metadata`, `sharp`, `socket.io-client`, `source-map-support`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mahmudul-elahi/salamatinnovation-backend.git
cd salamatinnovation-backend
git checkout 6480a0df5279b1aaf87be8c67723ca79a6623bc3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
