# EvolvingAgentsLabs/evolving-agents

The scan reported no problems. 62 of the 172 checks stayed open.

| | |
|---|---|
| Project | [EvolvingAgentsLabs/evolving-agents](https://github.com/EvolvingAgentsLabs/evolving-agents) |
| Commit | [`d7b822a`](https://github.com/EvolvingAgentsLabs/evolving-agents/tree/d7b822aec9551d72f8efe6909f91316925e73dca) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,280 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 172 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 105 | The code follows the rule |
| Open | 62 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **172** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EvolvingAgentsLabs__evolving-agents.csv](EvolvingAgentsLabs__evolving-agents.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 42 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 20 | It is added in a way that the source does not show completely. |
| **Total** | **62** | |

<details>
<summary>All 62 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [ai-os/ai-base/scripts/aws-build-sandbox-image.ts:48](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/scripts/aws-build-sandbox-image.ts#L48) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 2 | `AWS-S3-004` | [ai-os/ai-base/scripts/aws-build-sandbox-image.ts:51](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/scripts/aws-build-sandbox-image.ts#L51) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 3 | `AWS-S3-004` | [ai-os/ai-base/scripts/aws-build-sandbox-image.ts:58](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/scripts/aws-build-sandbox-image.ts#L58) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [ai-os/ai-base/scripts/aws-litestream-smoke.ts:103](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/scripts/aws-litestream-smoke.ts#L103) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 5 | `AWS-S3-004` | [ai-os/ai-base/scripts/aws-litestream-smoke.ts:107](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/scripts/aws-litestream-smoke.ts#L107) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 6 | `AWS-S3-004` | [ai-os/ai-base/src/deploy/aws-deploy-provider.ts:279](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/deploy/aws-deploy-provider.ts#L279) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 7 | `AWS-S3-004` | [ai-os/ai-base/src/deploy/aws-deploy-provider.ts:287](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/deploy/aws-deploy-provider.ts#L287) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 8 | `AWS-S3-004` | [ai-os/ai-base/src/files/durable-byte-store.ts:142](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/files/durable-byte-store.ts#L142) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 9 | `AWS-S3-004` | [ai-os/ai-base/src/files/durable-byte-store.ts:150](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/files/durable-byte-store.ts#L150) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 10 | `AWS-S3-004` | [ai-os/ai-base/src/files/durable-byte-store.ts:164](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/files/durable-byte-store.ts#L164) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 11 | `AWS-S3-004` | [ai-os/ai-base/src/persistence/blob-transfer.ts:214](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L214) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 12 | `AWS-S3-004` | [ai-os/ai-base/src/persistence/blob-transfer.ts:218](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L218) | Cannot verify @aws-sdk/client-s3#CreateMultipartUploadCommand Bucket |
| 13 | `AWS-S3-004` | [ai-os/ai-base/src/persistence/blob-transfer.ts:226](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L226) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Bucket |
| 14 | `AWS-S3-004` | [ai-os/ai-base/src/persistence/blob-transfer.ts:245](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L245) | A condition decides whether @aws-sdk/client-s3#CompleteMultipartUploadCommand runs |
| 15 | `AWS-S3-004` | [ai-os/ai-base/src/persistence/blob-transfer.ts:256](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L256) | A condition decides whether @aws-sdk/client-s3#AbortMultipartUploadCommand runs |
| 16 | `AWS-S3-004` | [ai-os/ai-base/src/persistence/blob-transfer.ts:269](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L269) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 17 | `AWS-S3-004` | [ai-os/ai-base/src/persistence/blob-transfer.ts:280](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L280) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 18 | `AWS-S3-004` | [ai-os/ai-base/src/persistence/blob-transfer.ts:294](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L294) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 19 | `AWS-S3-004` | [ai-os/ai-base/src/persistence/blob-transfer.ts:303](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L303) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 20 | `AWS-S3-004` | [ai-os/ai-base/src/persistence/blob-transfer.ts:312](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L312) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 21 | `AWS-S3-004` | [ai-os/ai-base/src/sandbox/aws-sandbox.ts:184](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/sandbox/aws-sandbox.ts#L184) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 22 | `AWS-S3-004` | [ai-os/ai-base/src/sandbox/aws-sandbox.ts:190](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/sandbox/aws-sandbox.ts#L190) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 23 | `AWS-S3-004` | [ai-os/ai-base/src/sandbox/aws-sandbox.ts:460](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/sandbox/aws-sandbox.ts#L460) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 24 | `AWS-S3-005` | [ai-os/ai-base/src/files/durable-byte-store.ts:142](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/files/durable-byte-store.ts#L142) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 25 | `AWS-S3-005` | [ai-os/ai-base/src/files/durable-byte-store.ts:150](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/files/durable-byte-store.ts#L150) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 26 | `AWS-S3-005` | [ai-os/ai-base/src/files/durable-byte-store.ts:164](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/files/durable-byte-store.ts#L164) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 27 | `AWS-S3-005` | [ai-os/ai-base/src/persistence/blob-transfer.ts:214](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L214) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 28 | `AWS-S3-005` | [ai-os/ai-base/src/persistence/blob-transfer.ts:218](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L218) | Cannot verify @aws-sdk/client-s3#CreateMultipartUploadCommand Key |
| 29 | `AWS-S3-005` | [ai-os/ai-base/src/persistence/blob-transfer.ts:226](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L226) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Key |
| 30 | `AWS-S3-005` | [ai-os/ai-base/src/persistence/blob-transfer.ts:245](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L245) | A condition decides whether @aws-sdk/client-s3#CompleteMultipartUploadCommand runs |
| 31 | `AWS-S3-005` | [ai-os/ai-base/src/persistence/blob-transfer.ts:256](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L256) | A condition decides whether @aws-sdk/client-s3#AbortMultipartUploadCommand runs |
| 32 | `AWS-S3-005` | [ai-os/ai-base/src/persistence/blob-transfer.ts:269](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L269) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 33 | `AWS-S3-005` | [ai-os/ai-base/src/persistence/blob-transfer.ts:280](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L280) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 34 | `AWS-S3-005` | [ai-os/ai-base/src/persistence/blob-transfer.ts:294](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L294) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 35 | `AWS-S3-005` | [ai-os/ai-base/src/persistence/blob-transfer.ts:312](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/blob-transfer.ts#L312) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 36 | `AWS-S3-005` | [ai-os/ai-base/src/sandbox/aws-sandbox.ts:460](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/sandbox/aws-sandbox.ts#L460) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 37 | `AWS-S3-007` | [ai-os/ai-base/src/deploy/aws-deploy-provider.ts:134](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/deploy/aws-deploy-provider.ts#L134) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 38 | `AWS-S3-007` | [ai-os/ai-base/src/persistence/s3.ts:9](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/s3.ts#L9) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 39 | `AWS-S3-007` | [ai-os/ai-base/src/sandbox/aws-sandbox.ts:110](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/sandbox/aws-sandbox.ts#L110) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 40 | `AWS-S3-008` | [ai-os/ai-base/src/deploy/aws-deploy-provider.ts:134](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/deploy/aws-deploy-provider.ts#L134) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 41 | `AWS-S3-008` | [ai-os/ai-base/src/persistence/s3.ts:9](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/persistence/s3.ts#L9) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 42 | `AWS-S3-008` | [ai-os/ai-base/src/sandbox/aws-sandbox.ts:110](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/sandbox/aws-sandbox.ts#L110) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 43 | `DATEFNS-010` | [ai-os/ai-base/plugins/web-ui/src/cron-format.ts:82](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/plugins/web-ui/src/cron-format.ts#L82) | A condition decides whether date-fns#addDays runs |
| 44 | `DATEFNS-010` | [ai-os/ai-base/plugins/web-ui/src/cron-format.ts:92](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/plugins/web-ui/src/cron-format.ts#L92) | Unresolved argument of date-fns#addDays |
| 45 | `FASTIFY-004` | [ai-os/ai-base/src/api/server.ts:404](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/api/server.ts#L404) | Cannot verify fastify#default handler |
| 46 | `FASTIFY-008` | [ai-os/ai-base/src/api/server.ts:355](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/api/server.ts#L355) | Cannot verify fastify#default parseAs |
| 47 | `FASTIFY-009` | [ai-os/ai-base/src/api/server.ts:404](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/api/server.ts#L404) | Cannot verify fastify#default errorHandler |
| 48 | `FASTIFY-013` | [ai-os/ai-base/src/api/server.ts:404](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/api/server.ts#L404) | Cannot verify fastify#default handlerTimeout |
| 49 | `FASTIFY-014` | [ai-os/ai-base/src/api/server.ts:404](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/api/server.ts#L404) | Cannot verify fastify#default handlerTimeout |
| 50 | `FASTIFY-015` | [ai-os/ai-base/src/api/server.ts:404](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/api/server.ts#L404) | Cannot verify fastify#default bodyLimit |
| 51 | `FASTIFY-016` | [ai-os/ai-base/src/api/server.ts:404](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/api/server.ts#L404) | Cannot verify fastify#default bodyLimit |
| 52 | `FASTIFY-020` | [ai-os/ai-base/src/api/server.ts:404](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/api/server.ts#L404) | Cannot verify fastify#default method |
| 53 | `FASTIFY-023` | [ai-os/ai-base/src/api/server.ts:404](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/api/server.ts#L404) | Cannot verify fastify#default version |
| 54 | `JOSE-003` | [ai-os/ai-base/src/auth/signed-token.ts:13](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/auth/signed-token.ts#L13) | Unresolved argument of jose#CompactSign |
| 55 | `JOSE-005` | [ai-os/ai-base/src/connectors/oauth.ts:162](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/connectors/oauth.ts#L162) | A condition decides whether jose#decodeJwt runs |
| 56 | `JOSE-006` | [ai-os/ai-base/plugins/auth/test/flow.test.ts:88](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/plugins/auth/test/flow.test.ts#L88) | Cannot verify jose#createLocalJWKSet keys |
| 57 | `JOSE-007` | [ai-os/ai-base/plugins/portal/src/oidc.ts:99](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/plugins/portal/src/oidc.ts#L99) | A condition decides whether jose#createRemoteJWKSet runs |
| 58 | `JOSE-007` | [ai-os/ai-base/plugins/portal/src/oidc.ts:103](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/plugins/portal/src/oidc.ts#L103) | A condition decides whether jose#createRemoteJWKSet runs |
| 59 | `JOSE-009` | [ai-os/ai-base/plugins/portal/src/oidc.ts:99](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/plugins/portal/src/oidc.ts#L99) | A condition decides whether jose#createRemoteJWKSet runs |
| 60 | `JOSE-009` | [ai-os/ai-base/plugins/portal/src/oidc.ts:103](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/plugins/portal/src/oidc.ts#L103) | A condition decides whether jose#createRemoteJWKSet runs |
| 61 | `JOSE-011` | [ai-os/ai-base/plugins/auth/src/tokens.ts:83](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/plugins/auth/src/tokens.ts#L83) | Unresolved argument of jose#SignJWT |
| 62 | `PGBOSS-007` | [ai-os/ai-base/src/cron/job-queue.ts:73](https://github.com/EvolvingAgentsLabs/evolving-agents/blob/d7b822aec9551d72f8efe6909f91316925e73dca/ai-os/ai-base/src/cron/job-queue.ts#L73) | Unresolved argument of pg-boss#PgBoss |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@aws-sdk/client-s3` | 3.1096.0 | 0 | 13 | 42 | 2 |
| `zod` | 4.4.3, 4.6.7 | 0 | 47 | 0 | 0 |
| `jose` | 6.2.4 | 0 | 18 | 8 | 1 |
| `fastify` | 5.10.0 | 0 | 4 | 9 | 1 |
| `ai` | 7.0.164 | 0 | 11 | 0 | 0 |
| `pg-boss` | 12.26.3 | 0 | 9 | 1 | 0 |
| `pg` | 8.22.0, 8.23.0 | 0 | 3 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 2 | 0 |
| `vite` | 7.3.6 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **105** | **62** | **5** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 1 | 0 | 0 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 3 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 4 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 3 | 0 | 0 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 23 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 5 | 13 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 5 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 2 | 3 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 3 | 2 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 2 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-004`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L224-L226) | 0 | 0 | 1 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 0 | 1 | 0 |
| [`FASTIFY-009`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L228-L230) | 0 | 0 | 1 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 1 | 0 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 1 | 0 | 0 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 0 | 1 |
| [`FASTIFY-020`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L667-L670) | 0 | 0 | 1 | 0 |
| [`FASTIFY-023`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L285-L294) | 0 | 0 | 1 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 1 | 0 | 0 |
| [`JOSE-003`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46) | 0 | 0 | 1 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 1 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 1 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 2 | 0 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 1 | 0 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 2 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 4 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 7 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 5 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 3 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 2 | 0 | 0 |
| [`PGBOSS-003`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) | 0 | 2 | 0 | 0 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 1 | 0 | 0 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 1 | 1 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 2 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 10 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 32 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.3.6 (rules cover 8.x).
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/google`, `@ai-sdk/openai-compatible`, `@ai-sdk/sandbox-vercel`, `@anthropic-ai/claude-agent-sdk`, `@anthropic-ai/tokenizer`, `@aws-crypto/sha256-js`, `@aws-sdk/client-secrets-manager`, `@aws-sdk/client-sts`, `@aws-sdk/credential-provider-node`, `@date-fns/tz`, `@earendil-works/pi-agent-core`, `@earendil-works/pi-ai`, `@earendil-works/pi-coding-agent`, `@earendil-works/pi-web-ui`, `@eslint/js`, `@fly/sprites`, `@mariozechner/mini-lit`, `@modelcontextprotocol/sdk`, `@openai/codex`, `@opencode-ai/plugin`, `@opencode-ai/sdk`, `@slack/bolt`, `@slack/socket-mode`, `@slack/web-api`, `@smithy/signature-v4`, `@types/jsdom`, `@types/node`, `@types/pg`, `@types/tar-stream`, `@vercel/sandbox`, `croner`, `dockview-core`, `dompurify`, `emoji-datasource`, `eslint`, `eve`, `globals`, `jsdom`, `jszip`, `katex`, `knip`, `lit`, `lru-cache`, `lucide`, `marked`, `opencode-ai`, `oxlint`, `prettier`, `tar-stream`, `typebox`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EvolvingAgentsLabs/evolving-agents.git
cd evolving-agents
git checkout d7b822aec9551d72f8efe6909f91316925e73dca
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
