# Guebbit/boilerplate-node-backend

The scan reported no problems. 68 of the 1,872 checks stayed open.

| | |
|---|---|
| Project | [Guebbit/boilerplate-node-backend](https://github.com/Guebbit/boilerplate-node-backend) |
| Commit | [`be16202`](https://github.com/Guebbit/boilerplate-node-backend/tree/be16202b2258ab2ec795e04c81586ee7d066c3ab) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 912 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,872 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,755 | The code follows the rule |
| Open | 68 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 49 | The rule does not concern this place or the installed version |
| **Total** | **1,872** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Guebbit__boilerplate-node-backend.csv](Guebbit__boilerplate-node-backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 66 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **68** | |

<details>
<summary>All 68 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/infrastructure/adapters/image-store.ts:361](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/image-store.ts#L361) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/infrastructure/adapters/image-store.ts:378](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/image-store.ts#L378) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/infrastructure/adapters/image-store.ts:380](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/image-store.ts#L380) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/infrastructure/adapters/image-store.ts:404](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/image-store.ts#L404) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 5 | `AWS-S3-004` | [src/infrastructure/adapters/image-store.ts:430](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/image-store.ts#L430) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 6 | `AWS-S3-004` | [src/infrastructure/adapters/media-bucket.ts:96](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/media-bucket.ts#L96) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 7 | `AWS-S3-004` | [src/infrastructure/adapters/media-bucket.ts:108](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/media-bucket.ts#L108) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 8 | `AWS-S3-004` | [tests/storage/image-store.contract.test.ts:83](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/storage/image-store.contract.test.ts#L83) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 9 | `AWS-S3-004` | [tests/storage/image-store.contract.test.ts:97](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/storage/image-store.contract.test.ts#L97) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 10 | `AWS-S3-004` | [tests/storage/image-store.contract.test.ts:101](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/storage/image-store.contract.test.ts#L101) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 11 | `AWS-S3-004` | [tests/storage/image-store.contract.test.ts:236](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/storage/image-store.contract.test.ts#L236) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 12 | `AWS-S3-005` | [src/infrastructure/adapters/image-store.ts:361](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/image-store.ts#L361) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 13 | `AWS-S3-005` | [src/infrastructure/adapters/image-store.ts:378](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/image-store.ts#L378) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 14 | `AWS-S3-005` | [src/infrastructure/adapters/image-store.ts:380](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/image-store.ts#L380) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 15 | `AWS-S3-005` | [src/infrastructure/adapters/media-bucket.ts:96](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/media-bucket.ts#L96) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 16 | `AWS-S3-005` | [src/infrastructure/adapters/media-bucket.ts:108](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/media-bucket.ts#L108) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 17 | `AWS-S3-005` | [tests/storage/image-store.contract.test.ts:83](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/storage/image-store.contract.test.ts#L83) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 18 | `AWS-S3-005` | [tests/storage/image-store.contract.test.ts:97](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/storage/image-store.contract.test.ts#L97) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 19 | `AWS-S3-005` | [tests/storage/image-store.contract.test.ts:101](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/storage/image-store.contract.test.ts#L101) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 20 | `AWS-S3-005` | [tests/storage/image-store.contract.test.ts:236](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/storage/image-store.contract.test.ts#L236) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 21 | `EXPRESS-005` | [src/app/worker-process.ts:66](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/app/worker-process.ts#L66) | Unresolved condition argument of express#default |
| 22 | `EXPRESS-007` | [src/app/system-routes.ts:42](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/app/system-routes.ts#L42) | Unresolved argument of express#Router |
| 23 | `EXPRESS-007` | [tests/support/rate-limit-harness.ts:75](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/support/rate-limit-harness.ts#L75) | Unresolved argument of express#default |
| 24 | `EXPRESS-022` | [src/modules/notes/routes.ts:51](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/modules/notes/routes.ts#L51) | Unresolved argument of express#Router |
| 25 | `EXPRESS-022` | [src/modules/notes/routes.ts:54](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/modules/notes/routes.ts#L54) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [src/modules/notes/routes.ts:60](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/modules/notes/routes.ts#L60) | Unresolved argument of express#Router |
| 27 | `EXPRESS-022` | [src/modules/notes/routes.ts:63](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/modules/notes/routes.ts#L63) | Unresolved argument of express#Router |
| 28 | `EXPRESS-022` | [src/modules/notes/routes.ts:66](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/modules/notes/routes.ts#L66) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [src/modules/notes/routes.ts:73](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/modules/notes/routes.ts#L73) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [src/modules/notes/routes.ts:74](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/modules/notes/routes.ts#L74) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [src/modules/notes/routes.ts:75](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/modules/notes/routes.ts#L75) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [src/modules/notes/routes.ts:78](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/modules/notes/routes.ts#L78) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [src/modules/notes/routes.ts:84](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/modules/notes/routes.ts#L84) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [tests/integration/kernel/session-failure-fails-closed.test.ts:59](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/kernel/session-failure-fails-closed.test.ts#L59) | Unresolved argument of express#default |
| 35 | `EXPRESS-022` | [tests/integration/kernel/session-failure-fails-closed.test.ts:63](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/kernel/session-failure-fails-closed.test.ts#L63) | Unresolved argument of express#default |
| 36 | `EXPRESS-022` | [tests/support/rate-limit-harness.ts:74](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/support/rate-limit-harness.ts#L74) | Unresolved argument of express#default |
| 37 | `EXPRESS-022` | [tests/unit/infrastructure/http/middlewares/rate-limit-store.test.ts:196](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/unit/infrastructure/http/middlewares/rate-limit-store.test.ts#L196) | Unresolved argument of express#default |
| 38 | `MONGOOSE-007` | [src/infrastructure/persistence/job-store.ts:288](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/persistence/job-store.ts#L288) | A condition decides whether mongoose#model runs |
| 39 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:123](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/job-drain.test.ts#L123) | Unresolved argument of mongoose#model |
| 40 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:132](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/job-drain.test.ts#L132) | Unresolved argument of mongoose#model |
| 41 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:141](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/job-drain.test.ts#L141) | Unresolved argument of mongoose#model |
| 42 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:150](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/job-drain.test.ts#L150) | Unresolved argument of mongoose#model |
| 43 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:200](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/job-drain.test.ts#L200) | Unresolved argument of mongoose#model |
| 44 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:225](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/job-drain.test.ts#L225) | Unresolved argument of mongoose#model |
| 45 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:245](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/job-drain.test.ts#L245) | Unresolved argument of mongoose#model |
| 46 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:268](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/job-drain.test.ts#L268) | Unresolved argument of mongoose#model |
| 47 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:275](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/job-drain.test.ts#L275) | Unresolved argument of mongoose#model |
| 48 | `MONGOOSE-007` | [tests/integration/job-drain.test.ts:289](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/job-drain.test.ts#L289) | Unresolved argument of mongoose#model |
| 49 | `MONGOOSE-011` | [src/infrastructure/persistence/lease.ts:175](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/persistence/lease.ts#L175) | Unresolved argument of mongoose#model |
| 50 | `MONGOOSE-012` | [src/infrastructure/runtime/database.ts:169](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/runtime/database.ts#L169) | Unresolved argument of mongoose#default.connect |
| 51 | `MULTER-002` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/http/middlewares/upload.ts#L187) | Unresolved argument of multer#default |
| 52 | `MULTER-003` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default streamHandler |
| 53 | `MULTER-004` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default limits.fileSize |
| 54 | `MULTER-005` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default limits.parts |
| 55 | `MULTER-006` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default limits.files |
| 56 | `MULTER-007` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default limits.fields |
| 57 | `MULTER-008` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default limits |
| 58 | `MULTER-009` | [src/infrastructure/http/middlewares/upload.ts:187](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/http/middlewares/upload.ts#L187) | Cannot verify multer#default fileFilter |
| 59 | `NODEMAILER-009` | [src/infrastructure/adapters/smtp-transport.ts:52](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/smtp-transport.ts#L52) | Cannot verify nodemailer#createTransport secure |
| 60 | `REDIS-002` | [src/infrastructure/adapters/redis.ts:107](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/redis.ts#L107) | Cannot verify redis#createClient unstableResp3, unstableResp3Modules |
| 61 | `REDIS-003` | [src/infrastructure/adapters/redis.ts:107](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/redis.ts#L107) | Cannot verify redis#createClient RESP |
| 62 | `REDIS-006` | [src/infrastructure/adapters/redis.ts:107](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/redis.ts#L107) | Cannot verify redis#createClient RESP |
| 63 | `REDIS-007` | [src/infrastructure/adapters/redis.ts:107](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/redis.ts#L107) | Cannot verify redis#createClient emitInvalidate |
| 64 | `REDIS-008` | [src/infrastructure/adapters/redis.ts:107](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/adapters/redis.ts#L107) | Cannot verify redis#createClient RESP |
| 65 | `SUPERTEST-001` | [tests/integration/app-without-modules.test.ts:104](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/tests/integration/app-without-modules.test.ts#L104) | Unresolved argument of supertest#default |
| 66 | `ZOD-023` | [src/infrastructure/config/fields.ts:147](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/config/fields.ts#L147) | Unresolved argument of zod#z.preprocess |
| 67 | `ZOD-027` | [src/infrastructure/http/frontend-link.ts:41](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/http/frontend-link.ts#L41) | Unresolved argument of zod#z.object |
| 68 | `ZOD-056` | [src/infrastructure/config/fields.ts:186](https://github.com/Guebbit/boilerplate-node-backend/blob/be16202b2258ab2ec795e04c81586ee7d066c3ab/src/infrastructure/config/fields.ts#L186) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 901 | 1 | 0 |
| `zod` | 4.6.7 | 0 | 379 | 3 | 0 |
| `mongoose` | 9.13.2 | 0 | 367 | 13 | 1 |
| `express` | 5.3.0 | 0 | 59 | 17 | 4 |
| `nodemailer` | 10.6.0 | 0 | 16 | 1 | 13 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 29 |
| `@aws-sdk/client-s3` | 3.1171.0 | 0 | 6 | 20 | 2 |
| `i18next` | 27.1.3 | 0 | 19 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 1 | 8 | 0 |
| `redis` | 6.3.1 | 0 | 3 | 5 | 0 |
| `cors` | 2.8.6 | 0 | 3 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1,755** | **68** | **49** |

<details>
<summary>Results by rule (92 rules)</summary>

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
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 20 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 11 | 2 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 2 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 23 | 14 | 0 |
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
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 2 | 0 | 0 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 19 | 0 | 0 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 123 | 11 | 0 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 180 | 0 | 0 |
| [`MONGOOSE-009`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114) | 0 | 5 | 0 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 7 | 0 | 0 |
| [`MONGOOSE-011`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) | 0 | 29 | 1 | 1 |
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
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 40 | 1 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 589 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 255 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 16 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 17 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 9 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 6 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 6 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 5 | 1 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 6 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 31 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 25 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 50 | 0 | 0 |
| [`ZOD-039`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2079-L2088) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 222 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No rule pack.** 93 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@actions/workflow-parser`, `@asyncapi/diff`, `@asyncapi/modelina`, `@asyncapi/parser`, `@babel/plugin-transform-modules-commonjs`, `@casl/ability`, `@casl/mongoose`, `@commitlint/cli`, `@commitlint/config-conventional`, `@eslint-community/eslint-plugin-eslint-comments`, `@eslint/js`, `@guebbit/js-toolkit`, `@guebbit/openapi-runnable-collections`, `@mdit-vue/shared`, `@opentelemetry/api`, `@opentelemetry/core`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-mongoose`, `@opentelemetry/instrumentation-redis`, `@opentelemetry/resources`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@redocly/cli`, `@sinonjs/fake-timers`, `@stoplight/prism-cli`, `@stoplight/spectral-cli`, `@stoplight/spectral-formatters`, `@stoplight/spectral-rulesets`, `@stryker-mutator/core`, `@stryker-mutator/jest-runner`, `@stylistic/eslint-plugin`, `@swc/core`, `@swc/jest`, `@types/cookie-parser`, `@types/cors`, `@types/ejs`, `@types/express`, `@types/jest`, `@types/multer`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript-eslint/utils`, `altcha-lib`, `amqplib`, `cross-env`, `dependency-cruiser`, `disposable-email-domains-js`, `dotenv`, `ejs`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-boundaries`, `eslint-plugin-jest`, `eslint-plugin-jsdoc`, `eslint-plugin-regexp`, `eslint-plugin-unicorn`, `express-rate-limit`, `fast-check`, `globals`, `husky`, `ipaddr.js`, `jest`, `jest-environment-node`, `jiti`, `jscpd`, `knip`, `lint-staged`, `mermaid`, `minimatch`, `mongodb`, `mongodb-connection-string-url`, `mongodb-memory-server`, `nodemon`, `openapi-types`, `orval`, `posthog-node`, `prettier`, `prom-client`, `rate-limit-redis`, `sharp`, `ts-jest`, `tsx`, `typescript`, `typescript-eslint`, `vitepress`, `winston`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Guebbit/boilerplate-node-backend.git
cd boilerplate-node-backend
git checkout be16202b2258ab2ec795e04c81586ee7d066c3ab
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
