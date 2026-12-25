# Pritamchaurasiya/Learning_Hub

The scan reported no problems. 186 of the 5,451 checks stayed open.

| | |
|---|---|
| Project | [Pritamchaurasiya/Learning_Hub](https://github.com/Pritamchaurasiya/Learning_Hub) |
| Commit | [`13958fb`](https://github.com/Pritamchaurasiya/Learning_Hub/tree/13958fb482b960ba0bc77f218e792977e5c83408) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,286 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,451 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3,458 | The code follows the rule |
| Open | 186 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,807 | The rule does not concern this place or the installed version |
| **Total** | **5,451** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Pritamchaurasiya__Learning_Hub.csv.gz](Pritamchaurasiya__Learning_Hub.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 160 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 24 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **186** | |

<details>
<summary>All 186 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [learninghub/backend/src/services/storage/S3StorageProvider.ts:32](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/storage/S3StorageProvider.ts#L32) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [learninghub/backend/src/services/storage/S3StorageProvider.ts:53](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/storage/S3StorageProvider.ts#L53) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 3 | `AWS-S3-004` | [learninghub/backend/src/services/storage/S3StorageProvider.ts:78](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/storage/S3StorageProvider.ts#L78) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-005` | [learninghub/backend/src/services/storage/S3StorageProvider.ts:32](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/storage/S3StorageProvider.ts#L32) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 5 | `AWS-S3-005` | [learninghub/backend/src/services/storage/S3StorageProvider.ts:53](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/storage/S3StorageProvider.ts#L53) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 6 | `AWS-S3-005` | [learninghub/backend/src/services/storage/S3StorageProvider.ts:78](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/storage/S3StorageProvider.ts#L78) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 7 | `BULLMQ-002` | [learninghub/backend/src/services/MigratingQueue.ts:32](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/MigratingQueue.ts#L32) | Unresolved argument of bullmq#Queue |
| 8 | `BULLMQ-002` | [tutor/server/queue.ts:20](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/server/queue.ts#L20) | Unresolved argument of bullmq#Queue |
| 9 | `BULLMQ-003` | [learninghub/backend/src/services/MigratingQueue.ts:66](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/MigratingQueue.ts#L66) | Unresolved argument of bullmq#Worker |
| 10 | `BULLMQ-003` | [tutor/server/queue.ts:21](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/server/queue.ts#L21) | Unresolved argument of bullmq#Worker |
| 11 | `BULLMQ-005` | [learninghub/backend/src/services/MigratingQueue.ts:77](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/MigratingQueue.ts#L77) | Cannot verify bullmq#Queue debounce |
| 12 | `BULLMQ-005` | [tutor/tests/queue.test.ts:37](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/tests/queue.test.ts#L37) | Cannot verify bullmq#Queue debounce |
| 13 | `BULLMQ-006` | [learninghub/backend/src/services/MigratingQueue.ts:77](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/MigratingQueue.ts#L77) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 14 | `BULLMQ-006` | [tutor/tests/queue.test.ts:37](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/tests/queue.test.ts#L37) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 15 | `BULLMQ-007` | [learninghub/backend/src/services/MigratingQueue.ts:77](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/MigratingQueue.ts#L77) | Cannot verify bullmq#Queue priority |
| 16 | `BULLMQ-007` | [tutor/tests/queue.test.ts:37](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/tests/queue.test.ts#L37) | Cannot verify bullmq#Queue priority |
| 17 | `BULLMQ-008` | [learninghub/backend/src/services/MigratingQueue.ts:77](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/MigratingQueue.ts#L77) | Cannot verify bullmq#Queue repeat |
| 18 | `BULLMQ-008` | [tutor/tests/queue.test.ts:37](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/tests/queue.test.ts#L37) | Cannot verify bullmq#Queue repeat |
| 19 | `BULLMQ-016` | [learninghub/backend/src/services/MigratingQueue.ts:77](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/MigratingQueue.ts#L77) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 20 | `BULLMQ-016` | [tutor/tests/queue.test.ts:37](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/tests/queue.test.ts#L37) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 21 | `BULLMQ-017` | [learninghub/backend/src/services/MigratingQueue.ts:77](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/MigratingQueue.ts#L77) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 22 | `BULLMQ-017` | [tutor/tests/queue.test.ts:37](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/tests/queue.test.ts#L37) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 23 | `CORS-002` | [learninghub/backend/src/middleware/securityMiddleware.ts:15](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/middleware/securityMiddleware.ts#L15) | Cannot verify cors#default origin |
| 24 | `CORS-003` | [learninghub/backend/src/middleware/securityMiddleware.ts:15](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/middleware/securityMiddleware.ts#L15) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 25 | `EXPRESS-005` | [learninghub/backend/src/server.ts:156](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L156) | A condition decides whether express#default runs |
| 26 | `EXPRESS-005` | [learninghub/backend/src/server.ts:162](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L162) | Unresolved condition argument of express#default |
| 27 | `EXPRESS-005` | [learninghub/backend/src/server.ts:163](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L163) | Unresolved condition argument of express#default |
| 28 | `EXPRESS-005` | [learninghub/backend/src/server.ts:164](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L164) | Unresolved condition argument of express#default |
| 29 | `EXPRESS-005` | [learninghub/backend/src/server.ts:165](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L165) | Unresolved condition argument of express#default |
| 30 | `EXPRESS-005` | [learninghub/backend/src/server.ts:172](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L172) | Unresolved condition argument of express#default |
| 31 | `EXPRESS-005` | [learninghub/backend/src/server.ts:195](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L195) | Unresolved condition argument of express#default |
| 32 | `EXPRESS-005` | [learninghub/backend/src/server.ts:196](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L196) | Unresolved condition argument of express#default |
| 33 | `EXPRESS-005` | [learninghub/backend/src/server.ts:197](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L197) | Unresolved condition argument of express#default |
| 34 | `EXPRESS-005` | [learninghub/backend/src/server.ts:200](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L200) | Unresolved condition argument of express#default |
| 35 | `EXPRESS-005` | [learninghub/backend/src/server.ts:203](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L203) | A condition decides whether express#default runs |
| 36 | `EXPRESS-005` | [learninghub/backend/tests/controllers/aiController.test.ts:80](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/controllers/aiController.test.ts#L80) | Unresolved condition argument of express#default |
| 37 | `EXPRESS-005` | [learninghub/backend/tests/controllers/aiCouncilController.test.ts:26](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/controllers/aiCouncilController.test.ts#L26) | Unresolved condition argument of express#default |
| 38 | `EXPRESS-005` | [learninghub/backend/tests/controllers/newEnginesController.test.ts:13](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/controllers/newEnginesController.test.ts#L13) | Unresolved condition argument of express#default |
| 39 | `EXPRESS-005` | [learninghub/backend/tests/controllers/newEnginesController.test.ts:14](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/controllers/newEnginesController.test.ts#L14) | Unresolved condition argument of express#default |
| 40 | `EXPRESS-005` | [learninghub/backend/tests/controllers/newEnginesController.test.ts:15](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/controllers/newEnginesController.test.ts#L15) | Unresolved condition argument of express#default |
| 41 | `EXPRESS-005` | [learninghub/backend/tests/controllers/newEnginesController.test.ts:16](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/controllers/newEnginesController.test.ts#L16) | Unresolved condition argument of express#default |
| 42 | `EXPRESS-005` | [learninghub/backend/tests/controllers/newEnginesController.test.ts:17](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/controllers/newEnginesController.test.ts#L17) | Unresolved condition argument of express#default |
| 43 | `EXPRESS-005` | [learninghub/backend/tests/controllers/testsController.test.ts:75](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/controllers/testsController.test.ts#L75) | Unresolved condition argument of express#default |
| 44 | `EXPRESS-022` | [learninghub/backend/src/routes/index.ts:89](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/index.ts#L89) | Unresolved argument of express#Router |
| 45 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/careerOrchestrator.routes.ts:7](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/careerOrchestrator.routes.ts#L7) | Unresolved argument of express#Router |
| 46 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/careerOrchestrator.routes.ts:8](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/careerOrchestrator.routes.ts#L8) | Unresolved argument of express#Router |
| 47 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/careerOrchestrator.routes.ts:9](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/careerOrchestrator.routes.ts#L9) | Unresolved argument of express#Router |
| 48 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/ebooks.routes.ts:14](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/ebooks.routes.ts#L14) | Unresolved argument of express#Router |
| 49 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/ebooks.routes.ts:15](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/ebooks.routes.ts#L15) | Unresolved argument of express#Router |
| 50 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/ebooks.routes.ts:16](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/ebooks.routes.ts#L16) | Unresolved argument of express#Router |
| 51 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/ebooks.routes.ts:17](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/ebooks.routes.ts#L17) | Unresolved argument of express#Router |
| 52 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/examContent.routes.ts:35](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/examContent.routes.ts#L35) | Unresolved argument of express#Router |
| 53 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/media.routes.ts:21](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/media.routes.ts#L21) | Unresolved argument of express#Router |
| 54 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/media.routes.ts:24](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/media.routes.ts#L24) | Unresolved argument of express#Router |
| 55 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/recommendations.routes.ts:31](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/recommendations.routes.ts#L31) | Unresolved argument of express#Router |
| 56 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/recommendations.routes.ts:37](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/recommendations.routes.ts#L37) | Unresolved argument of express#Router |
| 57 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/recommendations.routes.ts:40](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/recommendations.routes.ts#L40) | Unresolved argument of express#Router |
| 58 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/recommendations.routes.ts:43](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/recommendations.routes.ts#L43) | Unresolved argument of express#Router |
| 59 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/userAnalytics.routes.ts:32](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/userAnalytics.routes.ts#L32) | Unresolved argument of express#Router |
| 60 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/userAnalytics.routes.ts:35](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/userAnalytics.routes.ts#L35) | Unresolved argument of express#Router |
| 61 | `EXPRESS-022` | [learninghub/backend/src/routes/v1/userAnalytics.routes.ts:41](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/userAnalytics.routes.ts#L41) | Unresolved argument of express#Router |
| 62 | `EXPRESS-022` | [learninghub/backend/src/server.ts:184](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L184) | Unresolved argument of express#default |
| 63 | `EXPRESS-022` | [learninghub/backend/tests/controllers/ebookStudy.test.ts:12](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/controllers/ebookStudy.test.ts#L12) | Unresolved argument of express#default |
| 64 | `EXPRESS-022` | [learninghub/backend/tests/controllers/ebookStudy.test.ts:13](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/controllers/ebookStudy.test.ts#L13) | Unresolved argument of express#default |
| 65 | `EXPRESS-022` | [learninghub/backend/tests/controllers/ebookStudy.test.ts:14](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/controllers/ebookStudy.test.ts#L14) | Unresolved argument of express#default |
| 66 | `JWT-001` | [learninghub/backend/src/controllers/adminAuthController.ts:114](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L114) | A condition decides whether jsonwebtoken#default.sign runs |
| 67 | `JWT-002` | [learninghub/backend/src/controllers/adminAuthController.ts:114](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L114) | A condition decides whether jsonwebtoken#default.sign runs |
| 68 | `JWT-002` | [learninghub/backend/src/controllers/authController.ts:24](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/authController.ts#L24) | Unresolved argument of jsonwebtoken#default.sign |
| 69 | `JWT-002` | [learninghub/backend/src/routes/v1/ai.routes.ts:111](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/ai.routes.ts#L111) | Unresolved argument of jsonwebtoken#default.sign |
| 70 | `JWT-002` | [learninghub/backend/src/services/AuthService.ts:287](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/AuthService.ts#L287) | Unresolved condition argument of jsonwebtoken#default.sign |
| 71 | `JWT-002` | [learninghub/backend/src/services/AuthService.ts:295](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/AuthService.ts#L295) | Unresolved condition argument of jsonwebtoken#default.sign |
| 72 | `JWT-002` | [learninghub/backend/src/services/AuthService.ts:545](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/AuthService.ts#L545) | Unresolved condition argument of jsonwebtoken#default.sign |
| 73 | `JWT-002` | [learninghub/backend/src/services/AuthService.ts:553](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/AuthService.ts#L553) | Unresolved condition argument of jsonwebtoken#default.sign |
| 74 | `JWT-002` | [learninghub/backend/src/utils/auth.ts:18](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/utils/auth.ts#L18) | Unresolved condition argument of jsonwebtoken#default.sign |
| 75 | `JWT-002` | [learninghub/backend/tests/controllers/authController.test.ts:590](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/controllers/authController.test.ts#L590) | Unresolved argument of jsonwebtoken#default.sign |
| 76 | `JWT-002` | [learninghub/backend/tests/helpers/auth.helper.ts:10](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/helpers/auth.helper.ts#L10) | Unresolved argument of jsonwebtoken#default.sign |
| 77 | `JWT-002` | [learninghub/backend/tests/helpers/auth.helper.ts:21](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/helpers/auth.helper.ts#L21) | Unresolved argument of jsonwebtoken#default.sign |
| 78 | `JWT-003` | [learninghub/backend/src/controllers/adminAuthController.ts:216](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L216) | A condition decides whether jsonwebtoken#default.verify runs |
| 79 | `JWT-003` | [learninghub/backend/src/controllers/authController.ts:31](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/authController.ts#L31) | Unresolved argument of jsonwebtoken#default.verify |
| 80 | `JWT-003` | [learninghub/backend/src/services/AuthService.ts:251](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/AuthService.ts#L251) | Unresolved argument of jsonwebtoken#default.verify |
| 81 | `JWT-003` | [learninghub/backend/src/services/AuthService.ts:504](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/AuthService.ts#L504) | Unresolved argument of jsonwebtoken#default.verify |
| 82 | `JWT-003` | [learninghub/backend/src/utils/auth.ts:40](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/utils/auth.ts#L40) | Unresolved argument of jsonwebtoken#default.verify |
| 83 | `JWT-003` | [learninghub/backend/src/utils/auth.ts:47](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/utils/auth.ts#L47) | Unresolved argument of jsonwebtoken#default.verify |
| 84 | `JWT-004` | [learninghub/backend/src/controllers/adminAuthController.ts:216](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L216) | A condition decides whether jsonwebtoken#default.verify runs |
| 85 | `JWT-004` | [learninghub/backend/src/controllers/authController.ts:31](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/authController.ts#L31) | Unresolved argument of jsonwebtoken#default.verify |
| 86 | `JWT-004` | [learninghub/backend/src/services/AuthService.ts:251](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/AuthService.ts#L251) | Unresolved argument of jsonwebtoken#default.verify |
| 87 | `JWT-004` | [learninghub/backend/src/services/AuthService.ts:504](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/AuthService.ts#L504) | Unresolved argument of jsonwebtoken#default.verify |
| 88 | `JWT-004` | [learninghub/backend/src/utils/auth.ts:40](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/utils/auth.ts#L40) | Unresolved argument of jsonwebtoken#default.verify |
| 89 | `JWT-004` | [learninghub/backend/src/utils/auth.ts:47](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/utils/auth.ts#L47) | Unresolved argument of jsonwebtoken#default.verify |
| 90 | `JWT-006` | [learninghub/backend/src/controllers/adminAuthController.ts:114](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L114) | A condition decides whether jsonwebtoken#default.sign runs |
| 91 | `JWT-007` | [learninghub/backend/src/controllers/adminAuthController.ts:114](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L114) | A condition decides whether jsonwebtoken#default.sign runs |
| 92 | `JWT-008` | [learninghub/backend/src/controllers/adminAuthController.ts:114](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L114) | A condition decides whether jsonwebtoken#default.sign runs |
| 93 | `JWT-008` | [learninghub/backend/src/services/AuthService.ts:287](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/AuthService.ts#L287) | Cannot verify jsonwebtoken#default.sign algorithm |
| 94 | `JWT-008` | [learninghub/backend/src/services/AuthService.ts:295](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/AuthService.ts#L295) | Cannot verify jsonwebtoken#default.sign algorithm |
| 95 | `JWT-008` | [learninghub/backend/src/services/AuthService.ts:545](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/AuthService.ts#L545) | Cannot verify jsonwebtoken#default.sign algorithm |
| 96 | `JWT-008` | [learninghub/backend/src/services/AuthService.ts:553](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/AuthService.ts#L553) | Cannot verify jsonwebtoken#default.sign algorithm |
| 97 | `JWT-008` | [learninghub/backend/src/utils/auth.ts:18](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/utils/auth.ts#L18) | Cannot verify jsonwebtoken#default.sign algorithm |
| 98 | `JWT-009` | [learninghub/backend/src/controllers/adminAuthController.ts:216](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L216) | A condition decides whether jsonwebtoken#default.verify runs |
| 99 | `JWT-010` | [learninghub/backend/src/controllers/adminAuthController.ts:216](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L216) | A condition decides whether jsonwebtoken#default.verify runs |
| 100 | `JWT-011` | [learninghub/backend/src/controllers/adminAuthController.ts:114](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L114) | A condition decides whether jsonwebtoken#default.sign runs |
| 101 | `JWT-012` | [learninghub/backend/src/controllers/adminAuthController.ts:114](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L114) | A condition decides whether jsonwebtoken#default.sign runs |
| 102 | `JWT-013` | [learninghub/backend/src/controllers/adminAuthController.ts:216](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L216) | A condition decides whether jsonwebtoken#default.verify runs |
| 103 | `JWT-014` | [learninghub/backend/src/controllers/adminAuthController.ts:216](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L216) | A condition decides whether jsonwebtoken#default.verify runs |
| 104 | `JWT-015` | [learninghub/backend/src/controllers/adminAuthController.ts:114](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L114) | A condition decides whether jsonwebtoken#default.sign runs |
| 105 | `JWT-016` | [learninghub/backend/src/controllers/adminAuthController.ts:216](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L216) | A condition decides whether jsonwebtoken#default.verify runs |
| 106 | `JWT-017` | [learninghub/backend/src/controllers/adminAuthController.ts:216](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/controllers/adminAuthController.ts#L216) | A condition decides whether jsonwebtoken#default.verify runs |
| 107 | `MULTER-004` | [learninghub/backend/src/services/FileUploadService.ts:81](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/FileUploadService.ts#L81) | Cannot verify multer#default limits.fileSize |
| 108 | `MULTER-004` | [learninghub/backend/src/services/MediaService.ts:41](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/MediaService.ts#L41) | Cannot verify multer#default limits.fileSize |
| 109 | `MULTER-009` | [learninghub/backend/src/services/FileUploadService.ts:81](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/FileUploadService.ts#L81) | Cannot verify multer#default fileFilter |
| 110 | `MULTER-009` | [learninghub/backend/src/services/MediaService.ts:41](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/MediaService.ts#L41) | Cannot verify multer#default fileFilter |
| 111 | `NEXT-FETCH-001` | [tutor/app/page.tsx:1](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/app/page.tsx#L1) | Unresolved nested view calls |
| 112 | `NEXT-RSC-001` | [tutor/app/page.tsx:1](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/app/page.tsx#L1) | Unresolved nested view calls |
| 113 | `NODEMAILER-009` | [learninghub/backend/src/services/EmailService.ts:33](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/services/EmailService.ts#L33) | Cannot verify nodemailer#default.createTransport secure |
| 114 | `PG-004` | [tutor/scripts/migrate.ts:15](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/scripts/migrate.ts#L15) | Unresolved condition argument of pg#Client |
| 115 | `PG-004` | [tutor/scripts/migrate.ts:18](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/scripts/migrate.ts#L18) | Unresolved condition argument of pg#Client |
| 116 | `PG-006` | [tutor/scripts/migrate.ts:15](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/scripts/migrate.ts#L15) | Unresolved argument of pg#Client |
| 117 | `PG-006` | [tutor/scripts/migrate.ts:18](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/scripts/migrate.ts#L18) | Unresolved argument of pg#Client |
| 118 | `PG-008` | [tutor/scripts/migrate.ts:15](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/scripts/migrate.ts#L15) | Cannot verify pg#Client text |
| 119 | `PG-008` | [tutor/scripts/migrate.ts:18](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/scripts/migrate.ts#L18) | Cannot verify pg#Client text |
| 120 | `PG-010` | [tutor/scripts/migrate.ts:15](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/scripts/migrate.ts#L15) | Unresolved condition argument of pg#Client |
| 121 | `PG-010` | [tutor/scripts/migrate.ts:18](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/scripts/migrate.ts#L18) | Unresolved condition argument of pg#Client |
| 122 | `PG-011` | [tutor/scripts/migrate.ts:7](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/scripts/migrate.ts#L7) | Cannot verify pg#Client sslnegotiation |
| 123 | `SOCKETIO-001` | [learninghub/backend/src/websockets/index.ts:272](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/websockets/index.ts#L272) | Unresolved argument of socket.io#Server |
| 124 | `SOCKETIO-001` | [learninghub/backend/src/websockets/index.ts:285](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/websockets/index.ts#L285) | Unresolved argument of socket.io#Server |
| 125 | `SOCKETIO-004` | [learninghub/backend/src/server.ts:59](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/server.ts#L59) | Unresolved argument of socket.io#Server |
| 126 | `SOCKETIO-004` | [learninghub/backend/tests/websockets/security.test.ts:58](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/websockets/security.test.ts#L58) | Unresolved argument of socket.io#Server |
| 127 | `SOCKETIO-009` | [learninghub/backend/src/websockets/index.ts:59](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/websockets/index.ts#L59) | Unresolved argument of socket.io#Server |
| 128 | `SUPERTEST-001` | [learninghub/backend/tests/helpers/request.helper.ts:20](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/tests/helpers/request.helper.ts#L20) | Unresolved argument of supertest#default |
| 129 | `TLR-005` | [learninghub/src/test/test-utils.tsx:44](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/test/test-utils.tsx#L44) | Cannot verify @testing-library/react#render onUncaughtError |
| 130 | `TLR-014` | [learninghub/src/test/test-utils.tsx:44](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/test/test-utils.tsx#L44) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 131 | `TQ-QUERY-001` | [learninghub/src/pages/SettingsPage.tsx:326](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/SettingsPage.tsx#L326) | Unresolved argument of @tanstack/react-query#useQuery |
| 132 | `TQ-QUERY-002` | [learninghub/src/components/credentials/StudentCredentialsPortfolio.test.tsx:148](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/components/credentials/StudentCredentialsPortfolio.test.tsx#L148) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 133 | `TQ-QUERY-002` | [learninghub/src/test/test-utils.tsx:29](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/test/test-utils.tsx#L29) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 134 | `TQ-QUERY-006` | [learninghub/src/components/StudyFocus.tsx:11](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/components/StudyFocus.tsx#L11) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 135 | `TQ-QUERY-006` | [learninghub/src/hooks/useApiQuery.ts:28](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/hooks/useApiQuery.ts#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 136 | `TQ-QUERY-006` | [learninghub/src/pages/SettingsPage.tsx:80](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/SettingsPage.tsx#L80) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 137 | `TQ-QUERY-006` | [learninghub/src/pages/SettingsPage.tsx:326](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/SettingsPage.tsx#L326) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 138 | `TQ-QUERY-006` | [learninghub/src/pages/StudyShelf.tsx:56](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/StudyShelf.tsx#L56) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 139 | `TQ-QUERY-012` | [learninghub/src/components/StudyFocus.tsx:11](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/components/StudyFocus.tsx#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 140 | `TQ-QUERY-012` | [learninghub/src/components/contest/ContestLeaderboard.tsx:112](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/components/contest/ContestLeaderboard.tsx#L112) | Cannot verify @tanstack/react-query#useQuery enabled |
| 141 | `TQ-QUERY-012` | [learninghub/src/hooks/useApiQuery.ts:28](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/hooks/useApiQuery.ts#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 142 | `TQ-QUERY-012` | [learninghub/src/pages/AITutorPage.tsx:244](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/AITutorPage.tsx#L244) | Cannot verify @tanstack/react-query#useQuery enabled |
| 143 | `TQ-QUERY-012` | [learninghub/src/pages/AdminPage.tsx:134](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/AdminPage.tsx#L134) | Cannot verify @tanstack/react-query#useQuery enabled |
| 144 | `TQ-QUERY-012` | [learninghub/src/pages/AdminPage.tsx:144](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/AdminPage.tsx#L144) | Cannot verify @tanstack/react-query#useQuery enabled |
| 145 | `TQ-QUERY-012` | [learninghub/src/pages/AdminPage.tsx:154](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/AdminPage.tsx#L154) | Cannot verify @tanstack/react-query#useQuery enabled |
| 146 | `TQ-QUERY-012` | [learninghub/src/pages/AdminSecurityPage.tsx:17](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/AdminSecurityPage.tsx#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 147 | `TQ-QUERY-012` | [learninghub/src/pages/ContestPage.tsx:62](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/ContestPage.tsx#L62) | Cannot verify @tanstack/react-query#useQuery enabled |
| 148 | `TQ-QUERY-012` | [learninghub/src/pages/Dashboard.tsx:164](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/Dashboard.tsx#L164) | Cannot verify @tanstack/react-query#useQuery enabled |
| 149 | `TQ-QUERY-012` | [learninghub/src/pages/Dashboard.tsx:186](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/Dashboard.tsx#L186) | Cannot verify @tanstack/react-query#useQuery enabled |
| 150 | `TQ-QUERY-012` | [learninghub/src/pages/DiscussionsPage.tsx:211](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/DiscussionsPage.tsx#L211) | Cannot verify @tanstack/react-query#useQuery enabled |
| 151 | `TQ-QUERY-012` | [learninghub/src/pages/EbookReaderPage.tsx:49](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/EbookReaderPage.tsx#L49) | Cannot verify @tanstack/react-query#useQuery enabled |
| 152 | `TQ-QUERY-012` | [learninghub/src/pages/LibraryPage.tsx:110](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/LibraryPage.tsx#L110) | Cannot verify @tanstack/react-query#useQuery enabled |
| 153 | `TQ-QUERY-012` | [learninghub/src/pages/LibraryPage.tsx:133](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/LibraryPage.tsx#L133) | Cannot verify @tanstack/react-query#useQuery enabled |
| 154 | `TQ-QUERY-012` | [learninghub/src/pages/LiveClassPage.tsx:786](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/LiveClassPage.tsx#L786) | Cannot verify @tanstack/react-query#useQuery enabled |
| 155 | `TQ-QUERY-012` | [learninghub/src/pages/ProblemWorkspacePage.tsx:420](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/ProblemWorkspacePage.tsx#L420) | Cannot verify @tanstack/react-query#useQuery enabled |
| 156 | `TQ-QUERY-012` | [learninghub/src/pages/ProblemWorkspacePage.tsx:428](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/ProblemWorkspacePage.tsx#L428) | Cannot verify @tanstack/react-query#useQuery enabled |
| 157 | `TQ-QUERY-012` | [learninghub/src/pages/ProblemWorkspacePage.tsx:436](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/ProblemWorkspacePage.tsx#L436) | Cannot verify @tanstack/react-query#useQuery enabled |
| 158 | `TQ-QUERY-012` | [learninghub/src/pages/ProblemWorkspacePage.tsx:444](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/ProblemWorkspacePage.tsx#L444) | Cannot verify @tanstack/react-query#useQuery enabled |
| 159 | `TQ-QUERY-012` | [learninghub/src/pages/SettingsPage.tsx:80](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/SettingsPage.tsx#L80) | Cannot verify @tanstack/react-query#useQuery enabled |
| 160 | `TQ-QUERY-012` | [learninghub/src/pages/SettingsPage.tsx:326](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/SettingsPage.tsx#L326) | Cannot verify @tanstack/react-query#useQuery enabled |
| 161 | `TQ-QUERY-012` | [learninghub/src/pages/StudyShelf.tsx:341](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/StudyShelf.tsx#L341) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 162 | `TQ-QUERY-012` | [learninghub/src/pages/StudyShelf.tsx:362](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/StudyShelf.tsx#L362) | Cannot verify @tanstack/react-query#useQuery enabled |
| 163 | `TQ-QUERY-012` | [learninghub/src/pages/TestsAPage.tsx:406](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/TestsAPage.tsx#L406) | Cannot verify @tanstack/react-query#useQuery enabled |
| 164 | `TQ-QUERY-012` | [learninghub/src/pages/TestsAPage.tsx:443](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/TestsAPage.tsx#L443) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 165 | `TQ-QUERY-012` | [learninghub/src/pages/VerifyCertificatePage.tsx:54](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/VerifyCertificatePage.tsx#L54) | Cannot verify @tanstack/react-query#useQuery enabled |
| 166 | `TQ-QUERY-012` | [learninghub/src/pages/VerifyCertificatePage.tsx:73](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/VerifyCertificatePage.tsx#L73) | Cannot verify @tanstack/react-query#useQuery enabled |
| 167 | `TQ-QUERY-012` | [learninghub/src/pages/VerifyScorecardPage.tsx:60](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/VerifyScorecardPage.tsx#L60) | Cannot verify @tanstack/react-query#useQuery enabled |
| 168 | `TQ-QUERY-014` | [learninghub/src/components/StudyFocus.tsx:11](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/components/StudyFocus.tsx#L11) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 169 | `TQ-QUERY-014` | [learninghub/src/pages/SettingsPage.tsx:326](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/SettingsPage.tsx#L326) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 170 | `TQ-QUERY-015` | [learninghub/src/components/StudyFocus.tsx:11](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/components/StudyFocus.tsx#L11) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 171 | `TQ-QUERY-015` | [learninghub/src/pages/SettingsPage.tsx:326](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/SettingsPage.tsx#L326) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 172 | `TQ-QUERY-016` | [learninghub/src/components/StudyFocus.tsx:11](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/components/StudyFocus.tsx#L11) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 173 | `TQ-QUERY-016` | [learninghub/src/pages/SettingsPage.tsx:326](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/SettingsPage.tsx#L326) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 174 | `TQ-QUERY-017` | [learninghub/src/components/StudyFocus.tsx:11](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/components/StudyFocus.tsx#L11) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 175 | `TQ-QUERY-017` | [learninghub/src/pages/SettingsPage.tsx:326](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/SettingsPage.tsx#L326) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 176 | `TQ-QUERY-019` | [learninghub/src/components/StudyFocus.tsx:11](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/components/StudyFocus.tsx#L11) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 177 | `TQ-QUERY-019` | [learninghub/src/pages/SettingsPage.tsx:326](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/pages/SettingsPage.tsx#L326) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 178 | `ZOD-027` | [learninghub/src/tutor/study.ts:372](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/tutor/study.ts#L372) | A condition decides whether zod#z.object runs |
| 179 | `ZOD-027` | [tutor/edge/coach.ts:294](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/edge/coach.ts#L294) | A condition decides whether zod#z.object runs |
| 180 | `ZOD-027` | [tutor/server/search.ts:22](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/server/search.ts#L22) | Unresolved argument of zod#z.object |
| 181 | `ZOD-027` | [tutor/server/search.ts:22](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/server/search.ts#L22) | Unresolved argument of zod#z.object |
| 182 | `ZOD-031` | [tutor/server/search.ts:22](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/server/search.ts#L22) | Unresolved argument of zod#z.array |
| 183 | `ZOD-056` | [learninghub/backend/src/routes/v1/courses.routes.ts:236](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/courses.routes.ts#L236) | A condition decides whether zod#z.string runs |
| 184 | `ZOD-056` | [learninghub/backend/src/routes/v1/courses.routes.ts:257](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/backend/src/routes/v1/courses.routes.ts#L257) | A condition decides whether zod#z.number runs |
| 185 | `ZOD-056` | [learninghub/src/tutor/study.ts:373](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/learninghub/src/tutor/study.ts#L373) | A condition decides whether zod#z.string runs |
| 186 | `ZOD-056` | [tutor/edge/coach.ts:227](https://github.com/Pritamchaurasiya/Learning_Hub/blob/13958fb482b960ba0bc77f218e792977e5c83408/tutor/edge/coach.ts#L227) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.2 | 0 | 1,118 | 2 | 5 |
| `react` | 18.3.1, 19.3.1 | 0 | 7 | 0 | 1,066 |
| `@tanstack/react-query` | 5.100.6 | 0 | 742 | 47 | 0 |
| `zod` | 3.25.76, 4.6.7 | 0 | 712 | 9 | 12 |
| `express` | 5.3.0 | 0 | 431 | 41 | 12 |
| `vitest` | 4.1.9 | 0 | 0 | 0 | 350 |
| `supertest` | 7.3.2 | 0 | 269 | 1 | 0 |
| `next` | 15.5.31 | 0 | 15 | 2 | 124 |
| `jsonwebtoken` | 9.0.3 | 0 | 78 | 41 | 17 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 129 |
| `pg` | 8.23.1 | 0 | 48 | 9 | 7 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 24 |
| `bullmq` | 6.9.0 | 0 | 0 | 16 | 0 |
| `multer` | 2.5.0 | 0 | 12 | 4 | 0 |
| `helmet` | 8.2.0 | 0 | 0 | 0 | 14 |
| `drizzle-orm` | 0.45.4 | 0 | 13 | 0 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 12 |
| `jose` | 5.10.0, 6.3.1 | 0 | 9 | 0 | 3 |
| `redis` | 5.12.5 | 0 | 0 | 0 | 11 |
| `@aws-sdk/client-s3` | 3.1194.0 | 0 | 1 | 6 | 3 |
| `nodemailer` | 10.6.8 | 0 | 3 | 1 | 3 |
| `socket.io` | 4.8.4 | 0 | 0 | 5 | 0 |
| `zustand` | 4.5.7 | 0 | 0 | 0 | 5 |
| `@sentry/node` | 10.56.0 | 0 | 0 | 0 | 2 |
| `cors` | 2.8.6 | 0 | 0 | 2 | 0 |
| `hono` | 4.13.27 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.3.1, 19.3.1 | 0 | 0 | 0 | 2 |
| `vite` | 5.4.21 | 0 | 0 | 0 | 2 |
| `i18next` | 26.7.2 | 0 | 0 | 0 | 1 |
| `react-i18next` | 17.0.6 | 0 | 0 | 0 | 1 |
| `@testing-library/user-event` | 14.6.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19, 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3,458** | **186** | **1,807** |

<details>
<summary>Results by rule (197 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 2 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 2 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 2 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 2 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 2 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 2 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 10 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 24 | 19 | 4 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 6 | 0 | 6 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 3 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 394 | 22 | 0 |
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
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 0 | 2 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 4 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 4 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 4 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 4 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 4 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 4 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 3 | 0 | 1 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 1 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 3 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 10 | 1 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 11 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 6 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 6 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 10 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 10 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 5 | 6 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 5 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 5 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 10 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 10 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 2 | 1 | 3 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 2 | 1 | 3 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 10 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 2 | 1 | 3 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 2 | 1 | 3 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 2 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 55 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 1 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 55 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 1 | 0 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 1 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 2 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 4 | 1 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 2 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 8 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 6 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 6 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 8 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 1 |
| [`PRISMA-004`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 0 | 0 | 10 |
| [`PRISMA-009`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 0 | 0 | 10 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 14 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 14 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 0 | 0 | 10 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 14 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 14 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 14 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 14 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 14 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 72 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 6 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 80 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 10 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 251 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 108 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 538 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 2 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 0 | 0 | 1 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 0 | 1 |
| [`SENTRY-NODE-008`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 2 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 2 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 65 | 1 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 118 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 69 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 17 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 276 | 0 | 5 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 20 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 280 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 20 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 180 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 42 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 280 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 20 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 124 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 8 | 2 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 79 | 5 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 55 | 29 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 82 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 123 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 82 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 82 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 82 | 2 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 36 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 149 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 5 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 153 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 7 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 10 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 9 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 210 | 4 | 3 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 30 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 55 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 398 | 4 | 8 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 0 | 0 | 2 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 0 | 0 | 2 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x), `@sentry/node` 10.56.0 (rules cover 11.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `helmet` 8.2.0 (rules cover 9.x), `hono` 4.13.27 (rules cover 5.x), `i18next` 26.7.2 (rules cover 27.x), `ioredis` 5.11.1 (rules cover 6.x), `jose` 5.10.0 (rules cover 6.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-i18next` 17.0.6 (rules cover 18.x), `redis` 5.12.5 (rules cover 6.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 5.4.21 (rules cover 8.x), `vitest` 4.1.9 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x), `zustand` 4.5.7 (rules cover 5.x).
- **No matching code.** The rules for `@testing-library/user-event`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `axios`, so their rules did not run.
- **No rule pack.** 122 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@cloudflare/workers-types`, `@codemirror/lang-cpp`, `@codemirror/lang-javascript`, `@codemirror/lang-python`, `@codemirror/theme-one-dark`, `@electric-sql/pglite`, `@electric-sql/pglite-pgvector`, `@electric-sql/pglite-socket`, `@eslint/js`, `@fontsource-variable/inter`, `@fontsource/jetbrains-mono`, `@google/generative-ai`, `@neondatabase/serverless`, `@playwright/test`, `@prisma/extension-read-replicas`, `@sentry/profiling-node`, `@sentry/react`, `@socket.io/redis-adapter`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tanstack/react-query-devtools`, `@tanstack/react-virtual`, `@testing-library/jest-dom`, `@types/bcryptjs`, `@types/bull`, `@types/compression`, `@types/cors`, `@types/dompurify`, `@types/express`, `@types/hpp`, `@types/jest`, `@types/jsonwebtoken`, `@types/katex`, `@types/multer`, `@types/node`, `@types/node-cache`, `@types/nodemailer`, `@types/pdfkit`, `@types/pg`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/speakeasy`, `@types/supertest`, `@types/swagger-jsdoc`, `@types/swagger-ui-express`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@uiw/react-codemirror`, `@vitest/coverage-v8`, `@vitest/ui`, `autoprefixer`, `bcryptjs`, `bull`, `class-variance-authority`, `clsx`, `compression`, `dompurify`, `dotenv`, `electron`, `electron-builder`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-security`, `express-rate-limit`, `framer-motion`, `fuse.js`, `highlight.js`, `hpp`, `html2canvas`, `husky`, `i18next-browser-languagedetector`, `jest`, `jest-mock-extended`, `jsdom`, `jspdf`, `katex`, `lenis`, `lint-staged`, `lucide-react`, `marked`, `miniflare`, `minisearch`, `msw`, `node-cache`, `nodemon`, `pdfkit`, `postcss`, `prisma`, `prom-client`, `qrcode`, `react-helmet-async`, `react-markdown`, `react-router-dom`, `react-virtuoso`, `recharts`, `rollup`, `rollup-plugin-typescript2`, `rollup-plugin-visualizer`, `socket.io-client`, `speakeasy`, `swagger-jsdoc`, `swagger-ui-express`, `tailwind-merge`, `ts-jest`, `ts-node`, `tsx`, `typescript`, `typescript-eslint`, `vite-bundle-analyzer`, `vite-plugin-pwa`, `winston`, `winston-daily-rotate-file`, `workbox-cli`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Pritamchaurasiya/Learning_Hub.git
cd Learning_Hub
git checkout 13958fb482b960ba0bc77f218e792977e5c83408
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
