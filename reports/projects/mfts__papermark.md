# mfts/papermark

The scan reported no problems. 43 of the 9,366 checks stayed open.

| | |
|---|---|
| Project | [mfts/papermark](https://github.com/mfts/papermark) |
| Commit | [`ed19717`](https://github.com/mfts/papermark/tree/ed19717ec02a1ac79aecf5569159aa9d2d869312) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,379 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9,366 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 296 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9,027 | The rule does not concern this place or the installed version |
| **Total** | **9,366** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mfts__papermark.csv.gz](mfts__papermark.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 40 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [app/(ee)/api/teams/\[teamId\]/datarooms/\[id\]/freeze/download/route.ts:76](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/app/%28ee%29/api/teams/%5BteamId%5D/datarooms/%5Bid%5D/freeze/download/route.ts#L76) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [ee/features/dataroom-freeze/lib/trigger/dataroom-freeze-archive.ts:317](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/ee/features/dataroom-freeze/lib/trigger/dataroom-freeze-archive.ts#L317) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [ee/features/dataroom-freeze/lib/trigger/dataroom-freeze-archive.ts:483](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/ee/features/dataroom-freeze/lib/trigger/dataroom-freeze-archive.ts#L483) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 4 | `AWS-S3-004` | [lib/files/bulk-download-presign.ts:75](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/bulk-download-presign.ts#L75) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [lib/files/bulk-download.ts:41](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/bulk-download.ts#L41) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [lib/files/copy-file-server.ts:113](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/copy-file-server.ts#L113) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 7 | `AWS-S3-004` | [lib/files/copy-file-server.ts:126](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/copy-file-server.ts#L126) | A condition decides whether @aws-sdk/client-s3#CopyObjectCommand runs |
| 8 | `AWS-S3-004` | [lib/files/copy-file-to-bucket-server.ts:40](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/copy-file-to-bucket-server.ts#L40) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Bucket |
| 9 | `AWS-S3-004` | [lib/files/delete-file-server.ts:45](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/delete-file-server.ts#L45) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 10 | `AWS-S3-004` | [lib/files/delete-file-server.ts:60](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/delete-file-server.ts#L60) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 11 | `AWS-S3-004` | [lib/files/delete-team-files-server.ts:37](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/delete-team-files-server.ts#L37) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 12 | `AWS-S3-004` | [lib/files/delete-team-files-server.ts:52](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/delete-team-files-server.ts#L52) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 13 | `AWS-S3-004` | [lib/files/put-file-server.ts:99](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/put-file-server.ts#L99) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 14 | `AWS-S3-004` | [lib/signing/mirror.ts:113](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/signing/mirror.ts#L113) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 15 | `AWS-S3-004` | [pages/api/file/s3/get-presigned-get-url.ts:122](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/pages/api/file/s3/get-presigned-get-url.ts#L122) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 16 | `AWS-S3-004` | [pages/api/file/s3/get-presigned-post-url.ts:66](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/pages/api/file/s3/get-presigned-post-url.ts#L66) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 17 | `AWS-S3-004` | [pages/api/file/s3/multipart.ts:177](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/pages/api/file/s3/multipart.ts#L177) | Cannot verify @aws-sdk/client-s3#CreateMultipartUploadCommand Bucket |
| 18 | `AWS-S3-004` | [pages/api/file/s3/multipart.ts:208](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/pages/api/file/s3/multipart.ts#L208) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Bucket |
| 19 | `AWS-S3-004` | [pages/api/file/s3/multipart.ts:234](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/pages/api/file/s3/multipart.ts#L234) | Cannot verify @aws-sdk/client-s3#CompleteMultipartUploadCommand Bucket |
| 20 | `AWS-S3-004` | [pages/api/file/s3/multipart.ts:256](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/pages/api/file/s3/multipart.ts#L256) | Cannot verify @aws-sdk/client-s3#AbortMultipartUploadCommand Bucket |
| 21 | `AWS-S3-004` | [pages/api/file/tus-viewer/\[\[...file\]\].ts:235](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/pages/api/file/tus-viewer/%5B%5B...file%5D%5D.ts#L235) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Bucket |
| 22 | `AWS-S3-004` | [pages/api/file/tus/\[\[...file\]\].ts:276](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/pages/api/file/tus/%5B%5B...file%5D%5D.ts#L276) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Bucket |
| 23 | `AWS-S3-005` | [app/(ee)/api/teams/\[teamId\]/datarooms/\[id\]/freeze/download/route.ts:76](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/app/%28ee%29/api/teams/%5BteamId%5D/datarooms/%5Bid%5D/freeze/download/route.ts#L76) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 24 | `AWS-S3-005` | [ee/features/dataroom-freeze/lib/trigger/dataroom-freeze-archive.ts:317](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/ee/features/dataroom-freeze/lib/trigger/dataroom-freeze-archive.ts#L317) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 25 | `AWS-S3-005` | [lib/files/bulk-download-presign.ts:75](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/bulk-download-presign.ts#L75) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 26 | `AWS-S3-005` | [lib/files/bulk-download.ts:41](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/bulk-download.ts#L41) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 27 | `AWS-S3-005` | [lib/files/copy-file-server.ts:126](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/copy-file-server.ts#L126) | A condition decides whether @aws-sdk/client-s3#CopyObjectCommand runs |
| 28 | `AWS-S3-005` | [lib/files/copy-file-to-bucket-server.ts:40](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/files/copy-file-to-bucket-server.ts#L40) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Key |
| 29 | `AWS-S3-005` | [lib/signing/mirror.ts:113](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/signing/mirror.ts#L113) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 30 | `AWS-S3-005` | [pages/api/file/s3/get-presigned-get-url.ts:122](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/pages/api/file/s3/get-presigned-get-url.ts#L122) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 31 | `AWS-S3-005` | [pages/api/file/tus-viewer/\[\[...file\]\].ts:235](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/pages/api/file/tus-viewer/%5B%5B...file%5D%5D.ts#L235) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Key |
| 32 | `AWS-S3-005` | [pages/api/file/tus/\[\[...file\]\].ts:276](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/pages/api/file/tus/%5B%5B...file%5D%5D.ts#L276) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Key |
| 33 | `JWT-002` | [lib/utils/generate-jwt.ts:25](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/utils/generate-jwt.ts#L25) | Unresolved argument of jsonwebtoken#default.sign |
| 34 | `JWT-002` | [lib/utils/unsubscribe.ts:19](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/utils/unsubscribe.ts#L19) | Unresolved argument of jsonwebtoken#default.sign |
| 35 | `JWT-003` | [lib/utils/generate-jwt.ts:35](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/utils/generate-jwt.ts#L35) | Unresolved argument of jsonwebtoken#default.verify |
| 36 | `JWT-003` | [lib/utils/unsubscribe.ts:32](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/utils/unsubscribe.ts#L32) | Unresolved argument of jsonwebtoken#default.verify |
| 37 | `JWT-004` | [lib/utils/generate-jwt.ts:35](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/utils/generate-jwt.ts#L35) | Unresolved argument of jsonwebtoken#default.verify |
| 38 | `JWT-004` | [lib/utils/unsubscribe.ts:32](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/utils/unsubscribe.ts#L32) | Unresolved argument of jsonwebtoken#default.verify |
| 39 | `NEXTAUTH-002` | [pages/api/auth/\[...nextauth\].ts:217](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/pages/api/auth/%5B...nextauth%5D.ts#L217) | Cannot verify next-auth#default providers |
| 40 | `NEXTAUTH-003` | [lib/middleware/app.ts:54](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/middleware/app.ts#L54) | Cannot verify next-auth/jwt#getToken req |
| 41 | `RESEND-004` | [lib/resend.ts:10](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/lib/resend.ts#L10) | A condition decides whether resend#Resend runs |
| 42 | `RHF-001` | [components/ui/form-hook.tsx:41](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/components/ui/form-hook.tsx#L41) | Cannot verify react-hook-form#Controller render |
| 43 | `RHF-010` | [components/ui/form-hook.tsx:41](https://github.com/mfts/papermark/blob/ed19717ec02a1ac79aecf5569159aa9d2d869312/components/ui/form-hook.tsx#L41) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 14.2.35 | 0 | 0 | 0 | 6,147 |
| `react` | 18.3.1 | 0 | 0 | 0 | 1,491 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 1,147 |
| `next-auth` | 4.24.15 | 0 | 261 | 2 | 0 |
| `@prisma/client` | 6.5.0 | 0 | 0 | 0 | 71 |
| `@aws-sdk/client-s3` | 3.1053.0 | 0 | 19 | 32 | 10 |
| `react-i18next` | 17.0.8 | 0 | 0 | 0 | 40 |
| `jsonwebtoken` | 9.0.3 | 0 | 9 | 6 | 18 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 32 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 28 |
| `openai` | 6.39.0 | 0 | 0 | 0 | 17 |
| `stripe` | 22.3.0 | 0 | 0 | 0 | 11 |
| `ai` | 6.0.191 | 0 | 0 | 0 | 10 |
| `react-hook-form` | 7.75.0 | 0 | 6 | 2 | 0 |
| `i18next` | 26.3.0 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 2 |
| `resend` | 6.12.3 | 0 | 1 | 1 | 0 |
| `nodemailer` | 7.0.13 | 0 | 0 | 0 | 1 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **296** | **43** | **9,027** |

<details>
<summary>Results by rule (128 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 0 | 0 | 1 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 4 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 5 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 22 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 6 | 10 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 2 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 10 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 10 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 26 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 0 | 3 |
| [`DATEFNS-013`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | 0 | 0 | 0 | 1 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 0 | 2 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 0 | 2 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 0 | 2 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 0 | 2 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 0 | 2 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 2,390 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 0 | 56 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 2,390 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 18 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 0 | 57 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 0 | 57 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 0 | 17 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 236 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 80 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 0 | 9 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 0 | 5 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 0 | 69 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 4 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 69 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 0 | 1 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 0 | 162 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 0 | 9 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 0 | 0 | 80 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 0 | 213 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 69 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 58 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 89 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 260 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 2 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 2 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 8 |
| [`OPENAI-008`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L676-L681) | 0 | 0 | 0 | 4 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 45 |
| [`PRISMA-002`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735) | 0 | 0 | 0 | 6 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-007`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735) | 0 | 0 | 0 | 6 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 0 | 0 | 6 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 0 | 7 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 22 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 23 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 142 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 0 | 0 | 2 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 350 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 188 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 757 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 4 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 34 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 2 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 2 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 2 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 2 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 2 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 8 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 19 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 7 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 4 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 0 | 0 | 5 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 0 | 0 | 5 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 10 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 10 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 182 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 47 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 43 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 833 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.5.0 (rules cover 7.x), `@tanstack/react-table` 8.21.3 (rules cover 9.x), `ai` 6.0.191 (rules cover 7.x), `date-fns` 3.6.0 (rules cover 4.x), `i18next` 26.3.0 (rules cover 27.x), `next` 14.2.35 (rules cover 16.x), `nodemailer` 7.0.13 (rules cover 10.x), `openai` 6.39.0 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-i18next` 17.0.8 (rules cover 18.x), `stripe` 22.3.0 (rules cover 23.x), `tailwindcss` 3.4.19 (rules cover 4.x), `zod` 3.25.76 (rules cover 4.x).
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 162 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/google-vertex`, `@ai-sdk/openai`, `@ai-sdk/react`, `@aws-sdk/client-lambda`, `@aws-sdk/cloudfront-signer`, `@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@axiomhq/js`, `@boxyhq/saml-jackson`, `@calcom/embed-react`, `@chronark/zod-bird`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@documenso/embed-react`, `@documenso/sdk-typescript`, `@dub/embed-react`, `@github/webauthn-json`, `@hookform/resolvers`, `@jitsu/js`, `@libpdf/core`, `@modelcontextprotocol/sdk`, `@next-auth/prisma-adapter`, `@next/third-parties`, `@pdf-lib/fontkit`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-portal`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@radix-ui/react-use-controllable-state`, `@react-email/ui`, `@sindresorhus/slugify`, `@stripe/stripe-js`, `@tailwindcss/forms`, `@tailwindcss/typography`, `@teamhanko/passkeys-next-auth-provider`, `@tiptap/extension-image`, `@tiptap/extension-placeholder`, `@tiptap/extension-youtube`, `@tiptap/react`, `@tiptap/starter-kit`, `@tremor/react`, `@trigger.dev/build`, `@trigger.dev/python`, `@trigger.dev/react-hooks`, `@trigger.dev/sdk`, `@trivago/prettier-plugin-sort-imports`, `@tus/s3-store`, `@tus/server`, `@tus/utils`, `@types/archiver`, `@types/bcryptjs`, `@types/cookie`, `@types/fluent-ffmpeg`, `@types/js-cookie`, `@types/jsonwebtoken`, `@types/mime-types`, `@types/ms`, `@types/node`, `@types/oidc-provider`, `@types/react`, `@types/react-dom`, `@types/sanitize-html`, `@types/ua-parser-js`, `@upstash/qstash`, `@upstash/ratelimit`, `@upstash/redis`, `@vercel/blob`, `@vercel/edge-config`, `@vercel/functions`, `archiver`, `autoprefixer`, `base-x`, `bcryptjs`, `bottleneck`, `chrono-node`, `class-variance-authority`, `clsx`, `cmdk`, `cuid`, `dub`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `exceljs`, `fast-xml-parser`, `fluent-ffmpeg`, `html2canvas`, `input-otp`, `js-cookie`, `lru-cache`, `lucide-react`, `mime-types`, `motion`, `ms`, `mupdf`, `nanoid`, `next-themes`, `notion-client`, `notion-utils`, `nuqs`, `oidc-provider`, `patch-package`, `pdf-lib`, `postcss`, `posthog-js`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `react-colorful`, `react-day-picker`, `react-draggable`, `react-dropzone`, `react-email`, `react-hotkeys-hook`, `react-intersection-observer`, `react-markdown`, `react-notion-x`, `react-pdf`, `react-phone-number-input`, `react-resizable-panels`, `react-textarea-autosize`, `react-zoom-pan-pinch`, `sanitize-html`, `shiki`, `sonner`, `streamdown`, `swr`, `tailwind-merge`, `tailwind-scrollbar-hide`, `tailwindcss-animate`, `tokenlens`, `transliteration`, `ts-pattern`, `tsx`, `tus-js-client`, `typescript`, `ua-parser-js`, `unsend`, `use-debounce`, `use-stick-to-bottom`, `vaul`, `xlsx`, `zod-openapi`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mfts/papermark.git
cd papermark
git checkout ed19717ec02a1ac79aecf5569159aa9d2d869312
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
