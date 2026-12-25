# cleclair-sudo/outline-main

The scan reported 1 warning. The review could not say for certain whether it is right.

| | |
|---|---|
| Project | [cleclair-sudo/outline-main](https://github.com/cleclair-sudo/outline-main) |
| Commit | [`184020b`](https://github.com/cleclair-sudo/outline-main/tree/184020b14554bfc450e6bf042d2c65dc27700d1d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,519 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,770 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 1,007 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,719 | The rule does not concern this place or the installed version |
| **Total** | **3,770** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cleclair-sudo__outline-main.csv.gz](cleclair-sudo__outline-main.csv.gz).

## Findings

### 1. Warning: `SEQUELIZE-006`, 1 place

| | |
|---|---|
| Rule | `SEQUELIZE-006` ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061)) |
| Severity | Warning |
| Library | `sequelize` 6.37.8 |
| Review | Unclear |

**Problem.** Sequelize.literal() wraps its argument in a value that is not escaped, so the string is emitted into the SQL text verbatim; interpolating runtime input into it is a SQL injection sink.

**Fix.** Pass a constant fragment to literal() and bind runtime values, for example where: { id } or Sequelize.where(Sequelize.col('id'), Op.eq, id).

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 33 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [outline-main/plugins/storage/server/api/files.test.ts:203](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/storage/server/api/files.test.ts#L203) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [outline-main/plugins/storage/server/api/files.test.ts:243](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/storage/server/api/files.test.ts#L243) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `JWT-002` | [outline-main/server/models/User.ts:629](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/models/User.ts#L629) | Unresolved argument of jsonwebtoken#default.sign |
| 4 | `JWT-002` | [outline-main/server/models/User.ts:646](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/models/User.ts#L646) | Unresolved argument of jsonwebtoken#default.sign |
| 5 | `JWT-002` | [outline-main/server/models/User.ts:664](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/models/User.ts#L664) | Unresolved argument of jsonwebtoken#default.sign |
| 6 | `JWT-002` | [outline-main/server/models/User.ts:683](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/models/User.ts#L683) | Unresolved argument of jsonwebtoken#default.sign |
| 7 | `JWT-002` | [outline-main/server/models/User.ts:717](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/models/User.ts#L717) | Unresolved argument of jsonwebtoken#default.sign |
| 8 | `JWT-002` | [outline-main/server/storage/files/LocalStorage.ts:29](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/storage/files/LocalStorage.ts#L29) | Unresolved argument of jsonwebtoken#default.sign |
| 9 | `JWT-002` | [outline-main/server/storage/files/LocalStorage.ts:116](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/storage/files/LocalStorage.ts#L116) | Unresolved argument of jsonwebtoken#default.sign |
| 10 | `JWT-002` | [outline-main/server/utils/oauthState.ts:115](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/utils/oauthState.ts#L115) | Unresolved argument of jsonwebtoken#default.sign |
| 11 | `JWT-003` | [outline-main/plugins/storage/server/api/files.ts:201](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/storage/server/api/files.ts#L201) | Unresolved argument of jsonwebtoken#default.verify |
| 12 | `JWT-003` | [outline-main/plugins/storage/server/api/files.ts:217](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/storage/server/api/files.ts#L217) | A condition decides whether jsonwebtoken#default.verify runs |
| 13 | `JWT-003` | [outline-main/server/storage/files/LocalStorage.test.ts:69](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/storage/files/LocalStorage.test.ts#L69) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-003` | [outline-main/server/utils/jwt.ts:96](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/utils/jwt.ts#L96) | Unresolved argument of jsonwebtoken#default.verify |
| 15 | `JWT-003` | [outline-main/server/utils/jwt.ts:142](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/utils/jwt.ts#L142) | Unresolved argument of jsonwebtoken#default.verify |
| 16 | `JWT-003` | [outline-main/server/utils/jwt.ts:183](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/utils/jwt.ts#L183) | Unresolved argument of jsonwebtoken#default.verify |
| 17 | `JWT-003` | [outline-main/server/utils/oauthState.ts:123](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/utils/oauthState.ts#L123) | Unresolved argument of jsonwebtoken#default.verify |
| 18 | `JWT-004` | [outline-main/plugins/storage/server/api/files.ts:201](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/storage/server/api/files.ts#L201) | Unresolved argument of jsonwebtoken#default.verify |
| 19 | `JWT-004` | [outline-main/plugins/storage/server/api/files.ts:217](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/storage/server/api/files.ts#L217) | A condition decides whether jsonwebtoken#default.verify runs |
| 20 | `JWT-004` | [outline-main/server/storage/files/LocalStorage.test.ts:69](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/storage/files/LocalStorage.test.ts#L69) | Unresolved argument of jsonwebtoken#default.verify |
| 21 | `JWT-004` | [outline-main/server/utils/jwt.ts:96](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/utils/jwt.ts#L96) | Unresolved argument of jsonwebtoken#default.verify |
| 22 | `JWT-004` | [outline-main/server/utils/jwt.ts:142](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/utils/jwt.ts#L142) | Unresolved argument of jsonwebtoken#default.verify |
| 23 | `JWT-004` | [outline-main/server/utils/jwt.ts:183](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/utils/jwt.ts#L183) | Unresolved argument of jsonwebtoken#default.verify |
| 24 | `JWT-009` | [outline-main/plugins/storage/server/api/files.ts:217](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/storage/server/api/files.ts#L217) | A condition decides whether jsonwebtoken#default.verify runs |
| 25 | `JWT-010` | [outline-main/plugins/storage/server/api/files.ts:217](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/storage/server/api/files.ts#L217) | A condition decides whether jsonwebtoken#default.verify runs |
| 26 | `JWT-013` | [outline-main/plugins/storage/server/api/files.ts:217](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/storage/server/api/files.ts#L217) | A condition decides whether jsonwebtoken#default.verify runs |
| 27 | `JWT-014` | [outline-main/plugins/storage/server/api/files.ts:217](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/storage/server/api/files.ts#L217) | A condition decides whether jsonwebtoken#default.verify runs |
| 28 | `JWT-016` | [outline-main/plugins/storage/server/api/files.ts:217](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/storage/server/api/files.ts#L217) | A condition decides whether jsonwebtoken#default.verify runs |
| 29 | `JWT-017` | [outline-main/plugins/storage/server/api/files.ts:217](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/storage/server/api/files.ts#L217) | A condition decides whether jsonwebtoken#default.verify runs |
| 30 | `NODEMAILER-003` | [outline-main/server/emails/mailer.tsx:61](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/emails/mailer.tsx#L61) | Cannot verify nodemailer#default.createTransport SES.ses |
| 31 | `NODEMAILER-003` | [outline-main/server/emails/mailer.tsx:79](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/emails/mailer.tsx#L79) | Cannot verify nodemailer#default.createTransport SES.ses |
| 32 | `NODEMAILER-004` | [outline-main/server/emails/mailer.tsx:61](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/emails/mailer.tsx#L61) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 33 | `NODEMAILER-004` | [outline-main/server/emails/mailer.tsx:79](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/emails/mailer.tsx#L79) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 34 | `NODEMAILER-007` | [outline-main/server/emails/mailer.tsx:61](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/emails/mailer.tsx#L61) | Cannot verify nodemailer#default.createTransport pool |
| 35 | `NODEMAILER-007` | [outline-main/server/emails/mailer.tsx:79](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/emails/mailer.tsx#L79) | Cannot verify nodemailer#default.createTransport pool |
| 36 | `NODEMAILER-008` | [outline-main/server/emails/mailer.tsx:61](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/emails/mailer.tsx#L61) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 37 | `NODEMAILER-008` | [outline-main/server/emails/mailer.tsx:79](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/emails/mailer.tsx#L79) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 38 | `NODEMAILER-009` | [outline-main/server/emails/mailer.tsx:61](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/emails/mailer.tsx#L61) | Cannot verify nodemailer#default.createTransport secure |
| 39 | `NODEMAILER-009` | [outline-main/server/emails/mailer.tsx:79](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/emails/mailer.tsx#L79) | Cannot verify nodemailer#default.createTransport secure |
| 40 | `NODEMAILER-010` | [outline-main/server/emails/mailer.tsx:61](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/emails/mailer.tsx#L61) | Cannot verify nodemailer#default.createTransport tls |
| 41 | `NODEMAILER-010` | [outline-main/server/emails/mailer.tsx:79](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/server/emails/mailer.tsx#L79) | Cannot verify nodemailer#default.createTransport tls |
| 42 | `SEQUELIZE-006` | [outline-main/plugins/search-postgres/server/PostgresSearchProvider.ts:526](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/search-postgres/server/PostgresSearchProvider.ts#L526) | A condition decides whether sequelize#Sequelize.literal runs |
| 43 | `SEQUELIZE-006` | [outline-main/plugins/search-postgres/server/PostgresSearchProvider.ts:762](https://github.com/cleclair-sudo/outline-main/blob/184020b14554bfc450e6bf042d2c65dc27700d1d/outline-main/plugins/search-postgres/server/PostgresSearchProvider.ts#L762) | A condition decides whether sequelize#Sequelize.literal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1 | 0 | 0 | 0 | 1,950 |
| `zod` | 4.5.4 | 0 | 816 | 0 | 0 |
| `react-i18next` | 12.3.1 | 0 | 0 | 0 | 622 |
| `jsonwebtoken` | 9.0.3 | 0 | 65 | 29 | 51 |
| `react-hook-form` | 7.85.0 | 0 | 86 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 47 |
| `sequelize` | 6.37.8 | 1 | 27 | 2 | 0 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 27 |
| `nodemailer` | 10.0.0 | 0 | 3 | 12 | 0 |
| `i18next` | 22.5.1 | 0 | 0 | 0 | 8 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 2 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 6 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 3 |
| `@sentry/node` | 10.74.0 | 0 | 0 | 0 | 2 |
| `@aws-sdk/client-s3` | 3.1130.0 | 0 | 1 | 0 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 1 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 1 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 1 | 0 | 0 |
| `vite` | 8.1.5 | 0 | 1 | 0 | 0 |
| **Total** | | **1** | **1,007** | **43** | **2,719** |

<details>
<summary>Results by rule (97 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 21 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 0 | 1 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 0 | 3 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 0 | 0 | 1 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 0 | 1 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 2 |
| [`I18NEXT-004`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L95-L96) | 0 | 0 | 0 | 1 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`I18NEXT-007`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304) | 0 | 0 | 0 | 1 |
| [`I18NEXT-012`](https://www.i18next.com/misc/migration-guide.md) | 0 | 0 | 0 | 1 |
| [`I18NEXT-013`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/CHANGELOG.md#L140-L142) | 0 | 0 | 0 | 1 |
| [`I18NEXT-014`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L194-L200) | 0 | 0 | 0 | 1 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 11 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 1 | 10 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 7 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 6 | 1 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 11 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 11 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 5 | 0 | 6 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 6 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 6 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 5 | 0 | 6 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 5 | 0 | 6 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 1 | 5 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 1 | 5 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 5 | 0 | 6 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 1 | 5 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 1 | 5 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 2 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 0 | 3 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 9 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 30 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 3 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 86 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 0 | 2 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 0 | 0 | 2 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 350 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 252 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 1,211 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 0 | 0 | 2 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 4 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 241 |
| [`REACT-I18NEXT-005`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 379 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 15 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 11 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 11 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 11 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 11 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 11 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 15 | 0 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 0 | 0 | 1 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-006`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061) | 1 | 26 | 2 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 23 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 9 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 14 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 15 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 242 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 85 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 28 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 440 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sentry/node` 10.74.0 (rules cover 11.x), `@tanstack/react-table` 8.21.3 (rules cover 9.x), `date-fns` 3.6.0 (rules cover 4.x), `i18next` 22.5.1 (rules cover 27.x), `ioredis` 5.11.1 (rules cover 6.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-i18next` 12.3.1 (rules cover 18.x), `vitest` 4.1.11 (rules cover 5.x).
- **No rule pack.** 297 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/cloudfront-signer`, `@aws-sdk/lib-storage`, `@aws-sdk/s3-presigned-post`, `@aws-sdk/s3-request-presigner`, `@aws-sdk/signature-v4-crt`, `@benrbray/prosemirror-math`, `@bull-board/api`, `@bull-board/koa`, `@bull-board/ui`, `@css-inline/css-inline-wasm`, `@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@dotenvx/dotenvx`, `@emoji-mart/data`, `@faker-js/faker`, `@fast-csv/parse`, `@firecrawl/pdf-inspector`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/react-fontawesome`, `@getoutline/react-roving-tabindex`, `@gitbeaker/rest`, `@hocuspocus/extension-redis`, `@hocuspocus/extension-throttle`, `@hocuspocus/provider`, `@hocuspocus/server`, `@juggle/resize-observer`, `@linear/sdk`, `@mermaid-js/layout-elk`, `@modelcontextprotocol/sdk`, `@node-oauth/oauth2-server`, `@notionhq/client`, `@octokit/auth-app`, `@octokit/webhooks-types`, `@outlinewiki/koa-passport`, `@outlinewiki/passport-azure-ad-oauth2`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-direction`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-one-time-password-field`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toolbar`, `@radix-ui/react-tooltip`, `@radix-ui/react-visually-hidden`, `@relative-ci/agent`, `@sentry/react`, `@simplewebauthn/browser`, `@simplewebauthn/server`, `@swc/cli`, `@swc/core`, `@tanstack/react-virtual`, `@types/addressparser`, `@types/cookie`, `@types/crypto-js`, `@types/diff`, `@types/dotenv`, `@types/emoji-regex`, `@types/escape-html`, `@types/express-useragent`, `@types/form-data`, `@types/formidable`, `@types/fs-extra`, `@types/fuzzy-search`, `@types/glob`, `@types/google.analytics`, `@types/invariant`, `@types/ioredis-mock`, `@types/js-yaml`, `@types/jsdom`, `@types/jsonwebtoken`, `@types/katex`, `@types/koa`, `@types/koa-compress`, `@types/koa-logger`, `@types/koa-mount`, `@types/koa-router`, `@types/koa-send`, `@types/koa-sslify`, `@types/koa-useragent`, `@types/mailparser`, `@types/markdown-it`, `@types/markdown-it-container`, `@types/markdown-it-emoji`, `@types/mime-types`, `@types/natural-sort`, `@types/node`, `@types/node-fetch`, `@types/pako`, `@types/passport-oauth2`, `@types/pluralize`, `@types/png-chunks-extract`, `@types/proxy-from-env`, `@types/quoted-printable`, `@types/react`, `@types/react-avatar-editor`, `@types/react-dom`, `@types/react-helmet`, `@types/react-portal`, `@types/react-router-dom`, `@types/react-virtualized-auto-sizer`, `@types/react-window`, `@types/readable-stream`, `@types/redis-info`, `@types/refractor`, `@types/resolve-path`, `@types/sanitize-filename`, `@types/semver`, `@types/sequelize`, `@types/slug`, `@types/stoppable`, `@types/styled-components`, `@types/throng`, `@types/tmp`, `@types/utf8`, `@types/validator`, `@types/yauzl`, `@types/yazl`, `@vitest/ui`, `addressparser`, `async-sema`, `browserslist-to-esbuild`, `bull`, `chrono-node`, `class-validator`, `command-score`, `compressorjs`, `concurrently`, `content-disposition`, `cookie`, `copy-to-clipboard`, `core-js`, `crypto-js`, `dd-trace`, `diff`, `discord-api-types`, `email-providers`, `emoji-mart`, `emoji-regex`, `es-toolkit`, `es6-error`, `fake-indexeddb`, `fast-deep-equal`, `fetch-retry`, `form-data`, `fractional-index`, `framer-motion`, `franc`, `fs-extra`, `fuse.js`, `fuzzy-search`, `glob`, `hot-shots`, `http-errors`, `https-proxy-agent`, `husky`, `i18next-fs-backend`, `i18next-http-backend`, `i18next-parser`, `invariant`, `ioredis-mock`, `ipaddr.js`, `is-printable-key-event`, `iso-639-3`, `js-yaml`, `jsdom`, `katex`, `kbar`, `koa`, `koa-body`, `koa-compress`, `koa-helmet`, `koa-logger`, `koa-mount`, `koa-router`, `koa-send`, `koa-sslify`, `koa-useragent`, `lint-staged`, `mailparser`, `mammoth`, `markdown-it`, `markdown-it-container`, `markdown-it-emoji`, `mermaid`, `mime-types`, `mobx`, `mobx-react`, `mobx-utils`, `msw`, `natural-sort`, `node-fetch`, `nodemon`, `octokit`, `outline-icons`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `oy-vey`, `pako`, `passport-google-oauth2`, `passport-oauth2`, `passport-slack-oauth2`, `patch-package`, `pg-tsquery`, `pluralize`, `png-chunks-extract`, `polished`, `postinstall-postinstall`, `prosemirror-changeset`, `prosemirror-codemark`, `prosemirror-commands`, `prosemirror-dropcursor`, `prosemirror-gapcursor`, `prosemirror-history`, `prosemirror-inputrules`, `prosemirror-keymap`, `prosemirror-markdown`, `prosemirror-model`, `prosemirror-schema-list`, `prosemirror-state`, `prosemirror-tables`, `prosemirror-transform`, `prosemirror-view`, `proxy-from-env`, `query-string`, `rate-limiter-flexible`, `react-avatar-editor`, `react-colorful`, `react-day-picker`, `react-dnd`, `react-dnd-html5-backend`, `react-dropzone`, `react-helmet-async`, `react-is`, `react-merge-refs`, `react-portal`, `react-refresh`, `react-remove-scroll`, `react-router-dom`, `react-use-measure`, `react-virtualized-auto-sizer`, `react-waypoint`, `react-window`, `react-zoom-pan-pinch`, `redlock`, `reflect-metadata`, `refractor`, `resolve-path`, `rimraf`, `rollup-plugin-webpack-stats`, `sanitize-filename`, `scroll-into-view-if-needed`, `semver`, `sequelize-cli`, `sequelize-strict-attributes`, `sequelize-typescript`, `slug`, `slugify`, `socket.io-client`, `socket.io-redis`, `sonner`, `stoppable`, `string-replace-to-array`, `styled-components`, `styled-components-breakpoint`, `styled-normalize`, `terser`, `throng`, `tiny-cookie`, `tmp`, `tunnel-agent`, `typescript`, `ukkonen`, `umzug`, `unplugin-swc`, `utility-types`, `uuid`, `validator`, `vaul`, `vite-plugin-pwa`, `vite-tsconfig-paths`, `winston`, `ws`, `y-prosemirror`, `y-protocols`, `yauzl`, `yazl`, `yjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cleclair-sudo/outline-main.git
cd outline-main
git checkout 184020b14554bfc450e6bf042d2c65dc27700d1d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
