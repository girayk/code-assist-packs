# AladdinBiyabangerd/aI-Interviewer

The scan reported no problems. 62 of the 654 checks stayed open.

| | |
|---|---|
| Project | [AladdinBiyabangerd/aI-Interviewer](https://github.com/AladdinBiyabangerd/aI-Interviewer) |
| Commit | [`a62d2f6`](https://github.com/AladdinBiyabangerd/aI-Interviewer/tree/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 70 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 654 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 135 | The code follows the rule |
| Open | 62 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 457 | The rule does not concern this place or the installed version |
| **Total** | **654** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AladdinBiyabangerd__aI-Interviewer.csv](AladdinBiyabangerd__aI-Interviewer.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 26 | Another function builds it. |
| The call cannot be followed | 26 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 2 | For example, a function builds the configuration. |
| **Total** | **62** | |

<details>
<summary>All 62 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-EXPORT-001` | [frontend/next.config.ts:1](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/next.config.ts#L1) | Unresolved configuration combination |
| 2 | `NEXT-FETCH-001` | [frontend/app/admin/login/page.tsx:1](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/admin/login/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [frontend/app/admin/page.tsx:1](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-HANDLER-001` | [frontend/app/api/admin/questions/generate/route.ts:9](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/questions/generate/route.ts#L9) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [frontend/app/api/admin/questions/route.ts:25](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/questions/route.ts#L25) | Unresolved result flow for GET |
| 6 | `NEXT-HANDLER-001` | [frontend/app/api/admin/questions/route.ts:32](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/questions/route.ts#L32) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [frontend/app/api/admin/questions/route.ts:42](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/questions/route.ts#L42) | Unresolved result flow for PATCH |
| 8 | `NEXT-HANDLER-001` | [frontend/app/api/admin/session/route.ts:25](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/session/route.ts#L25) | Unresolved result for GET |
| 9 | `NEXT-HANDLER-001` | [frontend/app/api/admin/session/route.ts:28](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/session/route.ts#L28) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [frontend/app/api/admin/session/route.ts:59](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/session/route.ts#L59) | Unresolved result flow for DELETE |
| 11 | `NEXT-HANDLER-001` | [frontend/app/api/assessments/\[id\]/route.ts:6](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/assessments/%5Bid%5D/route.ts#L6) | Unresolved result for GET |
| 12 | `NEXT-HANDLER-001` | [frontend/app/api/assessments/\[id\]/route.ts:9](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/assessments/%5Bid%5D/route.ts#L9) | Unresolved result for POST |
| 13 | `NEXT-HANDLER-001` | [frontend/app/api/assessments/\[id\]/translations/\[questionId\]/route.ts:16](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/assessments/%5Bid%5D/translations/%5BquestionId%5D/route.ts#L16) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [frontend/app/api/assessments/route.ts:4](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/assessments/route.ts#L4) | Unresolved result for GET |
| 15 | `NEXT-HANDLER-001` | [frontend/app/api/assessments/route.ts:5](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/assessments/route.ts#L5) | Unresolved result for POST |
| 16 | `NEXT-HANDLER-001` | [frontend/app/api/auth/callback/route.ts:53](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/auth/callback/route.ts#L53) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [frontend/app/api/auth/login/route.ts:11](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/auth/login/route.ts#L11) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [frontend/app/api/auth/logout/route.ts:10](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/auth/logout/route.ts#L10) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [frontend/app/api/auth/me/route.ts:18](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/auth/me/route.ts#L18) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [frontend/app/api/cv/upload/route.ts:32](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/cv/upload/route.ts#L32) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [frontend/app/api/health/route.ts:13](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/health/route.ts#L13) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [frontend/app/api/interview-preparations/analyze/\[jobId\]/route.ts:14](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/interview-preparations/analyze/%5BjobId%5D/route.ts#L14) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [frontend/app/api/interview-preparations/analyze/route.ts:86](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/interview-preparations/analyze/route.ts#L86) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [frontend/app/api/interview-preparations/recent/route.ts:11](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/interview-preparations/recent/route.ts#L11) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [frontend/app/api/maintenance/retention/route.ts:11](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/maintenance/retention/route.ts#L11) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [frontend/app/api/practice-sessions/\[sessionId\]/answers/route.ts:28](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/practice-sessions/%5BsessionId%5D/answers/route.ts#L28) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [frontend/app/api/practice-sessions/\[sessionId\]/complete/route.ts:20](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/practice-sessions/%5BsessionId%5D/complete/route.ts#L20) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [frontend/app/api/practice-sessions/route.ts:45](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/practice-sessions/route.ts#L45) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [frontend/app/api/webhooks/openai/route.ts:9](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/webhooks/openai/route.ts#L9) | Unresolved result flow for POST |
| 30 | `NEXT-ISR-001` | [frontend/app/api/admin/questions/generate/route.ts:9](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/questions/generate/route.ts#L9) | Unsupported invocation path |
| 31 | `NEXT-ISR-001` | [frontend/app/api/admin/questions/route.ts:25](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/questions/route.ts#L25) | Unsupported invocation path |
| 32 | `NEXT-ISR-001` | [frontend/app/api/admin/questions/route.ts:32](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/questions/route.ts#L32) | Unsupported invocation path |
| 33 | `NEXT-ISR-001` | [frontend/app/api/admin/questions/route.ts:42](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/questions/route.ts#L42) | Unsupported invocation path |
| 34 | `NEXT-ISR-001` | [frontend/app/api/admin/session/route.ts:24](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/session/route.ts#L24) | Unresolved invocation target |
| 35 | `NEXT-ISR-001` | [frontend/app/api/admin/session/route.ts:28](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/session/route.ts#L28) | Unresolved invocation target |
| 36 | `NEXT-ISR-001` | [frontend/app/api/admin/session/route.ts:59](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/admin/session/route.ts#L59) | Unresolved invocation target |
| 37 | `NEXT-ISR-001` | [frontend/app/api/assessments/\[id\]/route.ts:5](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/assessments/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 38 | `NEXT-ISR-001` | [frontend/app/api/assessments/\[id\]/route.ts:8](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/assessments/%5Bid%5D/route.ts#L8) | Unsupported invocation path |
| 39 | `NEXT-ISR-001` | [frontend/app/api/assessments/\[id\]/translations/\[questionId\]/route.ts:16](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/assessments/%5Bid%5D/translations/%5BquestionId%5D/route.ts#L16) | Unsupported invocation path |
| 40 | `NEXT-ISR-001` | [frontend/app/api/assessments/route.ts:4](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/assessments/route.ts#L4) | Unsupported invocation path |
| 41 | `NEXT-ISR-001` | [frontend/app/api/assessments/route.ts:5](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/assessments/route.ts#L5) | Unsupported invocation path |
| 42 | `NEXT-ISR-001` | [frontend/app/api/auth/callback/route.ts:53](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/auth/callback/route.ts#L53) | Unresolved invocation target |
| 43 | `NEXT-ISR-001` | [frontend/app/api/auth/login/route.ts:11](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/auth/login/route.ts#L11) | Unresolved invocation target |
| 44 | `NEXT-ISR-001` | [frontend/app/api/auth/logout/route.ts:10](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/auth/logout/route.ts#L10) | Unresolved invocation target |
| 45 | `NEXT-ISR-001` | [frontend/app/api/auth/me/route.ts:18](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/auth/me/route.ts#L18) | Unresolved invocation target |
| 46 | `NEXT-ISR-001` | [frontend/app/api/cv/upload/route.ts:32](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/cv/upload/route.ts#L32) | Unsupported invocation path |
| 47 | `NEXT-ISR-001` | [frontend/app/api/health/route.ts:13](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/health/route.ts#L13) | Unresolved invocation target |
| 48 | `NEXT-ISR-001` | [frontend/app/api/interview-preparations/analyze/\[jobId\]/route.ts:14](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/interview-preparations/analyze/%5BjobId%5D/route.ts#L14) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [frontend/app/api/interview-preparations/analyze/route.ts:86](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/interview-preparations/analyze/route.ts#L86) | Unresolved invocation target |
| 50 | `NEXT-ISR-001` | [frontend/app/api/interview-preparations/recent/route.ts:11](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/interview-preparations/recent/route.ts#L11) | Unresolved invocation target |
| 51 | `NEXT-ISR-001` | [frontend/app/api/maintenance/retention/route.ts:11](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/maintenance/retention/route.ts#L11) | Unresolved invocation target |
| 52 | `NEXT-ISR-001` | [frontend/app/api/practice-sessions/\[sessionId\]/answers/route.ts:28](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/practice-sessions/%5BsessionId%5D/answers/route.ts#L28) | Unresolved invocation target |
| 53 | `NEXT-ISR-001` | [frontend/app/api/practice-sessions/\[sessionId\]/complete/route.ts:20](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/practice-sessions/%5BsessionId%5D/complete/route.ts#L20) | Unresolved invocation target |
| 54 | `NEXT-ISR-001` | [frontend/app/api/practice-sessions/route.ts:45](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/practice-sessions/route.ts#L45) | Unsupported invocation path |
| 55 | `NEXT-ISR-001` | [frontend/app/api/webhooks/openai/route.ts:9](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/api/webhooks/openai/route.ts#L9) | Unsupported invocation path |
| 56 | `NEXT-LOCALE-001` | [frontend/next.config.ts:1](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/next.config.ts#L1) | Unresolved configuration combination |
| 57 | `NEXT-RSC-001` | [frontend/app/admin/login/page.tsx:1](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/admin/login/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-RSC-001` | [frontend/app/admin/page.tsx:1](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 59 | `OPENAI-002` | [frontend/lib/server/assessment-translation.ts:54](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/lib/server/assessment-translation.ts#L54) | Unresolved argument of openai#default |
| 60 | `OPENAI-002` | [frontend/lib/server/interview-ai.ts:118](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/lib/server/interview-ai.ts#L118) | Unresolved argument of openai#default |
| 61 | `OPENAI-003` | [frontend/lib/server/assessment-translation.ts:54](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/lib/server/assessment-translation.ts#L54) | Cannot verify openai#default httpAgent |
| 62 | `OPENAI-003` | [frontend/lib/server/interview-ai.ts:118](https://github.com/AladdinBiyabangerd/aI-Interviewer/blob/a62d2f683cc1875b7840da2d4a55c63e1db7c8f0/frontend/lib/server/interview-ai.ts#L118) | Cannot verify openai#default httpAgent |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.4 | 0 | 94 | 58 | 456 |
| `react` | 19.2.8 | 0 | 29 | 0 | 0 |
| `jose` | 6.2.12 | 0 | 9 | 0 | 0 |
| `openai` | 7.9.0 | 0 | 3 | 4 | 1 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **135** | **62** | **457** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 1 | 0 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 2 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 190 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 24 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 190 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 2 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 4 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 26 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 26 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 5 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 6 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 44 | 2 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 26 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 26 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 5 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 2 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 2 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 12 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 15 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/blob`, `eslint`, `eslint-config-next`, `postgres`, `server-only`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AladdinBiyabangerd/aI-Interviewer.git
cd aI-Interviewer
git checkout a62d2f683cc1875b7840da2d4a55c63e1db7c8f0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
