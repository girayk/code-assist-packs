# blinkospace/blinko

The scan reported no problems. 188 of the 2,352 checks stayed open.

| | |
|---|---|
| Project | [blinkospace/blinko](https://github.com/blinkospace/blinko) |
| Commit | [`328ab10`](https://github.com/blinkospace/blinko/tree/328ab1074eaffe9aac2ce54b48f05b5cf53f4820) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 353 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,352 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,499 | The code follows the rule |
| Open | 188 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 665 | The rule does not concern this place or the installed version |
| **Total** | **2,352** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [blinkospace__blinko.csv](blinkospace__blinko.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 159 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 29 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **188** | |

<details>
<summary>All 188 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [server/jobs/dbjob.ts:162](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/jobs/dbjob.ts#L162) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 2 | `AWS-S3-004` | [server/lib/files.ts:223](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L223) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 3 | `AWS-S3-004` | [server/lib/files.ts:266](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L266) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 4 | `AWS-S3-004` | [server/lib/files.ts:299](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L299) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 5 | `AWS-S3-004` | [server/lib/files.ts:527](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L527) | A condition decides whether @aws-sdk/client-s3#CopyObjectCommand runs |
| 6 | `AWS-S3-004` | [server/lib/files.ts:533](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L533) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 7 | `AWS-S3-004` | [server/lib/files.ts:574](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L574) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 8 | `AWS-S3-004` | [server/lib/files.ts:584](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L584) | A condition decides whether @aws-sdk/client-s3#CopyObjectCommand runs |
| 9 | `AWS-S3-004` | [server/lib/files.ts:590](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L590) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 10 | `AWS-S3-004` | [server/routerExpress/file/s3file.ts:24](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/s3file.ts#L24) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 11 | `AWS-S3-004` | [server/routerExpress/file/s3file.ts:184](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/s3file.ts#L184) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 12 | `AWS-S3-004` | [server/routerExpress/file/s3file.ts:200](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/s3file.ts#L200) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 13 | `AWS-S3-005` | [server/jobs/dbjob.ts:162](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/jobs/dbjob.ts#L162) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 14 | `AWS-S3-005` | [server/lib/files.ts:223](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L223) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 15 | `AWS-S3-005` | [server/lib/files.ts:266](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L266) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 16 | `AWS-S3-005` | [server/lib/files.ts:299](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L299) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 17 | `AWS-S3-005` | [server/lib/files.ts:527](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L527) | A condition decides whether @aws-sdk/client-s3#CopyObjectCommand runs |
| 18 | `AWS-S3-005` | [server/lib/files.ts:533](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L533) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 19 | `AWS-S3-005` | [server/lib/files.ts:574](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L574) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 20 | `AWS-S3-005` | [server/lib/files.ts:584](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L584) | A condition decides whether @aws-sdk/client-s3#CopyObjectCommand runs |
| 21 | `AWS-S3-005` | [server/lib/files.ts:590](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/files.ts#L590) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 22 | `AWS-S3-005` | [server/routerExpress/file/s3file.ts:24](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/s3file.ts#L24) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 23 | `AWS-S3-005` | [server/routerExpress/file/s3file.ts:184](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/s3file.ts#L184) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 24 | `AWS-S3-005` | [server/routerExpress/file/s3file.ts:200](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/s3file.ts#L200) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 25 | `AXIOS-005` | [server/lib/proxy.ts:63](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/proxy.ts#L63) | Cannot verify axios#default.create baseUrl, withXsrfToken |
| 26 | `AXIOS-007` | [app/src/components/BlinkoCard/commentButton.tsx:170](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/app/src/components/BlinkoCard/commentButton.tsx#L170) | A condition decides whether axios#default.post runs |
| 27 | `AXIOS-007` | [app/src/components/BlinkoCard/commentButton.tsx:206](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/app/src/components/BlinkoCard/commentButton.tsx#L206) | A condition decides whether axios#default.post runs |
| 28 | `AXIOS-007` | [app/src/components/BlinkoCard/commentButton.tsx:222](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/app/src/components/BlinkoCard/commentButton.tsx#L222) | A condition decides whether axios#default.post runs |
| 29 | `AXIOS-007` | [app/src/store/hubStore.tsx:29](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/app/src/store/hubStore.tsx#L29) | A condition decides whether axios#default.post runs |
| 30 | `AXIOS-007` | [server/lib/helper.ts:38](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/helper.ts#L38) | A condition decides whether axios#default.post runs |
| 31 | `AXIOS-008` | [server/lib/proxy.ts:63](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/proxy.ts#L63) | Cannot verify axios#default.create transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 32 | `AXIOS-010` | [app/src/components/BlinkoCard/commentButton.tsx:170](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/app/src/components/BlinkoCard/commentButton.tsx#L170) | A condition decides whether axios#default.post runs |
| 33 | `AXIOS-010` | [app/src/components/BlinkoCard/commentButton.tsx:206](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/app/src/components/BlinkoCard/commentButton.tsx#L206) | A condition decides whether axios#default.post runs |
| 34 | `AXIOS-010` | [app/src/components/BlinkoCard/commentButton.tsx:222](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/app/src/components/BlinkoCard/commentButton.tsx#L222) | A condition decides whether axios#default.post runs |
| 35 | `AXIOS-010` | [app/src/store/hubStore.tsx:29](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/app/src/store/hubStore.tsx#L29) | A condition decides whether axios#default.post runs |
| 36 | `AXIOS-010` | [server/lib/helper.ts:38](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/helper.ts#L38) | A condition decides whether axios#default.post runs |
| 37 | `AXIOS-013` | [app/src/components/BlinkoCard/commentButton.tsx:170](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/app/src/components/BlinkoCard/commentButton.tsx#L170) | A condition decides whether axios#default.post runs |
| 38 | `AXIOS-013` | [app/src/components/BlinkoCard/commentButton.tsx:206](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/app/src/components/BlinkoCard/commentButton.tsx#L206) | A condition decides whether axios#default.post runs |
| 39 | `AXIOS-013` | [app/src/components/BlinkoCard/commentButton.tsx:222](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/app/src/components/BlinkoCard/commentButton.tsx#L222) | A condition decides whether axios#default.post runs |
| 40 | `AXIOS-013` | [app/src/store/hubStore.tsx:29](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/app/src/store/hubStore.tsx#L29) | A condition decides whether axios#default.post runs |
| 41 | `AXIOS-013` | [server/lib/helper.ts:38](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/helper.ts#L38) | A condition decides whether axios#default.post runs |
| 42 | `EXPRESS-005` | [server/\_\_tests\_\_/security/http-auth.test.ts:96](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/__tests__/security/http-auth.test.ts#L96) | Unresolved condition argument of express#default |
| 43 | `EXPRESS-005` | [server/\_\_tests\_\_/security/http-files.test.ts:95](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/__tests__/security/http-files.test.ts#L95) | Unresolved condition argument of express#default |
| 44 | `EXPRESS-005` | [server/\_\_tests\_\_/security/http-files.test.ts:96](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/__tests__/security/http-files.test.ts#L96) | Unresolved condition argument of express#default |
| 45 | `EXPRESS-005` | [server/\_\_tests\_\_/security/http-files.test.ts:97](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/__tests__/security/http-files.test.ts#L97) | Unresolved condition argument of express#default |
| 46 | `EXPRESS-007` | [server/routerExpress/auth/index.ts:136](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/auth/index.ts#L136) | A condition decides whether express#default.Router runs |
| 47 | `EXPRESS-007` | [server/routerExpress/auth/index.ts:143](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/auth/index.ts#L143) | A condition decides whether express#default.Router runs |
| 48 | `EXPRESS-007` | [server/routerExpress/auth/index.ts:158](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/auth/index.ts#L158) | A condition decides whether express#default.Router runs |
| 49 | `EXPRESS-007` | [server/routerExpress/auth/index.ts:167](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/auth/index.ts#L167) | A condition decides whether express#default.Router runs |
| 50 | `EXPRESS-007` | [server/routerExpress/auth/index.ts:171](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/auth/index.ts#L171) | A condition decides whether express#default.Router runs |
| 51 | `EXPRESS-007` | [server/routerExpress/auth/index.ts:219](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/auth/index.ts#L219) | A condition decides whether express#default.Router runs |
| 52 | `EXPRESS-007` | [server/routerExpress/file/delete.ts:69](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/delete.ts#L69) | A condition decides whether express#default.Router runs |
| 53 | `EXPRESS-007` | [server/routerExpress/file/delete.ts:78](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/delete.ts#L78) | A condition decides whether express#default.Router runs |
| 54 | `EXPRESS-007` | [server/routerExpress/file/file.ts:108](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L108) | A condition decides whether express#default.Router runs |
| 55 | `EXPRESS-007` | [server/routerExpress/file/file.ts:148](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L148) | A condition decides whether express#default.Router runs |
| 56 | `EXPRESS-007` | [server/routerExpress/file/file.ts:150](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L150) | A condition decides whether express#default.Router runs |
| 57 | `EXPRESS-007` | [server/routerExpress/file/file.ts:153](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L153) | A condition decides whether express#default.Router runs |
| 58 | `EXPRESS-007` | [server/routerExpress/file/file.ts:158](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L158) | A condition decides whether express#default.Router runs |
| 59 | `EXPRESS-007` | [server/routerExpress/file/file.ts:175](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L175) | A condition decides whether express#default.Router runs |
| 60 | `EXPRESS-007` | [server/routerExpress/file/file.ts:203](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L203) | A condition decides whether express#default.Router runs |
| 61 | `EXPRESS-007` | [server/routerExpress/file/file.ts:276](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L276) | A condition decides whether express#default.Router runs |
| 62 | `EXPRESS-007` | [server/routerExpress/file/file.ts:308](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L308) | A condition decides whether express#default.Router runs |
| 63 | `EXPRESS-007` | [server/routerExpress/file/plugin.ts:75](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/plugin.ts#L75) | A condition decides whether express#default.Router runs |
| 64 | `EXPRESS-007` | [server/routerExpress/file/plugin.ts:83](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/plugin.ts#L83) | A condition decides whether express#default.Router runs |
| 65 | `EXPRESS-007` | [server/routerExpress/file/s3file.ts:150](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/s3file.ts#L150) | A condition decides whether express#default.Router runs |
| 66 | `EXPRESS-007` | [server/routerExpress/file/s3file.ts:154](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/s3file.ts#L154) | A condition decides whether express#default.Router runs |
| 67 | `EXPRESS-007` | [server/routerExpress/file/s3file.ts:157](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/s3file.ts#L157) | A condition decides whether express#default.Router runs |
| 68 | `EXPRESS-007` | [server/routerExpress/file/s3file.ts:162](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/s3file.ts#L162) | A condition decides whether express#default.Router runs |
| 69 | `EXPRESS-007` | [server/routerExpress/file/upload-by-url.ts:95](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/upload-by-url.ts#L95) | A condition decides whether express#default.Router runs |
| 70 | `EXPRESS-007` | [server/routerExpress/mcp.ts:334](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/mcp.ts#L334) | A condition decides whether express#default.Router runs |
| 71 | `EXPRESS-007` | [server/routerExpress/openai.ts:58](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/openai.ts#L58) | A condition decides whether express#default.Router runs |
| 72 | `EXPRESS-010` | [server/index.ts:280](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/index.ts#L280) | A condition decides whether express#default runs |
| 73 | `EXPRESS-011` | [server/index.ts:280](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/index.ts#L280) | A condition decides whether express#default runs |
| 74 | `EXPRESS-013` | [server/routerExpress/file/file.ts:161](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L161) | Unresolved condition argument of express#default.Router |
| 75 | `EXPRESS-013` | [server/routerExpress/file/file.ts:194](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L194) | A condition decides whether express#default.Router runs |
| 76 | `EXPRESS-013` | [server/routerExpress/file/file.ts:231](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L231) | A condition decides whether express#default.Router runs |
| 77 | `EXPRESS-013` | [server/routerExpress/file/file.ts:251](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L251) | A condition decides whether express#default.Router runs |
| 78 | `EXPRESS-013` | [server/routerExpress/file/file.ts:285](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L285) | A condition decides whether express#default.Router runs |
| 79 | `EXPRESS-013` | [server/routerExpress/file/file.ts:320](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/file.ts#L320) | A condition decides whether express#default.Router runs |
| 80 | `EXPRESS-013` | [server/routerExpress/file/s3file.ts:167](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/s3file.ts#L167) | Unresolved condition argument of express#default.Router |
| 81 | `EXPRESS-013` | [server/routerExpress/file/s3file.ts:174](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/s3file.ts#L174) | A condition decides whether express#default.Router runs |
| 82 | `EXPRESS-022` | [server/routerExpress/file/upload-by-url.ts:10](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/upload-by-url.ts#L10) | Unresolved argument of express#default.Router |
| 83 | `EXPRESS-022` | [server/routerExpress/file/upload.ts:10](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/file/upload.ts#L10) | Unresolved argument of express#default.Router |
| 84 | `JWT-002` | [server/\_\_tests\_\_/e2e/file-upload.test.ts:39](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/__tests__/e2e/file-upload.test.ts#L39) | Unresolved argument of jsonwebtoken#default.sign |
| 85 | `JWT-002` | [server/\_\_tests\_\_/security/http-files.test.ts:231](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/__tests__/security/http-files.test.ts#L231) | Unresolved argument of jsonwebtoken#default.sign |
| 86 | `JWT-002` | [server/lib/attachmentShare.ts:26](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/attachmentShare.ts#L26) | Unresolved argument of jsonwebtoken#default.sign |
| 87 | `JWT-002` | [server/lib/exportDownload.ts:20](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/exportDownload.ts#L20) | Unresolved argument of jsonwebtoken#default.sign |
| 88 | `JWT-002` | [server/lib/helper.ts:167](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/helper.ts#L167) | Unresolved argument of jsonwebtoken#default.sign |
| 89 | `JWT-002` | [server/lib/helper.ts:182](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/helper.ts#L182) | Unresolved argument of jsonwebtoken#default.sign |
| 90 | `JWT-003` | [server/lib/attachmentShare.ts:40](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/attachmentShare.ts#L40) | Unresolved argument of jsonwebtoken#default.verify |
| 91 | `JWT-003` | [server/lib/exportDownload.ts:34](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/exportDownload.ts#L34) | Unresolved argument of jsonwebtoken#default.verify |
| 92 | `JWT-003` | [server/lib/helper.ts:199](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/helper.ts#L199) | Unresolved argument of jsonwebtoken#default.verify |
| 93 | `JWT-004` | [server/lib/helper.ts:199](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/helper.ts#L199) | Unresolved argument of jsonwebtoken#default.verify |
| 94 | `PASSPORT-004` | [server/routerExpress/auth/index.ts:53](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/auth/index.ts#L53) | Cannot verify passport#default.authenticate session, keepSessionInfo, failWithError, authInfo |
| 95 | `PASSPORT-004` | [server/routerExpress/auth/index.ts:84](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/auth/index.ts#L84) | Cannot verify passport#default.authenticate session, keepSessionInfo, failWithError, authInfo |
| 96 | `PASSPORT-005` | [server/routerExpress/auth/index.ts:53](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/auth/index.ts#L53) | Cannot verify passport#default.authenticate successRedirect, failureRedirect |
| 97 | `PASSPORT-005` | [server/routerExpress/auth/index.ts:84](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerExpress/auth/index.ts#L84) | Cannot verify passport#default.authenticate successRedirect, failureRedirect |
| 98 | `TRPC-009` | [server/middleware/index.ts:16](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/middleware/index.ts#L16) | Cannot verify @trpc/server#initTRPC.context.meta transformer |
| 99 | `TRPC-010` | [server/lib/conversationAccess.ts:10](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/conversationAccess.ts#L10) | A condition decides whether @trpc/server#TRPCError runs |
| 100 | `TRPC-010` | [server/lib/conversationAccess.ts:22](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/conversationAccess.ts#L22) | A condition decides whether @trpc/server#TRPCError runs |
| 101 | `TRPC-010` | [server/middleware/index.ts:36](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/middleware/index.ts#L36) | A condition decides whether @trpc/server#TRPCError runs |
| 102 | `TRPC-010` | [server/middleware/index.ts:52](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/middleware/index.ts#L52) | A condition decides whether @trpc/server#TRPCError runs |
| 103 | `TRPC-010` | [server/routerTrpc/ai.ts:28](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/ai.ts#L28) | A condition decides whether @trpc/server#TRPCError runs |
| 104 | `TRPC-010` | [server/routerTrpc/ai.ts:601](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/ai.ts#L601) | A condition decides whether @trpc/server#TRPCError runs |
| 105 | `TRPC-010` | [server/routerTrpc/comment.ts:178](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/comment.ts#L178) | A condition decides whether @trpc/server#TRPCError runs |
| 106 | `TRPC-010` | [server/routerTrpc/follows.ts:75](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/follows.ts#L75) | A condition decides whether @trpc/server#TRPCError runs |
| 107 | `TRPC-010` | [server/routerTrpc/mcpServers.ts:85](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/mcpServers.ts#L85) | A condition decides whether @trpc/server#TRPCError runs |
| 108 | `TRPC-010` | [server/routerTrpc/mcpServers.ts:138](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/mcpServers.ts#L138) | A condition decides whether @trpc/server#TRPCError runs |
| 109 | `TRPC-010` | [server/routerTrpc/user.ts:102](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L102) | A condition decides whether @trpc/server#TRPCError runs |
| 110 | `TRPC-010` | [server/routerTrpc/user.ts:105](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L105) | A condition decides whether @trpc/server#TRPCError runs |
| 111 | `TRPC-010` | [server/routerTrpc/user.ts:121](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L121) | A condition decides whether @trpc/server#TRPCError runs |
| 112 | `TRPC-010` | [server/routerTrpc/user.ts:157](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L157) | A condition decides whether @trpc/server#TRPCError runs |
| 113 | `TRPC-010` | [server/routerTrpc/user.ts:166](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L166) | A condition decides whether @trpc/server#TRPCError runs |
| 114 | `TRPC-010` | [server/routerTrpc/user.ts:179](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L179) | A condition decides whether @trpc/server#TRPCError runs |
| 115 | `TRPC-010` | [server/routerTrpc/user.ts:268](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L268) | A condition decides whether @trpc/server#TRPCError runs |
| 116 | `TRPC-010` | [server/routerTrpc/user.ts:275](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L275) | A condition decides whether @trpc/server#TRPCError runs |
| 117 | `TRPC-010` | [server/routerTrpc/user.ts:311](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L311) | A condition decides whether @trpc/server#TRPCError runs |
| 118 | `TRPC-010` | [server/routerTrpc/user.ts:418](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L418) | A condition decides whether @trpc/server#TRPCError runs |
| 119 | `TRPC-010` | [server/routerTrpc/user.ts:430](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L430) | A condition decides whether @trpc/server#TRPCError runs |
| 120 | `TRPC-010` | [server/routerTrpc/user.ts:442](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L442) | A condition decides whether @trpc/server#TRPCError runs |
| 121 | `TRPC-010` | [server/routerTrpc/user.ts:459](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L459) | A condition decides whether @trpc/server#TRPCError runs |
| 122 | `TRPC-010` | [server/routerTrpc/user.ts:510](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L510) | A condition decides whether @trpc/server#TRPCError runs |
| 123 | `TRPC-010` | [server/routerTrpc/user.ts:581](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L581) | A condition decides whether @trpc/server#TRPCError runs |
| 124 | `TRPC-010` | [server/routerTrpc/user.ts:588](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L588) | A condition decides whether @trpc/server#TRPCError runs |
| 125 | `TRPC-010` | [server/routerTrpc/user.ts:595](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L595) | A condition decides whether @trpc/server#TRPCError runs |
| 126 | `TRPC-010` | [server/routerTrpc/user.ts:665](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L665) | A condition decides whether @trpc/server#TRPCError runs |
| 127 | `TRPC-010` | [server/routerTrpc/user.ts:673](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L673) | A condition decides whether @trpc/server#TRPCError runs |
| 128 | `TRPC-010` | [server/routerTrpc/user.ts:681](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L681) | A condition decides whether @trpc/server#TRPCError runs |
| 129 | `TRPC-011` | [server/lib/conversationAccess.ts:10](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/conversationAccess.ts#L10) | A condition decides whether @trpc/server#TRPCError runs |
| 130 | `TRPC-011` | [server/lib/conversationAccess.ts:22](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/conversationAccess.ts#L22) | A condition decides whether @trpc/server#TRPCError runs |
| 131 | `TRPC-011` | [server/middleware/index.ts:36](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/middleware/index.ts#L36) | A condition decides whether @trpc/server#TRPCError runs |
| 132 | `TRPC-011` | [server/middleware/index.ts:52](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/middleware/index.ts#L52) | A condition decides whether @trpc/server#TRPCError runs |
| 133 | `TRPC-011` | [server/routerTrpc/ai.ts:28](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/ai.ts#L28) | A condition decides whether @trpc/server#TRPCError runs |
| 134 | `TRPC-011` | [server/routerTrpc/ai.ts:601](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/ai.ts#L601) | A condition decides whether @trpc/server#TRPCError runs |
| 135 | `TRPC-011` | [server/routerTrpc/comment.ts:178](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/comment.ts#L178) | A condition decides whether @trpc/server#TRPCError runs |
| 136 | `TRPC-011` | [server/routerTrpc/follows.ts:75](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/follows.ts#L75) | A condition decides whether @trpc/server#TRPCError runs |
| 137 | `TRPC-011` | [server/routerTrpc/mcpServers.ts:85](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/mcpServers.ts#L85) | A condition decides whether @trpc/server#TRPCError runs |
| 138 | `TRPC-011` | [server/routerTrpc/mcpServers.ts:138](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/mcpServers.ts#L138) | A condition decides whether @trpc/server#TRPCError runs |
| 139 | `TRPC-011` | [server/routerTrpc/user.ts:102](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L102) | A condition decides whether @trpc/server#TRPCError runs |
| 140 | `TRPC-011` | [server/routerTrpc/user.ts:105](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L105) | A condition decides whether @trpc/server#TRPCError runs |
| 141 | `TRPC-011` | [server/routerTrpc/user.ts:121](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L121) | A condition decides whether @trpc/server#TRPCError runs |
| 142 | `TRPC-011` | [server/routerTrpc/user.ts:157](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L157) | A condition decides whether @trpc/server#TRPCError runs |
| 143 | `TRPC-011` | [server/routerTrpc/user.ts:166](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L166) | A condition decides whether @trpc/server#TRPCError runs |
| 144 | `TRPC-011` | [server/routerTrpc/user.ts:179](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L179) | A condition decides whether @trpc/server#TRPCError runs |
| 145 | `TRPC-011` | [server/routerTrpc/user.ts:268](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L268) | A condition decides whether @trpc/server#TRPCError runs |
| 146 | `TRPC-011` | [server/routerTrpc/user.ts:275](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L275) | A condition decides whether @trpc/server#TRPCError runs |
| 147 | `TRPC-011` | [server/routerTrpc/user.ts:311](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L311) | A condition decides whether @trpc/server#TRPCError runs |
| 148 | `TRPC-011` | [server/routerTrpc/user.ts:418](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L418) | A condition decides whether @trpc/server#TRPCError runs |
| 149 | `TRPC-011` | [server/routerTrpc/user.ts:430](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L430) | A condition decides whether @trpc/server#TRPCError runs |
| 150 | `TRPC-011` | [server/routerTrpc/user.ts:442](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L442) | A condition decides whether @trpc/server#TRPCError runs |
| 151 | `TRPC-011` | [server/routerTrpc/user.ts:459](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L459) | A condition decides whether @trpc/server#TRPCError runs |
| 152 | `TRPC-011` | [server/routerTrpc/user.ts:510](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L510) | A condition decides whether @trpc/server#TRPCError runs |
| 153 | `TRPC-011` | [server/routerTrpc/user.ts:581](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L581) | A condition decides whether @trpc/server#TRPCError runs |
| 154 | `TRPC-011` | [server/routerTrpc/user.ts:588](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L588) | A condition decides whether @trpc/server#TRPCError runs |
| 155 | `TRPC-011` | [server/routerTrpc/user.ts:595](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L595) | A condition decides whether @trpc/server#TRPCError runs |
| 156 | `TRPC-011` | [server/routerTrpc/user.ts:665](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L665) | A condition decides whether @trpc/server#TRPCError runs |
| 157 | `TRPC-011` | [server/routerTrpc/user.ts:673](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L673) | A condition decides whether @trpc/server#TRPCError runs |
| 158 | `TRPC-011` | [server/routerTrpc/user.ts:681](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L681) | A condition decides whether @trpc/server#TRPCError runs |
| 159 | `TRPC-012` | [server/lib/conversationAccess.ts:10](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/conversationAccess.ts#L10) | A condition decides whether @trpc/server#TRPCError runs |
| 160 | `TRPC-012` | [server/lib/conversationAccess.ts:22](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/lib/conversationAccess.ts#L22) | A condition decides whether @trpc/server#TRPCError runs |
| 161 | `TRPC-012` | [server/middleware/index.ts:36](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/middleware/index.ts#L36) | A condition decides whether @trpc/server#TRPCError runs |
| 162 | `TRPC-012` | [server/middleware/index.ts:52](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/middleware/index.ts#L52) | A condition decides whether @trpc/server#TRPCError runs |
| 163 | `TRPC-012` | [server/routerTrpc/ai.ts:28](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/ai.ts#L28) | A condition decides whether @trpc/server#TRPCError runs |
| 164 | `TRPC-012` | [server/routerTrpc/ai.ts:601](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/ai.ts#L601) | A condition decides whether @trpc/server#TRPCError runs |
| 165 | `TRPC-012` | [server/routerTrpc/comment.ts:178](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/comment.ts#L178) | A condition decides whether @trpc/server#TRPCError runs |
| 166 | `TRPC-012` | [server/routerTrpc/follows.ts:75](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/follows.ts#L75) | A condition decides whether @trpc/server#TRPCError runs |
| 167 | `TRPC-012` | [server/routerTrpc/mcpServers.ts:85](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/mcpServers.ts#L85) | A condition decides whether @trpc/server#TRPCError runs |
| 168 | `TRPC-012` | [server/routerTrpc/mcpServers.ts:138](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/mcpServers.ts#L138) | A condition decides whether @trpc/server#TRPCError runs |
| 169 | `TRPC-012` | [server/routerTrpc/user.ts:102](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L102) | A condition decides whether @trpc/server#TRPCError runs |
| 170 | `TRPC-012` | [server/routerTrpc/user.ts:105](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L105) | A condition decides whether @trpc/server#TRPCError runs |
| 171 | `TRPC-012` | [server/routerTrpc/user.ts:121](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L121) | A condition decides whether @trpc/server#TRPCError runs |
| 172 | `TRPC-012` | [server/routerTrpc/user.ts:157](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L157) | A condition decides whether @trpc/server#TRPCError runs |
| 173 | `TRPC-012` | [server/routerTrpc/user.ts:166](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L166) | A condition decides whether @trpc/server#TRPCError runs |
| 174 | `TRPC-012` | [server/routerTrpc/user.ts:179](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L179) | A condition decides whether @trpc/server#TRPCError runs |
| 175 | `TRPC-012` | [server/routerTrpc/user.ts:268](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L268) | A condition decides whether @trpc/server#TRPCError runs |
| 176 | `TRPC-012` | [server/routerTrpc/user.ts:275](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L275) | A condition decides whether @trpc/server#TRPCError runs |
| 177 | `TRPC-012` | [server/routerTrpc/user.ts:311](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L311) | A condition decides whether @trpc/server#TRPCError runs |
| 178 | `TRPC-012` | [server/routerTrpc/user.ts:418](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L418) | A condition decides whether @trpc/server#TRPCError runs |
| 179 | `TRPC-012` | [server/routerTrpc/user.ts:430](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L430) | A condition decides whether @trpc/server#TRPCError runs |
| 180 | `TRPC-012` | [server/routerTrpc/user.ts:442](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L442) | A condition decides whether @trpc/server#TRPCError runs |
| 181 | `TRPC-012` | [server/routerTrpc/user.ts:459](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L459) | A condition decides whether @trpc/server#TRPCError runs |
| 182 | `TRPC-012` | [server/routerTrpc/user.ts:510](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L510) | A condition decides whether @trpc/server#TRPCError runs |
| 183 | `TRPC-012` | [server/routerTrpc/user.ts:581](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L581) | A condition decides whether @trpc/server#TRPCError runs |
| 184 | `TRPC-012` | [server/routerTrpc/user.ts:588](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L588) | A condition decides whether @trpc/server#TRPCError runs |
| 185 | `TRPC-012` | [server/routerTrpc/user.ts:595](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L595) | A condition decides whether @trpc/server#TRPCError runs |
| 186 | `TRPC-012` | [server/routerTrpc/user.ts:665](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L665) | A condition decides whether @trpc/server#TRPCError runs |
| 187 | `TRPC-012` | [server/routerTrpc/user.ts:673](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L673) | A condition decides whether @trpc/server#TRPCError runs |
| 188 | `TRPC-012` | [server/routerTrpc/user.ts:681](https://github.com/blinkospace/blinko/blob/328ab1074eaffe9aac2ce54b48f05b5cf53f4820/server/routerTrpc/user.ts#L681) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.1.12 | 0 | 1,235 | 0 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 430 |
| `@trpc/server` | 11.6.0 | 0 | 66 | 91 | 0 |
| `react-i18next` | 15.7.4 | 0 | 0 | 0 | 149 |
| `express` | 5.1.0 | 0 | 89 | 42 | 12 |
| `jsonwebtoken` | 9.0.2 | 0 | 49 | 10 | 13 |
| `axios` | 1.12.2 | 0 | 30 | 17 | 9 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 31 |
| `passport` | 0.7.0 | 0 | 24 | 4 | 0 |
| `@aws-sdk/client-s3` | 3.693.0 | 0 | 1 | 24 | 1 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `cors` | 2.8.5 | 0 | 4 | 0 | 2 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 6 |
| `ai` | 4.3.16 | 0 | 0 | 0 | 3 |
| `openai` | 5.23.2 | 0 | 0 | 0 | 2 |
| `i18next` | 25.6.0 | 0 | 0 | 0 | 1 |
| `pg-boss` | 12.5.4 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.16 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,499** | **188** | **665** |

<details>
<summary>Results by rule (94 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 3 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 12 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 12 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 11 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 6 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 1 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 5 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 5 | 2 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 5 | 3 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 3 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 6 | 4 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 52 | 26 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 1 | 0 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 1 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 1 | 8 | 10 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 25 | 2 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 6 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 6 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 3 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 2 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 6 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 6 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 5 | 0 | 1 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 5 | 0 | 1 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 5 | 0 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 2 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 2 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 5 | 0 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 2 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 2 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 8 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 3 | 0 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 6 | 2 | 0 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 6 | 2 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 18 |
| [`PRISMA-002`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735) | 0 | 0 | 0 | 2 |
| [`PRISMA-007`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735) | 0 | 0 | 0 | 2 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 3 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 16 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 173 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 14 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 222 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 5 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 148 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 21 | 30 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 21 | 30 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 21 | 30 | 0 |
| [`TRPC-013`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L510-L576) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 33 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 280 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 17 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 88 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 815 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.22.0 (rules cover 7.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `ai` 4.3.16 (rules cover 7.x), `i18next` 25.6.0 (rules cover 27.x), `openai` 5.23.2 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-i18next` 15.7.4 (rules cover 18.x), `vite` 6.4.1 (rules cover 8.x).
- **No matching code.** The rules for `cookie-parser`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 9 bundled or binary files were left out.
- **No rule pack.** 200 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/azure`, `@ai-sdk/deepseek`, `@ai-sdk/google`, `@ai-sdk/openai`, `@ai-sdk/xai`, `@auth/express`, `@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@headlessui/tailwindcss`, `@heroui/dropdown`, `@heroui/popover`, `@heroui/react`, `@heroui/theme`, `@hirohe/react-watermark`, `@iconify/json`, `@iconify/react`, `@iconify/utils`, `@internationalized/date`, `@langchain/community`, `@libsql/client`, `@libsql/core`, `@libsql/linux-arm64-gnu`, `@libsql/linux-arm64-musl`, `@libsql/linux-x64-gnu`, `@libsql/linux-x64-musl`, `@lobehub/icons`, `@mastra/core`, `@mastra/libsql`, `@mastra/loggers`, `@mastra/rag`, `@mastra/voice-openai`, `@modelcontextprotocol/sdk`, `@openrouter/ai-sdk-provider`, `@prisma/engines`, `@react-spring/three`, `@react-three/fiber`, `@rollup/plugin-typescript`, `@shadergradient/react`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-autostart`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-fs`, `@tauri-apps/plugin-global-shortcut`, `@tauri-apps/plugin-http`, `@tauri-apps/plugin-opener`, `@tauri-apps/plugin-os`, `@tauri-apps/plugin-process`, `@tauri-apps/plugin-updater`, `@tauri-apps/plugin-upload`, `@tavily/core`, `@trpc/client`, `@types/adm-zip`, `@types/archiver`, `@types/bowser`, `@types/cookie-parser`, `@types/express`, `@types/express-session`, `@types/jsonwebtoken`, `@types/lru-cache`, `@types/node`, `@types/nprogress`, `@types/passport`, `@types/passport-facebook`, `@types/passport-github2`, `@types/passport-google-oauth20`, `@types/passport-twitter`, `@types/react`, `@types/react-dom`, `@types/request-ip`, `@types/systemjs`, `@types/three`, `@types/ws`, `@types/yauzl-promise`, `adm-zip`, `archiver`, `autoprefixer`, `boring-avatars`, `bowser`, `bun-types`, `busboy`, `canvas-confetti`, `clsx`, `concurrently`, `copy-to-clipboard`, `cross-env`, `dayjs`, `dotenv`, `echarts`, `emoji-picker-react`, `esbuild`, `esbuild-node-externals`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `express-list-endpoints`, `express-mcp-handler`, `express-session`, `feed`, `file-type`, `filesize`, `framer-motion`, `i18next-browser-languagedetector`, `i18next-http-backend`, `katex`, `lodash`, `lru-cache`, `markmap-lib`, `markmap-view`, `mcp-handler`, `mermaid`, `mobx`, `mobx-react-lite`, `motion`, `music-metadata`, `ncp`, `next-themes`, `nprogress`, `ollama-ai-provider`, `otplib`, `passport-apple`, `passport-discord`, `passport-facebook`, `passport-github2`, `passport-google-oauth20`, `passport-jwt`, `passport-line`, `passport-local`, `passport-oauth2`, `passport-slack`, `passport-spotify`, `passport-twitch-new`, `passport-twitter`, `path-is-inside`, `pdf-parse`, `pgvector`, `pino-pretty`, `prettier`, `prisma`, `proxy-agent`, `qrcode.react`, `rctx-contextmenu`, `react-accessible-treeview`, `react-beautiful-dnd-next`, `react-burger-menu`, `react-dev-inspector`, `react-dropzone`, `react-file-icon`, `react-hot-toast`, `react-markdown`, `react-masonry-css`, `react-photo-view`, `react-router-dom`, `react-simple-pull-to-refresh`, `react-swipeable`, `react-syntax-highlighter`, `react-webcam`, `rehype-katex`, `rehype-raw`, `remark-gfm`, `remark-math`, `remark-task-list`, `request-ip`, `rollup`, `sanitize-filename`, `sharp`, `sqlite3`, `superjson`, `swagger-jsdoc`, `swagger-ui-express`, `swiper`, `systemjs`, `tailwind-merge`, `tailwindcss-animate`, `terser`, `three`, `trpc-to-openapi`, `tslib`, `tsup`, `turbo`, `typescript`, `undici`, `unfurl.js`, `usehooks-ts`, `vanilla-tilt`, `vditor`, `vite-express`, `vite-plugin-pwa`, `voyage-ai-provider`, `wait-on`, `workbox-window`, `ws`, `yauzl-promise`, `zod-openapi`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/blinkospace/blinko.git
cd blinko
git checkout 328ab1074eaffe9aac2ce54b48f05b5cf53f4820
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
