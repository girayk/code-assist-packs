# PelleNybe/Post-Pilot

The scan reported no problems. 35 of the 898 checks stayed open.

| | |
|---|---|
| Project | [PelleNybe/Post-Pilot](https://github.com/PelleNybe/Post-Pilot), "Open-source social media scheduling, analytics, and automation platform by Corax CoLAB" |
| Commit | [`506cc3c`](https://github.com/PelleNybe/Post-Pilot/tree/506cc3cf78cf885fb7dd23e640ed748e0ee307f3) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 723 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 898 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 68 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 795 | The rule does not concern this place or the installed version |
| **Total** | **898** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [PelleNybe__Post-Pilot.csv](PelleNybe__Post-Pilot.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 35 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [libraries/nestjs-libraries/src/upload/cloudflare.storage.ts:83](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/cloudflare.storage.ts#L83) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [libraries/nestjs-libraries/src/upload/cloudflare.storage.ts:95](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/cloudflare.storage.ts#L95) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:138](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L138) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:166](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L166) | Cannot verify @aws-sdk/client-s3#CreateMultipartUploadCommand Bucket |
| 5 | `AWS-S3-004` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:204](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L204) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Bucket |
| 6 | `AWS-S3-004` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:238](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L238) | Cannot verify @aws-sdk/client-s3#ListPartsCommand Bucket |
| 7 | `AWS-S3-004` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:259](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L259) | Cannot verify @aws-sdk/client-s3#CompleteMultipartUploadCommand Bucket |
| 8 | `AWS-S3-004` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:293](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L293) | Cannot verify @aws-sdk/client-s3#AbortMultipartUploadCommand Bucket |
| 9 | `AWS-S3-004` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:321](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L321) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Bucket |
| 10 | `AWS-S3-005` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:138](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L138) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 11 | `AWS-S3-005` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:204](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L204) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Key |
| 12 | `AWS-S3-005` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:238](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L238) | Cannot verify @aws-sdk/client-s3#ListPartsCommand Key |
| 13 | `AWS-S3-005` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:259](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L259) | Cannot verify @aws-sdk/client-s3#CompleteMultipartUploadCommand Key |
| 14 | `AWS-S3-005` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:293](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L293) | Cannot verify @aws-sdk/client-s3#AbortMultipartUploadCommand Key |
| 15 | `AWS-S3-005` | [libraries/nestjs-libraries/src/upload/r2.uploader.ts:321](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/upload/r2.uploader.ts#L321) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Key |
| 16 | `AXIOS-005` | [libraries/helpers/src/utils/read.or.fetch.ts:9](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/helpers/src/utils/read.or.fetch.ts#L9) | Cannot verify axios#default baseUrl, withXsrfToken |
| 17 | `AXIOS-005` | [libraries/nestjs-libraries/src/integrations/social/youtube.provider.ts:345](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/integrations/social/youtube.provider.ts#L345) | Cannot verify axios#default baseUrl, withXsrfToken |
| 18 | `AXIOS-006` | [libraries/nestjs-libraries/src/integrations/social/pinterest.provider.ts:215](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/integrations/social/pinterest.provider.ts#L215) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 19 | `AXIOS-008` | [libraries/helpers/src/utils/read.or.fetch.ts:9](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/helpers/src/utils/read.or.fetch.ts#L9) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 20 | `AXIOS-008` | [libraries/nestjs-libraries/src/integrations/social/youtube.provider.ts:345](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/integrations/social/youtube.provider.ts#L345) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 21 | `AXIOS-009` | [libraries/nestjs-libraries/src/integrations/social/pinterest.provider.ts:215](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/integrations/social/pinterest.provider.ts#L215) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 22 | `AXIOS-011` | [libraries/helpers/src/utils/read.or.fetch.ts:9](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/helpers/src/utils/read.or.fetch.ts#L9) | Cannot verify axios#default validateStatus |
| 23 | `AXIOS-011` | [libraries/nestjs-libraries/src/integrations/social/youtube.provider.ts:345](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/integrations/social/youtube.provider.ts#L345) | Cannot verify axios#default validateStatus |
| 24 | `AXIOS-012` | [libraries/nestjs-libraries/src/integrations/social/pinterest.provider.ts:215](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/integrations/social/pinterest.provider.ts#L215) | Cannot verify axios#default.get validateStatus |
| 25 | `JWT-002` | [libraries/helpers/src/auth/auth.service.ts:43](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/helpers/src/auth/auth.service.ts#L43) | Unresolved condition argument of jsonwebtoken#sign |
| 26 | `JWT-003` | [libraries/helpers/src/auth/auth.service.ts:49](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/helpers/src/auth/auth.service.ts#L49) | Unresolved argument of jsonwebtoken#verify |
| 27 | `JWT-006` | [libraries/helpers/src/auth/auth.service.ts:43](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/helpers/src/auth/auth.service.ts#L43) | Cannot verify jsonwebtoken#sign expiresInSeconds |
| 28 | `JWT-007` | [libraries/helpers/src/auth/auth.service.ts:43](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/helpers/src/auth/auth.service.ts#L43) | Cannot verify jsonwebtoken#sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 29 | `JWT-008` | [libraries/helpers/src/auth/auth.service.ts:43](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/helpers/src/auth/auth.service.ts#L43) | Cannot verify jsonwebtoken#sign algorithm |
| 30 | `JWT-011` | [libraries/helpers/src/auth/auth.service.ts:43](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/helpers/src/auth/auth.service.ts#L43) | Cannot verify jsonwebtoken#sign noTimestamp |
| 31 | `JWT-012` | [libraries/helpers/src/auth/auth.service.ts:43](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/helpers/src/auth/auth.service.ts#L43) | Cannot verify jsonwebtoken#sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 32 | `JWT-015` | [libraries/helpers/src/auth/auth.service.ts:43](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/helpers/src/auth/auth.service.ts#L43) | Cannot verify jsonwebtoken#sign header |
| 33 | `NEXT-IMAGE-001` | [libraries/react-shared-libraries/src/helpers/image.with.fallback.tsx:19](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/react-shared-libraries/src/helpers/image.with.fallback.tsx#L19) | Cannot verify next/image#default width, height |
| 34 | `NODEMAILER-009` | [libraries/nestjs-libraries/src/emails/node.mailer.provider.ts:4](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/emails/node.mailer.provider.ts#L4) | Cannot verify nodemailer#default.createTransport secure |
| 35 | `RESEND-004` | [libraries/nestjs-libraries/src/emails/resend.provider.ts:5](https://github.com/PelleNybe/Post-Pilot/blob/506cc3cf78cf885fb7dd23e640ed748e0ee307f3/libraries/nestjs-libraries/src/emails/resend.provider.ts#L5) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.29 | 0 | 0 | 1 | 638 |
| `axios` | 1.21.1 | 0 | 38 | 9 | 14 |
| `react` | 18.3.1 | 0 | 0 | 0 | 61 |
| `@aws-sdk/client-s3` | 3.1179.0 | 0 | 6 | 15 | 4 |
| `stripe` | 20.4.0 | 0 | 0 | 0 | 24 |
| `jsonwebtoken` | 9.0.3 | 0 | 7 | 8 | 2 |
| `openai` | 6.27.0 | 0 | 0 | 0 | 15 |
| `ioredis` | 5.10.0 | 0 | 0 | 0 | 13 |
| `nodemailer` | 10.6.3 | 0 | 5 | 1 | 4 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 7 |
| `i18next` | 27.2.11 | 0 | 4 | 0 | 0 |
| `resend` | 6.41.0 | 0 | 3 | 1 | 0 |
| `@nestjs/core` | 11.2.9 | 0 | 0 | 0 | 3 |
| `vite` | 6.4.6 | 0 | 0 | 0 | 3 |
| `@nestjs/swagger` | 11.4.8 | 0 | 0 | 0 | 2 |
| `react-i18next` | 17.1.13 | 0 | 0 | 0 | 2 |
| `@nestjs/throttler` | 6.8.0 | 0 | 1 | 0 | 0 |
| `@prisma/client` | 6.5.0 | 0 | 0 | 0 | 1 |
| `@testing-library/react` | 15.0.6 | 0 | 0 | 0 | 1 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 1 | 0 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 1 | 0 | 0 |
| `redis` | 4.7.1 | 0 | 0 | 0 | 1 |
| `zustand` | 5.1.0 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 11.2.9 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 6.1.3 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 11.2.9 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **68** | **35** | **795** |

<details>
<summary>Results by rule (106 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 9 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 3 | 6 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 2 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 2 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 2 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 13 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 2 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 6 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 6 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 2 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 6 | 1 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 5 | 0 | 1 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 6 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 6 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 1 | 0 | 0 |
| [`I18NEXT-009`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L666-L687) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 2 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 2 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 2 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 0 | 1 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 319 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 319 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 12 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 2 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 2 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 16 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 6 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 35 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 1 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 12 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 3 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 1 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/core` 11.2.9 (rules cover 12.x), `@nestjs/microservices` 11.2.9 (rules cover 12.x), `@nestjs/schedule` 6.1.3 (rules cover 12.x), `@nestjs/swagger` 11.4.8 (rules cover 12.x), `@nestjs/testing` 11.2.9 (rules cover 12.x), `@prisma/client` 6.5.0 (rules cover 7.x), `@testing-library/react` 15.0.6 (rules cover 16.x), `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `ioredis` 5.10.0 (rules cover 6.x), `openai` 6.27.0 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-i18next` 17.1.13 (rules cover 18.x), `redis` 4.7.1 (rules cover 6.x), `stripe` 20.4.0 (rules cover 23.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 6.4.6 (rules cover 8.x).
- **No matching code.** The rules for `rxjs`, `yup` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `zod`, so their rules did not run.
- **No rule pack.** 233 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ag-ui/mastra`, `@ai-sdk/openai`, `@atproto/api`, `@aws-sdk/s3-request-presigner`, `@babel/plugin-proposal-decorators`, `@babel/plugin-syntax-decorators`, `@babel/plugin-transform-class-properties`, `@babel/preset-env`, `@babel/preset-typescript`, `@casl/ability`, `@copilotkit/react-core`, `@copilotkit/react-textarea`, `@copilotkit/react-ui`, `@copilotkit/runtime`, `@crxjs/vite-plugin`, `@dub/analytics`, `@eslint/eslintrc`, `@hookform/resolvers`, `@langchain/core`, `@langchain/langgraph`, `@langchain/openai`, `@mantine/core`, `@mantine/dates`, `@mantine/hooks`, `@mantine/modals`, `@mastra/core`, `@mastra/memory`, `@mastra/pg`, `@modelcontextprotocol/sdk`, `@nest-lab/throttler-storage-redis`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@neynar/nodejs-sdk`, `@neynar/react`, `@pigment-css/react`, `@pmmmwh/react-refresh-webpack-plugin`, `@sentry/nestjs`, `@sentry/nextjs`, `@sentry/profiling-node`, `@sentry/react`, `@solana/wallet-adapter-react`, `@solana/wallet-adapter-react-ui`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@svgr/webpack`, `@swc-node/register`, `@swc/cli`, `@swc/core`, `@swc/helpers`, `@sweetalert2/theme-dark`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@temporalio/activity`, `@temporalio/client`, `@temporalio/common`, `@temporalio/worker`, `@temporalio/workflow`, `@tiptap/extension-bold`, `@tiptap/extension-document`, `@tiptap/extension-heading`, `@tiptap/extension-history`, `@tiptap/extension-link`, `@tiptap/extension-list`, `@tiptap/extension-mention`, `@tiptap/extension-paragraph`, `@tiptap/extension-text`, `@tiptap/extension-underline`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/suggestion`, `@types/bcrypt`, `@types/cache-manager-redis-store`, `@types/chrome`, `@types/compression`, `@types/concat-stream`, `@types/cookie-parser`, `@types/facebook-nodejs-business-sdk`, `@types/jest`, `@types/jsonwebtoken`, `@types/lodash`, `@types/md5`, `@types/mime`, `@types/mime-types`, `@types/multer`, `@types/node`, `@types/node-telegram-bot-api`, `@types/nodemailer`, `@types/parse5`, `@types/react`, `@types/react-dom`, `@types/react-dropzone`, `@types/remove-markdown`, `@types/sha256`, `@types/striptags`, `@types/uuid`, `@types/webextension-polyfill`, `@types/yargs`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@uidotdev/usehooks`, `@uiw/react-md-editor`, `@uppy/aws-s3`, `@uppy/compressor`, `@uppy/core`, `@uppy/dashboard`, `@uppy/drag-drop`, `@uppy/file-input`, `@uppy/progress-bar`, `@uppy/react`, `@uppy/status-bar`, `@uppy/transloadit`, `@uppy/xhr-upload`, `@vercel/analytics`, `accept-language`, `array-move`, `async-mutex`, `autoprefixer`, `babel-jest`, `bcrypt`, `bottleneck`, `bs58`, `bufferutil`, `canvas`, `chart.js`, `class-transformer`, `class-validator`, `class-validator-jsonschema`, `clsx`, `compression`, `concat-stream`, `copy-to-clipboard`, `cross-env`, `crypto-hash`, `dayjs`, `dompurify`, `dotenv`, `dotenv-cli`, `emoji-picker-react`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `evp_bytestokey`, `facebook-nodejs-business-sdk`, `fast-xml-parser`, `fs-extra`, `google-auth-library`, `googleapis`, `hot-reload-extension-vite`, `i18n-iso-countries`, `i18next-browser-languagedetector`, `i18next-resources-to-backend`, `image-to-pdf`, `jest`, `jest-environment-jsdom`, `jest-environment-node`, `jest-junit`, `jest-mock-extended`, `jsdom`, `json-to-graphql-query`, `lodash`, `mastra`, `md5`, `mime`, `mime-types`, `music-metadata`, `nestjs-command`, `nestjs-real-ip`, `nestjs-temporal-core`, `next-plausible`, `node-fetch`, `node-telegram-bot-api`, `nodemon`, `nostr-tools`, `p-limit`, `parse5`, `polotno`, `postcss`, `posthog-js`, `prettier`, `prisma`, `react-colorful`, `react-country-flag`, `react-dnd`, `react-dnd-html5-backend`, `react-dropzone`, `react-hotkeys-hook`, `react-loading`, `react-refresh`, `react-sortablejs`, `react-tag-autocomplete`, `react-tooltip`, `react-use-cookie`, `react-use-keypress`, `reflect-metadata`, `remove-markdown`, `rss-parser`, `sass`, `sha256`, `sharp`, `simple-statistics`, `slugify`, `striptags`, `subtitle`, `sweetalert2`, `swr`, `tailwind-scrollbar`, `tailwindcss-rtl`, `timezones-list`, `tippy.js`, `tldts`, `transloadit`, `ts-jest`, `ts-node`, `tslib`, `tsup`, `tweetnacl`, `twitter-api-v2`, `twitter-text`, `typescript`, `use-debounce`, `utf-8-validate`, `uuid`, `viem`, `vite-tsconfig-paths`, `webextension-polyfill`, `ws`, `yargs`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/PelleNybe/Post-Pilot.git
cd Post-Pilot
git checkout 506cc3cf78cf885fb7dd23e640ed748e0ee307f3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
