# proyecto26/projectx

The scan reported no problems. 121 of the 958 checks stayed open.

| | |
|---|---|
| Project | [proyecto26/projectx](https://github.com/proyecto26/projectx) |
| Commit | [`5d82f32`](https://github.com/proyecto26/projectx/tree/5d82f3222d17c72da8b3a42525129c95b5818a4d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 542 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 958 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 644 | The code follows the rule |
| Open | 121 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 193 | The rule does not concern this place or the installed version |
| **Total** | **958** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [proyecto26__projectx.csv](proyecto26__projectx.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 79 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 25 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 9 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| An export or result cannot be read | 8 | Another function builds it. |
| **Total** | **121** | |

<details>
<summary>All 121 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/embeddings/test/embed-assets.integration.spec.ts:421](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L421) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 2 | `AWS-S3-004` | [apps/embeddings/test/embed-assets.integration.spec.ts:452](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L452) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 3 | `AWS-S3-004` | [apps/embeddings/test/embed-assets.integration.spec.ts:458](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L458) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [apps/embeddings/test/embed-assets.integration.spec.ts:476](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L476) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 5 | `AWS-S3-004` | [apps/embeddings/test/embed-assets.integration.spec.ts:494](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L494) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 6 | `AWS-S3-004` | [packages/embeddings/src/lib/blob-reader.ts:81](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/embeddings/src/lib/blob-reader.ts#L81) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 7 | `AWS-S3-004` | [packages/embeddings/src/lib/staging-store.ts:24](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/embeddings/src/lib/staging-store.ts#L24) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 8 | `AWS-S3-004` | [packages/embeddings/src/lib/staging-store.ts:56](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/embeddings/src/lib/staging-store.ts#L56) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Bucket |
| 9 | `AWS-S3-004` | [packages/embeddings/src/lib/staging-store.ts:77](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/embeddings/src/lib/staging-store.ts#L77) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 10 | `AWS-S3-005` | [apps/embeddings/test/embed-assets.integration.spec.ts:452](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L452) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 11 | `AWS-S3-005` | [apps/embeddings/test/embed-assets.integration.spec.ts:458](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L458) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 12 | `AWS-S3-005` | [apps/embeddings/test/embed-assets.integration.spec.ts:476](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L476) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 13 | `AWS-S3-005` | [packages/embeddings/src/lib/blob-reader.ts:81](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/embeddings/src/lib/blob-reader.ts#L81) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 14 | `AWS-S3-005` | [packages/embeddings/src/lib/staging-store.ts:56](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/embeddings/src/lib/staging-store.ts#L56) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Key |
| 15 | `AWS-S3-005` | [packages/embeddings/src/lib/staging-store.ts:77](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/embeddings/src/lib/staging-store.ts#L77) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 16 | `AWS-S3-007` | [apps/embeddings/test/embed-assets.integration.spec.ts:376](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L376) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 17 | `AWS-S3-007` | [apps/embeddings/test/embed-assets.integration.spec.ts:428](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L428) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 18 | `AWS-S3-007` | [packages/embeddings/src/lib/blob-reader.ts:57](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/embeddings/src/lib/blob-reader.ts#L57) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 19 | `AWS-S3-008` | [apps/embeddings/test/embed-assets.integration.spec.ts:376](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L376) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 20 | `AWS-S3-008` | [apps/embeddings/test/embed-assets.integration.spec.ts:428](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L428) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 21 | `AWS-S3-008` | [packages/embeddings/src/lib/blob-reader.ts:57](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/embeddings/src/lib/blob-reader.ts#L57) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 22 | `AXIOS-007` | [apps/web/src/routes/login.tsx:27](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/routes/login.tsx#L27) | A condition decides whether axios#default.post runs |
| 23 | `AXIOS-007` | [apps/web/src/routes/login.tsx:41](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/routes/login.tsx#L41) | A condition decides whether axios#default.post runs |
| 24 | `AXIOS-010` | [apps/web/src/routes/login.tsx:27](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/routes/login.tsx#L27) | A condition decides whether axios#default.post runs |
| 25 | `AXIOS-010` | [apps/web/src/routes/login.tsx:41](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/routes/login.tsx#L41) | A condition decides whether axios#default.post runs |
| 26 | `AXIOS-013` | [apps/web/src/routes/login.tsx:27](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/routes/login.tsx#L27) | A condition decides whether axios#default.post runs |
| 27 | `AXIOS-013` | [apps/web/src/routes/login.tsx:41](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/routes/login.tsx#L41) | A condition decides whether axios#default.post runs |
| 28 | `NEST-DI-006` | [apps/product/src/app/app.service.ts:11](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.service.ts#L11) | unavailable value ProductRepositoryService at apps/product/src/app/app.service.ts:11 |
| 29 | `NEST-DI-009` | [apps/product/src/app/app.service.ts:11](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.service.ts#L11) | unavailable value ProductRepositoryService at apps/product/src/app/app.service.ts:11 |
| 30 | `NEST-GUARD-001` | [apps/auth/src/app/user/user.controller.ts:26](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/auth/src/app/user/user.controller.ts#L26) | Unresolved callable member canActivate |
| 31 | `NEST-GUARD-001` | [apps/order/src/app/app.controller.ts:49](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/order/src/app/app.controller.ts#L49) | Unresolved callable member canActivate |
| 32 | `NEST-GUARD-001` | [apps/order/src/app/app.controller.ts:62](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/order/src/app/app.controller.ts#L62) | Unresolved callable member canActivate |
| 33 | `NEST-GUARD-001` | [apps/order/src/app/app.controller.ts:87](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/order/src/app/app.controller.ts#L87) | Unresolved callable member canActivate |
| 34 | `NEST-GUARD-001` | [apps/order/src/app/app.controller.ts:112](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/order/src/app/app.controller.ts#L112) | Unresolved callable member canActivate |
| 35 | `NEST-GUARD-001` | [apps/order/src/app/app.controller.ts:142](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/order/src/app/app.controller.ts#L142) | Unresolved callable member canActivate |
| 36 | `NEST-GUARD-001` | [apps/order/src/app/app.controller.ts:155](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/order/src/app/app.controller.ts#L155) | Unresolved callable member canActivate |
| 37 | `NEST-GUARD-001` | [apps/order/src/app/order/order-admin.controller.ts:33](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/order/src/app/order/order-admin.controller.ts#L33) | Unresolved callable member canActivate |
| 38 | `NEST-HEALTH-002` | [packages/core/src/lib/health/health.controller.ts:45](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/core/src/lib/health/health.controller.ts#L45) | Unresolved unit value |
| 39 | `NEST-HEALTH-002` | [packages/core/src/lib/health/health.controller.ts:46](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/core/src/lib/health/health.controller.ts#L46) | Unresolved unit value |
| 40 | `NEST-INT-001` | [apps/embeddings/src/image/image.controller.ts:55](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/src/image/image.controller.ts#L55) | Unresolved callable member intercept |
| 41 | `NEST-INT-002` | [packages/core/src/lib/nest/bootstrap.ts:45](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/core/src/lib/nest/bootstrap.ts#L45) | Unproven argument context |
| 42 | `NEST-JWT-001` | [packages/core/src/lib/auth/auth.service.ts:12](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/core/src/lib/auth/auth.service.ts#L12) | Unresolved payload or options |
| 43 | `NEST-MOD-001` | [apps/product/src/app/app.module.ts:16](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L16) | Unresolved import marker |
| 44 | `NEST-MOD-001` | [apps/product/src/app/app.module.ts:17](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L17) | Unresolved import marker |
| 45 | `NEST-MOD-001` | [apps/product/src/app/app.module.ts:18](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L18) | Unresolved import marker |
| 46 | `NEST-MOD-001` | [apps/product/src/app/app.module.ts:25](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L25) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [apps/product/src/app/app.module.ts:16](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L16) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [apps/product/src/app/app.module.ts:17](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L17) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [apps/product/src/app/app.module.ts:18](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L18) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [apps/product/src/app/app.module.ts:25](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L25) | Unresolved import marker |
| 51 | `NEST-MOD-003` | [apps/product/src/app/app.module.ts:16](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L16) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [apps/product/src/app/app.module.ts:17](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L17) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [apps/product/src/app/app.module.ts:18](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L18) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [apps/product/src/app/app.module.ts:25](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L25) | Unresolved import marker |
| 55 | `NEST-MOD-004` | [apps/product/src/app/app.module.ts:16](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L16) | Unresolved collection entry |
| 56 | `NEST-MOD-004` | [apps/product/src/app/app.module.ts:17](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L17) | Unresolved collection entry |
| 57 | `NEST-MOD-004` | [apps/product/src/app/app.module.ts:18](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L18) | Unresolved collection entry |
| 58 | `NEST-MOD-004` | [apps/product/src/app/app.module.ts:25](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L25) | Unresolved collection entry |
| 59 | `NEST-MOD-005` | [apps/product/src/app/app.module.ts:16](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L16) | Unresolved collection entry |
| 60 | `NEST-MOD-005` | [apps/product/src/app/app.module.ts:17](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L17) | Unresolved collection entry |
| 61 | `NEST-MOD-005` | [apps/product/src/app/app.module.ts:18](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L18) | Unresolved collection entry |
| 62 | `NEST-MOD-005` | [apps/product/src/app/app.module.ts:25](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/product/src/app/app.module.ts#L25) | Unresolved collection entry |
| 63 | `NEST-PASSPORT-001` | [packages/core/src/lib/auth/jwt.strategy.ts:16](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/core/src/lib/auth/jwt.strategy.ts#L16) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 64 | `NEST-PIPE-002` | [packages/core/src/lib/nest/bootstrap.ts:60](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/core/src/lib/nest/bootstrap.ts#L60) | Unproven argument context |
| 65 | `PG-002` | [packages/db/test/search.integration.test.ts:60](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L60) | Unresolved argument of pg#Pool |
| 66 | `PG-004` | [apps/embeddings/test/embed-assets.integration.spec.ts:88](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L88) | Unresolved condition argument of pg#Client |
| 67 | `PG-004` | [apps/embeddings/test/embed-assets.integration.spec.ts:89](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L89) | Unresolved condition argument of pg#Client |
| 68 | `PG-004` | [packages/db/test/catalog.integration.test.ts:59](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/catalog.integration.test.ts#L59) | Unresolved condition argument of pg#Client |
| 69 | `PG-004` | [packages/db/test/search.integration.test.ts:192](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L192) | Unresolved condition argument of pg#Client |
| 70 | `PG-004` | [packages/db/test/search.integration.test.ts:193](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L193) | Unresolved condition argument of pg#Client |
| 71 | `PG-005` | [packages/db/test/search.integration.test.ts:60](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L60) | Unresolved argument of pg#Pool |
| 72 | `PG-006` | [apps/embeddings/test/embed-assets.integration.spec.ts:88](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L88) | Unresolved argument of pg#Client |
| 73 | `PG-006` | [apps/embeddings/test/embed-assets.integration.spec.ts:89](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L89) | Unresolved argument of pg#Client |
| 74 | `PG-006` | [packages/db/test/catalog.integration.test.ts:59](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/catalog.integration.test.ts#L59) | Unresolved argument of pg#Client |
| 75 | `PG-006` | [packages/db/test/search.integration.test.ts:60](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L60) | Unresolved argument of pg#Pool |
| 76 | `PG-006` | [packages/db/test/search.integration.test.ts:192](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L192) | Unresolved argument of pg#Client |
| 77 | `PG-006` | [packages/db/test/search.integration.test.ts:193](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L193) | Unresolved argument of pg#Client |
| 78 | `PG-008` | [apps/embeddings/test/embed-assets.integration.spec.ts:88](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L88) | Cannot verify pg#Client text |
| 79 | `PG-008` | [apps/embeddings/test/embed-assets.integration.spec.ts:89](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L89) | Cannot verify pg#Client text |
| 80 | `PG-008` | [packages/db/test/catalog.integration.test.ts:59](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/catalog.integration.test.ts#L59) | Cannot verify pg#Client text |
| 81 | `PG-008` | [packages/db/test/search.integration.test.ts:60](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L60) | Cannot verify pg#Pool text |
| 82 | `PG-008` | [packages/db/test/search.integration.test.ts:192](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L192) | Cannot verify pg#Client text |
| 83 | `PG-008` | [packages/db/test/search.integration.test.ts:193](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L193) | Cannot verify pg#Client text |
| 84 | `PG-010` | [apps/embeddings/test/embed-assets.integration.spec.ts:88](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L88) | Unresolved condition argument of pg#Client |
| 85 | `PG-010` | [apps/embeddings/test/embed-assets.integration.spec.ts:89](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L89) | Unresolved condition argument of pg#Client |
| 86 | `PG-010` | [packages/db/test/catalog.integration.test.ts:59](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/catalog.integration.test.ts#L59) | Unresolved condition argument of pg#Client |
| 87 | `PG-010` | [packages/db/test/search.integration.test.ts:60](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L60) | Unresolved argument of pg#Pool |
| 88 | `PG-010` | [packages/db/test/search.integration.test.ts:192](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L192) | Unresolved condition argument of pg#Client |
| 89 | `PG-010` | [packages/db/test/search.integration.test.ts:193](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L193) | Unresolved condition argument of pg#Client |
| 90 | `PG-011` | [apps/embeddings/test/embed-assets.integration.spec.ts:86](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/embeddings/test/embed-assets.integration.spec.ts#L86) | Cannot verify pg#Client sslnegotiation |
| 91 | `PG-011` | [packages/db/test/catalog.integration.test.ts:56](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/catalog.integration.test.ts#L56) | Cannot verify pg#Client sslnegotiation |
| 92 | `PG-011` | [packages/db/test/catalog.integration.test.ts:368](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/catalog.integration.test.ts#L368) | Cannot verify pg#Client sslnegotiation |
| 93 | `PG-011` | [packages/db/test/search.integration.test.ts:65](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L65) | Cannot verify pg#Client sslnegotiation |
| 94 | `PG-011` | [packages/db/test/search.integration.test.ts:190](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L190) | Cannot verify pg#Client sslnegotiation |
| 95 | `PG-019` | [packages/db/test/search.integration.test.ts:60](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L60) | Unresolved argument of pg#Pool |
| 96 | `PINO-001` | [apps/web/src/services/logger.server.ts:15](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/services/logger.server.ts#L15) | Cannot verify pino#default prettyPrint |
| 97 | `PINO-002` | [apps/web/src/services/logger.server.ts:15](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/services/logger.server.ts#L15) | Cannot verify pino#default customLevels |
| 98 | `PINO-007` | [apps/web/src/services/logger.server.ts:15](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/services/logger.server.ts#L15) | Cannot verify pino#default transport.targets |
| 99 | `PINO-009` | [apps/web/src/services/logger.server.ts:15](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/services/logger.server.ts#L15) | Cannot verify pino#default mixin |
| 100 | `PINO-010` | [apps/web/src/services/logger.server.ts:15](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/services/logger.server.ts#L15) | Cannot verify pino#default levelComparison |
| 101 | `PINO-011` | [apps/web/src/services/logger.server.ts:15](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/services/logger.server.ts#L15) | Cannot verify pino#default redact.paths |
| 102 | `PRISMA-001` | [packages/db/test/search.integration.test.ts:2378](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L2378) | Unresolved argument of @prisma/client#PrismaClient |
| 103 | `PRISMA-011` | [packages/db/test/search.integration.test.ts:203](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/db/test/search.integration.test.ts#L203) | Unresolved argument of @prisma/client#PrismaClient |
| 104 | `REACT-ROUTER-008` | [apps/web/src/routes/login.tsx:52](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/routes/login.tsx#L52) | A condition decides whether react-router#redirect runs |
| 105 | `REACT-ROUTER-010` | [packages/ui/src/lib/buttons/checkout/CheckoutButton.spec.tsx:30](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/ui/src/lib/buttons/checkout/CheckoutButton.spec.tsx#L30) | Cannot verify react-router/dom#RouterProvider router |
| 106 | `REACT-ROUTER-010` | [packages/ui/src/lib/header/Header.spec.tsx:40](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/ui/src/lib/header/Header.spec.tsx#L40) | Cannot verify react-router/dom#RouterProvider router |
| 107 | `REACT-ROUTER-010` | [packages/ui/src/lib/navigation/MobileNavigation.spec.tsx:43](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/ui/src/lib/navigation/MobileNavigation.spec.tsx#L43) | Cannot verify react-router/dom#RouterProvider router |
| 108 | `REACT-ROUTER-010` | [packages/ui/src/lib/providers/router.tsx:20](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/ui/src/lib/providers/router.tsx#L20) | Cannot verify react-router/dom#RouterProvider router |
| 109 | `TLR-001` | [packages/ui/src/test-utils.tsx:48](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/ui/src/test-utils.tsx#L48) | Unresolved condition argument of @testing-library/react#render |
| 110 | `TLR-005` | [packages/ui/src/test-utils.tsx:48](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/ui/src/test-utils.tsx#L48) | Cannot verify @testing-library/react#render onUncaughtError |
| 111 | `TLR-007` | [packages/ui/src/test-utils.tsx:48](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/ui/src/test-utils.tsx#L48) | Cannot verify @testing-library/react#render legacyRoot |
| 112 | `TLR-014` | [packages/ui/src/test-utils.tsx:48](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/packages/ui/src/test-utils.tsx#L48) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 113 | `TQ-QUERY-002` | [apps/web/src/providers/query.tsx:33](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/providers/query.tsx#L33) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 114 | `TQ-QUERY-006` | [apps/web/src/hooks/useAdminOrders.ts:84](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/hooks/useAdminOrders.ts#L84) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 115 | `TQ-QUERY-006` | [apps/web/src/hooks/useAdminOrders.ts:110](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/hooks/useAdminOrders.ts#L110) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 116 | `TQ-QUERY-012` | [apps/web/src/hooks/useAdminOrders.ts:37](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/hooks/useAdminOrders.ts#L37) | Cannot verify @tanstack/react-query#useQuery enabled |
| 117 | `TQ-QUERY-012` | [apps/web/src/hooks/useAdminOrders.ts:59](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/hooks/useAdminOrders.ts#L59) | Cannot verify @tanstack/react-query#useQuery enabled |
| 118 | `TQ-QUERY-012` | [apps/web/src/hooks/useAdminOrders.ts:84](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/hooks/useAdminOrders.ts#L84) | Cannot verify @tanstack/react-query#useQuery enabled |
| 119 | `TQ-QUERY-012` | [apps/web/src/hooks/useAdminOrders.ts:110](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/hooks/useAdminOrders.ts#L110) | Cannot verify @tanstack/react-query#useQuery enabled |
| 120 | `TQ-QUERY-012` | [apps/web/src/hooks/useProduct.ts:8](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/hooks/useProduct.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 121 | `TQ-QUERY-012` | [apps/web/src/hooks/useProducts.ts:24](https://github.com/proyecto26/projectx/blob/5d82f3222d17c72da8b3a42525129c95b5818a4d/apps/web/src/hooks/useProducts.ts#L24) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 217 | 31 | 42 |
| `react` | 19.2.4, 19.3.1 | 0 | 117 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 84 | 4 | 14 |
| `axios` | 1.21.0 | 0 | 56 | 6 | 22 |
| `@tanstack/react-query` | 5.105.1 | 0 | 55 | 9 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 59 |
| `@nestjs/core` | 12.3.3 | 0 | 8 | 33 | 0 |
| `@aws-sdk/client-s3` | 3.1166.0 | 0 | 10 | 21 | 6 |
| `react-router` | 8.5.1 | 0 | 21 | 5 | 0 |
| `@nestjs/config` | 12.1.0 | 0 | 21 | 0 | 3 |
| `@prisma/client` | 7.10.1 | 0 | 20 | 2 | 0 |
| `@vitejs/plugin-react` | 4.7.0, 5.2.0 | 0 | 0 | 0 | 18 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `stripe` | 20.2.0 | 0 | 0 | 0 | 12 |
| `zod` | 4.6.7 | 0 | 9 | 0 | 0 |
| `@nestjs/testing` | 12.3.3 | 0 | 7 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 6 | 1 |
| `zustand` | 5.0.11 | 0 | 6 | 0 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 5 | 0 | 0 |
| `@nestjs/jwt` | 12.0.3 | 0 | 2 | 1 | 1 |
| `react-dom` | 19.2.4, 19.3.1 | 0 | 4 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 2 | 0 |
| `@testing-library/user-event` | 14.6.8 | 0 | 2 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.1.0 | 0 | 0 | 0 | 1 |
| `@nestjs/axios` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@tanstack/react-form` | 1.33.5 | 0 | 0 | 0 | 0 |
| `express` | 5.3.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `playwright` | 1.64.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18, 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.1, 6.4.4, 8.3.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **644** | **121** | **193** |

<details>
<summary>Results by rule (155 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 9 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 3 | 6 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 5 | 0 | 4 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 2 | 3 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 3 | 2 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 21 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 15 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 4 | 2 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 12 | 0 | 3 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 4 | 2 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 15 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 4 |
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
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 5 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 4 | 0 | 0 |
| [`NEST-CONFIG-002`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/create-config-factory.util.ts#L10-L18) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 10 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 4 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 3 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 2 | 1 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 2 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 8 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 2 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 7 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 36 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 1 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 31 | 5 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 31 | 6 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 6 | 31 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 36 | 0 | 1 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 31 | 6 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 5 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 5 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 5 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 11 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 0 | 0 | 2 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 1 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 36 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 1 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 2 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 1 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 1 | 0 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 1 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 1 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 1 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 1 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 2 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 3 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 3 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 3 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 3 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 3 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 3 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 27 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 71 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 4 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 2 | 1 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 3 | 0 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 4 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 4 | 0 | 0 |
| [`REACT-ROUTER-013`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) | 0 | 4 | 0 | 0 |
| [`REACT-ROUTER-014`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) | 0 | 4 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 2 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`STRIPE-019`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 7 | 1 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 14 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 7 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 14 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 7 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 7 | 0 | 7 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 13 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 7 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 14 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 1 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 5 | 2 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 6 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 14 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 32 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 2 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 8 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 2 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 7 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0, 5.2.0 (rules cover 6.x), `helmet` 8.3.0 (rules cover 9.x), `stripe` 20.2.0 (rules cover 23.x), `vite` 6.4.1, 6.4.4 (rules cover 8.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/axios`, `@tanstack/react-form`, `express`, `passport`, `playwright`, `rxjs`, `supertest`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 132 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@2toad/profanity`, `@arethetypeswrong/cli`, `@biomejs/biome`, `@changesets/changelog-github`, `@changesets/cli`, `@clack/prompts`, `@codemirror/lang-javascript`, `@codemirror/theme-one-dark`, `@eslint/eslintrc`, `@eslint/js`, `@golevelup/ts-jest`, `@headlessui/react`, `@heroicons/react`, `@huggingface/transformers`, `@modelcontextprotocol/client`, `@modelcontextprotocol/sdk`, `@modelcontextprotocol/server`, `@nestjs/common`, `@nestjs/mcp`, `@nestjs/platform-express`, `@nestjs/schematics`, `@oslojs/crypto`, `@oslojs/encoding`, `@playwright/test`, `@prisma/adapter-pg`, `@react-router/dev`, `@react-router/node`, `@react-router/serve`, `@rollup/rollup-linux-arm64-gnu`, `@sendgrid/mail`, `@storybook/react`, `@storybook/react-vite`, `@storybook/test`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@tailwindcss/aspect-ratio`, `@tailwindcss/forms`, `@tailwindcss/line-clamp`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/react-query-devtools`, `@temporalio/activity`, `@temporalio/client`, `@temporalio/common`, `@temporalio/proto`, `@temporalio/testing`, `@temporalio/worker`, `@temporalio/workflow`, `@temporalio/workflow-streams`, `@testing-library/dom`, `@testing-library/jest-dom`, `@turbo/gen`, `@types/bcrypt`, `@types/express`, `@types/fs-extra`, `@types/jest`, `@types/lodash`, `@types/md5`, `@types/mjml`, `@types/multer`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/pg`, `@types/pino`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/webpack`, `@uiw/react-codemirror`, `@vitest/ui`, `@xyflow/react`, `bcrypt`, `chalk`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `commander`, `crypto-js`, `daisyui`, `deepmerge`, `dotenv-mono`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `execa`, `express-rate-limit`, `framer-motion`, `fs-extra`, `globals`, `handlebars`, `husky`, `isbot`, `jest`, `js-md5`, `jsdom`, `lint-staged`, `lodash`, `lucide-react`, `mjml`, `nestjs-pino`, `ora`, `pino-pretty`, `prettier`, `prisma`, `publint`, `radix-ui`, `react-otp-input`, `react-toastify`, `react-use-cart`, `reflect-metadata`, `remix-utils`, `sharp`, `sonner`, `source-map-support`, `tailwind-merge`, `tiny-invariant`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tsconfig-paths-webpack-plugin`, `tslib`, `tsup`, `tsx`, `turbo`, `tw-animate-css`, `typescript`, `typescript-eslint`, `usehooks-ts`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/proyecto26/projectx.git
cd projectx
git checkout 5d82f3222d17c72da8b3a42525129c95b5818a4d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
