# Naviora/naviora-system-fe

The scan reported no problems. 268 of the 3,851 checks stayed open.

| | |
|---|---|
| Project | [Naviora/naviora-system-fe](https://github.com/Naviora/naviora-system-fe) |
| Commit | [`1f5f198`](https://github.com/Naviora/naviora-system-fe/tree/1f5f198eb993879305692ec71e6d367a2145229a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 317 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,851 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,607 | The code follows the rule |
| Open | 268 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,976 | The rule does not concern this place or the installed version |
| **Total** | **3,851** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Naviora__naviora-system-fe.csv.gz](Naviora__naviora-system-fe.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 253 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 2 | Another function builds it. |
| **Total** | **268** | |

<details>
<summary>All 268 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [components/principal/classes/class-form.tsx:231](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/classes/class-form.tsx#L231) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [components/principal/classes/class-form.tsx:265](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/classes/class-form.tsx#L265) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [components/principal/classes/class-form.tsx:318](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/classes/class-form.tsx#L318) | A condition decides whether date-fns#format runs |
| 4 | `DATEFNS-008` | [components/principal/classes/class-form.tsx:319](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/classes/class-form.tsx#L319) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [components/principal/classes/class-form.tsx:385](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/classes/class-form.tsx#L385) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [components/principal/classes/class-form.tsx:419](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/classes/class-form.tsx#L419) | A condition decides whether date-fns#format runs |
| 7 | `DATEFNS-008` | [components/principal/exams/edit-entry-test-modal.tsx:60](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/exams/edit-entry-test-modal.tsx#L60) | A condition decides whether date-fns#format runs |
| 8 | `DATEFNS-008` | [components/principal/exams/edit-entry-test-modal.tsx:61](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/exams/edit-entry-test-modal.tsx#L61) | A condition decides whether date-fns#format runs |
| 9 | `DATEFNS-008` | [components/principal/exams/edit-final-exam-modal.tsx:46](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/exams/edit-final-exam-modal.tsx#L46) | A condition decides whether date-fns#format runs |
| 10 | `DATEFNS-008` | [components/principal/exams/edit-final-exam-modal.tsx:47](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/exams/edit-final-exam-modal.tsx#L47) | A condition decides whether date-fns#format runs |
| 11 | `DATEFNS-008` | [components/principal/exams/entry-test-detail-page.tsx:142](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/exams/entry-test-detail-page.tsx#L142) | Unresolved argument of date-fns#format |
| 12 | `DATEFNS-008` | [components/principal/exams/entry-test-detail-page.tsx:148](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/exams/entry-test-detail-page.tsx#L148) | Unresolved argument of date-fns#format |
| 13 | `DATEFNS-008` | [components/principal/exams/exams-columns.tsx:65](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/exams/exams-columns.tsx#L65) | Unresolved argument of date-fns#format |
| 14 | `DATEFNS-008` | [components/principal/exams/exams-columns.tsx:74](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/exams/exams-columns.tsx#L74) | Unresolved argument of date-fns#format |
| 15 | `DATEFNS-008` | [components/principal/exams/exams-columns.tsx:95](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/exams/exams-columns.tsx#L95) | Unresolved argument of date-fns#format |
| 16 | `DATEFNS-008` | [components/principal/exams/final-exam-detail-page.tsx:142](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/exams/final-exam-detail-page.tsx#L142) | Unresolved argument of date-fns#format |
| 17 | `DATEFNS-008` | [components/principal/exams/final-exam-detail-page.tsx:148](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/exams/final-exam-detail-page.tsx#L148) | Unresolved argument of date-fns#format |
| 18 | `DATEFNS-008` | [components/principal/exams/student-grades-columns.tsx:84](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/principal/exams/student-grades-columns.tsx#L84) | Unresolved argument of date-fns#format |
| 19 | `DATEFNS-008` | [components/student/final-exams/columns.tsx:88](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/student/final-exams/columns.tsx#L88) | Unresolved argument of date-fns#format |
| 20 | `DATEFNS-008` | [components/student/modules/detail/lesson-content-viewer.tsx:280](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/student/modules/detail/lesson-content-viewer.tsx#L280) | A condition decides whether date-fns#format runs |
| 21 | `DATEFNS-008` | [components/ui/date-picker.tsx:70](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/date-picker.tsx#L70) | A condition decides whether date-fns#format runs |
| 22 | `DATEFNS-008` | [components/ui/full-calendar.tsx:308](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L308) | Unresolved argument of date-fns#format |
| 23 | `DATEFNS-008` | [components/ui/full-calendar.tsx:315](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L315) | Unresolved argument of date-fns#format |
| 24 | `DATEFNS-008` | [components/ui/full-calendar.tsx:392](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L392) | Unresolved argument of date-fns#format |
| 25 | `DATEFNS-008` | [components/ui/full-calendar.tsx:405](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L405) | Unresolved argument of date-fns#format |
| 26 | `DATEFNS-008` | [components/ui/full-calendar.tsx:456](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L456) | Unresolved argument of date-fns#format |
| 27 | `DATEFNS-008` | [components/ui/full-calendar.tsx:457](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L457) | Unresolved argument of date-fns#format |
| 28 | `DATEFNS-008` | [components/ui/full-calendar.tsx:457](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L457) | Unresolved argument of date-fns#format |
| 29 | `DATEFNS-008` | [components/ui/full-calendar.tsx:538](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L538) | Unresolved argument of date-fns#format |
| 30 | `DATEFNS-008` | [components/ui/full-calendar.tsx:660](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L660) | Unresolved argument of date-fns#format |
| 31 | `DATEFNS-009` | [components/common/day-streak.tsx:28](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/common/day-streak.tsx#L28) | Unresolved argument of date-fns#parseISO |
| 32 | `DATEFNS-010` | [components/common/day-streak.tsx:27](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/common/day-streak.tsx#L27) | Unresolved argument of date-fns#addDays |
| 33 | `DATEFNS-010` | [components/ui/full-calendar.tsx:277](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L277) | Unresolved argument of date-fns#addDays |
| 34 | `DATEFNS-010` | [components/ui/full-calendar.tsx:288](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L288) | Unresolved argument of date-fns#addDays |
| 35 | `DATEFNS-010` | [components/ui/full-calendar.tsx:556](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L556) | A condition decides whether date-fns#addDays runs |
| 36 | `DATEFNS-010` | [components/ui/full-calendar.tsx:711](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/full-calendar.tsx#L711) | Unresolved argument of date-fns#addDays |
| 37 | `NEXT-HANDLER-001` | [app/api/auth/session/route.ts:6](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/app/api/auth/session/route.ts#L6) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [app/api/auth/session/route.ts:48](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/app/api/auth/session/route.ts#L48) | Unresolved result flow for DELETE |
| 39 | `NEXT-IMAGE-001` | [app/(main)/settings/page.tsx:140](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/app/%28main%29/settings/page.tsx#L140) | Cannot verify next/image#default width, height |
| 40 | `NEXT-LINK-001` | [app/(main)/admin/dashboard/page.tsx:200](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/app/%28main%29/admin/dashboard/page.tsx#L200) | Cannot verify next/link#default href, as |
| 41 | `NEXT-LINK-001` | [components/common/navbar/navbar.tsx:97](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/common/navbar/navbar.tsx#L97) | Cannot verify next/link#default href, as |
| 42 | `NEXT-LINK-001` | [components/common/section-header.tsx:30](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/common/section-header.tsx#L30) | Cannot verify next/link#default href, as |
| 43 | `NEXT-LINK-001` | [components/layouts/app-sidebar.tsx:60](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/layouts/app-sidebar.tsx#L60) | Cannot verify next/link#default href, as |
| 44 | `NEXT-LINK-001` | [components/layouts/app-sidebar.tsx:88](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/layouts/app-sidebar.tsx#L88) | Cannot verify next/link#default href, as |
| 45 | `RHF-001` | [components/ui/form.tsx:38](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller render |
| 46 | `RHF-010` | [components/ui/form.tsx:38](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller name |
| 47 | `TQ-QUERY-002` | [providers/query-provider.tsx:35](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/providers/query-provider.tsx#L35) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 48 | `TQ-QUERY-006` | [hooks/api/principal/use-arrange-students.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-arrange-students.ts#L100) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 49 | `TQ-QUERY-006` | [hooks/api/principal/use-classes.ts:143](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L143) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 50 | `TQ-QUERY-006` | [hooks/api/principal/use-classes.ts:152](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L152) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 51 | `TQ-QUERY-006` | [hooks/api/principal/use-classes.ts:202](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L202) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 52 | `TQ-QUERY-006` | [hooks/api/principal/use-classes.ts:215](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L215) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 53 | `TQ-QUERY-006` | [hooks/api/principal/use-classes.ts:306](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L306) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 54 | `TQ-QUERY-006` | [hooks/api/principal/use-entry-tests.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L139) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 55 | `TQ-QUERY-006` | [hooks/api/principal/use-entry-tests.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L159) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 56 | `TQ-QUERY-006` | [hooks/api/principal/use-entry-tests.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L177) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 57 | `TQ-QUERY-006` | [hooks/api/principal/use-entry-tests.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L230) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 58 | `TQ-QUERY-006` | [hooks/api/principal/use-final-exams.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L139) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 59 | `TQ-QUERY-006` | [hooks/api/principal/use-final-exams.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L159) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 60 | `TQ-QUERY-006` | [hooks/api/principal/use-final-exams.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L177) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 61 | `TQ-QUERY-006` | [hooks/api/principal/use-final-exams.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L230) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 62 | `TQ-QUERY-006` | [hooks/api/student/use-final-exams.ts:35](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L35) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 63 | `TQ-QUERY-006` | [hooks/api/student/use-final-exams.ts:58](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L58) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 64 | `TQ-QUERY-006` | [hooks/api/use-account.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-account.ts#L100) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 65 | `TQ-QUERY-006` | [hooks/api/use-entity.ts:33](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L33) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 66 | `TQ-QUERY-006` | [hooks/api/use-entity.ts:45](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L45) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 67 | `TQ-QUERY-006` | [hooks/api/use-lessons.ts:86](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-lessons.ts#L86) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 68 | `TQ-QUERY-006` | [hooks/api/use-materials.ts:160](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-materials.ts#L160) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 69 | `TQ-QUERY-006` | [hooks/api/use-modules.ts:94](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L94) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 70 | `TQ-QUERY-006` | [hooks/api/use-modules.ts:107](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L107) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 71 | `TQ-QUERY-006` | [hooks/api/use-modules.ts:173](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L173) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 72 | `TQ-QUERY-006` | [hooks/api/use-modules.ts:187](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L187) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 73 | `TQ-QUERY-006` | [hooks/api/use-profile.ts:13](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-profile.ts#L13) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 74 | `TQ-QUERY-006` | [hooks/api/use-roles.ts:16](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-roles.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 75 | `TQ-QUERY-007` | [hooks/api/lecturer/exams/use-question-set.ts:29](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/lecturer/exams/use-question-set.ts#L29) | Cannot verify @tanstack/react-query#useQueries queries |
| 76 | `TQ-QUERY-012` | [hooks/api/lecturer/exams/use-question-set.ts:18](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/lecturer/exams/use-question-set.ts#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 77 | `TQ-QUERY-012` | [hooks/api/lecturer/exams/use-reviewed-exercise.ts:19](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/lecturer/exams/use-reviewed-exercise.ts#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 78 | `TQ-QUERY-012` | [hooks/api/lecturer/exams/use-reviewed-exercise.ts:27](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/lecturer/exams/use-reviewed-exercise.ts#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 79 | `TQ-QUERY-012` | [hooks/api/principal/use-arrange-students.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-arrange-students.ts#L100) | Cannot verify @tanstack/react-query#useQuery enabled |
| 80 | `TQ-QUERY-012` | [hooks/api/principal/use-classes.ts:143](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L143) | Cannot verify @tanstack/react-query#useQuery enabled |
| 81 | `TQ-QUERY-012` | [hooks/api/principal/use-classes.ts:152](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L152) | Cannot verify @tanstack/react-query#useQuery enabled |
| 82 | `TQ-QUERY-012` | [hooks/api/principal/use-classes.ts:202](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L202) | Cannot verify @tanstack/react-query#useQuery enabled |
| 83 | `TQ-QUERY-012` | [hooks/api/principal/use-classes.ts:215](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L215) | Cannot verify @tanstack/react-query#useQuery enabled |
| 84 | `TQ-QUERY-012` | [hooks/api/principal/use-classes.ts:306](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L306) | Cannot verify @tanstack/react-query#useQuery enabled |
| 85 | `TQ-QUERY-012` | [hooks/api/principal/use-entry-tests.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L139) | Cannot verify @tanstack/react-query#useQuery enabled |
| 86 | `TQ-QUERY-012` | [hooks/api/principal/use-entry-tests.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L159) | Cannot verify @tanstack/react-query#useQuery enabled |
| 87 | `TQ-QUERY-012` | [hooks/api/principal/use-entry-tests.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L177) | Cannot verify @tanstack/react-query#useQuery enabled |
| 88 | `TQ-QUERY-012` | [hooks/api/principal/use-entry-tests.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L230) | Cannot verify @tanstack/react-query#useQuery enabled |
| 89 | `TQ-QUERY-012` | [hooks/api/principal/use-final-exams.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L139) | Cannot verify @tanstack/react-query#useQuery enabled |
| 90 | `TQ-QUERY-012` | [hooks/api/principal/use-final-exams.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L159) | Cannot verify @tanstack/react-query#useQuery enabled |
| 91 | `TQ-QUERY-012` | [hooks/api/principal/use-final-exams.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L177) | Cannot verify @tanstack/react-query#useQuery enabled |
| 92 | `TQ-QUERY-012` | [hooks/api/principal/use-final-exams.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L230) | Cannot verify @tanstack/react-query#useQuery enabled |
| 93 | `TQ-QUERY-012` | [hooks/api/student/use-class-modules.ts:46](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-class-modules.ts#L46) | Cannot verify @tanstack/react-query#useQuery enabled |
| 94 | `TQ-QUERY-012` | [hooks/api/student/use-final-exams.ts:35](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L35) | Cannot verify @tanstack/react-query#useQuery enabled |
| 95 | `TQ-QUERY-012` | [hooks/api/student/use-final-exams.ts:58](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L58) | Cannot verify @tanstack/react-query#useQuery enabled |
| 96 | `TQ-QUERY-012` | [hooks/api/use-account.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-account.ts#L100) | Cannot verify @tanstack/react-query#useQuery enabled |
| 97 | `TQ-QUERY-012` | [hooks/api/use-classes.ts:59](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-classes.ts#L59) | Cannot verify @tanstack/react-query#useQuery enabled |
| 98 | `TQ-QUERY-012` | [hooks/api/use-classes.ts:70](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-classes.ts#L70) | Cannot verify @tanstack/react-query#useQuery enabled |
| 99 | `TQ-QUERY-012` | [hooks/api/use-classes.ts:108](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-classes.ts#L108) | Cannot verify @tanstack/react-query#useQuery enabled |
| 100 | `TQ-QUERY-012` | [hooks/api/use-entity.ts:33](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L33) | Cannot verify @tanstack/react-query#useQuery enabled |
| 101 | `TQ-QUERY-012` | [hooks/api/use-entity.ts:45](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L45) | Cannot verify @tanstack/react-query#useQuery enabled |
| 102 | `TQ-QUERY-012` | [hooks/api/use-lessons.ts:86](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-lessons.ts#L86) | Cannot verify @tanstack/react-query#useQuery enabled |
| 103 | `TQ-QUERY-012` | [hooks/api/use-materials.ts:160](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-materials.ts#L160) | Cannot verify @tanstack/react-query#useQuery enabled |
| 104 | `TQ-QUERY-012` | [hooks/api/use-modules.ts:94](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L94) | Cannot verify @tanstack/react-query#useQuery enabled |
| 105 | `TQ-QUERY-012` | [hooks/api/use-modules.ts:107](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L107) | Cannot verify @tanstack/react-query#useQuery enabled |
| 106 | `TQ-QUERY-012` | [hooks/api/use-modules.ts:173](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L173) | Cannot verify @tanstack/react-query#useQuery enabled |
| 107 | `TQ-QUERY-012` | [hooks/api/use-modules.ts:187](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L187) | Cannot verify @tanstack/react-query#useQuery enabled |
| 108 | `TQ-QUERY-012` | [hooks/api/use-roles.ts:16](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-roles.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 109 | `TQ-QUERY-014` | [hooks/api/principal/use-arrange-students.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-arrange-students.ts#L100) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 110 | `TQ-QUERY-014` | [hooks/api/principal/use-classes.ts:143](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L143) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 111 | `TQ-QUERY-014` | [hooks/api/principal/use-classes.ts:152](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L152) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 112 | `TQ-QUERY-014` | [hooks/api/principal/use-classes.ts:202](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L202) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 113 | `TQ-QUERY-014` | [hooks/api/principal/use-classes.ts:215](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L215) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 114 | `TQ-QUERY-014` | [hooks/api/principal/use-classes.ts:306](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L306) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 115 | `TQ-QUERY-014` | [hooks/api/principal/use-entry-tests.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L139) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 116 | `TQ-QUERY-014` | [hooks/api/principal/use-entry-tests.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L159) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 117 | `TQ-QUERY-014` | [hooks/api/principal/use-entry-tests.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L177) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 118 | `TQ-QUERY-014` | [hooks/api/principal/use-entry-tests.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L230) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 119 | `TQ-QUERY-014` | [hooks/api/principal/use-final-exams.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L139) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 120 | `TQ-QUERY-014` | [hooks/api/principal/use-final-exams.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L159) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 121 | `TQ-QUERY-014` | [hooks/api/principal/use-final-exams.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L177) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 122 | `TQ-QUERY-014` | [hooks/api/principal/use-final-exams.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L230) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 123 | `TQ-QUERY-014` | [hooks/api/student/use-final-exams.ts:35](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L35) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 124 | `TQ-QUERY-014` | [hooks/api/student/use-final-exams.ts:58](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L58) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 125 | `TQ-QUERY-014` | [hooks/api/use-account.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-account.ts#L100) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 126 | `TQ-QUERY-014` | [hooks/api/use-entity.ts:33](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L33) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 127 | `TQ-QUERY-014` | [hooks/api/use-entity.ts:45](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L45) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 128 | `TQ-QUERY-014` | [hooks/api/use-lessons.ts:86](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-lessons.ts#L86) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 129 | `TQ-QUERY-014` | [hooks/api/use-materials.ts:160](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-materials.ts#L160) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 130 | `TQ-QUERY-014` | [hooks/api/use-modules.ts:94](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L94) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 131 | `TQ-QUERY-014` | [hooks/api/use-modules.ts:107](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L107) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 132 | `TQ-QUERY-014` | [hooks/api/use-modules.ts:173](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L173) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 133 | `TQ-QUERY-014` | [hooks/api/use-modules.ts:187](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L187) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 134 | `TQ-QUERY-014` | [hooks/api/use-roles.ts:16](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-roles.ts#L16) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 135 | `TQ-QUERY-015` | [hooks/api/lecturer/exams/use-reviewed-exercise-submission.ts:82](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/lecturer/exams/use-reviewed-exercise-submission.ts#L82) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 136 | `TQ-QUERY-015` | [hooks/api/lecturer/exams/use-reviewed-exercise-submission.ts:99](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/lecturer/exams/use-reviewed-exercise-submission.ts#L99) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 137 | `TQ-QUERY-015` | [hooks/api/principal/use-arrange-students.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-arrange-students.ts#L100) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 138 | `TQ-QUERY-015` | [hooks/api/principal/use-classes.ts:143](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L143) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 139 | `TQ-QUERY-015` | [hooks/api/principal/use-classes.ts:152](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L152) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 140 | `TQ-QUERY-015` | [hooks/api/principal/use-classes.ts:163](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L163) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 141 | `TQ-QUERY-015` | [hooks/api/principal/use-classes.ts:172](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L172) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 142 | `TQ-QUERY-015` | [hooks/api/principal/use-classes.ts:181](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L181) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 143 | `TQ-QUERY-015` | [hooks/api/principal/use-classes.ts:202](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L202) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 144 | `TQ-QUERY-015` | [hooks/api/principal/use-classes.ts:215](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L215) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 145 | `TQ-QUERY-015` | [hooks/api/principal/use-classes.ts:306](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L306) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 146 | `TQ-QUERY-015` | [hooks/api/principal/use-classes.ts:317](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L317) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 147 | `TQ-QUERY-015` | [hooks/api/principal/use-classes.ts:334](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L334) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 148 | `TQ-QUERY-015` | [hooks/api/principal/use-entry-tests.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L139) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 149 | `TQ-QUERY-015` | [hooks/api/principal/use-entry-tests.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L159) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 150 | `TQ-QUERY-015` | [hooks/api/principal/use-entry-tests.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L177) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 151 | `TQ-QUERY-015` | [hooks/api/principal/use-entry-tests.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L230) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 152 | `TQ-QUERY-015` | [hooks/api/principal/use-entry-tests.ts:268](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L268) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 153 | `TQ-QUERY-015` | [hooks/api/principal/use-final-exams.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L139) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 154 | `TQ-QUERY-015` | [hooks/api/principal/use-final-exams.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L159) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 155 | `TQ-QUERY-015` | [hooks/api/principal/use-final-exams.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L177) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 156 | `TQ-QUERY-015` | [hooks/api/principal/use-final-exams.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L230) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 157 | `TQ-QUERY-015` | [hooks/api/principal/use-final-exams.ts:268](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L268) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 158 | `TQ-QUERY-015` | [hooks/api/student/use-final-exam-submission.ts:122](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exam-submission.ts#L122) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 159 | `TQ-QUERY-015` | [hooks/api/student/use-final-exam-submission.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exam-submission.ts#L139) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 160 | `TQ-QUERY-015` | [hooks/api/student/use-final-exams.ts:35](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L35) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 161 | `TQ-QUERY-015` | [hooks/api/student/use-final-exams.ts:58](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L58) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 162 | `TQ-QUERY-015` | [hooks/api/use-account.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-account.ts#L100) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 163 | `TQ-QUERY-015` | [hooks/api/use-account.ts:111](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-account.ts#L111) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 164 | `TQ-QUERY-015` | [hooks/api/use-account.ts:126](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-account.ts#L126) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 165 | `TQ-QUERY-015` | [hooks/api/use-account.ts:147](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-account.ts#L147) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 166 | `TQ-QUERY-015` | [hooks/api/use-entity.ts:33](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L33) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 167 | `TQ-QUERY-015` | [hooks/api/use-entity.ts:45](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L45) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 168 | `TQ-QUERY-015` | [hooks/api/use-entity.ts:57](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L57) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 169 | `TQ-QUERY-015` | [hooks/api/use-entity.ts:73](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L73) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 170 | `TQ-QUERY-015` | [hooks/api/use-entity.ts:89](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L89) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 171 | `TQ-QUERY-015` | [hooks/api/use-lessons.ts:58](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-lessons.ts#L58) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 172 | `TQ-QUERY-015` | [hooks/api/use-lessons.ts:67](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-lessons.ts#L67) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 173 | `TQ-QUERY-015` | [hooks/api/use-lessons.ts:76](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-lessons.ts#L76) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 174 | `TQ-QUERY-015` | [hooks/api/use-lessons.ts:86](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-lessons.ts#L86) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 175 | `TQ-QUERY-015` | [hooks/api/use-materials.ts:106](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-materials.ts#L106) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 176 | `TQ-QUERY-015` | [hooks/api/use-materials.ts:115](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-materials.ts#L115) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 177 | `TQ-QUERY-015` | [hooks/api/use-materials.ts:132](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-materials.ts#L132) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 178 | `TQ-QUERY-015` | [hooks/api/use-materials.ts:141](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-materials.ts#L141) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 179 | `TQ-QUERY-015` | [hooks/api/use-materials.ts:150](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-materials.ts#L150) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 180 | `TQ-QUERY-015` | [hooks/api/use-materials.ts:160](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-materials.ts#L160) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 181 | `TQ-QUERY-015` | [hooks/api/use-modules.ts:94](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L94) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 182 | `TQ-QUERY-015` | [hooks/api/use-modules.ts:107](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L107) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 183 | `TQ-QUERY-015` | [hooks/api/use-modules.ts:173](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L173) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 184 | `TQ-QUERY-015` | [hooks/api/use-modules.ts:187](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L187) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 185 | `TQ-QUERY-015` | [hooks/api/use-modules.ts:198](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L198) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 186 | `TQ-QUERY-015` | [hooks/api/use-modules.ts:207](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L207) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 187 | `TQ-QUERY-015` | [hooks/api/use-modules.ts:216](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L216) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 188 | `TQ-QUERY-015` | [hooks/api/use-modules.ts:225](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L225) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 189 | `TQ-QUERY-015` | [hooks/api/use-reviewed-exercises.ts:20](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-reviewed-exercises.ts#L20) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 190 | `TQ-QUERY-015` | [hooks/api/use-roles.ts:16](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-roles.ts#L16) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 191 | `TQ-QUERY-016` | [hooks/api/principal/use-arrange-students.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-arrange-students.ts#L100) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 192 | `TQ-QUERY-016` | [hooks/api/principal/use-classes.ts:143](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L143) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 193 | `TQ-QUERY-016` | [hooks/api/principal/use-classes.ts:152](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L152) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 194 | `TQ-QUERY-016` | [hooks/api/principal/use-classes.ts:202](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L202) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 195 | `TQ-QUERY-016` | [hooks/api/principal/use-classes.ts:215](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L215) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 196 | `TQ-QUERY-016` | [hooks/api/principal/use-classes.ts:306](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L306) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 197 | `TQ-QUERY-016` | [hooks/api/principal/use-entry-tests.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L139) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 198 | `TQ-QUERY-016` | [hooks/api/principal/use-entry-tests.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L159) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 199 | `TQ-QUERY-016` | [hooks/api/principal/use-entry-tests.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L177) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 200 | `TQ-QUERY-016` | [hooks/api/principal/use-entry-tests.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L230) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 201 | `TQ-QUERY-016` | [hooks/api/principal/use-final-exams.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L139) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 202 | `TQ-QUERY-016` | [hooks/api/principal/use-final-exams.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L159) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 203 | `TQ-QUERY-016` | [hooks/api/principal/use-final-exams.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L177) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 204 | `TQ-QUERY-016` | [hooks/api/principal/use-final-exams.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L230) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 205 | `TQ-QUERY-016` | [hooks/api/student/use-final-exams.ts:35](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L35) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 206 | `TQ-QUERY-016` | [hooks/api/student/use-final-exams.ts:58](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L58) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 207 | `TQ-QUERY-016` | [hooks/api/use-account.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-account.ts#L100) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 208 | `TQ-QUERY-016` | [hooks/api/use-entity.ts:33](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L33) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 209 | `TQ-QUERY-016` | [hooks/api/use-entity.ts:45](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L45) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 210 | `TQ-QUERY-016` | [hooks/api/use-lessons.ts:86](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-lessons.ts#L86) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 211 | `TQ-QUERY-016` | [hooks/api/use-materials.ts:160](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-materials.ts#L160) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 212 | `TQ-QUERY-016` | [hooks/api/use-modules.ts:94](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L94) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 213 | `TQ-QUERY-016` | [hooks/api/use-modules.ts:107](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L107) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 214 | `TQ-QUERY-016` | [hooks/api/use-modules.ts:173](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L173) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 215 | `TQ-QUERY-016` | [hooks/api/use-modules.ts:187](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L187) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 216 | `TQ-QUERY-016` | [hooks/api/use-roles.ts:16](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-roles.ts#L16) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 217 | `TQ-QUERY-017` | [hooks/api/principal/use-arrange-students.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-arrange-students.ts#L100) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 218 | `TQ-QUERY-017` | [hooks/api/principal/use-classes.ts:143](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L143) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 219 | `TQ-QUERY-017` | [hooks/api/principal/use-classes.ts:152](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L152) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 220 | `TQ-QUERY-017` | [hooks/api/principal/use-classes.ts:202](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L202) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 221 | `TQ-QUERY-017` | [hooks/api/principal/use-classes.ts:215](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L215) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 222 | `TQ-QUERY-017` | [hooks/api/principal/use-classes.ts:306](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L306) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 223 | `TQ-QUERY-017` | [hooks/api/principal/use-entry-tests.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L139) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 224 | `TQ-QUERY-017` | [hooks/api/principal/use-entry-tests.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L159) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 225 | `TQ-QUERY-017` | [hooks/api/principal/use-entry-tests.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L177) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 226 | `TQ-QUERY-017` | [hooks/api/principal/use-entry-tests.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L230) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 227 | `TQ-QUERY-017` | [hooks/api/principal/use-final-exams.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L139) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 228 | `TQ-QUERY-017` | [hooks/api/principal/use-final-exams.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L159) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 229 | `TQ-QUERY-017` | [hooks/api/principal/use-final-exams.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L177) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 230 | `TQ-QUERY-017` | [hooks/api/principal/use-final-exams.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L230) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 231 | `TQ-QUERY-017` | [hooks/api/student/use-final-exams.ts:35](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L35) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 232 | `TQ-QUERY-017` | [hooks/api/student/use-final-exams.ts:58](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L58) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 233 | `TQ-QUERY-017` | [hooks/api/use-account.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-account.ts#L100) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 234 | `TQ-QUERY-017` | [hooks/api/use-entity.ts:33](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L33) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 235 | `TQ-QUERY-017` | [hooks/api/use-entity.ts:45](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L45) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 236 | `TQ-QUERY-017` | [hooks/api/use-lessons.ts:86](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-lessons.ts#L86) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 237 | `TQ-QUERY-017` | [hooks/api/use-materials.ts:160](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-materials.ts#L160) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 238 | `TQ-QUERY-017` | [hooks/api/use-modules.ts:94](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L94) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 239 | `TQ-QUERY-017` | [hooks/api/use-modules.ts:107](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L107) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 240 | `TQ-QUERY-017` | [hooks/api/use-modules.ts:173](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L173) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 241 | `TQ-QUERY-017` | [hooks/api/use-modules.ts:187](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L187) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 242 | `TQ-QUERY-017` | [hooks/api/use-roles.ts:16](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-roles.ts#L16) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 243 | `TQ-QUERY-019` | [hooks/api/principal/use-arrange-students.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-arrange-students.ts#L100) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 244 | `TQ-QUERY-019` | [hooks/api/principal/use-classes.ts:143](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L143) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 245 | `TQ-QUERY-019` | [hooks/api/principal/use-classes.ts:152](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L152) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 246 | `TQ-QUERY-019` | [hooks/api/principal/use-classes.ts:202](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L202) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 247 | `TQ-QUERY-019` | [hooks/api/principal/use-classes.ts:215](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L215) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 248 | `TQ-QUERY-019` | [hooks/api/principal/use-classes.ts:306](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-classes.ts#L306) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 249 | `TQ-QUERY-019` | [hooks/api/principal/use-entry-tests.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L139) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 250 | `TQ-QUERY-019` | [hooks/api/principal/use-entry-tests.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L159) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 251 | `TQ-QUERY-019` | [hooks/api/principal/use-entry-tests.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L177) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 252 | `TQ-QUERY-019` | [hooks/api/principal/use-entry-tests.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-entry-tests.ts#L230) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 253 | `TQ-QUERY-019` | [hooks/api/principal/use-final-exams.ts:139](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L139) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 254 | `TQ-QUERY-019` | [hooks/api/principal/use-final-exams.ts:159](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L159) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 255 | `TQ-QUERY-019` | [hooks/api/principal/use-final-exams.ts:177](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L177) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 256 | `TQ-QUERY-019` | [hooks/api/principal/use-final-exams.ts:230](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/principal/use-final-exams.ts#L230) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 257 | `TQ-QUERY-019` | [hooks/api/student/use-final-exams.ts:35](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L35) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 258 | `TQ-QUERY-019` | [hooks/api/student/use-final-exams.ts:58](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/student/use-final-exams.ts#L58) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 259 | `TQ-QUERY-019` | [hooks/api/use-account.ts:100](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-account.ts#L100) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 260 | `TQ-QUERY-019` | [hooks/api/use-entity.ts:33](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L33) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 261 | `TQ-QUERY-019` | [hooks/api/use-entity.ts:45](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-entity.ts#L45) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 262 | `TQ-QUERY-019` | [hooks/api/use-lessons.ts:86](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-lessons.ts#L86) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 263 | `TQ-QUERY-019` | [hooks/api/use-materials.ts:160](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-materials.ts#L160) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 264 | `TQ-QUERY-019` | [hooks/api/use-modules.ts:94](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L94) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 265 | `TQ-QUERY-019` | [hooks/api/use-modules.ts:107](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L107) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 266 | `TQ-QUERY-019` | [hooks/api/use-modules.ts:173](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L173) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 267 | `TQ-QUERY-019` | [hooks/api/use-modules.ts:187](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-modules.ts#L187) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 268 | `TQ-QUERY-019` | [hooks/api/use-roles.ts:16](https://github.com/Naviora/naviora-system-fe/blob/1f5f198eb993879305692ec71e6d367a2145229a/hooks/api/use-roles.ts#L16) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.4 | 0 | 205 | 8 | 1,952 |
| `zod` | 4.1.12 | 0 | 753 | 0 | 2 |
| `@tanstack/react-query` | 5.90.5 | 0 | 253 | 222 | 0 |
| `react` | 19.1.0 | 0 | 343 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 9 | 36 | 0 |
| `react-hook-form` | 7.65.0 | 0 | 40 | 2 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 19 |
| `axios` | 1.13.1 | 0 | 4 | 0 | 3 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.16 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,607** | **268** | **1,976** |

<details>
<summary>Results by rule (73 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 7 | 30 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 2 | 5 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 893 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 33 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 893 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 42 | 0 | 30 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 15 | 0 | 21 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 21 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 8 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 27 | 5 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 36 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 27 | 0 | 21 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 37 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 34 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 11 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 23 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 77 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 64 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 167 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 8 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 8 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 8 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 8 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 8 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 100 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 18 | 27 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 12 | 33 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 26 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 44 | 56 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 26 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 26 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 26 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 8 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 11 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 134 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 26 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 55 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 529 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@fortawesome/react-fontawesome`, `@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@react-oauth/google`, `@tailwindcss/postcss`, `@tanstack/react-query-devtools`, `@tinymce/tinymce-react`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `framer-motion`, `idb-keyval`, `lucide-react`, `next-themes`, `prettier`, `react-day-picker`, `react-hotkeys-hook`, `react-icons`, `recharts`, `shadcn`, `socket.io-client`, `sonner`, `tailwind-merge`, `tinymce`, `tw-animate-css`, `typescript`, `vaul`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Naviora/naviora-system-fe.git
cd naviora-system-fe
git checkout 1f5f198eb993879305692ec71e6d367a2145229a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
