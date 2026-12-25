# Aam-Digital/replication-backend

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [Aam-Digital/replication-backend](https://github.com/Aam-Digital/replication-backend), "A proxy that implements the CouchDB replication protocol" |
| Commit | [`6ccb840`](https://github.com/Aam-Digital/replication-backend/tree/6ccb840657f9615ac806dd46c95a8e45d12237ad) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 127 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,044 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 904 | The code follows the rule |
| Open | 136 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **1,044** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Aam-Digital__replication-backend.csv](Aam-Digital__replication-backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `SENTRY-NODE-009`, 1 place

| | |
|---|---|
| Rule | `SENTRY-NODE-009` ([source](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/server-utils/src/integrations/express/error-handler.ts#L75-L79)) |
| Severity | Warning |
| Library | `@sentry/node` 11.28.0 |
| Review | Confirmed by reading the code |

**Problem.** The framework error-handler setup helpers are deprecated in v11: expressIntegration(), fastifyIntegration(), koaIntegration() and hapiIntegration() capture route errors themselves. They still work but are documented for removal in the next major version.

**Fix.** Remove the setup*ErrorHandler call and configure expressIntegration({ shouldHandleError }) or fastifyIntegration({ shouldHandleError }) instead; keep your own middleware only for non-Sentry error responses.

<details>
<summary>The place</summary>

- [src/sentry.configuration.ts:112](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/sentry.configuration.ts#L112)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 79 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 37 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 20 | Another function builds it. |
| **Total** | **136** | |

<details>
<summary>All 136 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts:106](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts#L106) | Unresolved condition argument of jsonwebtoken#sign |
| 2 | `JWT-006` | [src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts:106](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts#L106) | Cannot verify jsonwebtoken#sign expiresInSeconds |
| 3 | `JWT-007` | [src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts:106](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts#L106) | Cannot verify jsonwebtoken#sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 4 | `JWT-008` | [src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts:106](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts#L106) | Cannot verify jsonwebtoken#sign algorithm |
| 5 | `JWT-011` | [src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts:106](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts#L106) | Cannot verify jsonwebtoken#sign noTimestamp |
| 6 | `JWT-012` | [src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts:106](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts#L106) | Cannot verify jsonwebtoken#sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 7 | `JWT-015` | [src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts:106](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-bearer/jwt-bearer.strategy.spec.ts#L106) | Cannot verify jsonwebtoken#sign header |
| 8 | `NEST-AXIOS-003` | [src/couchdb/couchdb.service.ts:227](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.service.ts#L227) | Unresolved argument of @nestjs/axios#HttpService |
| 9 | `NEST-AXIOS-003` | [src/couchdb/couchdb.service.ts:417](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.service.ts#L417) | Unresolved argument of @nestjs/axios#HttpService |
| 10 | `NEST-AXIOS-003` | [src/permissions/user-identity/keycloak-user-admin.service.ts:121](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/user-identity/keycloak-user-admin.service.ts#L121) | Unresolved argument of @nestjs/axios#HttpService |
| 11 | `NEST-AXIOS-003` | [src/permissions/user-identity/keycloak-user-admin.service.ts:146](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/user-identity/keycloak-user-admin.service.ts#L146) | Unresolved argument of @nestjs/axios#HttpService |
| 12 | `NEST-CIRC-002` | [src/permissions/permission.module.ts:31](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L31) | Unresolved factory cycle in open module |
| 13 | `NEST-CIRC-003` | [src/permissions/permission.module.ts:31](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L31) | Unresolved factory cycle in open module |
| 14 | `NEST-DI-001` | [src/audit/audit.module.ts:37](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/audit/audit.module.ts#L37) | unavailable value ConfigService at src/audit/audit.module.ts:37 |
| 15 | `NEST-DI-001` | [src/permissions/permission.module.ts:35](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L35) | unavailable value ConfigService at src/permissions/permission.module.ts:35 |
| 16 | `NEST-DI-006` | [src/admin/admin.service.ts:11](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/admin/admin.service.ts#L11) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 17 | `NEST-DI-006` | [src/audit/audit.module.ts:37](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/audit/audit.module.ts#L37) | unavailable value ConfigService at src/audit/audit.module.ts:37 |
| 18 | `NEST-DI-006` | [src/audit/audit.module.ts:37](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/audit/audit.module.ts#L37) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 19 | `NEST-DI-006` | [src/auth/cookie/cookie.service.ts:15](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/cookie/cookie.service.ts#L15) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/auth/guards/basic-auth/basic-auth.strategy.ts:28](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/basic-auth/basic-auth.strategy.ts#L28) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 21 | `NEST-DI-006` | [src/auth/guards/body-auth/body-auth.strategy.ts:16](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/body-auth/body-auth.strategy.ts#L16) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 22 | `NEST-DI-006` | [src/auth/guards/jwt-bearer/jwt-bearer.guard.ts:9](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-bearer/jwt-bearer.guard.ts#L9) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/auth/guards/jwt-bearer/jwt-bearer.strategy.ts:32](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-bearer/jwt-bearer.strategy.ts#L32) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/auth/guards/jwt-bearer/jwt-bearer.strategy.ts:33](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-bearer/jwt-bearer.strategy.ts#L33) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 25 | `NEST-DI-006` | [src/auth/guards/jwt-cookie/jwt-cookie-strategy.service.ts:22](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-cookie/jwt-cookie-strategy.service.ts#L22) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/auth/guards/jwt-cookie/jwt-cookie-strategy.service.ts:23](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-cookie/jwt-cookie-strategy.service.ts#L23) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 27 | `NEST-DI-006` | [src/auth/guards/jwt-cookie/jwt-cookie.guard.ts:12](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-cookie/jwt-cookie.guard.ts#L12) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/couchdb/attachment-cleanup.service.ts:44](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/attachment-cleanup.service.ts#L44) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 29 | `NEST-DI-006` | [src/couchdb/couchdb.service.ts:147](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.service.ts#L147) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/couchdb/couchdb.service.ts:148](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.service.ts#L148) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/couchdb/document-changes.service.ts:51](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/document-changes.service.ts#L51) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 32 | `NEST-DI-006` | [src/features/features.controller.ts:28](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/features/features.controller.ts#L28) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/permissions/permission-check/permission-check.controller.ts:50](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission-check/permission-check.controller.ts#L50) | Unresolved registration path declaration:src/permissions/user-identity/user-identity.service.ts#UserIdentityService |
| 34 | `NEST-DI-006` | [src/permissions/permission-check/permission-check.controller.ts:51](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission-check/permission-check.controller.ts#L51) | Unresolved registration path declaration:src/permissions/permission/permission.service.ts#PermissionService |
| 35 | `NEST-DI-006` | [src/permissions/permission-check/permission-check.controller.ts:52](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission-check/permission-check.controller.ts#L52) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 36 | `NEST-DI-006` | [src/permissions/permission.module.ts:35](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L35) | Unresolved registration path string:KEYCLOAK_HTTP_SERVICE |
| 37 | `NEST-DI-006` | [src/permissions/permission.module.ts:35](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L35) | unavailable value ConfigService at src/permissions/permission.module.ts:35 |
| 38 | `NEST-DI-006` | [src/permissions/permission/permission.service.ts:141](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission/permission.service.ts#L141) | Unresolved registration path declaration:src/permissions/rules/rules.service.ts#RulesService |
| 39 | `NEST-DI-006` | [src/permissions/permission/permission.service.ts:142](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission/permission.service.ts#L142) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 40 | `NEST-DI-006` | [src/permissions/user-identity/user-identity.service.ts:24](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/user-identity/user-identity.service.ts#L24) | Unresolved registration path declaration:src/permissions/user-identity/user-admin.service.ts#UserAdminService |
| 41 | `NEST-DI-006` | [src/permissions/user-identity/user-identity.service.ts:25](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/user-identity/user-identity.service.ts#L25) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 42 | `NEST-DI-006` | [src/permissions/user-identity/user-identity.service.ts:26](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/user-identity/user-identity.service.ts#L26) | Unresolved registration path declaration:src/couchdb/document-changes.service.ts#DocumentChangesService |
| 43 | `NEST-DI-006` | [src/restricted-endpoints/attachment/attachment/attachment.controller.ts:50](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/attachment/attachment/attachment.controller.ts#L50) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 44 | `NEST-DI-006` | [src/restricted-endpoints/attachment/attachment/attachment.controller.ts:51](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/attachment/attachment/attachment.controller.ts#L51) | Unresolved registration path declaration:src/permissions/permission/permission.service.ts#PermissionService |
| 45 | `NEST-DI-006` | [src/restricted-endpoints/attachment/attachment/attachment.controller.ts:52](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/attachment/attachment/attachment.controller.ts#L52) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/restricted-endpoints/document/design-document.controller.ts:79](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/design-document.controller.ts#L79) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 47 | `NEST-DI-006` | [src/restricted-endpoints/document/design-document.controller.ts:80](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/design-document.controller.ts#L80) | Unresolved registration path declaration:src/permissions/permission/permission.service.ts#PermissionService |
| 48 | `NEST-DI-006` | [src/restricted-endpoints/document/document-write.service.ts:43](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/document-write.service.ts#L43) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 49 | `NEST-DI-006` | [src/restricted-endpoints/document/document-write.service.ts:44](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/document-write.service.ts#L44) | Unresolved registration path declaration:src/permissions/permission/permission.service.ts#PermissionService |
| 50 | `NEST-DI-006` | [src/restricted-endpoints/document/document-write.service.ts:46](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/document-write.service.ts#L46) | Unresolved registration path declaration:src/couchdb/attachment-cleanup.service.ts#AttachmentCleanupService |
| 51 | `NEST-DI-006` | [src/restricted-endpoints/document/document.controller.ts:38](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/document.controller.ts#L38) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 52 | `NEST-DI-006` | [src/restricted-endpoints/document/document.controller.ts:39](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/document.controller.ts#L39) | Unresolved registration path declaration:src/permissions/permission/permission.service.ts#PermissionService |
| 53 | `NEST-DI-006` | [src/restricted-endpoints/replication/bulk-document/bulk-doc-endpoints.controller.ts:85](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/bulk-document/bulk-doc-endpoints.controller.ts#L85) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 54 | `NEST-DI-006` | [src/restricted-endpoints/replication/bulk-document/bulk-document.service.ts:38](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/bulk-document/bulk-document.service.ts#L38) | Unresolved registration path declaration:src/permissions/permission/permission.service.ts#PermissionService |
| 55 | `NEST-DI-006` | [src/restricted-endpoints/replication/bulk-document/bulk-document.service.ts:39](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/bulk-document/bulk-document.service.ts#L39) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 56 | `NEST-DI-006` | [src/restricted-endpoints/replication/bulk-document/bulk-document.service.ts:42](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/bulk-document/bulk-document.service.ts#L42) | Unresolved registration path declaration:src/couchdb/attachment-cleanup.service.ts#AttachmentCleanupService |
| 57 | `NEST-DI-006` | [src/restricted-endpoints/replication/changes/changes.controller.ts:132](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/changes/changes.controller.ts#L132) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 58 | `NEST-DI-006` | [src/restricted-endpoints/replication/changes/changes.controller.ts:133](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/changes/changes.controller.ts#L133) | Unresolved registration path declaration:src/permissions/permission/permission.service.ts#PermissionService |
| 59 | `NEST-DI-006` | [src/restricted-endpoints/replication/document-filter/document-filter.service.ts:18](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/document-filter/document-filter.service.ts#L18) | Unsupported or implicit key |
| 60 | `NEST-DI-006` | [src/restricted-endpoints/replication/replication-endpoints/info-endpoints.controller.ts:25](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/replication-endpoints/info-endpoints.controller.ts#L25) | Unresolved registration path declaration:src/couchdb/couchdb.service.ts#CouchdbService |
| 61 | `NEST-DI-009` | [src/audit/audit.module.ts:37](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/audit/audit.module.ts#L37) | unavailable value ConfigService at src/audit/audit.module.ts:37 |
| 62 | `NEST-DI-009` | [src/permissions/permission.module.ts:35](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L35) | unavailable value ConfigService at src/permissions/permission.module.ts:35 |
| 63 | `NEST-GLOBAL-001` | [src/couchdb/couchdb.module.ts:79](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.module.ts#L79) | Unresolved shared token |
| 64 | `NEST-GLOBAL-001` | [src/permissions/permission.module.ts:20](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L20) | Unresolved shared token |
| 65 | `NEST-GLOBAL-002` | [src/couchdb/couchdb.module.ts:79](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.module.ts#L79) | Unresolved shared token |
| 66 | `NEST-GLOBAL-002` | [src/permissions/permission.module.ts:20](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L20) | Unresolved shared token |
| 67 | `NEST-GLOBAL-003` | [src/couchdb/couchdb.module.ts:79](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.module.ts#L79) | Unresolved shared token |
| 68 | `NEST-GLOBAL-003` | [src/permissions/permission.module.ts:20](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L20) | Unresolved shared token |
| 69 | `NEST-JWT-001` | [src/auth/cookie/cookie.service.ts:27](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/cookie/cookie.service.ts#L27) | Unresolved payload or options |
| 70 | `NEST-MOD-001` | [src/app.module.ts:17](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/app.module.ts#L17) | Unresolved import marker |
| 71 | `NEST-MOD-001` | [src/audit/audit.module.ts:33](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/audit/audit.module.ts#L33) | Unresolved import marker |
| 72 | `NEST-MOD-001` | [src/auth/auth.module.ts:17](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L17) | Unresolved import marker |
| 73 | `NEST-MOD-001` | [src/auth/auth.module.ts:18](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L18) | Unresolved import marker |
| 74 | `NEST-MOD-001` | [src/auth/auth.module.ts:19](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L19) | Unresolved import marker |
| 75 | `NEST-MOD-001` | [src/couchdb/couchdb.module.ts:71](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.module.ts#L71) | Unresolved import marker |
| 76 | `NEST-MOD-001` | [src/restricted-endpoints/document/document.module.ts:10](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/document.module.ts#L10) | Unresolved import marker |
| 77 | `NEST-MOD-001` | [src/restricted-endpoints/replication/replication.module.ts:12](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/replication.module.ts#L12) | Unresolved import marker |
| 78 | `NEST-MOD-002` | [src/app.module.ts:17](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/app.module.ts#L17) | Unresolved import marker |
| 79 | `NEST-MOD-002` | [src/audit/audit.module.ts:33](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/audit/audit.module.ts#L33) | Unresolved import marker |
| 80 | `NEST-MOD-002` | [src/auth/auth.module.ts:17](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L17) | Unresolved import marker |
| 81 | `NEST-MOD-002` | [src/auth/auth.module.ts:18](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L18) | Unresolved import marker |
| 82 | `NEST-MOD-002` | [src/auth/auth.module.ts:19](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L19) | Unresolved import marker |
| 83 | `NEST-MOD-002` | [src/couchdb/couchdb.module.ts:71](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.module.ts#L71) | Unresolved import marker |
| 84 | `NEST-MOD-002` | [src/restricted-endpoints/document/document.module.ts:10](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/document.module.ts#L10) | Unresolved import marker |
| 85 | `NEST-MOD-002` | [src/restricted-endpoints/replication/replication.module.ts:12](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/replication.module.ts#L12) | Unresolved import marker |
| 86 | `NEST-MOD-003` | [src/app.module.ts:17](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/app.module.ts#L17) | Unresolved import marker |
| 87 | `NEST-MOD-003` | [src/audit/audit.module.ts:33](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/audit/audit.module.ts#L33) | Unresolved import marker |
| 88 | `NEST-MOD-003` | [src/auth/auth.module.ts:17](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L17) | Unresolved import marker |
| 89 | `NEST-MOD-003` | [src/auth/auth.module.ts:18](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L18) | Unresolved import marker |
| 90 | `NEST-MOD-003` | [src/auth/auth.module.ts:19](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L19) | Unresolved import marker |
| 91 | `NEST-MOD-003` | [src/couchdb/couchdb.module.ts:71](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.module.ts#L71) | Unresolved import marker |
| 92 | `NEST-MOD-003` | [src/restricted-endpoints/document/document.module.ts:10](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/document.module.ts#L10) | Unresolved import marker |
| 93 | `NEST-MOD-003` | [src/restricted-endpoints/replication/replication.module.ts:12](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/replication.module.ts#L12) | Unresolved import marker |
| 94 | `NEST-MOD-004` | [src/app.module.ts:17](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/app.module.ts#L17) | Unresolved collection entry |
| 95 | `NEST-MOD-004` | [src/audit/audit.module.ts:33](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/audit/audit.module.ts#L33) | Unresolved collection entry |
| 96 | `NEST-MOD-004` | [src/auth/auth.module.ts:17](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L17) | Unresolved collection entry |
| 97 | `NEST-MOD-004` | [src/auth/auth.module.ts:18](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L18) | Unresolved collection entry |
| 98 | `NEST-MOD-004` | [src/auth/auth.module.ts:19](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L19) | Unresolved collection entry |
| 99 | `NEST-MOD-004` | [src/couchdb/couchdb.module.ts:71](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.module.ts#L71) | Unresolved collection entry |
| 100 | `NEST-MOD-004` | [src/restricted-endpoints/document/document.module.ts:10](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/document.module.ts#L10) | Unresolved collection entry |
| 101 | `NEST-MOD-004` | [src/restricted-endpoints/replication/replication.module.ts:12](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/replication.module.ts#L12) | Unresolved collection entry |
| 102 | `NEST-MOD-005` | [src/app.module.ts:17](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/app.module.ts#L17) | Unresolved collection entry |
| 103 | `NEST-MOD-005` | [src/audit/audit.module.ts:33](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/audit/audit.module.ts#L33) | Unresolved collection entry |
| 104 | `NEST-MOD-005` | [src/auth/auth.module.ts:17](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L17) | Unresolved collection entry |
| 105 | `NEST-MOD-005` | [src/auth/auth.module.ts:18](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L18) | Unresolved collection entry |
| 106 | `NEST-MOD-005` | [src/auth/auth.module.ts:19](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/auth.module.ts#L19) | Unresolved collection entry |
| 107 | `NEST-MOD-005` | [src/couchdb/couchdb.module.ts:71](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.module.ts#L71) | Unresolved collection entry |
| 108 | `NEST-MOD-005` | [src/restricted-endpoints/document/document.module.ts:10](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/document.module.ts#L10) | Unresolved collection entry |
| 109 | `NEST-MOD-005` | [src/restricted-endpoints/replication/replication.module.ts:12](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/replication.module.ts#L12) | Unresolved collection entry |
| 110 | `NEST-MOD-006` | [src/couchdb/couchdb.module.ts:79](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.module.ts#L79) | Unresolved collection entry |
| 111 | `NEST-MOD-006` | [src/permissions/permission.module.ts:20](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L20) | Unresolved collection entry |
| 112 | `NEST-MOD-008` | [src/permissions/permission.module.ts:38](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L38) | Unresolved collection entry |
| 113 | `NEST-MOD-009` | [src/permissions/permission.module.ts:38](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L38) | Unresolved local export token |
| 114 | `NEST-MW-001` | [src/restricted-endpoints/restricted-endpoints.module.ts:23](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/restricted-endpoints.module.ts#L23) | Unresolved builder input |
| 115 | `NEST-MW-001` | [src/restricted-endpoints/restricted-endpoints.module.ts:24](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/restricted-endpoints.module.ts#L24) | Unresolved builder input |
| 116 | `NEST-MW-001` | [src/restricted-endpoints/restricted-endpoints.module.ts:25](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/restricted-endpoints.module.ts#L25) | Unresolved builder input |
| 117 | `NEST-PASSPORT-001` | [src/auth/guards/body-auth/body-auth.strategy.ts:15](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/body-auth/body-auth.strategy.ts#L15) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 118 | `NEST-PASSPORT-001` | [src/auth/guards/jwt-bearer/jwt-bearer.strategy.ts:27](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-bearer/jwt-bearer.strategy.ts#L27) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 119 | `NEST-PASSPORT-001` | [src/auth/guards/jwt-cookie/jwt-cookie-strategy.service.ts:17](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/jwt-cookie/jwt-cookie-strategy.service.ts#L17) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 120 | `NEST-PRV-001` | [src/couchdb/couchdb.module.ts:79](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb.module.ts#L79) | Unresolved registration token |
| 121 | `NEST-PRV-001` | [src/permissions/permission.module.ts:20](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/permission.module.ts#L20) | Unresolved registration token |
| 122 | `NEST-REFLECTOR-001` | [src/auth/guards/combined-auth/combined-auth.guard.ts:56](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/auth/guards/combined-auth/combined-auth.guard.ts#L56) | Unresolved argument of @nestjs/core#Reflector |
| 123 | `RXJS-006` | [src/restricted-endpoints/document/document-write.service.ts:85](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/document/document-write.service.ts#L85) | A condition decides whether rxjs#firstValueFrom runs |
| 124 | `RXJS-006` | [src/restricted-endpoints/replication/bulk-document/bulk-doc-endpoints.controller.ts:226](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/restricted-endpoints/replication/bulk-document/bulk-doc-endpoints.controller.ts#L226) | A condition decides whether rxjs#firstValueFrom runs |
| 125 | `RXJS-008` | [src/couchdb/attachment-cleanup.service.spec.ts:40](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/attachment-cleanup.service.spec.ts#L40) | A condition decides whether rxjs#throwError runs |
| 126 | `RXJS-008` | [src/couchdb/attachment-cleanup.service.spec.ts:44](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/attachment-cleanup.service.spec.ts#L44) | A condition decides whether rxjs#throwError runs |
| 127 | `RXJS-008` | [src/couchdb/couchdb-startup-invariants.service.spec.ts:91](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb-startup-invariants.service.spec.ts#L91) | A condition decides whether rxjs#throwError runs |
| 128 | `RXJS-008` | [src/couchdb/couchdb-startup-invariants.service.spec.ts:110](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb-startup-invariants.service.spec.ts#L110) | A condition decides whether rxjs#throwError runs |
| 129 | `RXJS-008` | [src/couchdb/couchdb-startup-invariants.service.spec.ts:112](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb-startup-invariants.service.spec.ts#L112) | A condition decides whether rxjs#throwError runs |
| 130 | `RXJS-008` | [src/couchdb/couchdb-startup-invariants.service.ts:87](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/couchdb/couchdb-startup-invariants.service.ts#L87) | A condition decides whether rxjs#throwError runs |
| 131 | `RXJS-008` | [src/permissions/rules/rules.service.ts:240](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/src/permissions/rules/rules.service.ts#L240) | A condition decides whether rxjs#throwError runs |
| 132 | `SUPERTEST-001` | [test/database-name.e2e-spec.ts:61](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/test/database-name.e2e-spec.ts#L61) | Unresolved argument of supertest#default |
| 133 | `SUPERTEST-001` | [test/database-name.e2e-spec.ts:113](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/test/database-name.e2e-spec.ts#L113) | Unresolved argument of supertest#default |
| 134 | `SUPERTEST-001` | [test/database-name.e2e-spec.ts:149](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/test/database-name.e2e-spec.ts#L149) | Unresolved argument of supertest#default |
| 135 | `SUPERTEST-001` | [test/document-ids.e2e-spec.ts:43](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/test/document-ids.e2e-spec.ts#L43) | Unresolved argument of supertest#default |
| 136 | `SUPERTEST-001` | [test/session-documents.e2e-spec.ts:224](https://github.com/Aam-Digital/replication-backend/blob/6ccb840657f9615ac806dd46c95a8e45d12237ad/test/session-documents.e2e-spec.ts#L224) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 552 | 5 | 0 |
| `@nestjs/core` | 12.7.3 | 0 | 239 | 107 | 2 |
| `rxjs` | 7.8.2 | 0 | 74 | 9 | 0 |
| `@nestjs/testing` | 12.7.3 | 0 | 22 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 2 | 7 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 1 | 4 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 3 | 0 | 1 |
| `@sentry/node` | 11.28.0 | 1 | 3 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 1 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 3 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| **Total** | | **1** | **904** | **136** | **3** |

<details>
<summary>Results by rule (60 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 1 | 0 |
| [`NEST-AXIOS-002`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L50-L55) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 4 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 10 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 2 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 9 | 45 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 52 | 2 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 10 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 21 | 8 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 21 | 8 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 21 | 8 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 21 | 8 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 21 | 8 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 21 | 2 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 10 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 11 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 1 | 3 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-005`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L219-L235) | 0 | 2 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 3 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 2 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 22 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 8 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 44 | 2 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 22 | 7 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-008`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-009`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/server-utils/src/integrations/express/error-handler.ts#L75-L79) | 1 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 85 | 5 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 289 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 85 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 92 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@casl/ability`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/compression`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/js-yaml`, `@types/jsonwebtoken`, `@types/lodash`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@ucast/mongo2js`, `compression`, `cross-env`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `http-proxy-middleware`, `jest`, `js-yaml`, `jsondiffpatch`, `jwks-rsa`, `lodash`, `passport-jwt`, `passport-local`, `prettier`, `reflect-metadata`, `rimraf`, `stream-json`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Aam-Digital/replication-backend.git
cd replication-backend
git checkout 6ccb840657f9615ac806dd46c95a8e45d12237ad
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
