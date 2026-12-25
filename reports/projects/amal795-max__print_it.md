# amal795-max/print_it

The scan reported no problems. 267 of the 1,394 checks stayed open.

| | |
|---|---|
| Project | [amal795-max/print_it](https://github.com/amal795-max/print_it) |
| Commit | [`acc28ae`](https://github.com/amal795-max/print_it/tree/acc28ae93db047ea8cff039ad41bc8d3e749ac58) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 265 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,394 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 963 | The code follows the rule |
| Open | 267 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 164 | The rule does not concern this place or the installed version |
| **Total** | **1,394** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [amal795-max__print_it.csv](amal795-max__print_it.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 121 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 96 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 47 | Another function builds it. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **267** | |

<details>
<summary>All 267 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/storage/s3-bucket.ts:33](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/storage/s3-bucket.ts#L33) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/storage/s3-bucket.ts:55](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/storage/s3-bucket.ts#L55) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/storage/s3-bucket.ts:81](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/storage/s3-bucket.ts#L81) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-005` | [src/storage/s3-bucket.ts:33](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/storage/s3-bucket.ts#L33) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 5 | `AWS-S3-005` | [src/storage/s3-bucket.ts:55](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/storage/s3-bucket.ts#L55) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 6 | `AWS-S3-005` | [src/storage/s3-bucket.ts:81](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/storage/s3-bucket.ts#L81) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 7 | `NEST-DI-002` | [src/main.ts:13](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/main.ts#L13) | Unresolved lookup lifetime |
| 8 | `NEST-DI-003` | [src/main.ts:13](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/main.ts#L13) | Unresolved lookup lifetime |
| 9 | `NEST-DI-006` | [src/admin-analytics/admin-analytics-cache.service.ts:25](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/admin-analytics/admin-analytics-cache.service.ts#L25) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/admin-analytics/admin-analytics.service.ts:87](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/admin-analytics/admin-analytics.service.ts#L87) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/authentication/account-passwords.service.ts:38](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/account-passwords.service.ts#L38) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/authentication/account-passwords.service.ts:39](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/account-passwords.service.ts#L39) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/authentication/otp/otp-mail-delivery.service.ts:25](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/otp/otp-mail-delivery.service.ts#L25) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/authentication/otp/otp-mail-delivery.service.ts:26](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/otp/otp-mail-delivery.service.ts#L26) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/catalog/categories/categories.service.ts:18](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/categories/categories.service.ts#L18) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/catalog/favorites/favorites.service.ts:12](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/favorites/favorites.service.ts#L12) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/custom-requests/custom-request-messages.service.ts:46](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-request-messages.service.ts#L46) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/custom-requests/custom-request-messages.service.ts:48](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-request-messages.service.ts#L48) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/custom-requests/custom-request-messages.service.ts:50](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-request-messages.service.ts#L50) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/custom-requests/custom-requests.service.ts:91](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-requests.service.ts#L91) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/custom-requests/custom-requests.service.ts:93](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-requests.service.ts#L93) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/custom-requests/custom-requests.service.ts:95](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-requests.service.ts#L95) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/notifications/notification-writer.ts:99](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notification-writer.ts#L99) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/notifications/notifications.service.ts:24](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notifications.service.ts#L24) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/orders/orders.service.ts:43](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.service.ts#L43) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/orders/orders.service.ts:44](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.service.ts#L44) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/orders/orders.service.ts:46](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.service.ts#L46) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/payments/payment-attempts.service.ts:32](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/payments/payment-attempts.service.ts#L32) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/payments/payment-attempts.service.ts:33](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/payments/payment-attempts.service.ts#L33) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/payments/payment-attempts.service.ts:34](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/payments/payment-attempts.service.ts#L34) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/payments/payment-attempts.service.ts:35](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/payments/payment-attempts.service.ts#L35) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/product-images/product-images.service.ts:29](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-images/product-images.service.ts#L29) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/product-images/product-images.service.ts:31](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-images/product-images.service.ts#L31) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/product-variants/product-variants.service.ts:30](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-variants/product-variants.service.ts#L30) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/product-variants/product-variants.service.ts:32](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-variants/product-variants.service.ts#L32) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/products/products.service.ts:34](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.service.ts#L34) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/products/products.service.ts:36](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.service.ts#L36) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/quotes/quote-expiry.sweep.ts:22](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quote-expiry.sweep.ts#L22) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/quotes/quote-expiry.sweep.ts:23](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quote-expiry.sweep.ts#L23) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/quotes/quotes.service.ts:26](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.service.ts#L26) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/quotes/quotes.service.ts:27](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.service.ts#L27) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [src/realtime/realtime.server.ts:82](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/realtime/realtime.server.ts#L82) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/realtime/realtime.server.ts:84](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/realtime/realtime.server.ts#L84) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/storage/storage.module.ts:13](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/storage/storage.module.ts#L13) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [src/users/users.service.ts:33](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/users/users.service.ts#L33) | Unsupported or implicit key |
| 46 | `NEST-DI-009` | [src/custom-requests/custom-request-messages.service.ts:46](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-request-messages.service.ts#L46) | Unsupported or implicit key |
| 47 | `NEST-DI-009` | [src/custom-requests/custom-request-messages.service.ts:48](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-request-messages.service.ts#L48) | Unsupported or implicit key |
| 48 | `NEST-DI-009` | [src/custom-requests/custom-requests.service.ts:91](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-requests.service.ts#L91) | Unsupported or implicit key |
| 49 | `NEST-DI-009` | [src/custom-requests/custom-requests.service.ts:93](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-requests.service.ts#L93) | Unsupported or implicit key |
| 50 | `NEST-DI-009` | [src/notifications/notifications.service.ts:24](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notifications.service.ts#L24) | Unsupported or implicit key |
| 51 | `NEST-DI-009` | [src/orders/orders.service.ts:44](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.service.ts#L44) | Unsupported or implicit key |
| 52 | `NEST-DI-009` | [src/orders/orders.service.ts:46](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.service.ts#L46) | Unsupported or implicit key |
| 53 | `NEST-DI-009` | [src/payments/payment-attempts.service.ts:34](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/payments/payment-attempts.service.ts#L34) | Unsupported or implicit key |
| 54 | `NEST-DI-009` | [src/payments/payment-attempts.service.ts:35](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/payments/payment-attempts.service.ts#L35) | Unsupported or implicit key |
| 55 | `NEST-GLOBAL-001` | [src/app.module.ts:67](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L67) | Unresolved shared registration |
| 56 | `NEST-GLOBAL-001` | [src/app.module.ts:71](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L71) | Unresolved shared token |
| 57 | `NEST-GLOBAL-002` | [src/app.module.ts:67](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L67) | Unresolved shared registration |
| 58 | `NEST-GLOBAL-002` | [src/app.module.ts:71](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L71) | Unresolved shared token |
| 59 | `NEST-GLOBAL-003` | [src/app.module.ts:67](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L67) | Unresolved shared registration |
| 60 | `NEST-GLOBAL-003` | [src/app.module.ts:71](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L71) | Unresolved shared token |
| 61 | `NEST-INT-001` | [src/custom-requests/custom-requests.controller.ts:98](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-requests.controller.ts#L98) | Unresolved callable member intercept |
| 62 | `NEST-INT-001` | [src/custom-requests/custom-requests.controller.ts:152](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-requests.controller.ts#L152) | Unresolved callable member intercept |
| 63 | `NEST-INT-001` | [src/product-images/product-images.controller.ts:60](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-images/product-images.controller.ts#L60) | Unresolved callable member intercept |
| 64 | `NEST-MOD-001` | [src/app.module.ts:28](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L28) | Unresolved import marker |
| 65 | `NEST-MOD-001` | [src/app.module.ts:33](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L33) | Unresolved import marker |
| 66 | `NEST-MOD-001` | [src/app.module.ts:40](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L40) | Unresolved import marker |
| 67 | `NEST-MOD-001` | [src/app.module.ts:45](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L45) | Unresolved import marker |
| 68 | `NEST-MOD-001` | [src/app.module.ts:46](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L46) | Unresolved import marker |
| 69 | `NEST-MOD-001` | [src/app.module.ts:64](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L64) | Unresolved import marker |
| 70 | `NEST-MOD-001` | [src/authentication/authentication.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/authentication.module.ts#L14) | Unresolved import marker |
| 71 | `NEST-MOD-001` | [src/catalog/categories/categories.module.ts:12](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/categories/categories.module.ts#L12) | Unresolved import marker |
| 72 | `NEST-MOD-001` | [src/catalog/favorites/favorites.module.ts:12](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/favorites/favorites.module.ts#L12) | Unresolved import marker |
| 73 | `NEST-MOD-001` | [src/custom-requests/custom-requests.module.ts:28](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-requests.module.ts#L28) | Unresolved import marker |
| 74 | `NEST-MOD-001` | [src/notifications/notifications.module.ts:13](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notifications.module.ts#L13) | Unresolved import marker |
| 75 | `NEST-MOD-001` | [src/notifications/notifications.module.ts:16](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notifications.module.ts#L16) | Unresolved import marker |
| 76 | `NEST-MOD-001` | [src/orders/orders.module.ts:17](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.module.ts#L17) | Unresolved import marker |
| 77 | `NEST-MOD-001` | [src/orders/orders.module.ts:18](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.module.ts#L18) | Unresolved import marker |
| 78 | `NEST-MOD-001` | [src/payments/payments.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/payments/payments.module.ts#L14) | Unresolved import marker |
| 79 | `NEST-MOD-001` | [src/product-images/product-images.module.ts:20](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-images/product-images.module.ts#L20) | Unresolved import marker |
| 80 | `NEST-MOD-001` | [src/product-variants/product-variants.module.ts:11](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-variants/product-variants.module.ts#L11) | Unresolved import marker |
| 81 | `NEST-MOD-001` | [src/products/products.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.module.ts#L14) | Unresolved import marker |
| 82 | `NEST-MOD-001` | [src/quotes/quotes.module.ts:16](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.module.ts#L16) | Unresolved import marker |
| 83 | `NEST-MOD-001` | [src/quotes/quotes.module.ts:19](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.module.ts#L19) | Unresolved import marker |
| 84 | `NEST-MOD-001` | [src/realtime/realtime.module.ts:8](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/realtime/realtime.module.ts#L8) | Unresolved import marker |
| 85 | `NEST-MOD-001` | [src/storage/storage.module.ts:85](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/storage/storage.module.ts#L85) | Unresolved import marker |
| 86 | `NEST-MOD-001` | [src/users/users.module.ts:7](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/users/users.module.ts#L7) | Unresolved import marker |
| 87 | `NEST-MOD-002` | [src/app.module.ts:28](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L28) | Unresolved import marker |
| 88 | `NEST-MOD-002` | [src/app.module.ts:33](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L33) | Unresolved import marker |
| 89 | `NEST-MOD-002` | [src/app.module.ts:40](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L40) | Unresolved import marker |
| 90 | `NEST-MOD-002` | [src/app.module.ts:45](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L45) | Unresolved import marker |
| 91 | `NEST-MOD-002` | [src/app.module.ts:46](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L46) | Unresolved import marker |
| 92 | `NEST-MOD-002` | [src/app.module.ts:64](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L64) | Unresolved import marker |
| 93 | `NEST-MOD-002` | [src/authentication/authentication.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/authentication.module.ts#L14) | Unresolved import marker |
| 94 | `NEST-MOD-002` | [src/catalog/categories/categories.module.ts:12](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/categories/categories.module.ts#L12) | Unresolved import marker |
| 95 | `NEST-MOD-002` | [src/catalog/favorites/favorites.module.ts:12](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/favorites/favorites.module.ts#L12) | Unresolved import marker |
| 96 | `NEST-MOD-002` | [src/custom-requests/custom-requests.module.ts:28](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-requests.module.ts#L28) | Unresolved import marker |
| 97 | `NEST-MOD-002` | [src/notifications/notifications.module.ts:13](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notifications.module.ts#L13) | Unresolved import marker |
| 98 | `NEST-MOD-002` | [src/notifications/notifications.module.ts:16](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notifications.module.ts#L16) | Unresolved import marker |
| 99 | `NEST-MOD-002` | [src/orders/orders.module.ts:17](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.module.ts#L17) | Unresolved import marker |
| 100 | `NEST-MOD-002` | [src/orders/orders.module.ts:18](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.module.ts#L18) | Unresolved import marker |
| 101 | `NEST-MOD-002` | [src/payments/payments.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/payments/payments.module.ts#L14) | Unresolved import marker |
| 102 | `NEST-MOD-002` | [src/product-images/product-images.module.ts:20](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-images/product-images.module.ts#L20) | Unresolved import marker |
| 103 | `NEST-MOD-002` | [src/product-variants/product-variants.module.ts:11](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-variants/product-variants.module.ts#L11) | Unresolved import marker |
| 104 | `NEST-MOD-002` | [src/products/products.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.module.ts#L14) | Unresolved import marker |
| 105 | `NEST-MOD-002` | [src/quotes/quotes.module.ts:16](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.module.ts#L16) | Unresolved import marker |
| 106 | `NEST-MOD-002` | [src/quotes/quotes.module.ts:19](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.module.ts#L19) | Unresolved import marker |
| 107 | `NEST-MOD-002` | [src/realtime/realtime.module.ts:8](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/realtime/realtime.module.ts#L8) | Unresolved import marker |
| 108 | `NEST-MOD-002` | [src/storage/storage.module.ts:85](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/storage/storage.module.ts#L85) | Unresolved import marker |
| 109 | `NEST-MOD-002` | [src/users/users.module.ts:7](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/users/users.module.ts#L7) | Unresolved import marker |
| 110 | `NEST-MOD-003` | [src/app.module.ts:28](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L28) | Unresolved import marker |
| 111 | `NEST-MOD-003` | [src/app.module.ts:33](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L33) | Unresolved import marker |
| 112 | `NEST-MOD-003` | [src/app.module.ts:40](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L40) | Unresolved import marker |
| 113 | `NEST-MOD-003` | [src/app.module.ts:45](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L45) | Unresolved import marker |
| 114 | `NEST-MOD-003` | [src/app.module.ts:46](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L46) | Unresolved import marker |
| 115 | `NEST-MOD-003` | [src/app.module.ts:64](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L64) | Unresolved import marker |
| 116 | `NEST-MOD-003` | [src/authentication/authentication.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/authentication.module.ts#L14) | Unresolved import marker |
| 117 | `NEST-MOD-003` | [src/catalog/categories/categories.module.ts:12](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/categories/categories.module.ts#L12) | Unresolved import marker |
| 118 | `NEST-MOD-003` | [src/catalog/favorites/favorites.module.ts:12](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/favorites/favorites.module.ts#L12) | Unresolved import marker |
| 119 | `NEST-MOD-003` | [src/custom-requests/custom-requests.module.ts:28](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-requests.module.ts#L28) | Unresolved import marker |
| 120 | `NEST-MOD-003` | [src/notifications/notifications.module.ts:13](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notifications.module.ts#L13) | Unresolved import marker |
| 121 | `NEST-MOD-003` | [src/notifications/notifications.module.ts:16](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notifications.module.ts#L16) | Unresolved import marker |
| 122 | `NEST-MOD-003` | [src/orders/orders.module.ts:17](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.module.ts#L17) | Unresolved import marker |
| 123 | `NEST-MOD-003` | [src/orders/orders.module.ts:18](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.module.ts#L18) | Unresolved import marker |
| 124 | `NEST-MOD-003` | [src/payments/payments.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/payments/payments.module.ts#L14) | Unresolved import marker |
| 125 | `NEST-MOD-003` | [src/product-images/product-images.module.ts:20](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-images/product-images.module.ts#L20) | Unresolved import marker |
| 126 | `NEST-MOD-003` | [src/product-variants/product-variants.module.ts:11](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-variants/product-variants.module.ts#L11) | Unresolved import marker |
| 127 | `NEST-MOD-003` | [src/products/products.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.module.ts#L14) | Unresolved import marker |
| 128 | `NEST-MOD-003` | [src/quotes/quotes.module.ts:16](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.module.ts#L16) | Unresolved import marker |
| 129 | `NEST-MOD-003` | [src/quotes/quotes.module.ts:19](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.module.ts#L19) | Unresolved import marker |
| 130 | `NEST-MOD-003` | [src/realtime/realtime.module.ts:8](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/realtime/realtime.module.ts#L8) | Unresolved import marker |
| 131 | `NEST-MOD-003` | [src/storage/storage.module.ts:85](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/storage/storage.module.ts#L85) | Unresolved import marker |
| 132 | `NEST-MOD-003` | [src/users/users.module.ts:7](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/users/users.module.ts#L7) | Unresolved import marker |
| 133 | `NEST-MOD-004` | [src/app.module.ts:28](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L28) | Unresolved collection entry |
| 134 | `NEST-MOD-004` | [src/app.module.ts:33](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L33) | Unresolved collection entry |
| 135 | `NEST-MOD-004` | [src/app.module.ts:40](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L40) | Unresolved collection entry |
| 136 | `NEST-MOD-004` | [src/app.module.ts:45](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L45) | Unresolved collection entry |
| 137 | `NEST-MOD-004` | [src/app.module.ts:46](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L46) | Unresolved collection entry |
| 138 | `NEST-MOD-004` | [src/app.module.ts:64](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L64) | Unresolved collection entry |
| 139 | `NEST-MOD-004` | [src/authentication/authentication.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/authentication.module.ts#L14) | Unresolved collection entry |
| 140 | `NEST-MOD-004` | [src/catalog/categories/categories.module.ts:12](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/categories/categories.module.ts#L12) | Unresolved collection entry |
| 141 | `NEST-MOD-004` | [src/catalog/favorites/favorites.module.ts:12](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/favorites/favorites.module.ts#L12) | Unresolved collection entry |
| 142 | `NEST-MOD-004` | [src/custom-requests/custom-requests.module.ts:28](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-requests.module.ts#L28) | Unresolved collection entry |
| 143 | `NEST-MOD-004` | [src/notifications/notifications.module.ts:13](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notifications.module.ts#L13) | Unresolved collection entry |
| 144 | `NEST-MOD-004` | [src/notifications/notifications.module.ts:16](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notifications.module.ts#L16) | Unresolved collection entry |
| 145 | `NEST-MOD-004` | [src/orders/orders.module.ts:17](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.module.ts#L17) | Unresolved collection entry |
| 146 | `NEST-MOD-004` | [src/orders/orders.module.ts:18](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.module.ts#L18) | Unresolved collection entry |
| 147 | `NEST-MOD-004` | [src/payments/payments.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/payments/payments.module.ts#L14) | Unresolved collection entry |
| 148 | `NEST-MOD-004` | [src/product-images/product-images.module.ts:20](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-images/product-images.module.ts#L20) | Unresolved collection entry |
| 149 | `NEST-MOD-004` | [src/product-variants/product-variants.module.ts:11](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-variants/product-variants.module.ts#L11) | Unresolved collection entry |
| 150 | `NEST-MOD-004` | [src/products/products.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.module.ts#L14) | Unresolved collection entry |
| 151 | `NEST-MOD-004` | [src/quotes/quotes.module.ts:16](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.module.ts#L16) | Unresolved collection entry |
| 152 | `NEST-MOD-004` | [src/quotes/quotes.module.ts:19](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.module.ts#L19) | Unresolved collection entry |
| 153 | `NEST-MOD-004` | [src/realtime/realtime.module.ts:8](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/realtime/realtime.module.ts#L8) | Unresolved collection entry |
| 154 | `NEST-MOD-004` | [src/storage/storage.module.ts:85](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/storage/storage.module.ts#L85) | Unresolved collection entry |
| 155 | `NEST-MOD-004` | [src/users/users.module.ts:7](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/users/users.module.ts#L7) | Unresolved collection entry |
| 156 | `NEST-MOD-005` | [src/app.module.ts:28](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L28) | Unresolved collection entry |
| 157 | `NEST-MOD-005` | [src/app.module.ts:33](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L33) | Unresolved collection entry |
| 158 | `NEST-MOD-005` | [src/app.module.ts:40](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L40) | Unresolved collection entry |
| 159 | `NEST-MOD-005` | [src/app.module.ts:45](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L45) | Unresolved collection entry |
| 160 | `NEST-MOD-005` | [src/app.module.ts:46](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L46) | Unresolved collection entry |
| 161 | `NEST-MOD-005` | [src/app.module.ts:64](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L64) | Unresolved collection entry |
| 162 | `NEST-MOD-005` | [src/authentication/authentication.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/authentication.module.ts#L14) | Unresolved collection entry |
| 163 | `NEST-MOD-005` | [src/catalog/categories/categories.module.ts:12](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/categories/categories.module.ts#L12) | Unresolved collection entry |
| 164 | `NEST-MOD-005` | [src/catalog/favorites/favorites.module.ts:12](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/favorites/favorites.module.ts#L12) | Unresolved collection entry |
| 165 | `NEST-MOD-005` | [src/custom-requests/custom-requests.module.ts:28](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/custom-requests/custom-requests.module.ts#L28) | Unresolved collection entry |
| 166 | `NEST-MOD-005` | [src/notifications/notifications.module.ts:13](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notifications.module.ts#L13) | Unresolved collection entry |
| 167 | `NEST-MOD-005` | [src/notifications/notifications.module.ts:16](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/notifications/notifications.module.ts#L16) | Unresolved collection entry |
| 168 | `NEST-MOD-005` | [src/orders/orders.module.ts:17](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.module.ts#L17) | Unresolved collection entry |
| 169 | `NEST-MOD-005` | [src/orders/orders.module.ts:18](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders.module.ts#L18) | Unresolved collection entry |
| 170 | `NEST-MOD-005` | [src/payments/payments.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/payments/payments.module.ts#L14) | Unresolved collection entry |
| 171 | `NEST-MOD-005` | [src/product-images/product-images.module.ts:20](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-images/product-images.module.ts#L20) | Unresolved collection entry |
| 172 | `NEST-MOD-005` | [src/product-variants/product-variants.module.ts:11](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-variants/product-variants.module.ts#L11) | Unresolved collection entry |
| 173 | `NEST-MOD-005` | [src/products/products.module.ts:14](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.module.ts#L14) | Unresolved collection entry |
| 174 | `NEST-MOD-005` | [src/quotes/quotes.module.ts:16](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.module.ts#L16) | Unresolved collection entry |
| 175 | `NEST-MOD-005` | [src/quotes/quotes.module.ts:19](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.module.ts#L19) | Unresolved collection entry |
| 176 | `NEST-MOD-005` | [src/realtime/realtime.module.ts:8](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/realtime/realtime.module.ts#L8) | Unresolved collection entry |
| 177 | `NEST-MOD-005` | [src/storage/storage.module.ts:85](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/storage/storage.module.ts#L85) | Unresolved collection entry |
| 178 | `NEST-MOD-005` | [src/users/users.module.ts:7](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/users/users.module.ts#L7) | Unresolved collection entry |
| 179 | `NEST-MOD-006` | [src/app.module.ts:71](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L71) | Unresolved collection entry |
| 180 | `NEST-PRV-001` | [src/app.module.ts:67](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L67) | Unresolved registration strategy |
| 181 | `NEST-PRV-001` | [src/app.module.ts:71](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/app.module.ts#L71) | Unresolved registration token |
| 182 | `NEST-REFLECTOR-001` | [src/authentication/guards/auth.guard.ts:28](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/guards/auth.guard.ts#L28) | Unresolved argument of @nestjs/core#Reflector |
| 183 | `NEST-REFLECTOR-001` | [src/authentication/guards/auth.guard.ts:30](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/guards/auth.guard.ts#L30) | Unresolved argument of @nestjs/core#Reflector |
| 184 | `NEST-REFLECTOR-001` | [src/authentication/roles/roles.guard.ts:17](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/roles/roles.guard.ts#L17) | Unresolved argument of @nestjs/core#Reflector |
| 185 | `NODEMAILER-002` | [src/orders/notifications/order-notification.worker.ts:50](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/notifications/order-notification.worker.ts#L50) | A condition decides whether nodemailer#default.createTransport runs |
| 186 | `NODEMAILER-003` | [src/orders/notifications/order-notification.worker.ts:50](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/notifications/order-notification.worker.ts#L50) | A condition decides whether nodemailer#default.createTransport runs |
| 187 | `NODEMAILER-004` | [src/orders/notifications/order-notification.worker.ts:50](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/notifications/order-notification.worker.ts#L50) | A condition decides whether nodemailer#default.createTransport runs |
| 188 | `NODEMAILER-007` | [src/orders/notifications/order-notification.worker.ts:50](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/notifications/order-notification.worker.ts#L50) | A condition decides whether nodemailer#default.createTransport runs |
| 189 | `NODEMAILER-008` | [src/orders/notifications/order-notification.worker.ts:50](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/notifications/order-notification.worker.ts#L50) | A condition decides whether nodemailer#default.createTransport runs |
| 190 | `NODEMAILER-009` | [src/orders/notifications/order-notification.worker.ts:50](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/notifications/order-notification.worker.ts#L50) | A condition decides whether nodemailer#default.createTransport runs |
| 191 | `NODEMAILER-010` | [src/orders/notifications/order-notification.worker.ts:50](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/notifications/order-notification.worker.ts#L50) | A condition decides whether nodemailer#default.createTransport runs |
| 192 | `REDIS-002` | [src/admin-analytics/admin-analytics-cache.service.ts:37](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/admin-analytics/admin-analytics-cache.service.ts#L37) | A condition decides whether redis#createClient runs |
| 193 | `REDIS-002` | [src/config/session.config.ts:32](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/config/session.config.ts#L32) | A condition decides whether redis#createClient runs |
| 194 | `REDIS-003` | [src/admin-analytics/admin-analytics-cache.service.ts:37](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/admin-analytics/admin-analytics-cache.service.ts#L37) | A condition decides whether redis#createClient runs |
| 195 | `REDIS-003` | [src/config/session.config.ts:32](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/config/session.config.ts#L32) | A condition decides whether redis#createClient runs |
| 196 | `REDIS-006` | [src/admin-analytics/admin-analytics-cache.service.ts:37](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/admin-analytics/admin-analytics-cache.service.ts#L37) | A condition decides whether redis#createClient runs |
| 197 | `REDIS-006` | [src/config/session.config.ts:32](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/config/session.config.ts#L32) | A condition decides whether redis#createClient runs |
| 198 | `REDIS-007` | [src/admin-analytics/admin-analytics-cache.service.ts:37](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/admin-analytics/admin-analytics-cache.service.ts#L37) | A condition decides whether redis#createClient runs |
| 199 | `REDIS-007` | [src/config/session.config.ts:32](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/config/session.config.ts#L32) | A condition decides whether redis#createClient runs |
| 200 | `REDIS-008` | [src/admin-analytics/admin-analytics-cache.service.ts:37](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/admin-analytics/admin-analytics-cache.service.ts#L37) | A condition decides whether redis#createClient runs |
| 201 | `REDIS-008` | [src/config/session.config.ts:32](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/config/session.config.ts#L32) | A condition decides whether redis#createClient runs |
| 202 | `SOCKETIO-005` | [src/realtime/realtime.server.ts:123](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/realtime/realtime.server.ts#L123) | Unresolved argument of socket.io#Server |
| 203 | `SUPERTEST-002` | [src/orders/orders-payments.http.spec.ts:174](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/orders/orders-payments.http.spec.ts#L174) | Unresolved argument of supertest#default.agent |
| 204 | `SUPERTEST-002` | [src/quotes/quotes.http.spec.ts:244](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/quotes/quotes.http.spec.ts#L244) | Unresolved argument of supertest#default.agent |
| 205 | `TYPEORM-007` | [src/catalog/categories/categories.service.ts:54](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/categories/categories.service.ts#L54) | Cannot verify typeorm#Repository where |
| 206 | `TYPEORM-007` | [src/catalog/categories/categories.service.ts:94](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/categories/categories.service.ts#L94) | Cannot verify typeorm#Repository where |
| 207 | `TYPEORM-007` | [src/product-images/product-images.service.ts:90](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-images/product-images.service.ts#L90) | Cannot verify typeorm#Repository where |
| 208 | `TYPEORM-007` | [src/product-images/product-images.service.ts:124](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-images/product-images.service.ts#L124) | Cannot verify typeorm#Repository where |
| 209 | `TYPEORM-007` | [src/product-images/product-images.service.ts:145](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-images/product-images.service.ts#L145) | Cannot verify typeorm#Repository where |
| 210 | `TYPEORM-007` | [src/product-variants/product-variants.service.ts:226](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-variants/product-variants.service.ts#L226) | Cannot verify typeorm#Repository where |
| 211 | `TYPEORM-007` | [src/product-variants/product-variants.service.ts:282](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-variants/product-variants.service.ts#L282) | Cannot verify typeorm#Repository where |
| 212 | `TYPEORM-007` | [src/product-variants/product-variants.service.ts:294](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/product-variants/product-variants.service.ts#L294) | Cannot verify typeorm#Repository where |
| 213 | `TYPEORM-007` | [src/products/product-variants.service.ts:201](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/product-variants.service.ts#L201) | Cannot verify typeorm#Repository where |
| 214 | `TYPEORM-007` | [src/products/product-variants.service.ts:209](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/product-variants.service.ts#L209) | Cannot verify typeorm#Repository where |
| 215 | `TYPEORM-007` | [src/products/product-variants.service.ts:220](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/product-variants.service.ts#L220) | Cannot verify typeorm#Repository where |
| 216 | `TYPEORM-007` | [src/products/products.service.ts:59](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.service.ts#L59) | Cannot verify typeorm#Repository where |
| 217 | `TYPEORM-007` | [src/products/products.service.ts:142](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.service.ts#L142) | Cannot verify typeorm#Repository where |
| 218 | `TYPEORM-007` | [src/products/products.service.ts:172](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.service.ts#L172) | Cannot verify typeorm#Repository where |
| 219 | `TYPEORM-007` | [src/products/products.service.ts:252](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.service.ts#L252) | Cannot verify typeorm#Repository where |
| 220 | `TYPEORM-007` | [src/products/products.service.ts:268](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.service.ts#L268) | Cannot verify typeorm#Repository where |
| 221 | `TYPEORM-007` | [src/products/products.service.ts:283](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.service.ts#L283) | Cannot verify typeorm#Repository where |
| 222 | `TYPEORM-007` | [src/products/products.service.ts:296](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/products/products.service.ts#L296) | Cannot verify typeorm#Repository where |
| 223 | `TYPEORM-007` | [src/realtime/realtime.server.ts:272](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/realtime/realtime.server.ts#L272) | Cannot verify typeorm#DataSource.getRepository where |
| 224 | `TYPEORM-007` | [src/users/users.service.ts:41](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/users/users.service.ts#L41) | Cannot verify typeorm#Repository where |
| 225 | `TYPEORM-007` | [src/users/users.service.ts:187](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/users/users.service.ts#L187) | Cannot verify typeorm#Repository where |
| 226 | `TYPEORM-007` | [src/users/users.service.ts:224](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/users/users.service.ts#L224) | Cannot verify typeorm#Repository where |
| 227 | `TYPEORM-009` | [src/authentication/account-passwords.service.ts:211](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/account-passwords.service.ts#L211) | Unresolved argument of typeorm#DataSource.getRepository |
| 228 | `TYPEORM-009` | [src/catalog/favorites/favorites.service.ts:73](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/catalog/favorites/favorites.service.ts#L73) | Unresolved argument of typeorm#Repository |
| 229 | `TYPEORM-009` | [src/users/users.service.ts:196](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/users/users.service.ts#L196) | Unresolved argument of typeorm#Repository |
| 230 | `TYPEORM-009` | [test/account-recovery.e2e-spec.ts:200](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/account-recovery.e2e-spec.ts#L200) | Unresolved argument of typeorm#DataSource.getRepository |
| 231 | `TYPEORM-009` | [test/account-recovery.e2e-spec.ts:459](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/account-recovery.e2e-spec.ts#L459) | Unresolved argument of typeorm#DataSource.getRepository |
| 232 | `TYPEORM-009` | [test/admin-analytics.e2e-spec.ts:126](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/admin-analytics.e2e-spec.ts#L126) | Unresolved argument of typeorm#DataSource.getRepository |
| 233 | `TYPEORM-009` | [test/admin-analytics.e2e-spec.ts:145](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/admin-analytics.e2e-spec.ts#L145) | Unresolved argument of typeorm#DataSource.getRepository |
| 234 | `TYPEORM-009` | [test/admin-analytics.e2e-spec.ts:167](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/admin-analytics.e2e-spec.ts#L167) | Unresolved argument of typeorm#DataSource.getRepository |
| 235 | `TYPEORM-009` | [test/admin-analytics.e2e-spec.ts:173](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/admin-analytics.e2e-spec.ts#L173) | Unresolved argument of typeorm#DataSource.getRepository |
| 236 | `TYPEORM-009` | [test/admin-analytics.e2e-spec.ts:460](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/admin-analytics.e2e-spec.ts#L460) | Unresolved argument of typeorm#DataSource.getRepository |
| 237 | `TYPEORM-009` | [test/admin-analytics.e2e-spec.ts:463](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/admin-analytics.e2e-spec.ts#L463) | Unresolved argument of typeorm#DataSource.getRepository |
| 238 | `TYPEORM-009` | [test/custom-manufacturing.e2e-spec.ts:536](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/custom-manufacturing.e2e-spec.ts#L536) | Unresolved argument of typeorm#DataSource.getRepository |
| 239 | `TYPEORM-009` | [test/custom-manufacturing.e2e-spec.ts:540](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/custom-manufacturing.e2e-spec.ts#L540) | Unresolved argument of typeorm#DataSource.getRepository |
| 240 | `TYPEORM-009` | [test/custom-manufacturing.e2e-spec.ts:780](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/custom-manufacturing.e2e-spec.ts#L780) | Unresolved argument of typeorm#DataSource.getRepository |
| 241 | `TYPEORM-009` | [test/custom-request-chat.e2e-spec.ts:156](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/custom-request-chat.e2e-spec.ts#L156) | Unresolved argument of typeorm#DataSource.getRepository |
| 242 | `TYPEORM-009` | [test/custom-request-chat.e2e-spec.ts:169](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/custom-request-chat.e2e-spec.ts#L169) | Unresolved argument of typeorm#DataSource.getRepository |
| 243 | `TYPEORM-009` | [test/custom-request-chat.e2e-spec.ts:175](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/custom-request-chat.e2e-spec.ts#L175) | Unresolved argument of typeorm#DataSource.getRepository |
| 244 | `TYPEORM-009` | [test/favorites.e2e-spec.ts:185](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/favorites.e2e-spec.ts#L185) | Unresolved argument of typeorm#DataSource.getRepository |
| 245 | `TYPEORM-009` | [test/favorites.e2e-spec.ts:189](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/favorites.e2e-spec.ts#L189) | Unresolved argument of typeorm#DataSource.getRepository |
| 246 | `TYPEORM-009` | [test/favorites.e2e-spec.ts:195](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/favorites.e2e-spec.ts#L195) | Unresolved argument of typeorm#DataSource.getRepository |
| 247 | `TYPEORM-009` | [test/favorites.e2e-spec.ts:274](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/favorites.e2e-spec.ts#L274) | Unresolved argument of typeorm#DataSource.getRepository |
| 248 | `TYPEORM-009` | [test/favorites.e2e-spec.ts:283](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/favorites.e2e-spec.ts#L283) | Unresolved argument of typeorm#DataSource.getRepository |
| 249 | `TYPEORM-009` | [test/orders.e2e-spec.ts:223](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/orders.e2e-spec.ts#L223) | Unresolved argument of typeorm#DataSource.getRepository |
| 250 | `TYPEORM-009` | [test/orders.e2e-spec.ts:652](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/orders.e2e-spec.ts#L652) | Unresolved argument of typeorm#DataSource.getRepository |
| 251 | `TYPEORM-009` | [test/orders.e2e-spec.ts:653](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/orders.e2e-spec.ts#L653) | Unresolved argument of typeorm#DataSource.getRepository |
| 252 | `TYPEORM-011` | [src/admin-analytics/admin-analytics.service.ts:98](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/admin-analytics/admin-analytics.service.ts#L98) | Unresolved argument of typeorm#DataSource |
| 253 | `TYPEORM-011` | [src/authentication/account-passwords.service.ts:237](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/account-passwords.service.ts#L237) | Unresolved argument of typeorm#DataSource |
| 254 | `TYPEORM-011` | [src/authentication/account-passwords.service.ts:245](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/account-passwords.service.ts#L245) | Unresolved argument of typeorm#DataSource |
| 255 | `TYPEORM-011` | [src/authentication/account-passwords.service.ts:255](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/authentication/account-passwords.service.ts#L255) | Unresolved argument of typeorm#DataSource |
| 256 | `TYPEORM-011` | [test/account-recovery.e2e-spec.ts:590](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/account-recovery.e2e-spec.ts#L590) | Unresolved argument of typeorm#DataSource |
| 257 | `TYPEORM-011` | [test/account-recovery.e2e-spec.ts:613](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/account-recovery.e2e-spec.ts#L613) | Unresolved argument of typeorm#DataSource |
| 258 | `TYPEORM-011` | [test/custom-manufacturing.e2e-spec.ts:638](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/custom-manufacturing.e2e-spec.ts#L638) | Unresolved argument of typeorm#DataSource |
| 259 | `TYPEORM-011` | [test/custom-manufacturing.e2e-spec.ts:654](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/custom-manufacturing.e2e-spec.ts#L654) | Unresolved argument of typeorm#DataSource |
| 260 | `TYPEORM-011` | [test/orders.e2e-spec.ts:594](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/orders.e2e-spec.ts#L594) | Unresolved argument of typeorm#DataSource |
| 261 | `TYPEORM-011` | [test/orders.e2e-spec.ts:611](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/orders.e2e-spec.ts#L611) | Unresolved argument of typeorm#DataSource |
| 262 | `TYPEORM-011` | [test/orders.e2e-spec.ts:833](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/orders.e2e-spec.ts#L833) | Unresolved argument of typeorm#DataSource |
| 263 | `TYPEORM-011` | [test/orders.e2e-spec.ts:847](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/orders.e2e-spec.ts#L847) | Unresolved argument of typeorm#DataSource |
| 264 | `TYPEORM-011` | [test/support/postgres-harness.ts:251](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/support/postgres-harness.ts#L251) | Unresolved argument of typeorm#DataSource |
| 265 | `TYPEORM-012` | [test/custom-manufacturing.e2e-spec.ts:553](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/custom-manufacturing.e2e-spec.ts#L553) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 266 | `TYPEORM-012` | [test/support/postgres-harness.ts:243](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/test/support/postgres-harness.ts#L243) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 267 | `TYPEORM-013` | [src/database/seeders/seed-database.ts:119](https://github.com/amal795-max/print_it/blob/acc28ae93db047ea8cff039ad41bc8d3e749ac58/src/database/seeders/seed-database.ts#L119) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.2 | 0 | 424 | 178 | 1 |
| `supertest` | 7.3.2 | 0 | 451 | 2 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 88 |
| `typeorm` | 1.1.3 | 0 | 5 | 63 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 45 | 0 | 2 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 42 |
| `redis` | 6.4.0 | 0 | 5 | 10 | 8 |
| `bullmq` | 5.81.6 | 0 | 0 | 0 | 15 |
| `@nestjs/testing` | 12.6.2 | 0 | 10 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 9 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1185.0 | 0 | 1 | 6 | 1 |
| `@nestjs/throttler` | 6.8.0 | 0 | 8 | 0 | 0 |
| `nodemailer` | 10.6.1 | 0 | 0 | 7 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 6 |
| `socket.io` | 4.8.4 | 0 | 3 | 1 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 0 | 0 | 1 |
| `rxjs` | 7.8.2 | 0 | 1 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **963** | **267** | **164** |

<details>
<summary>Results by rule (103 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 2 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 0 | 2 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 2 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 0 | 2 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 3 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 3 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 3 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 3 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 3 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 3 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 3 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 3 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 3 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 3 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 3 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 3 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 3 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 3 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 3 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 3 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 3 | 0 | 0 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 20 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 2 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 53 | 37 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 81 | 9 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 6 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 39 | 23 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 39 | 23 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 39 | 23 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 39 | 23 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 39 | 23 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 27 | 1 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 20 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 13 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 2 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 3 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 10 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 4 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 21 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 19 | 0 | 2 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 2 | 2 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 2 | 2 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 2 | 2 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 2 | 2 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 2 | 2 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 3 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-005`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-008`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/engine.io/lib/server.ts#L971-L981) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 29 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 27 | 2 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 94 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 71 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 105 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 125 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 22 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 25 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 13 | 0 |
| [`TYPEORM-012`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/query-runner/QueryRunner.ts#L131) | 0 | 0 | 2 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 5 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 19 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 65 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `bullmq` 5.81.6 (rules cover 6.x), `helmet` 8.3.0 (rules cover 9.x), `ioredis` 5.11.1 (rules cover 6.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `multer`, `passport`, `pg`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs-modules/mailer`, `@nestjs/class-transformer`, `@nestjs/class-validator`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/bcrypt`, `@types/express`, `@types/express-session`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/passport`, `@types/passport-local`, `@types/supertest`, `@vitest/coverage-v8`, `bcrypt`, `class-transformer`, `class-validator`, `connect-redis`, `dotenv`, `express-session`, `oxlint`, `oxlint-tsgolint`, `passport-local`, `prettier`, `prom-client`, `reflect-metadata`, `sharp`, `socket.io-client`, `source-map-support`, `ts-node`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/amal795-max/print_it.git
cd print_it
git checkout acc28ae93db047ea8cff039ad41bc8d3e749ac58
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
