# maioradv/nestjs-core

The scan reported no problems. 13 of the 42 checks stayed open.

| | |
|---|---|
| Project | [maioradv/nestjs-core](https://github.com/maioradv/nestjs-core), "NestJS helpers by MaiorADV" |
| Commit | [`1d44fb1`](https://github.com/maioradv/nestjs-core/tree/1d44fb13bff36057adfd5be8aed08dd639957b1e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 88 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 42 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 22 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **42** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [maioradv__nestjs-core.csv](maioradv__nestjs-core.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [lib/providers/s3.service.ts:62](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/s3.service.ts#L62) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [lib/providers/s3.service.ts:89](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/s3.service.ts#L89) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 3 | `AWS-S3-004` | [lib/providers/s3.service.ts:99](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/s3.service.ts#L99) | Cannot verify @aws-sdk/client-s3#ListObjectsCommand Bucket |
| 4 | `AWS-S3-004` | [lib/providers/s3.service.ts:110](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/s3.service.ts#L110) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 5 | `AWS-S3-004` | [lib/providers/s3.service.ts:139](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/s3.service.ts#L139) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 6 | `AWS-S3-004` | [lib/providers/s3.service.ts:177](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/s3.service.ts#L177) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 7 | `AWS-S3-005` | [lib/providers/s3.service.ts:177](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/s3.service.ts#L177) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 8 | `NODEMAILER-003` | [lib/providers/mailer.service.ts:16](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/mailer.service.ts#L16) | Cannot verify nodemailer#createTransport SES.ses |
| 9 | `NODEMAILER-004` | [lib/providers/mailer.service.ts:16](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/mailer.service.ts#L16) | Cannot verify nodemailer#createTransport SES.sesClient |
| 10 | `NODEMAILER-007` | [lib/providers/mailer.service.ts:16](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/mailer.service.ts#L16) | Cannot verify nodemailer#createTransport pool |
| 11 | `NODEMAILER-008` | [lib/providers/mailer.service.ts:16](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/mailer.service.ts#L16) | Cannot verify nodemailer#createTransport sendmail, streamTransport, jsonTransport, SES |
| 12 | `NODEMAILER-009` | [lib/providers/mailer.service.ts:16](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/mailer.service.ts#L16) | Cannot verify nodemailer#createTransport secure |
| 13 | `NODEMAILER-010` | [lib/providers/mailer.service.ts:16](https://github.com/maioradv/nestjs-core/blob/1d44fb13bff36057adfd5be8aed08dd639957b1e/lib/providers/mailer.service.ts#L16) | Cannot verify nodemailer#createTransport tls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 18 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1123.0 | 0 | 3 | 7 | 7 |
| `nodemailer` | 10.5.0 | 0 | 1 | 6 | 0 |
| `@nestjs/config` | 12.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/graphql` | 14.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/swagger` | 12.0.1 | 0 | 0 | 0 | 0 |
| `bullmq` | 6.7.14 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **22** | **13** | **7** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 6 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 2 | 1 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 6 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 4 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/config`, `@nestjs/graphql`, `@nestjs/swagger`, `bullmq` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/cache-manager`, `@nestjs/throttler`, so their rules did not run.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@maioradv/accounts-lib`, `@maioradv/notifications-lib`, `@maioradv/types`, `@nestjs/common`, `@nestjs/mcp`, `@nestjs/platform-express`, `@types/bcrypt`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/request-ip`, `bcrypt`, `class-transformer`, `class-validator`, `file-type`, `handlebars`, `image-size`, `nest-winston`, `reflect-metadata`, `request-ip`, `sharp`, `ts-node`, `typescript`, `winston`, `winston-daily-rotate-file`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/maioradv/nestjs-core.git
cd nestjs-core
git checkout 1d44fb13bff36057adfd5be8aed08dd639957b1e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
