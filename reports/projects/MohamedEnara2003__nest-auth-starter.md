# MohamedEnara2003/nest-auth-starter

The scan reported no problems. 247 of the 3,205 checks stayed open.

| | |
|---|---|
| Project | [MohamedEnara2003/nest-auth-starter](https://github.com/MohamedEnara2003/nest-auth-starter), "NestJS Identity & Access Starter Kit" |
| Commit | [`82a4946`](https://github.com/MohamedEnara2003/nest-auth-starter/tree/82a494691e123d82a85c2d0b74c90d008130aa5c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 392 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,205 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,922 | The code follows the rule |
| Open | 247 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 36 | The rule does not concern this place or the installed version |
| **Total** | **3,205** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MohamedEnara2003__nest-auth-starter.csv](MohamedEnara2003__nest-auth-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 137 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 70 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 40 | Another function builds it. |
| **Total** | **247** | |

<details>
<summary>All 247 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [src/common/http/auth-no-store.hook.spec.ts:18](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/http/auth-no-store.hook.spec.ts#L18) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [src/common/http/auth-no-store.hook.spec.ts:19](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/http/auth-no-store.hook.spec.ts#L19) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [src/common/http/auth-no-store.hook.spec.ts:20](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/http/auth-no-store.hook.spec.ts#L20) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [src/common/http/auth-no-store.hook.spec.ts:21](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/http/auth-no-store.hook.spec.ts#L21) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-016` | [src/common/http/auth-no-store.hook.spec.ts:18](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/http/auth-no-store.hook.spec.ts#L18) | Cannot verify fastify#default bodyLimit |
| 6 | `FASTIFY-016` | [src/common/http/auth-no-store.hook.spec.ts:19](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/http/auth-no-store.hook.spec.ts#L19) | Cannot verify fastify#default bodyLimit |
| 7 | `FASTIFY-016` | [src/common/http/auth-no-store.hook.spec.ts:20](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/http/auth-no-store.hook.spec.ts#L20) | Cannot verify fastify#default bodyLimit |
| 8 | `FASTIFY-016` | [src/common/http/auth-no-store.hook.spec.ts:21](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/http/auth-no-store.hook.spec.ts#L21) | Cannot verify fastify#default bodyLimit |
| 9 | `FASTIFY-021` | [src/common/http/auth-no-store.hook.spec.ts:18](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/http/auth-no-store.hook.spec.ts#L18) | Cannot verify fastify#default schema.body |
| 10 | `FASTIFY-021` | [src/common/http/auth-no-store.hook.spec.ts:19](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/http/auth-no-store.hook.spec.ts#L19) | Cannot verify fastify#default schema.body |
| 11 | `FASTIFY-021` | [src/common/http/auth-no-store.hook.spec.ts:20](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/http/auth-no-store.hook.spec.ts#L20) | Cannot verify fastify#default schema.body |
| 12 | `FASTIFY-021` | [src/common/http/auth-no-store.hook.spec.ts:21](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/http/auth-no-store.hook.spec.ts#L21) | Cannot verify fastify#default schema.body |
| 13 | `NEST-CIRC-002` | [src/common/logger/logger.module.ts:9](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/logger/logger.module.ts#L9) | Unresolved factory cycle |
| 14 | `NEST-CIRC-002` | [src/infrastructure/captcha/captcha.module.ts:22](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/captcha/captcha.module.ts#L22) | Unresolved factory cycle |
| 15 | `NEST-CIRC-003` | [src/common/logger/logger.module.ts:9](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/logger/logger.module.ts#L9) | Unresolved factory cycle |
| 16 | `NEST-CIRC-003` | [src/infrastructure/captcha/captcha.module.ts:22](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/captcha/captcha.module.ts#L22) | Unresolved factory cycle |
| 17 | `NEST-CTRL-002` | [src/modules/iam/auth-audit/auth-audit.controller.ts:35](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/auth-audit.controller.ts#L35) | Unresolved handler metadata |
| 18 | `NEST-CTRL-002` | [src/modules/iam/users/controllers/admin-users.controller.ts:41](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/users/controllers/admin-users.controller.ts#L41) | Unresolved handler metadata |
| 19 | `NEST-DI-001` | [src/common/logger/logger.module.ts:11](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/logger/logger.module.ts#L11) | unavailable value ConfigService at src/common/logger/logger.module.ts:11 |
| 20 | `NEST-DI-001` | [src/infrastructure/captcha/captcha.module.ts:24](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/captcha/captcha.module.ts#L24) | unavailable value ConfigService at src/infrastructure/captcha/captcha.module.ts:24 |
| 21 | `NEST-DI-001` | [src/infrastructure/mail/mail.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/mail/mail.module.ts#L23) | unavailable value ConfigService at src/infrastructure/mail/mail.module.ts:23 |
| 22 | `NEST-DI-001` | [src/infrastructure/redis/redis.provider.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/redis/redis.provider.ts#L23) | unavailable value ConfigService at src/infrastructure/redis/redis.provider.ts:23 |
| 23 | `NEST-DI-002` | [src/main.ts:37](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/main.ts#L37) | Unresolved lookup lifetime |
| 24 | `NEST-DI-003` | [src/main.ts:37](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/main.ts#L37) | Unresolved lookup lifetime |
| 25 | `NEST-DI-006` | [src/common/context/request-context.service.ts:12](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/context/request-context.service.ts#L12) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/common/filters/all-exception.filter.ts:73](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/filters/all-exception.filter.ts#L73) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/common/guards/roles.guard.ts:10](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/guards/roles.guard.ts#L10) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/common/i18n/custom-i18n.service.ts:8](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/i18n/custom-i18n.service.ts#L8) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/common/interceptors/response.interceptor.ts:37](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/interceptors/response.interceptor.ts#L37) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/common/logger/logger.module.ts:11](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/logger/logger.module.ts#L11) | unavailable value ConfigService at src/common/logger/logger.module.ts:11 |
| 31 | `NEST-DI-006` | [src/common/logger/logger.service.ts:25](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/logger/logger.service.ts#L25) | unavailable value INQUIRER at src/common/logger/logger.service.ts:25 |
| 32 | `NEST-DI-006` | [src/infrastructure/captcha/captcha.guard.ts:22](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/captcha/captcha.guard.ts#L22) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/infrastructure/captcha/captcha.module.ts:24](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/captcha/captcha.module.ts#L24) | unavailable value ConfigService at src/infrastructure/captcha/captcha.module.ts:24 |
| 34 | `NEST-DI-006` | [src/infrastructure/cookies/cookie.service.ts:19](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/cookies/cookie.service.ts#L19) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/infrastructure/crypto/services/argon2.service.ts:26](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/crypto/services/argon2.service.ts#L26) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/infrastructure/crypto/services/encryption.service.ts:24](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/crypto/services/encryption.service.ts#L24) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/infrastructure/crypto/services/pepper.service.ts:17](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/crypto/services/pepper.service.ts#L17) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/infrastructure/crypto/services/redis-key-hasher.service.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/crypto/services/redis-key-hasher.service.ts#L23) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/infrastructure/database/database.module.ts:28](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/database/database.module.ts#L28) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/infrastructure/database/transaction.service.ts:18](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/database/transaction.service.ts#L18) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/infrastructure/database/transaction.service.ts:20](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/database/transaction.service.ts#L20) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [src/infrastructure/jwt/custom-jwt.service.ts:33](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/jwt/custom-jwt.service.ts#L33) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/infrastructure/jwt/custom-jwt.service.ts:34](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/jwt/custom-jwt.service.ts#L34) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/infrastructure/mail/mail.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/mail/mail.module.ts#L23) | unavailable value ConfigService at src/infrastructure/mail/mail.module.ts:23 |
| 45 | `NEST-DI-006` | [src/infrastructure/mail/mail.processor.ts:20](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/mail/mail.processor.ts#L20) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/infrastructure/mail/mail.producer.ts:25](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/mail/mail.producer.ts#L25) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [src/infrastructure/mail/templates/mail-templates.service.ts:36](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/mail/templates/mail-templates.service.ts#L36) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [src/infrastructure/mail/templates/mail-templates.service.ts:37](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/mail/templates/mail-templates.service.ts#L37) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [src/infrastructure/queue/queue-health.service.ts:17](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue-health.service.ts#L17) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [src/infrastructure/redis/redis.provider.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/redis/redis.provider.ts#L23) | unavailable value ConfigService at src/infrastructure/redis/redis.provider.ts:23 |
| 51 | `NEST-DI-006` | [src/modules/health/health.service.ts:40](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/health/health.service.ts#L40) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [src/modules/health/health.service.ts:41](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/health/health.service.ts#L41) | Unsupported or implicit key |
| 53 | `NEST-DI-006` | [src/modules/iam/auth-audit/repositories/auth-audit-log.repository.ts:51](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/repositories/auth-audit-log.repository.ts#L51) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [src/modules/iam/auth-audit/repositories/auth-audit-log.repository.ts:53](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/repositories/auth-audit-log.repository.ts#L53) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [src/modules/iam/auth-audit/repositories/auth-audit-log.repository.ts:54](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/repositories/auth-audit-log.repository.ts#L54) | Unsupported or implicit key |
| 56 | `NEST-DI-006` | [src/modules/iam/auth-audit/services/auth-audit-maintenance.service.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/services/auth-audit-maintenance.service.ts#L15) | Unsupported or implicit key |
| 57 | `NEST-DI-006` | [src/modules/iam/auth-audit/services/auth-audit.service.ts:47](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/services/auth-audit.service.ts#L47) | Unsupported or implicit key |
| 58 | `NEST-DI-006` | [src/modules/iam/auth-audit/services/auth-audit.service.ts:48](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/services/auth-audit.service.ts#L48) | Unsupported or implicit key |
| 59 | `NEST-DI-006` | [src/modules/iam/auth/guards/access-token.guard.ts:14](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth/guards/access-token.guard.ts#L14) | Unsupported or implicit key |
| 60 | `NEST-DI-006` | [src/modules/iam/auth/guards/cookie-csrf.guard.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth/guards/cookie-csrf.guard.ts#L23) | Unsupported or implicit key |
| 61 | `NEST-DI-006` | [src/modules/iam/auth/guards/cookie-csrf.guard.ts:24](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth/guards/cookie-csrf.guard.ts#L24) | Unsupported or implicit key |
| 62 | `NEST-DI-006` | [src/modules/iam/auth/services/auth-session-issuer.service.ts:33](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth/services/auth-session-issuer.service.ts#L33) | Unsupported or implicit key |
| 63 | `NEST-DI-006` | [src/modules/iam/auth/services/login-attempt.service.ts:41](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth/services/login-attempt.service.ts#L41) | Unsupported or implicit key |
| 64 | `NEST-DI-006` | [src/modules/iam/auth/services/login-challenge.service.ts:21](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth/services/login-challenge.service.ts#L21) | Unsupported or implicit key |
| 65 | `NEST-DI-006` | [src/modules/iam/auth/services/login.service.ts:53](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth/services/login.service.ts#L53) | Unsupported or implicit key |
| 66 | `NEST-DI-006` | [src/modules/iam/auth/services/oauth-auth.service.ts:82](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth/services/oauth-auth.service.ts#L82) | Unsupported or implicit key |
| 67 | `NEST-DI-006` | [src/modules/iam/auth/services/password-management.service.ts:62](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth/services/password-management.service.ts#L62) | Unsupported or implicit key |
| 68 | `NEST-DI-006` | [src/modules/iam/auth/services/refresh.service.ts:35](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth/services/refresh.service.ts#L35) | Unsupported or implicit key |
| 69 | `NEST-DI-006` | [src/modules/iam/credentials/repositories/password-reset-token.repository.ts:10](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/credentials/repositories/password-reset-token.repository.ts#L10) | Unsupported or implicit key |
| 70 | `NEST-DI-006` | [src/modules/iam/credentials/repositories/user-credential.repository.ts:10](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/credentials/repositories/user-credential.repository.ts#L10) | Unsupported or implicit key |
| 71 | `NEST-DI-006` | [src/modules/iam/credentials/services/credential-verification.service.ts:50](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/credentials/services/credential-verification.service.ts#L50) | Unsupported or implicit key |
| 72 | `NEST-DI-006` | [src/modules/iam/credentials/services/password-reset-cleanup.service.ts:17](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/credentials/services/password-reset-cleanup.service.ts#L17) | Unsupported or implicit key |
| 73 | `NEST-DI-006` | [src/modules/iam/oauth/repositories/user-oauth-account.repository.ts:11](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/oauth/repositories/user-oauth-account.repository.ts#L11) | Unsupported or implicit key |
| 74 | `NEST-DI-006` | [src/modules/iam/oauth/services/google-oidc-client.service.ts:48](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/oauth/services/google-oidc-client.service.ts#L48) | Unsupported or implicit key |
| 75 | `NEST-DI-006` | [src/modules/iam/oauth/services/oauth-state.service.ts:42](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/oauth/services/oauth-state.service.ts#L42) | Unsupported or implicit key |
| 76 | `NEST-DI-006` | [src/modules/iam/otp/otp.service.ts:31](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/otp/otp.service.ts#L31) | Unsupported or implicit key |
| 77 | `NEST-DI-006` | [src/modules/iam/sessions/repositories/session.repository.ts:10](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/sessions/repositories/session.repository.ts#L10) | Unsupported or implicit key |
| 78 | `NEST-DI-006` | [src/modules/iam/sessions/services/session-maintenance.service.ts:22](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/sessions/services/session-maintenance.service.ts#L22) | Unsupported or implicit key |
| 79 | `NEST-DI-006` | [src/modules/iam/totp/repositories/user-recovery-code.repository.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/totp/repositories/user-recovery-code.repository.ts#L15) | Unsupported or implicit key |
| 80 | `NEST-DI-006` | [src/modules/iam/totp/repositories/user-totp-credential.repository.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/totp/repositories/user-totp-credential.repository.ts#L15) | Unsupported or implicit key |
| 81 | `NEST-DI-006` | [src/modules/iam/totp/services/totp-crypto.service.ts:22](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/totp/services/totp-crypto.service.ts#L22) | Unsupported or implicit key |
| 82 | `NEST-DI-006` | [src/modules/iam/totp/services/totp.service.ts:97](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/totp/services/totp.service.ts#L97) | Unsupported or implicit key |
| 83 | `NEST-DI-006` | [src/modules/iam/totp/services/totp.service.ts:107](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/totp/services/totp.service.ts#L107) | Unsupported or implicit key |
| 84 | `NEST-DI-006` | [src/modules/iam/users/repositories/user.repository.ts:63](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/users/repositories/user.repository.ts#L63) | Unsupported or implicit key |
| 85 | `NEST-DI-006` | [src/modules/iam/users/repositories/user.repository.ts:65](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/users/repositories/user.repository.ts#L65) | Unsupported or implicit key |
| 86 | `NEST-DI-006` | [src/modules/iam/users/services/legacy-two-factor-reset-notifier.service.ts:25](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/users/services/legacy-two-factor-reset-notifier.service.ts#L25) | Unsupported or implicit key |
| 87 | `NEST-DI-006` | [src/modules/iam/users/services/user-security.service.ts:73](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/users/services/user-security.service.ts#L73) | Unsupported or implicit key |
| 88 | `NEST-DI-009` | [src/common/filters/all-exception.filter.ts:73](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/filters/all-exception.filter.ts#L73) | Unsupported or implicit key |
| 89 | `NEST-DI-009` | [src/common/interceptors/response.interceptor.ts:37](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/interceptors/response.interceptor.ts#L37) | Unsupported or implicit key |
| 90 | `NEST-DI-009` | [src/common/logger/logger.module.ts:11](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/logger/logger.module.ts#L11) | unavailable value ConfigService at src/common/logger/logger.module.ts:11 |
| 91 | `NEST-DI-009` | [src/common/logger/logger.service.ts:25](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/logger/logger.service.ts#L25) | unavailable value INQUIRER at src/common/logger/logger.service.ts:25 |
| 92 | `NEST-DI-009` | [src/infrastructure/captcha/captcha.module.ts:24](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/captcha/captcha.module.ts#L24) | unavailable value ConfigService at src/infrastructure/captcha/captcha.module.ts:24 |
| 93 | `NEST-DI-009` | [src/infrastructure/mail/mail.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/mail/mail.module.ts#L23) | unavailable value ConfigService at src/infrastructure/mail/mail.module.ts:23 |
| 94 | `NEST-DI-009` | [src/infrastructure/mail/mail.producer.ts:25](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/mail/mail.producer.ts#L25) | Unsupported or implicit key |
| 95 | `NEST-DI-009` | [src/infrastructure/redis/redis.provider.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/redis/redis.provider.ts#L23) | unavailable value ConfigService at src/infrastructure/redis/redis.provider.ts:23 |
| 96 | `NEST-FILTER-001` | [src/common/context/request-context.service.spec.ts:180](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/context/request-context.service.spec.ts#L180) | Unproven argument context |
| 97 | `NEST-GLOBAL-001` | [src/app.module.ts:46](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L46) | Unresolved shared registration |
| 98 | `NEST-GLOBAL-002` | [src/app.module.ts:46](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L46) | Unresolved shared registration |
| 99 | `NEST-GLOBAL-003` | [src/app.module.ts:44](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L44) | Unresolved shared dependency lifetime |
| 100 | `NEST-GLOBAL-003` | [src/app.module.ts:45](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L45) | Unresolved shared dependency lifetime |
| 101 | `NEST-GLOBAL-003` | [src/app.module.ts:46](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L46) | Unresolved shared registration |
| 102 | `NEST-GUARD-001` | [src/common/context/request-context.service.spec.ts:179](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/context/request-context.service.spec.ts#L179) | Unproven argument context |
| 103 | `NEST-JWT-001` | [src/infrastructure/jwt/custom-jwt.service.ts:79](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/jwt/custom-jwt.service.ts#L79) | Unresolved payload or options |
| 104 | `NEST-MOD-001` | [src/app.module.ts:25](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L25) | Unresolved import marker |
| 105 | `NEST-MOD-001` | [src/app.module.ts:26](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L26) | Unresolved import marker |
| 106 | `NEST-MOD-001` | [src/common/common.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/common.module.ts#L15) | Unresolved import marker |
| 107 | `NEST-MOD-001` | [src/common/i18n/i18n.module.ts:38](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/i18n/i18n.module.ts#L38) | Unresolved import marker |
| 108 | `NEST-MOD-001` | [src/config/config.module.ts:12](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/config/config.module.ts#L12) | Unresolved import marker |
| 109 | `NEST-MOD-001` | [src/infrastructure/crypto/crypto.module.ts:10](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/crypto/crypto.module.ts#L10) | Unresolved import marker |
| 110 | `NEST-MOD-001` | [src/infrastructure/database/database.module.ts:13](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/database/database.module.ts#L13) | Unresolved import marker |
| 111 | `NEST-MOD-001` | [src/infrastructure/jwt/custom-jwt.module.ts:11](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/jwt/custom-jwt.module.ts#L11) | Unresolved import marker |
| 112 | `NEST-MOD-001` | [src/infrastructure/queue/queue.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue.module.ts#L23) | Unresolved import marker |
| 113 | `NEST-MOD-001` | [src/infrastructure/queue/queue.module.ts:28](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue.module.ts#L28) | Unresolved import marker |
| 114 | `NEST-MOD-001` | [src/infrastructure/throttler/custom-throttler.module.ts:220](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/throttler/custom-throttler.module.ts#L220) | Unresolved import marker |
| 115 | `NEST-MOD-001` | [src/modules/iam/auth-audit/auth-audit.module.ts:18](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/auth-audit.module.ts#L18) | Unresolved import marker |
| 116 | `NEST-MOD-001` | [src/modules/iam/credentials/credentials.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/credentials/credentials.module.ts#L15) | Unresolved import marker |
| 117 | `NEST-MOD-001` | [src/modules/iam/oauth/oauth.module.ts:17](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/oauth/oauth.module.ts#L17) | Unresolved import marker |
| 118 | `NEST-MOD-001` | [src/modules/iam/sessions/sessions.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/sessions/sessions.module.ts#L15) | Unresolved import marker |
| 119 | `NEST-MOD-001` | [src/modules/iam/totp/totp.module.ts:16](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/totp/totp.module.ts#L16) | Unresolved import marker |
| 120 | `NEST-MOD-001` | [src/modules/iam/users/users.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/users/users.module.ts#L23) | Unresolved import marker |
| 121 | `NEST-MOD-002` | [src/app.module.ts:25](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L25) | Unresolved import marker |
| 122 | `NEST-MOD-002` | [src/app.module.ts:26](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L26) | Unresolved import marker |
| 123 | `NEST-MOD-002` | [src/common/common.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/common.module.ts#L15) | Unresolved import marker |
| 124 | `NEST-MOD-002` | [src/common/i18n/i18n.module.ts:38](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/i18n/i18n.module.ts#L38) | Unresolved import marker |
| 125 | `NEST-MOD-002` | [src/config/config.module.ts:12](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/config/config.module.ts#L12) | Unresolved import marker |
| 126 | `NEST-MOD-002` | [src/infrastructure/crypto/crypto.module.ts:10](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/crypto/crypto.module.ts#L10) | Unresolved import marker |
| 127 | `NEST-MOD-002` | [src/infrastructure/database/database.module.ts:13](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/database/database.module.ts#L13) | Unresolved import marker |
| 128 | `NEST-MOD-002` | [src/infrastructure/jwt/custom-jwt.module.ts:11](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/jwt/custom-jwt.module.ts#L11) | Unresolved import marker |
| 129 | `NEST-MOD-002` | [src/infrastructure/queue/queue.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue.module.ts#L23) | Unresolved import marker |
| 130 | `NEST-MOD-002` | [src/infrastructure/queue/queue.module.ts:28](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue.module.ts#L28) | Unresolved import marker |
| 131 | `NEST-MOD-002` | [src/infrastructure/throttler/custom-throttler.module.ts:220](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/throttler/custom-throttler.module.ts#L220) | Unresolved import marker |
| 132 | `NEST-MOD-002` | [src/modules/iam/auth-audit/auth-audit.module.ts:18](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/auth-audit.module.ts#L18) | Unresolved import marker |
| 133 | `NEST-MOD-002` | [src/modules/iam/credentials/credentials.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/credentials/credentials.module.ts#L15) | Unresolved import marker |
| 134 | `NEST-MOD-002` | [src/modules/iam/oauth/oauth.module.ts:17](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/oauth/oauth.module.ts#L17) | Unresolved import marker |
| 135 | `NEST-MOD-002` | [src/modules/iam/sessions/sessions.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/sessions/sessions.module.ts#L15) | Unresolved import marker |
| 136 | `NEST-MOD-002` | [src/modules/iam/totp/totp.module.ts:16](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/totp/totp.module.ts#L16) | Unresolved import marker |
| 137 | `NEST-MOD-002` | [src/modules/iam/users/users.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/users/users.module.ts#L23) | Unresolved import marker |
| 138 | `NEST-MOD-003` | [src/app.module.ts:25](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L25) | Unresolved import marker |
| 139 | `NEST-MOD-003` | [src/app.module.ts:26](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L26) | Unresolved import marker |
| 140 | `NEST-MOD-003` | [src/common/common.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/common.module.ts#L15) | Unresolved import marker |
| 141 | `NEST-MOD-003` | [src/common/i18n/i18n.module.ts:38](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/i18n/i18n.module.ts#L38) | Unresolved import marker |
| 142 | `NEST-MOD-003` | [src/config/config.module.ts:12](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/config/config.module.ts#L12) | Unresolved import marker |
| 143 | `NEST-MOD-003` | [src/infrastructure/crypto/crypto.module.ts:10](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/crypto/crypto.module.ts#L10) | Unresolved import marker |
| 144 | `NEST-MOD-003` | [src/infrastructure/database/database.module.ts:13](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/database/database.module.ts#L13) | Unresolved import marker |
| 145 | `NEST-MOD-003` | [src/infrastructure/jwt/custom-jwt.module.ts:11](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/jwt/custom-jwt.module.ts#L11) | Unresolved import marker |
| 146 | `NEST-MOD-003` | [src/infrastructure/queue/queue.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue.module.ts#L23) | Unresolved import marker |
| 147 | `NEST-MOD-003` | [src/infrastructure/queue/queue.module.ts:28](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue.module.ts#L28) | Unresolved import marker |
| 148 | `NEST-MOD-003` | [src/infrastructure/throttler/custom-throttler.module.ts:220](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/throttler/custom-throttler.module.ts#L220) | Unresolved import marker |
| 149 | `NEST-MOD-003` | [src/modules/iam/auth-audit/auth-audit.module.ts:18](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/auth-audit.module.ts#L18) | Unresolved import marker |
| 150 | `NEST-MOD-003` | [src/modules/iam/credentials/credentials.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/credentials/credentials.module.ts#L15) | Unresolved import marker |
| 151 | `NEST-MOD-003` | [src/modules/iam/oauth/oauth.module.ts:17](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/oauth/oauth.module.ts#L17) | Unresolved import marker |
| 152 | `NEST-MOD-003` | [src/modules/iam/sessions/sessions.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/sessions/sessions.module.ts#L15) | Unresolved import marker |
| 153 | `NEST-MOD-003` | [src/modules/iam/totp/totp.module.ts:16](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/totp/totp.module.ts#L16) | Unresolved import marker |
| 154 | `NEST-MOD-003` | [src/modules/iam/users/users.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/users/users.module.ts#L23) | Unresolved import marker |
| 155 | `NEST-MOD-004` | [src/app.module.ts:25](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L25) | Unresolved collection entry |
| 156 | `NEST-MOD-004` | [src/app.module.ts:26](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L26) | Unresolved collection entry |
| 157 | `NEST-MOD-004` | [src/common/common.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/common.module.ts#L15) | Unresolved collection entry |
| 158 | `NEST-MOD-004` | [src/common/i18n/i18n.module.ts:38](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/i18n/i18n.module.ts#L38) | Unresolved collection entry |
| 159 | `NEST-MOD-004` | [src/config/config.module.ts:12](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/config/config.module.ts#L12) | Unresolved collection entry |
| 160 | `NEST-MOD-004` | [src/infrastructure/crypto/crypto.module.ts:10](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/crypto/crypto.module.ts#L10) | Unresolved collection entry |
| 161 | `NEST-MOD-004` | [src/infrastructure/database/database.module.ts:13](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/database/database.module.ts#L13) | Unresolved collection entry |
| 162 | `NEST-MOD-004` | [src/infrastructure/jwt/custom-jwt.module.ts:11](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/jwt/custom-jwt.module.ts#L11) | Unresolved collection entry |
| 163 | `NEST-MOD-004` | [src/infrastructure/queue/queue.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue.module.ts#L23) | Unresolved collection entry |
| 164 | `NEST-MOD-004` | [src/infrastructure/queue/queue.module.ts:28](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue.module.ts#L28) | Unresolved collection entry |
| 165 | `NEST-MOD-004` | [src/infrastructure/throttler/custom-throttler.module.ts:220](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/throttler/custom-throttler.module.ts#L220) | Unresolved collection entry |
| 166 | `NEST-MOD-004` | [src/modules/iam/auth-audit/auth-audit.module.ts:18](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/auth-audit.module.ts#L18) | Unresolved collection entry |
| 167 | `NEST-MOD-004` | [src/modules/iam/credentials/credentials.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/credentials/credentials.module.ts#L15) | Unresolved collection entry |
| 168 | `NEST-MOD-004` | [src/modules/iam/oauth/oauth.module.ts:17](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/oauth/oauth.module.ts#L17) | Unresolved collection entry |
| 169 | `NEST-MOD-004` | [src/modules/iam/sessions/sessions.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/sessions/sessions.module.ts#L15) | Unresolved collection entry |
| 170 | `NEST-MOD-004` | [src/modules/iam/totp/totp.module.ts:16](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/totp/totp.module.ts#L16) | Unresolved collection entry |
| 171 | `NEST-MOD-004` | [src/modules/iam/users/users.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/users/users.module.ts#L23) | Unresolved collection entry |
| 172 | `NEST-MOD-005` | [src/app.module.ts:25](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L25) | Unresolved collection entry |
| 173 | `NEST-MOD-005` | [src/app.module.ts:26](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/app.module.ts#L26) | Unresolved collection entry |
| 174 | `NEST-MOD-005` | [src/common/common.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/common.module.ts#L15) | Unresolved collection entry |
| 175 | `NEST-MOD-005` | [src/common/i18n/i18n.module.ts:38](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/i18n/i18n.module.ts#L38) | Unresolved collection entry |
| 176 | `NEST-MOD-005` | [src/config/config.module.ts:12](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/config/config.module.ts#L12) | Unresolved collection entry |
| 177 | `NEST-MOD-005` | [src/infrastructure/crypto/crypto.module.ts:10](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/crypto/crypto.module.ts#L10) | Unresolved collection entry |
| 178 | `NEST-MOD-005` | [src/infrastructure/database/database.module.ts:13](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/database/database.module.ts#L13) | Unresolved collection entry |
| 179 | `NEST-MOD-005` | [src/infrastructure/jwt/custom-jwt.module.ts:11](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/jwt/custom-jwt.module.ts#L11) | Unresolved collection entry |
| 180 | `NEST-MOD-005` | [src/infrastructure/queue/queue.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue.module.ts#L23) | Unresolved collection entry |
| 181 | `NEST-MOD-005` | [src/infrastructure/queue/queue.module.ts:28](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue.module.ts#L28) | Unresolved collection entry |
| 182 | `NEST-MOD-005` | [src/infrastructure/throttler/custom-throttler.module.ts:220](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/throttler/custom-throttler.module.ts#L220) | Unresolved collection entry |
| 183 | `NEST-MOD-005` | [src/modules/iam/auth-audit/auth-audit.module.ts:18](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/auth-audit.module.ts#L18) | Unresolved collection entry |
| 184 | `NEST-MOD-005` | [src/modules/iam/credentials/credentials.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/credentials/credentials.module.ts#L15) | Unresolved collection entry |
| 185 | `NEST-MOD-005` | [src/modules/iam/oauth/oauth.module.ts:17](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/oauth/oauth.module.ts#L17) | Unresolved collection entry |
| 186 | `NEST-MOD-005` | [src/modules/iam/sessions/sessions.module.ts:15](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/sessions/sessions.module.ts#L15) | Unresolved collection entry |
| 187 | `NEST-MOD-005` | [src/modules/iam/totp/totp.module.ts:16](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/totp/totp.module.ts#L16) | Unresolved collection entry |
| 188 | `NEST-MOD-005` | [src/modules/iam/users/users.module.ts:23](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/users/users.module.ts#L23) | Unresolved collection entry |
| 189 | `NEST-MOD-008` | [src/common/common.module.ts:26](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/common.module.ts#L26) | Unresolved collection entry |
| 190 | `NEST-MOD-008` | [src/infrastructure/queue/queue.module.ts:31](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue.module.ts#L31) | Unresolved collection entry |
| 191 | `NEST-MOD-008` | [src/infrastructure/throttler/custom-throttler.module.ts:229](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/throttler/custom-throttler.module.ts#L229) | Unresolved collection entry |
| 192 | `NEST-MOD-009` | [src/common/common.module.ts:26](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/common.module.ts#L26) | Unresolved local export token |
| 193 | `NEST-MOD-009` | [src/infrastructure/queue/queue.module.ts:31](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/queue/queue.module.ts#L31) | Unresolved local export token |
| 194 | `NEST-MOD-009` | [src/infrastructure/throttler/custom-throttler.module.ts:229](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/throttler/custom-throttler.module.ts#L229) | Unresolved local export token |
| 195 | `NEST-QUEUE-004` | [src/infrastructure/mail/mail.producer.ts:25](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/mail/mail.producer.ts#L25) | Unresolved token in InjectQueue |
| 196 | `NEST-REFLECTOR-001` | [src/common/guards/roles.guard.ts:13](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/guards/roles.guard.ts#L13) | Unresolved argument of @nestjs/core#Reflector |
| 197 | `NEST-REFLECTOR-001` | [src/common/interceptors/response.interceptor.ts:49](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/interceptors/response.interceptor.ts#L49) | Unresolved argument of @nestjs/core#Reflector |
| 198 | `NEST-REFLECTOR-001` | [src/common/interceptors/response.interceptor.ts:57](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/common/interceptors/response.interceptor.ts#L57) | Unresolved argument of @nestjs/core#Reflector |
| 199 | `NEST-REFLECTOR-001` | [src/infrastructure/captcha/captcha.guard.ts:28](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/captcha/captcha.guard.ts#L28) | Unresolved argument of @nestjs/core#Reflector |
| 200 | `NEST-REFLECTOR-001` | [src/modules/iam/auth/guards/access-token.guard.ts:20](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth/guards/access-token.guard.ts#L20) | Unresolved argument of @nestjs/core#Reflector |
| 201 | `NEST-REFLECTOR-001` | [src/modules/iam/auth/guards/cookie-csrf.guard.ts:56](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth/guards/cookie-csrf.guard.ts#L56) | Unresolved argument of @nestjs/core#Reflector |
| 202 | `NEST-REFLECTOR-002` | [src/modules/iam/auth-audit/auth-audit.controller.spec.ts:41](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/auth-audit.controller.spec.ts#L41) | Unresolved argument of @nestjs/core#Reflector |
| 203 | `NEST-REFLECTOR-002` | [src/modules/iam/users/controllers/admin-users.controller.spec.ts:29](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/users/controllers/admin-users.controller.spec.ts#L29) | Unresolved argument of @nestjs/core#Reflector |
| 204 | `NODEMAILER-009` | [src/infrastructure/mail/providers/smtp-mail.provider.ts:19](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/mail/providers/smtp-mail.provider.ts#L19) | Cannot verify nodemailer#default.createTransport secure |
| 205 | `PG-001` | [test/integration/setup.ts:59](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/integration/setup.ts#L59) | A condition decides whether pg#Client runs |
| 206 | `PG-004` | [test/integration/setup.ts:59](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/integration/setup.ts#L59) | A condition decides whether pg#Client runs |
| 207 | `PG-006` | [test/integration/setup.ts:59](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/integration/setup.ts#L59) | A condition decides whether pg#Client runs |
| 208 | `PG-008` | [test/integration/setup.ts:59](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/integration/setup.ts#L59) | A condition decides whether pg#Client runs |
| 209 | `PG-010` | [test/integration/setup.ts:59](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/integration/setup.ts#L59) | A condition decides whether pg#Client runs |
| 210 | `PG-011` | [test/integration/setup.ts:51](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/integration/setup.ts#L51) | Cannot verify pg#Client sslnegotiation |
| 211 | `TYPEORM-007` | [src/modules/iam/auth-audit/repositories/auth-audit-log.repository.ts:133](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/auth-audit/repositories/auth-audit-log.repository.ts#L133) | Cannot verify typeorm#Repository where |
| 212 | `TYPEORM-009` | [test/admin-auth-audit.int-spec.ts:137](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/admin-auth-audit.int-spec.ts#L137) | Unresolved argument of typeorm#DataSource.getRepository |
| 213 | `TYPEORM-009` | [test/admin-users.int-spec.ts:100](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/admin-users.int-spec.ts#L100) | Unresolved argument of typeorm#DataSource.getRepository |
| 214 | `TYPEORM-009` | [test/admin-users.int-spec.ts:101](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/admin-users.int-spec.ts#L101) | Unresolved argument of typeorm#DataSource.getRepository |
| 215 | `TYPEORM-009` | [test/auth-signup.int-spec.ts:163](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/auth-signup.int-spec.ts#L163) | Unresolved argument of typeorm#DataSource.getRepository |
| 216 | `TYPEORM-009` | [test/auth-signup.int-spec.ts:707](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/auth-signup.int-spec.ts#L707) | Unresolved argument of typeorm#DataSource.getRepository |
| 217 | `TYPEORM-009` | [test/auth-signup.int-spec.ts:785](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/auth-signup.int-spec.ts#L785) | Unresolved argument of typeorm#DataSource.getRepository |
| 218 | `TYPEORM-009` | [test/oauth-http.int-spec.ts:508](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/oauth-http.int-spec.ts#L508) | Unresolved argument of typeorm#DataSource.getRepository |
| 219 | `TYPEORM-009` | [test/oauth-http.int-spec.ts:526](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/oauth-http.int-spec.ts#L526) | Unresolved argument of typeorm#DataSource.getRepository |
| 220 | `TYPEORM-009` | [test/oauth-http.int-spec.ts:534](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/oauth-http.int-spec.ts#L534) | Unresolved argument of typeorm#DataSource.getRepository |
| 221 | `TYPEORM-009` | [test/sessions-ownership.int-spec.ts:93](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/sessions-ownership.int-spec.ts#L93) | Unresolved argument of typeorm#DataSource.getRepository |
| 222 | `TYPEORM-009` | [test/super-admin-initialization.int-spec.ts:59](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/super-admin-initialization.int-spec.ts#L59) | Unresolved argument of typeorm#DataSource.getRepository |
| 223 | `TYPEORM-011` | [src/modules/health/health.service.ts:77](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/health/health.service.ts#L77) | Unresolved argument of typeorm#DataSource |
| 224 | `TYPEORM-011` | [src/modules/iam/users/services/legacy-two-factor-reset-notifier.service.ts:135](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/modules/iam/users/services/legacy-two-factor-reset-notifier.service.ts#L135) | Unresolved argument of typeorm#DataSource |
| 225 | `TYPEORM-011` | [test/admin-auth-audit.int-spec.ts:492](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/admin-auth-audit.int-spec.ts#L492) | Unresolved argument of typeorm#DataSource |
| 226 | `TYPEORM-011` | [test/admin-auth-audit.int-spec.ts:529](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/admin-auth-audit.int-spec.ts#L529) | Unresolved argument of typeorm#DataSource |
| 227 | `TYPEORM-011` | [test/audit-repositories.int-spec.ts:109](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/audit-repositories.int-spec.ts#L109) | Unresolved argument of typeorm#DataSource |
| 228 | `TYPEORM-011` | [test/audit-repositories.int-spec.ts:116](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/audit-repositories.int-spec.ts#L116) | Unresolved argument of typeorm#DataSource |
| 229 | `TYPEORM-011` | [test/audit-repositories.int-spec.ts:123](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/audit-repositories.int-spec.ts#L123) | Unresolved argument of typeorm#DataSource |
| 230 | `TYPEORM-011` | [test/audit-repositories.int-spec.ts:128](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/audit-repositories.int-spec.ts#L128) | Unresolved argument of typeorm#DataSource |
| 231 | `TYPEORM-011` | [test/audit-repositories.int-spec.ts:136](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/audit-repositories.int-spec.ts#L136) | Unresolved argument of typeorm#DataSource |
| 232 | `TYPEORM-011` | [test/audit-repositories.int-spec.ts:141](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/audit-repositories.int-spec.ts#L141) | Unresolved argument of typeorm#DataSource |
| 233 | `TYPEORM-011` | [test/audit-repositories.int-spec.ts:149](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/audit-repositories.int-spec.ts#L149) | Unresolved argument of typeorm#DataSource |
| 234 | `TYPEORM-011` | [test/audit-repositories.int-spec.ts:157](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/audit-repositories.int-spec.ts#L157) | Unresolved argument of typeorm#DataSource |
| 235 | `TYPEORM-011` | [test/audit-repositories.int-spec.ts:167](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/audit-repositories.int-spec.ts#L167) | Unresolved argument of typeorm#DataSource |
| 236 | `TYPEORM-011` | [test/audit-repositories.int-spec.ts:177](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/audit-repositories.int-spec.ts#L177) | Unresolved argument of typeorm#DataSource |
| 237 | `TYPEORM-011` | [test/audit-repositories.int-spec.ts:186](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/audit-repositories.int-spec.ts#L186) | Unresolved argument of typeorm#DataSource |
| 238 | `TYPEORM-011` | [test/audit-repositories.int-spec.ts:254](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/audit-repositories.int-spec.ts#L254) | Unresolved argument of typeorm#DataSource |
| 239 | `TYPEORM-011` | [test/auth-signup.int-spec.ts:276](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/auth-signup.int-spec.ts#L276) | Unresolved argument of typeorm#DataSource |
| 240 | `TYPEORM-011` | [test/auth-signup.int-spec.ts:651](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/auth-signup.int-spec.ts#L651) | Unresolved argument of typeorm#DataSource |
| 241 | `TYPEORM-011` | [test/auth-signup.int-spec.ts:660](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/auth-signup.int-spec.ts#L660) | Unresolved argument of typeorm#DataSource |
| 242 | `TYPEORM-011` | [test/oauth-repositories.int-spec.ts:82](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/oauth-repositories.int-spec.ts#L82) | Unresolved argument of typeorm#DataSource |
| 243 | `TYPEORM-011` | [test/sessions-ownership.int-spec.ts:252](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/sessions-ownership.int-spec.ts#L252) | Unresolved argument of typeorm#DataSource |
| 244 | `TYPEORM-011` | [test/sessions-ownership.int-spec.ts:260](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/sessions-ownership.int-spec.ts#L260) | Unresolved argument of typeorm#DataSource |
| 245 | `TYPEORM-011` | [test/totp-repositories.int-spec.ts:64](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/totp-repositories.int-spec.ts#L64) | Unresolved argument of typeorm#DataSource |
| 246 | `TYPEORM-011` | [test/totp-repositories.int-spec.ts:97](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/test/totp-repositories.int-spec.ts#L97) | Unresolved argument of typeorm#DataSource |
| 247 | `TYPEORM-013` | [src/infrastructure/database/data-source.ts:36](https://github.com/MohamedEnara2003/nest-auth-starter/blob/82a494691e123d82a85c2d0b74c90d008130aa5c/src/infrastructure/database/data-source.ts#L36) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 1,846 | 0 | 0 |
| `@nestjs/core` | 12.3.3 | 0 | 913 | 189 | 4 |
| `typeorm` | 1.1.2 | 0 | 32 | 37 | 0 |
| `zod` | 4.6.7 | 0 | 56 | 0 | 0 |
| `fastify` | 5.12.8 | 0 | 1 | 12 | 8 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 19 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 10 | 6 | 2 |
| `@nestjs/testing` | 12.3.3 | 0 | 16 | 0 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 14 |
| `nodemailer` | 10.6.0 | 0 | 9 | 1 | 4 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 7 | 0 | 0 |
| `@nestjs/jwt` | 12.0.4 | 0 | 2 | 1 | 2 |
| `rxjs` | 7.8.2 | 0 | 4 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 2 | 1 | 0 |
| `@nestjs/config` | 12.1.0 | 0 | 2 | 0 | 1 |
| `@nestjs/throttler` | 6.7.1 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.0 | 0 | 0 | 0 | 1 |
| `@nestjs/platform-fastify` | 12.3.3 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `bullmq` | 6.7.6 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,922** | **247** | **36** |

<details>
<summary>Results by rule (91 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 4 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 4 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 4 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 4 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 4 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 2 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 2 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 2 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 3 | 2 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 3 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 4 | 2 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 3 | 4 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 207 | 63 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 262 | 8 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 7 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 3 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 5 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 58 | 17 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 58 | 17 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 58 | 17 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 58 | 17 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 58 | 17 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 75 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 41 | 3 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 3 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 13 | 0 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 1 | 6 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 16 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 9 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 9 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 2 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 1 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 250 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 1,109 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 250 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 237 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 1 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 11 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 22 | 24 | 0 |
| [`TYPEORM-012`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/query-runner/QueryRunner.ts#L131) | 0 | 1 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 9 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 9 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 9 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 29 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ioredis` 5.11.1 (rules cover 6.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/schedule`, `bullmq` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cookie`, `@fastify/helmet`, `@fastify/static`, `@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/schematics`, `@swc/core`, `@types/geoip-lite`, `@types/node`, `@types/nodemailer`, `@types/qrcode`, `@types/supertest`, `@vitest/coverage-v8`, `argon2`, `bowser`, `class-transformer`, `class-validator`, `dotenv`, `dotenv-expand`, `geoip-lite`, `ip-address`, `nestjs-cls`, `nestjs-i18n`, `openid-client`, `otpauth`, `oxlint`, `oxlint-tsgolint`, `prettier`, `qrcode`, `reflect-metadata`, `source-map-support`, `typescript`, `unplugin-swc`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MohamedEnara2003/nest-auth-starter.git
cd nest-auth-starter
git checkout 82a494691e123d82a85c2d0b74c90d008130aa5c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
