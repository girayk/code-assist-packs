# JeffTads2025/Codewear-nestjs-refactor

The scan reported no problems. 133 of the 510 checks stayed open.

| | |
|---|---|
| Project | [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor) |
| Commit | [`3de37f0`](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 99 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 510 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 277 | The code follows the rule |
| Open | 133 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 100 | The rule does not concern this place or the installed version |
| **Total** | **510** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JeffTads2025__Codewear-nestjs-refactor.csv](JeffTads2025__Codewear-nestjs-refactor.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 82 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 20 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 16 | For example, a function builds the configuration. |
| An export or result cannot be read | 12 | Another function builds it. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **133** | |

<details>
<summary>All 133 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-001` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts:43](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts#L43) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-001` | [Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts:19](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts#L19) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `JWT-002` | [Backend-NestJS/apps/service-catalog/src/auth/auth.service.ts:51](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.service.ts#L51) | Unresolved argument of jsonwebtoken#default.sign |
| 4 | `JWT-002` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts:43](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts#L43) | Unresolved argument of jsonwebtoken#default.sign |
| 5 | `JWT-002` | [Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts:19](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts#L19) | Unresolved argument of jsonwebtoken#default.sign |
| 6 | `JWT-003` | [Backend-NestJS/apps/service-catalog/src/auth/auth.service.spec.ts:46](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.service.spec.ts#L46) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `JWT-003` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts:58](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts#L58) | Unresolved argument of jsonwebtoken#default.verify |
| 8 | `JWT-003` | [Backend-NestJS/apps/service-catalog/src/auth/user-auth.guard.ts:39](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/user-auth.guard.ts#L39) | Unresolved argument of jsonwebtoken#default.verify |
| 9 | `JWT-003` | [Backend-NestJS/apps/service-orders/src/auth/admin-order.guard.ts:41](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/auth/admin-order.guard.ts#L41) | Unresolved argument of jsonwebtoken#default.verify |
| 10 | `JWT-003` | [Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.ts:40](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.ts#L40) | Unresolved argument of jsonwebtoken#default.verify |
| 11 | `JWT-004` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts:58](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts#L58) | Unresolved argument of jsonwebtoken#default.verify |
| 12 | `JWT-004` | [Backend-NestJS/apps/service-catalog/src/auth/user-auth.guard.ts:39](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/user-auth.guard.ts#L39) | Unresolved argument of jsonwebtoken#default.verify |
| 13 | `JWT-004` | [Backend-NestJS/apps/service-orders/src/auth/admin-order.guard.ts:41](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/auth/admin-order.guard.ts#L41) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-004` | [Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.ts:40](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.ts#L40) | Unresolved argument of jsonwebtoken#default.verify |
| 15 | `JWT-006` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts:43](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts#L43) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 16 | `JWT-006` | [Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts:19](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts#L19) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 17 | `JWT-007` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts:43](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts#L43) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 18 | `JWT-007` | [Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts:19](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts#L19) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 19 | `JWT-008` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts:43](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts#L43) | Cannot verify jsonwebtoken#default.sign algorithm |
| 20 | `JWT-008` | [Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts:19](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts#L19) | Cannot verify jsonwebtoken#default.sign algorithm |
| 21 | `JWT-011` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts:43](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts#L43) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 22 | `JWT-011` | [Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts:19](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts#L19) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 23 | `JWT-012` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts:43](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts#L43) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 24 | `JWT-012` | [Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts:19](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts#L19) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 25 | `JWT-015` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts:43](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.spec.ts#L43) | Cannot verify jsonwebtoken#default.sign header |
| 26 | `JWT-015` | [Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts:19](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/auth/order-auth.guard.spec.ts#L19) | Cannot verify jsonwebtoken#default.sign header |
| 27 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/auth/admin-audit.controller.ts:27](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/admin-audit.controller.ts#L27) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/auth/admin-users.controller.ts:18](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/admin-users.controller.ts#L18) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/auth/auth.service.ts:18](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.service.ts#L18) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/auth/avatar-upload.controller.ts:37](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/avatar-upload.controller.ts#L37) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts:42](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts#L42) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts:42](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts#L42) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/auth/roles.guard.ts:14](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/roles.guard.ts#L14) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/auth/roles.guard.ts:14](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/roles.guard.ts#L14) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/auth/user-auth.guard.ts:23](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/user-auth.guard.ts#L23) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/auth/user-profile.controller.ts:19](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/user-profile.controller.ts#L19) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts:19](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts#L19) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts:20](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts#L20) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts:21](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts#L21) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts:22](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts#L22) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts:23](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts#L23) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/products/products.service.ts:27](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.service.ts#L27) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/products/products.service.ts:28](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.service.ts#L28) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/products/products.service.ts:29](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.service.ts#L29) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [Backend-NestJS/apps/service-catalog/src/products/products.service.ts:30](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.service.ts#L30) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [Backend-NestJS/apps/service-orders/src/orders/admin-orders.controller.ts:36](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/orders/admin-orders.controller.ts#L36) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [Backend-NestJS/apps/service-orders/src/orders/admin-orders.controller.ts:37](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/orders/admin-orders.controller.ts#L37) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [Backend-NestJS/apps/service-orders/src/service-orders.service.ts:27](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.service.ts#L27) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [Backend-NestJS/apps/service-orders/src/service-orders.service.ts:28](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.service.ts#L28) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [Backend-NestJS/apps/service-orders/src/service-orders.service.ts:29](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.service.ts#L29) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [Backend-NestJS/apps/service-orders/src/service-orders.service.ts:30](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.service.ts#L30) | Unsupported or implicit key |
| 52 | `NEST-DI-009` | [Backend-NestJS/apps/service-catalog/src/auth/admin-users.controller.ts:18](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/admin-users.controller.ts#L18) | Unsupported or implicit key |
| 53 | `NEST-DI-009` | [Backend-NestJS/apps/service-catalog/src/auth/auth.service.ts:18](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.service.ts#L18) | Unsupported or implicit key |
| 54 | `NEST-DI-009` | [Backend-NestJS/apps/service-catalog/src/auth/avatar-upload.controller.ts:37](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/avatar-upload.controller.ts#L37) | Unsupported or implicit key |
| 55 | `NEST-DI-009` | [Backend-NestJS/apps/service-catalog/src/auth/user-auth.guard.ts:23](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/user-auth.guard.ts#L23) | Unsupported or implicit key |
| 56 | `NEST-DI-009` | [Backend-NestJS/apps/service-catalog/src/auth/user-profile.controller.ts:19](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/user-profile.controller.ts#L19) | Unsupported or implicit key |
| 57 | `NEST-DI-009` | [Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts:19](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts#L19) | Unsupported or implicit key |
| 58 | `NEST-DI-009` | [Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts:20](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts#L20) | Unsupported or implicit key |
| 59 | `NEST-DI-009` | [Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts:21](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts#L21) | Unsupported or implicit key |
| 60 | `NEST-DI-009` | [Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts:22](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.service.ts#L22) | Unsupported or implicit key |
| 61 | `NEST-DI-009` | [Backend-NestJS/apps/service-catalog/src/products/products.service.ts:27](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.service.ts#L27) | Unsupported or implicit key |
| 62 | `NEST-DI-009` | [Backend-NestJS/apps/service-catalog/src/products/products.service.ts:28](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.service.ts#L28) | Unsupported or implicit key |
| 63 | `NEST-DI-009` | [Backend-NestJS/apps/service-catalog/src/products/products.service.ts:29](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.service.ts#L29) | Unsupported or implicit key |
| 64 | `NEST-DI-009` | [Backend-NestJS/apps/service-orders/src/orders/admin-orders.controller.ts:37](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/orders/admin-orders.controller.ts#L37) | Unsupported or implicit key |
| 65 | `NEST-DI-009` | [Backend-NestJS/apps/service-orders/src/service-orders.service.ts:27](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.service.ts#L27) | Unsupported or implicit key |
| 66 | `NEST-DI-009` | [Backend-NestJS/apps/service-orders/src/service-orders.service.ts:28](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.service.ts#L28) | Unsupported or implicit key |
| 67 | `NEST-DI-009` | [Backend-NestJS/apps/service-orders/src/service-orders.service.ts:29](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.service.ts#L29) | Unsupported or implicit key |
| 68 | `NEST-INT-001` | [Backend-NestJS/apps/service-catalog/src/auth/avatar-upload.controller.ts:40](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/avatar-upload.controller.ts#L40) | Unresolved callable member intercept |
| 69 | `NEST-MOD-001` | [Backend-NestJS/apps/service-catalog/src/app.module.ts:17](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/app.module.ts#L17) | Unresolved import marker |
| 70 | `NEST-MOD-001` | [Backend-NestJS/apps/service-catalog/src/auth/auth.module.ts:15](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.module.ts#L15) | Unresolved import marker |
| 71 | `NEST-MOD-001` | [Backend-NestJS/apps/service-catalog/src/internal/internal.module.ts:14](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.module.ts#L14) | Unresolved import marker |
| 72 | `NEST-MOD-001` | [Backend-NestJS/apps/service-catalog/src/products/products.module.ts:12](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.module.ts#L12) | Unresolved import marker |
| 73 | `NEST-MOD-001` | [Backend-NestJS/apps/service-orders/src/service-orders.module.ts:18](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.module.ts#L18) | Unresolved import marker |
| 74 | `NEST-MOD-001` | [Backend-NestJS/apps/service-orders/src/service-orders.module.ts:30](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.module.ts#L30) | Unresolved import marker |
| 75 | `NEST-MOD-002` | [Backend-NestJS/apps/service-catalog/src/app.module.ts:17](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/app.module.ts#L17) | Unresolved import marker |
| 76 | `NEST-MOD-002` | [Backend-NestJS/apps/service-catalog/src/auth/auth.module.ts:15](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.module.ts#L15) | Unresolved import marker |
| 77 | `NEST-MOD-002` | [Backend-NestJS/apps/service-catalog/src/internal/internal.module.ts:14](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.module.ts#L14) | Unresolved import marker |
| 78 | `NEST-MOD-002` | [Backend-NestJS/apps/service-catalog/src/products/products.module.ts:12](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.module.ts#L12) | Unresolved import marker |
| 79 | `NEST-MOD-002` | [Backend-NestJS/apps/service-orders/src/service-orders.module.ts:18](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.module.ts#L18) | Unresolved import marker |
| 80 | `NEST-MOD-002` | [Backend-NestJS/apps/service-orders/src/service-orders.module.ts:30](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.module.ts#L30) | Unresolved import marker |
| 81 | `NEST-MOD-003` | [Backend-NestJS/apps/service-catalog/src/app.module.ts:17](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/app.module.ts#L17) | Unresolved import marker |
| 82 | `NEST-MOD-003` | [Backend-NestJS/apps/service-catalog/src/auth/auth.module.ts:15](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.module.ts#L15) | Unresolved import marker |
| 83 | `NEST-MOD-003` | [Backend-NestJS/apps/service-catalog/src/internal/internal.module.ts:14](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.module.ts#L14) | Unresolved import marker |
| 84 | `NEST-MOD-003` | [Backend-NestJS/apps/service-catalog/src/products/products.module.ts:12](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.module.ts#L12) | Unresolved import marker |
| 85 | `NEST-MOD-003` | [Backend-NestJS/apps/service-orders/src/service-orders.module.ts:18](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.module.ts#L18) | Unresolved import marker |
| 86 | `NEST-MOD-003` | [Backend-NestJS/apps/service-orders/src/service-orders.module.ts:30](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.module.ts#L30) | Unresolved import marker |
| 87 | `NEST-MOD-004` | [Backend-NestJS/apps/service-catalog/src/app.module.ts:17](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/app.module.ts#L17) | Unresolved collection entry |
| 88 | `NEST-MOD-004` | [Backend-NestJS/apps/service-catalog/src/auth/auth.module.ts:15](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.module.ts#L15) | Unresolved collection entry |
| 89 | `NEST-MOD-004` | [Backend-NestJS/apps/service-catalog/src/internal/internal.module.ts:14](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.module.ts#L14) | Unresolved collection entry |
| 90 | `NEST-MOD-004` | [Backend-NestJS/apps/service-catalog/src/products/products.module.ts:12](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.module.ts#L12) | Unresolved collection entry |
| 91 | `NEST-MOD-004` | [Backend-NestJS/apps/service-orders/src/service-orders.module.ts:18](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.module.ts#L18) | Unresolved collection entry |
| 92 | `NEST-MOD-004` | [Backend-NestJS/apps/service-orders/src/service-orders.module.ts:30](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.module.ts#L30) | Unresolved collection entry |
| 93 | `NEST-MOD-005` | [Backend-NestJS/apps/service-catalog/src/app.module.ts:17](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/app.module.ts#L17) | Unresolved collection entry |
| 94 | `NEST-MOD-005` | [Backend-NestJS/apps/service-catalog/src/auth/auth.module.ts:15](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.module.ts#L15) | Unresolved collection entry |
| 95 | `NEST-MOD-005` | [Backend-NestJS/apps/service-catalog/src/internal/internal.module.ts:14](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.module.ts#L14) | Unresolved collection entry |
| 96 | `NEST-MOD-005` | [Backend-NestJS/apps/service-catalog/src/products/products.module.ts:12](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.module.ts#L12) | Unresolved collection entry |
| 97 | `NEST-MOD-005` | [Backend-NestJS/apps/service-orders/src/service-orders.module.ts:18](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.module.ts#L18) | Unresolved collection entry |
| 98 | `NEST-MOD-005` | [Backend-NestJS/apps/service-orders/src/service-orders.module.ts:30](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/service-orders.module.ts#L30) | Unresolved collection entry |
| 99 | `NEST-PIPE-001` | [Backend-NestJS/apps/service-catalog/src/internal/internal.controller.ts:42](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.controller.ts#L42) | Unresolved callable member transform |
| 100 | `NEST-PIPE-001` | [Backend-NestJS/apps/service-catalog/src/internal/internal.controller.ts:48](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.controller.ts#L48) | Unresolved callable member transform |
| 101 | `NEST-REFLECTOR-001` | [Backend-NestJS/apps/service-catalog/src/auth/roles.guard.ts:17](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/roles.guard.ts#L17) | Unresolved argument of @nestjs/core#Reflector |
| 102 | `NEST-RESP-001` | [Backend-NestJS/apps/service-catalog/src/app.controller.ts:8](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/app.controller.ts#L8) | Unresolved application route settings |
| 103 | `NEST-RESP-001` | [Backend-NestJS/apps/service-catalog/src/auth/auth.controller.ts:9](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.controller.ts#L9) | Unresolved application route settings |
| 104 | `NEST-RESP-001` | [Backend-NestJS/apps/service-catalog/src/products/products.controller.ts:29](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.controller.ts#L29) | Unresolved application route settings |
| 105 | `NEST-RESP-001` | [Backend-NestJS/apps/service-catalog/src/products/products.controller.ts:37](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.controller.ts#L37) | Unresolved application route settings |
| 106 | `NEST-RESP-002` | [Backend-NestJS/apps/service-catalog/src/app.controller.ts:8](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/app.controller.ts#L8) | Unresolved application route settings |
| 107 | `NEST-RESP-002` | [Backend-NestJS/apps/service-catalog/src/auth/auth.controller.ts:9](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.controller.ts#L9) | Unresolved application route settings |
| 108 | `NEST-RESP-002` | [Backend-NestJS/apps/service-catalog/src/products/products.controller.ts:29](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.controller.ts#L29) | Unresolved application route settings |
| 109 | `NEST-RESP-002` | [Backend-NestJS/apps/service-catalog/src/products/products.controller.ts:37](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.controller.ts#L37) | Unresolved application route settings |
| 110 | `NEST-ROUTE-001` | [Backend-NestJS/apps/service-catalog/src/app.controller.ts:8](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/app.controller.ts#L8) | Unresolved application route settings |
| 111 | `NEST-ROUTE-001` | [Backend-NestJS/apps/service-catalog/src/auth/auth.controller.ts:9](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.controller.ts#L9) | Unresolved application route settings |
| 112 | `NEST-ROUTE-001` | [Backend-NestJS/apps/service-catalog/src/products/products.controller.ts:29](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.controller.ts#L29) | Unresolved application route settings |
| 113 | `NEST-ROUTE-001` | [Backend-NestJS/apps/service-catalog/src/products/products.controller.ts:37](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.controller.ts#L37) | Unresolved application route settings |
| 114 | `NEST-ROUTE-002` | [Backend-NestJS/apps/service-catalog/src/app.controller.ts:8](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/app.controller.ts#L8) | Unresolved application route settings |
| 115 | `NEST-ROUTE-002` | [Backend-NestJS/apps/service-catalog/src/auth/auth.controller.ts:9](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/auth.controller.ts#L9) | Unresolved application route settings |
| 116 | `NEST-ROUTE-002` | [Backend-NestJS/apps/service-catalog/src/products/products.controller.ts:29](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.controller.ts#L29) | Unresolved application route settings |
| 117 | `NEST-ROUTE-002` | [Backend-NestJS/apps/service-catalog/src/products/products.controller.ts:37](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.controller.ts#L37) | Unresolved application route settings |
| 118 | `NEST-TEST-001` | [Backend-NestJS/apps/service-catalog/src/app.controller.spec.ts:15](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/app.controller.spec.ts#L15) | Unresolved lookup lifetime |
| 119 | `NEST-TEST-001` | [Backend-NestJS/apps/service-catalog/src/app.controller.spec.ts:15](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/app.controller.spec.ts#L15) | Unresolved lookup lifetime |
| 120 | `NEST-VALIDATE-002` | [Backend-NestJS/apps/service-catalog/src/internal/internal.controller.ts:42](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.controller.ts#L42) | Unresolved argument of @nestjs/common#ValidationPipe |
| 121 | `NEST-VALIDATE-002` | [Backend-NestJS/apps/service-catalog/src/internal/internal.controller.ts:48](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/internal/internal.controller.ts#L48) | Unresolved argument of @nestjs/common#ValidationPipe |
| 122 | `SEQUELIZE-002` | [Backend-NestJS/apps/service-catalog/src/auth/admin-audit.controller.ts:37](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/admin-audit.controller.ts#L37) | Unresolved argument of sequelize#Sequelize |
| 123 | `SEQUELIZE-002` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts:74](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts#L74) | Unresolved argument of sequelize#Sequelize |
| 124 | `SEQUELIZE-002` | [Backend-NestJS/apps/service-catalog/src/products/products.service.ts:281](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.service.ts#L281) | Unresolved argument of sequelize#Sequelize |
| 125 | `SEQUELIZE-002` | [Backend-NestJS/apps/service-orders/src/orders/admin-orders.controller.ts:53](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/orders/admin-orders.controller.ts#L53) | Unresolved argument of sequelize#Sequelize |
| 126 | `SEQUELIZE-007` | [Backend-NestJS/apps/service-catalog/src/auth/admin-audit.controller.ts:37](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/admin-audit.controller.ts#L37) | Cannot verify sequelize#Sequelize bind |
| 127 | `SEQUELIZE-007` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts:74](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts#L74) | Cannot verify sequelize#Sequelize bind |
| 128 | `SEQUELIZE-007` | [Backend-NestJS/apps/service-catalog/src/products/products.service.ts:281](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.service.ts#L281) | Cannot verify sequelize#Sequelize bind |
| 129 | `SEQUELIZE-007` | [Backend-NestJS/apps/service-orders/src/orders/admin-orders.controller.ts:53](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/orders/admin-orders.controller.ts#L53) | Cannot verify sequelize#Sequelize bind |
| 130 | `SEQUELIZE-008` | [Backend-NestJS/apps/service-catalog/src/auth/admin-audit.controller.ts:37](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/admin-audit.controller.ts#L37) | Cannot verify sequelize#Sequelize replacements |
| 131 | `SEQUELIZE-008` | [Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts:74](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/auth/jwt-auth.guard.ts#L74) | Cannot verify sequelize#Sequelize replacements |
| 132 | `SEQUELIZE-008` | [Backend-NestJS/apps/service-catalog/src/products/products.service.ts:281](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-catalog/src/products/products.service.ts#L281) | Cannot verify sequelize#Sequelize replacements |
| 133 | `SEQUELIZE-008` | [Backend-NestJS/apps/service-orders/src/orders/admin-orders.controller.ts:53](https://github.com/JeffTads2025/Codewear-nestjs-refactor/blob/3de37f020b64e2fa2f7abe95b89955ca4fd921b3/Backend-NestJS/apps/service-orders/src/orders/admin-orders.controller.ts#L53) | Cannot verify sequelize#Sequelize replacements |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.2 | 0 | 120 | 93 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 13 | 26 | 25 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 52 |
| `react` | 19.1.0 | 0 | 45 | 0 | 0 |
| `@nestjs/sequelize` | 12.0.1 | 0 | 32 | 0 | 0 |
| `axios` | 1.19.0 | 0 | 27 | 0 | 1 |
| `redis` | 6.4.0 | 0 | 12 | 0 | 12 |
| `supertest` | 7.3.2 | 0 | 23 | 0 | 0 |
| `sequelize` | 6.37.8 | 0 | 0 | 12 | 10 |
| `@nestjs/testing` | 12.6.2 | 0 | 4 | 2 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `mysql2` | 3.24.6 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **277** | **133** | **100** |

<details>
<summary>Results by rule (68 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 25 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 2 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 3 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 5 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 1 | 4 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 2 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 2 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 2 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 5 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 5 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 2 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 2 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 5 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 5 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 2 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 5 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 5 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 12 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 14 | 25 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 23 | 16 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 14 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 5 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 17 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 12 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 2 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 4 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 4 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 4 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 4 | 0 |
| [`NEST-SEQUELIZE-002`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/common/sequelize.utils.ts#L20-L28) | 0 | 16 | 0 | 0 |
| [`NEST-SEQUELIZE-003`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/sequelize.module.ts#L24-L35) | 0 | 16 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 9 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 29 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 3 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 3 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 3 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 3 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 3 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 9 | 0 | 0 |
| [`SEQUELIZE-002`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619) | 0 | 0 | 4 | 0 |
| [`SEQUELIZE-003`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L535-L540) | 0 | 0 | 0 | 4 |
| [`SEQUELIZE-004`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1178-L1189) | 0 | 0 | 0 | 6 |
| [`SEQUELIZE-007`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609) | 0 | 0 | 4 | 0 |
| [`SEQUELIZE-008`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591) | 0 | 0 | 4 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 11 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 6 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 39 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 11 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `mysql2`, `react-dom`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@expo/metro-runtime`, `@expo/vector-icons`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@react-native-async-storage/async-storage`, `@react-navigation/bottom-tabs`, `@react-navigation/material-top-tabs`, `@react-navigation/native`, `@react-navigation/native-stack`, `@rspack/core`, `@types/bcrypt`, `@types/express`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/react`, `@types/react-native-vector-icons`, `@types/styled-components-react-native`, `@types/supertest`, `@vitest/coverage-v8`, `bcrypt`, `class-transformer`, `class-validator`, `expo`, `expo-constants`, `expo-image-picker`, `expo-status-bar`, `file-type`, `fork-ts-checker-webpack-plugin`, `oxlint`, `oxlint-tsgolint`, `prettier`, `react-native`, `react-native-gesture-handler`, `react-native-pager-view`, `react-native-safe-area-context`, `react-native-screens`, `react-native-tab-view`, `react-native-toast-message`, `react-native-vector-icons`, `react-native-web`, `reflect-metadata`, `sequelize-typescript`, `source-map-support`, `styled-components`, `tsconfig-paths-webpack-plugin`, `typescript`, `vite-tsconfig-paths`, `webpack-node-externals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JeffTads2025/Codewear-nestjs-refactor.git
cd Codewear-nestjs-refactor
git checkout 3de37f020b64e2fa2f7abe95b89955ca4fd921b3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
