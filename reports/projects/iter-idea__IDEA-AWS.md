# iter-idea/IDEA-AWS

The scan reported no problems. 20 of the 39 checks stayed open.

| | |
|---|---|
| Project | [iter-idea/IDEA-AWS](https://github.com/iter-idea/IDEA-AWS), "AWS wrappers to use in IDEA's back-ends" |
| Commit | [`867ab5a`](https://github.com/iter-idea/IDEA-AWS/tree/867ab5a8f67628dca34dbc9c305a3fb5a638882e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 23 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 39 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 9 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10 | The rule does not concern this place or the installed version |
| **Total** | **39** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [iter-idea__IDEA-AWS.csv](iter-idea__IDEA-AWS.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/s3.ts:59](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L59) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/s3.ts:86](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L86) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/s3.ts:103](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L103) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/s3.ts:122](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L122) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/s3.ts:137](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L137) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [src/s3.ts:173](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L173) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 7 | `AWS-S3-004` | [src/s3.ts:181](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L181) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 8 | `AWS-S3-004` | [src/s3.ts:190](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L190) | Cannot verify @aws-sdk/client-s3#ListObjectsCommand Bucket |
| 9 | `AWS-S3-004` | [src/s3.ts:211](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L211) | Cannot verify @aws-sdk/client-s3#ListObjectVersionsCommand Bucket |
| 10 | `AWS-S3-004` | [src/s3.ts:232](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L232) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 11 | `AWS-S3-005` | [src/s3.ts:59](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L59) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 12 | `AWS-S3-005` | [src/s3.ts:86](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L86) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 13 | `AWS-S3-005` | [src/s3.ts:103](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L103) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 14 | `AWS-S3-005` | [src/s3.ts:122](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L122) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Key |
| 15 | `AWS-S3-005` | [src/s3.ts:137](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L137) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 16 | `AWS-S3-005` | [src/s3.ts:173](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L173) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 17 | `AWS-S3-005` | [src/s3.ts:181](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L181) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 18 | `AWS-S3-005` | [src/s3.ts:232](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/s3.ts#L232) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 19 | `NODEMAILER-004` | [src/ses.ts:164](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/ses.ts#L164) | Cannot verify nodemailer#createTransport SES.sesClient |
| 20 | `NODEMAILER-011` | [src/ses.ts:164](https://github.com/iter-idea/IDEA-AWS/blob/867ab5a8f67628dca34dbc9c305a3fb5a638882e/src/ses.ts#L164) | Cannot verify nodemailer#createTransport otp.code, otp.origin |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@aws-sdk/client-s3` | 3.1045.0 | 0 | 3 | 18 | 8 |
| `nodemailer` | 10.2.1 | 0 | 6 | 2 | 2 |
| **Total** | | **0** | **9** | **20** | **10** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 10 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 8 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 8 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-lambda-powertools/metrics`, `@aws-lambda-powertools/tracer`, `@hyzyla/pdfium`, `@tsconfig/node24`, `@types/aws-lambda`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `eslint`, `idea-toolbox`, `jpeg-js`, `nanoid`, `source-map-support`, `typedoc`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/iter-idea/IDEA-AWS.git
cd IDEA-AWS
git checkout 867ab5a8f67628dca34dbc9c305a3fb5a638882e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
