# e-Learning-by-SSE/nm-self-learning

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [e-Learning-by-SSE/nm-self-learning](https://github.com/e-Learning-by-SSE/nm-self-learning) |
| Commit | [`4e2558d`](https://github.com/e-Learning-by-SSE/nm-self-learning/tree/4e2558df036db78f0c5ecc9701365c969268174f) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 963 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7,467 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 2,669 | The code follows the rule |
| Open | 168 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4,629 | The rule does not concern this place or the installed version |
| **Total** | **7,467** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [e-Learning-by-SSE__nm-self-learning.csv.gz](e-Learning-by-SSE__nm-self-learning.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `ZOD-001`, 1 place

| | |
|---|---|
| Rule | `ZOD-001` ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988)) |
| Severity | Warning |
| Library | `zod` 4.6.7 |
| Review | Not reviewed |

**Problem.** The typed record factory takes a key schema and a value schema.

**Fix.** Pass both schemas, using a string key schema to preserve the shorthand behavior.

<details>
<summary>The place</summary>

- [libs/data-access/database/prisma/migrations/20250624115908\_quiz\_order/data-migration.ts:53](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/database/prisma/migrations/20250624115908_quiz_order/data-migration.ts#L53)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 168 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **168** | |

<details>
<summary>All 168 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/site/pages/api/h5p-content/\[...path\].ts:26](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/apps/site/pages/api/h5p-content/%5B...path%5D.ts#L26) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [libs/data-access/api/src/lib/s3/s3client.ts:73](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/s3/s3client.ts#L73) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 3 | `AWS-S3-004` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:164](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L164) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:249](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L249) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 5 | `AWS-S3-004` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:311](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L311) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 6 | `AWS-S3-004` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:348](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L348) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 7 | `AWS-S3-004` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:384](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L384) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 8 | `AWS-S3-004` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:399](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L399) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 9 | `AWS-S3-005` | [apps/site/pages/api/h5p-content/\[...path\].ts:26](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/apps/site/pages/api/h5p-content/%5B...path%5D.ts#L26) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 10 | `AWS-S3-005` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:164](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L164) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 11 | `AWS-S3-005` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:311](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L311) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 12 | `AWS-S3-005` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:348](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L348) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 13 | `AWS-S3-005` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:399](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L399) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 14 | `JWT-002` | [libs/data-access/database/src/lib/access/users/users.ts:42](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/database/src/lib/access/users/users.ts#L42) | Unresolved argument of jsonwebtoken#default.sign |
| 15 | `JWT-003` | [libs/data-access/api/src/lib/trpc/context.ts:35](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/context.ts#L35) | Unresolved argument of jsonwebtoken#default.verify |
| 16 | `JWT-004` | [libs/data-access/api/src/lib/trpc/context.ts:35](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/context.ts#L35) | Unresolved argument of jsonwebtoken#default.verify |
| 17 | `JWT-009` | [libs/data-access/api/src/lib/trpc/context.ts:35](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/context.ts#L35) | Cannot verify jsonwebtoken#default.verify algorithms |
| 18 | `JWT-010` | [libs/data-access/api/src/lib/trpc/context.ts:35](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/context.ts#L35) | Cannot verify jsonwebtoken#default.verify nonce |
| 19 | `JWT-013` | [libs/data-access/api/src/lib/trpc/context.ts:35](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/context.ts#L35) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 20 | `JWT-014` | [libs/data-access/api/src/lib/trpc/context.ts:35](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/context.ts#L35) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 21 | `JWT-016` | [libs/data-access/api/src/lib/trpc/context.ts:35](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/context.ts#L35) | Cannot verify jsonwebtoken#default.verify algorithms |
| 22 | `JWT-017` | [libs/data-access/api/src/lib/trpc/context.ts:35](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/context.ts#L35) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 23 | `NEXT-IMAGE-001` | [apps/site/pages/authors/\[authorSlug\].tsx:129](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/apps/site/pages/authors/%5BauthorSlug%5D.tsx#L129) | Cannot verify next/image#default width, height |
| 24 | `NEXT-IMAGE-001` | [apps/site/pages/dashboard/courseOverview.tsx:279](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/apps/site/pages/dashboard/courseOverview.tsx#L279) | Cannot verify next/image#default width, height |
| 25 | `NEXT-IMAGE-001` | [apps/site/pages/profile/courseOverview.tsx:271](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/apps/site/pages/profile/courseOverview.tsx#L271) | Cannot verify next/image#default width, height |
| 26 | `NEXT-IMAGE-001` | [apps/site/pages/teams/\[teamSlug\].tsx:70](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/apps/site/pages/teams/%5BteamSlug%5D.tsx#L70) | Cannot verify next/image#default width, height |
| 27 | `NEXT-IMAGE-001` | [libs/feature/diary/src/lib/page-viewer/input-tile.tsx:161](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/diary/src/lib/page-viewer/input-tile.tsx#L161) | Cannot verify next/image#default width, height |
| 28 | `NEXT-IMAGE-001` | [libs/feature/diary/src/lib/page-viewer/input-tile.tsx:227](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/diary/src/lib/page-viewer/input-tile.tsx#L227) | Cannot verify next/image#default width, height |
| 29 | `NEXT-IMAGE-001` | [libs/feature/profile/src/lib/dashboard/enrollment-overview.tsx:234](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/profile/src/lib/dashboard/enrollment-overview.tsx#L234) | Cannot verify next/image#default width, height |
| 30 | `NEXT-IMAGE-001` | [libs/ui/static/src/lib/logo-selflearn.tsx:11](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/ui/static/src/lib/logo-selflearn.tsx#L11) | Cannot verify next/image#default width, height |
| 31 | `NEXT-LINK-001` | [apps/site/pages/admin/licenses.tsx:204](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/apps/site/pages/admin/licenses.tsx#L204) | Cannot verify next/link#default href, as |
| 32 | `NEXT-LINK-001` | [apps/site/pages/courses/\[courseSlug\]/index.tsx:616](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/apps/site/pages/courses/%5BcourseSlug%5D/index.tsx#L616) | Cannot verify next/link#default href, as |
| 33 | `NEXT-LINK-001` | [apps/site/pages/profile/index.tsx:653](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/apps/site/pages/profile/index.tsx#L653) | Cannot verify next/link#default href, as |
| 34 | `NEXT-LINK-001` | [libs/feature/teaching/src/lib/author/author-resource-section.tsx:118](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/teaching/src/lib/author/author-resource-section.tsx#L118) | Cannot verify next/link#default href, as |
| 35 | `NEXT-LINK-001` | [libs/feature/teaching/src/lib/author/author-resource-section.tsx:212](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/teaching/src/lib/author/author-resource-section.tsx#L212) | Cannot verify next/link#default href, as |
| 36 | `NEXT-LINK-001` | [libs/feature/teaching/src/lib/author/author-resource-section.tsx:242](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/teaching/src/lib/author/author-resource-section.tsx#L242) | Cannot verify next/link#default href, as |
| 37 | `NEXT-LINK-001` | [libs/ui/common/src/lib/card/card.tsx:14](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/ui/common/src/lib/card/card.tsx#L14) | Cannot verify next/link#default href, as |
| 38 | `NEXT-LINK-001` | [libs/ui/common/src/lib/paginator/paginator.tsx:193](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/ui/common/src/lib/paginator/paginator.tsx#L193) | Cannot verify next/link#default href, as |
| 39 | `NEXT-LINK-001` | [libs/ui/common/src/lib/paginator/paginator.tsx:227](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/ui/common/src/lib/paginator/paginator.tsx#L227) | Cannot verify next/link#default href, as |
| 40 | `NEXT-LINK-001` | [libs/ui/layouts/src/lib/footer.tsx:22](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/ui/layouts/src/lib/footer.tsx#L22) | Cannot verify next/link#default href, as |
| 41 | `NEXT-LINK-001` | [libs/ui/layouts/src/lib/footer.tsx:50](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/ui/layouts/src/lib/footer.tsx#L50) | Cannot verify next/link#default href, as |
| 42 | `NEXT-LINK-001` | [libs/ui/layouts/src/lib/navbar.tsx:187](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/ui/layouts/src/lib/navbar.tsx#L187) | Cannot verify next/link#default href, as |
| 43 | `NEXT-LINK-001` | [libs/ui/layouts/src/lib/sidebar/sidebar-layout.tsx:153](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/ui/layouts/src/lib/sidebar/sidebar-layout.tsx#L153) | Cannot verify next/link#default href, as |
| 44 | `NEXT-LINK-001` | [libs/ui/layouts/src/lib/topic-header/topic-header.tsx:34](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/ui/layouts/src/lib/topic-header/topic-header.tsx#L34) | Cannot verify next/link#default href, as |
| 45 | `NEXT-LINK-001` | [libs/ui/lesson/src/lib/playlist/playlist.tsx:329](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/ui/lesson/src/lib/playlist/playlist.tsx#L329) | Cannot verify next/link#default href, as |
| 46 | `NEXTAUTH-002` | [apps/site/pages/api/auth/\[...nextauth\].ts:4](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/apps/site/pages/api/auth/%5B...nextauth%5D.ts#L4) | Cannot verify next-auth#default providers |
| 47 | `NEXTAUTH-003` | [libs/data-access/api/src/lib/trpc/context.ts:23](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/context.ts#L23) | Cannot verify next-auth/jwt#getToken req |
| 48 | `PRISMA-001` | [libs/data-access/database/src/lib/demo/seed-react-demo.ts:629](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/database/src/lib/demo/seed-react-demo.ts#L629) | Unresolved argument of @prisma/client#PrismaClient |
| 49 | `REACT-002` | [libs/ui/common/src/lib/card/card.tsx:19](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/ui/common/src/lib/card/card.tsx#L19) | Unresolved argument of react#default.cloneElement |
| 50 | `RHF-010` | [libs/feature/question-types/src/lib/question-types/cloze/form.tsx:37](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/question-types/src/lib/question-types/cloze/form.tsx#L37) | Cannot verify react-hook-form#Controller name |
| 51 | `RHF-010` | [libs/feature/question-types/src/lib/question-types/multiple-choice/form.tsx:72](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/question-types/src/lib/question-types/multiple-choice/form.tsx#L72) | Cannot verify react-hook-form#Controller name |
| 52 | `RHF-010` | [libs/feature/question-types/src/lib/question-types/programming/form.tsx:68](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/question-types/src/lib/question-types/programming/form.tsx#L68) | Cannot verify react-hook-form#Controller name |
| 53 | `RHF-010` | [libs/feature/question-types/src/lib/question-types/programming/form.tsx:88](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/question-types/src/lib/question-types/programming/form.tsx#L88) | Cannot verify react-hook-form#Controller name |
| 54 | `RHF-010` | [libs/feature/question-types/src/lib/question-types/programming/form.tsx:103](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/question-types/src/lib/question-types/programming/form.tsx#L103) | Cannot verify react-hook-form#Controller name |
| 55 | `RHF-010` | [libs/feature/question-types/src/lib/question-types/programming/form.tsx:117](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/question-types/src/lib/question-types/programming/form.tsx#L117) | Cannot verify react-hook-form#Controller name |
| 56 | `RHF-010` | [libs/feature/question-types/src/lib/question-types/programming/form.tsx:132](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/question-types/src/lib/question-types/programming/form.tsx#L132) | Cannot verify react-hook-form#Controller name |
| 57 | `RHF-010` | [libs/feature/question-types/src/lib/question-types/text/form.tsx:44](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/question-types/src/lib/question-types/text/form.tsx#L44) | Cannot verify react-hook-form#Controller name |
| 58 | `RHF-010` | [libs/feature/question-types/src/lib/question-types/text/form.tsx:65](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/question-types/src/lib/question-types/text/form.tsx#L65) | Cannot verify react-hook-form#Controller name |
| 59 | `RHF-010` | [libs/feature/teaching/src/lib/group/dialogs/merge-groups-dialog.tsx:154](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/teaching/src/lib/group/dialogs/merge-groups-dialog.tsx#L154) | Cannot verify react-hook-form#Controller name |
| 60 | `RHF-010` | [libs/feature/teaching/src/lib/group/forms/group-form.tsx:167](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/teaching/src/lib/group/forms/group-form.tsx#L167) | Cannot verify react-hook-form#Controller name |
| 61 | `RHF-010` | [libs/feature/teaching/src/lib/group/forms/group-permissions.tsx:126](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/teaching/src/lib/group/forms/group-permissions.tsx#L126) | Cannot verify react-hook-form#Controller name |
| 62 | `RHF-010` | [libs/feature/teaching/src/lib/group/forms/members-form.tsx:92](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/teaching/src/lib/group/forms/members-form.tsx#L92) | Cannot verify react-hook-form#Controller name |
| 63 | `RHF-010` | [libs/feature/teaching/src/lib/lesson/content-types/article.tsx:23](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/teaching/src/lib/lesson/content-types/article.tsx#L23) | Cannot verify react-hook-form#Controller name |
| 64 | `RHF-010` | [libs/feature/teaching/src/lib/lesson/forms/quiz-editor.tsx:318](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/teaching/src/lib/lesson/forms/quiz-editor.tsx#L318) | Cannot verify react-hook-form#Controller name |
| 65 | `RHF-010` | [libs/feature/teaching/src/lib/lesson/forms/quiz-editor.tsx:389](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/teaching/src/lib/lesson/forms/quiz-editor.tsx#L389) | Cannot verify react-hook-form#Controller name |
| 66 | `RHF-011` | [libs/feature/question-types/src/lib/question-types/exact/form.tsx:20](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/question-types/src/lib/question-types/exact/form.tsx#L20) | Cannot verify react-hook-form#useFieldArray name |
| 67 | `RHF-011` | [libs/feature/question-types/src/lib/question-types/multiple-choice/form.tsx:17](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/question-types/src/lib/question-types/multiple-choice/form.tsx#L17) | Cannot verify react-hook-form#useFieldArray name |
| 68 | `RHF-011` | [libs/feature/teaching/src/lib/lesson/forms/quiz-editor.tsx:346](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/feature/teaching/src/lib/lesson/forms/quiz-editor.tsx#L346) | Cannot verify react-hook-form#useFieldArray name |
| 69 | `TRPC-009` | [libs/data-access/api/src/lib/trpc/trpc.ts:6](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/trpc.ts#L6) | Cannot verify @trpc/server#initTRPC.context.meta transformer |
| 70 | `TRPC-010` | [libs/data-access/api/src/lib/learning-path/learning-path.ts:32](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/learning-path/learning-path.ts#L32) | Cannot verify @trpc/server#TRPCError code |
| 71 | `TRPC-010` | [libs/data-access/api/src/lib/learning-path/learning-path.ts:172](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/learning-path/learning-path.ts#L172) | Cannot verify @trpc/server#TRPCError code |
| 72 | `TRPC-010` | [libs/data-access/api/src/lib/llm/openai\_api\_handler.ts:77](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/llm/openai_api_handler.ts#L77) | Cannot verify @trpc/server#TRPCError code |
| 73 | `TRPC-010` | [libs/data-access/api/src/lib/llm/openai\_api\_handler.ts:87](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/llm/openai_api_handler.ts#L87) | Cannot verify @trpc/server#TRPCError code |
| 74 | `TRPC-010` | [libs/data-access/api/src/lib/llm/openai\_api\_handler.ts:101](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/llm/openai_api_handler.ts#L101) | Cannot verify @trpc/server#TRPCError code |
| 75 | `TRPC-010` | [libs/data-access/api/src/lib/llm/openai\_api\_handler.ts:115](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/llm/openai_api_handler.ts#L115) | Cannot verify @trpc/server#TRPCError code |
| 76 | `TRPC-010` | [libs/data-access/api/src/lib/permissions/course.utils.ts:10](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/permissions/course.utils.ts#L10) | Cannot verify @trpc/server#TRPCError code |
| 77 | `TRPC-010` | [libs/data-access/api/src/lib/permissions/permission.service.ts:215](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/permissions/permission.service.ts#L215) | Cannot verify @trpc/server#TRPCError code |
| 78 | `TRPC-010` | [libs/data-access/api/src/lib/permissions/permission.service.ts:353](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/permissions/permission.service.ts#L353) | Cannot verify @trpc/server#TRPCError code |
| 79 | `TRPC-010` | [libs/data-access/api/src/lib/permissions/permission.service.ts:656](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/permissions/permission.service.ts#L656) | Cannot verify @trpc/server#TRPCError code |
| 80 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/achievement.router.ts:82](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/achievement.router.ts#L82) | Cannot verify @trpc/server#TRPCError code |
| 81 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/admin.router.ts:141](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/admin.router.ts#L141) | Cannot verify @trpc/server#TRPCError code |
| 82 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/admin.router.ts:172](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/admin.router.ts#L172) | Cannot verify @trpc/server#TRPCError code |
| 83 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/admin.router.ts:186](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/admin.router.ts#L186) | Cannot verify @trpc/server#TRPCError code |
| 84 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/course.router.ts:131](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/course.router.ts#L131) | Cannot verify @trpc/server#TRPCError code |
| 85 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/course.router.ts:851](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/course.router.ts#L851) | Cannot verify @trpc/server#TRPCError code |
| 86 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/course.router.ts:969](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/course.router.ts#L969) | Cannot verify @trpc/server#TRPCError code |
| 87 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/lesson.router.ts:175](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/lesson.router.ts#L175) | Cannot verify @trpc/server#TRPCError code |
| 88 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/lesson.router.ts:512](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/lesson.router.ts#L512) | Cannot verify @trpc/server#TRPCError code |
| 89 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/lesson.router.ts:648](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/lesson.router.ts#L648) | Cannot verify @trpc/server#TRPCError code |
| 90 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/lesson.router.ts:653](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/lesson.router.ts#L653) | Cannot verify @trpc/server#TRPCError code |
| 91 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/llm-config.router.ts:35](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/llm-config.router.ts#L35) | Cannot verify @trpc/server#TRPCError code |
| 92 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/permission.router.ts:220](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/permission.router.ts#L220) | Cannot verify @trpc/server#TRPCError code |
| 93 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/permission.router.ts:256](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/permission.router.ts#L256) | Cannot verify @trpc/server#TRPCError code |
| 94 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/permission.router.ts:401](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/permission.router.ts#L401) | Cannot verify @trpc/server#TRPCError code |
| 95 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/permission.router.ts:504](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/permission.router.ts#L504) | Cannot verify @trpc/server#TRPCError code |
| 96 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/programming.ts:31](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/programming.ts#L31) | Cannot verify @trpc/server#TRPCError code |
| 97 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/programming.ts:63](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/programming.ts#L63) | Cannot verify @trpc/server#TRPCError code |
| 98 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/skill.router.ts:254](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/skill.router.ts#L254) | Cannot verify @trpc/server#TRPCError code |
| 99 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/specialization.router.ts:211](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/specialization.router.ts#L211) | Cannot verify @trpc/server#TRPCError code |
| 100 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:194](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L194) | Cannot verify @trpc/server#TRPCError code |
| 101 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:212](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L212) | Cannot verify @trpc/server#TRPCError code |
| 102 | `TRPC-010` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:241](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L241) | Cannot verify @trpc/server#TRPCError code |
| 103 | `TRPC-011` | [libs/data-access/api/src/lib/learning-path/learning-path.ts:32](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/learning-path/learning-path.ts#L32) | Cannot verify @trpc/server#TRPCError code |
| 104 | `TRPC-011` | [libs/data-access/api/src/lib/learning-path/learning-path.ts:172](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/learning-path/learning-path.ts#L172) | Cannot verify @trpc/server#TRPCError code |
| 105 | `TRPC-011` | [libs/data-access/api/src/lib/llm/openai\_api\_handler.ts:77](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/llm/openai_api_handler.ts#L77) | Cannot verify @trpc/server#TRPCError code |
| 106 | `TRPC-011` | [libs/data-access/api/src/lib/llm/openai\_api\_handler.ts:87](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/llm/openai_api_handler.ts#L87) | Cannot verify @trpc/server#TRPCError code |
| 107 | `TRPC-011` | [libs/data-access/api/src/lib/llm/openai\_api\_handler.ts:101](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/llm/openai_api_handler.ts#L101) | Cannot verify @trpc/server#TRPCError code |
| 108 | `TRPC-011` | [libs/data-access/api/src/lib/llm/openai\_api\_handler.ts:115](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/llm/openai_api_handler.ts#L115) | Cannot verify @trpc/server#TRPCError code |
| 109 | `TRPC-011` | [libs/data-access/api/src/lib/permissions/course.utils.ts:10](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/permissions/course.utils.ts#L10) | Cannot verify @trpc/server#TRPCError code |
| 110 | `TRPC-011` | [libs/data-access/api/src/lib/permissions/permission.service.ts:215](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/permissions/permission.service.ts#L215) | Cannot verify @trpc/server#TRPCError code |
| 111 | `TRPC-011` | [libs/data-access/api/src/lib/permissions/permission.service.ts:353](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/permissions/permission.service.ts#L353) | Cannot verify @trpc/server#TRPCError code |
| 112 | `TRPC-011` | [libs/data-access/api/src/lib/permissions/permission.service.ts:656](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/permissions/permission.service.ts#L656) | Cannot verify @trpc/server#TRPCError code |
| 113 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/achievement.router.ts:82](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/achievement.router.ts#L82) | Cannot verify @trpc/server#TRPCError code |
| 114 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/admin.router.ts:141](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/admin.router.ts#L141) | Cannot verify @trpc/server#TRPCError code |
| 115 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/admin.router.ts:172](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/admin.router.ts#L172) | Cannot verify @trpc/server#TRPCError code |
| 116 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/admin.router.ts:186](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/admin.router.ts#L186) | Cannot verify @trpc/server#TRPCError code |
| 117 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/course.router.ts:131](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/course.router.ts#L131) | Cannot verify @trpc/server#TRPCError code |
| 118 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/course.router.ts:851](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/course.router.ts#L851) | Cannot verify @trpc/server#TRPCError code |
| 119 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/course.router.ts:969](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/course.router.ts#L969) | Cannot verify @trpc/server#TRPCError code |
| 120 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/lesson.router.ts:175](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/lesson.router.ts#L175) | Cannot verify @trpc/server#TRPCError code |
| 121 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/lesson.router.ts:512](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/lesson.router.ts#L512) | Cannot verify @trpc/server#TRPCError code |
| 122 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/lesson.router.ts:648](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/lesson.router.ts#L648) | Cannot verify @trpc/server#TRPCError code |
| 123 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/lesson.router.ts:653](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/lesson.router.ts#L653) | Cannot verify @trpc/server#TRPCError code |
| 124 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/llm-config.router.ts:35](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/llm-config.router.ts#L35) | Cannot verify @trpc/server#TRPCError code |
| 125 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/permission.router.ts:220](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/permission.router.ts#L220) | Cannot verify @trpc/server#TRPCError code |
| 126 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/permission.router.ts:256](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/permission.router.ts#L256) | Cannot verify @trpc/server#TRPCError code |
| 127 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/permission.router.ts:401](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/permission.router.ts#L401) | Cannot verify @trpc/server#TRPCError code |
| 128 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/permission.router.ts:504](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/permission.router.ts#L504) | Cannot verify @trpc/server#TRPCError code |
| 129 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/programming.ts:31](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/programming.ts#L31) | Cannot verify @trpc/server#TRPCError code |
| 130 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/programming.ts:63](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/programming.ts#L63) | Cannot verify @trpc/server#TRPCError code |
| 131 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/skill.router.ts:254](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/skill.router.ts#L254) | Cannot verify @trpc/server#TRPCError code |
| 132 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/specialization.router.ts:211](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/specialization.router.ts#L211) | Cannot verify @trpc/server#TRPCError code |
| 133 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:194](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L194) | Cannot verify @trpc/server#TRPCError code |
| 134 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:212](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L212) | Cannot verify @trpc/server#TRPCError code |
| 135 | `TRPC-011` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:241](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L241) | Cannot verify @trpc/server#TRPCError code |
| 136 | `TRPC-012` | [libs/data-access/api/src/lib/learning-path/learning-path.ts:32](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/learning-path/learning-path.ts#L32) | Unresolved argument of @trpc/server#TRPCError |
| 137 | `TRPC-012` | [libs/data-access/api/src/lib/learning-path/learning-path.ts:172](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/learning-path/learning-path.ts#L172) | Unresolved argument of @trpc/server#TRPCError |
| 138 | `TRPC-012` | [libs/data-access/api/src/lib/llm/openai\_api\_handler.ts:77](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/llm/openai_api_handler.ts#L77) | Unresolved argument of @trpc/server#TRPCError |
| 139 | `TRPC-012` | [libs/data-access/api/src/lib/llm/openai\_api\_handler.ts:87](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/llm/openai_api_handler.ts#L87) | Unresolved argument of @trpc/server#TRPCError |
| 140 | `TRPC-012` | [libs/data-access/api/src/lib/llm/openai\_api\_handler.ts:101](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/llm/openai_api_handler.ts#L101) | Unresolved argument of @trpc/server#TRPCError |
| 141 | `TRPC-012` | [libs/data-access/api/src/lib/permissions/course.utils.ts:10](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/permissions/course.utils.ts#L10) | Unresolved argument of @trpc/server#TRPCError |
| 142 | `TRPC-012` | [libs/data-access/api/src/lib/permissions/permission.service.ts:215](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/permissions/permission.service.ts#L215) | Unresolved argument of @trpc/server#TRPCError |
| 143 | `TRPC-012` | [libs/data-access/api/src/lib/permissions/permission.service.ts:353](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/permissions/permission.service.ts#L353) | Unresolved argument of @trpc/server#TRPCError |
| 144 | `TRPC-012` | [libs/data-access/api/src/lib/permissions/permission.service.ts:656](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/permissions/permission.service.ts#L656) | Unresolved argument of @trpc/server#TRPCError |
| 145 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/achievement.router.ts:82](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/achievement.router.ts#L82) | Unresolved argument of @trpc/server#TRPCError |
| 146 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/admin.router.ts:141](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/admin.router.ts#L141) | Unresolved argument of @trpc/server#TRPCError |
| 147 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/admin.router.ts:172](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/admin.router.ts#L172) | Unresolved argument of @trpc/server#TRPCError |
| 148 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/admin.router.ts:186](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/admin.router.ts#L186) | Unresolved argument of @trpc/server#TRPCError |
| 149 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/course.router.ts:131](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/course.router.ts#L131) | Unresolved argument of @trpc/server#TRPCError |
| 150 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/course.router.ts:851](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/course.router.ts#L851) | Unresolved argument of @trpc/server#TRPCError |
| 151 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/course.router.ts:969](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/course.router.ts#L969) | Unresolved argument of @trpc/server#TRPCError |
| 152 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/lesson.router.ts:175](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/lesson.router.ts#L175) | Unresolved argument of @trpc/server#TRPCError |
| 153 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/lesson.router.ts:512](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/lesson.router.ts#L512) | Unresolved argument of @trpc/server#TRPCError |
| 154 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/lesson.router.ts:648](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/lesson.router.ts#L648) | Unresolved argument of @trpc/server#TRPCError |
| 155 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/lesson.router.ts:653](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/lesson.router.ts#L653) | Unresolved argument of @trpc/server#TRPCError |
| 156 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/llm-config.router.ts:35](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/llm-config.router.ts#L35) | Unresolved argument of @trpc/server#TRPCError |
| 157 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/permission.router.ts:220](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/permission.router.ts#L220) | Unresolved argument of @trpc/server#TRPCError |
| 158 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/permission.router.ts:256](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/permission.router.ts#L256) | Unresolved argument of @trpc/server#TRPCError |
| 159 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/permission.router.ts:401](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/permission.router.ts#L401) | Unresolved argument of @trpc/server#TRPCError |
| 160 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/permission.router.ts:504](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/permission.router.ts#L504) | Unresolved argument of @trpc/server#TRPCError |
| 161 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/programming.ts:31](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/programming.ts#L31) | Unresolved argument of @trpc/server#TRPCError |
| 162 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/programming.ts:63](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/programming.ts#L63) | Unresolved argument of @trpc/server#TRPCError |
| 163 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/skill.router.ts:254](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/skill.router.ts#L254) | Unresolved argument of @trpc/server#TRPCError |
| 164 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/specialization.router.ts:211](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/specialization.router.ts#L211) | Unresolved argument of @trpc/server#TRPCError |
| 165 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:194](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L194) | Unresolved argument of @trpc/server#TRPCError |
| 166 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:212](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L212) | Unresolved argument of @trpc/server#TRPCError |
| 167 | `TRPC-012` | [libs/data-access/api/src/lib/trpc/routers/storage.router.ts:241](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/data-access/api/src/lib/trpc/routers/storage.router.ts#L241) | Unresolved argument of @trpc/server#TRPCError |
| 168 | `ZOD-021` | [libs/util/types/src/lib/event-log.ts:119](https://github.com/e-Learning-by-SSE/nm-self-learning/blob/4e2558df036db78f0c5ecc9701365c969268174f/libs/util/types/src/lib/event-log.ts#L119) | Unresolved argument of zod#z.discriminatedUnion |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.4, 16.4.6 | 0 | 94 | 23 | 4,466 |
| `zod` | 4.4.3, 4.6.7 | 1 | 969 | 1 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 440 | 0 | 130 |
| `@trpc/server` | 11.17.0 | 0 | 431 | 99 | 1 |
| `react` | 19.2.6 | 0 | 392 | 1 | 0 |
| `react-hook-form` | 7.76.1, 7.91.0 | 0 | 209 | 19 | 0 |
| `@testing-library/user-event` | 14.6.1, 14.6.8 | 0 | 98 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1161.0 | 0 | 8 | 13 | 1 |
| `@prisma/client` | 6.19.3, 7.10.1 | 0 | 15 | 1 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 7 | 9 | 0 |
| `react-i18next` | 16.6.6 | 0 | 0 | 0 | 15 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 11 |
| `next-auth` | 4.24.15 | 0 | 6 | 2 | 0 |
| `i18next` | 25.10.10 | 0 | 0 | 0 | 5 |
| `@tanstack/react-query` | 5.100.14 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.6 | 0 | 0 | 0 | 0 |
| `resend` | 4.8.0, 6.37.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **2,669** | **168** | **4,629** |

<details>
<summary>Results by rule (101 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 8 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 1 | 5 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 6 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 3 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 0 | 2 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 0 | 0 | 2 |
| [`DATEFNS-013`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | 0 | 0 | 0 | 3 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 0 | 1 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 5 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 2,231 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 2,231 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 8 | 4 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 94 | 15 | 0 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 5 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 8 | 1 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 92 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 65 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 217 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 7 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 8 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 36 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 18 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 24 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 24 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 24 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 24 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 24 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 20 | 16 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 15 | 3 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 95 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 37 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 95 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 37 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 95 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 2 | 0 | 35 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 39 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 95 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 37 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 31 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 30 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 9 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 7 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 2 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 4 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 4 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 9 | 0 | 0 |
| [`TRPC-003`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 29 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 2 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 2 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 1 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 115 | 33 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 115 | 33 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 116 | 32 | 0 |
| [`TRPC-013`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L510-L576) | 0 | 23 | 0 | 0 |
| [`TRPC-014`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 29 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 1 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 10 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 9 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 275 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 25 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 69 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 576 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x), `date-fns` 3.6.0 (rules cover 4.x), `i18next` 25.10.10 (rules cover 27.x), `react-i18next` 16.6.6 (rules cover 18.x), `resend` 4.8.0 (rules cover 6.x).
- **No matching code.** The rules for `@tanstack/react-query`, `pg`, `react-dom`, `resend`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 161 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@babel/core`, `@babel/preset-react`, `@babel/preset-typescript`, `@cypress/webpack-dev-server`, `@dagrejs/dagre`, `@e-learning-by-sse/nm-skill-lib`, `@eslint/js`, `@faker-js/faker`, `@floating-ui/react`, `@headlessui/react`, `@hello-pangea/dnd`, `@heroicons/react`, `@hookform/resolvers`, `@huggingface/transformers`, `@liascript/markdownify`, `@monaco-editor/react`, `@next-auth/prisma-adapter`, `@nx/cypress`, `@nx/esbuild`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/jest`, `@nx/js`, `@nx/next`, `@nx/node`, `@nx/react`, `@nx/web`, `@nx/workspace`, `@prisma/adapter-pg`, `@react-email/components`, `@socialgouv/matomo-next`, `@svgr/webpack`, `@swc-node/register`, `@swc/cli`, `@swc/core`, `@swc/helpers`, `@swc/jest`, `@tailwindcss/forms`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@testing-library/dom`, `@testing-library/jest-dom`, `@trpc/client`, `@trpc/next`, `@trpc/react-query`, `@types/hast`, `@types/jest`, `@types/jsonwebtoken`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-instantsearch-dom`, `@types/refractor`, `@types/swagger-ui-react`, `@types/unist`, `@types/unzipper`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@xyflow/react`, `autoprefixer`, `babel-jest`, `babel-loader`, `chart.js`, `chartjs-adapter-date-fns`, `chartjs-chart-matrix`, `chromadb`, `clsx`, `concurrently`, `core-js`, `cypress`, `date-fns-tz`, `dotenv`, `esbuild`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-cypress`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `fast-xml-parser`, `file-loader`, `framer-motion`, `gray-matter`, `html-webpack-plugin`, `http-status-codes`, `i18next-browser-languagedetector`, `i18next-http-backend`, `jest`, `jest-environment-jsdom`, `jest-environment-node`, `jest-junit`, `jest-svg-transformer`, `jest-util`, `jsonc-eslint-parser`, `jszip`, `jwt-decode`, `katex`, `lucide-react`, `minio`, `monaco-editor`, `next-compose-plugins`, `next-i18next`, `next-mdx-remote`, `next-plausible`, `next-test-api-route-handler`, `node-cron`, `node-html-parser`, `node-mocks-http`, `npm-check-updates`, `nx`, `nx-cloud`, `onnxruntime-node`, `pdf-parse`, `postcss`, `prettier`, `prettier-plugin-prisma`, `prettier-plugin-tailwindcss`, `prisma`, `react-canvas-confetti`, `react-chartjs-2`, `react-cookie`, `react-dnd`, `react-hot-toast`, `react-hotkeys-hook`, `react-is`, `react-markdown`, `react-player`, `refractor`, `regenerator-runtime`, `rehype-citation`, `rehype-external-links`, `rehype-katex`, `rehype-preset-minify`, `rehype-prism-plus`, `remark-gfm`, `remark-math`, `sass`, `sharp`, `slugify`, `socket.io-client`, `superjson`, `superjson-next`, `swagger-ui-react`, `trpc-to-openapi`, `ts-jest`, `ts-node`, `tslib`, `tsx`, `typescript`, `typescript-eslint`, `unified`, `unist-util-visit`, `unpdf`, `unzipper`, `url-loader`, `web-encoding`, `ws`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/e-Learning-by-SSE/nm-self-learning.git
cd nm-self-learning
git checkout 4e2558df036db78f0c5ecc9701365c969268174f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
