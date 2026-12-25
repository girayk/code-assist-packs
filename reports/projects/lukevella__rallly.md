# lukevella/rallly

The scan reported no problems. 90 of the 2,809 checks stayed open.

| | |
|---|---|
| Project | [lukevella/rallly](https://github.com/lukevella/rallly) |
| Commit | [`93adfc8`](https://github.com/lukevella/rallly/tree/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,443 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,809 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,412 | The code follows the rule |
| Open | 90 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 307 | The rule does not concern this place or the installed version |
| **Total** | **2,809** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lukevella__rallly.csv](lukevella__rallly.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 48 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 42 | It is added in a way that the source does not show completely. |
| **Total** | **90** | |

<details>
<summary>All 90 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/web/src/app/api/storage/\[...key\]/route.ts:21](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/app/api/storage/%5B...key%5D/route.ts#L21) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [apps/web/src/app/api/storage/\[...key\]/route.ts:147](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/app/api/storage/%5B...key%5D/route.ts#L147) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [apps/web/src/lib/storage/asset-upload.ts:94](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/lib/storage/asset-upload.ts#L94) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [apps/web/src/lib/storage/asset-upload.ts:136](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/lib/storage/asset-upload.ts#L136) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-005` | [apps/web/src/app/api/storage/\[...key\]/route.ts:21](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/app/api/storage/%5B...key%5D/route.ts#L21) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 6 | `AWS-S3-005` | [apps/web/src/app/api/storage/\[...key\]/route.ts:147](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/app/api/storage/%5B...key%5D/route.ts#L147) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `AWS-S3-005` | [apps/web/src/lib/storage/asset-upload.ts:136](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/lib/storage/asset-upload.ts#L136) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 8 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-agenda-view.tsx:139](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-agenda-view.tsx#L139) | A condition decides whether date-fns#format runs |
| 9 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-agenda-view.tsx:142](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-agenda-view.tsx#L142) | A condition decides whether date-fns#format runs |
| 10 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-event.tsx:224](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-event.tsx#L224) | A condition decides whether date-fns#format runs |
| 11 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-event.tsx:261](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-event.tsx#L261) | A condition decides whether date-fns#format runs |
| 12 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-event.tsx:270](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-event.tsx#L270) | A condition decides whether date-fns#format runs |
| 13 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:183](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L183) | Unresolved argument of date-fns#format |
| 14 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:186](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L186) | Unresolved argument of date-fns#format |
| 15 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:193](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L193) | Unresolved argument of date-fns#format |
| 16 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:196](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L196) | A condition decides whether date-fns#format runs |
| 17 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:199](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L199) | A condition decides whether date-fns#format runs |
| 18 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:205](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L205) | A condition decides whether date-fns#format runs |
| 19 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:205](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L205) | A condition decides whether date-fns#format runs |
| 20 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:208](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L208) | A condition decides whether date-fns#format runs |
| 21 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:208](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L208) | A condition decides whether date-fns#format runs |
| 22 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:210](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L210) | Unresolved argument of date-fns#format |
| 23 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:210](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L210) | Unresolved argument of date-fns#format |
| 24 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:217](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L217) | A condition decides whether date-fns#format runs |
| 25 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:217](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L217) | A condition decides whether date-fns#format runs |
| 26 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:219](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L219) | Unresolved argument of date-fns#format |
| 27 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:219](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L219) | Unresolved argument of date-fns#format |
| 28 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:223](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L223) | Unresolved argument of date-fns#format |
| 29 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-i18n.tsx:223](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-i18n.tsx#L223) | Unresolved argument of date-fns#format |
| 30 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-month-view.tsx:210](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-month-view.tsx#L210) | A condition decides whether date-fns#format runs |
| 31 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-month-view.tsx:217](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-month-view.tsx#L217) | A condition decides whether date-fns#format runs |
| 32 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-month-view.tsx:901](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-month-view.tsx#L901) | Unresolved argument of date-fns#format |
| 33 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-month-view.tsx:936](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-month-view.tsx#L936) | Unresolved argument of date-fns#format |
| 34 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-month-view.tsx:1109](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-month-view.tsx#L1109) | Unresolved argument of date-fns#format |
| 35 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-nav.tsx:133](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-nav.tsx#L133) | Unresolved argument of date-fns#format |
| 36 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-time-grid.tsx:372](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-time-grid.tsx#L372) | A condition decides whether date-fns#format runs |
| 37 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-time-grid.tsx:804](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-time-grid.tsx#L804) | A condition decides whether date-fns#format runs |
| 38 | `DATEFNS-008` | [packages/ui/src/event-calendar/event-calendar-time-grid.tsx:1013](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-time-grid.tsx#L1013) | Unresolved argument of date-fns#format |
| 39 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-dnd.tsx:380](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-dnd.tsx#L380) | A condition decides whether date-fns#addDays runs |
| 40 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-dnd.tsx:424](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-dnd.tsx#L424) | A condition decides whether date-fns#addDays runs |
| 41 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-dnd.tsx:440](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-dnd.tsx#L440) | A condition decides whether date-fns#addDays runs |
| 42 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-dnd.tsx:467](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-dnd.tsx#L467) | A condition decides whether date-fns#addDays runs |
| 43 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-dnd.tsx:468](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-dnd.tsx#L468) | A condition decides whether date-fns#addDays runs |
| 44 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-lib.tsx:87](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-lib.tsx#L87) | A condition decides whether date-fns#addDays runs |
| 45 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-lib.tsx:89](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-lib.tsx#L89) | A condition decides whether date-fns#addDays runs |
| 46 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-lib.tsx:112](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-lib.tsx#L112) | Unresolved argument of date-fns#addDays |
| 47 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-lib.tsx:118](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-lib.tsx#L118) | Unresolved argument of date-fns#addDays |
| 48 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-lib.tsx:132](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-lib.tsx#L132) | Unresolved argument of date-fns#addDays |
| 49 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-lib.tsx:134](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-lib.tsx#L134) | Unresolved argument of date-fns#addDays |
| 50 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-lib.tsx:135](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-lib.tsx#L135) | Unresolved argument of date-fns#addDays |
| 51 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-nav.tsx:521](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-nav.tsx#L521) | Unresolved argument of date-fns#addDays |
| 52 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-recurrence.tsx:307](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-recurrence.tsx#L307) | A condition decides whether date-fns#addDays runs |
| 53 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-recurrence.tsx:314](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-recurrence.tsx#L314) | A condition decides whether date-fns#addDays runs |
| 54 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-recurrence.tsx:342](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-recurrence.tsx#L342) | A condition decides whether date-fns#addDays runs |
| 55 | `DATEFNS-010` | [packages/ui/src/event-calendar/event-calendar-recurrence.tsx:346](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar-recurrence.tsx#L346) | A condition decides whether date-fns#addDays runs |
| 56 | `NODEMAILER-004` | [packages/emails/src/transport.ts:20](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/emails/src/transport.ts#L20) | Cannot verify nodemailer#createTransport SES.sesClient |
| 57 | `NODEMAILER-009` | [packages/emails/src/transport.ts:63](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/emails/src/transport.ts#L63) | Cannot verify nodemailer#createTransport secure |
| 58 | `PINO-003` | [packages/logger/src/index.ts:17](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/logger/src/index.ts#L17) | Cannot verify pino#default transport |
| 59 | `PINO-011` | [packages/logger/src/index.ts:17](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/logger/src/index.ts#L17) | Cannot verify pino#default redact.paths |
| 60 | `PRISMA-011` | [packages/database/src/client.ts:13](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/database/src/client.ts#L13) | A condition decides whether @prisma/client#PrismaClient runs |
| 61 | `PRISMA-012` | [packages/database/src/client.ts:13](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/database/src/client.ts#L13) | A condition decides whether @prisma/client#PrismaClient runs |
| 62 | `PRISMA-015` | [packages/database/src/client.ts:13](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/database/src/client.ts#L13) | A condition decides whether @prisma/client#PrismaClient runs |
| 63 | `PRISMA-016` | [packages/database/src/client.ts:13](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/database/src/client.ts#L13) | A condition decides whether @prisma/client#PrismaClient runs |
| 64 | `PRISMA-017` | [packages/database/src/client.ts:13](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/database/src/client.ts#L13) | A condition decides whether @prisma/client#PrismaClient runs |
| 65 | `PRISMA-018` | [packages/database/src/client.ts:13](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/database/src/client.ts#L13) | A condition decides whether @prisma/client#PrismaClient runs |
| 66 | `PRISMA-019` | [packages/database/src/client.ts:13](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/database/src/client.ts#L13) | A condition decides whether @prisma/client#PrismaClient runs |
| 67 | `REACT-002` | [apps/landing/src/components/home/faq.tsx:52](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/landing/src/components/home/faq.tsx#L52) | A condition decides whether react#cloneElement runs |
| 68 | `REACT-005` | [apps/web/src/features/poll/client.tsx:63](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/features/poll/client.tsx#L63) | Unresolved argument of react#default.useContext |
| 69 | `REACT-013` | [packages/ui/src/event-calendar/event-calendar.tsx:895](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar.tsx#L895) | Unresolved argument of react#useSyncExternalStore |
| 70 | `REACT-013` | [packages/ui/src/event-calendar/event-calendar.tsx:1151](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar.tsx#L1151) | Unresolved argument of react#useSyncExternalStore |
| 71 | `REACT-014` | [packages/ui/src/event-calendar/event-calendar.tsx:1151](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/event-calendar/event-calendar.tsx#L1151) | Unresolved argument of react#useSyncExternalStore |
| 72 | `REACT-020` | [apps/landing/src/components/home/faq.tsx:50](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/landing/src/components/home/faq.tsx#L50) | Unresolved argument of react#Children.map |
| 73 | `RHF-001` | [packages/ui/src/form.tsx:31](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/form.tsx#L31) | Cannot verify react-hook-form#Controller render |
| 74 | `RHF-010` | [apps/web/src/app/control-panel/settings/footer-links-field.tsx:89](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/app/control-panel/settings/footer-links-field.tsx#L89) | Cannot verify react-hook-form#Controller name |
| 75 | `RHF-010` | [apps/web/src/app/control-panel/settings/footer-links-field.tsx:114](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/app/control-panel/settings/footer-links-field.tsx#L114) | Cannot verify react-hook-form#Controller name |
| 76 | `RHF-010` | [apps/web/src/features/poll/components/desktop-poll/participant-row-form.tsx:125](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/features/poll/components/desktop-poll/participant-row-form.tsx#L125) | Cannot verify react-hook-form#Controller name |
| 77 | `RHF-010` | [packages/ui/src/form.tsx:31](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/ui/src/form.tsx#L31) | Cannot verify react-hook-form#Controller name |
| 78 | `TLR-005` | [apps/web/src/test/test-utils.tsx:52](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/test/test-utils.tsx#L52) | Cannot verify @testing-library/react#render onUncaughtError |
| 79 | `TLR-007` | [apps/web/src/test/test-utils.tsx:52](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/test/test-utils.tsx#L52) | Cannot verify @testing-library/react#render legacyRoot |
| 80 | `TLR-014` | [apps/web/src/test/test-utils.tsx:52](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/test/test-utils.tsx#L52) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 81 | `TQ-QUERY-002` | [apps/web/src/lib/query-provider.tsx:94](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/lib/query-provider.tsx#L94) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 82 | `TRPC-009` | [apps/web/src/trpc/init.ts:6](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/trpc/init.ts#L6) | Cannot verify @trpc/server#initTRPC.context transformer |
| 83 | `TRPC-010` | [apps/web/src/trpc/routers/event-types.ts:8](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/trpc/routers/event-types.ts#L8) | A condition decides whether @trpc/server#TRPCError runs |
| 84 | `TRPC-010` | [apps/web/src/trpc/trpc.ts:103](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/trpc/trpc.ts#L103) | A condition decides whether @trpc/server#TRPCError runs |
| 85 | `TRPC-011` | [apps/web/src/trpc/routers/event-types.ts:8](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/trpc/routers/event-types.ts#L8) | A condition decides whether @trpc/server#TRPCError runs |
| 86 | `TRPC-011` | [apps/web/src/trpc/trpc.ts:103](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/trpc/trpc.ts#L103) | A condition decides whether @trpc/server#TRPCError runs |
| 87 | `TRPC-012` | [apps/web/src/trpc/routers/event-types.ts:8](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/trpc/routers/event-types.ts#L8) | A condition decides whether @trpc/server#TRPCError runs |
| 88 | `TRPC-012` | [apps/web/src/trpc/trpc.ts:103](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/trpc/trpc.ts#L103) | A condition decides whether @trpc/server#TRPCError runs |
| 89 | `ZOD-027` | [apps/web/src/env.ts:379](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/apps/web/src/env.ts#L379) | Unresolved argument of zod#object |
| 90 | `ZOD-027` | [packages/translations/src/post-translator.ts:21](https://github.com/lukevella/rallly/blob/93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c/packages/translations/src/post-translator.ts#L21) | Unresolved argument of zod#object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.6 | 0 | 930 | 2 | 0 |
| `react` | 19.2.6 | 0 | 584 | 6 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 450 | 0 | 0 |
| `react-hook-form` | 7.71.1 | 0 | 249 | 5 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 198 |
| `@testing-library/react` | 16.3.2 | 0 | 113 | 3 | 32 |
| `date-fns` | 4.4.0 | 0 | 13 | 48 | 0 |
| `@trpc/server` | 11.9.0 | 0 | 37 | 7 | 0 |
| `@vitejs/plugin-react` | 5.1.3 | 0 | 0 | 0 | 18 |
| `hono` | 4.13.26 | 0 | 0 | 0 | 15 |
| `@prisma/client` | 7.8.0 | 0 | 7 | 7 | 0 |
| `nodemailer` | 10.2.0 | 0 | 7 | 2 | 5 |
| `@tanstack/react-query` | 5.90.20 | 0 | 10 | 1 | 0 |
| `stripe` | 13.11.0 | 0 | 0 | 0 | 11 |
| `@aws-sdk/client-s3` | 3.1155.0 | 0 | 2 | 7 | 1 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 9 |
| `pino` | 10.3.0 | 0 | 3 | 2 | 3 |
| `i18next` | 26.3.4 | 0 | 0 | 0 | 6 |
| `react-i18next` | 17.0.8 | 0 | 0 | 0 | 6 |
| `zustand` | 5.0.14 | 0 | 4 | 0 | 0 |
| `openai` | 7.55.0 | 0 | 2 | 0 | 1 |
| `ai` | 6.0.307 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.2.6 | 0 | 1 | 0 | 0 |
| `pg` | 8.18.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,412** | **90** | **307** |

<details>
<summary>Results by rule (142 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 1 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 1 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 4 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 1 | 3 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 31 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 12 | 17 | 0 |
| [`HONO-011`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L153-L153) | 0 | 0 | 0 | 4 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 0 | 7 |
| [`HONO-017`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/bearer-auth/index.ts#L85-L87) | 0 | 0 | 0 | 4 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-009`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L666-L687) | 0 | 0 | 0 | 1 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 4 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 2 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 1 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 1 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 1 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 1 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 1 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 1 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 1 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 5 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 35 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 44 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 4 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 73 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 108 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 78 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 224 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 1 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 3 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 2 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 20 | 1 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 42 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 42 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 42 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 42 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 42 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 17 | 4 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 5 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 24 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 10 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 24 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 10 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 24 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 3 | 0 | 7 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 6 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 24 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 10 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 12 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 3 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 12 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 4 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 101 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 73 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 19 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 6 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 3 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 19 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 50 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 50 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 19 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 79 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 4 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 5 |
| [`TRPC-003`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 11 | 2 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 11 | 2 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 11 | 2 | 0 |
| [`TRPC-014`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 10 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 79 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 9 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 92 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 7 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 7 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 14 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 14 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 298 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 73 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 39 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 481 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 5.1.3 (rules cover 6.x), `ai` 6.0.307 (rules cover 7.x), `hono` 4.13.26 (rules cover 5.x), `i18next` 26.3.4 (rules cover 27.x), `react-i18next` 17.0.8 (rules cover 18.x), `stripe` 13.11.0 (rules cover 23.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `pg`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `better-auth`, `next`, so their rules did not run.
- **No rule pack.** 134 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/openai`, `@aws-sdk/client-sesv2`, `@aws-sdk/credential-provider-node`, `@aws-sdk/s3-request-presigner`, `@axe-core/playwright`, `@babel/core`, `@base-ui/react`, `@biomejs/biome`, `@casl/ability`, `@casl/prisma`, `@casl/react`, `@date-fns/tz`, `@formatjs/icu-messageformat-parser`, `@formatjs/intl-localematcher`, `@googleapis/calendar`, `@googleapis/meet`, `@googleapis/oauth2`, `@hono-rate-limiter/redis`, `@hono/standard-validator`, `@hono/zod-validator`, `@hookform/resolvers`, `@marsidev/react-turnstile`, `@next/bundle-analyzer`, `@next/env`, `@playwright/test`, `@prisma/adapter-pg`, `@react-email/components`, `@react-email/render`, `@react-email/ui`, `@sentry/nextjs`, `@shadcn/lint`, `@svgr/webpack`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tanstack/react-query-devtools`, `@testing-library/dom`, `@testing-library/jest-dom`, `@tiptap/extension-link`, `@tiptap/extension-placeholder`, `@tiptap/markdown`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@trpc/client`, `@trpc/next`, `@trpc/react-query`, `@tsconfig/next`, `@tsconfig/strictest`, `@types/color-hash`, `@types/js-cookie`, `@types/negotiator`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/zxcvbn`, `@ui-sdk/core`, `@ui-sdk/react`, `@upstash/ratelimit`, `@upstash/redis`, `@vercel/analytics`, `@vercel/functions`, `calendar-link`, `cheerio`, `class-variance-authority`, `cmdk`, `cn`, `cobe`, `cookie`, `copy-to-clipboard`, `cross-env`, `dayjs`, `dotenv`, `dotenv-cli`, `effect`, `es-toolkit`, `gray-matter`, `hono-openapi`, `hono-rate-limiter`, `husky`, `i18next-cli`, `i18next-icu`, `i18next-resources-to-backend`, `ics`, `input-otp`, `intl-messageformat`, `js-cookie`, `jsdom`, `linkify-react`, `lint-staged`, `lucide-react`, `mdast-util-gfm-autolink-literal`, `micro`, `micromark-extension-gfm-autolink-literal`, `mint`, `motion`, `nanoid`, `negotiator`, `next-mdx-remote`, `next-safe-action`, `next-seo`, `next-themes`, `oxlint`, `php-serialize`, `pino-pretty`, `portless`, `postcss`, `posthog-js`, `posthog-node`, `prettier`, `prisma`, `react-day-picker`, `react-email`, `react-hook-form-persist`, `react-image-crop`, `react-markdown`, `react-use`, `rehype-sanitize`, `remark-breaks`, `remark-mdx`, `remark-parse`, `shiki`, `sonner`, `superjson`, `tailwind-scrollbar`, `tailwindcss-animate`, `tldts`, `tsx`, `turbo`, `typescript`, `undici`, `unified`, `zxcvbn`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lukevella/rallly.git
cd rallly
git checkout 93adfc826bddc2ed1d06d5c76ee1676dd94e4b9c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
