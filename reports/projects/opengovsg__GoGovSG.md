# opengovsg/GoGovSG

The scan reported no problems. 53 of the 308 checks stayed open.

| | |
|---|---|
| Project | [opengovsg/GoGovSG](https://github.com/opengovsg/GoGovSG), "Link shortener for Singapore government." |
| Commit | [`424da85`](https://github.com/opengovsg/GoGovSG/tree/424da854f2ebbbc2887f96852da003e10d1b09e9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 539 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 308 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 126 | The code follows the rule |
| Open | 53 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 129 | The rule does not concern this place or the installed version |
| **Total** | **308** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [opengovsg__GoGovSG.csv](opengovsg__GoGovSG.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 45 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **53** | |

<details>
<summary>All 53 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/server/services/aws.ts:60](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/services/aws.ts#L60) | Cannot verify @aws-sdk/client-s3#PutObjectAclCommand Bucket |
| 2 | `AWS-S3-004` | [src/server/services/aws.ts:76](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/services/aws.ts#L76) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-005` | [src/server/services/aws.ts:60](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/services/aws.ts#L60) | Cannot verify @aws-sdk/client-s3#PutObjectAclCommand Key |
| 4 | `AWS-S3-005` | [src/server/services/aws.ts:76](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/services/aws.ts#L76) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 5 | `AWS-S3-007` | [src/server/inversify.config.ts:214](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/inversify.config.ts#L214) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 6 | `AWS-S3-007` | [src/server/inversify.config.ts:246](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/inversify.config.ts#L246) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 7 | `AWS-S3-008` | [src/server/inversify.config.ts:214](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/inversify.config.ts#L214) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 8 | `AWS-S3-008` | [src/server/inversify.config.ts:246](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/inversify.config.ts#L246) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 9 | `EXPRESS-005` | [src/server/index.ts:237](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/index.ts#L237) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [src/server/util/\_\_tests\_\_/handleUriError.test.ts:19](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/util/__tests__/handleUriError.test.ts#L19) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [test/server/api/setup.ts:75](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/test/server/api/setup.ts#L75) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-010` | [src/server/index.ts:188](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/index.ts#L188) | A condition decides whether express#default runs |
| 13 | `EXPRESS-011` | [src/server/index.ts:188](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/index.ts#L188) | A condition decides whether express#default runs |
| 14 | `EXPRESS-022` | [src/server/api/\_\_tests\_\_/expressJoiValidationQuerySupport.test.ts:13](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/__tests__/expressJoiValidationQuerySupport.test.ts#L13) | Unresolved argument of express#default |
| 15 | `EXPRESS-022` | [src/server/api/admin-v1/index.ts:19](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/admin-v1/index.ts#L19) | Unresolved argument of express#default.Router |
| 16 | `EXPRESS-022` | [src/server/api/callback.ts:26](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/callback.ts#L26) | Unresolved argument of express#default.Router |
| 17 | `EXPRESS-022` | [src/server/api/directory.ts:29](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/directory.ts#L29) | Unresolved argument of express#default.Router |
| 18 | `EXPRESS-022` | [src/server/api/external-v1/index.ts:40](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/external-v1/index.ts#L40) | Unresolved argument of express#default.Router |
| 19 | `EXPRESS-022` | [src/server/api/external-v1/index.ts:47](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/external-v1/index.ts#L47) | Unresolved argument of express#default.Router |
| 20 | `EXPRESS-022` | [src/server/api/ga.ts:13](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/ga.ts#L13) | Unresolved argument of express#default.Router |
| 21 | `EXPRESS-022` | [src/server/api/link-audit.ts:35](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/link-audit.ts#L35) | Unresolved argument of express#default.Router |
| 22 | `EXPRESS-022` | [src/server/api/link-statistics.ts:35](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/link-statistics.ts#L35) | Unresolved argument of express#default.Router |
| 23 | `EXPRESS-022` | [src/server/api/links.ts:15](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/links.ts#L15) | Unresolved argument of express#default.Router |
| 24 | `EXPRESS-022` | [src/server/api/login/index.ts:25](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/login/index.ts#L25) | Unresolved argument of express#default.Router |
| 25 | `EXPRESS-022` | [src/server/api/login/index.ts:27](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/login/index.ts#L27) | Unresolved argument of express#default.Router |
| 26 | `EXPRESS-022` | [src/server/api/login/index.ts:32](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/login/index.ts#L32) | Unresolved argument of express#default.Router |
| 27 | `EXPRESS-022` | [src/server/api/login/index.ts:42](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/login/index.ts#L42) | Unresolved argument of express#default.Router |
| 28 | `EXPRESS-022` | [src/server/api/login/index.ts:51](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/login/index.ts#L51) | Unresolved argument of express#default.Router |
| 29 | `EXPRESS-022` | [src/server/api/logout.ts:11](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/logout.ts#L11) | Unresolved argument of express#default.Router |
| 30 | `EXPRESS-022` | [src/server/api/qrcode.ts:43](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/qrcode.ts#L43) | Unresolved argument of express#default.Router |
| 31 | `EXPRESS-022` | [src/server/api/sso/index.ts:27](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/sso/index.ts#L27) | A condition decides whether express#default.Router runs |
| 32 | `EXPRESS-022` | [src/server/api/sso/index.ts:32](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/sso/index.ts#L32) | A condition decides whether express#default.Router runs |
| 33 | `EXPRESS-022` | [src/server/api/statistics.ts:15](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/statistics.ts#L15) | Unresolved argument of express#default.Router |
| 34 | `EXPRESS-022` | [src/server/api/user/index.ts:99](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L99) | Unresolved argument of express#default.Router |
| 35 | `EXPRESS-022` | [src/server/api/user/index.ts:117](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L117) | Unresolved argument of express#default.Router |
| 36 | `EXPRESS-022` | [src/server/api/user/index.ts:131](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L131) | Unresolved argument of express#default.Router |
| 37 | `EXPRESS-022` | [src/server/api/user/index.ts:144](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L144) | Unresolved argument of express#default.Router |
| 38 | `EXPRESS-022` | [src/server/api/user/index.ts:159](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L159) | Unresolved argument of express#default.Router |
| 39 | `EXPRESS-022` | [src/server/api/user/index.ts:165](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L165) | Unresolved argument of express#default.Router |
| 40 | `EXPRESS-022` | [src/server/api/user/index.ts:171](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L171) | Unresolved argument of express#default.Router |
| 41 | `EXPRESS-022` | [src/server/api/user/index.ts:177](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L177) | Unresolved argument of express#default.Router |
| 42 | `EXPRESS-022` | [src/server/api/user/index.ts:179](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L179) | Unresolved argument of express#default.Router |
| 43 | `EXPRESS-022` | [src/server/api/user/index.ts:181](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L181) | Unresolved argument of express#default.Router |
| 44 | `EXPRESS-022` | [src/server/api/user/index.ts:187](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L187) | Unresolved argument of express#default.Router |
| 45 | `EXPRESS-022` | [src/server/api/user/index.ts:189](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L189) | Unresolved argument of express#default.Router |
| 46 | `EXPRESS-022` | [src/server/api/user/index.ts:191](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/api/user/index.ts#L191) | Unresolved argument of express#default.Router |
| 47 | `EXPRESS-022` | [src/server/index.ts:238](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/index.ts#L238) | Unresolved argument of express#default |
| 48 | `NODEMAILER-003` | [src/server/services/email.ts:58](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/services/email.ts#L58) | Cannot verify nodemailer#default.createTransport SES.ses |
| 49 | `NODEMAILER-004` | [src/server/services/email.ts:58](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/services/email.ts#L58) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 50 | `NODEMAILER-007` | [src/server/services/email.ts:58](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/services/email.ts#L58) | Cannot verify nodemailer#default.createTransport pool |
| 51 | `NODEMAILER-008` | [src/server/services/email.ts:58](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/services/email.ts#L58) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 52 | `NODEMAILER-009` | [src/server/services/email.ts:58](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/services/email.ts#L58) | Cannot verify nodemailer#default.createTransport secure |
| 53 | `NODEMAILER-010` | [src/server/services/email.ts:58](https://github.com/opengovsg/GoGovSG/blob/424da854f2ebbbc2887f96852da003e10d1b09e9/src/server/services/email.ts#L58) | Cannot verify nodemailer#default.createTransport tls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 44 | 39 | 12 |
| `react` | 17.0.2 | 0 | 0 | 0 | 94 |
| `supertest` | 7.3.2 | 0 | 71 | 0 | 0 |
| `helmet` | 4.6.0 | 0 | 0 | 0 | 15 |
| `@aws-sdk/client-s3` | 3.1190.0 | 0 | 3 | 8 | 2 |
| `nodemailer` | 10.6.7 | 0 | 2 | 6 | 0 |
| `react-i18next` | 17.1.13 | 0 | 0 | 0 | 4 |
| `i18next` | 27.2.13 | 0 | 2 | 0 | 0 |
| `sequelize` | 6.37.8 | 0 | 2 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 17.0.2 | 0 | 0 | 0 | 1 |
| `redis` | 3.1.2 | 0 | 0 | 0 | 1 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **126** | **53** | **129** |

<details>
<summary>Results by rule (58 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 2 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 2 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 2 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 1 | 2 | 0 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 3 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 20 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 12 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 1 | 4 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 1 | 4 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 3 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 8 | 34 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 3 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 2 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 43 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 44 |
| [`REACT-DOM-004`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 3 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-006`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 21 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 28 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 21 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 4.6.0 (rules cover 9.x), `react` 17.0.2 (rules cover 19.x), `react-dom` 17.0.2 (rules cover 19.x), `react-i18next` 17.1.13 (rules cover 18.x), `redis` 3.1.2 (rules cover 6.x).
- **No matching code.** The rules for `date-fns`, `zod` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@aws-sdk/client-s3`, `pg`, so their rules did not run.
- **No rule pack.** 136 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-sqs`, `@aws-sdk/lib-storage`, `@babel/core`, `@babel/plugin-transform-class-properties`, `@babel/preset-env`, `@babel/preset-react`, `@commitlint/cli`, `@commitlint/config-conventional`, `@datadog/browser-rum`, `@datadog/datadog-ci`, `@material-ui/core`, `@material-ui/lab`, `@opengovsg/confetti`, `@opengovsg/validators`, `@playwright/test`, `@redux-devtools/extension`, `@swc/core`, `@swc/jest`, `@types/bcrypt`, `@types/body-parser`, `@types/chart.js`, `@types/cloudmersive-virus-api-client`, `@types/connect-redis`, `@types/cookie-parser`, `@types/cookie-session`, `@types/d3`, `@types/express`, `@types/express-fileupload`, `@types/express-session`, `@types/file-saver`, `@types/history`, `@types/jest`, `@types/lodash`, `@types/morgan`, `@types/node`, `@types/papaparse`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/react-redux`, `@types/react-router-dom`, `@types/redis`, `@types/redis-mock`, `@types/sanitize-html`, `@types/supertest`, `@types/ua-parser-js`, `@types/upng-js`, `@types/validator`, `archiver`, `auto-changelog`, `babel-loader`, `babel-polyfill`, `bcrypt`, `body-parser`, `chart.js`, `cheerio`, `classnames`, `clean-webpack-plugin`, `cloudmersive-virus-api-client`, `commitizen`, `concurrently`, `connect-redis`, `cookie-session`, `copy-to-clipboard`, `copyfiles`, `core-js`, `cross-fetch`, `csv-parse`, `cz-conventional-changelog`, `date-fns-tz`, `dd-trace`, `dotenv`, `ejs`, `eslint`, `eslint-plugin-import`, `express-fileupload`, `express-joi-validation`, `express-rate-limit`, `express-session`, `file-saver`, `file-type`, `form-data`, `history`, `hot-shots`, `html-webpack-plugin`, `husky`, `i18next-http-backend`, `inversify`, `jest`, `joi`, `jsqr`, `lint-staged`, `lodash`, `minimatch`, `moment`, `moment-timezone`, `morgan`, `nanoid`, `node-mocks-http`, `openid-client`, `osls`, `oxfmt`, `oxlint`, `oxlint-plugin-eslint`, `oxlint-tsgolint`, `papaparse`, `path-browserify`, `pg-connection-string`, `qrcode`, `querystring-es3`, `react-chartjs-2`, `react-ga`, `react-redux`, `react-router-dom`, `react-typed`, `redis-mock`, `redux`, `redux-thunk`, `reflect-metadata`, `regenerator-runtime`, `sanitize-html`, `sequelize-cli`, `sequelize-mock`, `serverless-plugin-include-dependencies`, `sharp`, `swc-loader`, `tsx`, `typescript`, `ua-parser-js`, `upng-js`, `url`, `validator`, `webpack`, `webpack-cli`, `webpack-dev-server`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/opengovsg/GoGovSG.git
cd GoGovSG
git checkout 424da854f2ebbbc2887f96852da003e10d1b09e9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
