# sawtooth-works/saas-and-ecommerce-boilerplate-nestjs

The scan reported no problems. 84 of the 1,307 checks stayed open.

| | |
|---|---|
| Project | [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs) |
| Commit | [`f6e6e87`](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 192 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,307 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,216 | The code follows the rule |
| Open | 84 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **1,307** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sawtooth-works__saas-and-ecommerce-boilerplate-nestjs.csv](sawtooth-works__saas-and-ecommerce-boilerplate-nestjs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 41 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 26 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 16 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **84** | |

<details>
<summary>All 84 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [src/shared/modules/email/infrastructure/jobs/send\_email\_queue.job.ts:16](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/shared/modules/email/infrastructure/jobs/send_email_queue.job.ts#L16) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-006` | [src/shared/modules/email/infrastructure/jobs/send\_email\_queue.job.ts:16](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/shared/modules/email/infrastructure/jobs/send_email_queue.job.ts#L16) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 3 | `BULLMQ-007` | [src/shared/modules/email/infrastructure/jobs/send\_email\_queue.job.ts:16](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/shared/modules/email/infrastructure/jobs/send_email_queue.job.ts#L16) | Cannot verify bullmq#Queue priority |
| 4 | `BULLMQ-008` | [src/shared/modules/email/infrastructure/jobs/send\_email\_queue.job.ts:16](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/shared/modules/email/infrastructure/jobs/send_email_queue.job.ts#L16) | Cannot verify bullmq#Queue repeat |
| 5 | `BULLMQ-016` | [src/shared/modules/email/infrastructure/jobs/send\_email\_queue.job.ts:16](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/shared/modules/email/infrastructure/jobs/send_email_queue.job.ts#L16) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 6 | `BULLMQ-017` | [src/shared/modules/email/infrastructure/jobs/send\_email\_queue.job.ts:16](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/shared/modules/email/infrastructure/jobs/send_email_queue.job.ts#L16) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 7 | `NEST-DI-002` | [src/main.ts:41](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/main.ts#L41) | Unresolved lookup lifetime |
| 8 | `NEST-DI-003` | [src/main.ts:41](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/main.ts#L41) | Unresolved lookup lifetime |
| 9 | `NEST-DI-006` | [src/common/guards/rbac.guard.ts:14](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/common/guards/rbac.guard.ts#L14) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/common/modules/services/env.service.ts:6](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/common/modules/services/env.service.ts#L6) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/modules/auth/application/use\_cases/recovery\_password.use\_case.ts:21](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/application/use_cases/recovery_password.use_case.ts#L21) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/modules/auth/application/use\_cases/sign\_in\_one\_time\_password.use\_case.ts:26](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/application/use_cases/sign_in_one_time_password.use_case.ts#L26) | unavailable value CACHE_MANAGER at src/modules/auth/application/use_cases/sign_in_one_time_password.use_case.ts:26 |
| 13 | `NEST-DI-006` | [src/modules/auth/application/use\_cases/sign\_up\_default.use\_case.ts:16](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/application/use_cases/sign_up_default.use_case.ts#L16) | unavailable value CACHE_MANAGER at src/modules/auth/application/use_cases/sign_up_default.use_case.ts:16 |
| 14 | `NEST-DI-006` | [src/modules/auth/application/use\_cases/sign\_up\_password\_less.use\_case.ts:16](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/application/use_cases/sign_up_password_less.use_case.ts#L16) | unavailable value CACHE_MANAGER at src/modules/auth/application/use_cases/sign_up_password_less.use_case.ts:16 |
| 15 | `NEST-DI-006` | [src/modules/auth/application/use\_cases/verify\_account.use\_case.ts:23](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/application/use_cases/verify_account.use_case.ts#L23) | unavailable value CACHE_MANAGER at src/modules/auth/application/use_cases/verify_account.use_case.ts:23 |
| 16 | `NEST-DI-006` | [src/modules/auth/infrastructure/services/refresh\_token.service.ts:16](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/infrastructure/services/refresh_token.service.ts#L16) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/modules/auth/infrastructure/services/send\_one\_time\_password.service.ts:18](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/infrastructure/services/send_one_time_password.service.ts#L18) | unavailable value CACHE_MANAGER at src/modules/auth/infrastructure/services/send_one_time_password.service.ts:18 |
| 18 | `NEST-DI-006` | [src/modules/auth/interface/guards/jwt\_auth.guard.ts:8](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/interface/guards/jwt_auth.guard.ts#L8) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/modules/auth/shared/helpers/generate\_token.helper.ts:13](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/shared/helpers/generate_token.helper.ts#L13) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/modules/billing/infrastructure/gateway/stripe.gateway.ts:9](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/billing/infrastructure/gateway/stripe.gateway.ts#L9) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/shared/modules/email/infrastructure/jobs/send\_email\_queue.job.ts:10](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/shared/modules/email/infrastructure/jobs/send_email_queue.job.ts#L10) | Unsupported or implicit key |
| 22 | `NEST-DI-009` | [src/common/guards/rbac.guard.ts:14](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/common/guards/rbac.guard.ts#L14) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [src/modules/auth/application/use\_cases/sign\_in\_one\_time\_password.use\_case.ts:26](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/application/use_cases/sign_in_one_time_password.use_case.ts#L26) | unavailable value CACHE_MANAGER at src/modules/auth/application/use_cases/sign_in_one_time_password.use_case.ts:26 |
| 24 | `NEST-DI-009` | [src/modules/auth/application/use\_cases/sign\_up\_default.use\_case.ts:16](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/application/use_cases/sign_up_default.use_case.ts#L16) | unavailable value CACHE_MANAGER at src/modules/auth/application/use_cases/sign_up_default.use_case.ts:16 |
| 25 | `NEST-DI-009` | [src/modules/auth/application/use\_cases/sign\_up\_password\_less.use\_case.ts:16](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/application/use_cases/sign_up_password_less.use_case.ts#L16) | unavailable value CACHE_MANAGER at src/modules/auth/application/use_cases/sign_up_password_less.use_case.ts:16 |
| 26 | `NEST-DI-009` | [src/modules/auth/application/use\_cases/verify\_account.use\_case.ts:23](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/application/use_cases/verify_account.use_case.ts#L23) | unavailable value CACHE_MANAGER at src/modules/auth/application/use_cases/verify_account.use_case.ts:23 |
| 27 | `NEST-DI-009` | [src/modules/auth/infrastructure/services/send\_one\_time\_password.service.ts:18](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/infrastructure/services/send_one_time_password.service.ts#L18) | unavailable value CACHE_MANAGER at src/modules/auth/infrastructure/services/send_one_time_password.service.ts:18 |
| 28 | `NEST-DI-009` | [src/modules/auth/interface/guards/jwt\_auth.guard.ts:8](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/interface/guards/jwt_auth.guard.ts#L8) | Unsupported or implicit key |
| 29 | `NEST-GLOBAL-001` | [src/modules/auth/auth.module.ts:127](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L127) | Unresolved shared registration |
| 30 | `NEST-GLOBAL-002` | [src/modules/auth/auth.module.ts:127](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L127) | Unresolved shared registration |
| 31 | `NEST-GLOBAL-003` | [src/modules/auth/auth.module.ts:127](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L127) | Unresolved shared registration |
| 32 | `NEST-JWT-001` | [src/modules/auth/shared/helpers/generate\_token.helper.ts:65](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/shared/helpers/generate_token.helper.ts#L65) | Unresolved payload or options |
| 33 | `NEST-JWT-001` | [src/modules/auth/shared/helpers/generate\_token.helper.ts:79](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/shared/helpers/generate_token.helper.ts#L79) | Unresolved payload or options |
| 34 | `NEST-JWT-001` | [src/modules/auth/shared/helpers/generate\_token.helper.ts:80](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/shared/helpers/generate_token.helper.ts#L80) | Unresolved payload or options |
| 35 | `NEST-MOD-001` | [src/app.module.ts:20](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L20) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [src/app.module.ts:23](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L23) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [src/app.module.ts:24](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L24) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [src/app.module.ts:30](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L30) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:31](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L31) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:41](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L41) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [src/shared/modules/email/email.module.ts:12](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/shared/modules/email/email.module.ts#L12) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [src/app.module.ts:20](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L20) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [src/app.module.ts:23](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L23) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [src/app.module.ts:24](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L24) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [src/app.module.ts:30](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L30) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:31](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L31) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:41](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L41) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [src/shared/modules/email/email.module.ts:12](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/shared/modules/email/email.module.ts#L12) | Unresolved import marker |
| 49 | `NEST-MOD-003` | [src/app.module.ts:20](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L20) | Unresolved import marker |
| 50 | `NEST-MOD-003` | [src/app.module.ts:23](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L23) | Unresolved import marker |
| 51 | `NEST-MOD-003` | [src/app.module.ts:24](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L24) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [src/app.module.ts:30](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L30) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:31](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L31) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:41](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L41) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [src/shared/modules/email/email.module.ts:12](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/shared/modules/email/email.module.ts#L12) | Unresolved import marker |
| 56 | `NEST-MOD-004` | [src/app.module.ts:20](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L20) | Unresolved collection entry |
| 57 | `NEST-MOD-004` | [src/app.module.ts:23](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L23) | Unresolved collection entry |
| 58 | `NEST-MOD-004` | [src/app.module.ts:24](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L24) | Unresolved collection entry |
| 59 | `NEST-MOD-004` | [src/app.module.ts:30](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L30) | Unresolved collection entry |
| 60 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:31](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L31) | Unresolved collection entry |
| 61 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:41](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L41) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [src/shared/modules/email/email.module.ts:12](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/shared/modules/email/email.module.ts#L12) | Unresolved collection entry |
| 63 | `NEST-MOD-005` | [src/app.module.ts:20](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L20) | Unresolved collection entry |
| 64 | `NEST-MOD-005` | [src/app.module.ts:23](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L23) | Unresolved collection entry |
| 65 | `NEST-MOD-005` | [src/app.module.ts:24](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L24) | Unresolved collection entry |
| 66 | `NEST-MOD-005` | [src/app.module.ts:30](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/app.module.ts#L30) | Unresolved collection entry |
| 67 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:31](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L31) | Unresolved collection entry |
| 68 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:41](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L41) | Unresolved collection entry |
| 69 | `NEST-MOD-005` | [src/shared/modules/email/email.module.ts:12](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/shared/modules/email/email.module.ts#L12) | Unresolved collection entry |
| 70 | `NEST-MOD-008` | [src/modules/auth/auth.module.ts:132](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L132) | Unresolved collection entry |
| 71 | `NEST-MOD-009` | [src/modules/auth/auth.module.ts:132](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/auth.module.ts#L132) | Unresolved local export token |
| 72 | `NEST-PASSPORT-001` | [src/modules/auth/infrastructure/strategies/jwt.strategy.ts:10](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/infrastructure/strategies/jwt.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 73 | `NEST-PASSPORT-001` | [src/modules/auth/infrastructure/strategies/local.strategy.ts:8](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/infrastructure/strategies/local.strategy.ts#L8) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 74 | `NEST-PIPE-002` | [src/main.ts:33](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/main.ts#L33) | Unresolved callable member transform |
| 75 | `NEST-REFLECTOR-001` | [src/common/guards/rbac.guard.ts:20](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/common/guards/rbac.guard.ts#L20) | Unresolved argument of @nestjs/core#Reflector |
| 76 | `NEST-REFLECTOR-001` | [src/modules/auth/interface/guards/jwt\_auth.guard.ts:13](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/auth/interface/guards/jwt_auth.guard.ts#L13) | Unresolved argument of @nestjs/core#Reflector |
| 77 | `STRIPE-002` | [src/modules/billing/infrastructure/gateway/stripe.gateway.ts:21](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/billing/infrastructure/gateway/stripe.gateway.ts#L21) | Unresolved argument of stripe#default |
| 78 | `STRIPE-011` | [src/modules/billing/infrastructure/gateway/stripe.gateway.ts:86](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/billing/infrastructure/gateway/stripe.gateway.ts#L86) | Unresolved argument of stripe#default |
| 79 | `STRIPE-012` | [src/modules/billing/infrastructure/gateway/stripe.gateway.ts:86](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/billing/infrastructure/gateway/stripe.gateway.ts#L86) | Unresolved argument of stripe#default |
| 80 | `STRIPE-013` | [src/modules/billing/infrastructure/gateway/stripe.gateway.ts:86](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/billing/infrastructure/gateway/stripe.gateway.ts#L86) | Unresolved argument of stripe#default |
| 81 | `STRIPE-015` | [src/modules/billing/infrastructure/gateway/stripe.gateway.ts:32](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/billing/infrastructure/gateway/stripe.gateway.ts#L32) | Unresolved argument of stripe#default |
| 82 | `STRIPE-015` | [src/modules/billing/infrastructure/gateway/stripe.gateway.ts:60](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/billing/infrastructure/gateway/stripe.gateway.ts#L60) | Unresolved argument of stripe#default |
| 83 | `STRIPE-018` | [src/modules/billing/infrastructure/gateway/stripe.gateway.ts:32](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/billing/infrastructure/gateway/stripe.gateway.ts#L32) | Cannot verify stripe#default payment_method_types |
| 84 | `STRIPE-018` | [src/modules/billing/infrastructure/gateway/stripe.gateway.ts:60](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/blob/f6e6e8794970538a4f73bcfcc40cec38e19a7969/src/modules/billing/infrastructure/gateway/stripe.gateway.ts#L60) | Cannot verify stripe#default payment_method_types |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.2 | 0 | 705 | 65 | 2 |
| `supertest` | 7.3.1 | 0 | 467 | 0 | 0 |
| `@nestjs/testing` | 12.1.2 | 0 | 21 | 0 | 0 |
| `stripe` | 23.0.0 | 0 | 3 | 8 | 1 |
| `@prisma/client` | 7.10.0 | 0 | 7 | 0 | 0 |
| `nodemailer` | 10.0.13 | 0 | 4 | 0 | 3 |
| `bullmq` | 6.3.11 | 0 | 0 | 6 | 0 |
| `@nestjs/jwt` | 12.0.2 | 0 | 2 | 3 | 0 |
| `@nestjs/bullmq` | 12.0.0 | 0 | 3 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 0 | 0 | 1 |
| `@nestjs/cache-manager` | 12.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.1.2 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.5 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,216** | **84** | **7** |

<details>
<summary>Results by rule (69 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 177 | 13 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 183 | 7 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 3 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 28 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 28 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 28 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 28 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 28 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 103 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 16 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 9 | 1 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 49 | 0 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 21 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 16 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 0 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 2 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 2 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 77 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 236 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 77 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 77 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/cache-manager`, `@nestjs/event-emitter`, `@nestjs/platform-fastify`, `fastify`, `passport`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@casl/ability`, `@fastify/static`, `@fastify/view`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-trace-otlp-grpc`, `@opentelemetry/sdk-node`, `@prisma/adapter-pg`, `@prisma/instrumentation`, `@prometheus-io/client`, `@swc/cli`, `@swc/core`, `@types/jest`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/passport-local`, `@types/supertest`, `bcryptjs`, `cache-manager`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `handlebars`, `jest`, `passport-jwt`, `passport-local`, `prettier`, `prisma`, `reflect-metadata`, `ts-jest`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs.git
cd saas-and-ecommerce-boilerplate-nestjs
git checkout f6e6e8794970538a4f73bcfcc40cec38e19a7969
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
