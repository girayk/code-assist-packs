# marinoscar/appbase

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [marinoscar/appbase](https://github.com/marinoscar/appbase) |
| Commit | [`e872eb6`](https://github.com/marinoscar/appbase/tree/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,807 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 21,116 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 17,615 | The code follows the rule |
| Open | 100 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3,399 | The rule does not concern this place or the installed version |
| **Total** | **21,116** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [marinoscar__appbase.csv.gz](marinoscar__appbase.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 2 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 2 places</summary>

- [apps/api/src/common/interceptors/logging.interceptor.ts:10](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/common/interceptors/logging.interceptor.ts#L10)
- [apps/api/src/common/interceptors/transform.interceptor.ts:9](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/common/interceptors/transform.interceptor.ts#L9)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 95 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **100** | |

<details>
<summary>All 100 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/api/src/storage/config/storage-bucket-provision.service.ts:331](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-bucket-provision.service.ts#L331) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 2 | `AWS-S3-004` | [apps/api/src/storage/config/storage-connection-test.service.ts:267](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-connection-test.service.ts#L267) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 3 | `AWS-S3-004` | [apps/api/src/storage/config/storage-connection-test.service.ts:462](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-connection-test.service.ts#L462) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [apps/api/src/storage/config/storage-connection-test.service.ts:526](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-connection-test.service.ts#L526) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-004` | [apps/api/src/storage/config/storage-connection-test.service.ts:580](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-connection-test.service.ts#L580) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [apps/api/src/storage/config/storage-connection-test.service.ts:665](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-connection-test.service.ts#L665) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 7 | `AWS-S3-004` | [apps/api/src/storage/config/storage-connection-test.service.ts:688](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-connection-test.service.ts#L688) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 8 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:376](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L376) | Cannot verify @aws-sdk/client-s3#CreateMultipartUploadCommand Bucket |
| 9 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:420](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L420) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Bucket |
| 10 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:456](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L456) | Cannot verify @aws-sdk/client-s3#CompleteMultipartUploadCommand Bucket |
| 11 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:496](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L496) | Cannot verify @aws-sdk/client-s3#AbortMultipartUploadCommand Bucket |
| 12 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:523](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L523) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 13 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:559](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L559) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 14 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:608](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L608) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 15 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:633](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L633) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 16 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:659](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L659) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 17 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:696](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L696) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Bucket |
| 18 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:723](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L723) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 19 | `AWS-S3-004` | [apps/api/src/storage/purge/storage-purge.main.ts:194](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/purge/storage-purge.main.ts#L194) | Cannot verify @aws-sdk/client-s3#GetBucketVersioningCommand Bucket |
| 20 | `AWS-S3-004` | [apps/api/src/storage/purge/storage-purge.main.ts:216](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/purge/storage-purge.main.ts#L216) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 21 | `AWS-S3-004` | [apps/api/src/storage/purge/storage-purge.main.ts:227](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/purge/storage-purge.main.ts#L227) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 22 | `AWS-S3-004` | [apps/api/src/storage/purge/storage-purge.main.ts:255](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/purge/storage-purge.main.ts#L255) | Cannot verify @aws-sdk/client-s3#ListObjectVersionsCommand Bucket |
| 23 | `AWS-S3-004` | [apps/api/src/storage/purge/storage-purge.main.ts:280](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/purge/storage-purge.main.ts#L280) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 24 | `AWS-S3-005` | [apps/api/src/storage/config/storage-connection-test.service.ts:580](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-connection-test.service.ts#L580) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 25 | `AWS-S3-005` | [apps/api/src/storage/config/storage-connection-test.service.ts:665](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-connection-test.service.ts#L665) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 26 | `AWS-S3-005` | [apps/api/src/storage/config/storage-connection-test.service.ts:688](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-connection-test.service.ts#L688) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 27 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:376](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L376) | Cannot verify @aws-sdk/client-s3#CreateMultipartUploadCommand Key |
| 28 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:420](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L420) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Key |
| 29 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:456](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L456) | Cannot verify @aws-sdk/client-s3#CompleteMultipartUploadCommand Key |
| 30 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:496](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L496) | Cannot verify @aws-sdk/client-s3#AbortMultipartUploadCommand Key |
| 31 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:523](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L523) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 32 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:559](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L559) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 33 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:608](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L608) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 34 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:633](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L633) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 35 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:659](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L659) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 36 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:696](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L696) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Key |
| 37 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:723](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L723) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 38 | `AWS-S3-007` | [apps/api/src/storage/config/storage-bucket-provision.service.ts:195](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-bucket-provision.service.ts#L195) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 39 | `AWS-S3-007` | [apps/api/src/storage/config/storage-connection-test.service.ts:186](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-connection-test.service.ts#L186) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 40 | `AWS-S3-007` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:302](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L302) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 41 | `AWS-S3-007` | [apps/api/src/storage/purge/storage-purge.main.ts:140](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/purge/storage-purge.main.ts#L140) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 42 | `AWS-S3-008` | [apps/api/src/storage/config/storage-bucket-provision.service.ts:195](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-bucket-provision.service.ts#L195) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 43 | `AWS-S3-008` | [apps/api/src/storage/config/storage-connection-test.service.ts:186](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/config/storage-connection-test.service.ts#L186) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 44 | `AWS-S3-008` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:302](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L302) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 45 | `AWS-S3-008` | [apps/api/src/storage/purge/storage-purge.main.ts:140](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/storage/purge/storage-purge.main.ts#L140) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 46 | `OPENAI-002` | [apps/api/src/ai/providers/openai-compatible/openai-compatible-client.factory.ts:58](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/ai/providers/openai-compatible/openai-compatible-client.factory.ts#L58) | Unresolved argument of openai#OpenAI |
| 47 | `OPENAI-002` | [apps/api/src/ai/providers/openai/openai-client.factory.ts:87](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/ai/providers/openai/openai-client.factory.ts#L87) | Unresolved argument of openai#OpenAI |
| 48 | `OPENAI-003` | [apps/api/src/ai/providers/azure-openai/azure-openai-client.factory.ts:72](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/ai/providers/azure-openai/azure-openai-client.factory.ts#L72) | Cannot verify openai#AzureOpenAI httpAgent |
| 49 | `OPENAI-003` | [apps/api/src/ai/providers/openai-compatible/openai-compatible-client.factory.ts:58](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/ai/providers/openai-compatible/openai-compatible-client.factory.ts#L58) | Cannot verify openai#OpenAI httpAgent |
| 50 | `OPENAI-003` | [apps/api/src/ai/providers/openai/openai-client.factory.ts:87](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/ai/providers/openai/openai-client.factory.ts#L87) | Cannot verify openai#OpenAI httpAgent |
| 51 | `OPENAI-004` | [apps/api/src/ai/providers/azure-openai/azure-openai-client.factory.ts:72](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/ai/providers/azure-openai/azure-openai-client.factory.ts#L72) | Unresolved argument of openai#AzureOpenAI |
| 52 | `OPENAI-005` | [apps/api/src/ai/providers/azure-openai/azure-openai-client.factory.ts:72](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/ai/providers/azure-openai/azure-openai-client.factory.ts#L72) | Unresolved argument of openai#AzureOpenAI |
| 53 | `OPENAI-009` | [apps/api/src/ai/providers/openai/openai-audio.mapper.ts:130](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/ai/providers/openai/openai-audio.mapper.ts#L130) | A condition decides whether openai#toStreamingFile runs |
| 54 | `PG-011` | [apps/api/scripts/test-db-connection.js:77](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/scripts/test-db-connection.js#L77) | Cannot verify pg#Client sslnegotiation |
| 55 | `PG-011` | [apps/api/src/db-backup/pg-version.util.ts:255](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/db-backup/pg-version.util.ts#L255) | Cannot verify pg#Client sslnegotiation |
| 56 | `PG-011` | [apps/api/src/telemetry/connection/telemetry-connection-test.service.ts:163](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/telemetry/connection/telemetry-connection-test.service.ts#L163) | Cannot verify pg#Client sslnegotiation |
| 57 | `PG-014` | [apps/api/src/telemetry/connection/telemetry-connection-test.service.ts:163](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/telemetry/connection/telemetry-connection-test.service.ts#L163) | Cannot verify pg#Client ssl |
| 58 | `PINO-007` | [apps/api/src/common/logger/pino.config.ts:29](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/src/common/logger/pino.config.ts#L29) | Cannot verify pino#default transport.targets |
| 59 | `REACT-001` | [apps/web/src/components/datatable/desktop/columnAdapter.ts:137](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/components/datatable/desktop/columnAdapter.ts#L137) | A condition decides whether react#createElement runs |
| 60 | `REACT-007` | [apps/web/src/App.tsx:109](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/App.tsx#L109) | A condition decides whether react#lazy runs |
| 61 | `SUPERTEST-001` | [apps/api/test/ai/ai-admin.integration.spec.ts:255](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/ai/ai-admin.integration.spec.ts#L255) | Unresolved argument of supertest#default |
| 62 | `SUPERTEST-001` | [apps/api/test/ai/ai-admin.integration.spec.ts:261](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/ai/ai-admin.integration.spec.ts#L261) | Unresolved argument of supertest#default |
| 63 | `SUPERTEST-001` | [apps/api/test/ai/ai-admin.integration.spec.ts:267](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/ai/ai-admin.integration.spec.ts#L267) | Unresolved argument of supertest#default |
| 64 | `SUPERTEST-001` | [apps/api/test/ai/ai-kill-switch.integration.spec.ts:108](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/ai/ai-kill-switch.integration.spec.ts#L108) | Unresolved argument of supertest#default |
| 65 | `SUPERTEST-001` | [apps/api/test/ai/ai-kill-switch.integration.spec.ts:140](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/ai/ai-kill-switch.integration.spec.ts#L140) | Unresolved argument of supertest#default |
| 66 | `SUPERTEST-001` | [apps/api/test/ai/ai-rbac-matrix.integration.spec.ts:152](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/ai/ai-rbac-matrix.integration.spec.ts#L152) | Unresolved argument of supertest#default |
| 67 | `SUPERTEST-001` | [apps/api/test/ai/ai-rbac-matrix.integration.spec.ts:174](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/ai/ai-rbac-matrix.integration.spec.ts#L174) | Unresolved argument of supertest#default |
| 68 | `SUPERTEST-001` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:208](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/ai/ai-user-keys.integration.spec.ts#L208) | Unresolved argument of supertest#default |
| 69 | `SUPERTEST-001` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:215](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/ai/ai-user-keys.integration.spec.ts#L215) | Unresolved argument of supertest#default |
| 70 | `SUPERTEST-001` | [apps/api/test/broadcasts/broadcasts.integration.spec.ts:198](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/broadcasts/broadcasts.integration.spec.ts#L198) | Unresolved argument of supertest#default |
| 71 | `SUPERTEST-001` | [apps/api/test/broadcasts/broadcasts.integration.spec.ts:209](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/broadcasts/broadcasts.integration.spec.ts#L209) | Unresolved argument of supertest#default |
| 72 | `SUPERTEST-001` | [apps/api/test/broadcasts/broadcasts.integration.spec.ts:218](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/broadcasts/broadcasts.integration.spec.ts#L218) | Unresolved argument of supertest#default |
| 73 | `SUPERTEST-001` | [apps/api/test/db-backup/db-backup-admin.integration.spec.ts:904](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/db-backup/db-backup-admin.integration.spec.ts#L904) | Unresolved argument of supertest#default |
| 74 | `SUPERTEST-001` | [apps/api/test/jobs/job-admin.integration.spec.ts:209](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/jobs/job-admin.integration.spec.ts#L209) | Unresolved argument of supertest#default |
| 75 | `SUPERTEST-001` | [apps/api/test/jobs/job-admin.integration.spec.ts:217](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/jobs/job-admin.integration.spec.ts#L217) | Unresolved argument of supertest#default |
| 76 | `SUPERTEST-001` | [apps/api/test/nodes/node-data-plane.integration.spec.ts:184](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/nodes/node-data-plane.integration.spec.ts#L184) | Unresolved argument of supertest#default |
| 77 | `SUPERTEST-001` | [apps/api/test/nodes/node-data-plane.integration.spec.ts:190](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/nodes/node-data-plane.integration.spec.ts#L190) | Unresolved argument of supertest#default |
| 78 | `SUPERTEST-001` | [apps/api/test/nodes/nodes-admin.integration.spec.ts:165](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/nodes/nodes-admin.integration.spec.ts#L165) | Unresolved argument of supertest#default |
| 79 | `SUPERTEST-001` | [apps/api/test/nodes/nodes-admin.integration.spec.ts:171](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/nodes/nodes-admin.integration.spec.ts#L171) | Unresolved argument of supertest#default |
| 80 | `SUPERTEST-001` | [apps/api/test/nodes/nodes-admin.integration.spec.ts:179](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/nodes/nodes-admin.integration.spec.ts#L179) | Unresolved argument of supertest#default |
| 81 | `SUPERTEST-001` | [apps/api/test/nodes/nodes.integration.spec.ts:169](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/nodes/nodes.integration.spec.ts#L169) | Unresolved argument of supertest#default |
| 82 | `SUPERTEST-001` | [apps/api/test/nodes/nodes.integration.spec.ts:177](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/nodes/nodes.integration.spec.ts#L177) | Unresolved argument of supertest#default |
| 83 | `SUPERTEST-001` | [apps/api/test/settings/push-config.integration.spec.ts:168](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/settings/push-config.integration.spec.ts#L168) | Unresolved argument of supertest#default |
| 84 | `SUPERTEST-001` | [apps/api/test/settings/push-config.integration.spec.ts:187](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/settings/push-config.integration.spec.ts#L187) | Unresolved argument of supertest#default |
| 85 | `SUPERTEST-001` | [apps/api/test/settings/storage-config.integration.spec.ts:284](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/settings/storage-config.integration.spec.ts#L284) | Unresolved argument of supertest#default |
| 86 | `SUPERTEST-001` | [apps/api/test/settings/storage-config.integration.spec.ts:301](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/settings/storage-config.integration.spec.ts#L301) | Unresolved argument of supertest#default |
| 87 | `SUPERTEST-001` | [apps/api/test/storage/storage-rbac-matrix.integration.spec.ts:129](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/storage/storage-rbac-matrix.integration.spec.ts#L129) | Unresolved argument of supertest#default |
| 88 | `SUPERTEST-001` | [apps/api/test/storage/storage-rbac-matrix.integration.spec.ts:149](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/api/test/storage/storage-rbac-matrix.integration.spec.ts#L149) | Unresolved argument of supertest#default |
| 89 | `TLR-005` | [apps/web/src/\_\_tests\_\_/utils/test-utils.tsx:262](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/__tests__/utils/test-utils.tsx#L262) | Cannot verify @testing-library/react#render onUncaughtError |
| 90 | `TLR-006` | [apps/web/src/\_\_tests\_\_/utils/hook-utils.tsx:31](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/__tests__/utils/hook-utils.tsx#L31) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 91 | `TLR-007` | [apps/web/src/\_\_tests\_\_/utils/test-utils.tsx:262](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/__tests__/utils/test-utils.tsx#L262) | Cannot verify @testing-library/react#render legacyRoot |
| 92 | `TLR-008` | [apps/web/src/\_\_tests\_\_/utils/hook-utils.tsx:31](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/__tests__/utils/hook-utils.tsx#L31) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 93 | `TLR-014` | [apps/web/src/\_\_tests\_\_/utils/test-utils.tsx:262](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/__tests__/utils/test-utils.tsx#L262) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 94 | `TLR-015` | [apps/web/src/\_\_tests\_\_/utils/hook-utils.tsx:31](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/__tests__/utils/hook-utils.tsx#L31) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 95 | `TLUE-027` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.test.tsx:58](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/__tests__/pages/AiPlaygroundPage.test.tsx#L58) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 96 | `TLUE-027` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.wire.test.tsx:69](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/__tests__/pages/AiPlaygroundPage.wire.test.tsx#L69) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 97 | `TLUE-027` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.wire.test.tsx:89](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/__tests__/pages/AiPlaygroundPage.wire.test.tsx#L89) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 98 | `TLUE-028` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.test.tsx:58](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/__tests__/pages/AiPlaygroundPage.test.tsx#L58) | Unresolved argument of @testing-library/user-event#default.setup |
| 99 | `TLUE-028` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.wire.test.tsx:69](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/__tests__/pages/AiPlaygroundPage.wire.test.tsx#L69) | Unresolved argument of @testing-library/user-event#default.setup |
| 100 | `TLUE-028` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.wire.test.tsx:89](https://github.com/marinoscar/appbase/blob/e872eb69db4c6bd419e531a1d5b5b74cf1a80c82/apps/web/src/__tests__/pages/AiPlaygroundPage.wire.test.tsx#L89) | Unresolved argument of @testing-library/user-event#default.setup |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 6,800 | 28 | 0 |
| `@testing-library/user-event` | 14.6.4 | 0 | 4,312 | 6 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 3,444 | 6 | 530 |
| `zod` | 4.4.3 | 0 | 2,179 | 0 | 0 |
| `@nestjs/core` | 11.2.1 | 0 | 0 | 0 | 2,164 |
| `react` | 19.2.8 | 0 | 791 | 2 | 0 |
| `vitest` | 4.1.10, 4.1.11 | 0 | 0 | 0 | 547 |
| `@aws-sdk/client-s3` | 3.1112.0 | 0 | 3 | 45 | 23 |
| `@nestjs/testing` | 11.2.1 | 0 | 0 | 0 | 60 |
| `@prisma/client` | 7.9.1 | 0 | 45 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 19 | 4 | 6 |
| `@vitejs/plugin-react` | 6.0.5 | 0 | 13 | 0 | 6 |
| `@nestjs/schedule` | 6.1.3 | 0 | 0 | 0 | 14 |
| `@nestjs/jwt` | 11.0.2 | 0 | 0 | 0 | 13 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 9 |
| `@nestjs/event-emitter` | 3.1.0 | 0 | 0 | 0 | 9 |
| `openai` | 7.23.0 | 0 | 1 | 8 | 0 |
| `nodemailer` | 9.0.6 | 0 | 0 | 0 | 8 |
| `pino` | 10.3.1 | 0 | 4 | 1 | 3 |
| `@nestjs/passport` | 11.0.5 | 0 | 0 | 0 | 3 |
| `@anthropic-ai/sdk` | 0.128.0 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.2.8 | 0 | 2 | 0 | 0 |
| `rxjs` | 7.8.2 | 2 | 0 | 0 | 0 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 11.4.7 | 0 | 0 | 0 | 1 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.2.1 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 11.2.1 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 11.1.1 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **17,615** | **100** | **3,399** |

<details>
<summary>Results by rule (160 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 1 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 23 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 2 | 14 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 23 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 4 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 4 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 1 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 3 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 3 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 3 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 42 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 0 | 3 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 558 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 558 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 0 | 0 | 9 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 2 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 20 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 6 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 3 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 3 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 132 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 132 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 132 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 132 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 132 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 187 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 42 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 66 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 2 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 1 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 3 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 8 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 7 |
| [`NEST-SCHED-001`](https://github.com/nestjs/schedule/blob/3c29c582c4ce17a080d0e9451f64a91c4ccb7cc1/lib/scheduler.orchestrator.ts#L133-L165) | 0 | 0 | 0 | 14 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 6 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 54 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 2 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 3 | 0 |
| [`OPENAI-004`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/azure.ts#L115-L118) | 0 | 0 | 1 | 0 |
| [`OPENAI-005`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/azure.ts#L139-L140) | 0 | 0 | 1 | 0 |
| [`OPENAI-009`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L63-L70) | 0 | 0 | 1 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 2 | 3 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 1 | 4 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 0 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 1 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 2 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 6 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 6 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 6 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 6 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 6 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 6 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 6 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 5 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 9 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 40 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 139 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 105 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 490 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1,051 | 28 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3,559 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1,050 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 1,139 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 94 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 510 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 94 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 509 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 94 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 74 | 1 | 435 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 878 | 0 | 0 |
| [`TLR-010`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 622 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 58 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 94 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 509 | 1 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 7 | 0 | 0 |
| [`TLUE-005`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 7 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 7 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1,017 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 750 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 195 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 16 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 1 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 2 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 45 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 195 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 548 | 3 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 548 | 3 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 195 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 768 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 8 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 106 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 285 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 129 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 3 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 23 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 43 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 21 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 8 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 8 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 506 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 189 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 121 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1,283 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.128.0 (rules cover 1.x), `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.2.1 (rules cover 12.x), `@nestjs/event-emitter` 3.1.0 (rules cover 12.x), `@nestjs/jwt` 11.0.2 (rules cover 12.x), `@nestjs/passport` 11.0.5 (rules cover 12.x), `@nestjs/platform-fastify` 11.2.1 (rules cover 12.x), `@nestjs/schedule` 6.1.3 (rules cover 12.x), `@nestjs/swagger` 11.4.7 (rules cover 12.x), `@nestjs/terminus` 11.1.1 (rules cover 12.x), `@nestjs/testing` 11.2.1 (rules cover 12.x), `nodemailer` 9.0.6 (rules cover 10.x), `vitest` 4.1.10, 4.1.11 (rules cover 5.x).
- **No rule pack.** 79 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-sesv2`, `@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@codemirror/lang-sql`, `@emotion/react`, `@emotion/styled`, `@fastify/cookie`, `@fastify/multipart`, `@google/genai`, `@mui/icons-material`, `@mui/material`, `@mui/x-charts`, `@mui/x-data-grid`, `@nestjs/common`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/core`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/semantic-conventions`, `@playwright/test`, `@prisma/adapter-pg`, `@stoplight/spectral-cli`, `@testing-library/jest-dom`, `@types/jest`, `@types/node`, `@types/nodemailer`, `@types/passport-google-oauth20`, `@types/passport-jwt`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/web-push`, `@uiw/react-codemirror`, `@vitest/coverage-v8`, `@vitest/ui`, `axe-core`, `commander`, `dotenv`, `exceljs`, `hyparquet`, `hyparquet-writer`, `ink`, `ink-select-input`, `ink-spinner`, `ink-text-input`, `jest`, `jest-junit`, `jest-mock-extended`, `jsdom`, `msw`, `nestjs-zod`, `passport-custom`, `passport-google-oauth20`, `passport-jwt`, `pino-pretty`, `prisma`, `react-router-dom`, `reflect-metadata`, `ts-jest`, `ts-node`, `tsx`, `typescript`, `vite-plugin-pwa`, `vitest-axe`, `web-push`, `workbox-build`, `workbox-core`, `workbox-precaching`, `workbox-routing`, `workbox-window`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/marinoscar/appbase.git
cd appbase
git checkout e872eb69db4c6bd419e531a1d5b5b74cf1a80c82
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
