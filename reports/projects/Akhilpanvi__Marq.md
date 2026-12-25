# Akhilpanvi/Marq

The scan reported no problems. 128 of the 1,751 checks stayed open.

| | |
|---|---|
| Project | [Akhilpanvi/Marq](https://github.com/Akhilpanvi/Marq) |
| Commit | [`0750d6f`](https://github.com/Akhilpanvi/Marq/tree/0750d6f96f41408588b5a8b84d08c97f263e0e3e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 168 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,751 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 475 | The code follows the rule |
| Open | 128 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,148 | The rule does not concern this place or the installed version |
| **Total** | **1,751** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Akhilpanvi__Marq.csv](Akhilpanvi__Marq.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 87 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 9 | Another function builds it. |
| The call cannot be followed | 9 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The code may not run | 6 | It depends on a condition that the source does not settle. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **128** | |

<details>
<summary>All 128 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MONGOOSE-005` | [lib/db.ts:8](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/db.ts#L8) | Unresolved argument of mongoose#default.connect |
| 2 | `MONGOOSE-012` | [lib/db.ts:8](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/db.ts#L8) | Unresolved argument of mongoose#default.connect |
| 3 | `NEXT-ACTION-001` | [lib/telegram-reports.ts:169](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/telegram-reports.ts#L169) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [lib/telegram-reports.ts:217](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/telegram-reports.ts#L217) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [lib/telegram-reports.ts:251](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/telegram-reports.ts#L251) | Conditional module reachability |
| 6 | `NEXT-CACHE-001` | [lib/telegram-reports.ts:169](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/telegram-reports.ts#L169) | Conditional module reachability |
| 7 | `NEXT-CACHE-001` | [lib/telegram-reports.ts:217](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/telegram-reports.ts#L217) | Conditional module reachability |
| 8 | `NEXT-CACHE-001` | [lib/telegram-reports.ts:251](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/telegram-reports.ts#L251) | Conditional module reachability |
| 9 | `NEXT-FETCH-001` | [app/(app)/account/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/account/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [app/(app)/announcements/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/announcements/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [app/(app)/applications/\[id\]/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/applications/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [app/(app)/applications/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/applications/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [app/(app)/assessments/\[id\]/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/assessments/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [app/(app)/assessments/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/assessments/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [app/(app)/attendance/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/attendance/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [app/(app)/attendance/register/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/attendance/register/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [app/(app)/audit/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/audit/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [app/(app)/companies/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/companies/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [app/(app)/inbox/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/inbox/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [app/(app)/jobs/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/jobs/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [app/(app)/layout.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/layout.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [app/(app)/me/applications/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/applications/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [app/(app)/me/assessments/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/assessments/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-FETCH-001` | [app/(app)/me/attendance/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/attendance/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-FETCH-001` | [app/(app)/me/coding/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/coding/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-FETCH-001` | [app/(app)/me/contests/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/contests/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-FETCH-001` | [app/(app)/me/jobs/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/jobs/page.tsx#L1) | Unresolved nested view calls |
| 28 | `NEXT-FETCH-001` | [app/(app)/me/leaderboard/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/leaderboard/page.tsx#L1) | Unresolved nested view calls |
| 29 | `NEXT-FETCH-001` | [app/(app)/me/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-FETCH-001` | [app/(app)/me/performance/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/performance/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-FETCH-001` | [app/(app)/me/profile/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/profile/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-FETCH-001` | [app/(app)/me/training/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/training/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-FETCH-001` | [app/(app)/mentors/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/mentors/page.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-FETCH-001` | [app/(app)/notifications/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/notifications/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-FETCH-001` | [app/(app)/overview/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/overview/page.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-FETCH-001` | [app/(app)/performance/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/performance/page.tsx#L1) | Unresolved nested view calls |
| 37 | `NEXT-FETCH-001` | [app/(app)/placement/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/placement/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-FETCH-001` | [app/(app)/preview/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/preview/page.tsx#L1) | Unresolved nested view calls |
| 39 | `NEXT-FETCH-001` | [app/(app)/reports/\[kind\]/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/reports/%5Bkind%5D/page.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-FETCH-001` | [app/(app)/reports/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/reports/page.tsx#L1) | Unresolved nested view calls |
| 41 | `NEXT-FETCH-001` | [app/(app)/roles/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/roles/page.tsx#L1) | Unresolved nested view calls |
| 42 | `NEXT-FETCH-001` | [app/(app)/settings/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/settings/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-FETCH-001` | [app/(app)/students/\[id\]/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/students/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-FETCH-001` | [app/(app)/students/import/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/students/import/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-FETCH-001` | [app/(app)/students/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/students/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-FETCH-001` | [app/(app)/training/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/training/page.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-FETCH-001` | [app/(app)/training/sessions/\[id\]/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/training/sessions/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-FETCH-001` | [app/(app)/users/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/users/page.tsx#L1) | Unresolved nested view calls |
| 49 | `NEXT-FETCH-001` | [app/feedback/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/feedback/page.tsx#L1) | Unresolved nested view calls |
| 50 | `NEXT-FETCH-001` | [app/login/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/login/page.tsx#L1) | Unresolved nested view calls |
| 51 | `NEXT-FETCH-001` | [app/onboarding/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/onboarding/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-HANDLER-001` | [app/api/attendance/\[kind\]/route.ts:12](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/attendance/%5Bkind%5D/route.ts#L12) | Unresolved result flow for GET |
| 53 | `NEXT-HANDLER-001` | [app/api/cron/coding/route.ts:7](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/cron/coding/route.ts#L7) | Unresolved result flow for GET |
| 54 | `NEXT-HANDLER-001` | [app/api/cron/nudges/route.ts:11](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/cron/nudges/route.ts#L11) | Unresolved result flow for GET |
| 55 | `NEXT-HANDLER-001` | [app/api/cron/telegram/route.ts:11](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/cron/telegram/route.ts#L11) | Unresolved result flow for GET |
| 56 | `NEXT-HANDLER-001` | [app/api/drive-analytics/route.ts:6](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/drive-analytics/route.ts#L6) | Unresolved result flow for GET |
| 57 | `NEXT-HANDLER-001` | [app/api/health/route.ts:6](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/health/route.ts#L6) | Unresolved result flow for GET |
| 58 | `NEXT-HANDLER-001` | [app/api/reports/\[kind\]/route.ts:5](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/reports/%5Bkind%5D/route.ts#L5) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [app/api/students/template/route.ts:13](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/students/template/route.ts#L13) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [app/api/telegram/route.ts:8](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/telegram/route.ts#L8) | Unresolved result flow for POST |
| 61 | `NEXT-ISR-001` | [app/api/attendance/\[kind\]/route.ts:12](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/attendance/%5Bkind%5D/route.ts#L12) | Unresolved invocation target |
| 62 | `NEXT-ISR-001` | [app/api/cron/coding/route.ts:7](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/cron/coding/route.ts#L7) | Unresolved invocation target |
| 63 | `NEXT-ISR-001` | [app/api/cron/nudges/route.ts:11](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/cron/nudges/route.ts#L11) | Unresolved invocation target |
| 64 | `NEXT-ISR-001` | [app/api/cron/telegram/route.ts:11](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/cron/telegram/route.ts#L11) | Unresolved invocation target |
| 65 | `NEXT-ISR-001` | [app/api/drive-analytics/route.ts:6](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/drive-analytics/route.ts#L6) | Unresolved invocation target |
| 66 | `NEXT-ISR-001` | [app/api/health/route.ts:6](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/health/route.ts#L6) | Unsupported invocation path |
| 67 | `NEXT-ISR-001` | [app/api/reports/\[kind\]/route.ts:5](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/reports/%5Bkind%5D/route.ts#L5) | Unresolved invocation target |
| 68 | `NEXT-ISR-001` | [app/api/students/template/route.ts:13](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/students/template/route.ts#L13) | Unresolved invocation target |
| 69 | `NEXT-ISR-001` | [app/api/telegram/route.ts:8](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/api/telegram/route.ts#L8) | Unresolved invocation target |
| 70 | `NEXT-LINK-001` | [app/(app)/notifications/page.tsx:35](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/notifications/page.tsx#L35) | Cannot verify next/link#default href, as |
| 71 | `NEXT-LINK-001` | [app/(app)/overview/page.tsx:21](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/overview/page.tsx#L21) | Cannot verify next/link#default href, as |
| 72 | `NEXT-LINK-001` | [components/attendance-days.tsx:25](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/components/attendance-days.tsx#L25) | Cannot verify next/link#default href, as |
| 73 | `NEXT-LINK-001` | [components/nav.tsx:76](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/components/nav.tsx#L76) | Cannot verify next/link#default href, as |
| 74 | `NEXT-LINK-001` | [components/score-tiles.tsx:32](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/components/score-tiles.tsx#L32) | Cannot verify next/link#default href, as |
| 75 | `NEXT-LINK-001` | [components/ui.tsx:27](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/components/ui.tsx#L27) | Cannot verify next/link#default href, as |
| 76 | `NEXT-LINK-001` | [components/ui.tsx:50](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/components/ui.tsx#L50) | Cannot verify next/link#default href, as |
| 77 | `NEXT-RSC-001` | [app/(app)/account/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/account/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-RSC-001` | [app/(app)/announcements/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/announcements/page.tsx#L1) | Unresolved nested view calls |
| 79 | `NEXT-RSC-001` | [app/(app)/applications/\[id\]/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/applications/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 80 | `NEXT-RSC-001` | [app/(app)/applications/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/applications/page.tsx#L1) | Unresolved nested view calls |
| 81 | `NEXT-RSC-001` | [app/(app)/assessments/\[id\]/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/assessments/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 82 | `NEXT-RSC-001` | [app/(app)/assessments/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/assessments/page.tsx#L1) | Unresolved nested view calls |
| 83 | `NEXT-RSC-001` | [app/(app)/attendance/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/attendance/page.tsx#L1) | Unresolved nested view calls |
| 84 | `NEXT-RSC-001` | [app/(app)/attendance/register/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/attendance/register/page.tsx#L1) | Unresolved nested view calls |
| 85 | `NEXT-RSC-001` | [app/(app)/audit/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/audit/page.tsx#L1) | Unresolved nested view calls |
| 86 | `NEXT-RSC-001` | [app/(app)/companies/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/companies/page.tsx#L1) | Unresolved nested view calls |
| 87 | `NEXT-RSC-001` | [app/(app)/inbox/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/inbox/page.tsx#L1) | Unresolved nested view calls |
| 88 | `NEXT-RSC-001` | [app/(app)/jobs/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/jobs/page.tsx#L1) | Unresolved nested view calls |
| 89 | `NEXT-RSC-001` | [app/(app)/layout.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/layout.tsx#L1) | Unresolved nested view calls |
| 90 | `NEXT-RSC-001` | [app/(app)/me/applications/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/applications/page.tsx#L1) | Unresolved nested view calls |
| 91 | `NEXT-RSC-001` | [app/(app)/me/assessments/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/assessments/page.tsx#L1) | Unresolved nested view calls |
| 92 | `NEXT-RSC-001` | [app/(app)/me/attendance/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/attendance/page.tsx#L1) | Unresolved nested view calls |
| 93 | `NEXT-RSC-001` | [app/(app)/me/coding/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/coding/page.tsx#L1) | Unresolved nested view calls |
| 94 | `NEXT-RSC-001` | [app/(app)/me/contests/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/contests/page.tsx#L1) | Unresolved nested view calls |
| 95 | `NEXT-RSC-001` | [app/(app)/me/jobs/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/jobs/page.tsx#L1) | Unresolved nested view calls |
| 96 | `NEXT-RSC-001` | [app/(app)/me/leaderboard/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/leaderboard/page.tsx#L1) | Unresolved nested view calls |
| 97 | `NEXT-RSC-001` | [app/(app)/me/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/page.tsx#L1) | Unresolved nested view calls |
| 98 | `NEXT-RSC-001` | [app/(app)/me/performance/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/performance/page.tsx#L1) | Unresolved nested view calls |
| 99 | `NEXT-RSC-001` | [app/(app)/me/profile/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/profile/page.tsx#L1) | Unresolved nested view calls |
| 100 | `NEXT-RSC-001` | [app/(app)/me/training/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/me/training/page.tsx#L1) | Unresolved nested view calls |
| 101 | `NEXT-RSC-001` | [app/(app)/mentors/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/mentors/page.tsx#L1) | Unresolved nested view calls |
| 102 | `NEXT-RSC-001` | [app/(app)/notifications/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/notifications/page.tsx#L1) | Unresolved nested view calls |
| 103 | `NEXT-RSC-001` | [app/(app)/overview/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/overview/page.tsx#L1) | Unresolved nested view calls |
| 104 | `NEXT-RSC-001` | [app/(app)/performance/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/performance/page.tsx#L1) | Unresolved nested view calls |
| 105 | `NEXT-RSC-001` | [app/(app)/placement/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/placement/page.tsx#L1) | Unresolved nested view calls |
| 106 | `NEXT-RSC-001` | [app/(app)/preview/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/preview/page.tsx#L1) | Unresolved nested view calls |
| 107 | `NEXT-RSC-001` | [app/(app)/reports/\[kind\]/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/reports/%5Bkind%5D/page.tsx#L1) | Unresolved nested view calls |
| 108 | `NEXT-RSC-001` | [app/(app)/reports/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/reports/page.tsx#L1) | Unresolved nested view calls |
| 109 | `NEXT-RSC-001` | [app/(app)/roles/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/roles/page.tsx#L1) | Unresolved nested view calls |
| 110 | `NEXT-RSC-001` | [app/(app)/settings/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/settings/page.tsx#L1) | Unresolved nested view calls |
| 111 | `NEXT-RSC-001` | [app/(app)/students/\[id\]/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/students/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 112 | `NEXT-RSC-001` | [app/(app)/students/import/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/students/import/page.tsx#L1) | Unresolved nested view calls |
| 113 | `NEXT-RSC-001` | [app/(app)/students/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/students/page.tsx#L1) | Unresolved nested view calls |
| 114 | `NEXT-RSC-001` | [app/(app)/training/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/training/page.tsx#L1) | Unresolved nested view calls |
| 115 | `NEXT-RSC-001` | [app/(app)/training/sessions/\[id\]/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/training/sessions/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 116 | `NEXT-RSC-001` | [app/(app)/users/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/users/page.tsx#L1) | Unresolved nested view calls |
| 117 | `NEXT-RSC-001` | [app/feedback/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/feedback/page.tsx#L1) | Unresolved nested view calls |
| 118 | `NEXT-RSC-001` | [app/login/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/login/page.tsx#L1) | Unresolved nested view calls |
| 119 | `NEXT-RSC-001` | [app/onboarding/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/onboarding/page.tsx#L1) | Unresolved nested view calls |
| 120 | `NEXT-SCRIPT-001` | [app/(app)/attendance/page.tsx:1](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/app/%28app%29/attendance/page.tsx#L1) | Unsupported view flow |
| 121 | `NODEMAILER-002` | [lib/mail.ts:12](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/mail.ts#L12) | Unresolved argument of nodemailer#default.createTransport |
| 122 | `NODEMAILER-003` | [lib/mail.ts:12](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/mail.ts#L12) | Cannot verify nodemailer#default.createTransport SES.ses |
| 123 | `NODEMAILER-004` | [lib/mail.ts:12](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/mail.ts#L12) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 124 | `NODEMAILER-007` | [lib/mail.ts:12](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/mail.ts#L12) | Cannot verify nodemailer#default.createTransport pool |
| 125 | `NODEMAILER-008` | [lib/mail.ts:12](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/mail.ts#L12) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 126 | `NODEMAILER-009` | [lib/mail.ts:12](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/mail.ts#L12) | Cannot verify nodemailer#default.createTransport secure |
| 127 | `NODEMAILER-010` | [lib/mail.ts:12](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/lib/mail.ts#L12) | Cannot verify nodemailer#default.createTransport tls |
| 128 | `REACT-002` | [components/ui.tsx:123](https://github.com/Akhilpanvi/Marq/blob/0750d6f96f41408588b5a8b84d08c97f263e0e3e/components/ui.tsx#L123) | A condition decides whether react#cloneElement runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 413 | 118 | 1,148 |
| `react` | 19.3.0 | 0 | 47 | 1 | 0 |
| `mongoose` | 9.10.1 | 0 | 14 | 2 | 0 |
| `nodemailer` | 10.5.0 | 0 | 1 | 7 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **475** | **128** | **1,148** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 1 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 11 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 82 | 3 | 419 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 58 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 3 | 501 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 102 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 43 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 44 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 9 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 9 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 75 | 7 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 51 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 89 | 43 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 9 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 60 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 1 | 48 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 1 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 4 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 15 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 18 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `exceljs`, `lucide-react`, `playwright-core`, `recharts`, `server-only`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Akhilpanvi/Marq.git
cd Marq
git checkout 0750d6f96f41408588b5a8b84d08c97f263e0e3e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
