# c0dewhacker/Roomer

The scan reported no problems. 180 of the 2,551 checks stayed open.

| | |
|---|---|
| Project | [c0dewhacker/Roomer](https://github.com/c0dewhacker/Roomer) |
| Commit | [`f51afc4`](https://github.com/c0dewhacker/Roomer/tree/f51afc4fe05057c05f32c2a61591d417888b5858) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 234 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,551 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,350 | The code follows the rule |
| Open | 180 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 21 | The rule does not concern this place or the installed version |
| **Total** | **2,551** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [c0dewhacker__Roomer.csv](c0dewhacker__Roomer.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 144 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 36 | It is added in a way that the source does not show completely. |
| **Total** | **180** | |

<details>
<summary>All 180 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/api/src/lib/storage-backend.ts:165](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/storage-backend.ts#L165) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 2 | `AWS-S3-004` | [apps/api/src/lib/storage-backend.ts:176](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/storage-backend.ts#L176) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [apps/api/src/lib/storage-backend.ts:186](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/storage-backend.ts#L186) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [apps/api/src/lib/storage-backend.ts:206](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/storage-backend.ts#L206) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 5 | `AWS-S3-004` | [apps/api/src/lib/storage-backend.ts:217](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/storage-backend.ts#L217) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 6 | `AWS-S3-005` | [apps/api/src/lib/storage-backend.ts:176](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/storage-backend.ts#L176) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `AWS-S3-005` | [apps/api/src/lib/storage-backend.ts:186](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/storage-backend.ts#L186) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 8 | `AWS-S3-005` | [apps/api/src/lib/storage-backend.ts:206](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/storage-backend.ts#L206) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 9 | `AWS-S3-005` | [apps/api/src/lib/storage-backend.ts:217](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/storage-backend.ts#L217) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 10 | `DATEFNS-008` | [apps/web/src/components/floor-plan/DeskPanel.tsx:599](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L599) | Unresolved argument of date-fns#format |
| 11 | `DATEFNS-008` | [apps/web/src/components/floor-plan/DeskPanel.tsx:599](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L599) | Unresolved argument of date-fns#format |
| 12 | `DATEFNS-008` | [apps/web/src/components/floor-plan/DeskPanel.tsx:981](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L981) | A condition decides whether date-fns#format runs |
| 13 | `DATEFNS-008` | [apps/web/src/components/floor-plan/DeskPanel.tsx:981](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L981) | A condition decides whether date-fns#format runs |
| 14 | `DATEFNS-008` | [apps/web/src/components/floor-plan/DeskPanel.tsx:982](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L982) | A condition decides whether date-fns#format runs |
| 15 | `DATEFNS-008` | [apps/web/src/components/floor-plan/DeskPanel.tsx:982](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L982) | A condition decides whether date-fns#format runs |
| 16 | `DATEFNS-008` | [apps/web/src/components/floor-plan/DeskPanel.tsx:1020](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L1020) | A condition decides whether date-fns#format runs |
| 17 | `DATEFNS-008` | [apps/web/src/components/floor-plan/DeskPanel.tsx:1021](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L1021) | A condition decides whether date-fns#format runs |
| 18 | `DATEFNS-008` | [apps/web/src/components/floor-plan/DeskPanel.tsx:1137](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L1137) | A condition decides whether date-fns#format runs |
| 19 | `DATEFNS-008` | [apps/web/src/components/floor-plan/DeskPanel.tsx:1138](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L1138) | A condition decides whether date-fns#format runs |
| 20 | `DATEFNS-008` | [apps/web/src/components/floor-plan/DeskPanel.tsx:1145](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L1145) | A condition decides whether date-fns#format runs |
| 21 | `DATEFNS-008` | [apps/web/src/lib/dateFormat.ts:27](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/dateFormat.ts#L27) | Unresolved argument of date-fns#format |
| 22 | `DATEFNS-008` | [apps/web/src/lib/dateFormat.ts:32](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/dateFormat.ts#L32) | Unresolved argument of date-fns#format |
| 23 | `DATEFNS-008` | [apps/web/src/lib/dateFormat.ts:32](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/dateFormat.ts#L32) | Unresolved argument of date-fns#format |
| 24 | `DATEFNS-008` | [apps/web/src/lib/dateFormat.ts:38](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/dateFormat.ts#L38) | Unresolved argument of date-fns#format |
| 25 | `DATEFNS-008` | [apps/web/src/lib/dateFormat.ts:38](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/dateFormat.ts#L38) | Unresolved argument of date-fns#format |
| 26 | `DATEFNS-008` | [apps/web/src/lib/dateFormat.ts:40](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/dateFormat.ts#L40) | A condition decides whether date-fns#format runs |
| 27 | `DATEFNS-008` | [apps/web/src/lib/dateFormat.ts:40](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/dateFormat.ts#L40) | A condition decides whether date-fns#format runs |
| 28 | `DATEFNS-008` | [apps/web/src/lib/dateFormat.ts:40](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/dateFormat.ts#L40) | A condition decides whether date-fns#format runs |
| 29 | `DATEFNS-008` | [apps/web/src/lib/dateFormat.ts:42](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/dateFormat.ts#L42) | Unresolved argument of date-fns#format |
| 30 | `DATEFNS-008` | [apps/web/src/lib/dateFormat.ts:42](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/dateFormat.ts#L42) | Unresolved argument of date-fns#format |
| 31 | `DATEFNS-008` | [apps/web/src/lib/dateFormat.ts:42](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/dateFormat.ts#L42) | Unresolved argument of date-fns#format |
| 32 | `DATEFNS-008` | [apps/web/src/lib/dateFormat.ts:42](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/dateFormat.ts#L42) | Unresolved argument of date-fns#format |
| 33 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:27](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L27) | Unresolved argument of date-fns#format |
| 34 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:44](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L44) | Unresolved argument of date-fns#format |
| 35 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:49](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L49) | Unresolved argument of date-fns#format |
| 36 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:49](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L49) | Unresolved argument of date-fns#format |
| 37 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:55](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L55) | Unresolved argument of date-fns#format |
| 38 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:55](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L55) | Unresolved argument of date-fns#format |
| 39 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:57](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L57) | A condition decides whether date-fns#format runs |
| 40 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:57](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L57) | A condition decides whether date-fns#format runs |
| 41 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:57](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L57) | A condition decides whether date-fns#format runs |
| 42 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:59](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L59) | Unresolved argument of date-fns#format |
| 43 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:59](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L59) | Unresolved argument of date-fns#format |
| 44 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:59](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L59) | Unresolved argument of date-fns#format |
| 45 | `DATEFNS-008` | [apps/web/src/lib/utils.ts:59](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/lib/utils.ts#L59) | Unresolved argument of date-fns#format |
| 46 | `DATEFNS-008` | [apps/web/src/pages/FloorPage.tsx:260](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/FloorPage.tsx#L260) | Unresolved argument of date-fns#format |
| 47 | `DATEFNS-008` | [apps/web/src/pages/FloorPage.tsx:399](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/FloorPage.tsx#L399) | A condition decides whether date-fns#format runs |
| 48 | `DATEFNS-008` | [apps/web/src/pages/FloorPage.tsx:463](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/FloorPage.tsx#L463) | A condition decides whether date-fns#format runs |
| 49 | `DATEFNS-008` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:199](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L199) | A condition decides whether date-fns#format runs |
| 50 | `DATEFNS-008` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:201](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L201) | A condition decides whether date-fns#format runs |
| 51 | `DATEFNS-008` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:586](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L586) | A condition decides whether date-fns#format runs |
| 52 | `DATEFNS-008` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:588](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L588) | A condition decides whether date-fns#format runs |
| 53 | `DATEFNS-008` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:998](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L998) | Unresolved argument of date-fns#format |
| 54 | `DATEFNS-009` | [apps/web/src/pages/BookingsPage.tsx:494](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/BookingsPage.tsx#L494) | Unresolved argument of date-fns#parseISO |
| 55 | `DATEFNS-009` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:199](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L199) | A condition decides whether date-fns#parseISO runs |
| 56 | `DATEFNS-009` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:201](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L201) | A condition decides whether date-fns#parseISO runs |
| 57 | `DATEFNS-009` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:586](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L586) | A condition decides whether date-fns#parseISO runs |
| 58 | `DATEFNS-009` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:588](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L588) | A condition decides whether date-fns#parseISO runs |
| 59 | `DATEFNS-010` | [apps/web/src/pages/FloorPage.tsx:267](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/FloorPage.tsx#L267) | Unresolved argument of date-fns#addDays |
| 60 | `DATEFNS-015` | [apps/web/src/pages/admin/WebhooksAdminPage.tsx:421](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/WebhooksAdminPage.tsx#L421) | A condition decides whether date-fns#formatDistanceToNow runs |
| 61 | `DATEFNS-015` | [apps/web/src/pages/admin/WebhooksAdminPage.tsx:427](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/WebhooksAdminPage.tsx#L427) | A condition decides whether date-fns#formatDistanceToNow runs |
| 62 | `FASTIFY-005` | [apps/api/src/app.ts:293](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/app.ts#L293) | A condition decides whether fastify#default runs |
| 63 | `FASTIFY-005` | [apps/api/src/app.ts:297](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/app.ts#L297) | A condition decides whether fastify#default runs |
| 64 | `FASTIFY-006` | [apps/api/src/app.ts:293](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/app.ts#L293) | A condition decides whether fastify#default runs |
| 65 | `FASTIFY-006` | [apps/api/src/app.ts:297](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/app.ts#L297) | A condition decides whether fastify#default runs |
| 66 | `FASTIFY-013` | [apps/api/src/app.ts:367](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/app.ts#L367) | A condition decides whether fastify#default runs |
| 67 | `FASTIFY-014` | [apps/api/src/app.ts:367](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/app.ts#L367) | A condition decides whether fastify#default runs |
| 68 | `FASTIFY-015` | [apps/api/src/app.ts:367](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/app.ts#L367) | A condition decides whether fastify#default runs |
| 69 | `FASTIFY-016` | [apps/api/src/app.ts:367](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/app.ts#L367) | A condition decides whether fastify#default runs |
| 70 | `FASTIFY-021` | [apps/api/src/app.ts:367](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/app.ts#L367) | A condition decides whether fastify#default runs |
| 71 | `JWT-002` | [apps/api/src/lib/jwt.ts:55](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/jwt.ts#L55) | Unresolved argument of jsonwebtoken#default.sign |
| 72 | `JWT-003` | [apps/api/src/lib/jwt.ts:71](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/jwt.ts#L71) | Unresolved argument of jsonwebtoken#default.verify |
| 73 | `NODEMAILER-009` | [apps/api/src/lib/mailer.ts:15](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/mailer.ts#L15) | Cannot verify nodemailer#default.createTransport secure |
| 74 | `PG-011` | [apps/api/src/lib/ballot.ts:246](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/ballot.ts#L246) | Cannot verify pg#Client sslnegotiation |
| 75 | `PRISMA-001` | [apps/api/src/lib/ballot.ts:219](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/ballot.ts#L219) | Unresolved argument of @prisma/client#PrismaClient |
| 76 | `PRISMA-001` | [apps/api/src/lib/ballot.ts:330](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/ballot.ts#L330) | Unresolved argument of @prisma/client#PrismaClient |
| 77 | `PRISMA-001` | [apps/api/src/lib/ballot.ts:471](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/ballot.ts#L471) | Unresolved argument of @prisma/client#PrismaClient |
| 78 | `PRISMA-001` | [apps/api/src/lib/ballot.ts:603](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/ballot.ts#L603) | Unresolved argument of @prisma/client#PrismaClient |
| 79 | `PRISMA-001` | [apps/api/src/lib/ballot.ts:801](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/ballot.ts#L801) | Unresolved argument of @prisma/client#PrismaClient |
| 80 | `PRISMA-001` | [apps/api/src/lib/ballot.ts:947](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/ballot.ts#L947) | Unresolved argument of @prisma/client#PrismaClient |
| 81 | `PRISMA-001` | [apps/api/src/lib/group-mapping.ts:194](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/group-mapping.ts#L194) | Unresolved argument of @prisma/client#PrismaClient |
| 82 | `PRISMA-001` | [apps/api/src/lib/ldap.ts:272](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/ldap.ts#L272) | Unresolved argument of @prisma/client#PrismaClient |
| 83 | `PRISMA-001` | [apps/api/src/lib/manager.ts:77](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/manager.ts#L77) | Unresolved argument of @prisma/client#PrismaClient |
| 84 | `PRISMA-001` | [apps/api/src/lib/queue.ts:55](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/queue.ts#L55) | Unresolved argument of @prisma/client#PrismaClient |
| 85 | `PRISMA-001` | [apps/api/src/lib/queue.ts:2252](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/queue.ts#L2252) | Unresolved argument of @prisma/client#PrismaClient |
| 86 | `PRISMA-001` | [apps/api/src/lib/queue.ts:2303](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/lib/queue.ts#L2303) | Unresolved argument of @prisma/client#PrismaClient |
| 87 | `PRISMA-001` | [apps/api/src/routes/assets.ts:180](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/assets.ts#L180) | Unresolved argument of @prisma/client#PrismaClient |
| 88 | `PRISMA-001` | [apps/api/src/routes/assets.ts:422](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/assets.ts#L422) | Unresolved argument of @prisma/client#PrismaClient |
| 89 | `PRISMA-001` | [apps/api/src/routes/assets.ts:493](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/assets.ts#L493) | Unresolved argument of @prisma/client#PrismaClient |
| 90 | `PRISMA-001` | [apps/api/src/routes/assets.ts:953](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/assets.ts#L953) | Unresolved argument of @prisma/client#PrismaClient |
| 91 | `PRISMA-001` | [apps/api/src/routes/assets.ts:1049](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/assets.ts#L1049) | Unresolved argument of @prisma/client#PrismaClient |
| 92 | `PRISMA-001` | [apps/api/src/routes/assets.ts:1127](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/assets.ts#L1127) | Unresolved argument of @prisma/client#PrismaClient |
| 93 | `PRISMA-001` | [apps/api/src/routes/assets.ts:1215](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/assets.ts#L1215) | Unresolved argument of @prisma/client#PrismaClient |
| 94 | `PRISMA-001` | [apps/api/src/routes/assets.ts:1876](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/assets.ts#L1876) | Unresolved argument of @prisma/client#PrismaClient |
| 95 | `PRISMA-001` | [apps/api/src/routes/ballots.ts:355](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/ballots.ts#L355) | Unresolved argument of @prisma/client#PrismaClient |
| 96 | `PRISMA-001` | [apps/api/src/routes/bookings.ts:347](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/bookings.ts#L347) | Unresolved argument of @prisma/client#PrismaClient |
| 97 | `PRISMA-001` | [apps/api/src/routes/bookings.ts:1042](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/bookings.ts#L1042) | Unresolved argument of @prisma/client#PrismaClient |
| 98 | `PRISMA-001` | [apps/api/src/routes/bookings/swaps.ts:251](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/bookings/swaps.ts#L251) | Unresolved argument of @prisma/client#PrismaClient |
| 99 | `PRISMA-001` | [apps/api/src/routes/bookings/transfers.ts:160](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/bookings/transfers.ts#L160) | Unresolved argument of @prisma/client#PrismaClient |
| 100 | `PRISMA-001` | [apps/api/src/routes/bookings/update.ts:123](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/bookings/update.ts#L123) | Unresolved argument of @prisma/client#PrismaClient |
| 101 | `PRISMA-001` | [apps/api/src/routes/buildings.ts:532](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/buildings.ts#L532) | Unresolved argument of @prisma/client#PrismaClient |
| 102 | `PRISMA-001` | [apps/api/src/routes/buildings.ts:703](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/buildings.ts#L703) | Unresolved argument of @prisma/client#PrismaClient |
| 103 | `PRISMA-001` | [apps/api/src/routes/floors.ts:272](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/floors.ts#L272) | Unresolved argument of @prisma/client#PrismaClient |
| 104 | `PRISMA-001` | [apps/api/src/routes/floors.ts:463](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/floors.ts#L463) | Unresolved argument of @prisma/client#PrismaClient |
| 105 | `PRISMA-001` | [apps/api/src/routes/floors.ts:583](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/floors.ts#L583) | Unresolved argument of @prisma/client#PrismaClient |
| 106 | `PRISMA-001` | [apps/api/src/routes/import.ts:221](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/import.ts#L221) | Unresolved argument of @prisma/client#PrismaClient |
| 107 | `PRISMA-001` | [apps/api/src/routes/leases.ts:307](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/leases.ts#L307) | Unresolved argument of @prisma/client#PrismaClient |
| 108 | `PRISMA-001` | [apps/api/src/routes/leases.ts:397](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/leases.ts#L397) | Unresolved argument of @prisma/client#PrismaClient |
| 109 | `PRISMA-001` | [apps/api/src/routes/manager-requests.ts:86](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/manager-requests.ts#L86) | Unresolved argument of @prisma/client#PrismaClient |
| 110 | `PRISMA-001` | [apps/api/src/routes/manager-requests.ts:197](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/manager-requests.ts#L197) | Unresolved argument of @prisma/client#PrismaClient |
| 111 | `PRISMA-001` | [apps/api/src/routes/queue.ts:111](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/queue.ts#L111) | Unresolved argument of @prisma/client#PrismaClient |
| 112 | `PRISMA-001` | [apps/api/src/routes/queue.ts:212](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/queue.ts#L212) | Unresolved argument of @prisma/client#PrismaClient |
| 113 | `PRISMA-001` | [apps/api/src/routes/queue.ts:330](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/queue.ts#L330) | Unresolved argument of @prisma/client#PrismaClient |
| 114 | `PRISMA-001` | [apps/api/src/routes/queue.ts:482](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/queue.ts#L482) | Unresolved argument of @prisma/client#PrismaClient |
| 115 | `PRISMA-001` | [apps/api/src/routes/recurring.ts:178](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/recurring.ts#L178) | Unresolved argument of @prisma/client#PrismaClient |
| 116 | `PRISMA-001` | [apps/api/src/routes/recurring.ts:452](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/recurring.ts#L452) | Unresolved argument of @prisma/client#PrismaClient |
| 117 | `PRISMA-001` | [apps/api/src/routes/recurring.ts:829](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/recurring.ts#L829) | Unresolved argument of @prisma/client#PrismaClient |
| 118 | `PRISMA-001` | [apps/api/src/routes/scim.ts:272](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/scim.ts#L272) | Unresolved argument of @prisma/client#PrismaClient |
| 119 | `PRISMA-001` | [apps/api/src/routes/scim.ts:392](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/scim.ts#L392) | Unresolved argument of @prisma/client#PrismaClient |
| 120 | `PRISMA-001` | [apps/api/src/routes/scim.ts:519](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/scim.ts#L519) | Unresolved argument of @prisma/client#PrismaClient |
| 121 | `PRISMA-001` | [apps/api/src/routes/scim.ts:611](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/scim.ts#L611) | Unresolved argument of @prisma/client#PrismaClient |
| 122 | `PRISMA-001` | [apps/api/src/routes/scim.ts:723](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/scim.ts#L723) | Unresolved argument of @prisma/client#PrismaClient |
| 123 | `PRISMA-001` | [apps/api/src/routes/settings.ts:360](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/settings.ts#L360) | Unresolved argument of @prisma/client#PrismaClient |
| 124 | `PRISMA-001` | [apps/api/src/routes/settings.ts:500](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/settings.ts#L500) | Unresolved argument of @prisma/client#PrismaClient |
| 125 | `PRISMA-001` | [apps/api/src/routes/settings.ts:539](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/settings.ts#L539) | Unresolved argument of @prisma/client#PrismaClient |
| 126 | `PRISMA-001` | [apps/api/src/routes/settings.ts:582](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/settings.ts#L582) | Unresolved argument of @prisma/client#PrismaClient |
| 127 | `PRISMA-001` | [apps/api/src/routes/settings.ts:676](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/settings.ts#L676) | Unresolved argument of @prisma/client#PrismaClient |
| 128 | `PRISMA-001` | [apps/api/src/routes/settings.ts:803](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/settings.ts#L803) | Unresolved argument of @prisma/client#PrismaClient |
| 129 | `PRISMA-001` | [apps/api/src/routes/settings.ts:965](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/settings.ts#L965) | Unresolved argument of @prisma/client#PrismaClient |
| 130 | `PRISMA-001` | [apps/api/src/routes/settings.ts:994](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/settings.ts#L994) | Unresolved argument of @prisma/client#PrismaClient |
| 131 | `PRISMA-001` | [apps/api/src/routes/settings.ts:1025](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/settings.ts#L1025) | Unresolved argument of @prisma/client#PrismaClient |
| 132 | `PRISMA-001` | [apps/api/src/routes/settings.ts:1129](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/settings.ts#L1129) | Unresolved argument of @prisma/client#PrismaClient |
| 133 | `PRISMA-001` | [apps/api/src/routes/settings.ts:1162](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/settings.ts#L1162) | Unresolved argument of @prisma/client#PrismaClient |
| 134 | `PRISMA-001` | [apps/api/src/routes/subscriptions.ts:23](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/subscriptions.ts#L23) | Unresolved argument of @prisma/client#PrismaClient |
| 135 | `PRISMA-001` | [apps/api/src/routes/users.ts:334](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/users.ts#L334) | Unresolved argument of @prisma/client#PrismaClient |
| 136 | `PRISMA-001` | [apps/api/src/routes/users.ts:761](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/users.ts#L761) | Unresolved argument of @prisma/client#PrismaClient |
| 137 | `PRISMA-001` | [apps/api/src/routes/users.ts:935](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/users.ts#L935) | Unresolved argument of @prisma/client#PrismaClient |
| 138 | `PRISMA-001` | [apps/api/src/routes/zones.ts:159](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/api/src/routes/zones.ts#L159) | Unresolved argument of @prisma/client#PrismaClient |
| 139 | `TQ-QUERY-006` | [apps/web/src/hooks/useFavourites.ts:16](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/hooks/useFavourites.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 140 | `TQ-QUERY-012` | [apps/web/src/components/floor-plan/DeskPanel.tsx:62](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L62) | Cannot verify @tanstack/react-query#useQuery enabled |
| 141 | `TQ-QUERY-012` | [apps/web/src/components/floor-plan/DeskPanel.tsx:146](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L146) | Cannot verify @tanstack/react-query#useQuery enabled |
| 142 | `TQ-QUERY-012` | [apps/web/src/components/floor-plan/DeskPanel.tsx:630](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L630) | Cannot verify @tanstack/react-query#useQuery enabled |
| 143 | `TQ-QUERY-012` | [apps/web/src/components/floor-plan/DeskPanel.tsx:670](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/floor-plan/DeskPanel.tsx#L670) | Cannot verify @tanstack/react-query#useQuery enabled |
| 144 | `TQ-QUERY-012` | [apps/web/src/components/layout/NotificationBell.tsx:99](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/layout/NotificationBell.tsx#L99) | Cannot verify @tanstack/react-query#useQuery enabled |
| 145 | `TQ-QUERY-012` | [apps/web/src/components/layout/Sidebar.tsx:110](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/layout/Sidebar.tsx#L110) | Cannot verify @tanstack/react-query#useQuery enabled |
| 146 | `TQ-QUERY-012` | [apps/web/src/components/layout/navStyles/FloatingNav.tsx:482](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/layout/navStyles/FloatingNav.tsx#L482) | Cannot verify @tanstack/react-query#useQuery enabled |
| 147 | `TQ-QUERY-012` | [apps/web/src/components/layout/navStyles/RailNav.tsx:291](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/layout/navStyles/RailNav.tsx#L291) | Cannot verify @tanstack/react-query#useQuery enabled |
| 148 | `TQ-QUERY-012` | [apps/web/src/components/layout/navStyles/SidebarNav.tsx:223](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/layout/navStyles/SidebarNav.tsx#L223) | Cannot verify @tanstack/react-query#useQuery enabled |
| 149 | `TQ-QUERY-012` | [apps/web/src/components/layout/navStyles/TopNav.tsx:229](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/layout/navStyles/TopNav.tsx#L229) | Cannot verify @tanstack/react-query#useQuery enabled |
| 150 | `TQ-QUERY-012` | [apps/web/src/components/rbac/AccessInspector.tsx:31](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/rbac/AccessInspector.tsx#L31) | Cannot verify @tanstack/react-query#useQuery enabled |
| 151 | `TQ-QUERY-012` | [apps/web/src/components/rbac/AccessInspector.tsx:126](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/components/rbac/AccessInspector.tsx#L126) | Cannot verify @tanstack/react-query#useQuery enabled |
| 152 | `TQ-QUERY-012` | [apps/web/src/hooks/useBallots.ts:16](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/hooks/useBallots.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 153 | `TQ-QUERY-012` | [apps/web/src/hooks/useBallots.ts:25](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/hooks/useBallots.ts#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 154 | `TQ-QUERY-012` | [apps/web/src/hooks/useBallots.ts:34](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/hooks/useBallots.ts#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 155 | `TQ-QUERY-012` | [apps/web/src/hooks/useFloor.ts:7](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/hooks/useFloor.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 156 | `TQ-QUERY-012` | [apps/web/src/hooks/useFloor.ts:17](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/hooks/useFloor.ts#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 157 | `TQ-QUERY-012` | [apps/web/src/hooks/usePushSubscription.ts:27](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/hooks/usePushSubscription.ts#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 158 | `TQ-QUERY-012` | [apps/web/src/pages/BookingsPage.tsx:161](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/BookingsPage.tsx#L161) | Cannot verify @tanstack/react-query#useQuery enabled |
| 159 | `TQ-QUERY-012` | [apps/web/src/pages/BookingsPage.tsx:239](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/BookingsPage.tsx#L239) | Cannot verify @tanstack/react-query#useQuery enabled |
| 160 | `TQ-QUERY-012` | [apps/web/src/pages/BookingsPage.tsx:250](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/BookingsPage.tsx#L250) | Cannot verify @tanstack/react-query#useQuery enabled |
| 161 | `TQ-QUERY-012` | [apps/web/src/pages/BookingsPage.tsx:815](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/BookingsPage.tsx#L815) | Cannot verify @tanstack/react-query#useQuery enabled |
| 162 | `TQ-QUERY-012` | [apps/web/src/pages/BuildingPage.tsx:13](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/BuildingPage.tsx#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 163 | `TQ-QUERY-012` | [apps/web/src/pages/admin/AssetsAdminPage.tsx:367](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/AssetsAdminPage.tsx#L367) | Cannot verify @tanstack/react-query#useQuery enabled |
| 164 | `TQ-QUERY-012` | [apps/web/src/pages/admin/BallotsAdminPage.tsx:181](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/BallotsAdminPage.tsx#L181) | Cannot verify @tanstack/react-query#useQuery enabled |
| 165 | `TQ-QUERY-012` | [apps/web/src/pages/admin/BookingsReportPage.tsx:71](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/BookingsReportPage.tsx#L71) | Cannot verify @tanstack/react-query#useQuery enabled |
| 166 | `TQ-QUERY-012` | [apps/web/src/pages/admin/BookingsReportPage.tsx:79](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/BookingsReportPage.tsx#L79) | Cannot verify @tanstack/react-query#useQuery enabled |
| 167 | `TQ-QUERY-012` | [apps/web/src/pages/admin/BuildingDetailAdminPage.tsx:347](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/BuildingDetailAdminPage.tsx#L347) | Cannot verify @tanstack/react-query#useQuery enabled |
| 168 | `TQ-QUERY-012` | [apps/web/src/pages/admin/BuildingDetailAdminPage.tsx:801](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/BuildingDetailAdminPage.tsx#L801) | Cannot verify @tanstack/react-query#useQuery enabled |
| 169 | `TQ-QUERY-012` | [apps/web/src/pages/admin/DepartmentsAdminPage.tsx:77](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/DepartmentsAdminPage.tsx#L77) | Cannot verify @tanstack/react-query#useQuery enabled |
| 170 | `TQ-QUERY-012` | [apps/web/src/pages/admin/DepartmentsAdminPage.tsx:84](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/DepartmentsAdminPage.tsx#L84) | Cannot verify @tanstack/react-query#useQuery enabled |
| 171 | `TQ-QUERY-012` | [apps/web/src/pages/admin/FloorAdminPage.tsx:294](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/FloorAdminPage.tsx#L294) | Cannot verify @tanstack/react-query#useQuery enabled |
| 172 | `TQ-QUERY-012` | [apps/web/src/pages/admin/FloorAdminPage.tsx:881](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/FloorAdminPage.tsx#L881) | Cannot verify @tanstack/react-query#useQuery enabled |
| 173 | `TQ-QUERY-012` | [apps/web/src/pages/admin/FloorAdminPage.tsx:1178](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/FloorAdminPage.tsx#L1178) | Cannot verify @tanstack/react-query#useQuery enabled |
| 174 | `TQ-QUERY-012` | [apps/web/src/pages/admin/GroupsAdminPage.tsx:156](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/GroupsAdminPage.tsx#L156) | Cannot verify @tanstack/react-query#useQuery enabled |
| 175 | `TQ-QUERY-012` | [apps/web/src/pages/admin/GroupsAdminPage.tsx:163](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/GroupsAdminPage.tsx#L163) | Cannot verify @tanstack/react-query#useQuery enabled |
| 176 | `TQ-QUERY-012` | [apps/web/src/pages/admin/GroupsAdminPage.tsx:176](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/GroupsAdminPage.tsx#L176) | Cannot verify @tanstack/react-query#useQuery enabled |
| 177 | `TQ-QUERY-012` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:736](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L736) | Cannot verify @tanstack/react-query#useQuery enabled |
| 178 | `TQ-QUERY-012` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:743](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L743) | Cannot verify @tanstack/react-query#useQuery enabled |
| 179 | `TQ-QUERY-012` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:828](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L828) | Cannot verify @tanstack/react-query#useQuery enabled |
| 180 | `TQ-QUERY-012` | [apps/web/src/pages/admin/ReportsAdminPage.tsx:942](https://github.com/c0dewhacker/Roomer/blob/f51afc4fe05057c05f32c2a61591d417888b5858/apps/web/src/pages/admin/ReportsAdminPage.tsx#L942) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.108.4 | 0 | 1,268 | 42 | 0 |
| `zod` | 4.6.7 | 0 | 660 | 0 | 0 |
| `react` | 19.3.1 | 0 | 269 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 22 | 64 | 0 |
| `date-fns` | 4.4.0 | 0 | 10 | 52 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 55 | 0 | 0 |
| `fastify` | 5.12.8 | 0 | 17 | 9 | 6 |
| `pg` | 8.23.1 | 0 | 22 | 1 | 3 |
| `@aws-sdk/client-s3` | 3.1184.0 | 0 | 1 | 9 | 6 |
| `jsonwebtoken` | 9.0.3 | 0 | 12 | 2 | 2 |
| `nodemailer` | 10.6.5 | 0 | 3 | 1 | 3 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `zustand` | 5.1.0 | 0 | 4 | 0 | 0 |
| `pg-boss` | 12.40.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,350** | **180** | **21** |

<details>
<summary>Results by rule (107 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 4 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 5 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 8 | 44 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 5 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 2 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 2 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 3 | 2 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 3 | 2 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 3 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 3 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 3 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 3 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 3 | 1 | 0 |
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
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 2 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 1 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 1 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 1 | 64 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 3 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 3 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 3 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 3 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 3 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 3 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 3 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 35 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 58 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 55 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 22 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 97 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 11 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 11 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 11 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 11 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 281 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 123 | 1 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 83 | 41 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 124 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 281 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 124 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 124 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 124 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 118 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 40 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 26 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 467 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 76 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint-react/eslint-plugin`, `@fastify/cookie`, `@fastify/cors`, `@fastify/formbody`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/rate-limit`, `@fastify/session`, `@fastify/swagger`, `@fastify/swagger-ui`, `@fontsource-variable/inter`, `@hookform/resolvers`, `@node-saml/node-saml`, `@prisma/adapter-pg`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@types/bcryptjs`, `@types/connect-pg-simple`, `@types/jsonwebtoken`, `@types/ldapjs`, `@types/node`, `@types/pg`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/web-push`, `autoprefixer`, `bcryptjs`, `class-variance-authority`, `clsx`, `connect-pg-simple`, `date-fns-tz`, `dxf-parser`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fastify-plugin`, `konva`, `ldapjs`, `lucide-react`, `openid-client`, `pdfjs-dist`, `pino-pretty`, `postcss`, `prisma`, `prom-client`, `qrcode`, `react-konva`, `react-router-dom`, `recharts`, `sharp`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `turbo`, `typescript`, `typescript-eslint`, `undici`, `use-image`, `vite-plugin-pwa`, `web-push`, `workbox-precaching`, `workbox-routing`, `workbox-window`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/c0dewhacker/Roomer.git
cd Roomer
git checkout f51afc4fe05057c05f32c2a61591d417888b5858
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
