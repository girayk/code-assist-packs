# Dexbooru/dexbooru-web

The scan reported no problems. 43 of the 703 checks stayed open.

| | |
|---|---|
| Project | [Dexbooru/dexbooru-web](https://github.com/Dexbooru/dexbooru-web) |
| Commit | [`8440e29`](https://github.com/Dexbooru/dexbooru-web/tree/8440e29a37de4e734aacd1a1b9323de1961b6a71) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 678 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 703 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 651 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **703** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Dexbooru__dexbooru-web.csv](Dexbooru__dexbooru-web.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 17 | It is added in a way that the source does not show completely. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/lib/server/aws/actions/s3.ts:82](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/actions/s3.ts#L82) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/lib/server/aws/actions/s3.ts:97](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/actions/s3.ts#L97) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/lib/server/aws/actions/s3.ts:135](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/actions/s3.ts#L135) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/lib/server/aws/actions/s3.ts:149](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/actions/s3.ts#L149) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/lib/server/aws/actions/s3.ts:172](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/actions/s3.ts#L172) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 6 | `AWS-S3-004` | [src/lib/server/aws/actions/s3.ts:189](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/actions/s3.ts#L189) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 7 | `AWS-S3-004` | [src/lib/server/aws/actions/s3.ts:216](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/actions/s3.ts#L216) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 8 | `AWS-S3-005` | [src/lib/server/aws/actions/s3.ts:82](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/actions/s3.ts#L82) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 9 | `AWS-S3-005` | [src/lib/server/aws/actions/s3.ts:97](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/actions/s3.ts#L97) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 10 | `AWS-S3-005` | [src/lib/server/aws/actions/s3.ts:135](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/actions/s3.ts#L135) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 11 | `AWS-S3-005` | [src/lib/server/aws/actions/s3.ts:149](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/actions/s3.ts#L149) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 12 | `AWS-S3-007` | [src/lib/server/aws/s3.ts:21](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/s3.ts#L21) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 13 | `AWS-S3-008` | [src/lib/server/aws/s3.ts:21](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/aws/s3.ts#L21) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 14 | `JWT-002` | [src/lib/server/helpers/sessions.ts:27](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/helpers/sessions.ts#L27) | Unresolved argument of jsonwebtoken#default.sign |
| 15 | `JWT-002` | [src/lib/server/helpers/sessions.ts:43](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/helpers/sessions.ts#L43) | Unresolved argument of jsonwebtoken#default.sign |
| 16 | `JWT-003` | [src/lib/server/helpers/sessions.ts:52](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/helpers/sessions.ts#L52) | Unresolved argument of jsonwebtoken#default.verify |
| 17 | `JWT-004` | [src/lib/server/helpers/sessions.ts:52](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/helpers/sessions.ts#L52) | Unresolved argument of jsonwebtoken#default.verify |
| 18 | `NODEMAILER-011` | [src/lib/server/helpers/email.ts:62](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/helpers/email.ts#L62) | Cannot verify nodemailer#default.createTransport otp.code, otp.origin |
| 19 | `PRISMA-003` | [scripts/syncApplicationConfiguration.ts:91](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/scripts/syncApplicationConfiguration.ts#L91) | Unresolved argument of @prisma/client#PrismaClient |
| 20 | `PRISMA-003` | [scripts/syncApplicationConfiguration.ts:155](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/scripts/syncApplicationConfiguration.ts#L155) | A condition decides whether @prisma/client#PrismaClient runs |
| 21 | `PRISMA-008` | [scripts/syncApplicationConfiguration.ts:91](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/scripts/syncApplicationConfiguration.ts#L91) | Unresolved argument of @prisma/client#PrismaClient |
| 22 | `PRISMA-008` | [scripts/syncApplicationConfiguration.ts:155](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/scripts/syncApplicationConfiguration.ts#L155) | A condition decides whether @prisma/client#PrismaClient runs |
| 23 | `REDIS-002` | [src/lib/server/db/redis.ts:21](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/db/redis.ts#L21) | Cannot verify redis#createClient unstableResp3, unstableResp3Modules |
| 24 | `REDIS-003` | [src/lib/server/db/redis.ts:21](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/db/redis.ts#L21) | Cannot verify redis#createClient RESP |
| 25 | `REDIS-006` | [src/lib/server/db/redis.ts:21](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/db/redis.ts#L21) | Cannot verify redis#createClient RESP |
| 26 | `REDIS-007` | [src/lib/server/db/redis.ts:21](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/db/redis.ts#L21) | Cannot verify redis#createClient emitInvalidate |
| 27 | `REDIS-008` | [src/lib/server/db/redis.ts:21](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/db/redis.ts#L21) | Cannot verify redis#createClient RESP |
| 28 | `SVELTEKIT-002` | [src/lib/server/helpers/controllers.ts:230](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/helpers/controllers.ts#L230) | Unresolved argument of @sveltejs/kit#error |
| 29 | `SVELTEKIT-002` | [src/routes/api/comments/find/user/\[authorId\]/+server.ts:21](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/routes/api/comments/find/user/%5BauthorId%5D/%2Bserver.ts#L21) | A condition decides whether @sveltejs/kit#error runs |
| 30 | `SVELTEKIT-002` | [src/routes/api/comments/find/user/\[authorId\]/+server.ts:32](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/routes/api/comments/find/user/%5BauthorId%5D/%2Bserver.ts#L32) | A condition decides whether @sveltejs/kit#error runs |
| 31 | `SVELTEKIT-003` | [src/lib/server/controllers/oauth/helpers.ts:45](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/controllers/oauth/helpers.ts#L45) | A condition decides whether @sveltejs/kit#redirect runs |
| 32 | `SVELTEKIT-003` | [src/lib/server/controllers/posts/getPosts.ts:47](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/controllers/posts/getPosts.ts#L47) | A condition decides whether @sveltejs/kit#redirect runs |
| 33 | `SVELTEKIT-003` | [src/lib/server/controllers/strategies/authorCollections.ts:148](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/controllers/strategies/authorCollections.ts#L148) | A condition decides whether @sveltejs/kit#redirect runs |
| 34 | `SVELTEKIT-003` | [src/lib/server/controllers/users/authentication.ts:91](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/controllers/users/authentication.ts#L91) | A condition decides whether @sveltejs/kit#redirect runs |
| 35 | `SVELTEKIT-003` | [src/lib/server/controllers/users/emailVerification.ts:47](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/controllers/users/emailVerification.ts#L47) | A condition decides whether @sveltejs/kit#redirect runs |
| 36 | `SVELTEKIT-003` | [src/lib/server/controllers/users/getUserSettings.ts:24](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/controllers/users/getUserSettings.ts#L24) | A condition decides whether @sveltejs/kit#redirect runs |
| 37 | `SVELTEKIT-003` | [src/lib/server/controllers/users/totp.ts:52](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/lib/server/controllers/users/totp.ts#L52) | A condition decides whether @sveltejs/kit#redirect runs |
| 38 | `SVELTEKIT-003` | [src/routes/admin/instance-configuration/+page.server.ts:10](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/routes/admin/instance-configuration/%2Bpage.server.ts#L10) | A condition decides whether @sveltejs/kit#redirect runs |
| 39 | `SVELTEKIT-003` | [src/routes/forgot-password/+page.server.ts:16](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/routes/forgot-password/%2Bpage.server.ts#L16) | A condition decides whether @sveltejs/kit#redirect runs |
| 40 | `SVELTEKIT-003` | [src/routes/login/+page.server.ts:21](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/routes/login/%2Bpage.server.ts#L21) | A condition decides whether @sveltejs/kit#redirect runs |
| 41 | `SVELTEKIT-003` | [src/routes/oauth/process/+page.server.ts:7](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/routes/oauth/process/%2Bpage.server.ts#L7) | A condition decides whether @sveltejs/kit#redirect runs |
| 42 | `SVELTEKIT-003` | [src/routes/posts/upload/+page.server.ts:16](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/routes/posts/upload/%2Bpage.server.ts#L16) | A condition decides whether @sveltejs/kit#redirect runs |
| 43 | `SVELTEKIT-003` | [src/routes/register/+page.server.ts:16](https://github.com/Dexbooru/dexbooru-web/blob/8440e29a37de4e734aacd1a1b9323de1961b6a71/src/routes/register/%2Bpage.server.ts#L16) | A condition decides whether @sveltejs/kit#redirect runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 373 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 186 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 39 | 4 | 1 |
| `@sveltejs/kit` | 3.5.3 | 0 | 18 | 16 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 16 | 4 | 5 |
| `@aws-sdk/client-s3` | 3.1195.0 | 0 | 9 | 13 | 0 |
| `nodemailer` | 10.6.10 | 0 | 6 | 1 | 3 |
| `redis` | 6.4.0 | 0 | 2 | 5 | 0 |
| `svelte` | 5.63.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **651** | **43** | **9** |

<details>
<summary>Results by rule (72 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 7 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 4 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 8 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 1 | 0 |
| [`PRISMA-002`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735) | 0 | 1 | 0 | 0 |
| [`PRISMA-003`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L620-L643) | 0 | 2 | 2 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-007`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735) | 0 | 1 | 0 | 0 |
| [`PRISMA-008`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L620-L643) | 0 | 2 | 2 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 4 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 4 | 0 | 0 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 4 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 4 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 4 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 4 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 4 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 4 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 1 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 1 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 2 | 3 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 15 | 13 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 9 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 70 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 8 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 96 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 12 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 137 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 22 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 20 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 178 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 65 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-sqs`, `@eslint/eslintrc`, `@eslint/js`, `@faker-js/faker`, `@flowbite-svelte-plugins/chart`, `@humanspeak/svelte-virtual-list`, `@playwright/test`, `@prisma/adapter-pg`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@types/html-to-text`, `@types/jsonwebtoken`, `@types/minimist`, `@types/node`, `@types/nodemailer`, `@types/nprogress`, `@types/qrcode`, `@types/sanitize-html`, `@types/turndown`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `@zerodevx/svelte-toast`, `base32-encode`, `bcryptjs`, `clsx`, `csv-reader`, `dotenv`, `dotenv-cli`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `flowbite`, `flowbite-svelte`, `flowbite-svelte-icons`, `globals`, `html-to-text`, `husky`, `jdenticon`, `lint-staged`, `markdown-it`, `markdown-it-emoji`, `minimist`, `nprogress`, `otpauth`, `playwright-bdd`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `prisma`, `qrcode`, `rabbitmq-client`, `sanitize-html`, `sharp`, `svelte-check`, `tailwind-merge`, `tailwind-variants`, `tslib`, `tsx`, `turndown`, `typescript`, `typescript-eslint`, `winston`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Dexbooru/dexbooru-web.git
cd dexbooru-web
git checkout 8440e29a37de4e734aacd1a1b9323de1961b6a71
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
