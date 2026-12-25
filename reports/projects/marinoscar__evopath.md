# marinoscar/evopath

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [marinoscar/evopath](https://github.com/marinoscar/evopath) |
| Commit | [`2996c6d`](https://github.com/marinoscar/evopath/tree/2996c6d5651ee0d5655027ff8c382bd0a322e366) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,366 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 35,831 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 29,838 | The code follows the rule |
| Open | 300 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5,691 | The rule does not concern this place or the installed version |
| **Total** | **35,831** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [marinoscar__evopath.csv.gz](marinoscar__evopath.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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

- [apps/api/src/common/interceptors/logging.interceptor.ts:10](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/common/interceptors/logging.interceptor.ts#L10)
- [apps/api/src/common/interceptors/transform.interceptor.ts:9](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/common/interceptors/transform.interceptor.ts#L9)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 295 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **300** | |

<details>
<summary>All 300 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/api/src/storage/config/storage-bucket-provision.service.ts:331](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-bucket-provision.service.ts#L331) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 2 | `AWS-S3-004` | [apps/api/src/storage/config/storage-connection-test.service.ts:267](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-connection-test.service.ts#L267) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 3 | `AWS-S3-004` | [apps/api/src/storage/config/storage-connection-test.service.ts:462](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-connection-test.service.ts#L462) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [apps/api/src/storage/config/storage-connection-test.service.ts:526](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-connection-test.service.ts#L526) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-004` | [apps/api/src/storage/config/storage-connection-test.service.ts:580](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-connection-test.service.ts#L580) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [apps/api/src/storage/config/storage-connection-test.service.ts:665](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-connection-test.service.ts#L665) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 7 | `AWS-S3-004` | [apps/api/src/storage/config/storage-connection-test.service.ts:688](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-connection-test.service.ts#L688) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 8 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:376](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L376) | Cannot verify @aws-sdk/client-s3#CreateMultipartUploadCommand Bucket |
| 9 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:420](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L420) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Bucket |
| 10 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:456](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L456) | Cannot verify @aws-sdk/client-s3#CompleteMultipartUploadCommand Bucket |
| 11 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:496](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L496) | Cannot verify @aws-sdk/client-s3#AbortMultipartUploadCommand Bucket |
| 12 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:523](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L523) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 13 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:559](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L559) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 14 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:608](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L608) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 15 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:633](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L633) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 16 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:659](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L659) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 17 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:696](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L696) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Bucket |
| 18 | `AWS-S3-004` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:723](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L723) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 19 | `AWS-S3-004` | [apps/api/src/storage/purge/storage-purge.main.ts:194](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/purge/storage-purge.main.ts#L194) | Cannot verify @aws-sdk/client-s3#GetBucketVersioningCommand Bucket |
| 20 | `AWS-S3-004` | [apps/api/src/storage/purge/storage-purge.main.ts:216](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/purge/storage-purge.main.ts#L216) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 21 | `AWS-S3-004` | [apps/api/src/storage/purge/storage-purge.main.ts:227](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/purge/storage-purge.main.ts#L227) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 22 | `AWS-S3-004` | [apps/api/src/storage/purge/storage-purge.main.ts:255](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/purge/storage-purge.main.ts#L255) | Cannot verify @aws-sdk/client-s3#ListObjectVersionsCommand Bucket |
| 23 | `AWS-S3-004` | [apps/api/src/storage/purge/storage-purge.main.ts:280](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/purge/storage-purge.main.ts#L280) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 24 | `AWS-S3-005` | [apps/api/src/storage/config/storage-connection-test.service.ts:580](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-connection-test.service.ts#L580) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 25 | `AWS-S3-005` | [apps/api/src/storage/config/storage-connection-test.service.ts:665](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-connection-test.service.ts#L665) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 26 | `AWS-S3-005` | [apps/api/src/storage/config/storage-connection-test.service.ts:688](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-connection-test.service.ts#L688) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 27 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:376](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L376) | Cannot verify @aws-sdk/client-s3#CreateMultipartUploadCommand Key |
| 28 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:420](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L420) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Key |
| 29 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:456](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L456) | Cannot verify @aws-sdk/client-s3#CompleteMultipartUploadCommand Key |
| 30 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:496](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L496) | Cannot verify @aws-sdk/client-s3#AbortMultipartUploadCommand Key |
| 31 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:523](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L523) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 32 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:559](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L559) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 33 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:608](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L608) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 34 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:633](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L633) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 35 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:659](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L659) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 36 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:696](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L696) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Key |
| 37 | `AWS-S3-005` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:723](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L723) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 38 | `AWS-S3-007` | [apps/api/src/storage/config/storage-bucket-provision.service.ts:195](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-bucket-provision.service.ts#L195) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 39 | `AWS-S3-007` | [apps/api/src/storage/config/storage-connection-test.service.ts:186](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-connection-test.service.ts#L186) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 40 | `AWS-S3-007` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:302](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L302) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 41 | `AWS-S3-007` | [apps/api/src/storage/purge/storage-purge.main.ts:140](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/purge/storage-purge.main.ts#L140) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 42 | `AWS-S3-008` | [apps/api/src/storage/config/storage-bucket-provision.service.ts:195](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-bucket-provision.service.ts#L195) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 43 | `AWS-S3-008` | [apps/api/src/storage/config/storage-connection-test.service.ts:186](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/config/storage-connection-test.service.ts#L186) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 44 | `AWS-S3-008` | [apps/api/src/storage/providers/s3/s3-storage.provider.ts:302](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/providers/s3/s3-storage.provider.ts#L302) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 45 | `AWS-S3-008` | [apps/api/src/storage/purge/storage-purge.main.ts:140](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/storage/purge/storage-purge.main.ts#L140) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 46 | `OPENAI-002` | [apps/api/src/ai/providers/openai-compatible/openai-compatible-client.factory.ts:58](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/ai/providers/openai-compatible/openai-compatible-client.factory.ts#L58) | Unresolved argument of openai#OpenAI |
| 47 | `OPENAI-002` | [apps/api/src/ai/providers/openai/openai-client.factory.ts:87](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/ai/providers/openai/openai-client.factory.ts#L87) | Unresolved argument of openai#OpenAI |
| 48 | `OPENAI-003` | [apps/api/src/ai/providers/azure-openai/azure-openai-client.factory.ts:72](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/ai/providers/azure-openai/azure-openai-client.factory.ts#L72) | Cannot verify openai#AzureOpenAI httpAgent |
| 49 | `OPENAI-003` | [apps/api/src/ai/providers/openai-compatible/openai-compatible-client.factory.ts:58](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/ai/providers/openai-compatible/openai-compatible-client.factory.ts#L58) | Cannot verify openai#OpenAI httpAgent |
| 50 | `OPENAI-003` | [apps/api/src/ai/providers/openai/openai-client.factory.ts:87](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/ai/providers/openai/openai-client.factory.ts#L87) | Cannot verify openai#OpenAI httpAgent |
| 51 | `OPENAI-004` | [apps/api/src/ai/providers/azure-openai/azure-openai-client.factory.ts:72](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/ai/providers/azure-openai/azure-openai-client.factory.ts#L72) | Unresolved argument of openai#AzureOpenAI |
| 52 | `OPENAI-005` | [apps/api/src/ai/providers/azure-openai/azure-openai-client.factory.ts:72](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/ai/providers/azure-openai/azure-openai-client.factory.ts#L72) | Unresolved argument of openai#AzureOpenAI |
| 53 | `OPENAI-009` | [apps/api/src/ai/providers/openai/openai-audio.mapper.ts:130](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/ai/providers/openai/openai-audio.mapper.ts#L130) | A condition decides whether openai#toStreamingFile runs |
| 54 | `PG-011` | [apps/api/scripts/test-db-connection.js:77](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/scripts/test-db-connection.js#L77) | Cannot verify pg#Client sslnegotiation |
| 55 | `PG-011` | [apps/api/src/db-backup/pg-version.util.ts:255](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/db-backup/pg-version.util.ts#L255) | Cannot verify pg#Client sslnegotiation |
| 56 | `PINO-007` | [apps/api/src/common/logger/pino.config.ts:29](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/common/logger/pino.config.ts#L29) | Cannot verify pino#default transport.targets |
| 57 | `REACT-001` | [apps/web/src/components/datatable/desktop/columnAdapter.ts:137](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/components/datatable/desktop/columnAdapter.ts#L137) | A condition decides whether react#createElement runs |
| 58 | `REACT-005` | [apps/web/src/hooks/useOnboarding.ts:235](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/hooks/useOnboarding.ts#L235) | Unresolved argument of react#useContext |
| 59 | `REACT-007` | [apps/web/src/App.tsx:189](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/App.tsx#L189) | A condition decides whether react#lazy runs |
| 60 | `SUPERTEST-001` | [apps/api/test/activity/goals.integration.spec.ts:190](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/activity/goals.integration.spec.ts#L190) | Unresolved argument of supertest#default |
| 61 | `SUPERTEST-001` | [apps/api/test/activity/goals.integration.spec.ts:197](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/activity/goals.integration.spec.ts#L197) | Unresolved argument of supertest#default |
| 62 | `SUPERTEST-001` | [apps/api/test/activity/goals.integration.spec.ts:589](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/activity/goals.integration.spec.ts#L589) | Unresolved argument of supertest#default |
| 63 | `SUPERTEST-001` | [apps/api/test/ai/ai-admin.integration.spec.ts:255](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L255) | Unresolved argument of supertest#default |
| 64 | `SUPERTEST-001` | [apps/api/test/ai/ai-admin.integration.spec.ts:261](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L261) | Unresolved argument of supertest#default |
| 65 | `SUPERTEST-001` | [apps/api/test/ai/ai-admin.integration.spec.ts:267](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L267) | Unresolved argument of supertest#default |
| 66 | `SUPERTEST-001` | [apps/api/test/ai/ai-kill-switch.integration.spec.ts:129](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-kill-switch.integration.spec.ts#L129) | Unresolved argument of supertest#default |
| 67 | `SUPERTEST-001` | [apps/api/test/ai/ai-kill-switch.integration.spec.ts:161](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-kill-switch.integration.spec.ts#L161) | Unresolved argument of supertest#default |
| 68 | `SUPERTEST-001` | [apps/api/test/ai/ai-rbac-matrix.integration.spec.ts:225](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-rbac-matrix.integration.spec.ts#L225) | Unresolved argument of supertest#default |
| 69 | `SUPERTEST-001` | [apps/api/test/ai/ai-rbac-matrix.integration.spec.ts:247](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-rbac-matrix.integration.spec.ts#L247) | Unresolved argument of supertest#default |
| 70 | `SUPERTEST-001` | [apps/api/test/ai/ai-training-runs.integration.spec.ts:162](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-training-runs.integration.spec.ts#L162) | Unresolved argument of supertest#default |
| 71 | `SUPERTEST-001` | [apps/api/test/ai/ai-training-runs.integration.spec.ts:163](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-training-runs.integration.spec.ts#L163) | Unresolved argument of supertest#default |
| 72 | `SUPERTEST-001` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:208](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-user-keys.integration.spec.ts#L208) | Unresolved argument of supertest#default |
| 73 | `SUPERTEST-001` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:215](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-user-keys.integration.spec.ts#L215) | Unresolved argument of supertest#default |
| 74 | `SUPERTEST-001` | [apps/api/test/ai/training-adaptation.integration.spec.ts:183](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/training-adaptation.integration.spec.ts#L183) | Unresolved argument of supertest#default |
| 75 | `SUPERTEST-001` | [apps/api/test/ai/training-adaptation.integration.spec.ts:184](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/training-adaptation.integration.spec.ts#L184) | Unresolved argument of supertest#default |
| 76 | `SUPERTEST-001` | [apps/api/test/ai/training-adaptation.integration.spec.ts:247](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/training-adaptation.integration.spec.ts#L247) | Unresolved argument of supertest#default |
| 77 | `SUPERTEST-001` | [apps/api/test/ai/training-adaptation.integration.spec.ts:249](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/training-adaptation.integration.spec.ts#L249) | Unresolved argument of supertest#default |
| 78 | `SUPERTEST-001` | [apps/api/test/broadcasts/broadcasts.integration.spec.ts:199](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/broadcasts/broadcasts.integration.spec.ts#L199) | Unresolved argument of supertest#default |
| 79 | `SUPERTEST-001` | [apps/api/test/broadcasts/broadcasts.integration.spec.ts:210](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/broadcasts/broadcasts.integration.spec.ts#L210) | Unresolved argument of supertest#default |
| 80 | `SUPERTEST-001` | [apps/api/test/broadcasts/broadcasts.integration.spec.ts:219](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/broadcasts/broadcasts.integration.spec.ts#L219) | Unresolved argument of supertest#default |
| 81 | `SUPERTEST-001` | [apps/api/test/coach/coach-settings.integration.spec.ts:278](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/coach-settings.integration.spec.ts#L278) | Unresolved argument of supertest#default |
| 82 | `SUPERTEST-001` | [apps/api/test/coach/coach-settings.integration.spec.ts:281](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/coach-settings.integration.spec.ts#L281) | Unresolved argument of supertest#default |
| 83 | `SUPERTEST-001` | [apps/api/test/coach/coach-settings.integration.spec.ts:293](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/coach-settings.integration.spec.ts#L293) | Unresolved argument of supertest#default |
| 84 | `SUPERTEST-001` | [apps/api/test/coach/progress-photos.integration.spec.ts:155](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/progress-photos.integration.spec.ts#L155) | Unresolved argument of supertest#default |
| 85 | `SUPERTEST-001` | [apps/api/test/coach/progress-photos.integration.spec.ts:163](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/progress-photos.integration.spec.ts#L163) | Unresolved argument of supertest#default |
| 86 | `SUPERTEST-001` | [apps/api/test/db-backup/db-backup-admin.integration.spec.ts:904](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/db-backup/db-backup-admin.integration.spec.ts#L904) | Unresolved argument of supertest#default |
| 87 | `SUPERTEST-001` | [apps/api/test/exercises/exercises.integration.spec.ts:165](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/exercises/exercises.integration.spec.ts#L165) | Unresolved argument of supertest#default |
| 88 | `SUPERTEST-001` | [apps/api/test/exercises/exercises.integration.spec.ts:172](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/exercises/exercises.integration.spec.ts#L172) | Unresolved argument of supertest#default |
| 89 | `SUPERTEST-001` | [apps/api/test/gyms/gyms.integration.spec.ts:193](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/gyms/gyms.integration.spec.ts#L193) | Unresolved argument of supertest#default |
| 90 | `SUPERTEST-001` | [apps/api/test/gyms/gyms.integration.spec.ts:200](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/gyms/gyms.integration.spec.ts#L200) | Unresolved argument of supertest#default |
| 91 | `SUPERTEST-001` | [apps/api/test/gyms/gyms.integration.spec.ts:728](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/gyms/gyms.integration.spec.ts#L728) | Unresolved argument of supertest#default |
| 92 | `SUPERTEST-001` | [apps/api/test/gyms/gyms.integration.spec.ts:812](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/gyms/gyms.integration.spec.ts#L812) | Unresolved argument of supertest#default |
| 93 | `SUPERTEST-001` | [apps/api/test/health-data/check-ins.integration.spec.ts:162](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/check-ins.integration.spec.ts#L162) | Unresolved argument of supertest#default |
| 94 | `SUPERTEST-001` | [apps/api/test/health-data/check-ins.integration.spec.ts:169](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/check-ins.integration.spec.ts#L169) | Unresolved argument of supertest#default |
| 95 | `SUPERTEST-001` | [apps/api/test/health-data/health-documents-api.integration.spec.ts:141](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-documents-api.integration.spec.ts#L141) | Unresolved argument of supertest#default |
| 96 | `SUPERTEST-001` | [apps/api/test/health-data/health-documents-api.integration.spec.ts:148](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-documents-api.integration.spec.ts#L148) | Unresolved argument of supertest#default |
| 97 | `SUPERTEST-001` | [apps/api/test/health-data/health-documents-api.integration.spec.ts:168](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-documents-api.integration.spec.ts#L168) | Unresolved argument of supertest#default |
| 98 | `SUPERTEST-001` | [apps/api/test/health-data/health-documents-api.integration.spec.ts:267](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-documents-api.integration.spec.ts#L267) | Unresolved argument of supertest#default |
| 99 | `SUPERTEST-001` | [apps/api/test/health-data/health-documents-api.integration.spec.ts:280](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-documents-api.integration.spec.ts#L280) | Unresolved argument of supertest#default |
| 100 | `SUPERTEST-001` | [apps/api/test/health-data/health-export.integration.spec.ts:119](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-export.integration.spec.ts#L119) | Unresolved argument of supertest#default |
| 101 | `SUPERTEST-001` | [apps/api/test/health-data/health-export.integration.spec.ts:127](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-export.integration.spec.ts#L127) | Unresolved argument of supertest#default |
| 102 | `SUPERTEST-001` | [apps/api/test/health-data/measurements-photo.integration.spec.ts:114](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/measurements-photo.integration.spec.ts#L114) | Unresolved argument of supertest#default |
| 103 | `SUPERTEST-001` | [apps/api/test/health-data/measurements.integration.spec.ts:163](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/measurements.integration.spec.ts#L163) | Unresolved argument of supertest#default |
| 104 | `SUPERTEST-001` | [apps/api/test/health-data/measurements.integration.spec.ts:170](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/measurements.integration.spec.ts#L170) | Unresolved argument of supertest#default |
| 105 | `SUPERTEST-001` | [apps/api/test/health-sync/health-sync.integration.spec.ts:162](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-sync/health-sync.integration.spec.ts#L162) | Unresolved argument of supertest#default |
| 106 | `SUPERTEST-001` | [apps/api/test/health-sync/health-sync.integration.spec.ts:169](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-sync/health-sync.integration.spec.ts#L169) | Unresolved argument of supertest#default |
| 107 | `SUPERTEST-001` | [apps/api/test/intake/intakes.integration.spec.ts:179](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/intake/intakes.integration.spec.ts#L179) | Unresolved argument of supertest#default |
| 108 | `SUPERTEST-001` | [apps/api/test/intake/intakes.integration.spec.ts:216](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/intake/intakes.integration.spec.ts#L216) | Unresolved argument of supertest#default |
| 109 | `SUPERTEST-001` | [apps/api/test/jobs/job-admin.integration.spec.ts:209](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/jobs/job-admin.integration.spec.ts#L209) | Unresolved argument of supertest#default |
| 110 | `SUPERTEST-001` | [apps/api/test/jobs/job-admin.integration.spec.ts:217](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/jobs/job-admin.integration.spec.ts#L217) | Unresolved argument of supertest#default |
| 111 | `SUPERTEST-001` | [apps/api/test/memory/memory.integration.spec.ts:156](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/memory/memory.integration.spec.ts#L156) | Unresolved argument of supertest#default |
| 112 | `SUPERTEST-001` | [apps/api/test/memory/memory.integration.spec.ts:162](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/memory/memory.integration.spec.ts#L162) | Unresolved argument of supertest#default |
| 113 | `SUPERTEST-001` | [apps/api/test/memory/memory.integration.spec.ts:170](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/memory/memory.integration.spec.ts#L170) | Unresolved argument of supertest#default |
| 114 | `SUPERTEST-001` | [apps/api/test/nodes/node-data-plane.integration.spec.ts:184](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/nodes/node-data-plane.integration.spec.ts#L184) | Unresolved argument of supertest#default |
| 115 | `SUPERTEST-001` | [apps/api/test/nodes/node-data-plane.integration.spec.ts:190](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/nodes/node-data-plane.integration.spec.ts#L190) | Unresolved argument of supertest#default |
| 116 | `SUPERTEST-001` | [apps/api/test/nodes/nodes-admin.integration.spec.ts:165](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/nodes/nodes-admin.integration.spec.ts#L165) | Unresolved argument of supertest#default |
| 117 | `SUPERTEST-001` | [apps/api/test/nodes/nodes-admin.integration.spec.ts:171](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/nodes/nodes-admin.integration.spec.ts#L171) | Unresolved argument of supertest#default |
| 118 | `SUPERTEST-001` | [apps/api/test/nodes/nodes-admin.integration.spec.ts:179](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/nodes/nodes-admin.integration.spec.ts#L179) | Unresolved argument of supertest#default |
| 119 | `SUPERTEST-001` | [apps/api/test/nodes/nodes.integration.spec.ts:169](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/nodes/nodes.integration.spec.ts#L169) | Unresolved argument of supertest#default |
| 120 | `SUPERTEST-001` | [apps/api/test/nodes/nodes.integration.spec.ts:177](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/nodes/nodes.integration.spec.ts#L177) | Unresolved argument of supertest#default |
| 121 | `SUPERTEST-001` | [apps/api/test/programs/programs.integration.spec.ts:157](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/programs/programs.integration.spec.ts#L157) | Unresolved argument of supertest#default |
| 122 | `SUPERTEST-001` | [apps/api/test/programs/programs.integration.spec.ts:164](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/programs/programs.integration.spec.ts#L164) | Unresolved argument of supertest#default |
| 123 | `SUPERTEST-001` | [apps/api/test/programs/programs.integration.spec.ts:179](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/programs/programs.integration.spec.ts#L179) | Unresolved argument of supertest#default |
| 124 | `SUPERTEST-001` | [apps/api/test/programs/training-today.integration.spec.ts:152](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/programs/training-today.integration.spec.ts#L152) | Unresolved argument of supertest#default |
| 125 | `SUPERTEST-001` | [apps/api/test/programs/training-today.integration.spec.ts:159](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/programs/training-today.integration.spec.ts#L159) | Unresolved argument of supertest#default |
| 126 | `SUPERTEST-001` | [apps/api/test/programs/training-today.integration.spec.ts:173](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/programs/training-today.integration.spec.ts#L173) | Unresolved argument of supertest#default |
| 127 | `SUPERTEST-001` | [apps/api/test/settings/push-config.integration.spec.ts:168](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/push-config.integration.spec.ts#L168) | Unresolved argument of supertest#default |
| 128 | `SUPERTEST-001` | [apps/api/test/settings/push-config.integration.spec.ts:187](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/push-config.integration.spec.ts#L187) | Unresolved argument of supertest#default |
| 129 | `SUPERTEST-001` | [apps/api/test/settings/storage-config.integration.spec.ts:284](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L284) | Unresolved argument of supertest#default |
| 130 | `SUPERTEST-001` | [apps/api/test/settings/storage-config.integration.spec.ts:301](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L301) | Unresolved argument of supertest#default |
| 131 | `SUPERTEST-001` | [apps/api/test/storage/storage-rbac-matrix.integration.spec.ts:129](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/storage/storage-rbac-matrix.integration.spec.ts#L129) | Unresolved argument of supertest#default |
| 132 | `SUPERTEST-001` | [apps/api/test/storage/storage-rbac-matrix.integration.spec.ts:149](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/storage/storage-rbac-matrix.integration.spec.ts#L149) | Unresolved argument of supertest#default |
| 133 | `SUPERTEST-001` | [apps/api/test/workouts/workouts.integration.spec.ts:197](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/workouts/workouts.integration.spec.ts#L197) | Unresolved argument of supertest#default |
| 134 | `SUPERTEST-001` | [apps/api/test/workouts/workouts.integration.spec.ts:204](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/workouts/workouts.integration.spec.ts#L204) | Unresolved argument of supertest#default |
| 135 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:386](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L386) | Unresolved argument of supertest#default |
| 136 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:413](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L413) | Unresolved argument of supertest#default |
| 137 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:435](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L435) | Unresolved argument of supertest#default |
| 138 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:489](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L489) | Unresolved argument of supertest#default |
| 139 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:502](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L502) | Unresolved argument of supertest#default |
| 140 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:515](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L515) | Unresolved argument of supertest#default |
| 141 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:526](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L526) | Unresolved argument of supertest#default |
| 142 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:540](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L540) | Unresolved argument of supertest#default |
| 143 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:552](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L552) | Unresolved argument of supertest#default |
| 144 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:569](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L569) | Unresolved argument of supertest#default |
| 145 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:601](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L601) | Unresolved argument of supertest#default |
| 146 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:606](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L606) | Unresolved argument of supertest#default |
| 147 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:622](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L622) | Unresolved argument of supertest#default |
| 148 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:637](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L637) | Unresolved argument of supertest#default |
| 149 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:652](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L652) | Unresolved argument of supertest#default |
| 150 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:676](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L676) | Unresolved argument of supertest#default |
| 151 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:686](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L686) | Unresolved argument of supertest#default |
| 152 | `SUPERTEST-007` | [apps/api/test/ai/ai-admin.integration.spec.ts:728](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-admin.integration.spec.ts#L728) | Unresolved argument of supertest#default |
| 153 | `SUPERTEST-007` | [apps/api/test/ai/ai-assignments.integration.spec.ts:126](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-assignments.integration.spec.ts#L126) | Unresolved argument of supertest#default |
| 154 | `SUPERTEST-007` | [apps/api/test/ai/ai-assignments.integration.spec.ts:151](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-assignments.integration.spec.ts#L151) | Unresolved argument of supertest#default |
| 155 | `SUPERTEST-007` | [apps/api/test/ai/ai-assignments.integration.spec.ts:164](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-assignments.integration.spec.ts#L164) | Unresolved argument of supertest#default |
| 156 | `SUPERTEST-007` | [apps/api/test/ai/ai-assignments.integration.spec.ts:170](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-assignments.integration.spec.ts#L170) | Unresolved argument of supertest#default |
| 157 | `SUPERTEST-007` | [apps/api/test/ai/ai-assignments.integration.spec.ts:175](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-assignments.integration.spec.ts#L175) | Unresolved argument of supertest#default |
| 158 | `SUPERTEST-007` | [apps/api/test/ai/ai-public-config.integration.spec.ts:270](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-public-config.integration.spec.ts#L270) | Unresolved argument of supertest#default |
| 159 | `SUPERTEST-007` | [apps/api/test/ai/ai-secret-egress.integration.spec.ts:658](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-secret-egress.integration.spec.ts#L658) | Unresolved argument of supertest#default |
| 160 | `SUPERTEST-007` | [apps/api/test/ai/ai-secret-egress.integration.spec.ts:1015](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-secret-egress.integration.spec.ts#L1015) | Unresolved argument of supertest#default |
| 161 | `SUPERTEST-007` | [apps/api/test/ai/ai-secret-egress.integration.spec.ts:1068](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-secret-egress.integration.spec.ts#L1068) | Unresolved argument of supertest#default |
| 162 | `SUPERTEST-007` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:291](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-user-keys.integration.spec.ts#L291) | Unresolved argument of supertest#default |
| 163 | `SUPERTEST-007` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:323](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-user-keys.integration.spec.ts#L323) | Unresolved argument of supertest#default |
| 164 | `SUPERTEST-007` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:337](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-user-keys.integration.spec.ts#L337) | Unresolved argument of supertest#default |
| 165 | `SUPERTEST-007` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:349](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-user-keys.integration.spec.ts#L349) | Unresolved argument of supertest#default |
| 166 | `SUPERTEST-007` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:360](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-user-keys.integration.spec.ts#L360) | Unresolved argument of supertest#default |
| 167 | `SUPERTEST-007` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:382](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-user-keys.integration.spec.ts#L382) | Unresolved argument of supertest#default |
| 168 | `SUPERTEST-007` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:395](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-user-keys.integration.spec.ts#L395) | Unresolved argument of supertest#default |
| 169 | `SUPERTEST-007` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:440](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/ai-user-keys.integration.spec.ts#L440) | Unresolved argument of supertest#default |
| 170 | `SUPERTEST-007` | [apps/api/test/ai/health-summary.integration.spec.ts:75](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/health-summary.integration.spec.ts#L75) | Unresolved argument of supertest#default |
| 171 | `SUPERTEST-007` | [apps/api/test/ai/health-summary.integration.spec.ts:90](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/health-summary.integration.spec.ts#L90) | Unresolved argument of supertest#default |
| 172 | `SUPERTEST-007` | [apps/api/test/ai/health-summary.integration.spec.ts:115](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/ai/health-summary.integration.spec.ts#L115) | Unresolved argument of supertest#default |
| 173 | `SUPERTEST-007` | [apps/api/test/android-app/android-app.integration.spec.ts:101](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/android-app/android-app.integration.spec.ts#L101) | Unresolved argument of supertest#default |
| 174 | `SUPERTEST-007` | [apps/api/test/android-app/android-app.integration.spec.ts:107](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/android-app/android-app.integration.spec.ts#L107) | Unresolved argument of supertest#default |
| 175 | `SUPERTEST-007` | [apps/api/test/android-app/android-app.integration.spec.ts:171](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/android-app/android-app.integration.spec.ts#L171) | Unresolved argument of supertest#default |
| 176 | `SUPERTEST-007` | [apps/api/test/android-app/android-app.integration.spec.ts:215](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/android-app/android-app.integration.spec.ts#L215) | Unresolved argument of supertest#default |
| 177 | `SUPERTEST-007` | [apps/api/test/coach/coach-admin-settings.integration.spec.ts:49](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/coach-admin-settings.integration.spec.ts#L49) | Unresolved argument of supertest#default |
| 178 | `SUPERTEST-007` | [apps/api/test/coach/coach-admin-settings.integration.spec.ts:70](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/coach-admin-settings.integration.spec.ts#L70) | Unresolved argument of supertest#default |
| 179 | `SUPERTEST-007` | [apps/api/test/coach/coach-admin-settings.integration.spec.ts:73](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/coach-admin-settings.integration.spec.ts#L73) | Unresolved argument of supertest#default |
| 180 | `SUPERTEST-007` | [apps/api/test/coach/coach-admin-settings.integration.spec.ts:81](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/coach-admin-settings.integration.spec.ts#L81) | Unresolved argument of supertest#default |
| 181 | `SUPERTEST-007` | [apps/api/test/coach/coach-admin-settings.integration.spec.ts:86](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/coach-admin-settings.integration.spec.ts#L86) | Unresolved argument of supertest#default |
| 182 | `SUPERTEST-007` | [apps/api/test/coach/coach-admin-settings.integration.spec.ts:88](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/coach-admin-settings.integration.spec.ts#L88) | Unresolved argument of supertest#default |
| 183 | `SUPERTEST-007` | [apps/api/test/coach/coach-profanity-unlock.spec.ts:144](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/coach-profanity-unlock.spec.ts#L144) | Unresolved argument of supertest#default |
| 184 | `SUPERTEST-007` | [apps/api/test/coach/coach-settings.integration.spec.ts:27](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/coach/coach-settings.integration.spec.ts#L27) | Unresolved argument of supertest#default |
| 185 | `SUPERTEST-007` | [apps/api/test/db-backup/db-backup-admin.integration.spec.ts:562](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/db-backup/db-backup-admin.integration.spec.ts#L562) | Unresolved argument of supertest#default |
| 186 | `SUPERTEST-007` | [apps/api/test/db-backup/db-backup-admin.integration.spec.ts:577](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/db-backup/db-backup-admin.integration.spec.ts#L577) | Unresolved argument of supertest#default |
| 187 | `SUPERTEST-007` | [apps/api/test/db-backup/db-backup-admin.integration.spec.ts:599](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/db-backup/db-backup-admin.integration.spec.ts#L599) | Unresolved argument of supertest#default |
| 188 | `SUPERTEST-007` | [apps/api/test/db-backup/db-backup-admin.integration.spec.ts:620](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/db-backup/db-backup-admin.integration.spec.ts#L620) | Unresolved argument of supertest#default |
| 189 | `SUPERTEST-007` | [apps/api/test/gyms/gyms.integration.spec.ts:552](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/gyms/gyms.integration.spec.ts#L552) | Unresolved argument of supertest#default |
| 190 | `SUPERTEST-007` | [apps/api/test/gyms/gyms.integration.spec.ts:566](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/gyms/gyms.integration.spec.ts#L566) | Unresolved argument of supertest#default |
| 191 | `SUPERTEST-007` | [apps/api/test/gyms/gyms.integration.spec.ts:574](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/gyms/gyms.integration.spec.ts#L574) | Unresolved argument of supertest#default |
| 192 | `SUPERTEST-007` | [apps/api/test/gyms/gyms.integration.spec.ts:585](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/gyms/gyms.integration.spec.ts#L585) | Unresolved argument of supertest#default |
| 193 | `SUPERTEST-007` | [apps/api/test/gyms/gyms.integration.spec.ts:612](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/gyms/gyms.integration.spec.ts#L612) | Unresolved argument of supertest#default |
| 194 | `SUPERTEST-007` | [apps/api/test/gyms/gyms.integration.spec.ts:626](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/gyms/gyms.integration.spec.ts#L626) | Unresolved argument of supertest#default |
| 195 | `SUPERTEST-007` | [apps/api/test/gyms/gyms.integration.spec.ts:676](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/gyms/gyms.integration.spec.ts#L676) | Unresolved argument of supertest#default |
| 196 | `SUPERTEST-007` | [apps/api/test/gyms/gyms.integration.spec.ts:681](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/gyms/gyms.integration.spec.ts#L681) | Unresolved argument of supertest#default |
| 197 | `SUPERTEST-007` | [apps/api/test/health-data/check-ins.integration.spec.ts:189](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/check-ins.integration.spec.ts#L189) | Unresolved argument of supertest#default |
| 198 | `SUPERTEST-007` | [apps/api/test/health-data/check-ins.integration.spec.ts:339](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/check-ins.integration.spec.ts#L339) | Unresolved argument of supertest#default |
| 199 | `SUPERTEST-007` | [apps/api/test/health-data/check-ins.integration.spec.ts:361](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/check-ins.integration.spec.ts#L361) | Unresolved argument of supertest#default |
| 200 | `SUPERTEST-007` | [apps/api/test/health-data/check-ins.integration.spec.ts:373](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/check-ins.integration.spec.ts#L373) | Unresolved argument of supertest#default |
| 201 | `SUPERTEST-007` | [apps/api/test/health-data/check-ins.integration.spec.ts:394](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/check-ins.integration.spec.ts#L394) | Unresolved argument of supertest#default |
| 202 | `SUPERTEST-007` | [apps/api/test/health-data/check-ins.integration.spec.ts:408](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/check-ins.integration.spec.ts#L408) | Unresolved argument of supertest#default |
| 203 | `SUPERTEST-007` | [apps/api/test/health-data/check-ins.integration.spec.ts:429](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/check-ins.integration.spec.ts#L429) | Unresolved argument of supertest#default |
| 204 | `SUPERTEST-007` | [apps/api/test/health-data/check-ins.integration.spec.ts:443](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/check-ins.integration.spec.ts#L443) | Unresolved argument of supertest#default |
| 205 | `SUPERTEST-007` | [apps/api/test/health-data/check-ins.integration.spec.ts:529](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/check-ins.integration.spec.ts#L529) | Unresolved argument of supertest#default |
| 206 | `SUPERTEST-007` | [apps/api/test/health-data/health-profile.integration.spec.ts:170](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-profile.integration.spec.ts#L170) | Unresolved argument of supertest#default |
| 207 | `SUPERTEST-007` | [apps/api/test/health-data/health-profile.integration.spec.ts:177](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-profile.integration.spec.ts#L177) | Unresolved argument of supertest#default |
| 208 | `SUPERTEST-007` | [apps/api/test/health-data/health-profile.integration.spec.ts:196](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-profile.integration.spec.ts#L196) | Unresolved argument of supertest#default |
| 209 | `SUPERTEST-007` | [apps/api/test/health-data/health-profile.integration.spec.ts:230](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-profile.integration.spec.ts#L230) | Unresolved argument of supertest#default |
| 210 | `SUPERTEST-007` | [apps/api/test/health-data/health-profile.integration.spec.ts:252](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-profile.integration.spec.ts#L252) | Unresolved argument of supertest#default |
| 211 | `SUPERTEST-007` | [apps/api/test/health-data/health-profile.integration.spec.ts:267](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-profile.integration.spec.ts#L267) | Unresolved argument of supertest#default |
| 212 | `SUPERTEST-007` | [apps/api/test/health-data/health-profile.integration.spec.ts:278](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-profile.integration.spec.ts#L278) | Unresolved argument of supertest#default |
| 213 | `SUPERTEST-007` | [apps/api/test/health-data/health-profile.integration.spec.ts:292](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-profile.integration.spec.ts#L292) | Unresolved argument of supertest#default |
| 214 | `SUPERTEST-007` | [apps/api/test/health-data/health-profile.integration.spec.ts:321](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-profile.integration.spec.ts#L321) | Unresolved argument of supertest#default |
| 215 | `SUPERTEST-007` | [apps/api/test/health-data/health-profile.integration.spec.ts:336](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-profile.integration.spec.ts#L336) | Unresolved argument of supertest#default |
| 216 | `SUPERTEST-007` | [apps/api/test/health-data/health-profile.integration.spec.ts:351](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/health-data/health-profile.integration.spec.ts#L351) | Unresolved argument of supertest#default |
| 217 | `SUPERTEST-007` | [apps/api/test/maintenance/maintenance.integration.spec.ts:411](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/maintenance/maintenance.integration.spec.ts#L411) | Unresolved argument of supertest#default |
| 218 | `SUPERTEST-007` | [apps/api/test/maintenance/maintenance.integration.spec.ts:416](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/maintenance/maintenance.integration.spec.ts#L416) | Unresolved argument of supertest#default |
| 219 | `SUPERTEST-007` | [apps/api/test/maintenance/maintenance.integration.spec.ts:426](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/maintenance/maintenance.integration.spec.ts#L426) | Unresolved argument of supertest#default |
| 220 | `SUPERTEST-007` | [apps/api/test/maintenance/maintenance.integration.spec.ts:436](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/maintenance/maintenance.integration.spec.ts#L436) | Unresolved argument of supertest#default |
| 221 | `SUPERTEST-007` | [apps/api/test/maintenance/maintenance.integration.spec.ts:471](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/maintenance/maintenance.integration.spec.ts#L471) | Unresolved argument of supertest#default |
| 222 | `SUPERTEST-007` | [apps/api/test/maintenance/maintenance.integration.spec.ts:503](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/maintenance/maintenance.integration.spec.ts#L503) | Unresolved argument of supertest#default |
| 223 | `SUPERTEST-007` | [apps/api/test/programs/programs.integration.spec.ts:243](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/programs/programs.integration.spec.ts#L243) | Unresolved argument of supertest#default |
| 224 | `SUPERTEST-007` | [apps/api/test/programs/programs.integration.spec.ts:257](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/programs/programs.integration.spec.ts#L257) | Unresolved argument of supertest#default |
| 225 | `SUPERTEST-007` | [apps/api/test/programs/programs.integration.spec.ts:280](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/programs/programs.integration.spec.ts#L280) | Unresolved argument of supertest#default |
| 226 | `SUPERTEST-007` | [apps/api/test/programs/programs.integration.spec.ts:295](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/programs/programs.integration.spec.ts#L295) | Unresolved argument of supertest#default |
| 227 | `SUPERTEST-007` | [apps/api/test/settings/email-settings.integration.spec.ts:256](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/email-settings.integration.spec.ts#L256) | Unresolved argument of supertest#default |
| 228 | `SUPERTEST-007` | [apps/api/test/settings/email-settings.integration.spec.ts:265](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/email-settings.integration.spec.ts#L265) | Unresolved argument of supertest#default |
| 229 | `SUPERTEST-007` | [apps/api/test/settings/email-settings.integration.spec.ts:276](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/email-settings.integration.spec.ts#L276) | Unresolved argument of supertest#default |
| 230 | `SUPERTEST-007` | [apps/api/test/settings/email-settings.integration.spec.ts:294](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/email-settings.integration.spec.ts#L294) | Unresolved argument of supertest#default |
| 231 | `SUPERTEST-007` | [apps/api/test/settings/email-settings.integration.spec.ts:307](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/email-settings.integration.spec.ts#L307) | Unresolved argument of supertest#default |
| 232 | `SUPERTEST-007` | [apps/api/test/settings/email-settings.integration.spec.ts:331](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/email-settings.integration.spec.ts#L331) | Unresolved argument of supertest#default |
| 233 | `SUPERTEST-007` | [apps/api/test/settings/push-config.integration.spec.ts:207](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/push-config.integration.spec.ts#L207) | Unresolved argument of supertest#default |
| 234 | `SUPERTEST-007` | [apps/api/test/settings/storage-config.integration.spec.ts:322](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L322) | Unresolved argument of supertest#default |
| 235 | `SUPERTEST-007` | [apps/api/test/settings/storage-config.integration.spec.ts:354](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L354) | Unresolved argument of supertest#default |
| 236 | `SUPERTEST-007` | [apps/api/test/settings/storage-config.integration.spec.ts:411](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L411) | Unresolved argument of supertest#default |
| 237 | `SUPERTEST-007` | [apps/api/test/settings/storage-config.integration.spec.ts:424](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L424) | Unresolved argument of supertest#default |
| 238 | `SUPERTEST-007` | [apps/api/test/settings/storage-config.integration.spec.ts:441](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L441) | Unresolved argument of supertest#default |
| 239 | `SUPERTEST-007` | [apps/api/test/settings/storage-config.integration.spec.ts:452](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L452) | Unresolved argument of supertest#default |
| 240 | `SUPERTEST-007` | [apps/api/test/settings/storage-config.integration.spec.ts:473](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L473) | Unresolved argument of supertest#default |
| 241 | `SUPERTEST-007` | [apps/api/test/settings/storage-config.integration.spec.ts:488](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L488) | Unresolved argument of supertest#default |
| 242 | `SUPERTEST-007` | [apps/api/test/settings/storage-config.integration.spec.ts:506](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L506) | Unresolved argument of supertest#default |
| 243 | `SUPERTEST-007` | [apps/api/test/settings/storage-config.integration.spec.ts:519](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L519) | Unresolved argument of supertest#default |
| 244 | `SUPERTEST-007` | [apps/api/test/settings/storage-config.integration.spec.ts:593](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L593) | Unresolved argument of supertest#default |
| 245 | `SUPERTEST-007` | [apps/api/test/settings/storage-config.integration.spec.ts:608](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/storage-config.integration.spec.ts#L608) | Unresolved argument of supertest#default |
| 246 | `SUPERTEST-007` | [apps/api/test/settings/system-settings.integration.spec.ts:103](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/system-settings.integration.spec.ts#L103) | Unresolved argument of supertest#default |
| 247 | `SUPERTEST-007` | [apps/api/test/settings/system-settings.integration.spec.ts:112](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/system-settings.integration.spec.ts#L112) | Unresolved argument of supertest#default |
| 248 | `SUPERTEST-007` | [apps/api/test/settings/system-settings.integration.spec.ts:134](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/system-settings.integration.spec.ts#L134) | Unresolved argument of supertest#default |
| 249 | `SUPERTEST-007` | [apps/api/test/settings/system-settings.integration.spec.ts:157](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/system-settings.integration.spec.ts#L157) | Unresolved argument of supertest#default |
| 250 | `SUPERTEST-007` | [apps/api/test/settings/system-settings.integration.spec.ts:172](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/system-settings.integration.spec.ts#L172) | Unresolved argument of supertest#default |
| 251 | `SUPERTEST-007` | [apps/api/test/settings/user-settings.integration.spec.ts:125](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/user-settings.integration.spec.ts#L125) | Unresolved argument of supertest#default |
| 252 | `SUPERTEST-007` | [apps/api/test/settings/user-settings.integration.spec.ts:145](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/user-settings.integration.spec.ts#L145) | Unresolved argument of supertest#default |
| 253 | `SUPERTEST-007` | [apps/api/test/settings/user-settings.integration.spec.ts:172](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/user-settings.integration.spec.ts#L172) | Unresolved argument of supertest#default |
| 254 | `SUPERTEST-007` | [apps/api/test/settings/user-settings.integration.spec.ts:199](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/user-settings.integration.spec.ts#L199) | Unresolved argument of supertest#default |
| 255 | `SUPERTEST-007` | [apps/api/test/settings/user-settings.integration.spec.ts:218](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/user-settings.integration.spec.ts#L218) | Unresolved argument of supertest#default |
| 256 | `SUPERTEST-007` | [apps/api/test/settings/user-settings.integration.spec.ts:233](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/user-settings.integration.spec.ts#L233) | Unresolved argument of supertest#default |
| 257 | `SUPERTEST-007` | [apps/api/test/settings/user-settings.integration.spec.ts:251](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/user-settings.integration.spec.ts#L251) | Unresolved argument of supertest#default |
| 258 | `SUPERTEST-007` | [apps/api/test/settings/user-settings.integration.spec.ts:271](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/user-settings.integration.spec.ts#L271) | Unresolved argument of supertest#default |
| 259 | `SUPERTEST-007` | [apps/api/test/settings/user-settings.integration.spec.ts:780](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/settings/user-settings.integration.spec.ts#L780) | Unresolved argument of supertest#default |
| 260 | `SUPERTEST-007` | [apps/api/test/users.integration.spec.ts:444](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users.integration.spec.ts#L444) | Unresolved argument of supertest#default |
| 261 | `SUPERTEST-007` | [apps/api/test/users.integration.spec.ts:454](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users.integration.spec.ts#L454) | Unresolved argument of supertest#default |
| 262 | `SUPERTEST-007` | [apps/api/test/users.integration.spec.ts:468](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users.integration.spec.ts#L468) | Unresolved argument of supertest#default |
| 263 | `SUPERTEST-007` | [apps/api/test/users.integration.spec.ts:484](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users.integration.spec.ts#L484) | Unresolved argument of supertest#default |
| 264 | `SUPERTEST-007` | [apps/api/test/users.integration.spec.ts:502](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users.integration.spec.ts#L502) | Unresolved argument of supertest#default |
| 265 | `SUPERTEST-007` | [apps/api/test/users.integration.spec.ts:513](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users.integration.spec.ts#L513) | Unresolved argument of supertest#default |
| 266 | `SUPERTEST-007` | [apps/api/test/users.integration.spec.ts:525](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users.integration.spec.ts#L525) | Unresolved argument of supertest#default |
| 267 | `SUPERTEST-007` | [apps/api/test/users.integration.spec.ts:540](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users.integration.spec.ts#L540) | Unresolved argument of supertest#default |
| 268 | `SUPERTEST-007` | [apps/api/test/users.integration.spec.ts:554](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users.integration.spec.ts#L554) | Unresolved argument of supertest#default |
| 269 | `SUPERTEST-007` | [apps/api/test/users/self-prevention.integration.spec.ts:215](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users/self-prevention.integration.spec.ts#L215) | Unresolved argument of supertest#default |
| 270 | `SUPERTEST-007` | [apps/api/test/users/self-prevention.integration.spec.ts:229](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users/self-prevention.integration.spec.ts#L229) | Unresolved argument of supertest#default |
| 271 | `SUPERTEST-007` | [apps/api/test/users/self-prevention.integration.spec.ts:241](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users/self-prevention.integration.spec.ts#L241) | Unresolved argument of supertest#default |
| 272 | `SUPERTEST-007` | [apps/api/test/users/self-prevention.integration.spec.ts:311](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users/self-prevention.integration.spec.ts#L311) | Unresolved argument of supertest#default |
| 273 | `SUPERTEST-007` | [apps/api/test/users/self-prevention.integration.spec.ts:359](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users/self-prevention.integration.spec.ts#L359) | Unresolved argument of supertest#default |
| 274 | `SUPERTEST-007` | [apps/api/test/users/self-prevention.integration.spec.ts:406](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users/self-prevention.integration.spec.ts#L406) | Unresolved argument of supertest#default |
| 275 | `SUPERTEST-007` | [apps/api/test/users/self-prevention.integration.spec.ts:458](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users/self-prevention.integration.spec.ts#L458) | Unresolved argument of supertest#default |
| 276 | `SUPERTEST-007` | [apps/api/test/users/self-prevention.integration.spec.ts:503](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users/self-prevention.integration.spec.ts#L503) | Unresolved argument of supertest#default |
| 277 | `SUPERTEST-007` | [apps/api/test/users/self-prevention.integration.spec.ts:565](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users/self-prevention.integration.spec.ts#L565) | Unresolved argument of supertest#default |
| 278 | `SUPERTEST-007` | [apps/api/test/users/self-prevention.integration.spec.ts:615](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users/self-prevention.integration.spec.ts#L615) | Unresolved argument of supertest#default |
| 279 | `SUPERTEST-007` | [apps/api/test/users/self-prevention.integration.spec.ts:631](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users/self-prevention.integration.spec.ts#L631) | Unresolved argument of supertest#default |
| 280 | `SUPERTEST-007` | [apps/api/test/users/self-prevention.integration.spec.ts:663](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/test/users/self-prevention.integration.spec.ts#L663) | Unresolved argument of supertest#default |
| 281 | `TLR-005` | [apps/web/src/\_\_tests\_\_/utils/test-utils.tsx:303](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/__tests__/utils/test-utils.tsx#L303) | Cannot verify @testing-library/react#render onUncaughtError |
| 282 | `TLR-006` | [apps/web/src/\_\_tests\_\_/utils/hook-utils.tsx:31](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/__tests__/utils/hook-utils.tsx#L31) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 283 | `TLR-007` | [apps/web/src/\_\_tests\_\_/utils/test-utils.tsx:303](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/__tests__/utils/test-utils.tsx#L303) | Cannot verify @testing-library/react#render legacyRoot |
| 284 | `TLR-008` | [apps/web/src/\_\_tests\_\_/utils/hook-utils.tsx:31](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/__tests__/utils/hook-utils.tsx#L31) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 285 | `TLR-014` | [apps/web/src/\_\_tests\_\_/utils/test-utils.tsx:303](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/__tests__/utils/test-utils.tsx#L303) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 286 | `TLR-015` | [apps/web/src/\_\_tests\_\_/utils/hook-utils.tsx:31](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/__tests__/utils/hook-utils.tsx#L31) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 287 | `TLUE-027` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.test.tsx:42](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/__tests__/pages/AiPlaygroundPage.test.tsx#L42) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 288 | `TLUE-027` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.wire.test.tsx:69](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/__tests__/pages/AiPlaygroundPage.wire.test.tsx#L69) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 289 | `TLUE-027` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.wire.test.tsx:89](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/__tests__/pages/AiPlaygroundPage.wire.test.tsx#L89) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 290 | `TLUE-028` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.test.tsx:42](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/__tests__/pages/AiPlaygroundPage.test.tsx#L42) | Unresolved argument of @testing-library/user-event#default.setup |
| 291 | `TLUE-028` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.wire.test.tsx:69](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/__tests__/pages/AiPlaygroundPage.wire.test.tsx#L69) | Unresolved argument of @testing-library/user-event#default.setup |
| 292 | `TLUE-028` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.wire.test.tsx:89](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/web/src/__tests__/pages/AiPlaygroundPage.wire.test.tsx#L89) | Unresolved argument of @testing-library/user-event#default.setup |
| 293 | `ZOD-027` | [apps/api/src/ai/assignments/dto/ai-assignments.dto.ts:61](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/ai/assignments/dto/ai-assignments.dto.ts#L61) | Unresolved argument of zod#z.object |
| 294 | `ZOD-027` | [apps/api/src/coach/dto/coach-personas.dto.ts:12](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/coach/dto/coach-personas.dto.ts#L12) | Unresolved argument of zod#z.object |
| 295 | `ZOD-027` | [apps/api/src/training-agents/agents/critic/critic-verdict.contract.ts:49](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/training-agents/agents/critic/critic-verdict.contract.ts#L49) | Unresolved argument of zod#z.object |
| 296 | `ZOD-027` | [apps/api/src/training-agents/agents/critic/critic.events.ts:26](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/training-agents/agents/critic/critic.events.ts#L26) | Unresolved argument of zod#z.object |
| 297 | `ZOD-027` | [apps/api/src/training-agents/models/dto/training-models.dto.ts:19](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/training-agents/models/dto/training-models.dto.ts#L19) | Unresolved argument of zod#z.object |
| 298 | `ZOD-027` | [apps/api/src/training-agents/models/dto/training-models.dto.ts:25](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/training-agents/models/dto/training-models.dto.ts#L25) | Unresolved argument of zod#z.object |
| 299 | `ZOD-027` | [apps/api/src/training-agents/models/dto/training-models.dto.ts:128](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/training-agents/models/dto/training-models.dto.ts#L128) | Unresolved argument of zod#z.object |
| 300 | `ZOD-027` | [apps/api/src/workouts/dto/workout.dto.ts:229](https://github.com/marinoscar/evopath/blob/2996c6d5651ee0d5655027ff8c382bd0a322e366/apps/api/src/workouts/dto/workout.dto.ts#L229) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 10,992 | 221 | 0 |
| `@testing-library/user-event` | 14.6.4 | 0 | 8,045 | 6 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 4,762 | 6 | 704 |
| `zod` | 4.4.3 | 0 | 4,424 | 8 | 0 |
| `@nestjs/core` | 11.2.1 | 0 | 0 | 0 | 4,092 |
| `react` | 19.2.8 | 0 | 1,525 | 3 | 0 |
| `vitest` | 4.1.10, 4.1.11 | 0 | 0 | 0 | 714 |
| `@aws-sdk/client-s3` | 3.1112.0 | 0 | 3 | 45 | 23 |
| `@nestjs/testing` | 11.2.1 | 0 | 0 | 0 | 61 |
| `@prisma/client` | 7.9.1 | 0 | 46 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 19 | 2 | 6 |
| `@nestjs/event-emitter` | 3.1.0 | 0 | 0 | 0 | 26 |
| `@nestjs/schedule` | 6.1.3 | 0 | 0 | 0 | 19 |
| `@vitejs/plugin-react` | 6.0.5 | 0 | 13 | 0 | 6 |
| `@nestjs/jwt` | 11.0.2 | 0 | 0 | 0 | 13 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 9 |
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
| **Total** | | **2** | **29,838** | **300** | **5,691** |

<details>
<summary>Results by rule (165 rules)</summary>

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
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 84 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 0 | 4 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 1,003 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 1,003 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 0 | 0 | 26 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 3 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 3 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 3 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 32 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 6 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 3 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 3 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 286 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 286 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 286 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 286 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 286 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 312 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 84 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 106 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 2 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 1 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 3 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 11 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 7 |
| [`NEST-SCHED-001`](https://github.com/nestjs/schedule/blob/3c29c582c4ce17a080d0e9451f64a91c4ccb7cc1/lib/scheduler.orchestrator.ts#L133-L165) | 0 | 0 | 0 | 19 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 6 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 55 |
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
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 2 | 2 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 4 |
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
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 3 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 6 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 6 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 6 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 6 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 6 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 6 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 6 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 1 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 77 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 317 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 175 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 940 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1,678 | 75 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 5,834 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1,531 | 146 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 1,948 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 114 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 696 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 114 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 695 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 114 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 106 | 1 | 589 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1,220 | 0 | 0 |
| [`TLR-010`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 911 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 95 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 114 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 695 | 1 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 179 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 21 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 2 | 0 | 0 |
| [`TLUE-005`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 7 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 158 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 23 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1,855 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1,386 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 304 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 36 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 15 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 7 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 89 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 304 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 15 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 939 | 3 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 939 | 3 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 304 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 1,429 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 17 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 15 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 131 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 385 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 162 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 3 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 32 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 61 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 17 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 12 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 12 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1,062 | 8 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 466 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 313 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 2,479 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.128.0 (rules cover 1.x), `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.2.1 (rules cover 12.x), `@nestjs/event-emitter` 3.1.0 (rules cover 12.x), `@nestjs/jwt` 11.0.2 (rules cover 12.x), `@nestjs/passport` 11.0.5 (rules cover 12.x), `@nestjs/platform-fastify` 11.2.1 (rules cover 12.x), `@nestjs/schedule` 6.1.3 (rules cover 12.x), `@nestjs/swagger` 11.4.7 (rules cover 12.x), `@nestjs/terminus` 11.1.1 (rules cover 12.x), `@nestjs/testing` 11.2.1 (rules cover 12.x), `nodemailer` 9.0.6 (rules cover 10.x), `vitest` 4.1.10, 4.1.11 (rules cover 5.x).
- **No rule pack.** 90 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-sesv2`, `@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@codemirror/lang-sql`, `@emotion/react`, `@emotion/styled`, `@fastify/cookie`, `@fastify/multipart`, `@google/genai`, `@langchain/core`, `@langchain/langgraph`, `@langchain/langgraph-checkpoint-validation`, `@marinoscar/platform-api`, `@marinoscar/platform-cli`, `@marinoscar/platform-contract`, `@marinoscar/platform-db`, `@marinoscar/platform-infra`, `@marinoscar/platform-web`, `@mui/icons-material`, `@mui/material`, `@mui/x-charts`, `@mui/x-data-grid`, `@nestjs/common`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/core`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace-base`, `@playwright/test`, `@prisma/adapter-pg`, `@stoplight/spectral-cli`, `@testing-library/jest-dom`, `@types/archiver`, `@types/jest`, `@types/leaflet`, `@types/node`, `@types/nodemailer`, `@types/passport-google-oauth20`, `@types/passport-jwt`, `@types/pdfkit`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/web-push`, `@uiw/react-codemirror`, `@vitest/coverage-v8`, `@vitest/ui`, `archiver`, `axe-core`, `commander`, `dotenv`, `exceljs`, `hyparquet`, `hyparquet-writer`, `ink`, `ink-select-input`, `ink-spinner`, `ink-text-input`, `jest`, `jest-junit`, `jest-mock-extended`, `jsdom`, `jszip`, `leaflet`, `msw`, `nestjs-zod`, `passport-custom`, `passport-google-oauth20`, `passport-jwt`, `pdfkit`, `pino-pretty`, `prisma`, `react-markdown`, `react-router-dom`, `reflect-metadata`, `remark-gfm`, `ts-jest`, `ts-node`, `tsx`, `typescript`, `vite-plugin-pwa`, `vitest-axe`, `web-push`, `workbox-build`, `workbox-core`, `workbox-precaching`, `workbox-routing`, `workbox-window`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/marinoscar/evopath.git
cd evopath
git checkout 2996c6d5651ee0d5655027ff8c382bd0a322e366
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
