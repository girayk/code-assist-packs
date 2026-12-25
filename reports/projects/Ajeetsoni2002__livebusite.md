# Ajeetsoni2002/livebusite

The scan reported no problems. 75 of the 1,483 checks stayed open.

| | |
|---|---|
| Project | [Ajeetsoni2002/livebusite](https://github.com/Ajeetsoni2002/livebusite) |
| Commit | [`8ce13ac`](https://github.com/Ajeetsoni2002/livebusite/tree/8ce13acff75f0498a224f57cc859b7940dcdcc20) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 176 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,483 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,378 | The code follows the rule |
| Open | 75 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **1,483** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Ajeetsoni2002__livebusite.csv](Ajeetsoni2002__livebusite.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 68 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **75** | |

<details>
<summary>All 75 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [backend/src/storage/s3.ts:22](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/storage/s3.ts#L22) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [backend/src/storage/s3.ts:38](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/storage/s3.ts#L38) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 3 | `AWS-S3-004` | [backend/src/storage/s3.ts:45](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/storage/s3.ts#L45) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [backend/src/storage/s3.ts:55](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/storage/s3.ts#L55) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-004` | [backend/src/storage/s3.ts:61](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/storage/s3.ts#L61) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-005` | [backend/src/storage/s3.ts:22](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/storage/s3.ts#L22) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `AWS-S3-005` | [backend/src/storage/s3.ts:38](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/storage/s3.ts#L38) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 8 | `AWS-S3-005` | [backend/src/storage/s3.ts:45](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/storage/s3.ts#L45) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 9 | `AWS-S3-005` | [backend/src/storage/s3.ts:55](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/storage/s3.ts#L55) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 10 | `AWS-S3-005` | [backend/src/storage/s3.ts:61](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/storage/s3.ts#L61) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 11 | `EXPRESS-005` | [backend/src/app.ts:36](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/app.ts#L36) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [backend/src/app.ts:63](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/app.ts#L63) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [backend/src/app.ts:77](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/app.ts#L77) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [backend/src/app.ts:94](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/app.ts#L94) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [backend/src/app.ts:100](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/app.ts#L100) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-007` | [backend/src/app.ts:71](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/app.ts#L71) | Unresolved argument of express#default |
| 17 | `EXPRESS-007` | [backend/src/modules/syllabus.ts:167](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/syllabus.ts#L167) | Unresolved argument of express#Router |
| 18 | `EXPRESS-013` | [backend/src/modules/files.ts:162](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/files.ts#L162) | A condition decides whether express#Router runs |
| 19 | `EXPRESS-013` | [backend/src/modules/files.ts:166](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/files.ts#L166) | A condition decides whether express#Router runs |
| 20 | `EXPRESS-015` | [backend/src/modules/files.ts:113](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/files.ts#L113) | Unresolved argument of express#Router |
| 21 | `EXPRESS-015` | [backend/src/modules/files.ts:146](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/files.ts#L146) | Unresolved argument of express#Router |
| 22 | `EXPRESS-015` | [backend/src/modules/files.ts:147](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/files.ts#L147) | A condition decides whether express#Router runs |
| 23 | `EXPRESS-022` | [backend/src/modules/analytics.ts:342](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/analytics.ts#L342) | Unresolved argument of express#Router |
| 24 | `EXPRESS-022` | [backend/src/modules/auth.ts:195](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/auth.ts#L195) | Unresolved argument of express#Router |
| 25 | `EXPRESS-022` | [backend/src/modules/auth.ts:341](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/auth.ts#L341) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [backend/src/modules/auth.ts:379](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/auth.ts#L379) | Unresolved argument of express#Router |
| 27 | `EXPRESS-022` | [backend/src/modules/auth.ts:471](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/auth.ts#L471) | Unresolved argument of express#Router |
| 28 | `EXPRESS-022` | [backend/src/modules/auth.ts:508](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/auth.ts#L508) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [backend/src/modules/careers.ts:83](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/careers.ts#L83) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [backend/src/modules/catalog.ts:278](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/catalog.ts#L278) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [backend/src/modules/catalog.ts:339](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/catalog.ts#L339) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [backend/src/modules/catalog.ts:451](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/catalog.ts#L451) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [backend/src/modules/catalog.ts:511](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/catalog.ts#L511) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [backend/src/modules/content-writes.ts:352](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/content-writes.ts#L352) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [backend/src/modules/content-writes.ts:431](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/content-writes.ts#L431) | Unresolved argument of express#Router |
| 36 | `EXPRESS-022` | [backend/src/modules/content-writes.ts:537](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/content-writes.ts#L537) | Unresolved argument of express#Router |
| 37 | `EXPRESS-022` | [backend/src/modules/content-writes.ts:677](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/content-writes.ts#L677) | Unresolved argument of express#Router |
| 38 | `EXPRESS-022` | [backend/src/modules/files.ts:102](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/files.ts#L102) | Unresolved argument of express#Router |
| 39 | `EXPRESS-022` | [backend/src/modules/messages.ts:238](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/messages.ts#L238) | Unresolved argument of express#Router |
| 40 | `EXPRESS-022` | [backend/src/modules/messages.ts:339](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/messages.ts#L339) | Unresolved argument of express#Router |
| 41 | `EXPRESS-022` | [backend/src/modules/profile.ts:98](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/profile.ts#L98) | Unresolved argument of express#Router |
| 42 | `EXPRESS-022` | [backend/src/modules/profile.ts:190](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/profile.ts#L190) | Unresolved argument of express#Router |
| 43 | `JWT-002` | [backend/src/modules/auth.ts:43](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/auth.ts#L43) | Unresolved argument of jsonwebtoken#default.sign |
| 44 | `JWT-003` | [backend/src/modules/auth.ts:37](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/auth.ts#L37) | Unresolved argument of jsonwebtoken#default.verify |
| 45 | `MONGOOSE-005` | [backend/scripts/export-snapshot.ts:94](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/scripts/export-snapshot.ts#L94) | A condition decides whether mongoose#default.connect runs |
| 46 | `MONGOOSE-005` | [backend/scripts/import.ts:32](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/scripts/import.ts#L32) | A condition decides whether mongoose#default.connect runs |
| 47 | `MONGOOSE-012` | [backend/scripts/export-snapshot.ts:94](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/scripts/export-snapshot.ts#L94) | A condition decides whether mongoose#default.connect runs |
| 48 | `MONGOOSE-012` | [backend/scripts/import.ts:32](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/scripts/import.ts#L32) | A condition decides whether mongoose#default.connect runs |
| 49 | `MULTER-004` | [backend/src/modules/content-writes.ts:161](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/content-writes.ts#L161) | Cannot verify multer#default limits.fileSize |
| 50 | `MULTER-004` | [backend/src/modules/messages.ts:43](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/messages.ts#L43) | Cannot verify multer#default limits.fileSize |
| 51 | `MULTER-004` | [backend/src/modules/profile.ts:42](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/profile.ts#L42) | Cannot verify multer#default limits.fileSize |
| 52 | `MULTER-004` | [backend/src/modules/profile.ts:145](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/modules/profile.ts#L145) | Cannot verify multer#default limits.fileSize |
| 53 | `NODEMAILER-002` | [backend/src/lib/mail.ts:8](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/lib/mail.ts#L8) | Unresolved argument of nodemailer#default.createTransport |
| 54 | `NODEMAILER-003` | [backend/src/lib/mail.ts:8](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/lib/mail.ts#L8) | Cannot verify nodemailer#default.createTransport SES.ses |
| 55 | `NODEMAILER-004` | [backend/src/lib/mail.ts:8](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/lib/mail.ts#L8) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 56 | `NODEMAILER-007` | [backend/src/lib/mail.ts:8](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/lib/mail.ts#L8) | Cannot verify nodemailer#default.createTransport pool |
| 57 | `NODEMAILER-008` | [backend/src/lib/mail.ts:8](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/lib/mail.ts#L8) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 58 | `NODEMAILER-009` | [backend/src/lib/mail.ts:8](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/lib/mail.ts#L8) | Cannot verify nodemailer#default.createTransport secure |
| 59 | `NODEMAILER-010` | [backend/src/lib/mail.ts:8](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/src/lib/mail.ts#L8) | Cannot verify nodemailer#default.createTransport tls |
| 60 | `SUPERTEST-001` | [backend/tests/auth.test.ts:465](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/tests/auth.test.ts#L465) | Unresolved argument of supertest#default |
| 61 | `SUPERTEST-001` | [backend/tests/processing.test.ts:310](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/tests/processing.test.ts#L310) | Unresolved argument of supertest#default |
| 62 | `SUPERTEST-007` | [backend/tests/auth.test.ts:465](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/tests/auth.test.ts#L465) | Unresolved argument of supertest#default |
| 63 | `SUPERTEST-007` | [backend/tests/processing.test.ts:310](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/backend/tests/processing.test.ts#L310) | Unresolved argument of supertest#default |
| 64 | `TQ-QUERY-012` | [frontend/src/components/CommandPalette.tsx:32](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/frontend/src/components/CommandPalette.tsx#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 65 | `TQ-QUERY-012` | [frontend/src/components/ImportantMessages.tsx:44](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/frontend/src/components/ImportantMessages.tsx#L44) | Cannot verify @tanstack/react-query#useQuery enabled |
| 66 | `TQ-QUERY-012` | [frontend/src/components/SearchBox.tsx:44](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/frontend/src/components/SearchBox.tsx#L44) | Cannot verify @tanstack/react-query#useQuery enabled |
| 67 | `TQ-QUERY-012` | [frontend/src/features/staff/Messages.tsx:318](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/frontend/src/features/staff/Messages.tsx#L318) | Cannot verify @tanstack/react-query#useQuery enabled |
| 68 | `TQ-QUERY-012` | [frontend/src/features/staff/Messages.tsx:325](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/frontend/src/features/staff/Messages.tsx#L325) | Cannot verify @tanstack/react-query#useQuery enabled |
| 69 | `TQ-QUERY-012` | [frontend/src/features/staff/Messages.tsx:335](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/frontend/src/features/staff/Messages.tsx#L335) | Cannot verify @tanstack/react-query#useQuery enabled |
| 70 | `TQ-QUERY-012` | [frontend/src/features/staff/Settings.tsx:24](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/frontend/src/features/staff/Settings.tsx#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 71 | `TQ-QUERY-012` | [frontend/src/features/staff/Upload.tsx:71](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/frontend/src/features/staff/Upload.tsx#L71) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-012` | [frontend/src/features/staff/Upload.tsx:83](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/frontend/src/features/staff/Upload.tsx#L83) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-012` | [frontend/src/lib/queries.ts:12](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/frontend/src/lib/queries.ts#L12) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-012` | [frontend/src/lib/session.ts:46](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/frontend/src/lib/session.ts#L46) | Cannot verify @tanstack/react-query#useQuery enabled |
| 75 | `TQ-QUERY-012` | [frontend/src/lib/syllabus.ts:30](https://github.com/Ajeetsoni2002/livebusite/blob/8ce13acff75f0498a224f57cc859b7940dcdcc20/frontend/src/lib/syllabus.ts#L30) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 345 | 4 | 0 |
| `@tanstack/react-query` | 5.104.1 | 0 | 295 | 12 | 0 |
| `zod` | 4.6.5 | 0 | 259 | 0 | 0 |
| `express` | 5.2.1 | 0 | 116 | 32 | 10 |
| `react` | 19.3.0 | 0 | 157 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 111 | 0 | 1 |
| `mongoose` | 9.10.4 | 0 | 47 | 4 | 0 |
| `multer` | 2.4.0 | 0 | 28 | 4 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 12 | 2 | 2 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `@aws-sdk/client-s3` | 3.1146.0 | 0 | 1 | 10 | 1 |
| `nodemailer` | 10.3.1 | 0 | 0 | 7 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 4 | 0 | 2 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,378** | **75** | **30** |

<details>
<summary>Results by rule (100 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 5 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 109 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 5 | 2 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 15 | 2 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 2 | 6 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 3 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 96 | 20 | 0 |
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
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 12 | 2 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 23 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 12 | 2 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 4 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 4 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 4 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 4 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 4 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 4 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 4 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 4 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 40 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 51 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 58 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 80 | 2 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 10 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 109 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 33 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 113 | 2 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 38 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 38 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 26 | 12 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 38 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 38 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 38 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 38 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 38 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 50 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 31 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 24 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 153 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `cookie-parser`, `pino`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@napi-rs/canvas`, `@playwright/test`, `@tailwindcss/vite`, `@types/bcrypt`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/supertest`, `bcrypt`, `concurrently`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-unused-imports`, `express-mongo-sanitize`, `express-rate-limit`, `file-type`, `globals`, `lucide-react`, `mongodb-memory-server`, `pdf-lib`, `pdfjs-dist`, `pino-http`, `prettier`, `react-markdown`, `react-router-dom`, `recharts`, `rehype-sanitize`, `remark-gfm`, `sharp`, `tesseract.js`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ajeetsoni2002/livebusite.git
cd livebusite
git checkout 8ce13acff75f0498a224f57cc859b7940dcdcc20
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
