# Hardik180704/Riven-LMS

The scan reported no problems. 174 of the 2,042 checks stayed open.

| | |
|---|---|
| Project | [Hardik180704/Riven-LMS](https://github.com/Hardik180704/Riven-LMS) |
| Commit | [`6bc9db8`](https://github.com/Hardik180704/Riven-LMS/tree/6bc9db8be13df59b1966f3cf48bb3593e2440434) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 207 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,042 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 776 | The code follows the rule |
| Open | 174 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,092 | The rule does not concern this place or the installed version |
| **Total** | **2,042** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Hardik180704__Riven-LMS.csv](Hardik180704__Riven-LMS.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 99 | Another function builds it. |
| A value cannot be read with certainty | 70 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **174** | |

<details>
<summary>All 174 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [src/app/api/activities/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/activities/route.ts#L4) | Unresolved result flow for GET |
| 2 | `NEXT-HANDLER-001` | [src/app/api/admin/teacher-applications/\[id\]/approve/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/admin/teacher-applications/%5Bid%5D/approve/route.ts#L5) | Unresolved result flow for POST |
| 3 | `NEXT-HANDLER-001` | [src/app/api/admin/teacher-applications/\[id\]/reject/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/admin/teacher-applications/%5Bid%5D/reject/route.ts#L5) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [src/app/api/admin/teacher-applications/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/admin/teacher-applications/route.ts#L4) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [src/app/api/assignments/submit-file/route.ts:10](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/assignments/submit-file/route.ts#L10) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [src/app/api/assignments/submit-file/route.ts:176](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/assignments/submit-file/route.ts#L176) | Unresolved result flow for DELETE |
| 7 | `NEXT-HANDLER-001` | [src/app/api/assignments/upload-file/route.ts:10](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/assignments/upload-file/route.ts#L10) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [src/app/api/assignments/upload-file/route.ts:103](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/assignments/upload-file/route.ts#L103) | Unresolved result flow for DELETE |
| 9 | `NEXT-HANDLER-001` | [src/app/api/auth/signup/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/auth/signup/route.ts#L5) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [src/app/api/calendar/create/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/calendar/create/route.ts#L4) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [src/app/api/contact/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/contact/route.ts#L4) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [src/app/api/courses/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/courses/route.ts#L5) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [src/app/api/courses/route.ts:98](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/courses/route.ts#L98) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [src/app/api/debug-data/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/debug-data/route.ts#L5) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [src/app/api/debug-enrollments/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/debug-enrollments/route.ts#L5) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [src/app/api/debug-env/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/debug-env/route.ts#L4) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [src/app/api/debug-invitations/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/debug-invitations/route.ts#L5) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [src/app/api/debug-invitations/route.ts:87](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/debug-invitations/route.ts#L87) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [src/app/api/debug-messaging/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/debug-messaging/route.ts#L4) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [src/app/api/enrollment-codes/\[id\]/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollment-codes/%5Bid%5D/route.ts#L5) | Unresolved result flow for PATCH |
| 21 | `NEXT-HANDLER-001` | [src/app/api/enrollment-codes/\[id\]/route.ts:100](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollment-codes/%5Bid%5D/route.ts#L100) | Unresolved result flow for DELETE |
| 22 | `NEXT-HANDLER-001` | [src/app/api/enrollment-codes/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollment-codes/route.ts#L5) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [src/app/api/enrollment-codes/route.ts:78](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollment-codes/route.ts#L78) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [src/app/api/enrollment-codes/use-enhanced/route.ts:8](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollment-codes/use-enhanced/route.ts#L8) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [src/app/api/enrollment-codes/use-enhanced/route.ts:102](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollment-codes/use-enhanced/route.ts#L102) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [src/app/api/enrollment-codes/use-simple/route.ts:8](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollment-codes/use-simple/route.ts#L8) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [src/app/api/enrollment-codes/use-simple/route.ts:89](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollment-codes/use-simple/route.ts#L89) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [src/app/api/enrollment-codes/use/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollment-codes/use/route.ts#L5) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [src/app/api/enrollment-codes/use/route.ts:77](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollment-codes/use/route.ts#L77) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [src/app/api/enrollments-simple/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollments-simple/route.ts#L5) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [src/app/api/enrollments/\[id\]/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollments/%5Bid%5D/route.ts#L5) | Unresolved result flow for PATCH |
| 32 | `NEXT-HANDLER-001` | [src/app/api/enrollments/\[id\]/route.ts:109](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollments/%5Bid%5D/route.ts#L109) | Unresolved result flow for DELETE |
| 33 | `NEXT-HANDLER-001` | [src/app/api/enrollments/bulk/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollments/bulk/route.ts#L5) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [src/app/api/enrollments/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/enrollments/route.ts#L5) | Unresolved result flow for GET |
| 35 | `NEXT-HANDLER-001` | [src/app/api/ensure-default-school/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/ensure-default-school/route.ts#L4) | Unresolved result flow for POST |
| 36 | `NEXT-HANDLER-001` | [src/app/api/exams/upload-file/route.ts:10](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/exams/upload-file/route.ts#L10) | Unresolved result flow for POST |
| 37 | `NEXT-HANDLER-001` | [src/app/api/exams/upload-file/route.ts:152](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/exams/upload-file/route.ts#L152) | Unresolved result flow for DELETE |
| 38 | `NEXT-HANDLER-001` | [src/app/api/exams/upload-question-file/route.ts:11](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/exams/upload-question-file/route.ts#L11) | Unresolved result flow for POST |
| 39 | `NEXT-HANDLER-001` | [src/app/api/exams/upload-question-file/route.ts:188](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/exams/upload-question-file/route.ts#L188) | Unresolved result flow for DELETE |
| 40 | `NEXT-HANDLER-001` | [src/app/api/fix-user-school/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/fix-user-school/route.ts#L4) | Unresolved result flow for POST |
| 41 | `NEXT-HANDLER-001` | [src/app/api/invitations-simple/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/invitations-simple/route.ts#L5) | Unresolved result flow for GET |
| 42 | `NEXT-HANDLER-001` | [src/app/api/invitations-simple/route.ts:168](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/invitations-simple/route.ts#L168) | Unresolved result flow for POST |
| 43 | `NEXT-HANDLER-001` | [src/app/api/invitations/\[id\]/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/invitations/%5Bid%5D/route.ts#L5) | Unresolved result flow for PATCH |
| 44 | `NEXT-HANDLER-001` | [src/app/api/invitations/\[id\]/route.ts:73](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/invitations/%5Bid%5D/route.ts#L73) | Unresolved result flow for DELETE |
| 45 | `NEXT-HANDLER-001` | [src/app/api/invitations/route.ts:6](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/invitations/route.ts#L6) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [src/app/api/invitations/route.ts:167](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/invitations/route.ts#L167) | Unresolved result flow for POST |
| 47 | `NEXT-HANDLER-001` | [src/app/api/invitations/teachers/route.ts:6](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/invitations/teachers/route.ts#L6) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [src/app/api/invitations/teachers/route.ts:190](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/invitations/teachers/route.ts#L190) | Unresolved result flow for GET |
| 49 | `NEXT-HANDLER-001` | [src/app/api/invitations/validate/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/invitations/validate/route.ts#L5) | Unresolved result flow for GET |
| 50 | `NEXT-HANDLER-001` | [src/app/api/invitations/validate/route.ts:52](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/invitations/validate/route.ts#L52) | Unresolved result flow for POST |
| 51 | `NEXT-HANDLER-001` | [src/app/api/profile/fetch/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/profile/fetch/route.ts#L4) | Unresolved result flow for POST |
| 52 | `NEXT-HANDLER-001` | [src/app/api/quiz-submissions/\[id\]/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/quiz-submissions/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 53 | `NEXT-HANDLER-001` | [src/app/api/quiz-submissions/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/quiz-submissions/route.ts#L5) | Unresolved result flow for POST |
| 54 | `NEXT-HANDLER-001` | [src/app/api/quiz-submissions/route.ts:143](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/quiz-submissions/route.ts#L143) | Unresolved result flow for GET |
| 55 | `NEXT-HANDLER-001` | [src/app/api/quizzes/\[id\]/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/quizzes/%5Bid%5D/route.ts#L5) | Unresolved result flow for DELETE |
| 56 | `NEXT-HANDLER-001` | [src/app/api/quizzes/\[id\]/route.ts:83](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/quizzes/%5Bid%5D/route.ts#L83) | Unresolved result flow for GET |
| 57 | `NEXT-HANDLER-001` | [src/app/api/quizzes/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/quizzes/route.ts#L5) | Unresolved result flow for GET |
| 58 | `NEXT-HANDLER-001` | [src/app/api/quizzes/route.ts:67](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/quizzes/route.ts#L67) | Unresolved result flow for POST |
| 59 | `NEXT-HANDLER-001` | [src/app/api/schools/\[id\]/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/schools/%5Bid%5D/route.ts#L4) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [src/app/api/schools/\[id\]/route.ts:50](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/schools/%5Bid%5D/route.ts#L50) | Unresolved result flow for PUT |
| 61 | `NEXT-HANDLER-001` | [src/app/api/schools/\[id\]/route.ts:112](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/schools/%5Bid%5D/route.ts#L112) | Unresolved result flow for DELETE |
| 62 | `NEXT-HANDLER-001` | [src/app/api/schools/info/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/schools/info/route.ts#L4) | Unresolved result flow for GET |
| 63 | `NEXT-HANDLER-001` | [src/app/api/schools/public/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/schools/public/route.ts#L4) | Unresolved result flow for POST |
| 64 | `NEXT-HANDLER-001` | [src/app/api/schools/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/schools/route.ts#L5) | Unresolved result flow for GET |
| 65 | `NEXT-HANDLER-001` | [src/app/api/schools/validate-code/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/schools/validate-code/route.ts#L5) | Unresolved result flow for POST |
| 66 | `NEXT-HANDLER-001` | [src/app/api/setup-invitation-table/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup-invitation-table/route.ts#L5) | Unresolved result flow for POST |
| 67 | `NEXT-HANDLER-001` | [src/app/api/setup-invitation-table/route.ts:80](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup-invitation-table/route.ts#L80) | Unresolved result flow for GET |
| 68 | `NEXT-HANDLER-001` | [src/app/api/setup/profile/bypass-rls/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/bypass-rls/route.ts#L4) | Unresolved result flow for POST |
| 69 | `NEXT-HANDLER-001` | [src/app/api/setup/profile/check/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/check/route.ts#L4) | Unresolved result flow for POST |
| 70 | `NEXT-HANDLER-001` | [src/app/api/setup/profile/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/route.ts#L4) | Unresolved result flow for POST |
| 71 | `NEXT-HANDLER-001` | [src/app/api/setup/profile/service-role/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/service-role/route.ts#L4) | Unresolved result flow for POST |
| 72 | `NEXT-HANDLER-001` | [src/app/api/setup/profile/simple/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/simple/route.ts#L4) | Unresolved result flow for POST |
| 73 | `NEXT-HANDLER-001` | [src/app/api/setup/schools/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/schools/route.ts#L4) | Unresolved result flow for GET |
| 74 | `NEXT-HANDLER-001` | [src/app/api/setup/schools/route.ts:62](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/schools/route.ts#L62) | Unresolved result flow for POST |
| 75 | `NEXT-HANDLER-001` | [src/app/api/socket/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/socket/route.ts#L4) | Unresolved result for GET |
| 76 | `NEXT-HANDLER-001` | [src/app/api/socket/route.ts:8](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/socket/route.ts#L8) | Unresolved result for POST |
| 77 | `NEXT-HANDLER-001` | [src/app/api/students-simple/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/students-simple/route.ts#L5) | Unresolved result flow for GET |
| 78 | `NEXT-HANDLER-001` | [src/app/api/students/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/students/route.ts#L5) | Unresolved result flow for GET |
| 79 | `NEXT-HANDLER-001` | [src/app/api/teachers/application-status/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/teachers/application-status/route.ts#L4) | Unresolved result flow for GET |
| 80 | `NEXT-HANDLER-001` | [src/app/api/teachers/apply/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/teachers/apply/route.ts#L5) | Unresolved result flow for POST |
| 81 | `NEXT-HANDLER-001` | [src/app/api/teachers/join/complete/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/teachers/join/complete/route.ts#L4) | Unresolved result flow for POST |
| 82 | `NEXT-HANDLER-001` | [src/app/api/teachers/join/validate/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/teachers/join/validate/route.ts#L4) | Unresolved result flow for GET |
| 83 | `NEXT-HANDLER-001` | [src/app/api/test-calendar/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-calendar/route.ts#L4) | Unresolved result flow for GET |
| 84 | `NEXT-HANDLER-001` | [src/app/api/test-calendar/route.ts:98](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-calendar/route.ts#L98) | Unresolved result flow for POST |
| 85 | `NEXT-HANDLER-001` | [src/app/api/test-course-creation/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-course-creation/route.ts#L4) | Unresolved result flow for POST |
| 86 | `NEXT-HANDLER-001` | [src/app/api/test-courses/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-courses/route.ts#L4) | Unresolved result flow for GET |
| 87 | `NEXT-HANDLER-001` | [src/app/api/test-courses/route.ts:79](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-courses/route.ts#L79) | Unresolved result flow for POST |
| 88 | `NEXT-HANDLER-001` | [src/app/api/test-email/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-email/route.ts#L4) | Unresolved result flow for GET |
| 89 | `NEXT-HANDLER-001` | [src/app/api/test-email/route.ts:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-email/route.ts#L31) | Unresolved result flow for POST |
| 90 | `NEXT-HANDLER-001` | [src/app/api/test-enrollment-tables/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-enrollment-tables/route.ts#L5) | Unresolved result flow for GET |
| 91 | `NEXT-HANDLER-001` | [src/app/api/test-enrollment-update/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-enrollment-update/route.ts#L4) | Unresolved result flow for POST |
| 92 | `NEXT-HANDLER-001` | [src/app/api/test-enrollments/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-enrollments/route.ts#L5) | Unresolved result flow for GET |
| 93 | `NEXT-HANDLER-001` | [src/app/api/test-invitation-table/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-invitation-table/route.ts#L5) | Unresolved result flow for GET |
| 94 | `NEXT-HANDLER-001` | [src/app/api/test-invitation-table/route.ts:45](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-invitation-table/route.ts#L45) | Unresolved result flow for POST |
| 95 | `NEXT-HANDLER-001` | [src/app/api/test-simple-enrollment/route.ts:5](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-simple-enrollment/route.ts#L5) | Unresolved result flow for POST |
| 96 | `NEXT-HANDLER-001` | [src/app/api/test-socket/route.ts:3](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-socket/route.ts#L3) | Unresolved result flow for GET |
| 97 | `NEXT-HANDLER-001` | [src/app/api/test/route.ts:3](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test/route.ts#L3) | Unresolved result flow for GET |
| 98 | `NEXT-HANDLER-001` | [src/app/api/users/assign-school/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/users/assign-school/route.ts#L4) | Unresolved result flow for POST |
| 99 | `NEXT-HANDLER-001` | [src/app/auth/callback/route.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/auth/callback/route.ts#L4) | Unresolved result flow for GET |
| 100 | `NEXT-LINK-001` | [src/components/navigation.tsx:184](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/components/navigation.tsx#L184) | Cannot verify next/link#default href, as |
| 101 | `RHF-001` | [src/components/ui/form.tsx:40](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 102 | `RHF-010` | [src/components/ui/form.tsx:40](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 103 | `SOCKETIO-002` | [server.js:132](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/server.js#L132) | A condition decides whether socket.io#Server runs |
| 104 | `SOCKETIO-002` | [server.js:148](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/server.js#L148) | A condition decides whether socket.io#Server runs |
| 105 | `SOCKETIO-002` | [server.js:215](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/server.js#L215) | A condition decides whether socket.io#Server runs |
| 106 | `SOCKETIO-002` | [server.js:235](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/server.js#L235) | A condition decides whether socket.io#Server runs |
| 107 | `SOCKETIO-002` | [server.js:291](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/server.js#L291) | A condition decides whether socket.io#Server runs |
| 108 | `SOCKETIO-004` | [server.js:87](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/server.js#L87) | Unresolved argument of socket.io#Server |
| 109 | `SUPABASE-002` | [check-specific-users.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/check-specific-users.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 110 | `SUPABASE-002` | [check-supabase-email-config.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/check-supabase-email-config.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 111 | `SUPABASE-002` | [fix-email-confirmation-error.js:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/fix-email-confirmation-error.js#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 112 | `SUPABASE-002` | [fix-email-rate-limit.js:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/fix-email-rate-limit.js#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 113 | `SUPABASE-002` | [fix-missing-profile.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/fix-missing-profile.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 114 | `SUPABASE-002` | [fix-unconfirmed-users.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/fix-unconfirmed-users.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 115 | `SUPABASE-002` | [fix-user-without-school.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/fix-user-without-school.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 116 | `SUPABASE-002` | [server.js:56](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/server.js#L56) | Unresolved argument of @supabase/supabase-js#createClient |
| 117 | `SUPABASE-002` | [src/app/api/admin/teacher-applications/\[id\]/approve/route.ts:11](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/admin/teacher-applications/%5Bid%5D/approve/route.ts#L11) | Unresolved argument of @supabase/supabase-js#createClient |
| 118 | `SUPABASE-002` | [src/app/api/admin/teacher-applications/\[id\]/reject/route.ts:11](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/admin/teacher-applications/%5Bid%5D/reject/route.ts#L11) | Unresolved argument of @supabase/supabase-js#createClient |
| 119 | `SUPABASE-002` | [src/app/api/calendar/create/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/calendar/create/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 120 | `SUPABASE-002` | [src/app/api/fix-user-school/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/fix-user-school/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 121 | `SUPABASE-002` | [src/app/api/profile/fetch/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/profile/fetch/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 122 | `SUPABASE-002` | [src/app/api/schools/public/route.ts:18](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/schools/public/route.ts#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 123 | `SUPABASE-002` | [src/app/api/schools/validate-code/route.ts:8](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/schools/validate-code/route.ts#L8) | Unresolved argument of @supabase/supabase-js#createClient |
| 124 | `SUPABASE-002` | [src/app/api/setup/profile/bypass-rls/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/bypass-rls/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 125 | `SUPABASE-002` | [src/app/api/setup/profile/check/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/check/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 126 | `SUPABASE-002` | [src/app/api/setup/profile/service-role/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/service-role/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 127 | `SUPABASE-002` | [src/app/api/setup/profile/simple/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/simple/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 128 | `SUPABASE-002` | [src/app/api/teachers/apply/route.ts:8](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/teachers/apply/route.ts#L8) | Unresolved argument of @supabase/supabase-js#createClient |
| 129 | `SUPABASE-002` | [src/app/api/test-calendar/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-calendar/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 130 | `SUPABASE-002` | [src/app/api/test-calendar/route.ts:110](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-calendar/route.ts#L110) | Unresolved argument of @supabase/supabase-js#createClient |
| 131 | `SUPABASE-002` | [src/app/api/test-courses/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-courses/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 132 | `SUPABASE-002` | [src/app/api/test-courses/route.ts:91](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-courses/route.ts#L91) | Unresolved argument of @supabase/supabase-js#createClient |
| 133 | `SUPABASE-002` | [src/lib/supabase/service.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/lib/supabase/service.ts#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 134 | `SUPABASE-002` | [test-admin-no-email.js:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-admin-no-email.js#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 135 | `SUPABASE-002` | [test-admin-service-role.js:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-admin-service-role.js#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 136 | `SUPABASE-002` | [test-admin-signup.js:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-admin-signup.js#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 137 | `SUPABASE-002` | [test-api-direct.js:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-api-direct.js#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 138 | `SUPABASE-002` | [test-login-process.js:33](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-login-process.js#L33) | Unresolved argument of @supabase/supabase-js#createClient |
| 139 | `SUPABASE-002` | [test-login-process.js:35](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-login-process.js#L35) | Unresolved argument of @supabase/supabase-js#createClient |
| 140 | `SUPABASE-002` | [test-school-invitations.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-school-invitations.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 141 | `SUPABASE-002` | [test-supabase-email.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-supabase-email.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 142 | `SUPABASE-003` | [check-specific-users.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/check-specific-users.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 143 | `SUPABASE-003` | [check-supabase-email-config.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/check-supabase-email-config.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 144 | `SUPABASE-003` | [fix-email-confirmation-error.js:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/fix-email-confirmation-error.js#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 145 | `SUPABASE-003` | [fix-email-rate-limit.js:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/fix-email-rate-limit.js#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 146 | `SUPABASE-003` | [fix-missing-profile.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/fix-missing-profile.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 147 | `SUPABASE-003` | [fix-unconfirmed-users.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/fix-unconfirmed-users.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 148 | `SUPABASE-003` | [fix-user-without-school.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/fix-user-without-school.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 149 | `SUPABASE-003` | [server.js:56](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/server.js#L56) | Unresolved argument of @supabase/supabase-js#createClient |
| 150 | `SUPABASE-003` | [src/app/api/admin/teacher-applications/\[id\]/approve/route.ts:11](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/admin/teacher-applications/%5Bid%5D/approve/route.ts#L11) | Unresolved argument of @supabase/supabase-js#createClient |
| 151 | `SUPABASE-003` | [src/app/api/admin/teacher-applications/\[id\]/reject/route.ts:11](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/admin/teacher-applications/%5Bid%5D/reject/route.ts#L11) | Unresolved argument of @supabase/supabase-js#createClient |
| 152 | `SUPABASE-003` | [src/app/api/calendar/create/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/calendar/create/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 153 | `SUPABASE-003` | [src/app/api/fix-user-school/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/fix-user-school/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 154 | `SUPABASE-003` | [src/app/api/profile/fetch/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/profile/fetch/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 155 | `SUPABASE-003` | [src/app/api/schools/public/route.ts:18](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/schools/public/route.ts#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 156 | `SUPABASE-003` | [src/app/api/schools/validate-code/route.ts:8](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/schools/validate-code/route.ts#L8) | Unresolved argument of @supabase/supabase-js#createClient |
| 157 | `SUPABASE-003` | [src/app/api/setup/profile/bypass-rls/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/bypass-rls/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 158 | `SUPABASE-003` | [src/app/api/setup/profile/check/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/check/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 159 | `SUPABASE-003` | [src/app/api/setup/profile/service-role/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/service-role/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 160 | `SUPABASE-003` | [src/app/api/setup/profile/simple/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/setup/profile/simple/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 161 | `SUPABASE-003` | [src/app/api/teachers/apply/route.ts:8](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/teachers/apply/route.ts#L8) | Unresolved argument of @supabase/supabase-js#createClient |
| 162 | `SUPABASE-003` | [src/app/api/test-calendar/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-calendar/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 163 | `SUPABASE-003` | [src/app/api/test-calendar/route.ts:110](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-calendar/route.ts#L110) | Unresolved argument of @supabase/supabase-js#createClient |
| 164 | `SUPABASE-003` | [src/app/api/test-courses/route.ts:16](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-courses/route.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 165 | `SUPABASE-003` | [src/app/api/test-courses/route.ts:91](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/app/api/test-courses/route.ts#L91) | Unresolved argument of @supabase/supabase-js#createClient |
| 166 | `SUPABASE-003` | [src/lib/supabase/service.ts:4](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/src/lib/supabase/service.ts#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 167 | `SUPABASE-003` | [test-admin-no-email.js:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-admin-no-email.js#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 168 | `SUPABASE-003` | [test-admin-service-role.js:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-admin-service-role.js#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 169 | `SUPABASE-003` | [test-admin-signup.js:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-admin-signup.js#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 170 | `SUPABASE-003` | [test-api-direct.js:31](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-api-direct.js#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 171 | `SUPABASE-003` | [test-login-process.js:33](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-login-process.js#L33) | Unresolved argument of @supabase/supabase-js#createClient |
| 172 | `SUPABASE-003` | [test-login-process.js:35](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-login-process.js#L35) | Unresolved argument of @supabase/supabase-js#createClient |
| 173 | `SUPABASE-003` | [test-school-invitations.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-school-invitations.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 174 | `SUPABASE-003` | [test-supabase-email.js:32](https://github.com/Hardik180704/Riven-LMS/blob/6bc9db8be13df59b1966f3cf48bb3593e2440434/test-supabase-email.js#L32) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.4.7 | 0 | 479 | 100 | 1,081 |
| `react` | 19.1.0 | 0 | 254 | 0 | 0 |
| `@supabase/supabase-js` | 2.55.0 | 0 | 33 | 66 | 0 |
| `socket.io` | 4.8.1 | 0 | 9 | 6 | 0 |
| `nodemailer` | 7.0.6 | 0 | 0 | 0 | 11 |
| `react-hook-form` | 7.62.0 | 0 | 0 | 2 | 0 |
| `date-fns` | 4.1.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.12 | 0 | 0 | 0 | 0 |
| `zod` | 4.0.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **776** | **174** | **1,092** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 303 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 114 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 303 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 84 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 0 | 42 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 35 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 99 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 2 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 20 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 99 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 115 | 1 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 45 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 79 | 0 | 42 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 99 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 115 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 44 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 36 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 68 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 140 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 8 | 5 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 33 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 33 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 33 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `nodemailer` 7.0.6 (rules cover 10.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@supabase/auth-helpers-nextjs`, `@supabase/ssr`, `@tailwindcss/postcss`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-big-calendar`, `@types/react-dom`, `@types/socket.io`, `aws-sdk`, `class-variance-authority`, `clsx`, `concurrently`, `dotenv`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `framer-motion`, `lucide-react`, `moment`, `react-big-calendar`, `react-day-picker`, `recharts`, `socket.io-client`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Hardik180704/Riven-LMS.git
cd Riven-LMS
git checkout 6bc9db8be13df59b1966f3cf48bb3593e2440434
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
