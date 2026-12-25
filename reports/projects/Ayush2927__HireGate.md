# Ayush2927/HireGate

The scan reported no problems. 87 of the 1,319 checks stayed open.

| | |
|---|---|
| Project | [Ayush2927/HireGate](https://github.com/Ayush2927/HireGate) |
| Commit | [`e6e4343`](https://github.com/Ayush2927/HireGate/tree/e6e4343bdb7fe6673f0864a40435dc6e42ae571a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 130 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,319 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 592 | The code follows the rule |
| Open | 87 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 640 | The rule does not concern this place or the installed version |
| **Total** | **1,319** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Ayush2927__HireGate.csv](Ayush2927__HireGate.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 63 | It comes from other components or from a condition. |
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **87** | |

<details>
<summary>All 87 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-009` | [src/server/services/student.service.ts:78](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/services/student.service.ts#L78) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 2 | `DRIZZLE-014` | [src/server/actions/auth.actions.ts:107](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/actions/auth.actions.ts#L107) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 3 | `DRIZZLE-018` | [src/server/actions/admin.actions.ts:442](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/actions/admin.actions.ts#L442) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 4 | `DRIZZLE-018` | [src/server/db/seed.ts:33](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/db/seed.ts#L33) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 5 | `DRIZZLE-018` | [src/server/db/seed.ts:58](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/db/seed.ts#L58) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 6 | `DRIZZLE-018` | [src/server/db/seed.ts:77](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/db/seed.ts#L77) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 7 | `DRIZZLE-018` | [src/server/db/seed.ts:209](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/db/seed.ts#L209) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 8 | `DRIZZLE-018` | [src/server/db/seed.ts:300](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/db/seed.ts#L300) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 9 | `DRIZZLE-018` | [src/server/db/seed.ts:316](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/db/seed.ts#L316) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 10 | `DRIZZLE-018` | [src/server/db/seed.ts:321](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/db/seed.ts#L321) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 11 | `DRIZZLE-018` | [src/server/db/seed.ts:351](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/db/seed.ts#L351) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 12 | `DRIZZLE-018` | [src/server/db/seed.ts:363](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/db/seed.ts#L363) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 13 | `DRIZZLE-020` | [src/server/services/student.service.ts:78](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/services/student.service.ts#L78) | Cannot verify drizzle-orm/postgres-js#drizzle set |
| 14 | `NEXT-FETCH-001` | [src/app/admin/audit-logs/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/admin/audit-logs/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [src/app/admin/dashboard/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/admin/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [src/app/admin/drives/\[id\]/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/admin/drives/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [src/app/admin/drives/new/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/admin/drives/new/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [src/app/admin/settings/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/admin/settings/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [src/app/admin/students/\[id\]/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/admin/students/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [src/app/coordinator/attendance/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/attendance/page.tsx#L1) | Unresolved view entry |
| 21 | `NEXT-FETCH-001` | [src/app/coordinator/candidates/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/candidates/page.tsx#L1) | Unresolved view entry |
| 22 | `NEXT-FETCH-001` | [src/app/coordinator/dashboard/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/dashboard/page.tsx#L1) | Unresolved view entry |
| 23 | `NEXT-FETCH-001` | [src/app/coordinator/drives/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/drives/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-FETCH-001` | [src/app/coordinator/results/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/results/page.tsx#L1) | Unresolved view entry |
| 25 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-FETCH-001` | [src/app/privacy/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/privacy/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-FETCH-001` | [src/app/recruiter/applicants/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/applicants/page.tsx#L1) | Unresolved view entry |
| 28 | `NEXT-FETCH-001` | [src/app/recruiter/candidates/\[id\]/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/candidates/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 29 | `NEXT-FETCH-001` | [src/app/recruiter/company/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/company/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-FETCH-001` | [src/app/recruiter/drives/\[id\]/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/drives/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-FETCH-001` | [src/app/recruiter/drives/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/drives/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-FETCH-001` | [src/app/recruiter/interviews/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/interviews/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-FETCH-001` | [src/app/recruiter/shortlisted/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/shortlisted/page.tsx#L1) | Unresolved view entry |
| 34 | `NEXT-FETCH-001` | [src/app/student/applications/\[id\]/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/applications/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-FETCH-001` | [src/app/student/applications/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/applications/page.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-FETCH-001` | [src/app/student/dashboard/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 37 | `NEXT-FETCH-001` | [src/app/student/drives/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/drives/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-FETCH-001` | [src/app/student/notifications/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/notifications/page.tsx#L1) | Unresolved nested view calls |
| 39 | `NEXT-FETCH-001` | [src/app/student/placement/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/placement/page.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-FETCH-001` | [src/app/student/profile/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/profile/page.tsx#L1) | Unresolved nested view calls |
| 41 | `NEXT-FETCH-001` | [src/app/super-admin/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/super-admin/page.tsx#L1) | Unresolved nested view calls |
| 42 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry GET |
| 43 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry POST |
| 44 | `NEXT-HANDLER-001` | [src/app/api/notifications/route.ts:7](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/api/notifications/route.ts#L7) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [src/app/api/resumes/sign/route.ts:7](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/api/resumes/sign/route.ts#L7) | Unresolved result flow for POST |
| 46 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry GET |
| 47 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry POST |
| 48 | `NEXT-ISR-001` | [src/app/api/notifications/route.ts:7](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/api/notifications/route.ts#L7) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [src/app/api/resumes/sign/route.ts:7](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/api/resumes/sign/route.ts#L7) | Unresolved invocation target |
| 50 | `NEXT-LINK-001` | [src/components/layout/header.tsx:272](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/components/layout/header.tsx#L272) | Cannot verify next/link#default href, as |
| 51 | `NEXT-LINK-001` | [src/components/layout/sidebar.tsx:231](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/components/layout/sidebar.tsx#L231) | Cannot verify next/link#default href, as |
| 52 | `NEXT-RSC-001` | [src/app/admin/audit-logs/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/admin/audit-logs/page.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-RSC-001` | [src/app/admin/dashboard/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/admin/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 54 | `NEXT-RSC-001` | [src/app/admin/drives/\[id\]/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/admin/drives/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 55 | `NEXT-RSC-001` | [src/app/admin/drives/new/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/admin/drives/new/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-RSC-001` | [src/app/admin/settings/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/admin/settings/page.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-RSC-001` | [src/app/admin/students/\[id\]/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/admin/students/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-RSC-001` | [src/app/coordinator/attendance/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/attendance/page.tsx#L1) | Unresolved view entry |
| 59 | `NEXT-RSC-001` | [src/app/coordinator/candidates/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/candidates/page.tsx#L1) | Unresolved view entry |
| 60 | `NEXT-RSC-001` | [src/app/coordinator/dashboard/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/dashboard/page.tsx#L1) | Unresolved view entry |
| 61 | `NEXT-RSC-001` | [src/app/coordinator/drives/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/drives/page.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-RSC-001` | [src/app/coordinator/results/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/results/page.tsx#L1) | Unresolved view entry |
| 63 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-RSC-001` | [src/app/privacy/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/privacy/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-RSC-001` | [src/app/recruiter/applicants/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/applicants/page.tsx#L1) | Unresolved view entry |
| 66 | `NEXT-RSC-001` | [src/app/recruiter/candidates/\[id\]/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/candidates/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXT-RSC-001` | [src/app/recruiter/company/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/company/page.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-RSC-001` | [src/app/recruiter/drives/\[id\]/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/drives/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-RSC-001` | [src/app/recruiter/drives/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/drives/page.tsx#L1) | Unresolved nested view calls |
| 70 | `NEXT-RSC-001` | [src/app/recruiter/interviews/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/interviews/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXT-RSC-001` | [src/app/recruiter/shortlisted/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/shortlisted/page.tsx#L1) | Unresolved view entry |
| 72 | `NEXT-RSC-001` | [src/app/student/applications/\[id\]/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/applications/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 73 | `NEXT-RSC-001` | [src/app/student/applications/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/applications/page.tsx#L1) | Unresolved nested view calls |
| 74 | `NEXT-RSC-001` | [src/app/student/dashboard/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 75 | `NEXT-RSC-001` | [src/app/student/drives/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/drives/page.tsx#L1) | Unresolved nested view calls |
| 76 | `NEXT-RSC-001` | [src/app/student/notifications/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/notifications/page.tsx#L1) | Unresolved nested view calls |
| 77 | `NEXT-RSC-001` | [src/app/student/placement/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/placement/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-RSC-001` | [src/app/student/profile/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/profile/page.tsx#L1) | Unresolved nested view calls |
| 79 | `NEXT-RSC-001` | [src/app/super-admin/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/super-admin/page.tsx#L1) | Unresolved nested view calls |
| 80 | `NEXT-SCRIPT-001` | [src/app/coordinator/attendance/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/attendance/page.tsx#L1) | Unresolved view entry |
| 81 | `NEXT-SCRIPT-001` | [src/app/coordinator/candidates/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/candidates/page.tsx#L1) | Unresolved view entry |
| 82 | `NEXT-SCRIPT-001` | [src/app/coordinator/dashboard/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/dashboard/page.tsx#L1) | Unresolved view entry |
| 83 | `NEXT-SCRIPT-001` | [src/app/coordinator/results/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/coordinator/results/page.tsx#L1) | Unresolved view entry |
| 84 | `NEXT-SCRIPT-001` | [src/app/recruiter/applicants/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/applicants/page.tsx#L1) | Unresolved view entry |
| 85 | `NEXT-SCRIPT-001` | [src/app/recruiter/shortlisted/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/recruiter/shortlisted/page.tsx#L1) | Unresolved view entry |
| 86 | `NEXT-SCRIPT-001` | [src/app/student/notifications/page.tsx:1](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/app/student/notifications/page.tsx#L1) | Unsupported view flow |
| 87 | `RESEND-004` | [src/server/email/resend.ts:10](https://github.com/Ayush2927/HireGate/blob/e6e4343bdb7fe6673f0864a40435dc6e42ae571a/src/server/email/resend.ts#L10) | A condition decides whether resend#Resend runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.3 | 0 | 338 | 73 | 639 |
| `drizzle-orm` | 0.45.4 | 0 | 158 | 13 | 0 |
| `zod` | 4.6.7 | 0 | 94 | 0 | 0 |
| `react` | 19.3.0 | 0 | 2 | 0 | 0 |
| `next-auth` | 5.0.0-beta.32 | 0 | 0 | 0 | 1 |
| `resend` | 6.41.0 | 0 | 0 | 1 | 0 |
| `pg-boss` | 12.38.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| `vitest` | 5.0.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **592** | **87** | **640** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 12 | 0 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 43 | 0 | 0 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 4 | 1 | 0 |
| [`DRIZZLE-015`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 14 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 4 | 10 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 68 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 31 | 0 | 233 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 48 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 264 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 10 | 0 | 82 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 13 | 28 | 5 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 39 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 4 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 4 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 63 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 46 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 35 | 28 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 49 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 7 | 38 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 18 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 9 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 13 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 53 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `next-auth` 5.0.0-beta.32 (rules cover 4.x).
- **No matching code.** The rules for `pg-boss`, `react-dom`, `tailwindcss`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@google/genai`, `@tailwindcss/turbopack`, `@types/node`, `@types/react`, `@types/react-dom`, `@upstash/ratelimit`, `@upstash/redis`, `class-variance-authority`, `cloudinary`, `clsx`, `cn`, `drizzle-kit`, `eslint`, `eslint-config-next`, `lucide-react`, `postgres`, `shadcn`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ayush2927/HireGate.git
cd HireGate
git checkout e6e4343bdb7fe6673f0864a40435dc6e42ae571a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
