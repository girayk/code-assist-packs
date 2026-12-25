# berkaydenizyilmaz/nest-starter

The scan reported no problems. 125 of the 600 checks stayed open.

| | |
|---|---|
| Project | [berkaydenizyilmaz/nest-starter](https://github.com/berkaydenizyilmaz/nest-starter) |
| Commit | [`eff1a85`](https://github.com/berkaydenizyilmaz/nest-starter/tree/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 122 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 600 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 442 | The code follows the rule |
| Open | 125 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 33 | The rule does not concern this place or the installed version |
| **Total** | **600** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [berkaydenizyilmaz__nest-starter.csv](berkaydenizyilmaz__nest-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 81 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 32 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 12 | Another function builds it. |
| **Total** | **125** | |

<details>
<summary>All 125 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/core/storage/s3-object-storage.adapter.ts:48](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L48) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/core/storage/s3-object-storage.adapter.ts:80](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L80) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/core/storage/s3-object-storage.adapter.ts:96](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L96) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/core/storage/s3-object-storage.adapter.ts:115](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L115) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/core/storage/s3-object-storage.adapter.ts:138](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L138) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 6 | `AWS-S3-004` | [src/core/storage/s3-object-storage.adapter.ts:158](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L158) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Bucket |
| 7 | `AWS-S3-004` | [src/core/storage/s3-object-storage.adapter.ts:178](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L178) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 8 | `AWS-S3-004` | [src/core/storage/s3-object-storage.adapter.ts:199](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L199) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 9 | `AWS-S3-005` | [src/core/storage/s3-object-storage.adapter.ts:48](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L48) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 10 | `AWS-S3-005` | [src/core/storage/s3-object-storage.adapter.ts:80](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L80) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 11 | `AWS-S3-005` | [src/core/storage/s3-object-storage.adapter.ts:96](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L96) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 12 | `AWS-S3-005` | [src/core/storage/s3-object-storage.adapter.ts:115](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L115) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 13 | `AWS-S3-005` | [src/core/storage/s3-object-storage.adapter.ts:138](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L138) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 14 | `AWS-S3-005` | [src/core/storage/s3-object-storage.adapter.ts:158](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/s3-object-storage.adapter.ts#L158) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Key |
| 15 | `AWS-S3-007` | [src/core/storage/storage.module.ts:23](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/storage.module.ts#L23) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 16 | `AWS-S3-008` | [src/core/storage/storage.module.ts:23](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/storage.module.ts#L23) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 17 | `NEST-CIRC-002` | [src/core/storage/storage.module.ts:18](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/storage.module.ts#L18) | Unresolved factory cycle |
| 18 | `NEST-CIRC-003` | [src/core/storage/storage.module.ts:18](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/storage.module.ts#L18) | Unresolved factory cycle |
| 19 | `NEST-CONFIG-005` | [src/app.module.ts:32](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L32) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 20 | `NEST-DI-001` | [src/core/mail/mail.module.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/mail/mail.module.ts#L17) | unavailable value ConfigService at src/core/mail/mail.module.ts:17 |
| 21 | `NEST-DI-001` | [src/core/mail/mail.module.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/mail/mail.module.ts#L17) | unavailable value PinoLogger at src/core/mail/mail.module.ts:17 |
| 22 | `NEST-DI-001` | [src/core/queue/queue.module.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.module.ts#L17) | unavailable value ConfigService at src/core/queue/queue.module.ts:17 |
| 23 | `NEST-DI-001` | [src/core/queue/queue.module.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.module.ts#L17) | unavailable value PinoLogger at src/core/queue/queue.module.ts:17 |
| 24 | `NEST-DI-001` | [src/core/storage/storage.module.ts:20](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/storage.module.ts#L20) | unavailable value ConfigService at src/core/storage/storage.module.ts:20 |
| 25 | `NEST-DI-002` | [src/main.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/main.ts#L17) | Unresolved lookup lifetime |
| 26 | `NEST-DI-003` | [src/main.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/main.ts#L17) | Unresolved lookup lifetime |
| 27 | `NEST-DI-006` | [src/common/all-exceptions.filter.ts:62](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/common/all-exceptions.filter.ts#L62) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/common/all-exceptions.filter.ts:63](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/common/all-exceptions.filter.ts#L63) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/common/guards/roles.guard.ts:19](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/common/guards/roles.guard.ts#L19) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/common/guards/roles.guard.ts:20](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/common/guards/roles.guard.ts#L20) | Unresolved registration path declaration:src/core/audit/audit.service.ts#AuditService |
| 31 | `NEST-DI-006` | [src/core/audit/audit.service.ts:27](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/audit/audit.service.ts#L27) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/core/mail/mail.module.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/mail/mail.module.ts#L17) | unavailable value ConfigService at src/core/mail/mail.module.ts:17 |
| 33 | `NEST-DI-006` | [src/core/mail/mail.module.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/mail/mail.module.ts#L17) | unavailable value PinoLogger at src/core/mail/mail.module.ts:17 |
| 34 | `NEST-DI-006` | [src/core/mail/mail.service.ts:11](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/mail/mail.service.ts#L11) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/core/prisma/prisma.service.ts:18](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/prisma/prisma.service.ts#L18) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/core/queue/queue.explorer.ts:27](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.explorer.ts#L27) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/core/queue/queue.explorer.ts:28](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.explorer.ts#L28) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/core/queue/queue.explorer.ts:29](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.explorer.ts#L29) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/core/queue/queue.explorer.ts:30](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.explorer.ts#L30) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/core/queue/queue.module.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.module.ts#L17) | unavailable value ConfigService at src/core/queue/queue.module.ts:17 |
| 41 | `NEST-DI-006` | [src/core/queue/queue.module.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.module.ts#L17) | unavailable value PinoLogger at src/core/queue/queue.module.ts:17 |
| 42 | `NEST-DI-006` | [src/core/queue/queue.service.ts:13](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.service.ts#L13) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/core/storage/storage.module.ts:20](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/storage.module.ts#L20) | unavailable value ConfigService at src/core/storage/storage.module.ts:20 |
| 44 | `NEST-DI-006` | [src/modules/audit-log/jobs/audit-log-cleanup.handler.ts:18](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/audit-log/jobs/audit-log-cleanup.handler.ts#L18) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [src/modules/audit-log/services/audit-log.service.ts:20](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/audit-log/services/audit-log.service.ts#L20) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/modules/auth/jobs/session-cleanup.handler.ts:18](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/jobs/session-cleanup.handler.ts#L18) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:25](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/jwt-auth.guard.ts#L25) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:26](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/jwt-auth.guard.ts#L26) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:27](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/jwt-auth.guard.ts#L27) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:28](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/jwt-auth.guard.ts#L28) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:29](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/jwt-auth.guard.ts#L29) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [src/modules/auth/services/auth.service.ts:46](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/services/auth.service.ts#L46) | Unsupported or implicit key |
| 53 | `NEST-DI-006` | [src/modules/auth/services/auth.service.ts:47](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/services/auth.service.ts#L47) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [src/modules/auth/services/password.service.ts:36](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/services/password.service.ts#L36) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [src/modules/auth/services/session.service.ts:36](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/services/session.service.ts#L36) | Unsupported or implicit key |
| 56 | `NEST-DI-006` | [src/modules/auth/services/session.service.ts:37](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/services/session.service.ts#L37) | Unsupported or implicit key |
| 57 | `NEST-DI-006` | [src/modules/file/jobs/file-sweep.handler.ts:18](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/file/jobs/file-sweep.handler.ts#L18) | Unsupported or implicit key |
| 58 | `NEST-DI-006` | [src/modules/file/services/file-cleanup.service.ts:59](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/file/services/file-cleanup.service.ts#L59) | Unsupported or implicit key |
| 59 | `NEST-DI-006` | [src/modules/file/services/file-cleanup.service.ts:62](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/file/services/file-cleanup.service.ts#L62) | Unsupported or implicit key |
| 60 | `NEST-DI-006` | [src/modules/file/services/file.service.ts:92](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/file/services/file.service.ts#L92) | Unsupported or implicit key |
| 61 | `NEST-DI-006` | [src/modules/file/services/file.service.ts:98](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/file/services/file.service.ts#L98) | Unsupported or implicit key |
| 62 | `NEST-DI-006` | [src/modules/health/health.service.ts:9](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/health/health.service.ts#L9) | Unsupported or implicit key |
| 63 | `NEST-DI-006` | [src/modules/user/jobs/user-anonymization.handler.ts:18](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/user/jobs/user-anonymization.handler.ts#L18) | Unsupported or implicit key |
| 64 | `NEST-DI-006` | [src/modules/user/services/user-anonymization.service.ts:21](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/user/services/user-anonymization.service.ts#L21) | Unsupported or implicit key |
| 65 | `NEST-DI-006` | [src/modules/user/services/user-anonymization.service.ts:27](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/user/services/user-anonymization.service.ts#L27) | Unsupported or implicit key |
| 66 | `NEST-DI-009` | [src/common/all-exceptions.filter.ts:62](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/common/all-exceptions.filter.ts#L62) | Unsupported or implicit key |
| 67 | `NEST-DI-009` | [src/common/all-exceptions.filter.ts:63](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/common/all-exceptions.filter.ts#L63) | Unsupported or implicit key |
| 68 | `NEST-DI-009` | [src/common/guards/roles.guard.ts:19](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/common/guards/roles.guard.ts#L19) | Unsupported or implicit key |
| 69 | `NEST-DI-009` | [src/core/mail/mail.module.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/mail/mail.module.ts#L17) | unavailable value ConfigService at src/core/mail/mail.module.ts:17 |
| 70 | `NEST-DI-009` | [src/core/mail/mail.module.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/mail/mail.module.ts#L17) | unavailable value PinoLogger at src/core/mail/mail.module.ts:17 |
| 71 | `NEST-DI-009` | [src/core/queue/queue.module.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.module.ts#L17) | unavailable value ConfigService at src/core/queue/queue.module.ts:17 |
| 72 | `NEST-DI-009` | [src/core/queue/queue.module.ts:17](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.module.ts#L17) | unavailable value PinoLogger at src/core/queue/queue.module.ts:17 |
| 73 | `NEST-DI-009` | [src/core/storage/storage.module.ts:20](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/storage/storage.module.ts#L20) | unavailable value ConfigService at src/core/storage/storage.module.ts:20 |
| 74 | `NEST-DI-009` | [src/modules/auth/jwt-auth.guard.ts:25](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/jwt-auth.guard.ts#L25) | Unsupported or implicit key |
| 75 | `NEST-DI-009` | [src/modules/auth/jwt-auth.guard.ts:26](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/jwt-auth.guard.ts#L26) | Unsupported or implicit key |
| 76 | `NEST-DI-009` | [src/modules/auth/jwt-auth.guard.ts:27](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/jwt-auth.guard.ts#L27) | Unsupported or implicit key |
| 77 | `NEST-DI-009` | [src/modules/auth/jwt-auth.guard.ts:28](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/jwt-auth.guard.ts#L28) | Unsupported or implicit key |
| 78 | `NEST-DI-009` | [src/modules/auth/jwt-auth.guard.ts:29](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/jwt-auth.guard.ts#L29) | Unsupported or implicit key |
| 79 | `NEST-GLOBAL-001` | [src/app.module.ts:87](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L87) | Unresolved shared registration |
| 80 | `NEST-GLOBAL-001` | [src/modules/file/file.module.ts:32](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/file/file.module.ts#L32) | Unresolved shared token |
| 81 | `NEST-GLOBAL-002` | [src/app.module.ts:87](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L87) | Unresolved shared registration |
| 82 | `NEST-GLOBAL-002` | [src/modules/file/file.module.ts:32](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/file/file.module.ts#L32) | Unresolved shared token |
| 83 | `NEST-GLOBAL-003` | [src/app.module.ts:87](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L87) | Unresolved shared registration |
| 84 | `NEST-GLOBAL-003` | [src/modules/file/file.module.ts:32](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/file/file.module.ts#L32) | Unresolved shared token |
| 85 | `NEST-JWT-001` | [src/modules/auth/services/auth.service.ts:277](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/services/auth.service.ts#L277) | Unresolved payload or options |
| 86 | `NEST-JWT-006` | [src/modules/auth/auth.module.ts:12](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/auth.module.ts#L12) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 87 | `NEST-MOD-001` | [src/app.module.ts:32](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L32) | Unresolved import marker |
| 88 | `NEST-MOD-001` | [src/app.module.ts:36](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L36) | Unresolved import marker |
| 89 | `NEST-MOD-001` | [src/core/logger.module.ts:9](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/logger.module.ts#L9) | Unresolved import marker |
| 90 | `NEST-MOD-001` | [src/core/queue/queue.module.ts:13](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.module.ts#L13) | Unresolved import marker |
| 91 | `NEST-MOD-001` | [src/core/request-context.module.ts:35](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/request-context.module.ts#L35) | Unresolved import marker |
| 92 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:12](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/auth.module.ts#L12) | Unresolved import marker |
| 93 | `NEST-MOD-002` | [src/app.module.ts:32](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L32) | Unresolved import marker |
| 94 | `NEST-MOD-002` | [src/app.module.ts:36](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L36) | Unresolved import marker |
| 95 | `NEST-MOD-002` | [src/core/logger.module.ts:9](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/logger.module.ts#L9) | Unresolved import marker |
| 96 | `NEST-MOD-002` | [src/core/queue/queue.module.ts:13](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.module.ts#L13) | Unresolved import marker |
| 97 | `NEST-MOD-002` | [src/core/request-context.module.ts:35](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/request-context.module.ts#L35) | Unresolved import marker |
| 98 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:12](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/auth.module.ts#L12) | Unresolved import marker |
| 99 | `NEST-MOD-003` | [src/app.module.ts:32](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L32) | Unresolved import marker |
| 100 | `NEST-MOD-003` | [src/app.module.ts:36](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L36) | Unresolved import marker |
| 101 | `NEST-MOD-003` | [src/core/logger.module.ts:9](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/logger.module.ts#L9) | Unresolved import marker |
| 102 | `NEST-MOD-003` | [src/core/queue/queue.module.ts:13](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.module.ts#L13) | Unresolved import marker |
| 103 | `NEST-MOD-003` | [src/core/request-context.module.ts:35](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/request-context.module.ts#L35) | Unresolved import marker |
| 104 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:12](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/auth.module.ts#L12) | Unresolved import marker |
| 105 | `NEST-MOD-004` | [src/app.module.ts:32](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L32) | Unresolved collection entry |
| 106 | `NEST-MOD-004` | [src/app.module.ts:36](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L36) | Unresolved collection entry |
| 107 | `NEST-MOD-004` | [src/core/logger.module.ts:9](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/logger.module.ts#L9) | Unresolved collection entry |
| 108 | `NEST-MOD-004` | [src/core/queue/queue.module.ts:13](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.module.ts#L13) | Unresolved collection entry |
| 109 | `NEST-MOD-004` | [src/core/request-context.module.ts:35](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/request-context.module.ts#L35) | Unresolved collection entry |
| 110 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:12](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/auth.module.ts#L12) | Unresolved collection entry |
| 111 | `NEST-MOD-005` | [src/app.module.ts:32](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L32) | Unresolved collection entry |
| 112 | `NEST-MOD-005` | [src/app.module.ts:36](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L36) | Unresolved collection entry |
| 113 | `NEST-MOD-005` | [src/core/logger.module.ts:9](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/logger.module.ts#L9) | Unresolved collection entry |
| 114 | `NEST-MOD-005` | [src/core/queue/queue.module.ts:13](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.module.ts#L13) | Unresolved collection entry |
| 115 | `NEST-MOD-005` | [src/core/request-context.module.ts:35](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/request-context.module.ts#L35) | Unresolved collection entry |
| 116 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:12](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/auth.module.ts#L12) | Unresolved collection entry |
| 117 | `NEST-OAS-006` | [src/main.ts:36](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/main.ts#L36) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 118 | `NEST-PRV-001` | [src/app.module.ts:69](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L69) | Unresolved registration strategy |
| 119 | `NEST-PRV-001` | [src/modules/file/file.module.ts:32](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/file/file.module.ts#L32) | Unresolved registration token |
| 120 | `NEST-REFLECTOR-001` | [src/common/guards/roles.guard.ts:24](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/common/guards/roles.guard.ts#L24) | Unresolved argument of @nestjs/core#Reflector |
| 121 | `NEST-REFLECTOR-001` | [src/modules/auth/jwt-auth.guard.ts:33](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/modules/auth/jwt-auth.guard.ts#L33) | Unresolved argument of @nestjs/core#Reflector |
| 122 | `NEST-VALIDATE-001` | [src/app.module.ts:79](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/app.module.ts#L79) | Unresolved argument of @nestjs/common#StandardSchemaValidationPipe |
| 123 | `PGBOSS-001` | [src/core/queue/queue.module.ts:22](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/queue/queue.module.ts#L22) | Unresolved argument of pg-boss#PgBoss |
| 124 | `RESEND-004` | [src/core/mail/transports/resend-mail.transport.ts:8](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/mail/transports/resend-mail.transport.ts#L8) | Unresolved argument of resend#Resend |
| 125 | `RESEND-005` | [src/core/mail/transports/resend-mail.transport.ts:12](https://github.com/berkaydenizyilmaz/nest-starter/blob/eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6/src/core/mail/transports/resend-mail.transport.ts#L12) | Cannot verify resend#Resend idempotencyKey |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.0 | 0 | 272 | 102 | 10 |
| `zod` | 4.6.5 | 0 | 152 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1138.0 | 0 | 0 | 16 | 6 |
| `@nestjs/throttler` | 6.7.0 | 0 | 14 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `@nestjs/jwt` | 12.0.2 | 0 | 1 | 2 | 2 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 1 | 0 |
| `resend` | 6.28.1 | 0 | 0 | 2 | 1 |
| `@nestjs/cli` | 12.0.5 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 0 | 1 | 0 |
| `pg-boss` | 12.34.0 | 0 | 0 | 1 | 0 |
| `@prisma/client` | 7.10.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **442** | **125** | **33** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 8 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 6 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 6 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 0 |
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
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 6 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 5 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 51 | 39 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 77 | 13 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 2 | 2 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 14 | 6 | 2 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 14 | 6 | 2 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 14 | 6 | 2 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 16 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 16 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 33 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 11 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 8 | 2 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 6 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 6 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 0 | 1 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 0 | 0 | 1 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 36 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 15 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 89 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@prisma/client`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@types/express`, `@types/node`, `argon2`, `dotenv`, `file-type`, `nestjs-cls`, `nestjs-pino`, `oxlint`, `oxlint-tsgolint`, `pino-pretty`, `prettier`, `prisma`, `reflect-metadata`, `sharp`, `source-map-support`, `typescript`, `zod-openapi`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/berkaydenizyilmaz/nest-starter.git
cd nest-starter
git checkout eff1a85dc104387a8d6e4980f4e7a23be0e3b5a6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
