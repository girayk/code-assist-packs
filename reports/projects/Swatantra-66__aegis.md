# Swatantra-66/aegis

The scan reported no problems. 76 of the 593 checks stayed open.

| | |
|---|---|
| Project | [Swatantra-66/aegis](https://github.com/Swatantra-66/aegis), "Production-grade Identity & Access Management Portal with JWT Bearer Auth, RBAC, RFC 6238 TOTP MFA, and tamper-evident audit logging" |
| Commit | [`ce0e806`](https://github.com/Swatantra-66/aegis/tree/ce0e806e7b4c0601ddf736f1909f04210e45664a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 105 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 593 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 469 | The code follows the rule |
| Open | 76 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 48 | The rule does not concern this place or the installed version |
| **Total** | **593** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Swatantra-66__aegis.csv](Swatantra-66__aegis.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 63 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| **Total** | **76** | |

<details>
<summary>All 76 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-007` | [frontend/src/stores/authStore.js:357](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/frontend/src/stores/authStore.js#L357) | A condition decides whether axios#default.post runs |
| 2 | `AXIOS-010` | [frontend/src/stores/authStore.js:357](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/frontend/src/stores/authStore.js#L357) | A condition decides whether axios#default.post runs |
| 3 | `AXIOS-013` | [frontend/src/stores/authStore.js:357](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/frontend/src/stores/authStore.js#L357) | A condition decides whether axios#default.post runs |
| 4 | `EXPRESS-005` | [src/app.js:88](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/app.js#L88) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [src/app.js:89](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/app.js#L89) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [src/app.js:90](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/app.js#L90) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [src/app.js:91](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/app.js#L91) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [src/app.js:92](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/app.js#L92) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-007` | [src/app.js:77](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/app.js#L77) | Unresolved argument of express#default |
| 10 | `EXPRESS-022` | [src/modules/audit/audit.routes.js:44](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/audit/audit.routes.js#L44) | Unresolved argument of express#Router |
| 11 | `EXPRESS-022` | [src/modules/audit/audit.routes.js:63](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/audit/audit.routes.js#L63) | Unresolved argument of express#Router |
| 12 | `EXPRESS-022` | [src/modules/auth/auth.routes.js:39](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/auth/auth.routes.js#L39) | Unresolved argument of express#Router |
| 13 | `EXPRESS-022` | [src/modules/auth/auth.routes.js:68](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/auth/auth.routes.js#L68) | Unresolved argument of express#Router |
| 14 | `EXPRESS-022` | [src/modules/auth/auth.routes.js:94](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/auth/auth.routes.js#L94) | Unresolved argument of express#Router |
| 15 | `EXPRESS-022` | [src/modules/auth/auth.routes.js:139](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/auth/auth.routes.js#L139) | Unresolved argument of express#Router |
| 16 | `EXPRESS-022` | [src/modules/auth/auth.routes.js:166](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/auth/auth.routes.js#L166) | Unresolved argument of express#Router |
| 17 | `EXPRESS-022` | [src/modules/auth/auth.routes.js:210](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/auth/auth.routes.js#L210) | Unresolved argument of express#Router |
| 18 | `EXPRESS-022` | [src/modules/auth/auth.routes.js:215](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/auth/auth.routes.js#L215) | Unresolved argument of express#Router |
| 19 | `EXPRESS-022` | [src/modules/auth/auth.routes.js:222](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/auth/auth.routes.js#L222) | Unresolved argument of express#Router |
| 20 | `EXPRESS-022` | [src/modules/auth/auth.routes.js:229](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/auth/auth.routes.js#L229) | Unresolved argument of express#Router |
| 21 | `EXPRESS-022` | [src/modules/mfa/mfa.routes.js:78](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/mfa/mfa.routes.js#L78) | Unresolved argument of express#Router |
| 22 | `EXPRESS-022` | [src/modules/mfa/mfa.routes.js:120](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/mfa/mfa.routes.js#L120) | Unresolved argument of express#Router |
| 23 | `EXPRESS-022` | [src/modules/roles/roles.routes.js:23](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/roles/roles.routes.js#L23) | Unresolved argument of express#Router |
| 24 | `EXPRESS-022` | [src/modules/roles/roles.routes.js:50](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/roles/roles.routes.js#L50) | Unresolved argument of express#Router |
| 25 | `EXPRESS-022` | [src/modules/roles/roles.routes.js:67](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/roles/roles.routes.js#L67) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [src/modules/roles/roles.routes.js:81](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/roles/roles.routes.js#L81) | Unresolved argument of express#Router |
| 27 | `EXPRESS-022` | [src/modules/roles/roles.routes.js:96](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/roles/roles.routes.js#L96) | Unresolved argument of express#Router |
| 28 | `EXPRESS-022` | [src/modules/roles/roles.routes.js:112](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/roles/roles.routes.js#L112) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [src/modules/roles/roles.routes.js:127](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/roles/roles.routes.js#L127) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [src/modules/roles/roles.routes.js:143](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/roles/roles.routes.js#L143) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [src/modules/roles/roles.routes.js:159](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/roles/roles.routes.js#L159) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [src/modules/roles/roles.routes.js:174](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/roles/roles.routes.js#L174) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [src/modules/users/users.routes.js:26](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/users/users.routes.js#L26) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [src/modules/users/users.routes.js:52](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/users/users.routes.js#L52) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [src/modules/users/users.routes.js:75](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/users/users.routes.js#L75) | Unresolved argument of express#Router |
| 36 | `EXPRESS-022` | [src/modules/users/users.routes.js:107](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/users/users.routes.js#L107) | Unresolved argument of express#Router |
| 37 | `EXPRESS-022` | [src/modules/users/users.routes.js:131](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/users/users.routes.js#L131) | Unresolved argument of express#Router |
| 38 | `EXPRESS-022` | [src/modules/users/users.routes.js:155](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/users/users.routes.js#L155) | Unresolved argument of express#Router |
| 39 | `IOREDIS-002` | [src/middleware/rateLimiter.js:50](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/middleware/rateLimiter.js#L50) | Unresolved argument of ioredis#default |
| 40 | `IOREDIS-008` | [src/services/queue.service.js:315](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/services/queue.service.js#L315) | Unresolved chain completion for ioredis#default.pipeline |
| 41 | `IOREDIS-008` | [src/services/queue.service.js:315](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/services/queue.service.js#L315) | Unresolved chain completion for ioredis#default.multi |
| 42 | `IOREDIS-009` | [src/config/redis.js:9](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/redis.js#L9) | Cannot verify ioredis#default protocol |
| 43 | `IOREDIS-010` | [src/config/redis.js:9](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/redis.js#L9) | Cannot verify ioredis#default sentinels |
| 44 | `IOREDIS-016` | [src/config/redis.js:9](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/redis.js#L9) | Cannot verify ioredis#default retryStrategy |
| 45 | `IOREDIS-017` | [src/config/redis.js:9](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/redis.js#L9) | Cannot verify ioredis#default maxRetriesPerRequest |
| 46 | `IOREDIS-019` | [src/config/redis.js:9](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/redis.js#L9) | Cannot verify ioredis#default himportFieldsets |
| 47 | `JWT-002` | [src/modules/tokens/tokens.service.js:23](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/tokens/tokens.service.js#L23) | Unresolved argument of jsonwebtoken#default.sign |
| 48 | `JWT-002` | [src/modules/tokens/tokens.service.js:171](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/tokens/tokens.service.js#L171) | Unresolved argument of jsonwebtoken#default.sign |
| 49 | `JWT-003` | [src/modules/tokens/tokens.service.js:72](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/tokens/tokens.service.js#L72) | Unresolved argument of jsonwebtoken#default.verify |
| 50 | `JWT-003` | [src/modules/tokens/tokens.service.js:191](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/tokens/tokens.service.js#L191) | Unresolved argument of jsonwebtoken#default.verify |
| 51 | `JWT-004` | [src/modules/tokens/tokens.service.js:72](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/tokens/tokens.service.js#L72) | Unresolved argument of jsonwebtoken#default.verify |
| 52 | `JWT-004` | [src/modules/tokens/tokens.service.js:191](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/modules/tokens/tokens.service.js#L191) | Unresolved argument of jsonwebtoken#default.verify |
| 53 | `NODEMAILER-002` | [src/services/mailer.service.js:196](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/services/mailer.service.js#L196) | A condition decides whether nodemailer#default.createTransport runs |
| 54 | `NODEMAILER-003` | [src/services/mailer.service.js:196](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/services/mailer.service.js#L196) | A condition decides whether nodemailer#default.createTransport runs |
| 55 | `NODEMAILER-004` | [src/services/mailer.service.js:196](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/services/mailer.service.js#L196) | A condition decides whether nodemailer#default.createTransport runs |
| 56 | `NODEMAILER-007` | [src/services/mailer.service.js:196](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/services/mailer.service.js#L196) | A condition decides whether nodemailer#default.createTransport runs |
| 57 | `NODEMAILER-008` | [src/services/mailer.service.js:196](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/services/mailer.service.js#L196) | A condition decides whether nodemailer#default.createTransport runs |
| 58 | `NODEMAILER-009` | [src/services/mailer.service.js:196](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/services/mailer.service.js#L196) | A condition decides whether nodemailer#default.createTransport runs |
| 59 | `NODEMAILER-010` | [src/services/mailer.service.js:196](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/services/mailer.service.js#L196) | A condition decides whether nodemailer#default.createTransport runs |
| 60 | `PG-002` | [src/config/database.js:33](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L33) | Unresolved argument of pg#Pool |
| 61 | `PG-002` | [src/config/database.js:63](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L63) | Unresolved argument of pg#Pool |
| 62 | `PG-005` | [src/config/database.js:33](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L33) | Unresolved argument of pg#Pool |
| 63 | `PG-005` | [src/config/database.js:63](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L63) | Unresolved argument of pg#Pool |
| 64 | `PG-006` | [src/config/database.js:33](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L33) | Unresolved argument of pg#Pool |
| 65 | `PG-006` | [src/config/database.js:63](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L63) | Unresolved argument of pg#Pool |
| 66 | `PG-008` | [src/config/database.js:33](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L33) | Cannot verify pg#Pool text |
| 67 | `PG-008` | [src/config/database.js:63](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L63) | Cannot verify pg#Pool text |
| 68 | `PG-010` | [src/config/database.js:33](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L33) | Unresolved argument of pg#Pool |
| 69 | `PG-010` | [src/config/database.js:63](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L63) | Unresolved argument of pg#Pool |
| 70 | `PG-012` | [src/config/database.js:53](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L53) | Unresolved chain completion for pg#Pool.connect |
| 71 | `PG-019` | [src/config/database.js:33](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L33) | Unresolved argument of pg#Pool |
| 72 | `PG-019` | [src/config/database.js:63](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/src/config/database.js#L63) | Unresolved argument of pg#Pool |
| 73 | `TQ-QUERY-012` | [frontend/src/hooks/useAudit.js:36](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/frontend/src/hooks/useAudit.js#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-012` | [frontend/src/hooks/useRoles.js:21](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/frontend/src/hooks/useRoles.js#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 75 | `TQ-QUERY-012` | [frontend/src/hooks/useUsers.js:25](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/frontend/src/hooks/useUsers.js#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 76 | `TQ-QUERY-012` | [frontend/src/pages/Roles.jsx:48](https://github.com/Swatantra-66/aegis/blob/ce0e806e7b4c0601ddf736f1909f04210e45664a/frontend/src/pages/Roles.jsx#L48) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.101.4 | 0 | 193 | 4 | 0 |
| `react` | 19.2.8 | 0 | 134 | 0 | 0 |
| `axios` | 1.19.0 | 0 | 62 | 3 | 5 |
| `express` | 5.2.1 | 0 | 18 | 35 | 2 |
| `pg` | 8.23.0 | 0 | 18 | 13 | 9 |
| `jsonwebtoken` | 9.0.3 | 0 | 17 | 6 | 10 |
| `ioredis` | 6.0.0 | 0 | 10 | 8 | 1 |
| `nodemailer` | 10.0.2 | 0 | 6 | 7 | 4 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `@vitejs/plugin-react` | 6.1.0 | 0 | 4 | 0 | 2 |
| `cors` | 2.8.6 | 0 | 3 | 0 | 0 |
| `zustand` | 5.0.15 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 1 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 1 | 0 | 0 |
| `vite` | 8.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **469** | **76** | **48** |

<details>
<summary>Results by rule (113 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 4 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 51 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 2 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 2 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 7 | 5 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 1 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 7 | 29 | 0 |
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
| [`IOREDIS-002`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155) | 0 | 0 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 2 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 9 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 2 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 2 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 4 | 1 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 5 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 2 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 7 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 2 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 4 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 48 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 17 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 68 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 34 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 21 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 17 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 21 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 34 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 21 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 21 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 21 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@faker-js/faker`, `@types/react`, `@types/react-dom`, `argon2`, `dotenv`, `eslint`, `express-rate-limit`, `framer-motion`, `gsap`, `husky`, `jest`, `joi`, `lint-staged`, `mermaid`, `nodemon`, `otplib`, `oxlint`, `prettier`, `qrcode.react`, `rate-limit-redis`, `react-router-dom`, `recharts`, `swagger-jsdoc`, `swagger-ui-express`, `three`, `uuid`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Swatantra-66/aegis.git
cd aegis
git checkout ce0e806e7b4c0601ddf736f1909f04210e45664a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
