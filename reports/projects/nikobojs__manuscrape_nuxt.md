# nikobojs/manuscrape_nuxt

The scan reported no problems. 19 of the 154 checks stayed open.

| | |
|---|---|
| Project | [nikobojs/manuscrape_nuxt](https://github.com/nikobojs/manuscrape_nuxt) |
| Commit | [`0779224`](https://github.com/nikobojs/manuscrape_nuxt/tree/0779224f99b8fa271c899b78cdcf7b946564705c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 173 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 154 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 130 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **154** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nikobojs__manuscrape_nuxt.csv](nikobojs__manuscrape_nuxt.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [scripts/cleanup-orphan-files.ts:93](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/scripts/cleanup-orphan-files.ts#L93) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 2 | `AWS-S3-004` | [scripts/cleanup-orphan-files.ts:110](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/scripts/cleanup-orphan-files.ts#L110) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 3 | `AWS-S3-004` | [server/utils/fileUpload.ts:74](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/server/utils/fileUpload.ts#L74) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [server/utils/fileUpload.ts:128](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/server/utils/fileUpload.ts#L128) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-004` | [server/utils/fileUpload.ts:179](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/server/utils/fileUpload.ts#L179) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-005` | [scripts/cleanup-orphan-files.ts:110](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/scripts/cleanup-orphan-files.ts#L110) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 7 | `AWS-S3-005` | [server/utils/fileUpload.ts:74](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/server/utils/fileUpload.ts#L74) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 8 | `AWS-S3-005` | [server/utils/fileUpload.ts:128](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/server/utils/fileUpload.ts#L128) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 9 | `AWS-S3-005` | [server/utils/fileUpload.ts:179](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/server/utils/fileUpload.ts#L179) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 10 | `DRIZZLE-014` | [server/utils/project.ts:53](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/server/utils/project.ts#L53) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 11 | `DRIZZLE-014` | [server/utils/projectAccess.ts:67](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/server/utils/projectAccess.ts#L67) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 12 | `DRIZZLE-018` | [server/utils/projectAccess.ts:103](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/server/utils/projectAccess.ts#L103) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 13 | `NODEMAILER-009` | [server/utils/mails/mailer.ts:28](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/server/utils/mails/mailer.ts#L28) | Cannot verify nodemailer#createTransport secure |
| 14 | `YUP-002` | [shared/schemas/NewProject.ts:10](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/shared/schemas/NewProject.ts#L10) | Unresolved argument of yup#array |
| 15 | `YUP-002` | [shared/schemas/NewProject.ts:23](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/shared/schemas/NewProject.ts#L23) | Unresolved argument of yup#array |
| 16 | `YUP-002` | [shared/schemas/PatchObservation.ts:10](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/shared/schemas/PatchObservation.ts#L10) | Unresolved argument of yup#array |
| 17 | `YUP-002` | [shared/schemas/PatchObservation.ts:14](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/shared/schemas/PatchObservation.ts#L14) | Unresolved argument of yup#array |
| 18 | `YUP-003` | [shared/schemas/ExportProject.ts:10](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/shared/schemas/ExportProject.ts#L10) | Cannot verify yup#string name |
| 19 | `YUP-003` | [shared/schemas/ExportProject.ts:14](https://github.com/nikobojs/manuscrape_nuxt/blob/0779224f99b8fa271c899b78cdcf7b946564705c/shared/schemas/ExportProject.ts#L14) | Cannot verify yup#string name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.4 | 0 | 108 | 3 | 0 |
| `@aws-sdk/client-s3` | 3.1173.0 | 0 | 7 | 9 | 2 |
| `yup` | 1.7.1 | 0 | 2 | 6 | 0 |
| `nodemailer` | 10.6.1 | 0 | 3 | 1 | 3 |
| `passport` | 0.7.0 | 0 | 4 | 0 | 0 |
| `jose` | 6.2.18 | 0 | 3 | 0 | 0 |
| `vitest` | 5.1.1 | 0 | 2 | 0 | 0 |
| `@sentry/node` | 11.15.0 | 0 | 1 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `nuxt` | 4.6.4 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **130** | **19** | **5** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 4 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 5 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 2 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 26 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 17 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 43 | 0 | 0 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 4 | 2 | 0 |
| [`DRIZZLE-015`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 13 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 1 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 1 | 0 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 1 | 0 | 0 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 2 | 0 | 0 |
| [`YUP-002`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198) | 0 | 0 | 4 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 2 | 0 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `date-fns`, `nuxt`, `pg`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/lib-storage`, `@iconify-json/heroicons`, `@iconify-json/lucide`, `@iconify-json/mdi`, `@node-saml/passport-saml`, `@nuxt/devtools`, `@nuxt/test-utils`, `@nuxt/ui`, `@sentry/vue`, `@types/archiver`, `@types/formidable`, `@types/node`, `@types/passport`, `@types/pg`, `@types/semver`, `@vitest/ui`, `altcha`, `altcha-lib`, `archiver`, `bcryptjs`, `drizzle-kit`, `exceljs`, `formidable`, `nuxt-auth-utils`, `nuxt-umami`, `pm2`, `postgres`, `sass`, `semver`, `sharp`, `stream-buffers`, `typescript`, `vue-tsc`, `vuedraggable`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nikobojs/manuscrape_nuxt.git
cd manuscrape_nuxt
git checkout 0779224f99b8fa271c899b78cdcf7b946564705c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
