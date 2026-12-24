# pa4080/spasov-me

The scan reported no problems. 228 of the 2,050 checks stayed open.

| | |
|---|---|
| Project | [pa4080/spasov-me](https://github.com/pa4080/spasov-me) |
| Commit | [`7f9dfbf`](https://github.com/pa4080/spasov-me/tree/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 339 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,050 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 662 | The code follows the rule |
| Open | 228 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,160 | The rule does not concern this place or the installed version |
| **Total** | **2,050** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [pa4080__spasov-me.csv](pa4080__spasov-me.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 98 | It depends on a condition that the source does not settle. |
| A value cannot be read with certainty | 68 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 29 | Another function builds it. |
| The call cannot be followed | 22 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **228** | |

<details>
<summary>All 228 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [lib/aws/obj-delete.ts:28](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-delete.ts#L28) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 2 | `AWS-S3-004` | [lib/aws/obj-get.ts:32](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-get.ts#L32) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [lib/aws/obj-list.ts:23](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-list.ts#L23) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 4 | `AWS-S3-004` | [lib/aws/obj-update.ts:42](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-update.ts#L42) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Bucket |
| 5 | `AWS-S3-004` | [lib/aws/obj-upload.ts:31](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-upload.ts#L31) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 6 | `AWS-S3-004` | [scripts/aws/obj-download-to-fs.ts:40](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-download-to-fs.ts#L40) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 7 | `AWS-S3-004` | [scripts/aws/obj-upload-from-fs-promise.all.ts:40](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-upload-from-fs-promise.all.ts#L40) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 8 | `AWS-S3-004` | [scripts/aws/obj-upload-from-fs.ts:43](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-upload-from-fs.ts#L43) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 9 | `AWS-S3-005` | [lib/aws/obj-get.ts:32](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-get.ts#L32) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 10 | `AWS-S3-005` | [lib/aws/obj-update.ts:42](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-update.ts#L42) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Key |
| 11 | `AWS-S3-005` | [lib/aws/obj-upload.ts:31](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-upload.ts#L31) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 12 | `AWS-S3-005` | [scripts/aws/obj-download-to-fs.ts:40](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-download-to-fs.ts#L40) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 13 | `AWS-S3-005` | [scripts/aws/obj-upload-from-fs-promise.all.ts:40](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-upload-from-fs-promise.all.ts#L40) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 14 | `AWS-S3-005` | [scripts/aws/obj-upload-from-fs.ts:43](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-upload-from-fs.ts#L43) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 15 | `AWS-S3-007` | [lib/aws/obj-delete.ts:25](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-delete.ts#L25) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 16 | `AWS-S3-007` | [lib/aws/obj-delete.ts:25](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-delete.ts#L25) | Cannot verify @aws-sdk/client-s3#S3 s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEnabled, |
| 17 | `AWS-S3-007` | [lib/aws/obj-get.ts:29](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-get.ts#L29) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 18 | `AWS-S3-007` | [lib/aws/obj-get.ts:29](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-get.ts#L29) | Cannot verify @aws-sdk/client-s3#S3 s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEnabled, |
| 19 | `AWS-S3-007` | [lib/aws/obj-list.ts:19](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-list.ts#L19) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 20 | `AWS-S3-007` | [lib/aws/obj-list.ts:19](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-list.ts#L19) | Cannot verify @aws-sdk/client-s3#S3 s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEnabled, |
| 21 | `AWS-S3-007` | [lib/aws/obj-update.ts:26](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-update.ts#L26) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 22 | `AWS-S3-007` | [lib/aws/obj-update.ts:26](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-update.ts#L26) | Cannot verify @aws-sdk/client-s3#S3 s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEnabled, |
| 23 | `AWS-S3-007` | [lib/aws/obj-upload.ts:22](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-upload.ts#L22) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 24 | `AWS-S3-007` | [lib/aws/obj-upload.ts:22](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-upload.ts#L22) | Cannot verify @aws-sdk/client-s3#S3 s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEnabled, |
| 25 | `AWS-S3-007` | [scripts/aws/obj-download-to-fs.ts:37](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-download-to-fs.ts#L37) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 26 | `AWS-S3-007` | [scripts/aws/obj-download-to-fs.ts:37](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-download-to-fs.ts#L37) | Cannot verify @aws-sdk/client-s3#S3 s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEnabled, |
| 27 | `AWS-S3-007` | [scripts/aws/obj-upload-from-fs-promise.all.ts:29](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-upload-from-fs-promise.all.ts#L29) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 28 | `AWS-S3-007` | [scripts/aws/obj-upload-from-fs-promise.all.ts:29](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-upload-from-fs-promise.all.ts#L29) | Cannot verify @aws-sdk/client-s3#S3 s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEnabled, |
| 29 | `AWS-S3-007` | [scripts/aws/obj-upload-from-fs.ts:29](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-upload-from-fs.ts#L29) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 30 | `AWS-S3-007` | [scripts/aws/obj-upload-from-fs.ts:29](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-upload-from-fs.ts#L29) | Cannot verify @aws-sdk/client-s3#S3 s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEnabled, |
| 31 | `AWS-S3-008` | [lib/aws/obj-delete.ts:25](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-delete.ts#L25) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 32 | `AWS-S3-008` | [lib/aws/obj-delete.ts:25](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-delete.ts#L25) | Cannot verify @aws-sdk/client-s3#S3 maxAttempts, retryMode |
| 33 | `AWS-S3-008` | [lib/aws/obj-get.ts:29](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-get.ts#L29) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 34 | `AWS-S3-008` | [lib/aws/obj-get.ts:29](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-get.ts#L29) | Cannot verify @aws-sdk/client-s3#S3 maxAttempts, retryMode |
| 35 | `AWS-S3-008` | [lib/aws/obj-list.ts:19](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-list.ts#L19) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 36 | `AWS-S3-008` | [lib/aws/obj-list.ts:19](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-list.ts#L19) | Cannot verify @aws-sdk/client-s3#S3 maxAttempts, retryMode |
| 37 | `AWS-S3-008` | [lib/aws/obj-update.ts:26](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-update.ts#L26) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 38 | `AWS-S3-008` | [lib/aws/obj-update.ts:26](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-update.ts#L26) | Cannot verify @aws-sdk/client-s3#S3 maxAttempts, retryMode |
| 39 | `AWS-S3-008` | [lib/aws/obj-upload.ts:22](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-upload.ts#L22) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 40 | `AWS-S3-008` | [lib/aws/obj-upload.ts:22](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/lib/aws/obj-upload.ts#L22) | Cannot verify @aws-sdk/client-s3#S3 maxAttempts, retryMode |
| 41 | `AWS-S3-008` | [scripts/aws/obj-download-to-fs.ts:37](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-download-to-fs.ts#L37) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 42 | `AWS-S3-008` | [scripts/aws/obj-download-to-fs.ts:37](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-download-to-fs.ts#L37) | Cannot verify @aws-sdk/client-s3#S3 maxAttempts, retryMode |
| 43 | `AWS-S3-008` | [scripts/aws/obj-upload-from-fs-promise.all.ts:29](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-upload-from-fs-promise.all.ts#L29) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 44 | `AWS-S3-008` | [scripts/aws/obj-upload-from-fs-promise.all.ts:29](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-upload-from-fs-promise.all.ts#L29) | Cannot verify @aws-sdk/client-s3#S3 maxAttempts, retryMode |
| 45 | `AWS-S3-008` | [scripts/aws/obj-upload-from-fs.ts:29](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-upload-from-fs.ts#L29) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 46 | `AWS-S3-008` | [scripts/aws/obj-upload-from-fs.ts:29](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/scripts/aws/obj-upload-from-fs.ts#L29) | Cannot verify @aws-sdk/client-s3#S3 maxAttempts, retryMode |
| 47 | `NEXT-ACTION-001` | [components/about/admin/Form/index.tsx:409](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/about/admin/Form/index.tsx#L409) | Conditional module reachability |
| 48 | `NEXT-ACTION-001` | [components/about/admin/Form/schema.ts:5](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/about/admin/Form/schema.ts#L5) | Conditional module reachability |
| 49 | `NEXT-ACTION-001` | [components/about/admin/Form/schema.ts:47](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/about/admin/Form/schema.ts#L47) | Conditional module reachability |
| 50 | `NEXT-ACTION-001` | [components/blog/admin/Form/index.tsx:575](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/blog/admin/Form/index.tsx#L575) | Conditional module reachability |
| 51 | `NEXT-ACTION-001` | [components/blog/admin/Form/schema.ts:5](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/blog/admin/Form/schema.ts#L5) | Conditional module reachability |
| 52 | `NEXT-ACTION-001` | [components/blog/admin/Form/schema.ts:57](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/blog/admin/Form/schema.ts#L57) | Conditional module reachability |
| 53 | `NEXT-ACTION-001` | [components/laboratory/admin/Form/index.tsx:622](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/laboratory/admin/Form/index.tsx#L622) | Conditional module reachability |
| 54 | `NEXT-ACTION-001` | [components/laboratory/admin/Form/schema.ts:10](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/laboratory/admin/Form/schema.ts#L10) | Conditional module reachability |
| 55 | `NEXT-ACTION-001` | [components/laboratory/admin/Form/schema.ts:67](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/laboratory/admin/Form/schema.ts#L67) | Conditional module reachability |
| 56 | `NEXT-ACTION-001` | [components/layouts/navbar/PublicMenu\_Sheet.tsx:90](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/layouts/navbar/PublicMenu_Sheet.tsx#L90) | Conditional module reachability |
| 57 | `NEXT-ACTION-001` | [components/portfolio/admin/Form/index.tsx:548](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/portfolio/admin/Form/index.tsx#L548) | Conditional module reachability |
| 58 | `NEXT-ACTION-001` | [components/portfolio/admin/Form/schema.ts:5](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/portfolio/admin/Form/schema.ts#L5) | Conditional module reachability |
| 59 | `NEXT-ACTION-001` | [components/portfolio/admin/Form/schema.ts:52](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/portfolio/admin/Form/schema.ts#L52) | Conditional module reachability |
| 60 | `NEXT-ACTION-001` | [components/search/common/Card.tsx:311](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/common/Card.tsx#L311) | Conditional module reachability |
| 61 | `NEXT-ACTION-001` | [components/search/public/TagsFilter.tsx:48](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/public/TagsFilter.tsx#L48) | Conditional module reachability |
| 62 | `NEXT-ACTION-001` | [components/search/public/TimeLine.tsx:70](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/public/TimeLine.tsx#L70) | Conditional module reachability |
| 63 | `NEXT-ACTION-001` | [components/search/public/index.tsx:365](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/public/index.tsx#L365) | Conditional module reachability |
| 64 | `NEXT-ACTION-001` | [components/search/public/utils/filterItems\_byCats.ts:14](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/public/utils/filterItems_byCats.ts#L14) | Conditional module reachability |
| 65 | `NEXT-ACTION-001` | [components/search/public/utils/filterItems\_byTag.ts:11](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/public/utils/filterItems_byTag.ts#L11) | Conditional module reachability |
| 66 | `NEXT-ACTION-001` | [components/search/public/utils/filterItems\_byText.ts:11](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/public/utils/filterItems_byText.ts#L11) | Conditional module reachability |
| 67 | `NEXT-ACTION-001` | [components/shared/CheckList\_AtLeastOne.tsx:19](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/CheckList_AtLeastOne.tsx#L19) | Conditional module reachability |
| 68 | `NEXT-ACTION-001` | [components/shared/DatePicker.tsx:44](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/DatePicker.tsx#L44) | Conditional module reachability |
| 69 | `NEXT-ACTION-001` | [components/shared/FormMdEditor.tsx:367](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/FormMdEditor.tsx#L367) | Conditional module reachability |
| 70 | `NEXT-ACTION-001` | [components/shared/Gallery/GalleryCarousel.tsx:174](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/Gallery/GalleryCarousel.tsx#L174) | Conditional module reachability |
| 71 | `NEXT-ACTION-001` | [components/shared/Gallery/GalleryCarouselNav.tsx:143](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/Gallery/GalleryCarouselNav.tsx#L143) | Conditional module reachability |
| 72 | `NEXT-ACTION-001` | [components/shared/Gallery/GalleryCarouselNavEmbedded.tsx:157](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/Gallery/GalleryCarouselNavEmbedded.tsx#L157) | Conditional module reachability |
| 73 | `NEXT-ACTION-001` | [components/shared/MultiSelectFromList.tsx:72](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/MultiSelectFromList.tsx#L72) | Conditional module reachability |
| 74 | `NEXT-ACTION-001` | [components/shared/files/Form/index.tsx:432](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/files/Form/index.tsx#L432) | Conditional module reachability |
| 75 | `NEXT-ACTION-001` | [components/shared/files/Form/schema.ts:8](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/files/Form/schema.ts#L8) | Conditional module reachability |
| 76 | `NEXT-ACTION-001` | [components/shared/files/Form/schema.ts:55](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/files/Form/schema.ts#L55) | Conditional module reachability |
| 77 | `NEXT-ACTION-001` | [components/ui/aspect-ratio.tsx:7](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/aspect-ratio.tsx#L7) | Conditional module reachability |
| 78 | `NEXT-ACTION-001` | [components/ui/calendar.tsx:180](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/calendar.tsx#L180) | Conditional module reachability |
| 79 | `NEXT-ACTION-001` | [components/ui/calendar.tsx:180](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/calendar.tsx#L180) | Conditional module reachability |
| 80 | `NEXT-ACTION-001` | [components/ui/carousel.tsx:275](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/carousel.tsx#L275) | Conditional module reachability |
| 81 | `NEXT-ACTION-001` | [components/ui/carousel.tsx:276](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/carousel.tsx#L276) | Conditional module reachability |
| 82 | `NEXT-ACTION-001` | [components/ui/carousel.tsx:277](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/carousel.tsx#L277) | Conditional module reachability |
| 83 | `NEXT-ACTION-001` | [components/ui/carousel.tsx:278](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/carousel.tsx#L278) | Conditional module reachability |
| 84 | `NEXT-ACTION-001` | [components/ui/carousel.tsx:279](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/carousel.tsx#L279) | Conditional module reachability |
| 85 | `NEXT-ACTION-001` | [components/ui/checkbox.tsx:31](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/checkbox.tsx#L31) | Conditional module reachability |
| 86 | `NEXT-ACTION-001` | [components/ui/sheet.tsx:121](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L121) | Conditional module reachability |
| 87 | `NEXT-ACTION-001` | [components/ui/sheet.tsx:122](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L122) | Conditional module reachability |
| 88 | `NEXT-ACTION-001` | [components/ui/sheet.tsx:123](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L123) | Conditional module reachability |
| 89 | `NEXT-ACTION-001` | [components/ui/sheet.tsx:124](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L124) | Conditional module reachability |
| 90 | `NEXT-ACTION-001` | [components/ui/sheet.tsx:125](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L125) | Conditional module reachability |
| 91 | `NEXT-ACTION-001` | [components/ui/sheet.tsx:126](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L126) | Conditional module reachability |
| 92 | `NEXT-ACTION-001` | [components/ui/sheet.tsx:127](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L127) | Conditional module reachability |
| 93 | `NEXT-ACTION-001` | [components/ui/sheet.tsx:128](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L128) | Conditional module reachability |
| 94 | `NEXT-ACTION-001` | [components/ui/sheet.tsx:129](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L129) | Conditional module reachability |
| 95 | `NEXT-ACTION-001` | [components/ui/sheet.tsx:130](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L130) | Conditional module reachability |
| 96 | `NEXT-CACHE-001` | [components/about/admin/Form/index.tsx:409](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/about/admin/Form/index.tsx#L409) | Conditional module reachability |
| 97 | `NEXT-CACHE-001` | [components/about/admin/Form/schema.ts:5](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/about/admin/Form/schema.ts#L5) | Conditional module reachability |
| 98 | `NEXT-CACHE-001` | [components/about/admin/Form/schema.ts:47](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/about/admin/Form/schema.ts#L47) | Conditional module reachability |
| 99 | `NEXT-CACHE-001` | [components/blog/admin/Form/index.tsx:575](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/blog/admin/Form/index.tsx#L575) | Conditional module reachability |
| 100 | `NEXT-CACHE-001` | [components/blog/admin/Form/schema.ts:5](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/blog/admin/Form/schema.ts#L5) | Conditional module reachability |
| 101 | `NEXT-CACHE-001` | [components/blog/admin/Form/schema.ts:57](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/blog/admin/Form/schema.ts#L57) | Conditional module reachability |
| 102 | `NEXT-CACHE-001` | [components/laboratory/admin/Form/index.tsx:622](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/laboratory/admin/Form/index.tsx#L622) | Conditional module reachability |
| 103 | `NEXT-CACHE-001` | [components/laboratory/admin/Form/schema.ts:10](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/laboratory/admin/Form/schema.ts#L10) | Conditional module reachability |
| 104 | `NEXT-CACHE-001` | [components/laboratory/admin/Form/schema.ts:67](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/laboratory/admin/Form/schema.ts#L67) | Conditional module reachability |
| 105 | `NEXT-CACHE-001` | [components/layouts/navbar/PublicMenu\_Sheet.tsx:90](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/layouts/navbar/PublicMenu_Sheet.tsx#L90) | Conditional module reachability |
| 106 | `NEXT-CACHE-001` | [components/portfolio/admin/Form/index.tsx:548](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/portfolio/admin/Form/index.tsx#L548) | Conditional module reachability |
| 107 | `NEXT-CACHE-001` | [components/portfolio/admin/Form/schema.ts:5](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/portfolio/admin/Form/schema.ts#L5) | Conditional module reachability |
| 108 | `NEXT-CACHE-001` | [components/portfolio/admin/Form/schema.ts:52](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/portfolio/admin/Form/schema.ts#L52) | Conditional module reachability |
| 109 | `NEXT-CACHE-001` | [components/search/common/Card.tsx:311](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/common/Card.tsx#L311) | Conditional module reachability |
| 110 | `NEXT-CACHE-001` | [components/search/public/TagsFilter.tsx:48](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/public/TagsFilter.tsx#L48) | Conditional module reachability |
| 111 | `NEXT-CACHE-001` | [components/search/public/TimeLine.tsx:70](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/public/TimeLine.tsx#L70) | Conditional module reachability |
| 112 | `NEXT-CACHE-001` | [components/search/public/index.tsx:365](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/public/index.tsx#L365) | Conditional module reachability |
| 113 | `NEXT-CACHE-001` | [components/search/public/utils/filterItems\_byCats.ts:14](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/public/utils/filterItems_byCats.ts#L14) | Conditional module reachability |
| 114 | `NEXT-CACHE-001` | [components/search/public/utils/filterItems\_byTag.ts:11](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/public/utils/filterItems_byTag.ts#L11) | Conditional module reachability |
| 115 | `NEXT-CACHE-001` | [components/search/public/utils/filterItems\_byText.ts:11](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/search/public/utils/filterItems_byText.ts#L11) | Conditional module reachability |
| 116 | `NEXT-CACHE-001` | [components/shared/CheckList\_AtLeastOne.tsx:19](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/CheckList_AtLeastOne.tsx#L19) | Conditional module reachability |
| 117 | `NEXT-CACHE-001` | [components/shared/DatePicker.tsx:44](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/DatePicker.tsx#L44) | Conditional module reachability |
| 118 | `NEXT-CACHE-001` | [components/shared/FormMdEditor.tsx:367](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/FormMdEditor.tsx#L367) | Conditional module reachability |
| 119 | `NEXT-CACHE-001` | [components/shared/Gallery/GalleryCarousel.tsx:174](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/Gallery/GalleryCarousel.tsx#L174) | Conditional module reachability |
| 120 | `NEXT-CACHE-001` | [components/shared/Gallery/GalleryCarouselNav.tsx:143](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/Gallery/GalleryCarouselNav.tsx#L143) | Conditional module reachability |
| 121 | `NEXT-CACHE-001` | [components/shared/Gallery/GalleryCarouselNavEmbedded.tsx:157](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/Gallery/GalleryCarouselNavEmbedded.tsx#L157) | Conditional module reachability |
| 122 | `NEXT-CACHE-001` | [components/shared/MultiSelectFromList.tsx:72](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/MultiSelectFromList.tsx#L72) | Conditional module reachability |
| 123 | `NEXT-CACHE-001` | [components/shared/files/Form/index.tsx:432](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/files/Form/index.tsx#L432) | Conditional module reachability |
| 124 | `NEXT-CACHE-001` | [components/shared/files/Form/schema.ts:8](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/files/Form/schema.ts#L8) | Conditional module reachability |
| 125 | `NEXT-CACHE-001` | [components/shared/files/Form/schema.ts:55](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/files/Form/schema.ts#L55) | Conditional module reachability |
| 126 | `NEXT-CACHE-001` | [components/ui/aspect-ratio.tsx:7](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/aspect-ratio.tsx#L7) | Conditional module reachability |
| 127 | `NEXT-CACHE-001` | [components/ui/calendar.tsx:180](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/calendar.tsx#L180) | Conditional module reachability |
| 128 | `NEXT-CACHE-001` | [components/ui/calendar.tsx:180](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/calendar.tsx#L180) | Conditional module reachability |
| 129 | `NEXT-CACHE-001` | [components/ui/carousel.tsx:275](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/carousel.tsx#L275) | Conditional module reachability |
| 130 | `NEXT-CACHE-001` | [components/ui/carousel.tsx:276](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/carousel.tsx#L276) | Conditional module reachability |
| 131 | `NEXT-CACHE-001` | [components/ui/carousel.tsx:277](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/carousel.tsx#L277) | Conditional module reachability |
| 132 | `NEXT-CACHE-001` | [components/ui/carousel.tsx:278](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/carousel.tsx#L278) | Conditional module reachability |
| 133 | `NEXT-CACHE-001` | [components/ui/carousel.tsx:279](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/carousel.tsx#L279) | Conditional module reachability |
| 134 | `NEXT-CACHE-001` | [components/ui/checkbox.tsx:31](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/checkbox.tsx#L31) | Conditional module reachability |
| 135 | `NEXT-CACHE-001` | [components/ui/sheet.tsx:121](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L121) | Conditional module reachability |
| 136 | `NEXT-CACHE-001` | [components/ui/sheet.tsx:122](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L122) | Conditional module reachability |
| 137 | `NEXT-CACHE-001` | [components/ui/sheet.tsx:123](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L123) | Conditional module reachability |
| 138 | `NEXT-CACHE-001` | [components/ui/sheet.tsx:124](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L124) | Conditional module reachability |
| 139 | `NEXT-CACHE-001` | [components/ui/sheet.tsx:125](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L125) | Conditional module reachability |
| 140 | `NEXT-CACHE-001` | [components/ui/sheet.tsx:126](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L126) | Conditional module reachability |
| 141 | `NEXT-CACHE-001` | [components/ui/sheet.tsx:127](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L127) | Conditional module reachability |
| 142 | `NEXT-CACHE-001` | [components/ui/sheet.tsx:128](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L128) | Conditional module reachability |
| 143 | `NEXT-CACHE-001` | [components/ui/sheet.tsx:129](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L129) | Conditional module reachability |
| 144 | `NEXT-CACHE-001` | [components/ui/sheet.tsx:130](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/sheet.tsx#L130) | Conditional module reachability |
| 145 | `NEXT-FETCH-001` | [app/blog/\[slug\]/page.tsx:1](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/blog/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 146 | `NEXT-FETCH-001` | [app/contact/page.tsx:1](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/contact/page.tsx#L1) | Unresolved nested view calls |
| 147 | `NEXT-FETCH-001` | [app/lab/\[...slug\]/page.tsx:1](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/lab/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 148 | `NEXT-FETCH-001` | [app/page.tsx:1](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/page.tsx#L1) | Unresolved nested view calls |
| 149 | `NEXT-FETCH-001` | [app/portfolio/\[...slug\]/page.tsx:1](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/portfolio/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 150 | `NEXT-HANDLER-001` | [app/api/ai/deepseek/route.ts:12](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/ai/deepseek/route.ts#L12) | Unresolved result flow for POST |
| 151 | `NEXT-HANDLER-001` | [app/api/ai/openai/route.ts:12](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/ai/openai/route.ts#L12) | Unresolved result flow for POST |
| 152 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:12](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/auth/%5B...nextauth%5D/route.ts#L12) | Unresolved entry GET |
| 153 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:12](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/auth/%5B...nextauth%5D/route.ts#L12) | Unresolved entry POST |
| 154 | `NEXT-HANDLER-001` | [app/api/data/\[\[...query\]\]/route.ts:59](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/data/%5B%5B...query%5D%5D/route.ts#L59) | Unresolved result flow for GET |
| 155 | `NEXT-HANDLER-001` | [app/api/data/\[\[...query\]\]/route.ts:138](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/data/%5B%5B...query%5D%5D/route.ts#L138) | Unresolved result flow for POST |
| 156 | `NEXT-HANDLER-001` | [app/api/data/\[\[...query\]\]/route.ts:247](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/data/%5B%5B...query%5D%5D/route.ts#L247) | Unresolved result flow for PUT |
| 157 | `NEXT-HANDLER-001` | [app/api/data/\[\[...query\]\]/route.ts:383](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/data/%5B%5B...query%5D%5D/route.ts#L383) | Unresolved result for PATCH |
| 158 | `NEXT-HANDLER-001` | [app/api/data/\[\[...query\]\]/route.ts:386](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/data/%5B%5B...query%5D%5D/route.ts#L386) | Unresolved result flow for DELETE |
| 159 | `NEXT-HANDLER-001` | [app/api/files/mongodb/\[\[...query\]\]/route.ts:25](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/mongodb/%5B%5B...query%5D%5D/route.ts#L25) | Unresolved result flow for GET |
| 160 | `NEXT-HANDLER-001` | [app/api/files/mongodb/\[\[...query\]\]/route.ts:121](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/mongodb/%5B%5B...query%5D%5D/route.ts#L121) | Unresolved result flow for POST |
| 161 | `NEXT-HANDLER-001` | [app/api/files/mongodb/\[\[...query\]\]/route.ts:214](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/mongodb/%5B%5B...query%5D%5D/route.ts#L214) | Unresolved result flow for PATCH |
| 162 | `NEXT-HANDLER-001` | [app/api/files/mongodb/\[\[...query\]\]/route.ts:353](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/mongodb/%5B%5B...query%5D%5D/route.ts#L353) | Unresolved result flow for DELETE |
| 163 | `NEXT-HANDLER-001` | [app/api/files/vercel/route.tsx:12](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/vercel/route.tsx#L12) | Unresolved result flow for POST |
| 164 | `NEXT-HANDLER-001` | [app/api/files/vercel/route.tsx:63](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/vercel/route.tsx#L63) | Unresolved result flow for GET |
| 165 | `NEXT-HANDLER-001` | [app/api/files/vercel/route.tsx:75](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/vercel/route.tsx#L75) | Unresolved result flow for DELETE |
| 166 | `NEXT-HANDLER-001` | [app/api/posts/\[\[...id\]\]/route.ts:45](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/posts/%5B%5B...id%5D%5D/route.ts#L45) | Unresolved result flow for GET |
| 167 | `NEXT-HANDLER-001` | [app/api/posts/\[\[...id\]\]/route.ts:60](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/posts/%5B%5B...id%5D%5D/route.ts#L60) | Unresolved result flow for POST |
| 168 | `NEXT-HANDLER-001` | [app/api/posts/\[\[...id\]\]/route.ts:80](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/posts/%5B%5B...id%5D%5D/route.ts#L80) | Unresolved result flow for PUT |
| 169 | `NEXT-HANDLER-001` | [app/api/posts/\[\[...id\]\]/route.ts:109](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/posts/%5B%5B...id%5D%5D/route.ts#L109) | Unresolved result flow for PATCH |
| 170 | `NEXT-HANDLER-001` | [app/api/posts/\[\[...id\]\]/route.ts:137](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/posts/%5B%5B...id%5D%5D/route.ts#L137) | Unresolved result flow for DELETE |
| 171 | `NEXT-HANDLER-001` | [app/api/session-info/route.ts:5](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/session-info/route.ts#L5) | Unresolved result flow for GET |
| 172 | `NEXT-HANDLER-001` | [app/api/users/\[id\]/data/route.ts:16](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/users/%5Bid%5D/data/route.ts#L16) | Unresolved result flow for GET |
| 173 | `NEXT-HANDLER-001` | [app/api/users/\[id\]/posts/route.ts:15](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/users/%5Bid%5D/posts/route.ts#L15) | Unresolved result flow for GET |
| 174 | `NEXT-HEADER-001` | [next.config.ts:72](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/next.config.ts#L72) | Unresolved collection headers |
| 175 | `NEXT-IMAGE-001` | [components/about/public/BusinessCard/index.tsx:80](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/about/public/BusinessCard/index.tsx#L80) | Cannot verify next/image#default width, height |
| 176 | `NEXT-IMAGE-001` | [components/pages/admin/Card.tsx:52](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/pages/admin/Card.tsx#L52) | Cannot verify next/image#default width, height |
| 177 | `NEXT-IMAGE-001` | [components/shared/DisplayFileImage.tsx:34](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/DisplayFileImage.tsx#L34) | Cannot verify next/image#default width, height |
| 178 | `NEXT-IMAGE-001` | [components/shared/DisplayFileImage.tsx:45](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/DisplayFileImage.tsx#L45) | Cannot verify next/image#default width, height |
| 179 | `NEXT-IMAGE-001` | [components/shared/DisplayFileImageOrEmbed.tsx:99](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/DisplayFileImageOrEmbed.tsx#L99) | Cannot verify next/image#default width, height |
| 180 | `NEXT-IMAGE-001` | [components/shared/DisplayFileImageOrEmbed.tsx:113](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/DisplayFileImageOrEmbed.tsx#L113) | Cannot verify next/image#default width, height |
| 181 | `NEXT-IMAGE-001` | [components/shared/DisplayFileImageWithSuspense.tsx:19](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/DisplayFileImageWithSuspense.tsx#L19) | Cannot verify next/image#default width, height |
| 182 | `NEXT-IMAGE-001` | [components/shared/DisplayFileImageWithSuspense.tsx:55](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/DisplayFileImageWithSuspense.tsx#L55) | Cannot verify next/image#default width, height |
| 183 | `NEXT-IMAGE-001` | [components/shared/DisplayIcon.tsx:39](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/DisplayIcon.tsx#L39) | Cannot verify next/image#default width, height |
| 184 | `NEXT-IMAGE-001` | [components/shared/IconCircleWrapper.tsx:38](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/IconCircleWrapper.tsx#L38) | Cannot verify next/image#default width, height |
| 185 | `NEXT-IMAGE-001` | [components/shared/IconImageBased.tsx:41](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/IconImageBased.tsx#L41) | Cannot verify next/image#default width, height |
| 186 | `NEXT-IMAGE-001` | [components/shared/LogoCircleWrapper.tsx:38](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/LogoCircleWrapper.tsx#L38) | Cannot verify next/image#default width, height |
| 187 | `NEXT-IMAGE-001` | [components/shared/files/Form/index.tsx:252](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/shared/files/Form/index.tsx#L252) | Cannot verify next/image#default width, height |
| 188 | `NEXT-ISR-001` | [app/api/ai/deepseek/route.ts:12](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/ai/deepseek/route.ts#L12) | Unresolved invocation target |
| 189 | `NEXT-ISR-001` | [app/api/ai/openai/route.ts:12](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/ai/openai/route.ts#L12) | Unresolved invocation target |
| 190 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:12](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/auth/%5B...nextauth%5D/route.ts#L12) | Unresolved entry GET |
| 191 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:12](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/auth/%5B...nextauth%5D/route.ts#L12) | Unresolved entry POST |
| 192 | `NEXT-ISR-001` | [app/api/data/\[\[...query\]\]/route.ts:59](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/data/%5B%5B...query%5D%5D/route.ts#L59) | Unsupported invocation path |
| 193 | `NEXT-ISR-001` | [app/api/data/\[\[...query\]\]/route.ts:138](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/data/%5B%5B...query%5D%5D/route.ts#L138) | Unsupported invocation path |
| 194 | `NEXT-ISR-001` | [app/api/data/\[\[...query\]\]/route.ts:247](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/data/%5B%5B...query%5D%5D/route.ts#L247) | Unsupported invocation path |
| 195 | `NEXT-ISR-001` | [app/api/data/\[\[...query\]\]/route.ts:382](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/data/%5B%5B...query%5D%5D/route.ts#L382) | Unsupported invocation path |
| 196 | `NEXT-ISR-001` | [app/api/data/\[\[...query\]\]/route.ts:386](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/data/%5B%5B...query%5D%5D/route.ts#L386) | Unsupported invocation path |
| 197 | `NEXT-ISR-001` | [app/api/files/mongodb/\[\[...query\]\]/route.ts:25](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/mongodb/%5B%5B...query%5D%5D/route.ts#L25) | Unsupported invocation path |
| 198 | `NEXT-ISR-001` | [app/api/files/mongodb/\[\[...query\]\]/route.ts:121](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/mongodb/%5B%5B...query%5D%5D/route.ts#L121) | Unsupported invocation path |
| 199 | `NEXT-ISR-001` | [app/api/files/mongodb/\[\[...query\]\]/route.ts:214](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/mongodb/%5B%5B...query%5D%5D/route.ts#L214) | Unsupported invocation path |
| 200 | `NEXT-ISR-001` | [app/api/files/mongodb/\[\[...query\]\]/route.ts:353](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/mongodb/%5B%5B...query%5D%5D/route.ts#L353) | Unsupported invocation path |
| 201 | `NEXT-ISR-001` | [app/api/files/vercel/route.tsx:12](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/vercel/route.tsx#L12) | Unresolved invocation target |
| 202 | `NEXT-ISR-001` | [app/api/files/vercel/route.tsx:63](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/vercel/route.tsx#L63) | Unresolved invocation target |
| 203 | `NEXT-ISR-001` | [app/api/files/vercel/route.tsx:75](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/files/vercel/route.tsx#L75) | Unresolved invocation target |
| 204 | `NEXT-ISR-001` | [app/api/posts/\[\[...id\]\]/route.ts:45](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/posts/%5B%5B...id%5D%5D/route.ts#L45) | Unsupported invocation expression |
| 205 | `NEXT-ISR-001` | [app/api/posts/\[\[...id\]\]/route.ts:60](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/posts/%5B%5B...id%5D%5D/route.ts#L60) | Unresolved invocation target |
| 206 | `NEXT-ISR-001` | [app/api/posts/\[\[...id\]\]/route.ts:80](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/posts/%5B%5B...id%5D%5D/route.ts#L80) | Unsupported invocation expression |
| 207 | `NEXT-ISR-001` | [app/api/posts/\[\[...id\]\]/route.ts:109](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/posts/%5B%5B...id%5D%5D/route.ts#L109) | Unresolved invocation target |
| 208 | `NEXT-ISR-001` | [app/api/posts/\[\[...id\]\]/route.ts:137](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/posts/%5B%5B...id%5D%5D/route.ts#L137) | Unsupported invocation path |
| 209 | `NEXT-ISR-001` | [app/api/session-info/route.ts:5](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/session-info/route.ts#L5) | Unresolved invocation target |
| 210 | `NEXT-ISR-001` | [app/api/users/\[id\]/data/route.ts:16](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/users/%5Bid%5D/data/route.ts#L16) | Unsupported invocation path |
| 211 | `NEXT-ISR-001` | [app/api/users/\[id\]/posts/route.ts:15](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/api/users/%5Bid%5D/posts/route.ts#L15) | Unsupported invocation path |
| 212 | `NEXT-LINK-001` | [app/not-found.tsx:13](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/not-found.tsx#L13) | Cannot verify next/link#default href, as |
| 213 | `NEXT-LINK-001` | [components/layouts/navbar/PublicMenu\_Desktop.tsx:26](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/layouts/navbar/PublicMenu_Desktop.tsx#L26) | Cannot verify next/link#default href, as |
| 214 | `NEXT-LINK-001` | [components/layouts/navbar/PublicMenu\_Desktop.tsx:62](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/layouts/navbar/PublicMenu_Desktop.tsx#L62) | Cannot verify next/link#default href, as |
| 215 | `NEXT-LINK-001` | [components/layouts/navbar/PublicMenu\_Sheet.tsx:61](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/layouts/navbar/PublicMenu_Sheet.tsx#L61) | Cannot verify next/link#default href, as |
| 216 | `NEXT-LINK-001` | [components/layouts/navbar/Search\_Button.tsx:17](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/layouts/navbar/Search_Button.tsx#L17) | Cannot verify next/link#default href, as |
| 217 | `NEXT-LINK-001` | [components/ui/navigation-menu.tsx:136](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/navigation-menu.tsx#L136) | Cannot verify next/link#default href, as |
| 218 | `NEXT-RENDER-001` | [app/blog/\[slug\]/page.tsx:120](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/blog/%5Bslug%5D/page.tsx#L120) | Unresolved return for generateStaticParams |
| 219 | `NEXT-RENDER-001` | [app/lab/\[...slug\]/page.tsx:23](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/lab/%5B...slug%5D/page.tsx#L23) | Unresolved return for generateStaticParams |
| 220 | `NEXT-RENDER-001` | [app/portfolio/\[...slug\]/page.tsx:22](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/portfolio/%5B...slug%5D/page.tsx#L22) | Unresolved return for generateStaticParams |
| 221 | `NEXT-RSC-001` | [app/blog/\[slug\]/page.tsx:1](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/blog/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 222 | `NEXT-RSC-001` | [app/contact/page.tsx:1](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/contact/page.tsx#L1) | Unresolved nested view calls |
| 223 | `NEXT-RSC-001` | [app/lab/\[...slug\]/page.tsx:1](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/lab/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 224 | `NEXT-RSC-001` | [app/page.tsx:1](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/page.tsx#L1) | Unresolved nested view calls |
| 225 | `NEXT-RSC-001` | [app/portfolio/\[...slug\]/page.tsx:1](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/app/portfolio/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 226 | `RESEND-004` | [components/contact/\_contact.actions.ts:33](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/contact/_contact.actions.ts#L33) | Unresolved argument of resend#Resend |
| 227 | `RHF-001` | [components/ui/form.tsx:36](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/form.tsx#L36) | Cannot verify react-hook-form#Controller render |
| 228 | `RHF-010` | [components/ui/form.tsx:36](https://github.com/pa4080/spasov-me/blob/7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c/components/ui/form.tsx#L36) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.6 | 0 | 323 | 179 | 1,139 |
| `react` | 19.2.6 | 0 | 198 | 0 | 0 |
| `zod` | 4.3.6 | 0 | 97 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.699.0 | 0 | 0 | 46 | 0 |
| `react-hook-form` | 7.71.2 | 0 | 40 | 2 | 0 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 18 |
| `resend` | 6.5.2 | 0 | 4 | 1 | 0 |
| `mongoose` | 8.15.2 | 0 | 0 | 0 | 2 |
| `next-auth` | 5.0.0-beta.30 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.6 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **662** | **228** | **1,160** |

<details>
<summary>Results by rule (61 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 8 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 6 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 16 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 16 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 18 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 56 | 49 | 473 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 32 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 49 | 529 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 46 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 18 | 5 | 1 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 19 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 24 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 2 | 1 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 13 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 24 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 17 | 6 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 24 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 3 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 147 | 5 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 24 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 34 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 22 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 69 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 35 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 75 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 2 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 2 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 8 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 8 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 8 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 8 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 8 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 11 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 10 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 10 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 65 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `date-fns` 3.6.0 (rules cover 4.x), `mongoose` 8.15.2 (rules cover 9.x), `next-auth` 5.0.0-beta.30 (rules cover 4.x), `tailwindcss` 3.4.17 (rules cover 4.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 106 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/compat`, `@eslint/eslintrc`, `@eslint/js`, `@hookform/resolvers`, `@next/bundle-analyzer`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@react-email/render`, `@tailwindcss/aspect-ratio`, `@tailwindcss/forms`, `@tailwindcss/line-clamp`, `@tailwindcss/typography`, `@types/eslint`, `@types/hyphen`, `@types/mime-types`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@uiw/react-md-editor`, `@upstash/redis`, `@vercel/blob`, `@vercel/edge-config`, `@wrksz/themes`, `autoprefixer`, `babel-plugin-react-compiler`, `baseline-browser-mapping`, `class-variance-authority`, `clsx`, `cmdk`, `cssnano`, `dotenv-cli`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-import-resolver-alias`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `hastscript`, `husky`, `hyphen`, `image-size`, `lint-staged`, `lucide-react`, `mdx-prism`, `mime-types`, `mongodb`, `postcss`, `postcss-flexbugs-fixes`, `postcss-import`, `prettier`, `prettier-plugin-tailwindcss`, `react-day-picker`, `react-google-recaptcha-v3`, `react-icons`, `react-responsive`, `rehype-autolink-headings`, `rehype-external-links`, `rehype-format`, `rehype-prism`, `rehype-prism-plus`, `rehype-slug`, `rehype-stringify`, `remark-directive`, `remark-gfm`, `remark-parse`, `remark-rehype`, `remark-toc`, `sass`, `sass-loader`, `sharp`, `slugify`, `stylelint`, `stylelint-config-standard`, `stylelint-order`, `stylelint-scss`, `tailwind-merge`, `tailwindcss-animate`, `ts-node`, `typescript`, `typescript-eslint`, `typescript-plugin-css-modules`, `unified`, `unist-util-visit`, `vercel`, `webpack`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/pa4080/spasov-me.git
cd spasov-me
git checkout 7f9dfbf9d6e4f46eb08a1d1189bb4a5be2e5ea0c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
