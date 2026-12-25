# darraghoriordan/nest-backend-libs

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs), "Some helpers for personal projects in nestjs" |
| Commit | [`5c2f06a`](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 190 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 254 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 102 | The code follows the rule |
| Open | 124 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 27 | The rule does not concern this place or the installed version |
| **Total** | **254** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [darraghoriordan__nest-backend-libs.csv](darraghoriordan__nest-backend-libs.csv).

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

- [src/root-app/notfound.interceptor.ts:9](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/notfound.interceptor.ts#L9)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 106 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **124** | |

<details>
<summary>All 124 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [test/integration.spec.ts:224](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/test/integration.spec.ts#L224) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-005` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:187](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L187) | Cannot verify bullmq#Queue debounce |
| 3 | `BULLMQ-005` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:225](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L225) | Cannot verify bullmq#Queue debounce |
| 4 | `BULLMQ-005` | [src/smtp-email-client/email-client.service.ts:57](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/smtp-email-client/email-client.service.ts#L57) | Cannot verify bullmq#Queue debounce |
| 5 | `BULLMQ-005` | [src/stripe-client/services/stripe-webhook-handler.service.ts:44](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/services/stripe-webhook-handler.service.ts#L44) | Cannot verify bullmq#Queue debounce |
| 6 | `BULLMQ-005` | [src/stripe-payments/services/secure-subscription.service.ts:63](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-subscription.service.ts#L63) | Cannot verify bullmq#Queue debounce |
| 7 | `BULLMQ-005` | [src/stripe-payments/services/stripe-payment-event.service.ts:96](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L96) | Cannot verify bullmq#Queue debounce |
| 8 | `BULLMQ-005` | [src/stripe-payments/services/stripe-payment-event.service.ts:195](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L195) | Cannot verify bullmq#Queue debounce |
| 9 | `BULLMQ-006` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:187](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L187) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 10 | `BULLMQ-006` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:225](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L225) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 11 | `BULLMQ-006` | [src/smtp-email-client/email-client.service.ts:57](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/smtp-email-client/email-client.service.ts#L57) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 12 | `BULLMQ-006` | [src/stripe-client/services/stripe-webhook-handler.service.ts:44](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/services/stripe-webhook-handler.service.ts#L44) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 13 | `BULLMQ-006` | [src/stripe-payments/services/secure-subscription.service.ts:63](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-subscription.service.ts#L63) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 14 | `BULLMQ-006` | [src/stripe-payments/services/stripe-payment-event.service.ts:96](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L96) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 15 | `BULLMQ-006` | [src/stripe-payments/services/stripe-payment-event.service.ts:195](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L195) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 16 | `BULLMQ-007` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:187](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L187) | Cannot verify bullmq#Queue priority |
| 17 | `BULLMQ-007` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:225](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L225) | Cannot verify bullmq#Queue priority |
| 18 | `BULLMQ-007` | [src/smtp-email-client/email-client.service.ts:57](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/smtp-email-client/email-client.service.ts#L57) | Cannot verify bullmq#Queue priority |
| 19 | `BULLMQ-007` | [src/stripe-client/services/stripe-webhook-handler.service.ts:44](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/services/stripe-webhook-handler.service.ts#L44) | Cannot verify bullmq#Queue priority |
| 20 | `BULLMQ-007` | [src/stripe-payments/services/secure-subscription.service.ts:63](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-subscription.service.ts#L63) | Cannot verify bullmq#Queue priority |
| 21 | `BULLMQ-007` | [src/stripe-payments/services/stripe-payment-event.service.ts:96](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L96) | Cannot verify bullmq#Queue priority |
| 22 | `BULLMQ-007` | [src/stripe-payments/services/stripe-payment-event.service.ts:195](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L195) | Cannot verify bullmq#Queue priority |
| 23 | `BULLMQ-008` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:187](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L187) | Cannot verify bullmq#Queue repeat |
| 24 | `BULLMQ-008` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:225](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L225) | Cannot verify bullmq#Queue repeat |
| 25 | `BULLMQ-008` | [src/smtp-email-client/email-client.service.ts:57](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/smtp-email-client/email-client.service.ts#L57) | Cannot verify bullmq#Queue repeat |
| 26 | `BULLMQ-008` | [src/stripe-client/services/stripe-webhook-handler.service.ts:44](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/services/stripe-webhook-handler.service.ts#L44) | Cannot verify bullmq#Queue repeat |
| 27 | `BULLMQ-008` | [src/stripe-payments/services/secure-subscription.service.ts:63](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-subscription.service.ts#L63) | Cannot verify bullmq#Queue repeat |
| 28 | `BULLMQ-008` | [src/stripe-payments/services/stripe-payment-event.service.ts:96](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L96) | Cannot verify bullmq#Queue repeat |
| 29 | `BULLMQ-008` | [src/stripe-payments/services/stripe-payment-event.service.ts:195](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L195) | Cannot verify bullmq#Queue repeat |
| 30 | `BULLMQ-016` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:187](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L187) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 31 | `BULLMQ-016` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:225](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L225) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 32 | `BULLMQ-016` | [src/smtp-email-client/email-client.service.ts:57](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/smtp-email-client/email-client.service.ts#L57) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 33 | `BULLMQ-016` | [src/stripe-client/services/stripe-webhook-handler.service.ts:44](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/services/stripe-webhook-handler.service.ts#L44) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 34 | `BULLMQ-016` | [src/stripe-payments/services/secure-subscription.service.ts:63](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-subscription.service.ts#L63) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 35 | `BULLMQ-016` | [src/stripe-payments/services/stripe-payment-event.service.ts:96](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L96) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 36 | `BULLMQ-016` | [src/stripe-payments/services/stripe-payment-event.service.ts:195](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L195) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 37 | `BULLMQ-017` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:187](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L187) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 38 | `BULLMQ-017` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:225](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L225) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 39 | `BULLMQ-017` | [src/smtp-email-client/email-client.service.ts:57](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/smtp-email-client/email-client.service.ts#L57) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 40 | `BULLMQ-017` | [src/stripe-client/services/stripe-webhook-handler.service.ts:44](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/services/stripe-webhook-handler.service.ts#L44) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 41 | `BULLMQ-017` | [src/stripe-payments/services/secure-subscription.service.ts:63](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-subscription.service.ts#L63) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 42 | `BULLMQ-017` | [src/stripe-payments/services/stripe-payment-event.service.ts:96](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L96) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 43 | `BULLMQ-017` | [src/stripe-payments/services/stripe-payment-event.service.ts:195](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L195) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 44 | `HELMET-002` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 45 | `HELMET-005` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 46 | `HELMET-006` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 47 | `HELMET-007` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 48 | `HELMET-008` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 49 | `HELMET-009` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 50 | `HELMET-010` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 51 | `HELMET-011` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 52 | `HELMET-012` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 53 | `HELMET-013` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 54 | `HELMET-014` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 55 | `HELMET-015` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 56 | `HELMET-016` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 57 | `HELMET-017` | [src/root-app/core-app.module.ts:200](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L200) | A condition decides whether helmet#default runs |
| 58 | `NEST-GUARD-001` | [src/invitations/invitation.controller.ts:23](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/invitations/invitation.controller.ts#L23) | Unresolved callable member canActivate |
| 59 | `NEST-GUARD-001` | [src/organisation-memberships/organisation-memberships.controller.ts:20](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-memberships/organisation-memberships.controller.ts#L20) | Unresolved callable member canActivate |
| 60 | `NEST-GUARD-001` | [src/organisation/organisation.controller.ts:19](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation/organisation.controller.ts#L19) | Unresolved callable member canActivate |
| 61 | `NEST-GUARD-001` | [src/stripe-client/controllers/stripe-customer-portal-controller.ts:16](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/controllers/stripe-customer-portal-controller.ts#L16) | Unresolved callable member canActivate |
| 62 | `NEST-HEALTH-005` | [src/health/Health.controller.ts:30](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/health/Health.controller.ts#L30) | Unresolved argument of @nestjs/terminus#FetchHealthIndicator |
| 63 | `NEST-HEALTH-005` | [src/health/Health.controller.ts:35](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/health/Health.controller.ts#L35) | Unresolved argument of @nestjs/terminus#FetchHealthIndicator |
| 64 | `NEST-INT-002` | [src/root-app/core-app.module.ts:222](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L222) | Unproven argument context |
| 65 | `NEST-PASSPORT-001` | [src/authorization/strategies/apikeystrategy.ts:8](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/authorization/strategies/apikeystrategy.ts#L8) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 66 | `NEST-PASSPORT-001` | [src/authorization/strategies/authzstrategy.ts:12](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/authorization/strategies/authzstrategy.ts#L12) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 67 | `NEST-PASSPORT-001` | [src/authorization/strategies/better-auth-apikey.strategy.ts:8](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/authorization/strategies/better-auth-apikey.strategy.ts#L8) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 68 | `NEST-PASSPORT-001` | [src/authorization/strategies/better-auth.strategy.ts:10](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/authorization/strategies/better-auth.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 69 | `NEST-PIPE-002` | [src/root-app/core-app.module.ts:207](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L207) | Unproven argument context |
| 70 | `NEST-REFLECTOR-002` | [src/authorization/guards/ClaimsAuthorisationGuard.ts:21](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/authorization/guards/ClaimsAuthorisationGuard.ts#L21) | Unresolved argument of @nestjs/core#Reflector |
| 71 | `NEST-SERIALIZE-001` | [src/root-app/core-app.module.ts:223](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/root-app/core-app.module.ts#L223) | Unresolved argument of @nestjs/common#ClassSerializerInterceptor |
| 72 | `NODEMAILER-009` | [src/smtp-email-client/EmailTransporterProvider.ts:7](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/smtp-email-client/EmailTransporterProvider.ts#L7) | Cannot verify nodemailer#createTransport secure |
| 73 | `STRIPE-002` | [src/stripe-client/StripeClientProvider.ts:13](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/StripeClientProvider.ts#L13) | Unresolved argument of stripe#default |
| 74 | `STRIPE-002` | [src/stripe-payments/services/secure-stripe-client.provider.ts:11](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-stripe-client.provider.ts#L11) | Unresolved argument of stripe#default |
| 75 | `STRIPE-011` | [src/stripe-client/services/stripe-webhook-handler.service.ts:35](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/services/stripe-webhook-handler.service.ts#L35) | Unresolved argument of stripe#default |
| 76 | `STRIPE-011` | [src/stripe-payments/services/secure-stripe-webhook.service.ts:42](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-stripe-webhook.service.ts#L42) | Unresolved argument of stripe#default |
| 77 | `STRIPE-012` | [src/stripe-client/services/stripe-webhook-handler.service.ts:35](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/services/stripe-webhook-handler.service.ts#L35) | Unresolved argument of stripe#default |
| 78 | `STRIPE-012` | [src/stripe-payments/services/secure-stripe-webhook.service.ts:42](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-stripe-webhook.service.ts#L42) | Unresolved argument of stripe#default |
| 79 | `STRIPE-013` | [src/stripe-client/services/stripe-webhook-handler.service.ts:35](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/services/stripe-webhook-handler.service.ts#L35) | Unresolved argument of stripe#default |
| 80 | `STRIPE-013` | [src/stripe-payments/services/secure-stripe-webhook.service.ts:42](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-stripe-webhook.service.ts#L42) | Unresolved argument of stripe#default |
| 81 | `STRIPE-015` | [src/stripe-client/services/stripe-checkout.service.ts:49](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/services/stripe-checkout.service.ts#L49) | Unresolved argument of stripe#default |
| 82 | `STRIPE-015` | [src/stripe-client/services/stripe-checkout.service.ts:67](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/services/stripe-checkout.service.ts#L67) | Unresolved argument of stripe#default |
| 83 | `STRIPE-015` | [src/stripe-payments/services/secure-stripe-checkout.service.ts:152](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-stripe-checkout.service.ts#L152) | Unresolved argument of stripe#default |
| 84 | `STRIPE-015` | [src/stripe-payments/services/secure-stripe-checkout.service.ts:231](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-stripe-checkout.service.ts#L231) | Unresolved argument of stripe#default |
| 85 | `STRIPE-018` | [src/stripe-client/services/stripe-checkout.service.ts:49](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-client/services/stripe-checkout.service.ts#L49) | Cannot verify stripe#default payment_method_types |
| 86 | `STRIPE-018` | [src/stripe-payments/services/secure-stripe-checkout.service.ts:152](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-stripe-checkout.service.ts#L152) | Cannot verify stripe#default payment_method_types |
| 87 | `TYPEORM-007` | [src/authorization/services/application-user.ts:32](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/authorization/services/application-user.ts#L32) | Cannot verify typeorm#Repository where |
| 88 | `TYPEORM-007` | [src/authorization/services/application-user.ts:50](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/authorization/services/application-user.ts#L50) | Cannot verify typeorm#Repository where |
| 89 | `TYPEORM-007` | [src/invitations/invitation.service.ts:131](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/invitations/invitation.service.ts#L131) | Cannot verify typeorm#Repository where |
| 90 | `TYPEORM-007` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:32](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L32) | Cannot verify typeorm#Repository where |
| 91 | `TYPEORM-007` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:57](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L57) | Cannot verify typeorm#Repository where |
| 92 | `TYPEORM-007` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:77](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L77) | Cannot verify typeorm#Repository where |
| 93 | `TYPEORM-007` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:103](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L103) | Cannot verify typeorm#Repository where |
| 94 | `TYPEORM-007` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:135](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L135) | Cannot verify typeorm#Repository where |
| 95 | `TYPEORM-007` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:142](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L142) | Cannot verify typeorm#Repository where |
| 96 | `TYPEORM-007` | [src/organisation-subscriptions/organisation-subscriptions.service.ts:209](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-subscriptions/organisation-subscriptions.service.ts#L209) | Cannot verify typeorm#Repository where |
| 97 | `TYPEORM-007` | [src/organisation/organisation.service.ts:67](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation/organisation.service.ts#L67) | Cannot verify typeorm#Repository where |
| 98 | `TYPEORM-007` | [src/payment-sessions/payment-session.service.ts:20](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/payment-sessions/payment-session.service.ts#L20) | Cannot verify typeorm#Repository where |
| 99 | `TYPEORM-007` | [src/stripe-payments/services/secure-stripe-checkout.service.ts:68](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-stripe-checkout.service.ts#L68) | Cannot verify typeorm#Repository where |
| 100 | `TYPEORM-007` | [src/stripe-payments/services/secure-stripe-checkout.service.ts:117](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-stripe-checkout.service.ts#L117) | Cannot verify typeorm#Repository where |
| 101 | `TYPEORM-007` | [src/stripe-payments/services/secure-subscription.service.ts:25](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-subscription.service.ts#L25) | Cannot verify typeorm#Repository where |
| 102 | `TYPEORM-007` | [src/stripe-payments/services/secure-subscription.service.ts:38](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/secure-subscription.service.ts#L38) | Cannot verify typeorm#Repository where |
| 103 | `TYPEORM-007` | [src/stripe-payments/services/stripe-payment-event.service.ts:49](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L49) | Cannot verify typeorm#Repository where |
| 104 | `TYPEORM-007` | [src/stripe-payments/services/stripe-payment-event.service.ts:130](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L130) | Cannot verify typeorm#Repository where |
| 105 | `TYPEORM-007` | [src/stripe-payments/services/stripe-payment-event.service.ts:173](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L173) | Cannot verify typeorm#Repository where |
| 106 | `TYPEORM-007` | [src/stripe-payments/services/stripe-payment-fulfillment.service.ts:261](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-fulfillment.service.ts#L261) | Cannot verify typeorm#Repository where |
| 107 | `TYPEORM-007` | [src/stripe-payments/services/stripe-payment-fulfillment.service.ts:354](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-fulfillment.service.ts#L354) | Cannot verify typeorm#Repository where |
| 108 | `TYPEORM-008` | [src/organisation-memberships/organisation-memberships.service.ts:63](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation-memberships/organisation-memberships.service.ts#L63) | Cannot verify typeorm#EntityManager where |
| 109 | `TYPEORM-009` | [src/invitations/invitation.service.ts:325](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/invitations/invitation.service.ts#L325) | Unresolved argument of typeorm#Repository |
| 110 | `TYPEORM-009` | [src/organisation/organisation.service.ts:105](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/organisation/organisation.service.ts#L105) | Unresolved argument of typeorm#Repository |
| 111 | `TYPEORM-009` | [src/stripe-payments/services/stripe-payment-event.service.ts:138](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L138) | Unresolved argument of typeorm#Repository |
| 112 | `TYPEORM-009` | [src/stripe-payments/services/stripe-payment-event.service.ts:151](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L151) | Unresolved argument of typeorm#Repository |
| 113 | `TYPEORM-009` | [src/stripe-payments/services/stripe-payment-event.service.ts:180](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L180) | Unresolved argument of typeorm#Repository |
| 114 | `TYPEORM-009` | [src/stripe-payments/services/stripe-payment-event.service.ts:203](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-event.service.ts#L203) | Unresolved argument of typeorm#Repository |
| 115 | `TYPEORM-009` | [src/stripe-payments/services/stripe-payment-fulfillment.service.ts:182](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-fulfillment.service.ts#L182) | Unresolved argument of typeorm#Repository |
| 116 | `TYPEORM-009` | [src/stripe-payments/services/stripe-payment-fulfillment.service.ts:194](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-fulfillment.service.ts#L194) | Unresolved argument of typeorm#Repository |
| 117 | `TYPEORM-009` | [src/stripe-payments/services/stripe-payment-fulfillment.service.ts:279](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/stripe-payments/services/stripe-payment-fulfillment.service.ts#L279) | Unresolved argument of typeorm#Repository |
| 118 | `TYPEORM-009` | [src/user/user.service.ts:130](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/user/user.service.ts#L130) | Unresolved argument of typeorm#Repository |
| 119 | `TYPEORM-009` | [test/integration.spec.ts:118](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/test/integration.spec.ts#L118) | Unresolved argument of typeorm#DataSource.getRepository |
| 120 | `TYPEORM-009` | [test/integration.spec.ts:179](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/test/integration.spec.ts#L179) | Unresolved argument of typeorm#DataSource.getRepository |
| 121 | `TYPEORM-011` | [test/integration.spec.ts:38](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/test/integration.spec.ts#L38) | Unresolved argument of typeorm#DataSource |
| 122 | `TYPEORM-011` | [test/integration.spec.ts:40](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/test/integration.spec.ts#L40) | Unresolved argument of typeorm#DataSource |
| 123 | `TYPEORM-013` | [src/database-postgres/PostrgresMigrationsHelper.ts:5](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/database-postgres/PostrgresMigrationsHelper.ts#L5) | Unresolved argument of typeorm#DataSource |
| 124 | `TYPEORM-013` | [src/database-sqlite/SqliteMigrationsHelper.ts:6](https://github.com/darraghoriordan/nest-backend-libs/blob/5c2f06abdf896a1463a183dba99f077348a995cb/src/database-sqlite/SqliteMigrationsHelper.ts#L6) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/typeorm` | 12.0.3 | 0 | 32 | 0 | 13 |
| `bullmq` | 6.7.15 | 0 | 1 | 43 | 0 |
| `typeorm` | 1.1.4 | 0 | 3 | 38 | 0 |
| `@nestjs/core` | 12.7.2 | 0 | 21 | 8 | 0 |
| `stripe` | 23.3.0 | 0 | 7 | 14 | 2 |
| `vitest` | 5.1.2 | 0 | 19 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 1 | 14 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 6 | 0 | 8 |
| `nodemailer` | 10.6.7 | 0 | 4 | 1 | 3 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 4 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 1 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 2 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.7.2 | 0 | 1 | 0 | 0 |
| `ioredis` | 6.2.0 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `redis` | 6.4.0 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 1 | 0 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 12.7.2 | 0 | 0 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **102** | **124** | **27** |

<details>
<summary>Results by rule (78 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 7 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 7 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 7 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 7 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 7 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 7 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 1 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 1 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 1 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 1 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 1 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 1 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 1 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 1 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 1 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 1 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 1 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 1 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 1 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 19 | 4 | 0 |
| [`NEST-HEALTH-005`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/http/fetch.health.ts#L134-L138) | 0 | 0 | 2 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 4 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 1 | 0 | 8 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 4 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-SERIALIZE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/serializer/class-serializer.interceptor.ts) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 21 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 8 | 0 | 13 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 2 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 2 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 2 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 2 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 2 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 2 | 0 | 0 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 2 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 2 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 2 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 4 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 2 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 21 | 0 |
| [`TYPEORM-008`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 1 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 1 | 12 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 2 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 9 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 7 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/config`, `@nestjs/microservices`, `pino` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth0/auth0-auth-js`, `@commitlint/cli`, `@commitlint/config-conventional`, `@darraghor/eslint-plugin-nestjs-typed`, `@eslint/js`, `@keyv/redis`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/nodemailer`, `@types/passport`, `@types/passport-jwt`, `@types/yargs`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `cache-manager`, `class-transformer`, `class-validator`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-sonarjs`, `eslint-plugin-unicorn`, `globals`, `husky`, `jwks-rsa`, `keyv`, `knip`, `lint-staged`, `nanoid`, `nestjs-pino`, `passport-headerapikey`, `passport-jwt`, `pino-http`, `pino-pretty`, `prettier`, `reflect-metadata`, `semantic-release`, `ts-loader`, `ts-node`, `tsconfig-paths`, `twitter-api-v2`, `typescript`, `typescript-build`, `typescript-eslint`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/darraghoriordan/nest-backend-libs.git
cd nest-backend-libs
git checkout 5c2f06abdf896a1463a183dba99f077348a995cb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
