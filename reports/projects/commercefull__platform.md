# commercefull/platform

The scan reported no problems. 275 of the 1,633 checks stayed open.

| | |
|---|---|
| Project | [commercefull/platform](https://github.com/commercefull/platform) |
| Commit | [`89e5213`](https://github.com/commercefull/platform/tree/89e5213368a90c972e878ec26e2c0d578b14e020) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,695 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,633 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,345 | The code follows the rule |
| Open | 275 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **1,633** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [commercefull__platform.csv](commercefull__platform.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 247 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 28 | It is added in a way that the source does not show completely. |
| **Total** | **275** | |

<details>
<summary>All 275 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [modules/media/infrastructure/services/S3StorageService.ts:40](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/infrastructure/services/S3StorageService.ts#L40) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [modules/media/infrastructure/services/S3StorageService.ts:78](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/infrastructure/services/S3StorageService.ts#L78) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [modules/media/infrastructure/services/S3StorageService.ts:96](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/infrastructure/services/S3StorageService.ts#L96) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-004` | [modules/media/infrastructure/services/S3StorageService.ts:105](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/infrastructure/services/S3StorageService.ts#L105) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [modules/media/infrastructure/services/S3StorageService.ts:115](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/infrastructure/services/S3StorageService.ts#L115) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 6 | `AWS-S3-004` | [modules/media/infrastructure/services/S3StorageService.ts:131](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/infrastructure/services/S3StorageService.ts#L131) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 7 | `AWS-S3-005` | [modules/media/infrastructure/services/S3StorageService.ts:40](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/infrastructure/services/S3StorageService.ts#L40) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 8 | `AWS-S3-005` | [modules/media/infrastructure/services/S3StorageService.ts:78](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/infrastructure/services/S3StorageService.ts#L78) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 9 | `AWS-S3-005` | [modules/media/infrastructure/services/S3StorageService.ts:96](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/infrastructure/services/S3StorageService.ts#L96) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 10 | `AWS-S3-005` | [modules/media/infrastructure/services/S3StorageService.ts:105](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/infrastructure/services/S3StorageService.ts#L105) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 11 | `AWS-S3-005` | [modules/media/infrastructure/services/S3StorageService.ts:115](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/infrastructure/services/S3StorageService.ts#L115) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 12 | `AWS-S3-005` | [modules/media/infrastructure/services/S3StorageService.ts:131](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/infrastructure/services/S3StorageService.ts#L131) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 13 | `CORS-002` | [boot/createApp.ts:270](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/boot/createApp.ts#L270) | Cannot verify cors#default origin |
| 14 | `EXPRESS-001` | [boot/routes.ts:212](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/boot/routes.ts#L212) | A condition decides whether express#default.static runs |
| 15 | `EXPRESS-001` | [boot/staticFiles.ts:52](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/boot/staticFiles.ts#L52) | A condition decides whether express#default.static runs |
| 16 | `EXPRESS-005` | [boot/createApp.ts:323](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/boot/createApp.ts#L323) | Unresolved condition argument of express#default |
| 17 | `EXPRESS-005` | [boot/createApp.ts:327](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/boot/createApp.ts#L327) | A condition decides whether express#default runs |
| 18 | `EXPRESS-017` | [libs/http/expressAdapter.ts:9](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/http/expressAdapter.ts#L9) | Cannot verify express#default.raw verify |
| 19 | `EXPRESS-019` | [boot/routes.ts:212](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/boot/routes.ts#L212) | A condition decides whether express#default.static runs |
| 20 | `EXPRESS-019` | [boot/staticFiles.ts:52](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/boot/staticFiles.ts#L52) | A condition decides whether express#default.static runs |
| 21 | `EXPRESS-022` | [boot/createApp.ts:292](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/boot/createApp.ts#L292) | A condition decides whether express#default runs |
| 22 | `EXPRESS-022` | [libs/search/searchRouter.ts:28](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/search/searchRouter.ts#L28) | Unresolved argument of express#default.Router |
| 23 | `EXPRESS-022` | [libs/search/searchRouter.ts:29](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/search/searchRouter.ts#L29) | Unresolved argument of express#default.Router |
| 24 | `EXPRESS-022` | [modules/audit/interface/controllers/auditAdminRouter.ts:19](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/audit/interface/controllers/auditAdminRouter.ts#L19) | Unresolved argument of express#default.Router |
| 25 | `EXPRESS-022` | [modules/audit/interface/controllers/auditAdminRouter.ts:20](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/audit/interface/controllers/auditAdminRouter.ts#L20) | Unresolved argument of express#default.Router |
| 26 | `EXPRESS-022` | [modules/audit/interface/controllers/auditAdminRouter.ts:22](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/audit/interface/controllers/auditAdminRouter.ts#L22) | Unresolved argument of express#default.Router |
| 27 | `EXPRESS-022` | [modules/audit/interface/controllers/auditAdminRouter.ts:23](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/audit/interface/controllers/auditAdminRouter.ts#L23) | Unresolved argument of express#default.Router |
| 28 | `EXPRESS-022` | [modules/configuration/interface/http/SystemConfigurationRouter.ts:19](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/configuration/interface/http/SystemConfigurationRouter.ts#L19) | Unresolved argument of express#default.Router |
| 29 | `EXPRESS-022` | [modules/configuration/interface/http/SystemConfigurationRouter.ts:22](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/configuration/interface/http/SystemConfigurationRouter.ts#L22) | Unresolved argument of express#default.Router |
| 30 | `EXPRESS-022` | [modules/configuration/interface/http/SystemConfigurationRouter.ts:25](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/configuration/interface/http/SystemConfigurationRouter.ts#L25) | Unresolved argument of express#default.Router |
| 31 | `EXPRESS-022` | [modules/configuration/interface/http/SystemConfigurationRouter.ts:28](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/configuration/interface/http/SystemConfigurationRouter.ts#L28) | Unresolved argument of express#default.Router |
| 32 | `EXPRESS-022` | [modules/configuration/interface/http/SystemConfigurationRouter.ts:31](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/configuration/interface/http/SystemConfigurationRouter.ts#L31) | Unresolved argument of express#default.Router |
| 33 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:14](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L14) | Unresolved argument of express#default.Router |
| 34 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:15](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L15) | Unresolved argument of express#default.Router |
| 35 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:16](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L16) | Unresolved argument of express#default.Router |
| 36 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:17](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L17) | Unresolved argument of express#default.Router |
| 37 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:18](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L18) | Unresolved argument of express#default.Router |
| 38 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:19](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L19) | Unresolved argument of express#default.Router |
| 39 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:22](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L22) | Unresolved argument of express#default.Router |
| 40 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:23](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L23) | Unresolved argument of express#default.Router |
| 41 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:24](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L24) | Unresolved argument of express#default.Router |
| 42 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:25](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L25) | Unresolved argument of express#default.Router |
| 43 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:26](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L26) | Unresolved argument of express#default.Router |
| 44 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:27](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L27) | Unresolved argument of express#default.Router |
| 45 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:30](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L30) | Unresolved argument of express#default.Router |
| 46 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:31](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L31) | Unresolved argument of express#default.Router |
| 47 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:32](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L32) | Unresolved argument of express#default.Router |
| 48 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:33](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L33) | Unresolved argument of express#default.Router |
| 49 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:34](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L34) | Unresolved argument of express#default.Router |
| 50 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:35](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L35) | Unresolved argument of express#default.Router |
| 51 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:38](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L38) | Unresolved argument of express#default.Router |
| 52 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:39](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L39) | Unresolved argument of express#default.Router |
| 53 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:40](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L40) | Unresolved argument of express#default.Router |
| 54 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:41](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L41) | Unresolved argument of express#default.Router |
| 55 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:42](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L42) | Unresolved argument of express#default.Router |
| 56 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:43](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L43) | Unresolved argument of express#default.Router |
| 57 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:48](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L48) | Unresolved argument of express#default.Router |
| 58 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:49](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L49) | Unresolved argument of express#default.Router |
| 59 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:52](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L52) | Unresolved argument of express#default.Router |
| 60 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:53](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L53) | Unresolved argument of express#default.Router |
| 61 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:54](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L54) | Unresolved argument of express#default.Router |
| 62 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:57](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L57) | Unresolved argument of express#default.Router |
| 63 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:58](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L58) | Unresolved argument of express#default.Router |
| 64 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:59](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L59) | Unresolved argument of express#default.Router |
| 65 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:60](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L60) | Unresolved argument of express#default.Router |
| 66 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:61](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L61) | Unresolved argument of express#default.Router |
| 67 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:62](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L62) | Unresolved argument of express#default.Router |
| 68 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:63](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L63) | Unresolved argument of express#default.Router |
| 69 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:66](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L66) | Unresolved argument of express#default.Router |
| 70 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:67](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L67) | Unresolved argument of express#default.Router |
| 71 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:68](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L68) | Unresolved argument of express#default.Router |
| 72 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:69](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L69) | Unresolved argument of express#default.Router |
| 73 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:70](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L70) | Unresolved argument of express#default.Router |
| 74 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:71](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L71) | Unresolved argument of express#default.Router |
| 75 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:74](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L74) | Unresolved argument of express#default.Router |
| 76 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:75](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L75) | Unresolved argument of express#default.Router |
| 77 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:76](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L76) | Unresolved argument of express#default.Router |
| 78 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:77](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L77) | Unresolved argument of express#default.Router |
| 79 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:80](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L80) | Unresolved argument of express#default.Router |
| 80 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:81](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L81) | Unresolved argument of express#default.Router |
| 81 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:82](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L82) | Unresolved argument of express#default.Router |
| 82 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:83](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L83) | Unresolved argument of express#default.Router |
| 83 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:84](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L84) | Unresolved argument of express#default.Router |
| 84 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:85](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L85) | Unresolved argument of express#default.Router |
| 85 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:88](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L88) | Unresolved argument of express#default.Router |
| 86 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:89](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L89) | Unresolved argument of express#default.Router |
| 87 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:90](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L90) | Unresolved argument of express#default.Router |
| 88 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:91](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L91) | Unresolved argument of express#default.Router |
| 89 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:92](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L92) | Unresolved argument of express#default.Router |
| 90 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:95](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L95) | Unresolved argument of express#default.Router |
| 91 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:96](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L96) | Unresolved argument of express#default.Router |
| 92 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:97](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L97) | Unresolved argument of express#default.Router |
| 93 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:98](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L98) | Unresolved argument of express#default.Router |
| 94 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:99](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L99) | Unresolved argument of express#default.Router |
| 95 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:102](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L102) | Unresolved argument of express#default.Router |
| 96 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:103](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L103) | Unresolved argument of express#default.Router |
| 97 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:104](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L104) | Unresolved argument of express#default.Router |
| 98 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:105](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L105) | Unresolved argument of express#default.Router |
| 99 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:108](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L108) | Unresolved argument of express#default.Router |
| 100 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:109](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L109) | Unresolved argument of express#default.Router |
| 101 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:110](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L110) | Unresolved argument of express#default.Router |
| 102 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:111](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L111) | Unresolved argument of express#default.Router |
| 103 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:112](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L112) | Unresolved argument of express#default.Router |
| 104 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:115](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L115) | Unresolved argument of express#default.Router |
| 105 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:116](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L116) | Unresolved argument of express#default.Router |
| 106 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:117](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L117) | Unresolved argument of express#default.Router |
| 107 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:118](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L118) | Unresolved argument of express#default.Router |
| 108 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:119](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L119) | Unresolved argument of express#default.Router |
| 109 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:122](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L122) | Unresolved argument of express#default.Router |
| 110 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:123](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L123) | Unresolved argument of express#default.Router |
| 111 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:124](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L124) | Unresolved argument of express#default.Router |
| 112 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:125](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L125) | Unresolved argument of express#default.Router |
| 113 | `EXPRESS-022` | [modules/content/interface/routers/contentBusinessRouter.ts:126](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/content/interface/routers/contentBusinessRouter.ts#L126) | Unresolved argument of express#default.Router |
| 114 | `EXPRESS-022` | [modules/identity/interface/routers/scimRouter.ts:17](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/scimRouter.ts#L17) | Unresolved argument of express#default.Router |
| 115 | `EXPRESS-022` | [modules/identity/interface/routers/scimRouter.ts:18](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/scimRouter.ts#L18) | Unresolved argument of express#default.Router |
| 116 | `EXPRESS-022` | [modules/identity/interface/routers/scimRouter.ts:19](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/scimRouter.ts#L19) | Unresolved argument of express#default.Router |
| 117 | `EXPRESS-022` | [modules/identity/interface/routers/scimRouter.ts:20](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/scimRouter.ts#L20) | Unresolved argument of express#default.Router |
| 118 | `EXPRESS-022` | [modules/identity/interface/routers/scimRouter.ts:21](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/scimRouter.ts#L21) | Unresolved argument of express#default.Router |
| 119 | `EXPRESS-022` | [modules/identity/interface/routers/scimRouter.ts:22](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/scimRouter.ts#L22) | Unresolved argument of express#default.Router |
| 120 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:19](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L19) | Unresolved argument of express#default.Router |
| 121 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:20](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L20) | Unresolved argument of express#default.Router |
| 122 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:23](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L23) | Unresolved argument of express#default.Router |
| 123 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:24](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L24) | Unresolved argument of express#default.Router |
| 124 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:32](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L32) | Unresolved argument of express#default.Router |
| 125 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:35](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L35) | Unresolved argument of express#default.Router |
| 126 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:36](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L36) | Unresolved argument of express#default.Router |
| 127 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:37](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L37) | Unresolved argument of express#default.Router |
| 128 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:38](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L38) | Unresolved argument of express#default.Router |
| 129 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:51](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L51) | Unresolved argument of express#default.Router |
| 130 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:52](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L52) | Unresolved argument of express#default.Router |
| 131 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:53](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L53) | Unresolved argument of express#default.Router |
| 132 | `EXPRESS-022` | [modules/identity/interface/routers/ssoRouter.ts:54](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/identity/interface/routers/ssoRouter.ts#L54) | Unresolved argument of express#default.Router |
| 133 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:13](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L13) | Unresolved argument of express#default.Router |
| 134 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:14](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L14) | Unresolved argument of express#default.Router |
| 135 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:15](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L15) | Unresolved argument of express#default.Router |
| 136 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:16](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L16) | Unresolved argument of express#default.Router |
| 137 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:27](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L27) | Unresolved argument of express#default.Router |
| 138 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:30](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L30) | Unresolved argument of express#default.Router |
| 139 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:31](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L31) | Unresolved argument of express#default.Router |
| 140 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:32](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L32) | Unresolved argument of express#default.Router |
| 141 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:33](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L33) | Unresolved argument of express#default.Router |
| 142 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:36](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L36) | Unresolved argument of express#default.Router |
| 143 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:37](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L37) | Unresolved argument of express#default.Router |
| 144 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:38](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L38) | Unresolved argument of express#default.Router |
| 145 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:39](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L39) | Unresolved argument of express#default.Router |
| 146 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:42](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L42) | Unresolved argument of express#default.Router |
| 147 | `EXPRESS-022` | [modules/integration/interface/routers/integrationRouter.ts:43](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/integration/interface/routers/integrationRouter.ts#L43) | Unresolved argument of express#default.Router |
| 148 | `EXPRESS-022` | [modules/media/interface/http/MediaRouter.ts:19](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/interface/http/MediaRouter.ts#L19) | Unresolved argument of express#default.Router |
| 149 | `EXPRESS-022` | [modules/media/interface/http/MediaRouter.ts:22](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/interface/http/MediaRouter.ts#L22) | Unresolved argument of express#default.Router |
| 150 | `EXPRESS-022` | [modules/media/interface/http/MediaRouter.ts:25](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/interface/http/MediaRouter.ts#L25) | Unresolved argument of express#default.Router |
| 151 | `EXPRESS-022` | [modules/media/interface/http/MediaRouter.ts:28](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/interface/http/MediaRouter.ts#L28) | Unresolved argument of express#default.Router |
| 152 | `EXPRESS-022` | [modules/media/interface/http/MediaRouter.ts:29](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/interface/http/MediaRouter.ts#L29) | Unresolved argument of express#default.Router |
| 153 | `EXPRESS-022` | [modules/media/interface/http/MediaRouter.ts:31](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/interface/http/MediaRouter.ts#L31) | Unresolved argument of express#default.Router |
| 154 | `EXPRESS-022` | [modules/migration/interface/routers/migrationRouter.ts:13](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/migration/interface/routers/migrationRouter.ts#L13) | Unresolved argument of express#default.Router |
| 155 | `EXPRESS-022` | [modules/migration/interface/routers/migrationRouter.ts:14](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/migration/interface/routers/migrationRouter.ts#L14) | Unresolved argument of express#default.Router |
| 156 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:19](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L19) | Unresolved argument of express#default.Router |
| 157 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:20](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L20) | Unresolved argument of express#default.Router |
| 158 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:23](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L23) | Unresolved argument of express#default.Router |
| 159 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:24](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L24) | Unresolved argument of express#default.Router |
| 160 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:25](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L25) | Unresolved argument of express#default.Router |
| 161 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:26](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L26) | Unresolved argument of express#default.Router |
| 162 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:27](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L27) | Unresolved argument of express#default.Router |
| 163 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:28](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L28) | Unresolved argument of express#default.Router |
| 164 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:29](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L29) | Unresolved argument of express#default.Router |
| 165 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:32](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L32) | Unresolved argument of express#default.Router |
| 166 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:33](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L33) | Unresolved argument of express#default.Router |
| 167 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:34](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L34) | Unresolved argument of express#default.Router |
| 168 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:35](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L35) | Unresolved argument of express#default.Router |
| 169 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:36](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L36) | Unresolved argument of express#default.Router |
| 170 | `EXPRESS-022` | [modules/pagebuilder/interface/routers/pageBuilderRouter.ts:51](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/pagebuilder/interface/routers/pageBuilderRouter.ts#L51) | Unresolved argument of express#default.Router |
| 171 | `EXPRESS-022` | [modules/product/interface/routers/attributeRouter.ts:15](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/attributeRouter.ts#L15) | Unresolved argument of express#default.Router |
| 172 | `EXPRESS-022` | [modules/product/interface/routers/attributeRouter.ts:16](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/attributeRouter.ts#L16) | Unresolved argument of express#default.Router |
| 173 | `EXPRESS-022` | [modules/product/interface/routers/attributeRouter.ts:19](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/attributeRouter.ts#L19) | Unresolved argument of express#default.Router |
| 174 | `EXPRESS-022` | [modules/product/interface/routers/attributeRouter.ts:22](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/attributeRouter.ts#L22) | Unresolved argument of express#default.Router |
| 175 | `EXPRESS-022` | [modules/product/interface/routers/attributeRouter.ts:25](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/attributeRouter.ts#L25) | Unresolved argument of express#default.Router |
| 176 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:256](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L256) | Unresolved argument of express#default.Router |
| 177 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:257](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L257) | Unresolved argument of express#default.Router |
| 178 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:258](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L258) | Unresolved argument of express#default.Router |
| 179 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:259](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L259) | Unresolved argument of express#default.Router |
| 180 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:260](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L260) | Unresolved argument of express#default.Router |
| 181 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:261](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L261) | Unresolved argument of express#default.Router |
| 182 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:262](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L262) | Unresolved argument of express#default.Router |
| 183 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:268](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L268) | Unresolved argument of express#default.Router |
| 184 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:269](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L269) | Unresolved argument of express#default.Router |
| 185 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:270](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L270) | Unresolved argument of express#default.Router |
| 186 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:271](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L271) | Unresolved argument of express#default.Router |
| 187 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:272](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L272) | Unresolved argument of express#default.Router |
| 188 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:273](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L273) | Unresolved argument of express#default.Router |
| 189 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:274](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L274) | Unresolved argument of express#default.Router |
| 190 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:275](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L275) | Unresolved argument of express#default.Router |
| 191 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:281](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L281) | Unresolved argument of express#default.Router |
| 192 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:282](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L282) | Unresolved argument of express#default.Router |
| 193 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:283](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L283) | Unresolved argument of express#default.Router |
| 194 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:284](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L284) | Unresolved argument of express#default.Router |
| 195 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:285](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L285) | Unresolved argument of express#default.Router |
| 196 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:286](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L286) | Unresolved argument of express#default.Router |
| 197 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:292](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L292) | Unresolved argument of express#default.Router |
| 198 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:293](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L293) | Unresolved argument of express#default.Router |
| 199 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:294](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L294) | Unresolved argument of express#default.Router |
| 200 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:295](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L295) | Unresolved argument of express#default.Router |
| 201 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:296](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L296) | Unresolved argument of express#default.Router |
| 202 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:297](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L297) | Unresolved argument of express#default.Router |
| 203 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:298](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L298) | Unresolved argument of express#default.Router |
| 204 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:301](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L301) | Unresolved argument of express#default.Router |
| 205 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:302](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L302) | Unresolved argument of express#default.Router |
| 206 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:303](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L303) | Unresolved argument of express#default.Router |
| 207 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:306](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L306) | Unresolved argument of express#default.Router |
| 208 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:307](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L307) | Unresolved argument of express#default.Router |
| 209 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:308](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L308) | Unresolved argument of express#default.Router |
| 210 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:309](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L309) | Unresolved argument of express#default.Router |
| 211 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:315](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L315) | Unresolved argument of express#default.Router |
| 212 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:316](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L316) | Unresolved argument of express#default.Router |
| 213 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:317](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L317) | Unresolved argument of express#default.Router |
| 214 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:318](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L318) | Unresolved argument of express#default.Router |
| 215 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:319](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L319) | Unresolved argument of express#default.Router |
| 216 | `EXPRESS-022` | [modules/product/interface/routers/productBusinessRouter.ts:320](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productBusinessRouter.ts#L320) | Unresolved argument of express#default.Router |
| 217 | `EXPRESS-022` | [modules/product/interface/routers/productCustomerRouter.ts:40](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productCustomerRouter.ts#L40) | Unresolved argument of express#default.Router |
| 218 | `EXPRESS-022` | [modules/product/interface/routers/productCustomerRouter.ts:46](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productCustomerRouter.ts#L46) | Unresolved argument of express#default.Router |
| 219 | `EXPRESS-022` | [modules/product/interface/routers/productCustomerRouter.ts:52](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productCustomerRouter.ts#L52) | Unresolved argument of express#default.Router |
| 220 | `EXPRESS-022` | [modules/product/interface/routers/productCustomerRouter.ts:58](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productCustomerRouter.ts#L58) | Unresolved argument of express#default.Router |
| 221 | `EXPRESS-022` | [modules/product/interface/routers/productCustomerRouter.ts:64](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/product/interface/routers/productCustomerRouter.ts#L64) | Unresolved argument of express#default.Router |
| 222 | `EXPRESS-022` | [modules/store/interface/http/StoreRouter.ts:46](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/store/interface/http/StoreRouter.ts#L46) | Unresolved argument of express#default.Router |
| 223 | `EXPRESS-022` | [modules/store/interface/http/StoreRouter.ts:49](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/store/interface/http/StoreRouter.ts#L49) | Unresolved argument of express#default.Router |
| 224 | `EXPRESS-022` | [modules/store/interface/http/StoreRouter.ts:52](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/store/interface/http/StoreRouter.ts#L52) | Unresolved argument of express#default.Router |
| 225 | `EXPRESS-022` | [modules/store/interface/http/StoreRouter.ts:55](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/store/interface/http/StoreRouter.ts#L55) | Unresolved argument of express#default.Router |
| 226 | `EXPRESS-022` | [modules/store/interface/http/StoreRouter.ts:58](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/store/interface/http/StoreRouter.ts#L58) | Unresolved argument of express#default.Router |
| 227 | `EXPRESS-022` | [modules/store/interface/http/StoreRouter.ts:61](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/store/interface/http/StoreRouter.ts#L61) | Unresolved argument of express#default.Router |
| 228 | `EXPRESS-022` | [modules/store/interface/http/StoreRouter.ts:64](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/store/interface/http/StoreRouter.ts#L64) | Unresolved argument of express#default.Router |
| 229 | `EXPRESS-022` | [modules/store/interface/http/StoreRouter.ts:67](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/store/interface/http/StoreRouter.ts#L67) | Unresolved argument of express#default.Router |
| 230 | `EXPRESS-022` | [modules/store/interface/http/StoreRouter.ts:70](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/store/interface/http/StoreRouter.ts#L70) | Unresolved argument of express#default.Router |
| 231 | `EXPRESS-022` | [modules/store/interface/http/StoreRouter.ts:73](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/store/interface/http/StoreRouter.ts#L73) | Unresolved argument of express#default.Router |
| 232 | `EXPRESS-022` | [modules/store/interface/http/StoreRouter.ts:76](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/store/interface/http/StoreRouter.ts#L76) | Unresolved argument of express#default.Router |
| 233 | `GRAPHQL-014` | [libs/graphqlSecurity.ts:100](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/graphqlSecurity.ts#L100) | A condition decides whether graphql#GraphQLError runs |
| 234 | `GRAPHQL-014` | [libs/graphqlSecurity.ts:182](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/graphqlSecurity.ts#L182) | A condition decides whether graphql#GraphQLError runs |
| 235 | `GRAPHQL-015` | [libs/graphqlSecurity.ts:100](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/graphqlSecurity.ts#L100) | A condition decides whether graphql#GraphQLError runs |
| 236 | `GRAPHQL-015` | [libs/graphqlSecurity.ts:182](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/graphqlSecurity.ts#L182) | A condition decides whether graphql#GraphQLError runs |
| 237 | `GRAPHQL-020` | [libs/graphqlSecurity.test.ts:47](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/graphqlSecurity.test.ts#L47) | Unresolved argument of graphql#validate |
| 238 | `IOREDIS-009` | [libs/redisClient.ts:66](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L66) | A condition decides whether ioredis#default runs |
| 239 | `IOREDIS-009` | [libs/redisClient.ts:68](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L68) | A condition decides whether ioredis#default runs |
| 240 | `IOREDIS-009` | [libs/redisClient.ts:73](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L73) | A condition decides whether ioredis#default runs |
| 241 | `IOREDIS-010` | [libs/redisClient.ts:66](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L66) | A condition decides whether ioredis#default runs |
| 242 | `IOREDIS-010` | [libs/redisClient.ts:68](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L68) | A condition decides whether ioredis#default runs |
| 243 | `IOREDIS-010` | [libs/redisClient.ts:73](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L73) | A condition decides whether ioredis#default runs |
| 244 | `IOREDIS-011` | [libs/redisClient.ts:66](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L66) | A condition decides whether ioredis#default runs |
| 245 | `IOREDIS-011` | [libs/redisClient.ts:68](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L68) | A condition decides whether ioredis#default runs |
| 246 | `IOREDIS-011` | [libs/redisClient.ts:73](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L73) | A condition decides whether ioredis#default runs |
| 247 | `IOREDIS-016` | [libs/redisClient.ts:66](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L66) | A condition decides whether ioredis#default runs |
| 248 | `IOREDIS-016` | [libs/redisClient.ts:68](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L68) | A condition decides whether ioredis#default runs |
| 249 | `IOREDIS-016` | [libs/redisClient.ts:73](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L73) | A condition decides whether ioredis#default runs |
| 250 | `IOREDIS-017` | [libs/redisClient.ts:66](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L66) | A condition decides whether ioredis#default runs |
| 251 | `IOREDIS-017` | [libs/redisClient.ts:68](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L68) | A condition decides whether ioredis#default runs |
| 252 | `IOREDIS-017` | [libs/redisClient.ts:73](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L73) | A condition decides whether ioredis#default runs |
| 253 | `IOREDIS-019` | [libs/redisClient.ts:66](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L66) | A condition decides whether ioredis#default runs |
| 254 | `IOREDIS-019` | [libs/redisClient.ts:68](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L68) | A condition decides whether ioredis#default runs |
| 255 | `IOREDIS-019` | [libs/redisClient.ts:73](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/redisClient.ts#L73) | A condition decides whether ioredis#default runs |
| 256 | `JWT-002` | [libs/jwt.ts:43](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L43) | Unresolved condition argument of jsonwebtoken#default.sign |
| 257 | `JWT-003` | [libs/jwt.ts:47](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L47) | Unresolved argument of jsonwebtoken#default.verify |
| 258 | `JWT-004` | [libs/jwt.ts:47](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L47) | Unresolved condition argument of jsonwebtoken#default.verify |
| 259 | `JWT-006` | [libs/jwt.ts:43](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L43) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 260 | `JWT-007` | [libs/jwt.ts:43](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L43) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 261 | `JWT-008` | [libs/jwt.ts:43](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L43) | Cannot verify jsonwebtoken#default.sign algorithm |
| 262 | `JWT-009` | [libs/jwt.ts:47](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L47) | Cannot verify jsonwebtoken#default.verify algorithms |
| 263 | `JWT-010` | [libs/jwt.ts:47](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L47) | Cannot verify jsonwebtoken#default.verify nonce |
| 264 | `JWT-011` | [libs/jwt.ts:43](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L43) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 265 | `JWT-012` | [libs/jwt.ts:43](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L43) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 266 | `JWT-013` | [libs/jwt.ts:47](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L47) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 267 | `JWT-014` | [libs/jwt.ts:47](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L47) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 268 | `JWT-015` | [libs/jwt.ts:43](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L43) | Cannot verify jsonwebtoken#default.sign header |
| 269 | `JWT-016` | [libs/jwt.ts:47](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L47) | Cannot verify jsonwebtoken#default.verify algorithms |
| 270 | `JWT-017` | [libs/jwt.ts:47](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/jwt.ts#L47) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 271 | `MULTER-004` | [modules/media/interface/controllers/adminMediaController.ts:44](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/interface/controllers/adminMediaController.ts#L44) | Cannot verify multer#default limits.fileSize |
| 272 | `MULTER-004` | [modules/media/interface/http/MediaController.ts:58](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/modules/media/interface/http/MediaController.ts#L58) | Cannot verify multer#default limits.fileSize |
| 273 | `PG-011` | [libs/db/client.ts:23](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/db/client.ts#L23) | Cannot verify pg#default.Client sslnegotiation |
| 274 | `PG-014` | [libs/db/client.ts:23](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/libs/db/client.ts#L23) | Cannot verify pg#default.Client ssl |
| 275 | `SUPERTEST-001` | [tests/integration/appClient.ts:204](https://github.com/commercefull/platform/blob/89e5213368a90c972e878ec26e2c0d578b14e020/tests/integration/appClient.ts#L204) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 1,220 | 219 | 5 |
| `graphql` | 17.1.0 | 0 | 30 | 5 | 0 |
| `zod` | 4.6.7 | 0 | 33 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 18 | 2 | 2 |
| `@aws-sdk/client-s3` | 3.1189.0 | 0 | 2 | 12 | 6 |
| `ioredis` | 6.1.1 | 0 | 1 | 18 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 2 | 15 | 0 |
| `multer` | 2.5.0 | 0 | 15 | 2 | 0 |
| `helmet` | 9.0.0 | 0 | 15 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 3 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 1 | 0 |
| `i18next` | 27.2.12 | 0 | 2 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 1 | 1 | 0 |
| `@apollo/server` | 6.0.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,345** | **275** | **13** |

<details>
<summary>Results by rule (99 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 1 | 0 | 0 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 6 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 6 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 5 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 5 | 2 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 20 | 2 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 3 | 1 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 4 | 2 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1,186 | 212 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 5 | 2 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 5 | 2 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 4 | 0 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 4 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 4 | 0 | 0 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 4 | 0 | 0 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 3 | 1 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 3 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 3 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 3 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 3 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 3 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 3 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 2 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 2 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 2 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 2 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 18 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 14 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 76 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@aws-sdk/s3-request-presigner`, `@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@graphql-tools/merge`, `@graphql-tools/schema`, `@opentelemetry/api`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-ioredis`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/resources`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/semantic-conventions`, `@playwright/test`, `@swc/core`, `@swc/jest`, `@tailwindcss/cli`, `@types/compression`, `@types/cors`, `@types/ejs`, `@types/express`, `@types/express-session`, `@types/jest`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/supertest`, `@types/swagger-ui-express`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `autoprefixer`, `aws-cdk`, `aws-cdk-lib`, `compression`, `connect-pg-simple`, `connect-redis`, `constructs`, `dependency-cruiser`, `dotenv`, `ejs`, `esbuild`, `eslint`, `express-rate-limit`, `express-session`, `form-data`, `globals`, `i18next-fs-backend`, `i18next-http-middleware`, `jest`, `knex`, `knex-types`, `knip`, `nodemon`, `postcss`, `prettier`, `sharp`, `source-map-support`, `swagger-ui-express`, `ts-jest`, `ts-morph`, `ts-node`, `tsgo`, `tsx`, `typedoc`, `typedoc-plugin-markdown`, `typescript`, `winston`, `winston-daily-rotate-file`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/commercefull/platform.git
cd platform
git checkout 89e5213368a90c972e878ec26e2c0d578b14e020
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
