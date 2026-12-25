# Guebbit/poc-shop-backend

The scan reported no problems. 279 of the 15,451 checks stayed open.

| | |
|---|---|
| Project | [Guebbit/poc-shop-backend](https://github.com/Guebbit/poc-shop-backend) |
| Commit | [`112b9df`](https://github.com/Guebbit/poc-shop-backend/tree/112b9df48614fc06c8ee717fcb102fb9504a4df2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,745 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 15,451 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 15,102 | The code follows the rule |
| Open | 279 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 70 | The rule does not concern this place or the installed version |
| **Total** | **15,451** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Guebbit__poc-shop-backend.csv.gz](Guebbit__poc-shop-backend.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 264 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| **Total** | **279** | |

<details>
<summary>All 279 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/infrastructure/adapters/image-store.ts:361](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/image-store.ts#L361) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/infrastructure/adapters/image-store.ts:378](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/image-store.ts#L378) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/infrastructure/adapters/image-store.ts:380](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/image-store.ts#L380) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/infrastructure/adapters/image-store.ts:404](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/image-store.ts#L404) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 5 | `AWS-S3-004` | [src/infrastructure/adapters/image-store.ts:430](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/image-store.ts#L430) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 6 | `AWS-S3-004` | [src/infrastructure/adapters/media-bucket.ts:96](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/media-bucket.ts#L96) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 7 | `AWS-S3-004` | [src/infrastructure/adapters/media-bucket.ts:108](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/media-bucket.ts#L108) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 8 | `AWS-S3-004` | [tests/storage/image-store.contract.test.ts:83](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/storage/image-store.contract.test.ts#L83) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 9 | `AWS-S3-004` | [tests/storage/image-store.contract.test.ts:97](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/storage/image-store.contract.test.ts#L97) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 10 | `AWS-S3-004` | [tests/storage/image-store.contract.test.ts:101](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/storage/image-store.contract.test.ts#L101) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 11 | `AWS-S3-004` | [tests/storage/image-store.contract.test.ts:236](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/storage/image-store.contract.test.ts#L236) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 12 | `AWS-S3-005` | [src/infrastructure/adapters/image-store.ts:361](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/image-store.ts#L361) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 13 | `AWS-S3-005` | [src/infrastructure/adapters/image-store.ts:378](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/image-store.ts#L378) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 14 | `AWS-S3-005` | [src/infrastructure/adapters/image-store.ts:380](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/image-store.ts#L380) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 15 | `AWS-S3-005` | [src/infrastructure/adapters/media-bucket.ts:96](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/media-bucket.ts#L96) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 16 | `AWS-S3-005` | [src/infrastructure/adapters/media-bucket.ts:108](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/media-bucket.ts#L108) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 17 | `AWS-S3-005` | [tests/storage/image-store.contract.test.ts:83](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/storage/image-store.contract.test.ts#L83) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 18 | `AWS-S3-005` | [tests/storage/image-store.contract.test.ts:97](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/storage/image-store.contract.test.ts#L97) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 19 | `AWS-S3-005` | [tests/storage/image-store.contract.test.ts:101](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/storage/image-store.contract.test.ts#L101) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 20 | `AWS-S3-005` | [tests/storage/image-store.contract.test.ts:236](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/storage/image-store.contract.test.ts#L236) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 21 | `EXPRESS-005` | [src/app/worker-process.ts:66](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/app/worker-process.ts#L66) | Unresolved condition argument of express#default |
| 22 | `EXPRESS-007` | [src/app/system-routes.ts:42](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/app/system-routes.ts#L42) | Unresolved argument of express#Router |
| 23 | `EXPRESS-007` | [src/modules/payments/tests/integration/payment-velocity.test.ts:246](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/integration/payment-velocity.test.ts#L246) | Unresolved argument of express#default |
| 24 | `EXPRESS-007` | [tests/support/rate-limit-harness.ts:75](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/support/rate-limit-harness.ts#L75) | Unresolved argument of express#default |
| 25 | `EXPRESS-015` | [src/modules/payments/tests/integration/payment-velocity.test.ts:87](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/integration/payment-velocity.test.ts#L87) | Unresolved argument of express#default |
| 26 | `EXPRESS-015` | [src/modules/payments/tests/integration/payment-velocity.test.ts:236](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/integration/payment-velocity.test.ts#L236) | Unresolved argument of express#default |
| 27 | `EXPRESS-015` | [src/modules/payments/tests/integration/payment-velocity.test.ts:324](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/integration/payment-velocity.test.ts#L324) | Unresolved argument of express#default |
| 28 | `EXPRESS-022` | [src/modules/account/routes.ts:122](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/routes.ts#L122) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [src/modules/account/routes.ts:125](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/routes.ts#L125) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [src/modules/account/routes.ts:179](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/routes.ts#L179) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [src/modules/account/routes.ts:210](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/routes.ts#L210) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [src/modules/account/routes.ts:295](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/routes.ts#L295) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [src/modules/account/routes.ts:301](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/routes.ts#L301) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [src/modules/account/routes.ts:307](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/routes.ts#L307) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [src/modules/account/routes.ts:334](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/routes.ts#L334) | Unresolved argument of express#Router |
| 36 | `EXPRESS-022` | [src/modules/account/routes.ts:341](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/routes.ts#L341) | Unresolved argument of express#Router |
| 37 | `EXPRESS-022` | [src/modules/account/routes.ts:348](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/routes.ts#L348) | Unresolved argument of express#Router |
| 38 | `EXPRESS-022` | [src/modules/account/routes.ts:425](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/routes.ts#L425) | Unresolved argument of express#Router |
| 39 | `EXPRESS-022` | [src/modules/account/routes.ts:431](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/routes.ts#L431) | Unresolved argument of express#Router |
| 40 | `EXPRESS-022` | [src/modules/account/tests/integration/auth-hardening.test.ts:56](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/auth-hardening.test.ts#L56) | Unresolved argument of express#default |
| 41 | `EXPRESS-022` | [src/modules/account/tests/integration/auth-hardening.test.ts:83](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/auth-hardening.test.ts#L83) | Unresolved argument of express#default |
| 42 | `EXPRESS-022` | [src/modules/account/tests/integration/auth-hardening.test.ts:106](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/auth-hardening.test.ts#L106) | Unresolved argument of express#default |
| 43 | `EXPRESS-022` | [src/modules/account/tests/integration/auth-hardening.test.ts:131](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/auth-hardening.test.ts#L131) | Unresolved argument of express#default |
| 44 | `EXPRESS-022` | [src/modules/account/tests/integration/auth-hardening.test.ts:174](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/auth-hardening.test.ts#L174) | Unresolved argument of express#default |
| 45 | `EXPRESS-022` | [src/modules/account/tests/integration/identity-rate-limit.test.ts:154](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/identity-rate-limit.test.ts#L154) | Unresolved argument of express#default |
| 46 | `EXPRESS-022` | [src/modules/account/tests/integration/mail-recipient-budget.test.ts:46](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/mail-recipient-budget.test.ts#L46) | Unresolved argument of express#default |
| 47 | `EXPRESS-022` | [src/modules/api-keys/routes.ts:27](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/api-keys/routes.ts#L27) | Unresolved argument of express#Router |
| 48 | `EXPRESS-022` | [src/modules/api-keys/routes.ts:30](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/api-keys/routes.ts#L30) | Unresolved argument of express#Router |
| 49 | `EXPRESS-022` | [src/modules/api-keys/routes.ts:33](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/api-keys/routes.ts#L33) | Unresolved argument of express#Router |
| 50 | `EXPRESS-022` | [src/modules/api-keys/routes.ts:36](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/api-keys/routes.ts#L36) | Unresolved argument of express#Router |
| 51 | `EXPRESS-022` | [src/modules/audit-logs/routes.ts:24](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/audit-logs/routes.ts#L24) | Unresolved argument of express#Router |
| 52 | `EXPRESS-022` | [src/modules/cart/routes.ts:57](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/cart/routes.ts#L57) | Unresolved argument of express#Router |
| 53 | `EXPRESS-022` | [src/modules/cart/routes.ts:76](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/cart/routes.ts#L76) | Unresolved argument of express#Router |
| 54 | `EXPRESS-022` | [src/modules/cart/tests/integration/rate-limit-429.test.ts:42](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/cart/tests/integration/rate-limit-429.test.ts#L42) | Unresolved argument of express#default |
| 55 | `EXPRESS-022` | [src/modules/delivery/routes.ts:38](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/delivery/routes.ts#L38) | Unresolved argument of express#Router |
| 56 | `EXPRESS-022` | [src/modules/inventory/routes.ts:37](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/inventory/routes.ts#L37) | Unresolved argument of express#Router |
| 57 | `EXPRESS-022` | [src/modules/inventory/routes.ts:40](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/inventory/routes.ts#L40) | Unresolved argument of express#Router |
| 58 | `EXPRESS-022` | [src/modules/inventory/routes.ts:43](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/inventory/routes.ts#L43) | Unresolved argument of express#Router |
| 59 | `EXPRESS-022` | [src/modules/inventory/routes.ts:51](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/inventory/routes.ts#L51) | Unresolved argument of express#Router |
| 60 | `EXPRESS-022` | [src/modules/inventory/routes.ts:54](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/inventory/routes.ts#L54) | Unresolved argument of express#Router |
| 61 | `EXPRESS-022` | [src/modules/inventory/routes.ts:61](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/inventory/routes.ts#L61) | Unresolved argument of express#Router |
| 62 | `EXPRESS-022` | [src/modules/inventory/routes.ts:72](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/inventory/routes.ts#L72) | Unresolved argument of express#Router |
| 63 | `EXPRESS-022` | [src/modules/inventory/routes.ts:87](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/inventory/routes.ts#L87) | Unresolved argument of express#Router |
| 64 | `EXPRESS-022` | [src/modules/invoicing/routes.ts:41](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/invoicing/routes.ts#L41) | Unresolved argument of express#Router |
| 65 | `EXPRESS-022` | [src/modules/invoicing/routes.ts:47](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/invoicing/routes.ts#L47) | Unresolved argument of express#Router |
| 66 | `EXPRESS-022` | [src/modules/invoicing/routes.ts:52](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/invoicing/routes.ts#L52) | Unresolved argument of express#Router |
| 67 | `EXPRESS-022` | [src/modules/invoicing/routes.ts:58](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/invoicing/routes.ts#L58) | Unresolved argument of express#Router |
| 68 | `EXPRESS-022` | [src/modules/invoicing/routes.ts:66](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/invoicing/routes.ts#L66) | Unresolved argument of express#Router |
| 69 | `EXPRESS-022` | [src/modules/invoicing/routes.ts:72](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/invoicing/routes.ts#L72) | Unresolved argument of express#Router |
| 70 | `EXPRESS-022` | [src/modules/invoicing/routes.ts:78](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/invoicing/routes.ts#L78) | Unresolved argument of express#Router |
| 71 | `EXPRESS-022` | [src/modules/locales/routes.ts:137](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/locales/routes.ts#L137) | Unresolved argument of express#Router |
| 72 | `EXPRESS-022` | [src/modules/locales/routes.ts:146](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/locales/routes.ts#L146) | Unresolved argument of express#Router |
| 73 | `EXPRESS-022` | [src/modules/notes/routes.ts:52](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/notes/routes.ts#L52) | Unresolved argument of express#Router |
| 74 | `EXPRESS-022` | [src/modules/notes/routes.ts:55](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/notes/routes.ts#L55) | Unresolved argument of express#Router |
| 75 | `EXPRESS-022` | [src/modules/notes/routes.ts:61](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/notes/routes.ts#L61) | Unresolved argument of express#Router |
| 76 | `EXPRESS-022` | [src/modules/notes/routes.ts:64](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/notes/routes.ts#L64) | Unresolved argument of express#Router |
| 77 | `EXPRESS-022` | [src/modules/notes/routes.ts:67](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/notes/routes.ts#L67) | Unresolved argument of express#Router |
| 78 | `EXPRESS-022` | [src/modules/notes/routes.ts:74](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/notes/routes.ts#L74) | Unresolved argument of express#Router |
| 79 | `EXPRESS-022` | [src/modules/notes/routes.ts:75](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/notes/routes.ts#L75) | Unresolved argument of express#Router |
| 80 | `EXPRESS-022` | [src/modules/notes/routes.ts:76](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/notes/routes.ts#L76) | Unresolved argument of express#Router |
| 81 | `EXPRESS-022` | [src/modules/notes/routes.ts:79](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/notes/routes.ts#L79) | Unresolved argument of express#Router |
| 82 | `EXPRESS-022` | [src/modules/notes/routes.ts:85](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/notes/routes.ts#L85) | Unresolved argument of express#Router |
| 83 | `EXPRESS-022` | [src/modules/notes/tests/integration/rate-limit-429.test.ts:41](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/notes/tests/integration/rate-limit-429.test.ts#L41) | Unresolved argument of express#default |
| 84 | `EXPRESS-022` | [src/modules/observability/tests/integration/events-auth.test.ts:77](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/observability/tests/integration/events-auth.test.ts#L77) | Unresolved argument of express#default |
| 85 | `EXPRESS-022` | [src/modules/orders/purchase-hold-routes.ts:27](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/purchase-hold-routes.ts#L27) | Unresolved argument of express#Router |
| 86 | `EXPRESS-022` | [src/modules/orders/purchase-hold-routes.ts:34](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/purchase-hold-routes.ts#L34) | Unresolved argument of express#Router |
| 87 | `EXPRESS-022` | [src/modules/orders/purchase-hold-routes.ts:35](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/purchase-hold-routes.ts#L35) | Unresolved argument of express#Router |
| 88 | `EXPRESS-022` | [src/modules/orders/routes.ts:86](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/routes.ts#L86) | Unresolved argument of express#Router |
| 89 | `EXPRESS-022` | [src/modules/orders/routes.ts:92](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/routes.ts#L92) | Unresolved argument of express#Router |
| 90 | `EXPRESS-022` | [src/modules/orders/routes.ts:102](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/routes.ts#L102) | Unresolved argument of express#Router |
| 91 | `EXPRESS-022` | [src/modules/orders/routes.ts:112](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/routes.ts#L112) | Unresolved argument of express#Router |
| 92 | `EXPRESS-022` | [src/modules/orders/routes.ts:118](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/routes.ts#L118) | Unresolved argument of express#Router |
| 93 | `EXPRESS-022` | [src/modules/orders/routes.ts:131](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/routes.ts#L131) | Unresolved argument of express#Router |
| 94 | `EXPRESS-022` | [src/modules/orders/routes.ts:138](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/routes.ts#L138) | Unresolved argument of express#Router |
| 95 | `EXPRESS-022` | [src/modules/orders/routes.ts:151](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/routes.ts#L151) | Unresolved argument of express#Router |
| 96 | `EXPRESS-022` | [src/modules/orders/routes.ts:154](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/routes.ts#L154) | Unresolved argument of express#Router |
| 97 | `EXPRESS-022` | [src/modules/orders/routes.ts:157](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/routes.ts#L157) | Unresolved argument of express#Router |
| 98 | `EXPRESS-022` | [src/modules/orders/routes.ts:160](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/routes.ts#L160) | Unresolved argument of express#Router |
| 99 | `EXPRESS-022` | [src/modules/orders/routes.ts:163](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/routes.ts#L163) | Unresolved argument of express#Router |
| 100 | `EXPRESS-022` | [src/modules/orders/tests/integration/rate-limit-429.test.ts:42](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/tests/integration/rate-limit-429.test.ts#L42) | Unresolved argument of express#default |
| 101 | `EXPRESS-022` | [src/modules/payments/routes.ts:71](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L71) | Unresolved argument of express#Router |
| 102 | `EXPRESS-022` | [src/modules/payments/routes.ts:77](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L77) | Unresolved argument of express#Router |
| 103 | `EXPRESS-022` | [src/modules/payments/routes.ts:87](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L87) | Unresolved argument of express#Router |
| 104 | `EXPRESS-022` | [src/modules/payments/routes.ts:88](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L88) | Unresolved argument of express#Router |
| 105 | `EXPRESS-022` | [src/modules/payments/routes.ts:89](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L89) | Unresolved argument of express#Router |
| 106 | `EXPRESS-022` | [src/modules/payments/routes.ts:90](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L90) | Unresolved argument of express#Router |
| 107 | `EXPRESS-022` | [src/modules/payments/routes.ts:96](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L96) | Unresolved argument of express#Router |
| 108 | `EXPRESS-022` | [src/modules/payments/routes.ts:108](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L108) | Unresolved argument of express#Router |
| 109 | `EXPRESS-022` | [src/modules/payments/routes.ts:126](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L126) | Unresolved argument of express#Router |
| 110 | `EXPRESS-022` | [src/modules/payments/routes.ts:140](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L140) | Unresolved argument of express#Router |
| 111 | `EXPRESS-022` | [src/modules/payments/routes.ts:157](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L157) | Unresolved argument of express#Router |
| 112 | `EXPRESS-022` | [src/modules/payments/routes.ts:169](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L169) | Unresolved argument of express#Router |
| 113 | `EXPRESS-022` | [src/modules/payments/routes.ts:181](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L181) | Unresolved argument of express#Router |
| 114 | `EXPRESS-022` | [src/modules/payments/routes.ts:188](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L188) | Unresolved argument of express#Router |
| 115 | `EXPRESS-022` | [src/modules/payments/routes.ts:206](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/routes.ts#L206) | Unresolved argument of express#Router |
| 116 | `EXPRESS-022` | [src/modules/payments/tests/integration/payment-velocity.test.ts:30](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/integration/payment-velocity.test.ts#L30) | Unresolved argument of express#default |
| 117 | `EXPRESS-022` | [src/modules/payments/tests/integration/payment-velocity.test.ts:65](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/integration/payment-velocity.test.ts#L65) | Unresolved argument of express#default |
| 118 | `EXPRESS-022` | [src/modules/payments/tests/integration/payment-velocity.test.ts:90](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/integration/payment-velocity.test.ts#L90) | Unresolved argument of express#default |
| 119 | `EXPRESS-022` | [src/modules/payments/tests/integration/payment-velocity.test.ts:162](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/integration/payment-velocity.test.ts#L162) | Unresolved argument of express#default |
| 120 | `EXPRESS-022` | [src/modules/payments/tests/integration/payment-velocity.test.ts:238](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/integration/payment-velocity.test.ts#L238) | Unresolved argument of express#default |
| 121 | `EXPRESS-022` | [src/modules/payments/tests/integration/payment-velocity.test.ts:329](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/integration/payment-velocity.test.ts#L329) | Unresolved argument of express#default |
| 122 | `EXPRESS-022` | [src/modules/payments/tests/integration/payment-velocity.test.ts:330](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/integration/payment-velocity.test.ts#L330) | Unresolved argument of express#default |
| 123 | `EXPRESS-022` | [src/modules/payments/tests/integration/webhook-rate-limit.test.ts:52](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/integration/webhook-rate-limit.test.ts#L52) | Unresolved argument of express#default |
| 124 | `EXPRESS-022` | [src/modules/payments/tests/unit/rate-limit-store-pair.test.ts:60](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/tests/unit/rate-limit-store-pair.test.ts#L60) | Unresolved argument of express#default |
| 125 | `EXPRESS-022` | [src/modules/products/routes.ts:96](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/products/routes.ts#L96) | Unresolved argument of express#Router |
| 126 | `EXPRESS-022` | [src/modules/products/routes.ts:116](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/products/routes.ts#L116) | Unresolved argument of express#Router |
| 127 | `EXPRESS-022` | [src/modules/products/routes.ts:162](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/products/routes.ts#L162) | Unresolved argument of express#Router |
| 128 | `EXPRESS-022` | [src/modules/products/routes.ts:174](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/products/routes.ts#L174) | Unresolved argument of express#Router |
| 129 | `EXPRESS-022` | [src/modules/returns/routes.ts:83](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/returns/routes.ts#L83) | Unresolved argument of express#Router |
| 130 | `EXPRESS-022` | [src/modules/returns/routes.ts:101](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/returns/routes.ts#L101) | Unresolved argument of express#Router |
| 131 | `EXPRESS-022` | [src/modules/returns/routes.ts:104](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/returns/routes.ts#L104) | Unresolved argument of express#Router |
| 132 | `EXPRESS-022` | [src/modules/returns/routes.ts:111](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/returns/routes.ts#L111) | Unresolved argument of express#Router |
| 133 | `EXPRESS-022` | [src/modules/returns/routes.ts:123](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/returns/routes.ts#L123) | Unresolved argument of express#Router |
| 134 | `EXPRESS-022` | [src/modules/returns/routes.ts:130](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/returns/routes.ts#L130) | Unresolved argument of express#Router |
| 135 | `EXPRESS-022` | [src/modules/returns/routes.ts:137](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/returns/routes.ts#L137) | Unresolved argument of express#Router |
| 136 | `EXPRESS-022` | [src/modules/shop/routes.ts:15](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/shop/routes.ts#L15) | Unresolved argument of express#Router |
| 137 | `EXPRESS-022` | [src/modules/tasks/routes.ts:66](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/routes.ts#L66) | Unresolved argument of express#Router |
| 138 | `EXPRESS-022` | [src/modules/tasks/routes.ts:69](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/routes.ts#L69) | Unresolved argument of express#Router |
| 139 | `EXPRESS-022` | [src/modules/tasks/routes.ts:72](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/routes.ts#L72) | Unresolved argument of express#Router |
| 140 | `EXPRESS-022` | [src/modules/tasks/routes.ts:75](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/routes.ts#L75) | Unresolved argument of express#Router |
| 141 | `EXPRESS-022` | [src/modules/tasks/routes.ts:83](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/routes.ts#L83) | Unresolved argument of express#Router |
| 142 | `EXPRESS-022` | [src/modules/tasks/routes.ts:84](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/routes.ts#L84) | Unresolved argument of express#Router |
| 143 | `EXPRESS-022` | [src/modules/tasks/routes.ts:85](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/routes.ts#L85) | Unresolved argument of express#Router |
| 144 | `EXPRESS-022` | [src/modules/tasks/routes.ts:93](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/routes.ts#L93) | Unresolved argument of express#Router |
| 145 | `EXPRESS-022` | [src/modules/tasks/routes.ts:94](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/routes.ts#L94) | Unresolved argument of express#Router |
| 146 | `EXPRESS-022` | [src/modules/tasks/routes.ts:100](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/routes.ts#L100) | Unresolved argument of express#Router |
| 147 | `EXPRESS-022` | [src/modules/tasks/routes.ts:109](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/routes.ts#L109) | Unresolved argument of express#Router |
| 148 | `EXPRESS-022` | [src/modules/tasks/tests/integration/submission-rate-limit.test.ts:33](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/tests/integration/submission-rate-limit.test.ts#L33) | Unresolved argument of express#default |
| 149 | `EXPRESS-022` | [src/modules/tasks/tests/integration/submission-rate-limit.test.ts:51](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/tests/integration/submission-rate-limit.test.ts#L51) | Unresolved argument of express#default |
| 150 | `EXPRESS-022` | [src/modules/tasks/tests/integration/submission-rate-limit.test.ts:88](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tasks/tests/integration/submission-rate-limit.test.ts#L88) | Unresolved argument of express#default |
| 151 | `EXPRESS-022` | [src/modules/tax-rules/routes.ts:31](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tax-rules/routes.ts#L31) | Unresolved argument of express#Router |
| 152 | `EXPRESS-022` | [src/modules/tax-rules/routes.ts:32](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tax-rules/routes.ts#L32) | Unresolved argument of express#Router |
| 153 | `EXPRESS-022` | [src/modules/tax-rules/routes.ts:34](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tax-rules/routes.ts#L34) | Unresolved argument of express#Router |
| 154 | `EXPRESS-022` | [src/modules/tax-rules/routes.ts:40](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tax-rules/routes.ts#L40) | Unresolved argument of express#Router |
| 155 | `EXPRESS-022` | [src/modules/tax-rules/routes.ts:42](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tax-rules/routes.ts#L42) | Unresolved argument of express#Router |
| 156 | `EXPRESS-022` | [src/modules/tax-rules/routes.ts:48](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/tax-rules/routes.ts#L48) | Unresolved argument of express#Router |
| 157 | `EXPRESS-022` | [src/modules/users/routes.ts:80](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/routes.ts#L80) | Unresolved argument of express#Router |
| 158 | `EXPRESS-022` | [src/modules/users/routes.ts:83](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/routes.ts#L83) | Unresolved argument of express#Router |
| 159 | `EXPRESS-022` | [src/modules/users/routes.ts:86](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/routes.ts#L86) | Unresolved argument of express#Router |
| 160 | `EXPRESS-022` | [src/modules/users/routes.ts:96](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/routes.ts#L96) | Unresolved argument of express#Router |
| 161 | `EXPRESS-022` | [src/modules/users/routes.ts:99](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/routes.ts#L99) | Unresolved argument of express#Router |
| 162 | `EXPRESS-022` | [src/modules/users/routes.ts:102](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/routes.ts#L102) | Unresolved argument of express#Router |
| 163 | `EXPRESS-022` | [src/modules/users/routes.ts:111](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/routes.ts#L111) | Unresolved argument of express#Router |
| 164 | `EXPRESS-022` | [src/modules/users/routes.ts:117](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/routes.ts#L117) | Unresolved argument of express#Router |
| 165 | `EXPRESS-022` | [src/modules/users/routes.ts:123](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/routes.ts#L123) | Unresolved argument of express#Router |
| 166 | `EXPRESS-022` | [src/modules/users/routes.ts:131](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/routes.ts#L131) | Unresolved argument of express#Router |
| 167 | `EXPRESS-022` | [src/modules/users/routes.ts:134](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/routes.ts#L134) | Unresolved argument of express#Router |
| 168 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:39](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L39) | Unresolved argument of express#Router |
| 169 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:46](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L46) | Unresolved argument of express#Router |
| 170 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:53](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L53) | Unresolved argument of express#Router |
| 171 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:60](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L60) | Unresolved argument of express#Router |
| 172 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:67](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L67) | Unresolved argument of express#Router |
| 173 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:74](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L74) | Unresolved argument of express#Router |
| 174 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:81](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L81) | Unresolved argument of express#Router |
| 175 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:88](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L88) | Unresolved argument of express#Router |
| 176 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:95](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L95) | Unresolved argument of express#Router |
| 177 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:102](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L102) | Unresolved argument of express#Router |
| 178 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:109](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L109) | Unresolved argument of express#Router |
| 179 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:112](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L112) | Unresolved argument of express#Router |
| 180 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:115](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L115) | Unresolved argument of express#Router |
| 181 | `EXPRESS-022` | [src/modules/webhooks/routes.ts:122](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/routes.ts#L122) | Unresolved argument of express#Router |
| 182 | `EXPRESS-022` | [tests/integration/kernel/session-failure-fails-closed.test.ts:60](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/kernel/session-failure-fails-closed.test.ts#L60) | Unresolved argument of express#default |
| 183 | `EXPRESS-022` | [tests/integration/kernel/session-failure-fails-closed.test.ts:64](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/kernel/session-failure-fails-closed.test.ts#L64) | Unresolved argument of express#default |
| 184 | `EXPRESS-022` | [tests/support/rate-limit-harness.ts:74](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/support/rate-limit-harness.ts#L74) | Unresolved argument of express#default |
| 185 | `EXPRESS-022` | [tests/unit/infrastructure/http/middlewares/rate-limit-store.test.ts:189](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/unit/infrastructure/http/middlewares/rate-limit-store.test.ts#L189) | Unresolved argument of express#default |
| 186 | `JOSE-005` | [src/modules/account/tests/contract/api.contract.test.ts:169](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/contract/api.contract.test.ts#L169) | Unresolved argument of jose#decodeJwt |
| 187 | `JOSE-005` | [src/modules/account/tests/contract/api.contract.test.ts:304](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/contract/api.contract.test.ts#L304) | Unresolved argument of jose#decodeJwt |
| 188 | `JOSE-005` | [src/modules/account/tests/contract/api.contract.test.ts:316](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/contract/api.contract.test.ts#L316) | Unresolved argument of jose#decodeJwt |
| 189 | `JOSE-005` | [src/modules/account/tests/contract/support.ts:63](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/contract/support.ts#L63) | Unresolved argument of jose#decodeJwt |
| 190 | `JOSE-005` | [src/modules/account/tests/integration/jwt.test.ts:381](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/jwt.test.ts#L381) | Unresolved argument of jose#decodeJwt |
| 191 | `JOSE-005` | [src/modules/account/tests/integration/jwt.test.ts:387](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/jwt.test.ts#L387) | Unresolved argument of jose#decodeJwt |
| 192 | `JOSE-005` | [src/modules/account/tests/integration/jwt.test.ts:400](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/jwt.test.ts#L400) | Unresolved argument of jose#decodeJwt |
| 193 | `JOSE-005` | [src/modules/account/tests/integration/jwt.test.ts:410](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/jwt.test.ts#L410) | Unresolved argument of jose#decodeJwt |
| 194 | `JOSE-005` | [src/modules/account/tests/integration/session-mint-guard.test.ts:103](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/session-mint-guard.test.ts#L103) | Unresolved argument of jose#decodeJwt |
| 195 | `JOSE-005` | [src/modules/account/tests/integration/session-modes.test.ts:226](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/session-modes.test.ts#L226) | A condition decides whether jose#decodeJwt runs |
| 196 | `JOSE-005` | [src/modules/account/tests/integration/session-modes.test.ts:1080](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/session-modes.test.ts#L1080) | Unresolved argument of jose#decodeJwt |
| 197 | `JOSE-005` | [src/modules/account/tests/integration/session-remint-amr.test.ts:36](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/session-remint-amr.test.ts#L36) | Unresolved argument of jose#decodeJwt |
| 198 | `JOSE-005` | [src/modules/account/tests/integration/two-factor.test.ts:709](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/two-factor.test.ts#L709) | Unresolved argument of jose#decodeJwt |
| 199 | `JOSE-005` | [src/modules/account/tests/integration/two-factor.test.ts:924](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/integration/two-factor.test.ts#L924) | Unresolved argument of jose#decodeJwt |
| 200 | `JOSE-005` | [src/modules/account/tests/unit/session-jwt.test.ts:350](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/session-jwt.test.ts#L350) | Unresolved argument of jose#decodeJwt |
| 201 | `JOSE-005` | [src/modules/account/tests/unit/session-jwt.test.ts:367](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/session-jwt.test.ts#L367) | Unresolved argument of jose#decodeJwt |
| 202 | `JOSE-005` | [src/modules/account/tests/unit/session-jwt.test.ts:589](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/session-jwt.test.ts#L589) | Unresolved argument of jose#decodeJwt |
| 203 | `JOSE-005` | [src/modules/account/tests/unit/session-jwt.test.ts:590](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/session-jwt.test.ts#L590) | Unresolved argument of jose#decodeJwt |
| 204 | `JOSE-005` | [src/modules/account/tests/unit/session-jwt.test.ts:603](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/session-jwt.test.ts#L603) | Unresolved argument of jose#decodeJwt |
| 205 | `JOSE-005` | [src/modules/account/tests/unit/session-jwt.test.ts:614](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/session-jwt.test.ts#L614) | Unresolved argument of jose#decodeJwt |
| 206 | `JOSE-005` | [src/modules/account/tests/unit/session-jwt.test.ts:625](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/session-jwt.test.ts#L625) | Unresolved argument of jose#decodeJwt |
| 207 | `JOSE-005` | [src/modules/account/tests/unit/session-jwt.test.ts:626](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/session-jwt.test.ts#L626) | Unresolved argument of jose#decodeJwt |
| 208 | `JOSE-005` | [src/modules/account/tests/unit/session-jwt.test.ts:679](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/session-jwt.test.ts#L679) | Unresolved argument of jose#decodeJwt |
| 209 | `JOSE-005` | [src/modules/account/tests/unit/session-jwt.test.ts:698](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/session-jwt.test.ts#L698) | Unresolved argument of jose#decodeJwt |
| 210 | `JOSE-005` | [src/modules/account/tests/unit/session-jwt.test.ts:701](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/session-jwt.test.ts#L701) | Unresolved argument of jose#decodeJwt |
| 211 | `JOSE-005` | [src/modules/account/tests/unit/session-jwt.test.ts:712](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/session-jwt.test.ts#L712) | Unresolved argument of jose#decodeJwt |
| 212 | `JOSE-005` | [tests/support/session-epoch.ts:23](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/support/session-epoch.ts#L23) | Unresolved argument of jose#decodeJwt |
| 213 | `JOSE-011` | [src/modules/account/tests/unit/oauth-google.test.ts:62](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/tests/unit/oauth-google.test.ts#L62) | Unresolved argument of jose#SignJWT |
| 214 | `MONGOOSE-006` | [src/modules/inventory/tests/integration/multi-line-reserve.property.test.ts:119](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/inventory/tests/integration/multi-line-reserve.property.test.ts#L119) | Unresolved argument of mongoose#model |
| 215 | `MONGOOSE-006` | [src/modules/orders/tests/factories.ts:146](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/tests/factories.ts#L146) | A condition decides whether mongoose#model runs |
| 216 | `MONGOOSE-007` | [src/infrastructure/persistence/job-store.ts:288](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/persistence/job-store.ts#L288) | A condition decides whether mongoose#model runs |
| 217 | `MONGOOSE-007` | [src/modules/account/repository.ts:533](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/account/repository.ts#L533) | A condition decides whether mongoose#model runs |
| 218 | `MONGOOSE-007` | [src/modules/locales/repository.ts:356](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/locales/repository.ts#L356) | A condition decides whether mongoose#model runs |
| 219 | `MONGOOSE-007` | [src/modules/locales/repository.ts:368](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/locales/repository.ts#L368) | A condition decides whether mongoose#model runs |
| 220 | `MONGOOSE-007` | [src/modules/zammad/tests/real-zammad/journeys.test.ts:285](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/zammad/tests/real-zammad/journeys.test.ts#L285) | Unresolved argument of mongoose#model |
| 221 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:123](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/job-drain.test.ts#L123) | Unresolved argument of mongoose#model |
| 222 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:132](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/job-drain.test.ts#L132) | Unresolved argument of mongoose#model |
| 223 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:141](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/job-drain.test.ts#L141) | Unresolved argument of mongoose#model |
| 224 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:150](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/job-drain.test.ts#L150) | Unresolved argument of mongoose#model |
| 225 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:200](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/job-drain.test.ts#L200) | Unresolved argument of mongoose#model |
| 226 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:225](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/job-drain.test.ts#L225) | Unresolved argument of mongoose#model |
| 227 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:245](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/job-drain.test.ts#L245) | Unresolved argument of mongoose#model |
| 228 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:268](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/job-drain.test.ts#L268) | Unresolved argument of mongoose#model |
| 229 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:275](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/job-drain.test.ts#L275) | Unresolved argument of mongoose#model |
| 230 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:289](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/job-drain.test.ts#L289) | Unresolved argument of mongoose#model |
| 231 | `MONGOOSE-009` | [src/modules/orders/tests/factories.ts:146](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/tests/factories.ts#L146) | A condition decides whether mongoose#model runs |
| 232 | `MONGOOSE-009` | [src/modules/payments/repository.ts:1273](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/repository.ts#L1273) | Cannot verify mongoose#model new, returnOriginal |
| 233 | `MONGOOSE-009` | [src/modules/users/repository.ts:817](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/repository.ts#L817) | Cannot verify mongoose#model new, returnOriginal |
| 234 | `MONGOOSE-009` | [src/modules/users/repository.ts:871](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/repository.ts#L871) | Cannot verify mongoose#model new, returnOriginal |
| 235 | `MONGOOSE-010` | [src/modules/users/model.ts:669](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/model.ts#L669) | Cannot verify mongoose#Schema background |
| 236 | `MONGOOSE-010` | [src/modules/users/model.ts:685](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/model.ts#L685) | Cannot verify mongoose#Schema background |
| 237 | `MONGOOSE-010` | [src/modules/users/model.ts:702](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/model.ts#L702) | Cannot verify mongoose#Schema background |
| 238 | `MONGOOSE-010` | [src/modules/users/model.ts:714](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/model.ts#L714) | Cannot verify mongoose#Schema background |
| 239 | `MONGOOSE-011` | [src/infrastructure/persistence/lease.ts:175](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/persistence/lease.ts#L175) | Unresolved argument of mongoose#model |
| 240 | `MONGOOSE-011` | [src/modules/cart/repository.ts:244](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/cart/repository.ts#L244) | Unresolved argument of mongoose#model |
| 241 | `MONGOOSE-011` | [src/modules/cart/repository.ts:452](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/cart/repository.ts#L452) | Unresolved argument of mongoose#model |
| 242 | `MONGOOSE-011` | [src/modules/orders/repository.ts:549](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/repository.ts#L549) | Unresolved argument of mongoose#model |
| 243 | `MONGOOSE-011` | [src/modules/orders/repository.ts:1391](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/repository.ts#L1391) | Unresolved condition argument of mongoose#model |
| 244 | `MONGOOSE-011` | [src/modules/orders/tests/factories.ts:146](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/tests/factories.ts#L146) | A condition decides whether mongoose#model runs |
| 245 | `MONGOOSE-011` | [src/modules/orders/tests/factories.ts:239](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/tests/factories.ts#L239) | Unresolved argument of mongoose#model |
| 246 | `MONGOOSE-011` | [src/modules/orders/tests/factories.ts:253](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/tests/factories.ts#L253) | Unresolved argument of mongoose#model |
| 247 | `MONGOOSE-011` | [src/modules/orders/tests/integration/fulfillment-filter.test.ts:35](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/orders/tests/integration/fulfillment-filter.test.ts#L35) | A condition decides whether mongoose#model runs |
| 248 | `MONGOOSE-011` | [src/modules/payments/repository.ts:1256](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/repository.ts#L1256) | Unresolved argument of mongoose#model |
| 249 | `MONGOOSE-011` | [src/modules/payments/repository.ts:1273](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/payments/repository.ts#L1273) | Unresolved condition argument of mongoose#model |
| 250 | `MONGOOSE-011` | [src/modules/returns/tests/integration/proof-of-sending.test.ts:457](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/returns/tests/integration/proof-of-sending.test.ts#L457) | A condition decides whether mongoose#model runs |
| 251 | `MONGOOSE-011` | [src/modules/users/repository.ts:315](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/repository.ts#L315) | Unresolved argument of mongoose#model |
| 252 | `MONGOOSE-011` | [src/modules/users/repository.ts:817](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/repository.ts#L817) | Unresolved condition argument of mongoose#model |
| 253 | `MONGOOSE-011` | [src/modules/users/repository.ts:871](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/repository.ts#L871) | Unresolved condition argument of mongoose#model |
| 254 | `MONGOOSE-011` | [src/modules/users/repository.ts:1073](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/users/repository.ts#L1073) | A condition decides whether mongoose#model runs |
| 255 | `MONGOOSE-011` | [src/modules/webhooks/repository.ts:332](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/modules/webhooks/repository.ts#L332) | Unresolved argument of mongoose#model |
| 256 | `MONGOOSE-012` | [src/infrastructure/runtime/database.ts:169](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/runtime/database.ts#L169) | Unresolved argument of mongoose#default.connect |
| 257 | `MULTER-002` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/http/middlewares/upload.ts#L187) | Unresolved argument of multer#default |
| 258 | `MULTER-003` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default streamHandler |
| 259 | `MULTER-004` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default limits.fileSize |
| 260 | `MULTER-005` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default limits.parts |
| 261 | `MULTER-006` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default limits.files |
| 262 | `MULTER-007` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default limits.fields |
| 263 | `MULTER-008` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default limits |
| 264 | `MULTER-009` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default fileFilter |
| 265 | `NODEMAILER-009` | [src/infrastructure/adapters/smtp-transport.ts:52](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/smtp-transport.ts#L52) | Cannot verify nodemailer#createTransport secure |
| 266 | `REDIS-002` | [src/infrastructure/adapters/redis.ts:107](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/redis.ts#L107) | Cannot verify redis#createClient unstableResp3, unstableResp3Modules |
| 267 | `REDIS-003` | [src/infrastructure/adapters/redis.ts:107](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/redis.ts#L107) | Cannot verify redis#createClient RESP |
| 268 | `REDIS-006` | [src/infrastructure/adapters/redis.ts:107](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/redis.ts#L107) | Cannot verify redis#createClient RESP |
| 269 | `REDIS-007` | [src/infrastructure/adapters/redis.ts:107](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/redis.ts#L107) | Cannot verify redis#createClient emitInvalidate |
| 270 | `REDIS-008` | [src/infrastructure/adapters/redis.ts:107](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/adapters/redis.ts#L107) | Cannot verify redis#createClient RESP |
| 271 | `SUPERTEST-001` | [tests/integration/app-without-modules.test.ts:104](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/app-without-modules.test.ts#L104) | Unresolved argument of supertest#default |
| 272 | `SUPERTEST-007` | [tests/integration/concurrency/payment-races.test.ts:294](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/concurrency/payment-races.test.ts#L294) | A condition decides whether supertest#default runs |
| 273 | `SUPERTEST-007` | [tests/integration/concurrency/payment-races.test.ts:295](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/concurrency/payment-races.test.ts#L295) | A condition decides whether supertest#default runs |
| 274 | `SUPERTEST-007` | [tests/integration/journeys/bought-returned-refunded.test.ts:62](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/journeys/bought-returned-refunded.test.ts#L62) | Unresolved argument of supertest#default |
| 275 | `SUPERTEST-007` | [tests/integration/journeys/bought-returned-refunded.test.ts:169](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/integration/journeys/bought-returned-refunded.test.ts#L169) | A condition decides whether supertest#default runs |
| 276 | `SUPERTEST-007` | [tests/support/journey-orders.ts:136](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/tests/support/journey-orders.ts#L136) | Unresolved argument of supertest#default |
| 277 | `ZOD-023` | [src/infrastructure/config/fields.ts:147](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/config/fields.ts#L147) | Unresolved argument of zod#z.preprocess |
| 278 | `ZOD-027` | [src/infrastructure/http/frontend-link.ts:41](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/http/frontend-link.ts#L41) | Unresolved argument of zod#z.object |
| 279 | `ZOD-056` | [src/infrastructure/config/fields.ts:186](https://github.com/Guebbit/poc-shop-backend/blob/112b9df48614fc06c8ee717fcb102fb9504a4df2/src/infrastructure/config/fields.ts#L186) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 11,553 | 6 | 0 |
| `mongoose` | 9.13.2 | 0 | 2,603 | 43 | 11 |
| `zod` | 4.6.7 | 0 | 626 | 3 | 0 |
| `express` | 5.3.0 | 0 | 250 | 165 | 15 |
| `jose` | 6.2.17 | 0 | 20 | 28 | 0 |
| `nodemailer` | 10.6.0 | 0 | 16 | 1 | 13 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 29 |
| `@aws-sdk/client-s3` | 3.1171.0 | 0 | 6 | 20 | 2 |
| `i18next` | 27.1.3 | 0 | 19 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 1 | 8 | 0 |
| `redis` | 6.3.1 | 0 | 4 | 5 | 0 |
| `cors` | 2.8.6 | 0 | 3 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **15,102** | **279** | **70** |

<details>
<summary>Results by rule (97 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 11 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 9 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 3 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 2 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 2 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 44 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 30 | 3 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 3 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 4 | 0 | 11 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 169 | 158 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 2 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 2 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 2 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 2 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 2 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 2 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 2 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 2 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 2 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 2 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 2 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 2 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 2 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 2 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 2 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-007`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304) | 0 | 4 | 0 | 0 |
| [`I18NEXT-012`](https://www.i18next.com/misc/migration-guide.md) | 0 | 4 | 0 | 0 |
| [`I18NEXT-013`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/CHANGELOG.md#L140-L142) | 0 | 4 | 0 | 0 |
| [`I18NEXT-014`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L194-L200) | 0 | 4 | 0 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 27 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 8 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 9 | 0 | 0 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 2 | 0 | 0 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 296 | 2 | 0 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 658 | 15 | 0 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 1,190 | 0 | 0 |
| [`MONGOOSE-009`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114) | 0 | 72 | 4 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 119 | 4 | 0 |
| [`MONGOOSE-011`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) | 0 | 264 | 17 | 11 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 1 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 1 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 1 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 1 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 3 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 3 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 3 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 4 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 3 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 3 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 2 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 3 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 4 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 1 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 125 | 1 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 8,019 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 3,257 | 5 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 151 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 21 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 11 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 6 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 6 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 13 | 1 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 14 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 65 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 41 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 81 | 0 | 0 |
| [`ZOD-039`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2079-L2088) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 366 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No rule pack.** 102 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@actions/workflow-parser`, `@asyncapi/diff`, `@asyncapi/modelina`, `@asyncapi/parser`, `@babel/plugin-transform-modules-commonjs`, `@casl/ability`, `@casl/mongoose`, `@commitlint/cli`, `@commitlint/config-conventional`, `@eslint-community/eslint-plugin-eslint-comments`, `@eslint/js`, `@guebbit/js-toolkit`, `@guebbit/openapi-runnable-collections`, `@mdit-vue/shared`, `@opentelemetry/api`, `@opentelemetry/core`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-mongoose`, `@opentelemetry/instrumentation-redis`, `@opentelemetry/resources`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@redocly/cli`, `@sinonjs/fake-timers`, `@stoplight/prism-cli`, `@stoplight/spectral-cli`, `@stoplight/spectral-formatters`, `@stoplight/spectral-rulesets`, `@stryker-mutator/core`, `@stryker-mutator/jest-runner`, `@stylistic/eslint-plugin`, `@swc/core`, `@swc/jest`, `@types/cookie-parser`, `@types/cors`, `@types/ejs`, `@types/express`, `@types/jest`, `@types/multer`, `@types/node`, `@types/semver`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript-eslint/utils`, `altcha-lib`, `amqplib`, `bowser`, `cross-env`, `csv-stringify`, `dependency-cruiser`, `disposable-email-domains-js`, `dotenv`, `ejs`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-boundaries`, `eslint-plugin-jest`, `eslint-plugin-jsdoc`, `eslint-plugin-regexp`, `eslint-plugin-unicorn`, `express-rate-limit`, `fast-check`, `globals`, `husky`, `ibantools`, `ipaddr.js`, `jest`, `jest-environment-node`, `jiti`, `jscpd`, `knip`, `lint-staged`, `mermaid`, `minimatch`, `mongodb`, `mongodb-connection-string-url`, `mongodb-memory-server`, `nodemon`, `openapi-types`, `openid-client`, `orval`, `otplib`, `posthog-node`, `prettier`, `prom-client`, `puppeteer-core`, `rate-limit-redis`, `semver`, `sharp`, `sitemap`, `ts-jest`, `tsx`, `typescript`, `typescript-eslint`, `vitepress`, `winston`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Guebbit/poc-shop-backend.git
cd poc-shop-backend
git checkout 112b9df48614fc06c8ee717fcb102fb9504a4df2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
