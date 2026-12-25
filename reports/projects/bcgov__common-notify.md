# bcgov/common-notify

The scan reported no problems. 197 of the 6,142 checks stayed open.

| | |
|---|---|
| Project | [bcgov/common-notify](https://github.com/bcgov/common-notify), "Root package.json for CI compatibility. All code is in subfolders." |
| Commit | [`7dd4196`](https://github.com/bcgov/common-notify/tree/7dd41968fce328d3d560b24a2fae9f7b020aa225) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,096 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,142 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5,523 | The code follows the rule |
| Open | 197 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 422 | The rule does not concern this place or the installed version |
| **Total** | **6,142** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bcgov__common-notify.csv.gz](bcgov__common-notify.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 191 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **197** | |

<details>
<summary>All 197 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [backend/src/api/attachment/s3-attachment-storage.service.ts:44](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/attachment/s3-attachment-storage.service.ts#L44) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [backend/src/api/attachment/s3-attachment-storage.service.ts:98](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/attachment/s3-attachment-storage.service.ts#L98) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 3 | `AWS-S3-004` | [backend/src/api/attachment/s3-attachment-storage.service.ts:129](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/attachment/s3-attachment-storage.service.ts#L129) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [backend/src/api/attachment/s3-attachment-storage.service.ts:149](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/attachment/s3-attachment-storage.service.ts#L149) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-005` | [backend/src/api/attachment/s3-attachment-storage.service.ts:44](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/attachment/s3-attachment-storage.service.ts#L44) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 6 | `AWS-S3-005` | [backend/src/api/attachment/s3-attachment-storage.service.ts:98](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/attachment/s3-attachment-storage.service.ts#L98) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 7 | `AWS-S3-005` | [backend/src/api/attachment/s3-attachment-storage.service.ts:129](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/attachment/s3-attachment-storage.service.ts#L129) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 8 | `AWS-S3-005` | [backend/src/api/attachment/s3-attachment-storage.service.ts:149](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/attachment/s3-attachment-storage.service.ts#L149) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 9 | `AWS-S3-007` | [backend/src/api/attachment/attachment.module.ts:18](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/attachment/attachment.module.ts#L18) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 10 | `AWS-S3-008` | [backend/src/api/attachment/attachment.module.ts:18](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/attachment/attachment.module.ts#L18) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 11 | `AXIOS-006` | [frontend/src/common/api.ts:171](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/common/api.ts#L171) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 12 | `AXIOS-006` | [frontend/src/common/api.ts:187](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/common/api.ts#L187) | Cannot verify axios#default.delete baseUrl, withXsrfToken |
| 13 | `AXIOS-007` | [frontend/src/common/api.ts:200](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/common/api.ts#L200) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 14 | `AXIOS-009` | [frontend/src/common/api.ts:171](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/common/api.ts#L171) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 15 | `AXIOS-009` | [frontend/src/common/api.ts:187](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/common/api.ts#L187) | Cannot verify axios#default.delete transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 16 | `AXIOS-010` | [frontend/src/common/api.ts:200](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/common/api.ts#L200) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 17 | `AXIOS-012` | [frontend/src/common/api.ts:171](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/common/api.ts#L171) | Cannot verify axios#default.get validateStatus |
| 18 | `AXIOS-012` | [frontend/src/common/api.ts:187](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/common/api.ts#L187) | Cannot verify axios#default.delete validateStatus |
| 19 | `AXIOS-013` | [frontend/src/common/api.ts:200](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/common/api.ts#L200) | Cannot verify axios#default.post validateStatus |
| 20 | `BULLMQ-002` | [backend/src/queue/redis-connection.ts:92](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/queue/redis-connection.ts#L92) | Unresolved argument of bullmq#Queue |
| 21 | `BULLMQ-003` | [backend/src/queue/redis-connection.ts:114](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/queue/redis-connection.ts#L114) | Unresolved argument of bullmq#Worker |
| 22 | `BULLMQ-004` | [backend/src/queue/redis-connection.ts:128](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/queue/redis-connection.ts#L128) | Unresolved argument of bullmq#QueueEvents |
| 23 | `NEST-FILTER-001` | [backend/src/api/gc-notify/gc-notify.controller.ts:51](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/gc-notify/gc-notify.controller.ts#L51) | Unproven argument context |
| 24 | `NEST-GUARD-002` | [backend/src/app.ts:47](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/app.ts#L47) | Unproven argument context |
| 25 | `NEST-PASSPORT-001` | [backend/src/auth/auth.jwt-strategy.ts:21](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/auth/auth.jwt-strategy.ts#L21) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 26 | `NEST-PIPE-002` | [backend/src/app.ts:35](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/app.ts#L35) | Unproven argument context |
| 27 | `NEST-REFLECTOR-001` | [backend/src/api/admin/cstar/cstar-tenant-admin.guard.ts:47](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/admin/cstar/cstar-tenant-admin.guard.ts#L47) | Unresolved argument of @nestjs/core#Reflector |
| 28 | `NEST-REFLECTOR-001` | [backend/src/common/guards/auth.jwt-guard.ts:30](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/common/guards/auth.jwt-guard.ts#L30) | Unresolved argument of @nestjs/core#Reflector |
| 29 | `NEST-REFLECTOR-001` | [backend/src/common/guards/feature-flag.guard.ts:43](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/common/guards/feature-flag.guard.ts#L43) | Unresolved argument of @nestjs/core#Reflector |
| 30 | `NEST-REFLECTOR-001` | [backend/src/common/guards/notify-admin.guard.ts:43](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/common/guards/notify-admin.guard.ts#L43) | Unresolved argument of @nestjs/core#Reflector |
| 31 | `NEST-REFLECTOR-001` | [backend/src/common/guards/notify-frontend-role.guard.ts:88](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/common/guards/notify-frontend-role.guard.ts#L88) | Unresolved argument of @nestjs/core#Reflector |
| 32 | `NEST-REFLECTOR-002` | [backend/src/api/notify/notify-preview.interceptor.ts:37](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notify/notify-preview.interceptor.ts#L37) | Unresolved argument of @nestjs/core#Reflector |
| 33 | `NEST-TEST-001` | [backend/src/app.controller.spec.ts:15](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/app.controller.spec.ts#L15) | Unresolved lookup lifetime |
| 34 | `NEST-TEST-001` | [backend/src/app.controller.spec.ts:15](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/app.controller.spec.ts#L15) | Unresolved lookup lifetime |
| 35 | `NEST-TEST-001` | [backend/src/metrics.controller.spec.ts:26](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/metrics.controller.spec.ts#L26) | Unresolved lookup lifetime |
| 36 | `NEST-TEST-001` | [backend/src/metrics.controller.spec.ts:26](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/metrics.controller.spec.ts#L26) | Unresolved lookup lifetime |
| 37 | `NODEMAILER-009` | [backend/src/adapters/implementations/delivery/email/nodemailer/nodemailer-email.adapter.ts:19](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/adapters/implementations/delivery/email/nodemailer/nodemailer-email.adapter.ts#L19) | Cannot verify nodemailer#createTransport secure |
| 38 | `PG-001` | [backend/test/ministry-logo-migration.e2e-spec.ts:13](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L13) | Unresolved argument of pg#Client |
| 39 | `PG-001` | [backend/test/ministry-logo-migration.e2e-spec.ts:21](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L21) | Unresolved argument of pg#Client |
| 40 | `PG-001` | [backend/test/ministry-logo-migration.e2e-spec.ts:58](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L58) | Unresolved argument of pg#Client |
| 41 | `PG-001` | [backend/test/ministry-logo-migration.e2e-spec.ts:59](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L59) | Unresolved argument of pg#Client |
| 42 | `PG-001` | [backend/test/ministry-logo-migration.e2e-spec.ts:121](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L121) | Unresolved argument of pg#Client |
| 43 | `PG-004` | [backend/test/ministry-logo-migration.e2e-spec.ts:13](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L13) | Unresolved argument of pg#Client |
| 44 | `PG-004` | [backend/test/ministry-logo-migration.e2e-spec.ts:21](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L21) | Unresolved argument of pg#Client |
| 45 | `PG-004` | [backend/test/ministry-logo-migration.e2e-spec.ts:58](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L58) | Unresolved argument of pg#Client |
| 46 | `PG-004` | [backend/test/ministry-logo-migration.e2e-spec.ts:59](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L59) | Unresolved argument of pg#Client |
| 47 | `PG-004` | [backend/test/ministry-logo-migration.e2e-spec.ts:121](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L121) | Unresolved argument of pg#Client |
| 48 | `PG-006` | [backend/test/ministry-logo-migration.e2e-spec.ts:13](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L13) | Unresolved argument of pg#Client |
| 49 | `PG-006` | [backend/test/ministry-logo-migration.e2e-spec.ts:21](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L21) | Unresolved argument of pg#Client |
| 50 | `PG-006` | [backend/test/ministry-logo-migration.e2e-spec.ts:58](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L58) | Unresolved argument of pg#Client |
| 51 | `PG-006` | [backend/test/ministry-logo-migration.e2e-spec.ts:59](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L59) | Unresolved argument of pg#Client |
| 52 | `PG-006` | [backend/test/ministry-logo-migration.e2e-spec.ts:121](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L121) | Unresolved argument of pg#Client |
| 53 | `PG-008` | [backend/test/ministry-logo-migration.e2e-spec.ts:13](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L13) | Cannot verify pg#Client text |
| 54 | `PG-008` | [backend/test/ministry-logo-migration.e2e-spec.ts:21](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L21) | Cannot verify pg#Client text |
| 55 | `PG-008` | [backend/test/ministry-logo-migration.e2e-spec.ts:58](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L58) | Cannot verify pg#Client text |
| 56 | `PG-008` | [backend/test/ministry-logo-migration.e2e-spec.ts:59](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L59) | Cannot verify pg#Client text |
| 57 | `PG-008` | [backend/test/ministry-logo-migration.e2e-spec.ts:121](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L121) | Cannot verify pg#Client text |
| 58 | `PG-010` | [backend/test/ministry-logo-migration.e2e-spec.ts:13](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L13) | Unresolved argument of pg#Client |
| 59 | `PG-010` | [backend/test/ministry-logo-migration.e2e-spec.ts:21](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L21) | Unresolved argument of pg#Client |
| 60 | `PG-010` | [backend/test/ministry-logo-migration.e2e-spec.ts:58](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L58) | Unresolved argument of pg#Client |
| 61 | `PG-010` | [backend/test/ministry-logo-migration.e2e-spec.ts:59](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L59) | Unresolved argument of pg#Client |
| 62 | `PG-010` | [backend/test/ministry-logo-migration.e2e-spec.ts:121](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L121) | Unresolved argument of pg#Client |
| 63 | `PG-011` | [backend/test/ministry-logo-migration.e2e-spec.ts:19](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/ministry-logo-migration.e2e-spec.ts#L19) | Cannot verify pg#Client sslnegotiation |
| 64 | `RTK-001` | [frontend/src/redux/store.ts:49](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/store.ts#L49) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 65 | `RTK-009` | [frontend/src/redux/slices/adminNotifications.slice.ts:48](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/adminNotifications.slice.ts#L48) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 66 | `RTK-009` | [frontend/src/redux/slices/adminTenants.slice.ts:26](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/adminTenants.slice.ts#L26) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 67 | `RTK-009` | [frontend/src/redux/slices/apiKeys.slice.ts:55](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/apiKeys.slice.ts#L55) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 68 | `RTK-009` | [frontend/src/redux/slices/auth.slice.ts:20](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/auth.slice.ts#L20) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 69 | `RTK-009` | [frontend/src/redux/slices/codeTables.slice.ts:17](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/codeTables.slice.ts#L17) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 70 | `RTK-009` | [frontend/src/redux/slices/cstar.slice.ts:29](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/cstar.slice.ts#L29) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 71 | `RTK-009` | [frontend/src/redux/slices/emailSettings.slice.ts:36](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/emailSettings.slice.ts#L36) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 72 | `RTK-009` | [frontend/src/redux/slices/events.slice.ts:44](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/events.slice.ts#L44) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 73 | `RTK-009` | [frontend/src/redux/slices/featureFlags.slice.ts:59](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/featureFlags.slice.ts#L59) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 74 | `RTK-009` | [frontend/src/redux/slices/loading.slice.ts:13](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/loading.slice.ts#L13) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 75 | `RTK-009` | [frontend/src/redux/slices/notification.slice.ts:44](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/notification.slice.ts#L44) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 76 | `RTK-009` | [frontend/src/redux/slices/notificationDetail.slice.ts:51](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/notificationDetail.slice.ts#L51) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 77 | `RTK-009` | [frontend/src/redux/slices/safelist.slice.ts:38](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/safelist.slice.ts#L38) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 78 | `RTK-009` | [frontend/src/redux/slices/smsSettings.slice.ts:25](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/smsSettings.slice.ts#L25) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 79 | `RTK-009` | [frontend/src/redux/slices/templates.slice.ts:44](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/templates.slice.ts#L44) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 80 | `RTK-009` | [frontend/src/redux/slices/tenant.slice.ts:29](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/tenant.slice.ts#L29) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 81 | `RTK-009` | [frontend/src/redux/slices/tenantSettings.slice.ts:27](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/tenantSettings.slice.ts#L27) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 82 | `RTK-009` | [frontend/src/redux/slices/toast.slice.ts:18](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/toast.slice.ts#L18) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 83 | `RTK-009` | [frontend/src/redux/slices/usage.slice.ts:75](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/usage.slice.ts#L75) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 84 | `RTK-009` | [frontend/src/redux/slices/user.slice.ts:31](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/user.slice.ts#L31) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 85 | `RTK-009` | [frontend/src/redux/slices/users.slice.ts:22](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/redux/slices/users.slice.ts#L22) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 86 | `TLR-001` | [frontend/src/pages/templates/SmsSegmentEstimate.spec.tsx:6](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/pages/templates/SmsSegmentEstimate.spec.tsx#L6) | Unresolved argument of @testing-library/react#render |
| 87 | `TLR-005` | [frontend/src/pages/templates/SmsSegmentEstimate.spec.tsx:6](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/pages/templates/SmsSegmentEstimate.spec.tsx#L6) | Cannot verify @testing-library/react#render onUncaughtError |
| 88 | `TLR-005` | [frontend/src/test-utils.tsx:9](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/test-utils.tsx#L9) | Cannot verify @testing-library/react#render onUncaughtError |
| 89 | `TLR-007` | [frontend/src/pages/templates/SmsSegmentEstimate.spec.tsx:6](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/pages/templates/SmsSegmentEstimate.spec.tsx#L6) | Cannot verify @testing-library/react#render legacyRoot |
| 90 | `TLR-007` | [frontend/src/test-utils.tsx:9](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/test-utils.tsx#L9) | Cannot verify @testing-library/react#render legacyRoot |
| 91 | `TLR-014` | [frontend/src/pages/templates/SmsSegmentEstimate.spec.tsx:6](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/pages/templates/SmsSegmentEstimate.spec.tsx#L6) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 92 | `TLR-014` | [frontend/src/test-utils.tsx:9](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/test-utils.tsx#L9) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 93 | `TQ-ROUTER-004` | [frontend/src/main.tsx:18](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/main.tsx#L18) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 94 | `TQ-ROUTER-005` | [frontend/src/main.tsx:37](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/main.tsx#L37) | Cannot verify @tanstack/react-router#RouterProvider router |
| 95 | `TQ-ROUTER-008` | [frontend/src/routes/admin/monitoring.tsx:19](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/routes/admin/monitoring.tsx#L19) | A condition decides whether @tanstack/react-router#redirect runs |
| 96 | `TQ-ROUTER-008` | [frontend/src/routes/admin/route.tsx:12](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/frontend/src/routes/admin/route.tsx#L12) | A condition decides whether @tanstack/react-router#redirect runs |
| 97 | `TYPEORM-007` | [backend/src/api/admin/tenants/tenants.service.ts:80](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/admin/tenants/tenants.service.ts#L80) | Cannot verify typeorm#Repository where |
| 98 | `TYPEORM-007` | [backend/src/api/admin/tenants/tenants.service.ts:90](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/admin/tenants/tenants.service.ts#L90) | Cannot verify typeorm#Repository where |
| 99 | `TYPEORM-007` | [backend/src/api/admin/tenants/tenants.service.ts:141](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/admin/tenants/tenants.service.ts#L141) | Cannot verify typeorm#Repository where |
| 100 | `TYPEORM-007` | [backend/src/api/admin/tenants/tenants.service.ts:150](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/admin/tenants/tenants.service.ts#L150) | Cannot verify typeorm#Repository where |
| 101 | `TYPEORM-007` | [backend/src/api/admin/tenants/tenants.service.ts:159](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/admin/tenants/tenants.service.ts#L159) | Cannot verify typeorm#Repository where |
| 102 | `TYPEORM-007` | [backend/src/api/admin/tenants/tenants.service.ts:168](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/admin/tenants/tenants.service.ts#L168) | Cannot verify typeorm#Repository where |
| 103 | `TYPEORM-007` | [backend/src/api/admin/users/users.service.ts:39](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/admin/users/users.service.ts#L39) | Cannot verify typeorm#Repository where |
| 104 | `TYPEORM-007` | [backend/src/api/admin/users/users.service.ts:155](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/admin/users/users.service.ts#L155) | Cannot verify typeorm#Repository where |
| 105 | `TYPEORM-007` | [backend/src/api/admin/users/users.service.ts:172](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/admin/users/users.service.ts#L172) | Cannot verify typeorm#Repository where |
| 106 | `TYPEORM-007` | [backend/src/api/api-keys/api-key-issuance.service.ts:275](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/api-keys/api-key-issuance.service.ts#L275) | Cannot verify typeorm#Repository where |
| 107 | `TYPEORM-007` | [backend/src/api/api-keys/api-keys.service.ts:43](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/api-keys/api-keys.service.ts#L43) | Cannot verify typeorm#Repository where |
| 108 | `TYPEORM-007` | [backend/src/api/api-keys/api-keys.service.ts:60](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/api-keys/api-keys.service.ts#L60) | Cannot verify typeorm#Repository where |
| 109 | `TYPEORM-007` | [backend/src/api/attachment/attachment.repository.ts:18](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/attachment/attachment.repository.ts#L18) | Cannot verify typeorm#Repository where |
| 110 | `TYPEORM-007` | [backend/src/api/email-logo/email-logo.repository.ts:24](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/email-logo/email-logo.repository.ts#L24) | Cannot verify typeorm#Repository where |
| 111 | `TYPEORM-007` | [backend/src/api/events/event-notification.resolver.ts:66](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/events/event-notification.resolver.ts#L66) | Cannot verify typeorm#Repository where |
| 112 | `TYPEORM-007` | [backend/src/api/events/event-notification.resolver.ts:188](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/events/event-notification.resolver.ts#L188) | Cannot verify typeorm#Repository where |
| 113 | `TYPEORM-007` | [backend/src/api/events/event-notification.resolver.ts:219](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/events/event-notification.resolver.ts#L219) | Cannot verify typeorm#Repository where |
| 114 | `TYPEORM-007` | [backend/src/api/events/event-notification.resolver.ts:331](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/events/event-notification.resolver.ts#L331) | Cannot verify typeorm#Repository where |
| 115 | `TYPEORM-007` | [backend/src/api/events/events.service.ts:743](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/events/events.service.ts#L743) | Cannot verify typeorm#Repository where |
| 116 | `TYPEORM-007` | [backend/src/api/events/events.service.ts:1089](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/events/events.service.ts#L1089) | Cannot verify typeorm#Repository where |
| 117 | `TYPEORM-007` | [backend/src/api/feature-flag/feature-flag.service.ts:56](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/feature-flag/feature-flag.service.ts#L56) | Cannot verify typeorm#Repository where |
| 118 | `TYPEORM-007` | [backend/src/api/feature-flag/feature-flag.service.ts:67](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/feature-flag/feature-flag.service.ts#L67) | Cannot verify typeorm#Repository where |
| 119 | `TYPEORM-007` | [backend/src/api/feature-flag/feature-flag.service.ts:237](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/feature-flag/feature-flag.service.ts#L237) | Cannot verify typeorm#Repository where |
| 120 | `TYPEORM-007` | [backend/src/api/feature-flag/feature-flag.service.ts:247](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/feature-flag/feature-flag.service.ts#L247) | Cannot verify typeorm#Repository where |
| 121 | `TYPEORM-007` | [backend/src/api/gc-notify/gc-notify-internal-execution.service.ts:712](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/gc-notify/gc-notify-internal-execution.service.ts#L712) | Cannot verify typeorm#Repository where |
| 122 | `TYPEORM-007` | [backend/src/api/notification/notification.service.ts:257](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification.service.ts#L257) | Cannot verify typeorm#Repository where |
| 123 | `TYPEORM-007` | [backend/src/api/notification/notification.service.ts:551](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification.service.ts#L551) | Cannot verify typeorm#Repository where |
| 124 | `TYPEORM-007` | [backend/src/api/safelist/safelist.service.ts:219](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/safelist/safelist.service.ts#L219) | Cannot verify typeorm#Repository where |
| 125 | `TYPEORM-007` | [backend/src/api/safelist/safelist.service.ts:264](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/safelist/safelist.service.ts#L264) | Cannot verify typeorm#Repository where |
| 126 | `TYPEORM-007` | [backend/src/api/safelist/safelist.service.ts:283](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/safelist/safelist.service.ts#L283) | Cannot verify typeorm#Repository where |
| 127 | `TYPEORM-007` | [backend/src/api/safelist/safelist.service.ts:290](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/safelist/safelist.service.ts#L290) | Cannot verify typeorm#Repository where |
| 128 | `TYPEORM-007` | [backend/src/api/sms-numbers/sms-numbers.service.ts:53](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/sms-numbers/sms-numbers.service.ts#L53) | Cannot verify typeorm#Repository where |
| 129 | `TYPEORM-007` | [backend/src/api/sms-numbers/sms-numbers.service.ts:184](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/sms-numbers/sms-numbers.service.ts#L184) | Cannot verify typeorm#Repository where |
| 130 | `TYPEORM-007` | [backend/src/api/sms-numbers/sms-numbers.service.ts:349](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/sms-numbers/sms-numbers.service.ts#L349) | Cannot verify typeorm#Repository where |
| 131 | `TYPEORM-007` | [backend/src/api/templates/templates.repository.ts:100](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/templates/templates.repository.ts#L100) | Cannot verify typeorm#Repository where |
| 132 | `TYPEORM-007` | [backend/src/api/templates/templates.repository.ts:208](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/templates/templates.repository.ts#L208) | Cannot verify typeorm#Repository where |
| 133 | `TYPEORM-007` | [backend/src/api/templates/templates.repository.ts:338](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/templates/templates.repository.ts#L338) | Cannot verify typeorm#Repository where |
| 134 | `TYPEORM-007` | [backend/src/api/templates/templates.repository.ts:358](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/templates/templates.repository.ts#L358) | Cannot verify typeorm#Repository where |
| 135 | `TYPEORM-007` | [backend/src/api/templates/templates.repository.ts:368](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/templates/templates.repository.ts#L368) | Cannot verify typeorm#Repository where |
| 136 | `TYPEORM-007` | [backend/src/api/tenant-settings/tenant-settings.service.ts:23](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/tenant-settings/tenant-settings.service.ts#L23) | Cannot verify typeorm#Repository where |
| 137 | `TYPEORM-007` | [backend/src/api/tenant-tutorial/tenant-tutorial.service.ts:18](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/tenant-tutorial/tenant-tutorial.service.ts#L18) | Cannot verify typeorm#Repository where |
| 138 | `TYPEORM-007` | [backend/src/api/usage/limit-alert.service.ts:61](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/usage/limit-alert.service.ts#L61) | Cannot verify typeorm#Repository where |
| 139 | `TYPEORM-007` | [backend/src/api/usage/limit-alert.service.ts:76](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/usage/limit-alert.service.ts#L76) | Cannot verify typeorm#Repository where |
| 140 | `TYPEORM-007` | [backend/src/api/usage/limit-alert.service.ts:77](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/usage/limit-alert.service.ts#L77) | Cannot verify typeorm#Repository where |
| 141 | `TYPEORM-007` | [backend/src/api/usage/tenant-usage.service.ts:841](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/usage/tenant-usage.service.ts#L841) | Cannot verify typeorm#Repository where |
| 142 | `TYPEORM-007` | [backend/src/api/webhook/webhook.repository.ts:18](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/webhook/webhook.repository.ts#L18) | Cannot verify typeorm#Repository where |
| 143 | `TYPEORM-007` | [backend/src/common/guards/resolve-api-key-consumer.ts:119](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/common/guards/resolve-api-key-consumer.ts#L119) | Cannot verify typeorm#Repository where |
| 144 | `TYPEORM-007` | [backend/src/common/guards/resolve-api-key-consumer.ts:135](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/common/guards/resolve-api-key-consumer.ts#L135) | Cannot verify typeorm#Repository where |
| 145 | `TYPEORM-007` | [backend/src/common/guards/resolve-api-key-consumer.ts:145](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/common/guards/resolve-api-key-consumer.ts#L145) | Cannot verify typeorm#Repository where |
| 146 | `TYPEORM-007` | [backend/src/queue/services/delivery-reconciler.service.ts:387](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/queue/services/delivery-reconciler.service.ts#L387) | Cannot verify typeorm#Repository where |
| 147 | `TYPEORM-007` | [backend/src/queue/services/delivery-reconciler.service.ts:419](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/queue/services/delivery-reconciler.service.ts#L419) | Cannot verify typeorm#Repository where |
| 148 | `TYPEORM-008` | [backend/src/api/sms-numbers/sms-numbers.service.ts:266](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/sms-numbers/sms-numbers.service.ts#L266) | Cannot verify typeorm#EntityManager where |
| 149 | `TYPEORM-008` | [backend/src/api/sms-numbers/sms-numbers.service.ts:276](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/sms-numbers/sms-numbers.service.ts#L276) | Cannot verify typeorm#EntityManager where |
| 150 | `TYPEORM-008` | [backend/src/api/tenant-requests/tenant-requests.service.ts:369](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/tenant-requests/tenant-requests.service.ts#L369) | Cannot verify typeorm#EntityManager where |
| 151 | `TYPEORM-009` | [backend/src/api/admin/tenants/tenants.service.ts:198](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/admin/tenants/tenants.service.ts#L198) | Unresolved argument of typeorm#Repository |
| 152 | `TYPEORM-009` | [backend/src/api/admin/tenants/tenants.service.ts:240](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/admin/tenants/tenants.service.ts#L240) | Unresolved argument of typeorm#Repository |
| 153 | `TYPEORM-009` | [backend/src/api/attachment/attachment.repository.ts:35](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/attachment/attachment.repository.ts#L35) | Unresolved argument of typeorm#Repository |
| 154 | `TYPEORM-009` | [backend/src/api/feature-flag/feature-flag.service.ts:228](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/feature-flag/feature-flag.service.ts#L228) | Unresolved argument of typeorm#Repository |
| 155 | `TYPEORM-009` | [backend/src/api/notification/notification-request-detail.service.ts:225](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification-request-detail.service.ts#L225) | Unresolved argument of typeorm#Repository |
| 156 | `TYPEORM-009` | [backend/src/api/notification/notification-request-detail.service.ts:246](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification-request-detail.service.ts#L246) | Unresolved argument of typeorm#Repository |
| 157 | `TYPEORM-009` | [backend/src/api/notification/notification-request-detail.service.ts:261](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification-request-detail.service.ts#L261) | Unresolved argument of typeorm#Repository |
| 158 | `TYPEORM-009` | [backend/src/api/notification/notification-request-detail.service.ts:286](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification-request-detail.service.ts#L286) | Unresolved argument of typeorm#Repository |
| 159 | `TYPEORM-009` | [backend/src/api/notification/notification-request-detail.service.ts:305](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification-request-detail.service.ts#L305) | Unresolved argument of typeorm#Repository |
| 160 | `TYPEORM-009` | [backend/src/api/notification/notification-request-detail.service.ts:329](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification-request-detail.service.ts#L329) | Unresolved argument of typeorm#Repository |
| 161 | `TYPEORM-009` | [backend/src/api/notification/notification-request-detail.service.ts:362](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification-request-detail.service.ts#L362) | Unresolved argument of typeorm#Repository |
| 162 | `TYPEORM-009` | [backend/src/api/notification/notification-request-detail.service.ts:363](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification-request-detail.service.ts#L363) | Unresolved argument of typeorm#Repository |
| 163 | `TYPEORM-009` | [backend/src/api/notification/notification.service.ts:595](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification.service.ts#L595) | Unresolved argument of typeorm#Repository |
| 164 | `TYPEORM-009` | [backend/src/api/notification/notification.service.ts:828](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification.service.ts#L828) | Unresolved argument of typeorm#Repository |
| 165 | `TYPEORM-009` | [backend/src/api/notification/notification.service.ts:848](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/notification/notification.service.ts#L848) | Unresolved argument of typeorm#Repository |
| 166 | `TYPEORM-009` | [backend/src/api/templates/templates.repository.ts:261](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/templates/templates.repository.ts#L261) | Unresolved argument of typeorm#Repository |
| 167 | `TYPEORM-009` | [backend/src/api/usage/limit-alert.service.ts:124](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/usage/limit-alert.service.ts#L124) | Unresolved argument of typeorm#Repository |
| 168 | `TYPEORM-009` | [backend/src/api/usage/limit-alert.service.ts:128](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/usage/limit-alert.service.ts#L128) | Unresolved argument of typeorm#Repository |
| 169 | `TYPEORM-009` | [backend/src/api/usage/tenant-usage.service.ts:304](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/usage/tenant-usage.service.ts#L304) | Unresolved argument of typeorm#Repository |
| 170 | `TYPEORM-009` | [backend/src/api/usage/tenant-usage.service.ts:332](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/usage/tenant-usage.service.ts#L332) | Unresolved argument of typeorm#Repository |
| 171 | `TYPEORM-009` | [backend/src/api/webhook/webhook.repository.ts:26](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/webhook/webhook.repository.ts#L26) | Unresolved argument of typeorm#Repository |
| 172 | `TYPEORM-009` | [backend/src/api/webhook/webhook.repository.ts:31](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/webhook/webhook.repository.ts#L31) | Unresolved argument of typeorm#Repository |
| 173 | `TYPEORM-009` | [backend/src/common/guards/resolve-api-key-consumer.ts:187](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/common/guards/resolve-api-key-consumer.ts#L187) | Unresolved argument of typeorm#Repository |
| 174 | `TYPEORM-009` | [backend/src/queue/services/delivery-reconciler.service.ts:466](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/queue/services/delivery-reconciler.service.ts#L466) | Unresolved argument of typeorm#Repository |
| 175 | `TYPEORM-010` | [backend/src/api/sms-numbers/sms-numbers.service.ts:281](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/sms-numbers/sms-numbers.service.ts#L281) | Unresolved argument of typeorm#EntityManager |
| 176 | `TYPEORM-010` | [backend/src/api/sms-numbers/sms-numbers.service.ts:312](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/src/api/sms-numbers/sms-numbers.service.ts#L312) | Unresolved argument of typeorm#EntityManager |
| 177 | `TYPEORM-011` | [backend/test/admin-notifications.service.e2e-spec.ts:42](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/admin-notifications.service.e2e-spec.ts#L42) | Unresolved argument of typeorm#DataSource |
| 178 | `TYPEORM-011` | [backend/test/admin-notifications.service.e2e-spec.ts:68](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/admin-notifications.service.e2e-spec.ts#L68) | Unresolved argument of typeorm#DataSource |
| 179 | `TYPEORM-011` | [backend/test/admin-notifications.service.e2e-spec.ts:77](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/admin-notifications.service.e2e-spec.ts#L77) | Unresolved argument of typeorm#DataSource |
| 180 | `TYPEORM-011` | [backend/test/admin-notifications.service.e2e-spec.ts:80](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/admin-notifications.service.e2e-spec.ts#L80) | Unresolved argument of typeorm#DataSource |
| 181 | `TYPEORM-011` | [backend/test/admin-notifications.service.e2e-spec.ts:86](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/admin-notifications.service.e2e-spec.ts#L86) | Unresolved argument of typeorm#DataSource |
| 182 | `TYPEORM-011` | [backend/test/admin-notifications.service.e2e-spec.ts:89](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/admin-notifications.service.e2e-spec.ts#L89) | Unresolved argument of typeorm#DataSource |
| 183 | `TYPEORM-011` | [backend/test/admin-notifications.service.e2e-spec.ts:105](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/admin-notifications.service.e2e-spec.ts#L105) | Unresolved argument of typeorm#DataSource |
| 184 | `TYPEORM-011` | [backend/test/admin-notifications.service.e2e-spec.ts:116](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/admin-notifications.service.e2e-spec.ts#L116) | Unresolved argument of typeorm#DataSource |
| 185 | `TYPEORM-011` | [backend/test/feature-flag.service.e2e-spec.ts:41](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/feature-flag.service.e2e-spec.ts#L41) | Unresolved argument of typeorm#DataSource |
| 186 | `TYPEORM-011` | [backend/test/feature-flag.service.e2e-spec.ts:55](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/feature-flag.service.e2e-spec.ts#L55) | Unresolved argument of typeorm#DataSource |
| 187 | `TYPEORM-011` | [backend/test/feature-flag.service.e2e-spec.ts:60](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/feature-flag.service.e2e-spec.ts#L60) | Unresolved argument of typeorm#DataSource |
| 188 | `TYPEORM-011` | [backend/test/feature-flag.service.e2e-spec.ts:64](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/feature-flag.service.e2e-spec.ts#L64) | Unresolved argument of typeorm#DataSource |
| 189 | `TYPEORM-011` | [backend/test/sms-numbers.service.e2e-spec.ts:83](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/sms-numbers.service.e2e-spec.ts#L83) | Unresolved argument of typeorm#DataSource |
| 190 | `TYPEORM-011` | [backend/test/sms-numbers.service.e2e-spec.ts:88](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/sms-numbers.service.e2e-spec.ts#L88) | Unresolved argument of typeorm#DataSource |
| 191 | `TYPEORM-011` | [backend/test/sms-numbers.service.e2e-spec.ts:89](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/sms-numbers.service.e2e-spec.ts#L89) | Unresolved argument of typeorm#DataSource |
| 192 | `TYPEORM-011` | [backend/test/sms-numbers.service.e2e-spec.ts:90](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/sms-numbers.service.e2e-spec.ts#L90) | Unresolved argument of typeorm#DataSource |
| 193 | `TYPEORM-011` | [backend/test/sms-numbers.service.e2e-spec.ts:91](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/sms-numbers.service.e2e-spec.ts#L91) | Unresolved argument of typeorm#DataSource |
| 194 | `TYPEORM-011` | [backend/test/sms-numbers.service.e2e-spec.ts:115](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/sms-numbers.service.e2e-spec.ts#L115) | Unresolved argument of typeorm#DataSource |
| 195 | `TYPEORM-011` | [backend/test/sms-numbers.service.e2e-spec.ts:208](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/sms-numbers.service.e2e-spec.ts#L208) | Unresolved argument of typeorm#DataSource |
| 196 | `TYPEORM-011` | [backend/test/sms-numbers.service.e2e-spec.ts:258](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/sms-numbers.service.e2e-spec.ts#L258) | Unresolved argument of typeorm#DataSource |
| 197 | `TYPEORM-011` | [backend/test/sms-numbers.service.e2e-spec.ts:361](https://github.com/bcgov/common-notify/blob/7dd41968fce328d3d560b24a2fae9f7b020aa225/backend/test/sms-numbers.service.e2e-spec.ts#L361) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 1,537 | 7 | 332 |
| `@testing-library/user-event` | 14.6.7 | 0 | 1,448 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 955 | 0 | 0 |
| `vitest` | 5.0.3, 5.1.0 | 0 | 716 | 0 | 0 |
| `@reduxjs/toolkit` | 2.13.0 | 0 | 269 | 22 | 0 |
| `react` | 19.3.0 | 0 | 209 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 147 | 0 | 4 |
| `typeorm` | 1.1.1 | 0 | 10 | 101 | 0 |
| `@nestjs/testing` | 12.1.2 | 0 | 93 | 4 | 0 |
| `axios` | 1.20.0 | 0 | 53 | 9 | 19 |
| `@nestjs/core` | 12.1.2 | 0 | 50 | 9 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 26 | 13 |
| `ioredis` | 5.10.1 | 0 | 0 | 0 | 31 |
| `@tanstack/react-router` | 1.170.41 | 0 | 16 | 4 | 0 |
| `@aws-sdk/client-s3` | 3.1070.0 | 0 | 0 | 10 | 4 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 14 |
| `@nestjs/config` | 12.0.1 | 0 | 9 | 0 | 0 |
| `nodemailer` | 10.3.1 | 0 | 3 | 1 | 3 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 5 | 0 | 1 |
| `bullmq` | 6.7.16 | 0 | 0 | 3 | 0 |
| `react-dom` | 19.3.0 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 0 | 0 | 1 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5,523** | **197** | **422** |

<details>
<summary>Results by rule (145 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 4 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 4 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 4 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 0 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 18 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 2 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 13 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 2 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 13 | 1 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 13 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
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
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 5 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 5 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 5 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 5 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 5 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 5 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 3 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 3 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 3 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 39 | 0 | 0 |
| [`NEST-GUARD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L114-L123) | 0 | 0 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 3 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 5 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 14 | 4 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 79 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 43 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 54 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 50 | 0 | 4 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 8 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 0 | 5 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 5 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 5 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 5 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 0 | 5 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 5 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 0 | 0 | 1 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 0 | 0 | 1 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 0 | 0 | 5 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 85 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 111 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 26 | 1 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 27 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 27 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 21 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 21 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 21 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 21 | 0 | 0 |
| [`RTK-011`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591) | 0 | 36 | 0 | 0 |
| [`RTK-012`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728) | 0 | 36 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 27 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 27 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 145 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 461 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 145 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 204 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 324 | 1 | 3 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 20 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 326 | 2 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 20 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 2 | 2 | 324 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 15 | 0 | 5 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 184 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 300 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 326 | 2 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 20 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 595 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 108 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 22 | 0 | 0 |
| [`TLUE-005`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 22 | 0 | 0 |
| [`TLUE-006`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L55) | 0 | 6 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 487 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 133 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 16 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 15 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 1 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 13 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 13 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 1 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 15 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 2 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 12 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 51 | 0 |
| [`TYPEORM-008`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 3 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 24 | 0 |
| [`TYPEORM-010`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 2 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 3 | 21 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 7 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 171 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 207 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 18 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 308 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.1.0 (rules cover 9.x), `ioredis` 5.10.1 (rules cover 6.x).
- **No matching code.** The rules for `@nestjs/terminus`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 77 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-pinpoint-sms-voice-v2`, `@aws-sdk/client-ssm`, `@azure/communication-sms`, `@bcgov/bc-sans`, `@bcgov/design-system-react-components`, `@emotion/react`, `@emotion/styled`, `@eslint/js`, `@internationalized/date`, `@microsoft/fetch-event-source`, `@mui/icons-material`, `@mui/material`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@playwright/test`, `@swc/cli`, `@swc/core`, `@tanstack/router-plugin`, `@testing-library/jest-dom`, `@types/express`, `@types/markdown-it`, `@types/mustache`, `@types/node`, `@types/papaparse`, `@types/react`, `@types/react-dom`, `@types/sanitize-html`, `@types/supertest`, `@vitest/coverage-v8`, `@vitest/ui`, `body-parser`, `bootstrap`, `bootstrap-icons`, `class-transformer`, `class-validator`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `express-prom-bundle`, `handlebars`, `istanbul-badges-readme`, `js-yaml`, `jsdom`, `jwks-rsa`, `keycloak-js`, `libphonenumber-js`, `lodash`, `markdown-it`, `mjml`, `msw`, `mustache`, `nest-winston`, `papaparse`, `passport-jwt`, `prettier`, `prom-client`, `react-aria-components`, `react-bootstrap`, `react-redux`, `react-toastify`, `reflect-metadata`, `request-filtering-agent`, `rimraf`, `sanitize-html`, `sass-embedded`, `swagger-ui-express`, `twilio`, `typescript`, `typescript-eslint`, `unplugin-swc`, `vite-tsconfig-paths`, `winston`, `winston-transport`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bcgov/common-notify.git
cd common-notify
git checkout 7dd41968fce328d3d560b24a2fae9f7b020aa225
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
