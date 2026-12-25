# An071003/Nova-Studio

The scan reported no problems. 284 of the 2,408 checks stayed open.

| | |
|---|---|
| Project | [An071003/Nova-Studio](https://github.com/An071003/Nova-Studio) |
| Commit | [`eb1ef69`](https://github.com/An071003/Nova-Studio/tree/eb1ef69d73438aeebb5dd2315ca5968fceb95092) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 229 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,408 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,511 | The code follows the rule |
| Open | 284 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 613 | The rule does not concern this place or the installed version |
| **Total** | **2,408** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [An071003__Nova-Studio.csv](An071003__Nova-Studio.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 206 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 78 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **284** | |

<details>
<summary>All 284 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/api/src/assets/assets.service.ts:187](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L187) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [apps/api/src/assets/assets.service.ts:216](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L216) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [apps/api/src/assets/assets.service.ts:313](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L313) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 4 | `AWS-S3-004` | [apps/api/src/assets/assets.service.ts:358](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L358) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 5 | `AWS-S3-004` | [apps/api/src/assets/assets.service.ts:413](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L413) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [apps/api/src/assets/assets.service.ts:431](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L431) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 7 | `AWS-S3-004` | [apps/api/src/exports/exports.service.ts:311](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L311) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 8 | `AWS-S3-004` | [apps/api/src/exports/exports.service.ts:348](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L348) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 9 | `AWS-S3-004` | [apps/api/src/exports/exports.service.ts:369](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L369) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 10 | `AWS-S3-004` | [apps/api/src/exports/exports.service.ts:431](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L431) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 11 | `AWS-S3-004` | [apps/api/src/exports/exports.service.ts:536](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L536) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 12 | `AWS-S3-004` | [apps/api/src/health/health.controller.ts:56](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/health/health.controller.ts#L56) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 13 | `AWS-S3-004` | [apps/api/src/studio3d/studio3d-tools.service.ts:659](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L659) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 14 | `AWS-S3-004` | [apps/api/src/studio3d/studio3d-tools.service.ts:707](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L707) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 15 | `AWS-S3-004` | [apps/api/src/studio3d/studio3d-tools.service.ts:766](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L766) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 16 | `AWS-S3-004` | [apps/api/src/studio3d/studio3d-tools.service.ts:1024](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L1024) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 17 | `AWS-S3-004` | [apps/api/src/studio3d/studio3d-tools.service.ts:1048](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L1048) | A condition decides whether @aws-sdk/client-s3#HeadObjectCommand runs |
| 18 | `AWS-S3-004` | [apps/api/src/studio3d/studio3d-tools.service.ts:1055](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L1055) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 19 | `AWS-S3-004` | [apps/api/src/studio3d/studio3d-tools.service.ts:1064](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L1064) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 20 | `AWS-S3-004` | [apps/api/src/studio3d/studio3d-tools.service.ts:1194](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L1194) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 21 | `AWS-S3-004` | [apps/worker/src/asset-worker.ts:39](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/asset-worker.ts#L39) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 22 | `AWS-S3-004` | [apps/worker/src/asset-worker.ts:49](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/asset-worker.ts#L49) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 23 | `AWS-S3-004` | [apps/worker/src/asset-worker.ts:60](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/asset-worker.ts#L60) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 24 | `AWS-S3-004` | [apps/worker/src/export-worker.ts:199](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/export-worker.ts#L199) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 25 | `AWS-S3-004` | [apps/worker/src/export-worker.ts:219](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/export-worker.ts#L219) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 26 | `AWS-S3-004` | [apps/worker/src/export-worker.ts:233](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/export-worker.ts#L233) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 27 | `AWS-S3-004` | [apps/worker/src/gen3d-worker.ts:498](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/gen3d-worker.ts#L498) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 28 | `AWS-S3-004` | [apps/worker/src/gen3d-worker.ts:521](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/gen3d-worker.ts#L521) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 29 | `AWS-S3-004` | [apps/worker/src/render3d-worker.ts:348](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/render3d-worker.ts#L348) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 30 | `AWS-S3-004` | [apps/worker/src/render3d-worker.ts:368](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/render3d-worker.ts#L368) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 31 | `AWS-S3-004` | [apps/worker/src/render3d-worker.ts:390](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/render3d-worker.ts#L390) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 32 | `AWS-S3-005` | [apps/api/src/assets/assets.service.ts:216](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L216) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 33 | `AWS-S3-005` | [apps/api/src/assets/assets.service.ts:313](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L313) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 34 | `AWS-S3-005` | [apps/api/src/assets/assets.service.ts:413](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L413) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 35 | `AWS-S3-005` | [apps/api/src/assets/assets.service.ts:431](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L431) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 36 | `AWS-S3-005` | [apps/api/src/exports/exports.service.ts:311](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L311) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 37 | `AWS-S3-005` | [apps/api/src/exports/exports.service.ts:369](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L369) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 38 | `AWS-S3-005` | [apps/api/src/exports/exports.service.ts:536](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L536) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 39 | `AWS-S3-005` | [apps/api/src/studio3d/studio3d-tools.service.ts:1024](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L1024) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 40 | `AWS-S3-005` | [apps/api/src/studio3d/studio3d-tools.service.ts:1048](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L1048) | A condition decides whether @aws-sdk/client-s3#HeadObjectCommand runs |
| 41 | `AWS-S3-005` | [apps/api/src/studio3d/studio3d-tools.service.ts:1055](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L1055) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 42 | `AWS-S3-005` | [apps/api/src/studio3d/studio3d-tools.service.ts:1064](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L1064) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 43 | `AWS-S3-005` | [apps/worker/src/asset-worker.ts:39](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/asset-worker.ts#L39) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 44 | `AWS-S3-005` | [apps/worker/src/asset-worker.ts:49](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/asset-worker.ts#L49) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 45 | `AWS-S3-005` | [apps/worker/src/export-worker.ts:199](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/export-worker.ts#L199) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 46 | `AWS-S3-005` | [apps/worker/src/export-worker.ts:219](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/export-worker.ts#L219) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 47 | `AWS-S3-005` | [apps/worker/src/export-worker.ts:233](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/export-worker.ts#L233) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 48 | `AWS-S3-005` | [apps/worker/src/gen3d-worker.ts:498](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/gen3d-worker.ts#L498) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 49 | `AWS-S3-005` | [apps/worker/src/gen3d-worker.ts:521](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/gen3d-worker.ts#L521) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 50 | `AWS-S3-005` | [apps/worker/src/render3d-worker.ts:348](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/render3d-worker.ts#L348) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 51 | `AWS-S3-005` | [apps/worker/src/render3d-worker.ts:368](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/render3d-worker.ts#L368) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 52 | `AWS-S3-005` | [apps/worker/src/render3d-worker.ts:390](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/render3d-worker.ts#L390) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 53 | `BULLMQ-002` | [apps/api/src/assets/assets.service.ts:136](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L136) | Unresolved argument of bullmq#Queue |
| 54 | `BULLMQ-002` | [apps/api/src/exports/exports.service.ts:171](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L171) | Unresolved argument of bullmq#Queue |
| 55 | `BULLMQ-002` | [apps/api/src/studio3d/studio3d-tools.service.ts:169](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L169) | Unresolved argument of bullmq#Queue |
| 56 | `BULLMQ-002` | [apps/api/src/studio3d/studio3d-tools.service.ts:178](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/studio3d/studio3d-tools.service.ts#L178) | Unresolved argument of bullmq#Queue |
| 57 | `BULLMQ-002` | [apps/worker/src/version-worker.ts:153](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/version-worker.ts#L153) | Unresolved argument of bullmq#Queue |
| 58 | `BULLMQ-003` | [apps/worker/src/asset-worker.ts:34](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/asset-worker.ts#L34) | Unresolved argument of bullmq#Worker |
| 59 | `BULLMQ-003` | [apps/worker/src/export-worker.ts:188](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/export-worker.ts#L188) | Unresolved argument of bullmq#Worker |
| 60 | `BULLMQ-003` | [apps/worker/src/gen3d-worker.ts:483](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/gen3d-worker.ts#L483) | Unresolved argument of bullmq#Worker |
| 61 | `BULLMQ-003` | [apps/worker/src/render3d-worker.ts:315](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/render3d-worker.ts#L315) | Unresolved argument of bullmq#Worker |
| 62 | `BULLMQ-003` | [apps/worker/src/version-worker.ts:157](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/version-worker.ts#L157) | Unresolved argument of bullmq#Worker |
| 63 | `BULLMQ-005` | [apps/api/src/assets/assets.service.ts:366](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L366) | Cannot verify bullmq#Queue debounce |
| 64 | `BULLMQ-005` | [apps/api/src/exports/exports.service.ts:459](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L459) | Cannot verify bullmq#Queue debounce |
| 65 | `BULLMQ-006` | [apps/api/src/assets/assets.service.ts:366](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L366) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 66 | `BULLMQ-006` | [apps/api/src/exports/exports.service.ts:459](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L459) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 67 | `BULLMQ-007` | [apps/api/src/assets/assets.service.ts:366](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L366) | Cannot verify bullmq#Queue priority |
| 68 | `BULLMQ-007` | [apps/api/src/exports/exports.service.ts:459](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L459) | Cannot verify bullmq#Queue priority |
| 69 | `BULLMQ-008` | [apps/api/src/assets/assets.service.ts:366](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L366) | Cannot verify bullmq#Queue repeat |
| 70 | `BULLMQ-008` | [apps/api/src/exports/exports.service.ts:459](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L459) | Cannot verify bullmq#Queue repeat |
| 71 | `BULLMQ-013` | [apps/worker/src/version-worker.ts:170](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/worker/src/version-worker.ts#L170) | Cannot verify bullmq#Queue pattern, every |
| 72 | `BULLMQ-016` | [apps/api/src/assets/assets.service.ts:366](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L366) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 73 | `BULLMQ-016` | [apps/api/src/exports/exports.service.ts:459](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L459) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 74 | `BULLMQ-017` | [apps/api/src/assets/assets.service.ts:366](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/assets/assets.service.ts#L366) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 75 | `BULLMQ-017` | [apps/api/src/exports/exports.service.ts:459](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/exports/exports.service.ts#L459) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 76 | `JWT-002` | [apps/api/src/auth/auth.service.ts:40](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/auth/auth.service.ts#L40) | Unresolved argument of jsonwebtoken#default.sign |
| 77 | `JWT-002` | [apps/api/src/auth/auth.service.ts:309](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/auth/auth.service.ts#L309) | Unresolved argument of jsonwebtoken#default.sign |
| 78 | `JWT-002` | [apps/api/src/projects/projects.service.ts:484](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/projects/projects.service.ts#L484) | Unresolved argument of jsonwebtoken#default.sign |
| 79 | `JWT-002` | [apps/api/src/share/share.service.ts:118](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/share/share.service.ts#L118) | Unresolved argument of jsonwebtoken#default.sign |
| 80 | `JWT-002` | [apps/realtime/src/ticket.ts:39](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/realtime/src/ticket.ts#L39) | Unresolved argument of jsonwebtoken#default.sign |
| 81 | `JWT-003` | [apps/api/src/auth/auth.service.ts:359](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/auth/auth.service.ts#L359) | Unresolved argument of jsonwebtoken#default.verify |
| 82 | `JWT-003` | [apps/api/src/auth/jwt-auth.guard.ts:35](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/auth/jwt-auth.guard.ts#L35) | Unresolved argument of jsonwebtoken#default.verify |
| 83 | `JWT-003` | [apps/api/src/share/share.service.test.ts:32](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/share/share.service.test.ts#L32) | Unresolved argument of jsonwebtoken#default.verify |
| 84 | `JWT-003` | [apps/api/test/realtime-ticket.e2e-spec.ts:129](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/test/realtime-ticket.e2e-spec.ts#L129) | Unresolved argument of jsonwebtoken#default.verify |
| 85 | `JWT-003` | [apps/api/test/realtime-ticket.e2e-spec.ts:158](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/test/realtime-ticket.e2e-spec.ts#L158) | Unresolved argument of jsonwebtoken#default.verify |
| 86 | `JWT-003` | [apps/realtime/src/ticket.ts:57](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/realtime/src/ticket.ts#L57) | Unresolved argument of jsonwebtoken#default.verify |
| 87 | `JWT-004` | [apps/api/src/share/share.service.test.ts:32](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/share/share.service.test.ts#L32) | Unresolved argument of jsonwebtoken#default.verify |
| 88 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 89 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 90 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 91 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 92 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 93 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 94 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 95 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 96 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 97 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 98 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 99 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 100 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 101 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 102 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 103 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 104 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 105 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 106 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 107 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 108 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 109 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 110 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 111 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 112 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 113 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 114 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 115 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 116 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 117 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 118 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 119 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 120 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 121 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 122 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 123 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 124 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 125 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 126 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 127 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 128 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 129 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 130 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 131 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 132 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 133 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 134 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 135 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 136 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 137 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 138 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 139 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 140 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 141 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 142 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 143 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 144 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 145 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 146 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 147 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 148 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 149 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 150 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 151 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 152 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 153 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 154 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 155 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 156 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 157 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 158 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 159 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 160 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 161 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 162 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 163 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 164 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 165 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 166 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 167 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 168 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 169 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 170 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 171 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 172 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 173 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 174 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 175 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 176 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 177 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 178 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 179 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 180 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 181 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 182 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 183 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 184 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 185 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 186 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 187 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 188 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 189 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 190 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 191 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 192 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 193 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 194 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 195 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 196 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 197 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 198 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 199 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 200 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 201 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 202 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 203 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 204 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 205 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 206 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 207 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 208 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 209 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 210 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 211 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 212 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 213 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 214 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 215 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 216 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 217 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 218 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 219 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 220 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 221 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 222 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 223 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 224 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 225 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 226 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 227 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 228 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 229 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 230 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 231 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 232 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 233 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 234 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 235 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 236 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 237 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 238 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 239 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 240 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 241 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 242 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 243 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 244 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 245 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 246 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 247 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 248 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 249 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 250 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 251 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 252 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 253 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 254 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 255 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 256 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 257 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 258 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 259 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 260 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 261 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 262 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 263 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 264 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 265 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 266 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 267 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 268 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 269 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 270 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:22](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/api/src/app.module.ts#L22) | Unresolved numeric registration |
| 271 | `NEXT-HEADER-001` | [apps/web/next.config.ts:45](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/next.config.ts#L45) | Unresolved collection headers |
| 272 | `NEXT-LINK-001` | [apps/web/src/app/invite/\[token\]/page.tsx:81](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/app/invite/%5Btoken%5D/page.tsx#L81) | Cannot verify next/link#default href, as |
| 273 | `NEXT-LINK-001` | [apps/web/src/app/invite/\[token\]/page.tsx:86](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/app/invite/%5Btoken%5D/page.tsx#L86) | Cannot verify next/link#default href, as |
| 274 | `NEXT-LINK-001` | [apps/web/src/app/login/page.tsx:220](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/app/login/page.tsx#L220) | Cannot verify next/link#default href, as |
| 275 | `NEXT-LINK-001` | [apps/web/src/app/register/page.tsx:216](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/app/register/page.tsx#L216) | Cannot verify next/link#default href, as |
| 276 | `TQ-QUERY-002` | [apps/web/src/components/Providers.tsx:21](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/components/Providers.tsx#L21) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 277 | `TQ-QUERY-012` | [apps/web/src/app/dashboard/page.tsx:160](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/app/dashboard/page.tsx#L160) | Cannot verify @tanstack/react-query#useQuery enabled |
| 278 | `TQ-QUERY-012` | [apps/web/src/app/project/\[id\]/page.tsx:104](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/app/project/%5Bid%5D/page.tsx#L104) | Cannot verify @tanstack/react-query#useQuery enabled |
| 279 | `TQ-QUERY-012` | [apps/web/src/app/project/\[id\]/page.tsx:154](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/app/project/%5Bid%5D/page.tsx#L154) | Cannot verify @tanstack/react-query#useQuery enabled |
| 280 | `TQ-QUERY-012` | [apps/web/src/app/project/\[id\]/page.tsx:160](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/app/project/%5Bid%5D/page.tsx#L160) | Cannot verify @tanstack/react-query#useQuery enabled |
| 281 | `TQ-QUERY-012` | [apps/web/src/components/ProjectShareDialog.tsx:39](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/components/ProjectShareDialog.tsx#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 282 | `TQ-QUERY-012` | [apps/web/src/components/ProjectShareDialog.tsx:46](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/components/ProjectShareDialog.tsx#L46) | Cannot verify @tanstack/react-query#useQuery enabled |
| 283 | `TQ-QUERY-012` | [apps/web/src/components/WorkspaceMembersDialog.tsx:43](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/components/WorkspaceMembersDialog.tsx#L43) | Cannot verify @tanstack/react-query#useQuery enabled |
| 284 | `TQ-QUERY-012` | [apps/web/src/components/editor/VersionHistoryDialog.tsx:54](https://github.com/An071003/Nova-Studio/blob/eb1ef69d73438aeebb5dd2315ca5968fceb95092/apps/web/src/components/editor/VersionHistoryDialog.tsx#L54) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 587 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 495 | 0 | 0 |
| `@nestjs/core` | 11.2.10 | 0 | 0 | 0 | 224 |
| `next` | 15.5.29 | 0 | 59 | 5 | 146 |
| `@nestjs/throttler` | 6.7.1 | 0 | 12 | 183 | 0 |
| `@tanstack/react-query` | 5.107.1 | 0 | 130 | 9 | 0 |
| `react` | 19.3.1 | 0 | 133 | 0 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 129 |
| `@aws-sdk/client-s3` | 3.1169.0 | 0 | 29 | 52 | 20 |
| `jsonwebtoken` | 9.0.3 | 0 | 61 | 12 | 15 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 29 |
| `bullmq` | 6.7.6 | 0 | 2 | 23 | 0 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 14 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 14 |
| `@nestjs/testing` | 11.2.10 | 0 | 0 | 0 | 8 |
| `express` | 5.2.1 | 0 | 3 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `zustand` | 5.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,511** | **284** | **613** |

<details>
<summary>Results by rule (149 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 31 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 9 | 21 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 12 | 0 | 12 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 8 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 8 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 5 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 5 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 2 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 2 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 2 | 0 |
| [`BULLMQ-012`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L137-L141) | 0 | 1 | 0 | 0 |
| [`BULLMQ-013`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L143-L147) | 0 | 0 | 1 | 0 |
| [`BULLMQ-014`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L149-L153) | 0 | 1 | 0 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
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
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 21 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 21 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 21 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 3 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 21 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 21 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 21 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 5 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 5 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 6 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 5 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 5 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 5 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 5 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 6 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 6 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 5 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 5 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 5 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 5 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 5 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 5 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 5 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 11 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 31 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 31 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 12 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 17 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 17 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 17 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 17 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 17 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 14 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 11 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 13 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 1 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 3 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 3 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 3 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 3 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 8 |
| [`NEST-THROTTLE-001`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.guard.ts#L328-L349) | 0 | 0 | 183 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 6 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 6 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 50 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 9 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 50 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 18 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 0 | 9 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 11 | 4 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 10 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 1 | 0 | 9 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 10 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 8 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 2 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 2 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 2 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 2 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 7 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 40 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 71 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 110 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 262 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 116 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 32 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 4 | 8 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 32 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 23 |
| [`VITEST-005`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270) | 0 | 0 | 0 | 4 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 7 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 109 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 35 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 23 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 407 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/core` 11.2.10 (rules cover 12.x), `@nestjs/testing` 11.2.10 (rules cover 12.x), `@prisma/client` 6.19.3 (rules cover 7.x), `helmet` 8.3.0 (rules cover 9.x), `ioredis` 5.11.1 (rules cover 6.x), `pino` 9.14.0 (rules cover 10.x), `vitest` 3.2.7 (rules cover 5.x).
- **No matching code.** The rules for `cookie-parser`, `pg`, `react-dom`, `rxjs`, `tailwindcss`, `zustand` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@dimforge/rapier3d-compat`, `@eslint/js`, `@hocuspocus/extension-database`, `@hocuspocus/provider`, `@hocuspocus/server`, `@nestjs/common`, `@nestjs/platform-express`, `@playwright/test`, `@tailwindcss/postcss`, `@types/cookie-parser`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/pg`, `@types/rbush`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/three`, `@types/ws`, `@vitest/coverage-v8`, `argon2`, `clsx`, `dotenv`, `eslint`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `fractional-indexing`, `jsdom`, `konva`, `lucide-react`, `nanoid`, `postcss`, `prettier`, `prisma`, `rbush`, `reflect-metadata`, `sharp`, `tailwind-merge`, `three`, `turbo`, `typescript`, `typescript-eslint`, `ws`, `y-indexeddb`, `y-protocols`, `yjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/An071003/Nova-Studio.git
cd Nova-Studio
git checkout eb1ef69d73438aeebb5dd2315ca5968fceb95092
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
