# marinoscar/EnterpriseAppBase

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [marinoscar/EnterpriseAppBase](https://github.com/marinoscar/EnterpriseAppBase) |
| Commit | [`61a8754`](https://github.com/marinoscar/EnterpriseAppBase/tree/61a8754e1faafc0e052318e745d36adfea660a95) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 4,990 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 31,373 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 28,789 | The code follows the rule |
| Open | 232 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,350 | The rule does not concern this place or the installed version |
| **Total** | **31,373** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [marinoscar__EnterpriseAppBase.csv.gz](marinoscar__EnterpriseAppBase.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 2 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by reading the code: 1, Confirmed by a script: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 2 places</summary>

- [packages/platform-api/src/host/http/logging.interceptor.ts:10](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/host/http/logging.interceptor.ts#L10)
- [packages/platform-api/src/host/http/transform.interceptor.ts:9](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/host/http/transform.interceptor.ts#L9)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 204 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 28 | It is added in a way that the source does not show completely. |
| **Total** | **232** | |

<details>
<summary>All 232 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts:208](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts#L208) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 2 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts:403](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts#L403) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts:467](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts#L467) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts:521](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts#L521) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts:606](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts#L606) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts:629](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts#L629) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 7 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-family.ts:112](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-family.ts#L112) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 8 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-provision.ts:279](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-provision.ts#L279) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 9 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-purge.ts:119](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-purge.ts#L119) | Cannot verify @aws-sdk/client-s3#GetBucketVersioningCommand Bucket |
| 10 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-purge.ts:141](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-purge.ts#L141) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 11 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-purge.ts:152](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-purge.ts#L152) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 12 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-purge.ts:180](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-purge.ts#L180) | Cannot verify @aws-sdk/client-s3#ListObjectVersionsCommand Bucket |
| 13 | `AWS-S3-004` | [packages/platform-api/src/storage/drivers/s3/s3-purge.ts:205](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-purge.ts#L205) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 14 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:389](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L389) | Cannot verify @aws-sdk/client-s3#CreateMultipartUploadCommand Bucket |
| 15 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:434](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L434) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Bucket |
| 16 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:469](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L469) | Cannot verify @aws-sdk/client-s3#ListPartsCommand Bucket |
| 17 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:508](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L508) | Cannot verify @aws-sdk/client-s3#CompleteMultipartUploadCommand Bucket |
| 18 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:548](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L548) | Cannot verify @aws-sdk/client-s3#AbortMultipartUploadCommand Bucket |
| 19 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:575](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L575) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 20 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:611](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L611) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 21 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:660](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L660) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 22 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:685](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L685) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 23 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:715](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L715) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 24 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:740](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L740) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 25 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:757](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L757) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 26 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:794](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L794) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Bucket |
| 27 | `AWS-S3-004` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:821](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L821) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 28 | `AWS-S3-005` | [packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts:521](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts#L521) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 29 | `AWS-S3-005` | [packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts:606](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts#L606) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 30 | `AWS-S3-005` | [packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts:629](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts#L629) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 31 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:389](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L389) | Cannot verify @aws-sdk/client-s3#CreateMultipartUploadCommand Key |
| 32 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:434](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L434) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Key |
| 33 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:469](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L469) | Cannot verify @aws-sdk/client-s3#ListPartsCommand Key |
| 34 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:508](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L508) | Cannot verify @aws-sdk/client-s3#CompleteMultipartUploadCommand Key |
| 35 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:548](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L548) | Cannot verify @aws-sdk/client-s3#AbortMultipartUploadCommand Key |
| 36 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:575](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L575) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 37 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:611](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L611) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 38 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:660](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L660) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 39 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:685](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L685) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 40 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:740](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L740) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 41 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:757](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L757) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 42 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:794](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L794) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Key |
| 43 | `AWS-S3-005` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:821](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L821) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 44 | `AWS-S3-007` | [packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts:125](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts#L125) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 45 | `AWS-S3-007` | [packages/platform-api/src/storage/drivers/s3/s3-family.ts:107](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-family.ts#L107) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 46 | `AWS-S3-007` | [packages/platform-api/src/storage/drivers/s3/s3-provision.ts:130](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-provision.ts#L130) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 47 | `AWS-S3-007` | [packages/platform-api/src/storage/drivers/s3/s3-purge.ts:73](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-purge.ts#L73) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 48 | `AWS-S3-007` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:314](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L314) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 49 | `AWS-S3-008` | [packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts:125](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-connection-test.ts#L125) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 50 | `AWS-S3-008` | [packages/platform-api/src/storage/drivers/s3/s3-family.ts:107](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-family.ts#L107) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 51 | `AWS-S3-008` | [packages/platform-api/src/storage/drivers/s3/s3-provision.ts:130](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-provision.ts#L130) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 52 | `AWS-S3-008` | [packages/platform-api/src/storage/drivers/s3/s3-purge.ts:73](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/drivers/s3/s3-purge.ts#L73) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 53 | `AWS-S3-008` | [packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts:314](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/storage/providers/s3/s3-storage.provider.ts#L314) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 54 | `FASTIFY-014` | [packages/platform-api/test/host/http/cors-open-paths.spec.ts:16](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/test/host/http/cors-open-paths.spec.ts#L16) | Cannot verify fastify#default handlerTimeout |
| 55 | `FASTIFY-014` | [packages/platform-api/test/storage/objects/part-body-parser.spec.ts:13](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/test/storage/objects/part-body-parser.spec.ts#L13) | Cannot verify fastify#default handlerTimeout |
| 56 | `FASTIFY-014` | [packages/platform-api/test/storage/objects/part-body-parser.spec.ts:20](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/test/storage/objects/part-body-parser.spec.ts#L20) | Cannot verify fastify#default handlerTimeout |
| 57 | `FASTIFY-014` | [packages/platform-api/test/storage/objects/part-body-parser.spec.ts:21](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/test/storage/objects/part-body-parser.spec.ts#L21) | Cannot verify fastify#default handlerTimeout |
| 58 | `FASTIFY-014` | [packages/platform-api/test/storage/objects/part-body-parser.spec.ts:55](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/test/storage/objects/part-body-parser.spec.ts#L55) | Cannot verify fastify#default handlerTimeout |
| 59 | `FASTIFY-016` | [packages/platform-api/test/host/http/cors-open-paths.spec.ts:16](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/test/host/http/cors-open-paths.spec.ts#L16) | Cannot verify fastify#default bodyLimit |
| 60 | `FASTIFY-016` | [packages/platform-api/test/storage/objects/part-body-parser.spec.ts:13](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/test/storage/objects/part-body-parser.spec.ts#L13) | Cannot verify fastify#default bodyLimit |
| 61 | `FASTIFY-016` | [packages/platform-api/test/storage/objects/part-body-parser.spec.ts:20](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/test/storage/objects/part-body-parser.spec.ts#L20) | Cannot verify fastify#default bodyLimit |
| 62 | `FASTIFY-016` | [packages/platform-api/test/storage/objects/part-body-parser.spec.ts:21](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/test/storage/objects/part-body-parser.spec.ts#L21) | Cannot verify fastify#default bodyLimit |
| 63 | `FASTIFY-016` | [packages/platform-api/test/storage/objects/part-body-parser.spec.ts:55](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/test/storage/objects/part-body-parser.spec.ts#L55) | Cannot verify fastify#default bodyLimit |
| 64 | `OPENAI-002` | [packages/platform-ai-providers/src/openai/compatible/openai-compatible-client.factory.ts:58](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-ai-providers/src/openai/compatible/openai-compatible-client.factory.ts#L58) | Unresolved argument of openai#OpenAI |
| 65 | `OPENAI-002` | [packages/platform-ai-providers/src/openai/openai-client.factory.ts:137](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-ai-providers/src/openai/openai-client.factory.ts#L137) | Unresolved argument of openai#OpenAI |
| 66 | `OPENAI-003` | [packages/platform-ai-providers/src/openai/azure/azure-openai-client.factory.ts:74](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-ai-providers/src/openai/azure/azure-openai-client.factory.ts#L74) | Cannot verify openai#AzureOpenAI httpAgent |
| 67 | `OPENAI-003` | [packages/platform-ai-providers/src/openai/compatible/openai-compatible-client.factory.ts:58](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-ai-providers/src/openai/compatible/openai-compatible-client.factory.ts#L58) | Cannot verify openai#OpenAI httpAgent |
| 68 | `OPENAI-003` | [packages/platform-ai-providers/src/openai/openai-client.factory.ts:137](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-ai-providers/src/openai/openai-client.factory.ts#L137) | Cannot verify openai#OpenAI httpAgent |
| 69 | `OPENAI-004` | [packages/platform-ai-providers/src/openai/azure/azure-openai-client.factory.ts:74](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-ai-providers/src/openai/azure/azure-openai-client.factory.ts#L74) | Unresolved argument of openai#AzureOpenAI |
| 70 | `OPENAI-005` | [packages/platform-ai-providers/src/openai/azure/azure-openai-client.factory.ts:74](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-ai-providers/src/openai/azure/azure-openai-client.factory.ts#L74) | Unresolved argument of openai#AzureOpenAI |
| 71 | `OPENAI-009` | [packages/platform-ai-providers/src/openai/openai-audio.mapper.ts:142](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-ai-providers/src/openai/openai-audio.mapper.ts#L142) | A condition decides whether openai#toStreamingFile runs |
| 72 | `PASSPORT-003` | [packages/platform-api/src/identity/auth/guards/external-provider.guard.ts:145](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/identity/auth/guards/external-provider.guard.ts#L145) | A condition decides whether passport#default.use runs |
| 73 | `PG-001` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:68](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L68) | Unresolved argument of pg#Client |
| 74 | `PG-001` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:112](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L112) | A condition decides whether pg#Client runs |
| 75 | `PG-001` | [apps/api/test/examples/db/app-extension.db.spec.ts:68](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/db/app-extension.db.spec.ts#L68) | A condition decides whether pg#Client runs |
| 76 | `PG-001` | [packages/platform-api/src/db-backup/doctor/backup-rls.doctor-check.ts:150](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/db-backup/doctor/backup-rls.doctor-check.ts#L150) | Unresolved argument of pg#Client |
| 77 | `PG-004` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:68](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L68) | Unresolved argument of pg#Client |
| 78 | `PG-004` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:112](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L112) | A condition decides whether pg#Client runs |
| 79 | `PG-004` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:113](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L113) | Unresolved condition argument of pg#Client |
| 80 | `PG-004` | [apps/api/test/examples/db/app-extension.db.spec.ts:68](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/db/app-extension.db.spec.ts#L68) | A condition decides whether pg#Client runs |
| 81 | `PG-004` | [apps/api/test/examples/db/app-extension.db.spec.ts:161](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/db/app-extension.db.spec.ts#L161) | Unresolved condition argument of pg#Client |
| 82 | `PG-004` | [packages/platform-api/src/db-backup/doctor/backup-rls.doctor-check.ts:150](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/db-backup/doctor/backup-rls.doctor-check.ts#L150) | Unresolved argument of pg#Client |
| 83 | `PG-006` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:68](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L68) | Unresolved argument of pg#Client |
| 84 | `PG-006` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:112](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L112) | A condition decides whether pg#Client runs |
| 85 | `PG-006` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:113](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L113) | Unresolved argument of pg#Client |
| 86 | `PG-006` | [apps/api/test/examples/db/app-extension.db.spec.ts:68](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/db/app-extension.db.spec.ts#L68) | A condition decides whether pg#Client runs |
| 87 | `PG-006` | [apps/api/test/examples/db/app-extension.db.spec.ts:161](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/db/app-extension.db.spec.ts#L161) | Unresolved argument of pg#Client |
| 88 | `PG-006` | [packages/platform-api/src/db-backup/doctor/backup-rls.doctor-check.ts:150](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/db-backup/doctor/backup-rls.doctor-check.ts#L150) | Unresolved argument of pg#Client |
| 89 | `PG-008` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:68](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L68) | Cannot verify pg#Client text |
| 90 | `PG-008` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:112](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L112) | A condition decides whether pg#Client runs |
| 91 | `PG-008` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:113](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L113) | Cannot verify pg#Client text |
| 92 | `PG-008` | [apps/api/test/examples/db/app-extension.db.spec.ts:68](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/db/app-extension.db.spec.ts#L68) | A condition decides whether pg#Client runs |
| 93 | `PG-008` | [apps/api/test/examples/db/app-extension.db.spec.ts:161](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/db/app-extension.db.spec.ts#L161) | Cannot verify pg#Client text |
| 94 | `PG-008` | [packages/platform-api/src/db-backup/doctor/backup-rls.doctor-check.ts:150](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/db-backup/doctor/backup-rls.doctor-check.ts#L150) | Cannot verify pg#Client text |
| 95 | `PG-010` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:68](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L68) | Unresolved argument of pg#Client |
| 96 | `PG-010` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:112](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L112) | A condition decides whether pg#Client runs |
| 97 | `PG-010` | [apps/api/test/db-backup/db-backup-rls.db.spec.ts:113](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-rls.db.spec.ts#L113) | Unresolved condition argument of pg#Client |
| 98 | `PG-010` | [apps/api/test/examples/db/app-extension.db.spec.ts:68](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/db/app-extension.db.spec.ts#L68) | A condition decides whether pg#Client runs |
| 99 | `PG-010` | [apps/api/test/examples/db/app-extension.db.spec.ts:161](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/db/app-extension.db.spec.ts#L161) | Unresolved condition argument of pg#Client |
| 100 | `PG-010` | [packages/platform-api/src/db-backup/doctor/backup-rls.doctor-check.ts:150](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/db-backup/doctor/backup-rls.doctor-check.ts#L150) | Unresolved argument of pg#Client |
| 101 | `PG-011` | [apps/api/scripts/test-db-connection.js:77](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/scripts/test-db-connection.js#L77) | Cannot verify pg#Client sslnegotiation |
| 102 | `PG-011` | [apps/api/test/examples/db/app-extension.db.spec.ts:63](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/db/app-extension.db.spec.ts#L63) | Cannot verify pg#Client sslnegotiation |
| 103 | `PG-011` | [apps/api/test/examples/db/app-extension.db.spec.ts:159](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/db/app-extension.db.spec.ts#L159) | Cannot verify pg#Client sslnegotiation |
| 104 | `PG-011` | [packages/platform-api/src/db-backup/doctor/backup-rls.doctor-check.ts:144](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/db-backup/doctor/backup-rls.doctor-check.ts#L144) | Cannot verify pg#Client sslnegotiation |
| 105 | `PG-011` | [packages/platform-api/src/db-backup/pg-version.util.ts:300](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/db-backup/pg-version.util.ts#L300) | Cannot verify pg#Client sslnegotiation |
| 106 | `PG-011` | [packages/platform-api/src/host/event-bus/postgres-event-bus.ts:232](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/host/event-bus/postgres-event-bus.ts#L232) | Cannot verify pg#Client sslnegotiation |
| 107 | `PG-011` | [packages/platform-api/src/telemetry/connection/telemetry-connection-test.service.ts:163](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/telemetry/connection/telemetry-connection-test.service.ts#L163) | Cannot verify pg#Client sslnegotiation |
| 108 | `PG-014` | [packages/platform-api/src/host/event-bus/postgres-event-bus.ts:232](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/host/event-bus/postgres-event-bus.ts#L232) | Cannot verify pg#Client ssl |
| 109 | `PG-014` | [packages/platform-api/src/telemetry/connection/telemetry-connection-test.service.ts:163](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/telemetry/connection/telemetry-connection-test.service.ts#L163) | Cannot verify pg#Client ssl |
| 110 | `PRISMA-004` | [apps/api/test/jobs/job-claim.db.spec.ts:749](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/jobs/job-claim.db.spec.ts#L749) | Unresolved argument of @prisma/client#PrismaClient |
| 111 | `PRISMA-009` | [apps/api/test/jobs/job-claim.db.spec.ts:749](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/jobs/job-claim.db.spec.ts#L749) | Unresolved argument of @prisma/client#PrismaClient |
| 112 | `REACT-001` | [packages/platform-web/src/core/page-slots.tsx:210](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/src/core/page-slots.tsx#L210) | A condition decides whether react#createElement runs |
| 113 | `REACT-001` | [packages/platform-web/src/core/page-slots.tsx:220](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/src/core/page-slots.tsx#L220) | A condition decides whether react#createElement runs |
| 114 | `REACT-001` | [packages/platform-web/src/core/page-slots.tsx:275](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/src/core/page-slots.tsx#L275) | A condition decides whether react#createElement runs |
| 115 | `REACT-001` | [packages/platform-web/src/core/page-slots.tsx:276](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/src/core/page-slots.tsx#L276) | A condition decides whether react#createElement runs |
| 116 | `REACT-001` | [packages/platform-web/src/core/page-slots.tsx:277](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/src/core/page-slots.tsx#L277) | A condition decides whether react#createElement runs |
| 117 | `REACT-001` | [packages/platform-web/src/core/page-slots.tsx:279](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/src/core/page-slots.tsx#L279) | A condition decides whether react#createElement runs |
| 118 | `REACT-001` | [packages/platform-web/src/core/page-slots.tsx:280](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/src/core/page-slots.tsx#L280) | A condition decides whether react#createElement runs |
| 119 | `REACT-001` | [packages/platform-web/src/datatable/ui/desktop/columnAdapter.ts:79](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/src/datatable/ui/desktop/columnAdapter.ts#L79) | A condition decides whether react#createElement runs |
| 120 | `REACT-001` | [packages/platform-web/src/telemetry/headless/guards/RequireTelemetryEnabled.tsx:62](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/src/telemetry/headless/guards/RequireTelemetryEnabled.tsx#L62) | A condition decides whether react#createElement runs |
| 121 | `REACT-005` | [packages/platform-web/src/identity/headless/oauth-server-status.tsx:65](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/src/identity/headless/oauth-server-status.tsx#L65) | Unresolved argument of react#useContext |
| 122 | `REACT-005` | [packages/platform-web/src/identity/headless/oauth-server-status.tsx:100](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/src/identity/headless/oauth-server-status.tsx#L100) | Unresolved argument of react#useContext |
| 123 | `REACT-005` | [packages/platform-web/src/onboarding/headless/provider.tsx:265](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/src/onboarding/headless/provider.tsx#L265) | Unresolved argument of react#useContext |
| 124 | `REACT-005` | [packages/platform-web/test/shell/headless.test.tsx:105](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/shell/headless.test.tsx#L105) | Unresolved argument of react#useContext |
| 125 | `REACT-007` | [apps/web/src/App.tsx:249](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/App.tsx#L249) | A condition decides whether react#lazy runs |
| 126 | `REACT-007` | [packages/platform-cli/src/engine/tui/app.tsx:159](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-cli/src/engine/tui/app.tsx#L159) | A condition decides whether react#lazy runs |
| 127 | `REACT-013` | [apps/web/src/platform-extensions/shell/unread-badge.example.tsx:42](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/platform-extensions/shell/unread-badge.example.tsx#L42) | Unresolved argument of react#useSyncExternalStore |
| 128 | `REACT-014` | [apps/web/src/platform-extensions/shell/unread-badge.example.tsx:42](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/platform-extensions/shell/unread-badge.example.tsx#L42) | Unresolved argument of react#useSyncExternalStore |
| 129 | `SUPERTEST-001` | [apps/api/test/ai/ai-admin.integration.spec.ts:259](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/ai/ai-admin.integration.spec.ts#L259) | Unresolved argument of supertest#default |
| 130 | `SUPERTEST-001` | [apps/api/test/ai/ai-admin.integration.spec.ts:265](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/ai/ai-admin.integration.spec.ts#L265) | Unresolved argument of supertest#default |
| 131 | `SUPERTEST-001` | [apps/api/test/ai/ai-admin.integration.spec.ts:271](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/ai/ai-admin.integration.spec.ts#L271) | Unresolved argument of supertest#default |
| 132 | `SUPERTEST-001` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:209](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/ai/ai-user-keys.integration.spec.ts#L209) | Unresolved argument of supertest#default |
| 133 | `SUPERTEST-001` | [apps/api/test/ai/ai-user-keys.integration.spec.ts:216](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/ai/ai-user-keys.integration.spec.ts#L216) | Unresolved argument of supertest#default |
| 134 | `SUPERTEST-001` | [apps/api/test/android-app/android-app.integration.spec.ts:83](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/android-app/android-app.integration.spec.ts#L83) | Unresolved argument of supertest#default |
| 135 | `SUPERTEST-001` | [apps/api/test/android-app/android-app.integration.spec.ts:85](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/android-app/android-app.integration.spec.ts#L85) | Unresolved argument of supertest#default |
| 136 | `SUPERTEST-001` | [apps/api/test/broadcasts/broadcasts.integration.spec.ts:198](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/broadcasts/broadcasts.integration.spec.ts#L198) | Unresolved argument of supertest#default |
| 137 | `SUPERTEST-001` | [apps/api/test/broadcasts/broadcasts.integration.spec.ts:209](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/broadcasts/broadcasts.integration.spec.ts#L209) | Unresolved argument of supertest#default |
| 138 | `SUPERTEST-001` | [apps/api/test/broadcasts/broadcasts.integration.spec.ts:218](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/broadcasts/broadcasts.integration.spec.ts#L218) | Unresolved argument of supertest#default |
| 139 | `SUPERTEST-001` | [apps/api/test/db-backup/db-backup-admin.integration.spec.ts:902](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-admin.integration.spec.ts#L902) | Unresolved argument of supertest#default |
| 140 | `SUPERTEST-001` | [apps/api/test/db-backup/db-backup-admin.integration.spec.ts:931](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/db-backup/db-backup-admin.integration.spec.ts#L931) | Unresolved argument of supertest#default |
| 141 | `SUPERTEST-001` | [apps/api/test/examples/identity/example-oidc.policy.spec.ts:310](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/identity/example-oidc.policy.spec.ts#L310) | Unresolved argument of supertest#default |
| 142 | `SUPERTEST-001` | [apps/api/test/examples/identity/example-oidc.spec.ts:279](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/identity/example-oidc.spec.ts#L279) | Unresolved argument of supertest#default |
| 143 | `SUPERTEST-001` | [apps/api/test/examples/identity/example-oidc.spec.ts:311](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/identity/example-oidc.spec.ts#L311) | Unresolved argument of supertest#default |
| 144 | `SUPERTEST-001` | [apps/api/test/exports/exports.integration.spec.ts:57](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/exports/exports.integration.spec.ts#L57) | Unresolved argument of supertest#default |
| 145 | `SUPERTEST-001` | [apps/api/test/jobs/job-admin.integration.spec.ts:209](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/jobs/job-admin.integration.spec.ts#L209) | Unresolved argument of supertest#default |
| 146 | `SUPERTEST-001` | [apps/api/test/jobs/job-admin.integration.spec.ts:217](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/jobs/job-admin.integration.spec.ts#L217) | Unresolved argument of supertest#default |
| 147 | `SUPERTEST-001` | [apps/api/test/nodes/node-data-plane.integration.spec.ts:184](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/nodes/node-data-plane.integration.spec.ts#L184) | Unresolved argument of supertest#default |
| 148 | `SUPERTEST-001` | [apps/api/test/nodes/node-data-plane.integration.spec.ts:190](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/nodes/node-data-plane.integration.spec.ts#L190) | Unresolved argument of supertest#default |
| 149 | `SUPERTEST-001` | [apps/api/test/nodes/nodes-admin.integration.spec.ts:165](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/nodes/nodes-admin.integration.spec.ts#L165) | Unresolved argument of supertest#default |
| 150 | `SUPERTEST-001` | [apps/api/test/nodes/nodes-admin.integration.spec.ts:171](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/nodes/nodes-admin.integration.spec.ts#L171) | Unresolved argument of supertest#default |
| 151 | `SUPERTEST-001` | [apps/api/test/nodes/nodes-admin.integration.spec.ts:179](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/nodes/nodes-admin.integration.spec.ts#L179) | Unresolved argument of supertest#default |
| 152 | `SUPERTEST-001` | [apps/api/test/nodes/nodes.integration.spec.ts:169](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/nodes/nodes.integration.spec.ts#L169) | Unresolved argument of supertest#default |
| 153 | `SUPERTEST-001` | [apps/api/test/nodes/nodes.integration.spec.ts:177](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/nodes/nodes.integration.spec.ts#L177) | Unresolved argument of supertest#default |
| 154 | `SUPERTEST-001` | [apps/api/test/rbac/org-roles.integration.spec.ts:50](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/rbac/org-roles.integration.spec.ts#L50) | Unresolved argument of supertest#default |
| 155 | `SUPERTEST-001` | [apps/api/test/rbac/rbac.integration.spec.ts:212](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/rbac/rbac.integration.spec.ts#L212) | Unresolved argument of supertest#default |
| 156 | `SUPERTEST-001` | [apps/api/test/rbac/rbac.integration.spec.ts:220](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/rbac/rbac.integration.spec.ts#L220) | Unresolved argument of supertest#default |
| 157 | `SUPERTEST-001` | [apps/api/test/settings/push-config.integration.spec.ts:168](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/settings/push-config.integration.spec.ts#L168) | Unresolved argument of supertest#default |
| 158 | `SUPERTEST-001` | [apps/api/test/settings/push-config.integration.spec.ts:187](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/settings/push-config.integration.spec.ts#L187) | Unresolved argument of supertest#default |
| 159 | `SUPERTEST-001` | [apps/api/test/settings/storage-config.integration.spec.ts:284](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/settings/storage-config.integration.spec.ts#L284) | Unresolved argument of supertest#default |
| 160 | `SUPERTEST-001` | [apps/api/test/settings/storage-config.integration.spec.ts:301](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/settings/storage-config.integration.spec.ts#L301) | Unresolved argument of supertest#default |
| 161 | `SUPERTEST-001` | [apps/api/test/software-update/software-update-access.integration.spec.ts:126](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/software-update/software-update-access.integration.spec.ts#L126) | Unresolved argument of supertest#default |
| 162 | `SUPERTEST-001` | [apps/api/test/storage/storage-migration.integration.spec.ts:82](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/storage/storage-migration.integration.spec.ts#L82) | Unresolved argument of supertest#default |
| 163 | `SUPERTEST-001` | [apps/api/test/storage/storage-migration.integration.spec.ts:88](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/storage/storage-migration.integration.spec.ts#L88) | Unresolved argument of supertest#default |
| 164 | `SUPERTEST-001` | [apps/api/test/storage/storage-rbac-matrix.integration.spec.ts:126](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/storage/storage-rbac-matrix.integration.spec.ts#L126) | Unresolved argument of supertest#default |
| 165 | `SUPERTEST-001` | [apps/api/test/storage/storage-rbac-matrix.integration.spec.ts:146](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/storage/storage-rbac-matrix.integration.spec.ts#L146) | Unresolved argument of supertest#default |
| 166 | `SUPERTEST-007` | [apps/api/test/examples/identity/example-oidc.policy.spec.ts:310](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/identity/example-oidc.policy.spec.ts#L310) | Unresolved argument of supertest#default |
| 167 | `SUPERTEST-007` | [apps/api/test/examples/identity/example-oidc.spec.ts:279](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/identity/example-oidc.spec.ts#L279) | Unresolved argument of supertest#default |
| 168 | `SUPERTEST-007` | [apps/api/test/examples/identity/example-oidc.spec.ts:311](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/test/examples/identity/example-oidc.spec.ts#L311) | Unresolved argument of supertest#default |
| 169 | `TLR-002` | [packages/platform-web/test/identity/api.test.tsx:107](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/identity/api.test.tsx#L107) | Unresolved argument of @testing-library/react#renderHook |
| 170 | `TLR-005` | [apps/web/src/\_\_tests\_\_/utils/test-utils.tsx:314](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/utils/test-utils.tsx#L314) | Cannot verify @testing-library/react#render onUncaughtError |
| 171 | `TLR-005` | [packages/platform-web/test/ai/harness.tsx:66](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/ai/harness.tsx#L66) | Cannot verify @testing-library/react#render onUncaughtError |
| 172 | `TLR-005` | [packages/platform-web/test/host/render.tsx:98](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/host/render.tsx#L98) | Cannot verify @testing-library/react#render onUncaughtError |
| 173 | `TLR-005` | [packages/platform-web/test/identity/render.tsx:65](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/identity/render.tsx#L65) | Cannot verify @testing-library/react#render onUncaughtError |
| 174 | `TLR-005` | [packages/platform-web/test/notifications/test-utils.tsx:82](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/notifications/test-utils.tsx#L82) | Cannot verify @testing-library/react#render onUncaughtError |
| 175 | `TLR-005` | [packages/platform-web/test/settings/ui/test-utils.tsx:70](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/settings/ui/test-utils.tsx#L70) | Cannot verify @testing-library/react#render onUncaughtError |
| 176 | `TLR-005` | [packages/platform-web/test/telemetry/harness.tsx:158](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/telemetry/harness.tsx#L158) | Cannot verify @testing-library/react#render onUncaughtError |
| 177 | `TLR-006` | [apps/web/src/\_\_tests\_\_/utils/hook-utils.tsx:31](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/utils/hook-utils.tsx#L31) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 178 | `TLR-006` | [apps/web/src/\_\_tests\_\_/utils/test-utils.tsx:334](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/utils/test-utils.tsx#L334) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 179 | `TLR-006` | [packages/platform-web/test/identity/api.test.tsx:107](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/identity/api.test.tsx#L107) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 180 | `TLR-006` | [packages/platform-web/test/telemetry/harness.tsx:168](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/telemetry/harness.tsx#L168) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 181 | `TLR-007` | [apps/web/src/\_\_tests\_\_/utils/test-utils.tsx:314](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/utils/test-utils.tsx#L314) | Cannot verify @testing-library/react#render legacyRoot |
| 182 | `TLR-007` | [packages/platform-web/test/ai/harness.tsx:66](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/ai/harness.tsx#L66) | Cannot verify @testing-library/react#render legacyRoot |
| 183 | `TLR-007` | [packages/platform-web/test/host/render.tsx:98](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/host/render.tsx#L98) | Cannot verify @testing-library/react#render legacyRoot |
| 184 | `TLR-007` | [packages/platform-web/test/identity/render.tsx:65](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/identity/render.tsx#L65) | Cannot verify @testing-library/react#render legacyRoot |
| 185 | `TLR-007` | [packages/platform-web/test/notifications/test-utils.tsx:82](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/notifications/test-utils.tsx#L82) | Cannot verify @testing-library/react#render legacyRoot |
| 186 | `TLR-007` | [packages/platform-web/test/settings/ui/test-utils.tsx:70](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/settings/ui/test-utils.tsx#L70) | Cannot verify @testing-library/react#render legacyRoot |
| 187 | `TLR-007` | [packages/platform-web/test/telemetry/harness.tsx:158](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/telemetry/harness.tsx#L158) | Cannot verify @testing-library/react#render legacyRoot |
| 188 | `TLR-008` | [apps/web/src/\_\_tests\_\_/utils/hook-utils.tsx:31](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/utils/hook-utils.tsx#L31) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 189 | `TLR-008` | [apps/web/src/\_\_tests\_\_/utils/test-utils.tsx:334](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/utils/test-utils.tsx#L334) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 190 | `TLR-008` | [packages/platform-web/test/identity/api.test.tsx:107](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/identity/api.test.tsx#L107) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 191 | `TLR-008` | [packages/platform-web/test/telemetry/harness.tsx:168](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/telemetry/harness.tsx#L168) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 192 | `TLR-014` | [apps/web/src/\_\_tests\_\_/utils/test-utils.tsx:314](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/utils/test-utils.tsx#L314) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 193 | `TLR-014` | [packages/platform-web/test/ai/harness.tsx:66](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/ai/harness.tsx#L66) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 194 | `TLR-014` | [packages/platform-web/test/host/render.tsx:98](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/host/render.tsx#L98) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 195 | `TLR-014` | [packages/platform-web/test/identity/render.tsx:65](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/identity/render.tsx#L65) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 196 | `TLR-014` | [packages/platform-web/test/notifications/test-utils.tsx:82](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/notifications/test-utils.tsx#L82) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 197 | `TLR-014` | [packages/platform-web/test/settings/ui/test-utils.tsx:70](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/settings/ui/test-utils.tsx#L70) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 198 | `TLR-014` | [packages/platform-web/test/telemetry/harness.tsx:158](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/telemetry/harness.tsx#L158) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 199 | `TLR-015` | [apps/web/src/\_\_tests\_\_/utils/hook-utils.tsx:31](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/utils/hook-utils.tsx#L31) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 200 | `TLR-015` | [apps/web/src/\_\_tests\_\_/utils/test-utils.tsx:334](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/utils/test-utils.tsx#L334) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 201 | `TLR-015` | [packages/platform-web/test/identity/api.test.tsx:107](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/identity/api.test.tsx#L107) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 202 | `TLR-015` | [packages/platform-web/test/telemetry/harness.tsx:168](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-web/test/telemetry/harness.tsx#L168) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 203 | `TLUE-027` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.test.tsx:58](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/pages/AiPlaygroundPage.test.tsx#L58) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 204 | `TLUE-027` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.wire.test.tsx:69](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/pages/AiPlaygroundPage.wire.test.tsx#L69) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 205 | `TLUE-027` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.wire.test.tsx:89](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/pages/AiPlaygroundPage.wire.test.tsx#L89) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 206 | `TLUE-028` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.test.tsx:58](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/pages/AiPlaygroundPage.test.tsx#L58) | Unresolved argument of @testing-library/user-event#default.setup |
| 207 | `TLUE-028` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.wire.test.tsx:69](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/pages/AiPlaygroundPage.wire.test.tsx#L69) | Unresolved argument of @testing-library/user-event#default.setup |
| 208 | `TLUE-028` | [apps/web/src/\_\_tests\_\_/pages/AiPlaygroundPage.wire.test.tsx:89](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/web/src/__tests__/pages/AiPlaygroundPage.wire.test.tsx#L89) | Unresolved argument of @testing-library/user-event#default.setup |
| 209 | `ZOD-027` | [apps/api/src/settings/registry/registry.spec.ts:264](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/src/settings/registry/registry.spec.ts#L264) | Unresolved argument of zod#z.object |
| 210 | `ZOD-027` | [apps/api/src/settings/registry/registry.spec.ts:266](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/src/settings/registry/registry.spec.ts#L266) | Unresolved argument of zod#z.object |
| 211 | `ZOD-027` | [apps/api/src/settings/registry/registry.spec.ts:338](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/apps/api/src/settings/registry/registry.spec.ts#L338) | Unresolved argument of zod#z.object |
| 212 | `ZOD-027` | [packages/platform-api/src/onboarding/onboarding.settings.ts:168](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/onboarding/onboarding.settings.ts#L168) | Unresolved argument of zod#z.object |
| 213 | `ZOD-027` | [packages/platform-api/src/settings/registry/compose.ts:360](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/settings/registry/compose.ts#L360) | Unresolved argument of zod#z.object |
| 214 | `ZOD-027` | [packages/platform-api/src/settings/registry/compose.ts:370](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/settings/registry/compose.ts#L370) | Unresolved argument of zod#z.object |
| 215 | `ZOD-027` | [packages/platform-api/src/settings/registry/compose.ts:384](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/settings/registry/compose.ts#L384) | Unresolved argument of zod#z.object |
| 216 | `ZOD-027` | [packages/platform-api/src/settings/registry/compose.ts:394](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/settings/registry/compose.ts#L394) | Unresolved argument of zod#z.object |
| 217 | `ZOD-027` | [packages/platform-api/src/settings/registry/extend.ts:293](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/settings/registry/extend.ts#L293) | A condition decides whether zod#z.object runs |
| 218 | `ZOD-027` | [packages/platform-api/src/settings/registry/extend.ts:489](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/settings/registry/extend.ts#L489) | A condition decides whether zod#z.object runs |
| 219 | `ZOD-027` | [packages/platform-api/src/software-update/dto/software-update.dto.ts:70](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/software-update/dto/software-update.dto.ts#L70) | Unresolved argument of zod#z.object |
| 220 | `ZOD-027` | [packages/platform-api/src/software-update/dto/software-update.dto.ts:88](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/software-update/dto/software-update.dto.ts#L88) | Unresolved argument of zod#z.object |
| 221 | `ZOD-027` | [packages/platform-api/src/software-update/dto/software-update.dto.ts:90](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/software-update/dto/software-update.dto.ts#L90) | Unresolved argument of zod#z.object |
| 222 | `ZOD-027` | [packages/platform-api/test/settings/namespace-registry.spec.ts:19](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/test/settings/namespace-registry.spec.ts#L19) | Unresolved argument of zod#z.object |
| 223 | `ZOD-027` | [packages/platform-contract/src/jobs/retention-schemas.ts:309](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-contract/src/jobs/retention-schemas.ts#L309) | Unresolved argument of zod#z.object |
| 224 | `ZOD-027` | [packages/platform-contract/src/jobs/retention-schemas.ts:310](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-contract/src/jobs/retention-schemas.ts#L310) | Unresolved argument of zod#z.object |
| 225 | `ZOD-027` | [packages/platform-contract/src/jobs/retention-schemas.ts:311](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-contract/src/jobs/retention-schemas.ts#L311) | Unresolved argument of zod#z.object |
| 226 | `ZOD-027` | [packages/platform-contract/src/jobs/retention-schemas.ts:312](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-contract/src/jobs/retention-schemas.ts#L312) | Unresolved argument of zod#z.object |
| 227 | `ZOD-027` | [packages/platform-contract/src/jobs/retention-schemas.ts:313](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-contract/src/jobs/retention-schemas.ts#L313) | Unresolved argument of zod#z.object |
| 228 | `ZOD-027` | [packages/platform-contract/src/telemetry/dashboard.ts:359](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-contract/src/telemetry/dashboard.ts#L359) | Unresolved argument of zod#z.object |
| 229 | `ZOD-031` | [packages/platform-api/src/settings/registry/core-user-fields.ts:300](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/settings/registry/core-user-fields.ts#L300) | A condition decides whether zod#z.array runs |
| 230 | `ZOD-056` | [packages/platform-api/src/software-update/dto/software-update.dto.ts:70](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/software-update/dto/software-update.dto.ts#L70) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 231 | `ZOD-056` | [packages/platform-api/src/software-update/dto/software-update.dto.ts:90](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/software-update/dto/software-update.dto.ts#L90) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 232 | `ZOD-056` | [packages/platform-api/src/software-update/dto/software-update.dto.ts:90](https://github.com/marinoscar/EnterpriseAppBase/blob/61a8754e1faafc0e052318e745d36adfea660a95/packages/platform-api/src/software-update/dto/software-update.dto.ts#L90) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 10,360 | 40 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 5,849 | 34 | 716 |
| `@testing-library/user-event` | 14.6.4 | 0 | 6,424 | 6 | 0 |
| `zod` | 4.4.3 | 0 | 4,426 | 24 | 0 |
| `react` | 19.2.8 | 0 | 1,504 | 17 | 0 |
| `vitest` | 4.1.10, 4.1.11 | 0 | 0 | 0 | 1,028 |
| `@nestjs/core` | 11.2.1 | 0 | 0 | 0 | 335 |
| `pg` | 8.23.0 | 0 | 125 | 37 | 25 |
| `@nestjs/testing` | 11.2.1 | 0 | 0 | 0 | 123 |
| `@aws-sdk/client-s3` | 3.1112.0 | 0 | 5 | 53 | 21 |
| `@prisma/client` | 7.9.1 | 0 | 69 | 2 | 1 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 33 |
| `fastify` | 5.11.3 | 0 | 6 | 10 | 10 |
| `@nestjs/event-emitter` | 3.1.0 | 0 | 0 | 0 | 21 |
| `@vitejs/plugin-react` | 6.0.5 | 0 | 13 | 0 | 6 |
| `@nestjs/jwt` | 11.0.2 | 0 | 0 | 0 | 15 |
| `openai` | 7.23.0 | 0 | 2 | 8 | 0 |
| `nodemailer` | 9.0.6 | 0 | 0 | 0 | 8 |
| `@nestjs/passport` | 11.0.5 | 0 | 0 | 0 | 3 |
| `passport` | 0.7.0 | 0 | 2 | 1 | 0 |
| `rxjs` | 7.8.2 | 2 | 1 | 0 | 0 |
| `@anthropic-ai/sdk` | 0.128.0 | 0 | 0 | 0 | 2 |
| `@nestjs/swagger` | 11.4.7 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.2.8 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `vite` | 8.2.1 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 11.2.1 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 6.1.3 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 11.1.1 | 0 | 0 | 0 | 0 |
| `pino` | 10.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **28,789** | **232** | **2,350** |

<details>
<summary>Results by rule (169 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 1 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 2 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 27 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 2 | 16 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 21 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 5 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 5 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 5 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 5 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 5 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 5 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 5 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 11 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 11 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 11 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 12 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 12 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 0 | 0 | 21 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 0 | 4 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 2 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 38 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 11 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 8 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 3 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 3 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 0 | 8 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 40 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 40 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 40 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 40 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 40 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 15 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 10 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 2 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 2 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 3 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 4 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 12 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 6 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 117 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 2 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 2 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 3 | 0 |
| [`OPENAI-004`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/azure.ts#L115-L118) | 0 | 0 | 1 | 0 |
| [`OPENAI-005`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/azure.ts#L139-L140) | 0 | 0 | 1 | 0 |
| [`OPENAI-009`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L63-L70) | 0 | 0 | 1 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 2 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 0 | 1 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 12 | 4 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 4 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 3 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 10 | 6 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 4 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 14 | 6 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 6 | 14 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 19 | 0 | 1 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 14 | 6 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 4 | 7 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 2 | 9 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 7 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 9 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 4 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 15 | 0 | 1 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 4 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 3 | 0 | 0 |
| [`PRISMA-004`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 0 | 1 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 3 | 0 | 0 |
| [`PRISMA-009`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 0 | 1 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 9 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 9 | 0 | 0 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 9 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 9 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 9 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 9 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 9 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 13 | 9 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 30 | 4 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 63 | 2 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 1 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 265 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 228 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 896 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1,343 | 37 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 5,541 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1,664 | 3 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 1,810 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 240 | 0 | 30 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 664 | 1 | 0 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 2 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 2 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 263 | 7 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 661 | 4 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 23 | 7 | 240 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 215 | 4 | 446 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1,323 | 0 | 0 |
| [`TLR-010`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1,398 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 133 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 263 | 7 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 661 | 4 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 155 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 10 | 0 | 0 |
| [`TLUE-005`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 7 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 2 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 145 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 10 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1,472 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1,089 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 284 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 17 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 1 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 3 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 70 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 284 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 736 | 3 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 736 | 3 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 284 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 1,109 | 0 | 0 |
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
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 137 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 664 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 8 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 173 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 8 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 38 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 116 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 39 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 12 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 12 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1,089 | 20 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 223 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 279 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 2,654 | 3 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.128.0 (rules cover 1.x), `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.2.1 (rules cover 12.x), `@nestjs/event-emitter` 3.1.0 (rules cover 12.x), `@nestjs/jwt` 11.0.2 (rules cover 12.x), `@nestjs/passport` 11.0.5 (rules cover 12.x), `@nestjs/platform-fastify` 11.2.1 (rules cover 12.x), `@nestjs/schedule` 6.1.3 (rules cover 12.x), `@nestjs/swagger` 11.4.7 (rules cover 12.x), `@nestjs/terminus` 11.1.1 (rules cover 12.x), `@nestjs/testing` 11.2.1 (rules cover 12.x), `nodemailer` 9.0.6 (rules cover 10.x), `vitest` 4.1.10, 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `pino` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@anthropic-ai/sdk`, `@nestjs/cli`, `@nestjs/config`, `@nestjs/core`, `@nestjs/event-emitter`, `@nestjs/jwt`, `@nestjs/passport`, `@nestjs/platform-fastify`, `@nestjs/schedule`, `@nestjs/swagger`, `@nestjs/terminus`, `@nestjs/testing`, `@prisma/client`, `@testing-library/react`, `@vitejs/plugin-react`, `fastify`, `openai`, `passport`, `react`, `react-dom`, `rxjs`, `supertest`, `vite`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 92 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-sesv2`, `@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@changesets/cli`, `@codemirror/lang-sql`, `@emotion/react`, `@emotion/styled`, `@fastify/cookie`, `@fastify/multipart`, `@google/genai`, `@mui/icons-material`, `@mui/material`, `@mui/x-charts`, `@mui/x-data-grid`, `@nestjs/common`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/core`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/semantic-conventions`, `@playwright/test`, `@prisma/adapter-pg`, `@prisma/client-runtime-utils`, `@stoplight/spectral-cli`, `@testing-library/jest-dom`, `@types/archiver`, `@types/jest`, `@types/node`, `@types/nodemailer`, `@types/passport`, `@types/passport-google-oauth20`, `@types/passport-jwt`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/web-push`, `@uiw/react-codemirror`, `@vitest/coverage-v8`, `@vitest/ui`, `archiver`, `axe-core`, `commander`, `dotenv`, `eslint`, `eslint-import-resolver-typescript`, `eslint-plugin-boundaries`, `eslint-plugin-tsdoc`, `exceljs`, `hyparquet`, `hyparquet-writer`, `ink`, `ink-select-input`, `ink-spinner`, `ink-testing-library`, `ink-text-input`, `jest`, `jest-junit`, `jest-mock-extended`, `jsdom`, `msw`, `nestjs-zod`, `passport-custom`, `passport-google-oauth20`, `passport-jwt`, `pino-pretty`, `prisma`, `react-router-dom`, `reflect-metadata`, `ts-jest`, `ts-node`, `tsx`, `typedoc`, `typescript`, `typescript-eslint`, `vite-plugin-pwa`, `vitest-axe`, `web-push`, `workbox-build`, `workbox-core`, `workbox-precaching`, `workbox-routing`, `workbox-window`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/marinoscar/EnterpriseAppBase.git
cd EnterpriseAppBase
git checkout 61a8754e1faafc0e052318e745d36adfea660a95
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
