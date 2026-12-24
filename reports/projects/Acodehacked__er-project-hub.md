# Acodehacked/er-project-hub

The scan reported 2 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [Acodehacked/er-project-hub](https://github.com/Acodehacked/er-project-hub) |
| Commit | [`87036bc`](https://github.com/Acodehacked/er-project-hub/tree/87036bcd25dd329dcacbe85807cc9ecf76df3ded) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 208 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,454 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 898 | The code follows the rule |
| Open | 114 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,440 | The rule does not concern this place or the installed version |
| **Total** | **2,454** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Acodehacked__er-project-hub.csv](Acodehacked__er-project-hub.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-008`, 1 place

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Not reviewed |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 2. Warning: `MYSQL2-004`, 1 place

| | |
|---|---|
| Rule | `MYSQL2-004` ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31)) |
| Severity | Warning |
| Library | `mysql2` 3.24.6 |
| Review | Not reviewed |

**Problem.** mysql2/promise query() and execute() send the SQL text verbatim, so interpolating runtime values bypasses placeholder binding.

**Fix.** Bind values with placeholders: await conn.execute('SELECT * FROM t WHERE id = ?', [id]), or escape identifiers with escapeId().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 58 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 49 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 5 | Another function builds it. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **114** | |

<details>
<summary>All 114 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/lib/storage/r2.ts:35](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/lib/storage/r2.ts#L35) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/lib/storage/r2.ts:47](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/lib/storage/r2.ts#L47) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/lib/storage/r2.ts:53](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/lib/storage/r2.ts#L53) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/lib/storage/r2.ts:62](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/lib/storage/r2.ts#L62) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/lib/storage/r2.ts:67](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/lib/storage/r2.ts#L67) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 6 | `AWS-S3-005` | [src/lib/storage/r2.ts:35](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/lib/storage/r2.ts#L35) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `AWS-S3-005` | [src/lib/storage/r2.ts:47](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/lib/storage/r2.ts#L47) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 8 | `AWS-S3-005` | [src/lib/storage/r2.ts:53](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/lib/storage/r2.ts#L53) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 9 | `AWS-S3-005` | [src/lib/storage/r2.ts:62](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/lib/storage/r2.ts#L62) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 10 | `AWS-S3-005` | [src/lib/storage/r2.ts:67](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/lib/storage/r2.ts#L67) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 11 | `DRIZZLE-011` | [src/db/index.ts:29](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/index.ts#L29) | Cannot verify drizzle-orm/mysql2#drizzle mode |
| 12 | `DRIZZLE-011` | [src/db/seed.ts:43](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/seed.ts#L43) | Cannot verify drizzle-orm/mysql2#drizzle mode |
| 13 | `DRIZZLE-016` | [src/features/admin/service.ts:74](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/features/admin/service.ts#L74) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 14 | `DRIZZLE-016` | [src/features/admin/service.ts:120](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/features/admin/service.ts#L120) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 15 | `DRIZZLE-016` | [src/features/files/service.ts:88](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/features/files/service.ts#L88) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 16 | `DRIZZLE-016` | [src/features/files/service.ts:140](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/features/files/service.ts#L140) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 17 | `DRIZZLE-018` | [src/db/seed.ts:56](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/seed.ts#L56) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 18 | `DRIZZLE-018` | [src/db/seed.ts:62](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/seed.ts#L62) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 19 | `DRIZZLE-018` | [src/db/seed.ts:74](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/seed.ts#L74) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 20 | `DRIZZLE-018` | [src/db/seed.ts:263](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/seed.ts#L263) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 21 | `DRIZZLE-018` | [src/db/seed.ts:276](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/seed.ts#L276) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 22 | `DRIZZLE-018` | [src/features/admin/service.ts:76](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/features/admin/service.ts#L76) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 23 | `DRIZZLE-018` | [src/features/admin/service.ts:122](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/features/admin/service.ts#L122) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 24 | `DRIZZLE-018` | [src/features/files/service.ts:98](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/features/files/service.ts#L98) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 25 | `DRIZZLE-018` | [src/features/files/service.ts:111](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/features/files/service.ts#L111) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 26 | `DRIZZLE-024` | [src/db/schema/documents.ts:15](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/schema/documents.ts#L15) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 27 | `DRIZZLE-024` | [src/db/schema/project-members.ts:18](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/schema/project-members.ts#L18) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 28 | `DRIZZLE-024` | [src/db/schema/projects.ts:26](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/schema/projects.ts#L26) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 29 | `DRIZZLE-024` | [src/db/schema/technologies.ts:9](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/schema/technologies.ts#L9) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 30 | `DRIZZLE-024` | [src/db/schema/users.ts:19](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/schema/users.ts#L19) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 31 | `MYSQL2-002` | [src/db/index.ts:17](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/index.ts#L17) | Cannot verify mysql2/promise#default.createPool ssl |
| 32 | `MYSQL2-003` | [src/db/index.ts:17](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/index.ts#L17) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 33 | `MYSQL2-003` | [src/db/reset.ts:11](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/reset.ts#L11) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 34 | `MYSQL2-003` | [src/db/seed.ts:42](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/db/seed.ts#L42) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 35 | `NEXT-FETCH-001` | [src/app/(auth)/layout.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28auth%29/layout.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-FETCH-001` | [src/app/(auth)/register/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28auth%29/register/page.tsx#L1) | Unresolved nested view calls |
| 37 | `NEXT-FETCH-001` | [src/app/(dashboard)/admin/academic-years/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/academic-years/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-FETCH-001` | [src/app/(dashboard)/admin/analytics/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/analytics/page.tsx#L1) | Unresolved nested view calls |
| 39 | `NEXT-FETCH-001` | [src/app/(dashboard)/admin/audit/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/audit/page.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-FETCH-001` | [src/app/(dashboard)/admin/departments/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/departments/page.tsx#L1) | Unresolved nested view calls |
| 41 | `NEXT-FETCH-001` | [src/app/(dashboard)/admin/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/page.tsx#L1) | Unresolved nested view calls |
| 42 | `NEXT-FETCH-001` | [src/app/(dashboard)/admin/projects/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/projects/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-FETCH-001` | [src/app/(dashboard)/admin/technologies/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/technologies/page.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-FETCH-001` | [src/app/(dashboard)/admin/users/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/users/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-FETCH-001` | [src/app/(dashboard)/dashboard/guiding/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/guiding/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-FETCH-001` | [src/app/(dashboard)/dashboard/notifications/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/notifications/page.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-FETCH-001` | [src/app/(dashboard)/dashboard/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-FETCH-001` | [src/app/(dashboard)/dashboard/projects/\[id\]/edit/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/projects/%5Bid%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 49 | `NEXT-FETCH-001` | [src/app/(dashboard)/dashboard/projects/\[id\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/projects/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 50 | `NEXT-FETCH-001` | [src/app/(dashboard)/dashboard/projects/new/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/projects/new/page.tsx#L1) | Unresolved nested view calls |
| 51 | `NEXT-FETCH-001` | [src/app/(dashboard)/dashboard/projects/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/projects/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-FETCH-001` | [src/app/(dashboard)/dashboard/reviews/\[id\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/reviews/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-FETCH-001` | [src/app/(dashboard)/dashboard/reviews/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/reviews/page.tsx#L1) | Unresolved nested view calls |
| 54 | `NEXT-FETCH-001` | [src/app/(dashboard)/dashboard/reviews/revisions/\[id\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/reviews/revisions/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 55 | `NEXT-FETCH-001` | [src/app/(dashboard)/dashboard/settings/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/settings/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-FETCH-001` | [src/app/(dashboard)/layout.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/layout.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-FETCH-001` | [src/app/(site)/\[year\]/\[username\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28site%29/%5Byear%5D/%5Busername%5D/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-FETCH-001` | [src/app/(site)/faculty/\[username\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28site%29/faculty/%5Busername%5D/page.tsx#L1) | Unresolved nested view calls |
| 59 | `NEXT-FETCH-001` | [src/app/(site)/technologies/\[slug\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28site%29/technologies/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-FETCH-001` | [src/app/(site)/technologies/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28site%29/technologies/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/page.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-FETCH-001` | [src/app/projects/\[slug\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/projects/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-FETCH-001` | [src/app/projects/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/projects/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Unresolved entry GET |
| 65 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Unresolved entry POST |
| 66 | `NEXT-HANDLER-001` | [src/app/api/files/\[id\]/route.ts:19](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/api/files/%5Bid%5D/route.ts#L19) | Unresolved result flow for GET |
| 67 | `NEXT-HEADER-001` | [next.config.ts:41](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/next.config.ts#L41) | Unresolved collection headers |
| 68 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Unresolved entry GET |
| 69 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Unresolved entry POST |
| 70 | `NEXT-ISR-001` | [src/app/api/files/\[id\]/route.ts:19](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/api/files/%5Bid%5D/route.ts#L19) | Unresolved invocation target |
| 71 | `NEXT-LINK-001` | [src/app/(dashboard)/admin/page.tsx:44](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/page.tsx#L44) | Cannot verify next/link#default href, as |
| 72 | `NEXT-LINK-001` | [src/app/(dashboard)/dashboard/notifications/page.tsx:47](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/notifications/page.tsx#L47) | Cannot verify next/link#default href, as |
| 73 | `NEXT-LINK-001` | [src/app/(dashboard)/dashboard/page.tsx:173](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/page.tsx#L173) | Cannot verify next/link#default href, as |
| 74 | `NEXT-LINK-001` | [src/app/(dashboard)/dashboard/settings/page.tsx:29](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/settings/page.tsx#L29) | Cannot verify next/link#default href, as |
| 75 | `NEXT-LINK-001` | [src/components/dashboard/app-sidebar.tsx:67](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/components/dashboard/app-sidebar.tsx#L67) | Cannot verify next/link#default href, as |
| 76 | `NEXT-LINK-001` | [src/components/dashboard/stat-tile.tsx:42](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/components/dashboard/stat-tile.tsx#L42) | Cannot verify next/link#default href, as |
| 77 | `NEXT-LINK-001` | [src/components/navigation/user-menu.tsx:48](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/components/navigation/user-menu.tsx#L48) | Cannot verify next/link#default href, as |
| 78 | `NEXT-LINK-001` | [src/components/shared/logo.tsx:7](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/components/shared/logo.tsx#L7) | Cannot verify next/link#default href, as |
| 79 | `NEXT-LINK-001` | [src/components/shared/page-header.tsx:38](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/components/shared/page-header.tsx#L38) | Cannot verify next/link#default href, as |
| 80 | `NEXT-LINK-001` | [src/components/site/site-nav.tsx:20](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/components/site/site-nav.tsx#L20) | Cannot verify next/link#default href, as |
| 81 | `NEXT-LINK-001` | [src/components/site/site-nav.tsx:56](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/components/site/site-nav.tsx#L56) | Cannot verify next/link#default href, as |
| 82 | `NEXT-LINK-001` | [src/features/projects/components/project-detail-view.tsx:150](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/features/projects/components/project-detail-view.tsx#L150) | Cannot verify next/link#default href, as |
| 83 | `NEXT-RSC-001` | [src/app/(auth)/layout.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28auth%29/layout.tsx#L1) | Unresolved nested view calls |
| 84 | `NEXT-RSC-001` | [src/app/(auth)/register/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28auth%29/register/page.tsx#L1) | Unresolved nested view calls |
| 85 | `NEXT-RSC-001` | [src/app/(dashboard)/admin/academic-years/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/academic-years/page.tsx#L1) | Unresolved nested view calls |
| 86 | `NEXT-RSC-001` | [src/app/(dashboard)/admin/analytics/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/analytics/page.tsx#L1) | Unresolved nested view calls |
| 87 | `NEXT-RSC-001` | [src/app/(dashboard)/admin/audit/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/audit/page.tsx#L1) | Unresolved nested view calls |
| 88 | `NEXT-RSC-001` | [src/app/(dashboard)/admin/departments/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/departments/page.tsx#L1) | Unresolved nested view calls |
| 89 | `NEXT-RSC-001` | [src/app/(dashboard)/admin/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/page.tsx#L1) | Unresolved nested view calls |
| 90 | `NEXT-RSC-001` | [src/app/(dashboard)/admin/projects/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/projects/page.tsx#L1) | Unresolved nested view calls |
| 91 | `NEXT-RSC-001` | [src/app/(dashboard)/admin/technologies/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/technologies/page.tsx#L1) | Unresolved nested view calls |
| 92 | `NEXT-RSC-001` | [src/app/(dashboard)/admin/users/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/admin/users/page.tsx#L1) | Unresolved nested view calls |
| 93 | `NEXT-RSC-001` | [src/app/(dashboard)/dashboard/guiding/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/guiding/page.tsx#L1) | Unresolved nested view calls |
| 94 | `NEXT-RSC-001` | [src/app/(dashboard)/dashboard/notifications/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/notifications/page.tsx#L1) | Unresolved nested view calls |
| 95 | `NEXT-RSC-001` | [src/app/(dashboard)/dashboard/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 96 | `NEXT-RSC-001` | [src/app/(dashboard)/dashboard/projects/\[id\]/edit/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/projects/%5Bid%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 97 | `NEXT-RSC-001` | [src/app/(dashboard)/dashboard/projects/\[id\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/projects/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 98 | `NEXT-RSC-001` | [src/app/(dashboard)/dashboard/projects/new/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/projects/new/page.tsx#L1) | Unresolved nested view calls |
| 99 | `NEXT-RSC-001` | [src/app/(dashboard)/dashboard/projects/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/projects/page.tsx#L1) | Unresolved nested view calls |
| 100 | `NEXT-RSC-001` | [src/app/(dashboard)/dashboard/reviews/\[id\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/reviews/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 101 | `NEXT-RSC-001` | [src/app/(dashboard)/dashboard/reviews/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/reviews/page.tsx#L1) | Unresolved nested view calls |
| 102 | `NEXT-RSC-001` | [src/app/(dashboard)/dashboard/reviews/revisions/\[id\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/reviews/revisions/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 103 | `NEXT-RSC-001` | [src/app/(dashboard)/dashboard/settings/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/dashboard/settings/page.tsx#L1) | Unresolved nested view calls |
| 104 | `NEXT-RSC-001` | [src/app/(dashboard)/layout.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28dashboard%29/layout.tsx#L1) | Unresolved nested view calls |
| 105 | `NEXT-RSC-001` | [src/app/(site)/\[year\]/\[username\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28site%29/%5Byear%5D/%5Busername%5D/page.tsx#L1) | Unresolved nested view calls |
| 106 | `NEXT-RSC-001` | [src/app/(site)/faculty/\[username\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28site%29/faculty/%5Busername%5D/page.tsx#L1) | Unresolved nested view calls |
| 107 | `NEXT-RSC-001` | [src/app/(site)/technologies/\[slug\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28site%29/technologies/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 108 | `NEXT-RSC-001` | [src/app/(site)/technologies/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/%28site%29/technologies/page.tsx#L1) | Unresolved nested view calls |
| 109 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/page.tsx#L1) | Unresolved nested view calls |
| 110 | `NEXT-RSC-001` | [src/app/projects/\[slug\]/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/projects/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 111 | `NEXT-RSC-001` | [src/app/projects/page.tsx:1](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/app/projects/page.tsx#L1) | Unresolved nested view calls |
| 112 | `RHF-010` | [src/components/forms/form-fields.tsx:33](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/components/forms/form-fields.tsx#L33) | Cannot verify react-hook-form#Controller name |
| 113 | `RHF-010` | [src/components/forms/form-fields.tsx:58](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/components/forms/form-fields.tsx#L58) | Cannot verify react-hook-form#Controller name |
| 114 | `RHF-010` | [src/components/forms/form-fields.tsx:90](https://github.com/Acodehacked/er-project-hub/blob/87036bcd25dd329dcacbe85807cc9ecf76df3ded/src/components/forms/form-fields.tsx#L90) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.2 | 0 | 297 | 77 | 1,438 |
| `drizzle-orm` | 0.45.4 | 1 | 397 | 20 | 0 |
| `zod` | 4.6.7 | 0 | 92 | 0 | 0 |
| `react-hook-form` | 7.90.0 | 0 | 48 | 3 | 0 |
| `react` | 19.3.1 | 0 | 49 | 0 | 0 |
| `mysql2` | 3.24.6 | 1 | 11 | 4 | 0 |
| `@aws-sdk/client-s3` | 3.1152.0 | 0 | 4 | 10 | 1 |
| `next-auth` | 5.0.0-beta.32 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **898** | **114** | **1,440** |

<details>
<summary>Results by rule (67 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 5 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 3 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 1 | 0 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 312 | 0 | 0 |
| [`DRIZZLE-016`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 12 | 4 | 0 |
| [`DRIZZLE-017`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 7 | 9 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 22 | 0 | 0 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 2 | 5 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 2 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 3 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 1 | 3 | 0 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 42 | 0 | 623 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 30 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 665 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 68 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 5 | 29 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 20 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 3 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 3 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 66 | 12 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 34 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 96 | 29 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 36 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 33 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 10 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 19 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 3 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 9 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 9 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 9 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 9 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 9 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 3 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 26 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 13 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 48 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `next-auth` 5.0.0-beta.32 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@gsap/react`, `@hookform/resolvers`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `bcryptjs`, `class-variance-authority`, `clsx`, `cmdk`, `dotenv`, `drizzle-kit`, `gsap`, `lucide-react`, `next-themes`, `postcss`, `radix-ui`, `recharts`, `server-only`, `sonner`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Acodehacked/er-project-hub.git
cd er-project-hub
git checkout 87036bcd25dd329dcacbe85807cc9ecf76df3ded
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
