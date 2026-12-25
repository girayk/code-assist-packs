# GBOHOUILI/mon_compagnon_api

The scan reported no problems. 107 of the 1,884 checks stayed open.

| | |
|---|---|
| Project | [GBOHOUILI/mon_compagnon_api](https://github.com/GBOHOUILI/mon_compagnon_api), "API Mon Compagnon" |
| Commit | [`f985774`](https://github.com/GBOHOUILI/mon_compagnon_api/tree/f98577424e4223825eff556700729fb94cf546c3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 317 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,884 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,749 | The code follows the rule |
| Open | 107 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 28 | The rule does not concern this place or the installed version |
| **Total** | **1,884** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [GBOHOUILI__mon_compagnon_api.csv](GBOHOUILI__mon_compagnon_api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 68 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 31 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **107** | |

<details>
<summary>All 107 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/core/storage/s3-file-storage.ts:46](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/storage/s3-file-storage.ts#L46) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 2 | `AWS-S3-004` | [src/core/storage/s3-file-storage.ts:48](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/storage/s3-file-storage.ts#L48) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 3 | `AWS-S3-004` | [src/core/storage/s3-file-storage.ts:54](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/storage/s3-file-storage.ts#L54) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/core/storage/s3-file-storage.ts:70](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/storage/s3-file-storage.ts#L70) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/core/storage/s3-file-storage.ts:80](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/storage/s3-file-storage.ts#L80) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-005` | [src/core/storage/s3-file-storage.ts:54](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/storage/s3-file-storage.ts#L54) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `AWS-S3-005` | [src/core/storage/s3-file-storage.ts:70](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/storage/s3-file-storage.ts#L70) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 8 | `AWS-S3-005` | [src/core/storage/s3-file-storage.ts:80](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/storage/s3-file-storage.ts#L80) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 9 | `NEST-CIRC-002` | [src/core/crypto/crypto.module.ts:9](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/crypto/crypto.module.ts#L9) | Unresolved factory cycle |
| 10 | `NEST-CIRC-002` | [src/modules/auth/auth.module.ts:75](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L75) | Unresolved factory cycle |
| 11 | `NEST-CIRC-002` | [src/modules/auth/auth.module.ts:81](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L81) | Unresolved factory cycle |
| 12 | `NEST-CIRC-002` | [src/modules/auth/auth.module.ts:89](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L89) | Unresolved factory cycle |
| 13 | `NEST-CIRC-002` | [src/modules/notifications/notifications.module.ts:29](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/notifications.module.ts#L29) | Unresolved factory cycle |
| 14 | `NEST-CIRC-002` | [src/modules/notifications/notifications.module.ts:46](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/notifications.module.ts#L46) | Unresolved factory cycle |
| 15 | `NEST-CIRC-002` | [src/modules/payments/payments.module.ts:19](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/payments/payments.module.ts#L19) | Unresolved factory cycle |
| 16 | `NEST-CIRC-003` | [src/core/crypto/crypto.module.ts:9](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/crypto/crypto.module.ts#L9) | Unresolved factory cycle |
| 17 | `NEST-CIRC-003` | [src/modules/auth/auth.module.ts:75](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L75) | Unresolved factory cycle |
| 18 | `NEST-CIRC-003` | [src/modules/auth/auth.module.ts:81](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L81) | Unresolved factory cycle |
| 19 | `NEST-CIRC-003` | [src/modules/auth/auth.module.ts:89](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L89) | Unresolved factory cycle |
| 20 | `NEST-CIRC-003` | [src/modules/notifications/notifications.module.ts:29](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/notifications.module.ts#L29) | Unresolved factory cycle |
| 21 | `NEST-CIRC-003` | [src/modules/notifications/notifications.module.ts:46](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/notifications.module.ts#L46) | Unresolved factory cycle |
| 22 | `NEST-CIRC-003` | [src/modules/payments/payments.module.ts:19](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/payments/payments.module.ts#L19) | Unresolved factory cycle |
| 23 | `NEST-DI-001` | [src/core/crypto/crypto.module.ts:11](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/crypto/crypto.module.ts#L11) | unavailable value ConfigService at src/core/crypto/crypto.module.ts:11 |
| 24 | `NEST-DI-001` | [src/core/storage/storage.module.ts:13](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/storage/storage.module.ts#L13) | unavailable value ConfigService at src/core/storage/storage.module.ts:13 |
| 25 | `NEST-DI-001` | [src/modules/auth/auth.module.ts:77](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L77) | unavailable value ConfigService at src/modules/auth/auth.module.ts:77 |
| 26 | `NEST-DI-001` | [src/modules/auth/auth.module.ts:83](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L83) | unavailable value ConfigService at src/modules/auth/auth.module.ts:83 |
| 27 | `NEST-DI-001` | [src/modules/auth/auth.module.ts:91](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L91) | unavailable value ConfigService at src/modules/auth/auth.module.ts:91 |
| 28 | `NEST-DI-001` | [src/modules/auth/auth.module.ts:108](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L108) | unavailable value ConfigService at src/modules/auth/auth.module.ts:108 |
| 29 | `NEST-DI-001` | [src/modules/notifications/notifications.module.ts:31](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/notifications.module.ts#L31) | unavailable value ConfigService at src/modules/notifications/notifications.module.ts:31 |
| 30 | `NEST-DI-001` | [src/modules/notifications/notifications.module.ts:48](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/notifications.module.ts#L48) | unavailable value ConfigService at src/modules/notifications/notifications.module.ts:48 |
| 31 | `NEST-DI-001` | [src/modules/payments/payments.module.ts:21](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/payments/payments.module.ts#L21) | unavailable value ConfigService at src/modules/payments/payments.module.ts:21 |
| 32 | `NEST-DI-002` | [src/cli/seed.ts:15](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/cli/seed.ts#L15) | Unresolved lookup lifetime |
| 33 | `NEST-DI-002` | [src/core/bootstrap.ts:13](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/bootstrap.ts#L13) | Unresolved lookup lifetime |
| 34 | `NEST-DI-003` | [src/cli/seed.ts:15](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/cli/seed.ts#L15) | Unresolved lookup lifetime |
| 35 | `NEST-DI-003` | [src/core/bootstrap.ts:13](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/bootstrap.ts#L13) | Unresolved lookup lifetime |
| 36 | `NEST-DI-006` | [src/core/crypto/crypto.module.ts:11](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/crypto/crypto.module.ts#L11) | unavailable value ConfigService at src/core/crypto/crypto.module.ts:11 |
| 37 | `NEST-DI-006` | [src/core/prisma/prisma.service.ts:16](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/prisma/prisma.service.ts#L16) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/core/storage/storage.module.ts:13](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/storage/storage.module.ts#L13) | unavailable value ConfigService at src/core/storage/storage.module.ts:13 |
| 39 | `NEST-DI-006` | [src/modules/auth/auth.controller.ts:47](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.controller.ts#L47) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/modules/auth/auth.guard.ts:22](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.guard.ts#L22) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/modules/auth/auth.module.ts:77](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L77) | unavailable value ConfigService at src/modules/auth/auth.module.ts:77 |
| 42 | `NEST-DI-006` | [src/modules/auth/auth.module.ts:83](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L83) | unavailable value ConfigService at src/modules/auth/auth.module.ts:83 |
| 43 | `NEST-DI-006` | [src/modules/auth/auth.module.ts:91](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L91) | unavailable value ConfigService at src/modules/auth/auth.module.ts:91 |
| 44 | `NEST-DI-006` | [src/modules/auth/auth.module.ts:108](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L108) | unavailable value ConfigService at src/modules/auth/auth.module.ts:108 |
| 45 | `NEST-DI-006` | [src/modules/auth/mfa/mfa.controller.ts:45](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/mfa/mfa.controller.ts#L45) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/modules/auth/otp/whatsapp-webhook.controller.ts:54](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/otp/whatsapp-webhook.controller.ts#L54) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [src/modules/auth/tokens/access-token.service.ts:27](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/tokens/access-token.service.ts#L27) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [src/modules/auth/tokens/refresh-token.service.ts:26](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/tokens/refresh-token.service.ts#L26) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [src/modules/jobs/jobs.service.ts:29](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/jobs/jobs.service.ts#L29) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [src/modules/notifications/email/email.service.ts:30](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/email/email.service.ts#L30) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [src/modules/notifications/email/mail-outbox.service.ts:25](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/email/mail-outbox.service.ts#L25) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [src/modules/notifications/notifications.module.ts:31](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/notifications.module.ts#L31) | unavailable value ConfigService at src/modules/notifications/notifications.module.ts:31 |
| 53 | `NEST-DI-006` | [src/modules/notifications/notifications.module.ts:48](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/notifications.module.ts#L48) | unavailable value ConfigService at src/modules/notifications/notifications.module.ts:48 |
| 54 | `NEST-DI-006` | [src/modules/notifications/notifications.service.ts:34](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/notifications.service.ts#L34) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [src/modules/payments/payments.controller.ts:49](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/payments/payments.controller.ts#L49) | Unsupported or implicit key |
| 56 | `NEST-DI-006` | [src/modules/payments/payments.module.ts:21](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/payments/payments.module.ts#L21) | unavailable value ConfigService at src/modules/payments/payments.module.ts:21 |
| 57 | `NEST-DI-006` | [src/modules/referrals/referrals.service.ts:42](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/referrals/referrals.service.ts#L42) | Unsupported or implicit key |
| 58 | `NEST-DI-006` | [src/modules/seniors/invitations.service.ts:46](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/seniors/invitations.service.ts#L46) | Unsupported or implicit key |
| 59 | `NEST-DI-009` | [src/core/crypto/crypto.module.ts:11](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/crypto/crypto.module.ts#L11) | unavailable value ConfigService at src/core/crypto/crypto.module.ts:11 |
| 60 | `NEST-DI-009` | [src/core/storage/storage.module.ts:13](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/storage/storage.module.ts#L13) | unavailable value ConfigService at src/core/storage/storage.module.ts:13 |
| 61 | `NEST-DI-009` | [src/modules/auth/auth.guard.ts:22](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.guard.ts#L22) | Unsupported or implicit key |
| 62 | `NEST-DI-009` | [src/modules/auth/auth.module.ts:77](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L77) | unavailable value ConfigService at src/modules/auth/auth.module.ts:77 |
| 63 | `NEST-DI-009` | [src/modules/auth/auth.module.ts:83](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L83) | unavailable value ConfigService at src/modules/auth/auth.module.ts:83 |
| 64 | `NEST-DI-009` | [src/modules/auth/auth.module.ts:91](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L91) | unavailable value ConfigService at src/modules/auth/auth.module.ts:91 |
| 65 | `NEST-DI-009` | [src/modules/auth/auth.module.ts:108](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L108) | unavailable value ConfigService at src/modules/auth/auth.module.ts:108 |
| 66 | `NEST-DI-009` | [src/modules/notifications/notifications.module.ts:31](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/notifications.module.ts#L31) | unavailable value ConfigService at src/modules/notifications/notifications.module.ts:31 |
| 67 | `NEST-DI-009` | [src/modules/notifications/notifications.module.ts:48](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/notifications/notifications.module.ts#L48) | unavailable value ConfigService at src/modules/notifications/notifications.module.ts:48 |
| 68 | `NEST-DI-009` | [src/modules/payments/payments.module.ts:21](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/payments/payments.module.ts#L21) | unavailable value ConfigService at src/modules/payments/payments.module.ts:21 |
| 69 | `NEST-GLOBAL-001` | [src/app.module.ts:73](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L73) | Unresolved shared registration |
| 70 | `NEST-GLOBAL-002` | [src/app.module.ts:73](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L73) | Unresolved shared registration |
| 71 | `NEST-GLOBAL-003` | [src/app.module.ts:73](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L73) | Unresolved shared registration |
| 72 | `NEST-INT-001` | [src/modules/companions/documents.controller.ts:61](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/companions/documents.controller.ts#L61) | Unresolved callable member intercept |
| 73 | `NEST-INT-001` | [src/modules/visits/photos.controller.ts:60](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/visits/photos.controller.ts#L60) | Unresolved callable member intercept |
| 74 | `NEST-MOD-001` | [src/app.module.ts:36](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L36) | Unresolved import marker |
| 75 | `NEST-MOD-001` | [src/app.module.ts:37](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L37) | Unresolved import marker |
| 76 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:51](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L51) | Unresolved import marker |
| 77 | `NEST-MOD-002` | [src/app.module.ts:36](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L36) | Unresolved import marker |
| 78 | `NEST-MOD-002` | [src/app.module.ts:37](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L37) | Unresolved import marker |
| 79 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:51](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L51) | Unresolved import marker |
| 80 | `NEST-MOD-003` | [src/app.module.ts:36](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L36) | Unresolved import marker |
| 81 | `NEST-MOD-003` | [src/app.module.ts:37](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L37) | Unresolved import marker |
| 82 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:51](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L51) | Unresolved import marker |
| 83 | `NEST-MOD-004` | [src/app.module.ts:36](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L36) | Unresolved collection entry |
| 84 | `NEST-MOD-004` | [src/app.module.ts:37](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L37) | Unresolved collection entry |
| 85 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:51](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L51) | Unresolved collection entry |
| 86 | `NEST-MOD-005` | [src/app.module.ts:36](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L36) | Unresolved collection entry |
| 87 | `NEST-MOD-005` | [src/app.module.ts:37](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L37) | Unresolved collection entry |
| 88 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:51](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.module.ts#L51) | Unresolved collection entry |
| 89 | `NEST-PRV-001` | [src/app.module.ts:73](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/app.module.ts#L73) | Unresolved registration strategy |
| 90 | `NEST-REFLECTOR-001` | [src/core/openapi/openapi.ts:42](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/openapi/openapi.ts#L42) | Unresolved argument of @nestjs/core#Reflector |
| 91 | `NEST-REFLECTOR-001` | [src/core/openapi/openapi.ts:43](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/openapi/openapi.ts#L43) | Unresolved argument of @nestjs/core#Reflector |
| 92 | `NEST-REFLECTOR-001` | [src/core/openapi/openapi.ts:44](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/openapi/openapi.ts#L44) | Unresolved argument of @nestjs/core#Reflector |
| 93 | `NEST-REFLECTOR-001` | [src/core/openapi/openapi.ts:45](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/core/openapi/openapi.ts#L45) | Unresolved argument of @nestjs/core#Reflector |
| 94 | `NEST-REFLECTOR-001` | [src/modules/auth/auth.guard.ts:29](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.guard.ts#L29) | Unresolved argument of @nestjs/core#Reflector |
| 95 | `NEST-REFLECTOR-001` | [src/modules/auth/auth.guard.ts:50](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.guard.ts#L50) | Unresolved argument of @nestjs/core#Reflector |
| 96 | `NEST-REFLECTOR-001` | [src/modules/auth/auth.guard.ts:54](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.guard.ts#L54) | Unresolved argument of @nestjs/core#Reflector |
| 97 | `NEST-REFLECTOR-001` | [src/modules/auth/auth.guard.ts:64](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/auth/auth.guard.ts#L64) | Unresolved argument of @nestjs/core#Reflector |
| 98 | `PGBOSS-003` | [src/modules/jobs/jobs.service.ts:44](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/jobs/jobs.service.ts#L44) | Unresolved argument of pg-boss#PgBoss |
| 99 | `PGBOSS-003` | [src/modules/jobs/jobs.service.ts:48](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/jobs/jobs.service.ts#L48) | Unresolved argument of pg-boss#PgBoss |
| 100 | `PGBOSS-003` | [src/modules/jobs/jobs.service.ts:52](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/jobs/jobs.service.ts#L52) | Unresolved argument of pg-boss#PgBoss |
| 101 | `PGBOSS-003` | [src/modules/jobs/jobs.service.ts:58](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/jobs/jobs.service.ts#L58) | Unresolved argument of pg-boss#PgBoss |
| 102 | `PGBOSS-003` | [src/modules/jobs/jobs.service.ts:63](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/jobs/jobs.service.ts#L63) | Unresolved argument of pg-boss#PgBoss |
| 103 | `PGBOSS-004` | [src/modules/jobs/jobs.service.ts:43](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/jobs/jobs.service.ts#L43) | Unresolved argument of pg-boss#PgBoss |
| 104 | `PGBOSS-004` | [src/modules/jobs/jobs.service.ts:47](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/jobs/jobs.service.ts#L47) | Unresolved argument of pg-boss#PgBoss |
| 105 | `PGBOSS-004` | [src/modules/jobs/jobs.service.ts:51](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/jobs/jobs.service.ts#L51) | Unresolved argument of pg-boss#PgBoss |
| 106 | `PGBOSS-004` | [src/modules/jobs/jobs.service.ts:57](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/jobs/jobs.service.ts#L57) | Unresolved argument of pg-boss#PgBoss |
| 107 | `PGBOSS-004` | [src/modules/jobs/jobs.service.ts:62](https://github.com/GBOHOUILI/mon_compagnon_api/blob/f98577424e4223825eff556700729fb94cf546c3/src/modules/jobs/jobs.service.ts#L62) | Unresolved argument of pg-boss#PgBoss |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 1,066 | 89 | 2 |
| `supertest` | 7.3.2 | 0 | 650 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 20 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1186.0 | 0 | 1 | 8 | 6 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `pg-boss` | 12.41.0 | 0 | 1 | 10 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 6 | 0 | 2 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `@nestjs/testing` | 12.6.3 | 0 | 2 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `@prisma/client` | 7.10.1 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,749** | **107** | **28** |

<details>
<summary>Results by rule (67 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 5 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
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
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 7 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 7 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 35 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 4 | 9 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 259 | 23 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 272 | 10 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 4 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 63 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 63 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 63 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 63 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 63 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 97 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 35 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 26 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 17 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 8 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 9 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 9 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PGBOSS-003`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) | 0 | 0 | 5 | 0 |
| [`PGBOSS-004`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/scheduling.md#L151-L160) | 0 | 0 | 5 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 45 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 24 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 206 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 74 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 140 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 161 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@prisma/client`, `cookie-parser`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@types/cookie-parser`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `argon2`, `class-transformer`, `class-validator`, `dotenv`, `oxlint`, `oxlint-tsgolint`, `prettier`, `prisma`, `reflect-metadata`, `sharp`, `source-map-support`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/GBOHOUILI/mon_compagnon_api.git
cd mon_compagnon_api
git checkout f98577424e4223825eff556700729fb94cf546c3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
