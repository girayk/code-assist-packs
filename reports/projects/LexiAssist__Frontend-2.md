# LexiAssist/Frontend-2

The scan reported no problems. 119 of the 2,598 checks stayed open.

| | |
|---|---|
| Project | [LexiAssist/Frontend-2](https://github.com/LexiAssist/Frontend-2) |
| Commit | [`39c28bd`](https://github.com/LexiAssist/Frontend-2/tree/39c28bde837fe967e83eee649ee9325df595d9ab) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 202 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,598 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 841 | The code follows the rule |
| Open | 119 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,638 | The rule does not concern this place or the installed version |
| **Total** | **2,598** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [LexiAssist__Frontend-2.csv](LexiAssist__Frontend-2.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 37 | Another function builds it. |
| The call cannot be followed | 37 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 29 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 14 | It depends on a condition that the source does not settle. |
| A configuration value cannot be read | 2 | For example, a function builds the configuration. |
| **Total** | **119** | |

<details>
<summary>All 119 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/components/illustrations/BookLoverCuate.tsx:279](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/illustrations/BookLoverCuate.tsx#L279) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [src/components/illustrations/ReadingALetterRafiki.tsx:219](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/illustrations/ReadingALetterRafiki.tsx#L219) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [src/components/illustrations/StudyBuddy.tsx:3](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/illustrations/StudyBuddy.tsx#L3) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [src/components/illustrations/WritingAssistant.tsx:3](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/illustrations/WritingAssistant.tsx#L3) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/components/illustrations/svg-paths-book.ts:1](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/illustrations/svg-paths-book.ts#L1) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/components/illustrations/svg-paths-reading.ts:1](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/illustrations/svg-paths-reading.ts#L1) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [src/lib/db.ts:18](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/lib/db.ts#L18) | Conditional module reachability |
| 8 | `NEXT-CACHE-001` | [src/components/illustrations/BookLoverCuate.tsx:279](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/illustrations/BookLoverCuate.tsx#L279) | Conditional module reachability |
| 9 | `NEXT-CACHE-001` | [src/components/illustrations/ReadingALetterRafiki.tsx:219](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/illustrations/ReadingALetterRafiki.tsx#L219) | Conditional module reachability |
| 10 | `NEXT-CACHE-001` | [src/components/illustrations/StudyBuddy.tsx:3](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/illustrations/StudyBuddy.tsx#L3) | Conditional module reachability |
| 11 | `NEXT-CACHE-001` | [src/components/illustrations/WritingAssistant.tsx:3](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/illustrations/WritingAssistant.tsx#L3) | Conditional module reachability |
| 12 | `NEXT-CACHE-001` | [src/components/illustrations/svg-paths-book.ts:1](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/illustrations/svg-paths-book.ts#L1) | Conditional module reachability |
| 13 | `NEXT-CACHE-001` | [src/components/illustrations/svg-paths-reading.ts:1](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/illustrations/svg-paths-reading.ts#L1) | Conditional module reachability |
| 14 | `NEXT-CACHE-001` | [src/lib/db.ts:18](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/lib/db.ts#L18) | Conditional module reachability |
| 15 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/next.config.ts#L1) | Unresolved configuration combination |
| 16 | `NEXT-HANDLER-001` | [src/app/api/ai/chat/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/ai/chat/route.ts#L4) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [src/app/api/ai/route.ts:9](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/ai/route.ts#L9) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [src/app/api/ai/route.ts:47](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/ai/route.ts#L47) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/ai/summary/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/ai/summary/route.ts#L4) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/ai/text-to-speech/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/ai/text-to-speech/route.ts#L4) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [src/app/api/analytics/goals/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/analytics/goals/route.ts#L4) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [src/app/api/analytics/goals/route.ts:34](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/analytics/goals/route.ts#L34) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [src/app/api/analytics/mastery/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/analytics/mastery/route.ts#L4) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/api/analytics/sessions/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/analytics/sessions/route.ts#L4) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [src/app/api/analytics/stats/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/analytics/stats/route.ts#L4) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [src/app/api/analytics/streak/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/analytics/streak/route.ts#L4) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [src/app/api/auth/logout/route.ts:8](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/auth/logout/route.ts#L8) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [src/app/api/auth/me/route.ts:8](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/auth/me/route.ts#L8) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/api/courses/route.ts:5](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/courses/route.ts#L5) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [src/app/api/courses/route.ts:39](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/courses/route.ts#L39) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [src/app/api/flashcards/route.ts:5](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/flashcards/route.ts#L5) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [src/app/api/flashcards/route.ts:39](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/flashcards/route.ts#L39) | Unresolved result flow for POST |
| 33 | `NEXT-HANDLER-001` | [src/app/api/materials/presign/route.ts:5](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/materials/presign/route.ts#L5) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [src/app/api/materials/route.ts:5](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/materials/route.ts#L5) | Unresolved result flow for GET |
| 35 | `NEXT-HANDLER-001` | [src/app/api/materials/route.ts:32](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/materials/route.ts#L32) | Unresolved result flow for POST |
| 36 | `NEXT-HANDLER-001` | [src/app/api/materials/route.ts:69](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/materials/route.ts#L69) | Unresolved result flow for DELETE |
| 37 | `NEXT-HANDLER-001` | [src/app/api/quiz/generate/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/quiz/generate/route.ts#L4) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [src/app/api/quiz/route.ts:5](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/quiz/route.ts#L5) | Unresolved result flow for GET |
| 39 | `NEXT-HANDLER-001` | [src/app/api/quiz/route.ts:39](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/quiz/route.ts#L39) | Unresolved result flow for POST |
| 40 | `NEXT-HANDLER-001` | [src/app/api/reading/analyse/async/route.ts:9](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/reading/analyse/async/route.ts#L9) | Unresolved result flow for POST |
| 41 | `NEXT-HANDLER-001` | [src/app/api/reading/analyse/route.ts:9](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/reading/analyse/route.ts#L9) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [src/app/api/reading/analyse/status/\[job\_id\]/route.ts:8](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/reading/analyse/status/%5Bjob_id%5D/route.ts#L8) | Unresolved result flow for GET |
| 43 | `NEXT-HANDLER-001` | [src/app/api/reading/analyse/stream/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/reading/analyse/stream/route.ts#L4) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [src/app/api/reading/extract/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/reading/extract/route.ts#L4) | Unresolved result flow for POST |
| 45 | `NEXT-HANDLER-001` | [src/app/api/users/me/profile/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/users/me/profile/route.ts#L4) | Unresolved result flow for PUT |
| 46 | `NEXT-HANDLER-001` | [src/app/api/users/me/settings/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/users/me/settings/route.ts#L4) | Unresolved result flow for GET |
| 47 | `NEXT-HANDLER-001` | [src/app/api/v1/quiz-attempts/\[attemptId\]/answers/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/v1/quiz-attempts/%5BattemptId%5D/answers/route.ts#L4) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [src/app/api/v1/quiz-attempts/\[attemptId\]/complete/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/v1/quiz-attempts/%5BattemptId%5D/complete/route.ts#L4) | Unresolved result flow for POST |
| 49 | `NEXT-HANDLER-001` | [src/app/api/v1/quizzes/\[id\]/start/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/v1/quizzes/%5Bid%5D/start/route.ts#L4) | Unresolved result flow for POST |
| 50 | `NEXT-HANDLER-001` | [src/app/api/v1/reading/analyse/route.ts:9](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/v1/reading/analyse/route.ts#L9) | Unresolved result flow for POST |
| 51 | `NEXT-HANDLER-001` | [src/app/api/waitlist/route.ts:13](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/waitlist/route.ts#L13) | Unresolved result flow for POST |
| 52 | `NEXT-HANDLER-001` | [src/app/api/waitlist/route.ts:93](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/waitlist/route.ts#L93) | Unresolved result flow for GET |
| 53 | `NEXT-IMAGE-001` | [src/app/(auth)/login/page.tsx:43](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/%28auth%29/login/page.tsx#L43) | Cannot verify next/image#default width, height |
| 54 | `NEXT-IMAGE-001` | [src/app/(auth)/register/page.tsx:41](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/%28auth%29/register/page.tsx#L41) | Cannot verify next/image#default width, height |
| 55 | `NEXT-IMAGE-001` | [src/components/Icon.tsx:1127](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/Icon.tsx#L1127) | Cannot verify next/image#default width, height |
| 56 | `NEXT-ISR-001` | [src/app/api/ai/chat/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/ai/chat/route.ts#L4) | Unsupported invocation path |
| 57 | `NEXT-ISR-001` | [src/app/api/ai/route.ts:9](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/ai/route.ts#L9) | Unsupported invocation path |
| 58 | `NEXT-ISR-001` | [src/app/api/ai/route.ts:47](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/ai/route.ts#L47) | Unsupported invocation path |
| 59 | `NEXT-ISR-001` | [src/app/api/ai/summary/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/ai/summary/route.ts#L4) | Unsupported invocation path |
| 60 | `NEXT-ISR-001` | [src/app/api/ai/text-to-speech/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/ai/text-to-speech/route.ts#L4) | Unsupported invocation path |
| 61 | `NEXT-ISR-001` | [src/app/api/analytics/goals/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/analytics/goals/route.ts#L4) | Unsupported invocation path |
| 62 | `NEXT-ISR-001` | [src/app/api/analytics/goals/route.ts:34](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/analytics/goals/route.ts#L34) | Unsupported invocation path |
| 63 | `NEXT-ISR-001` | [src/app/api/analytics/mastery/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/analytics/mastery/route.ts#L4) | Unsupported invocation path |
| 64 | `NEXT-ISR-001` | [src/app/api/analytics/sessions/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/analytics/sessions/route.ts#L4) | Unsupported invocation path |
| 65 | `NEXT-ISR-001` | [src/app/api/analytics/stats/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/analytics/stats/route.ts#L4) | Unsupported invocation path |
| 66 | `NEXT-ISR-001` | [src/app/api/analytics/streak/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/analytics/streak/route.ts#L4) | Unsupported invocation path |
| 67 | `NEXT-ISR-001` | [src/app/api/auth/logout/route.ts:8](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/auth/logout/route.ts#L8) | Unsupported invocation path |
| 68 | `NEXT-ISR-001` | [src/app/api/auth/me/route.ts:8](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/auth/me/route.ts#L8) | Unsupported invocation path |
| 69 | `NEXT-ISR-001` | [src/app/api/courses/route.ts:5](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/courses/route.ts#L5) | Unsupported invocation path |
| 70 | `NEXT-ISR-001` | [src/app/api/courses/route.ts:39](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/courses/route.ts#L39) | Unsupported invocation path |
| 71 | `NEXT-ISR-001` | [src/app/api/flashcards/route.ts:5](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/flashcards/route.ts#L5) | Unsupported invocation path |
| 72 | `NEXT-ISR-001` | [src/app/api/flashcards/route.ts:39](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/flashcards/route.ts#L39) | Unsupported invocation path |
| 73 | `NEXT-ISR-001` | [src/app/api/materials/presign/route.ts:5](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/materials/presign/route.ts#L5) | Unsupported invocation path |
| 74 | `NEXT-ISR-001` | [src/app/api/materials/route.ts:5](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/materials/route.ts#L5) | Unsupported invocation path |
| 75 | `NEXT-ISR-001` | [src/app/api/materials/route.ts:32](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/materials/route.ts#L32) | Unsupported invocation path |
| 76 | `NEXT-ISR-001` | [src/app/api/materials/route.ts:69](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/materials/route.ts#L69) | Unsupported invocation path |
| 77 | `NEXT-ISR-001` | [src/app/api/quiz/generate/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/quiz/generate/route.ts#L4) | Unsupported invocation path |
| 78 | `NEXT-ISR-001` | [src/app/api/quiz/route.ts:5](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/quiz/route.ts#L5) | Unsupported invocation path |
| 79 | `NEXT-ISR-001` | [src/app/api/quiz/route.ts:39](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/quiz/route.ts#L39) | Unsupported invocation path |
| 80 | `NEXT-ISR-001` | [src/app/api/reading/analyse/async/route.ts:9](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/reading/analyse/async/route.ts#L9) | Unresolved invocation target |
| 81 | `NEXT-ISR-001` | [src/app/api/reading/analyse/route.ts:9](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/reading/analyse/route.ts#L9) | Unresolved invocation target |
| 82 | `NEXT-ISR-001` | [src/app/api/reading/analyse/status/\[job\_id\]/route.ts:8](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/reading/analyse/status/%5Bjob_id%5D/route.ts#L8) | Unresolved invocation target |
| 83 | `NEXT-ISR-001` | [src/app/api/reading/analyse/stream/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/reading/analyse/stream/route.ts#L4) | Unsupported invocation path |
| 84 | `NEXT-ISR-001` | [src/app/api/reading/extract/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/reading/extract/route.ts#L4) | Unsupported invocation path |
| 85 | `NEXT-ISR-001` | [src/app/api/users/me/profile/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/users/me/profile/route.ts#L4) | Unsupported invocation path |
| 86 | `NEXT-ISR-001` | [src/app/api/users/me/settings/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/users/me/settings/route.ts#L4) | Unsupported invocation path |
| 87 | `NEXT-ISR-001` | [src/app/api/v1/quiz-attempts/\[attemptId\]/answers/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/v1/quiz-attempts/%5BattemptId%5D/answers/route.ts#L4) | Unsupported invocation path |
| 88 | `NEXT-ISR-001` | [src/app/api/v1/quiz-attempts/\[attemptId\]/complete/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/v1/quiz-attempts/%5BattemptId%5D/complete/route.ts#L4) | Unsupported invocation path |
| 89 | `NEXT-ISR-001` | [src/app/api/v1/quizzes/\[id\]/start/route.ts:4](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/v1/quizzes/%5Bid%5D/start/route.ts#L4) | Unsupported invocation path |
| 90 | `NEXT-ISR-001` | [src/app/api/v1/reading/analyse/route.ts:9](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/v1/reading/analyse/route.ts#L9) | Unresolved invocation target |
| 91 | `NEXT-ISR-001` | [src/app/api/waitlist/route.ts:13](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/waitlist/route.ts#L13) | Unsupported invocation path |
| 92 | `NEXT-ISR-001` | [src/app/api/waitlist/route.ts:93](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/api/waitlist/route.ts#L93) | Unsupported invocation path |
| 93 | `NEXT-LINK-001` | [src/app/(main)/\_components/Sidebar.tsx:162](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/%28main%29/_components/Sidebar.tsx#L162) | Cannot verify next/link#default href, as |
| 94 | `NEXT-LINK-001` | [src/app/(main)/dashboard/page.tsx:95](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/%28main%29/dashboard/page.tsx#L95) | Cannot verify next/link#default href, as |
| 95 | `NEXT-LINK-001` | [src/app/(main)/dashboard/page.tsx:184](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/%28main%29/dashboard/page.tsx#L184) | Cannot verify next/link#default href, as |
| 96 | `NEXT-LINK-001` | [src/components/Logo.tsx:34](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/Logo.tsx#L34) | Cannot verify next/link#default href, as |
| 97 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/next.config.ts#L1) | Unresolved configuration combination |
| 98 | `RHF-001` | [src/components/ui/form.tsx:40](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 99 | `RHF-010` | [src/components/ui/form.tsx:40](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 100 | `TQ-QUERY-002` | [src/components/providers/QueryProvider.tsx:34](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/components/providers/QueryProvider.tsx#L34) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 101 | `TQ-QUERY-006` | [src/hooks/useApi.ts:19](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useApi.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 102 | `TQ-QUERY-006` | [src/hooks/useCourses.ts:25](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useCourses.ts#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 103 | `TQ-QUERY-006` | [src/hooks/useFlashcards.ts:26](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useFlashcards.ts#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 104 | `TQ-QUERY-006` | [src/hooks/useQuizzes.ts:27](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useQuizzes.ts#L27) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 105 | `TQ-QUERY-012` | [src/app/(main)/chat-assistant/page.tsx:97](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/app/%28main%29/chat-assistant/page.tsx#L97) | Cannot verify @tanstack/react-query#useQuery enabled |
| 106 | `TQ-QUERY-012` | [src/hooks/useAI.ts:29](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useAI.ts#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 107 | `TQ-QUERY-012` | [src/hooks/useApi.ts:19](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useApi.ts#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 108 | `TQ-QUERY-012` | [src/hooks/useCourses.ts:25](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useCourses.ts#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 109 | `TQ-QUERY-012` | [src/hooks/useFlashcards.ts:26](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useFlashcards.ts#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 110 | `TQ-QUERY-012` | [src/hooks/useQuizzes.ts:27](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useQuizzes.ts#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 111 | `TQ-QUERY-014` | [src/hooks/useApi.ts:19](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useApi.ts#L19) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 112 | `TQ-QUERY-015` | [src/hooks/useApi.ts:19](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useApi.ts#L19) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 113 | `TQ-QUERY-015` | [src/hooks/useApi.ts:33](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useApi.ts#L33) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 114 | `TQ-QUERY-015` | [src/hooks/useApi.ts:44](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useApi.ts#L44) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 115 | `TQ-QUERY-015` | [src/hooks/useApi.ts:55](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useApi.ts#L55) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 116 | `TQ-QUERY-015` | [src/hooks/useApi.ts:66](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useApi.ts#L66) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 117 | `TQ-QUERY-016` | [src/hooks/useApi.ts:19](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useApi.ts#L19) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 118 | `TQ-QUERY-017` | [src/hooks/useApi.ts:19](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useApi.ts#L19) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 119 | `TQ-QUERY-019` | [src/hooks/useApi.ts:19](https://github.com/LexiAssist/Frontend-2/blob/39c28bde837fe967e83eee649ee9325df595d9ab/src/hooks/useApi.ts#L19) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 241 | 97 | 1,585 |
| `@tanstack/react-query` | 5.95.2 | 0 | 240 | 20 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 135 | 0 | 6 |
| `react` | 19.2.3 | 0 | 135 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 40 | 0 | 0 |
| `vitest` | 4.1.5 | 0 | 0 | 0 | 30 |
| `react-hook-form` | 7.72.0 | 0 | 20 | 2 | 0 |
| `zod` | 4.3.6 | 0 | 22 | 0 | 0 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 7 |
| `nodemailer` | 8.0.5 | 0 | 0 | 0 | 7 |
| `@vitejs/plugin-react` | 6.0.1 | 0 | 4 | 0 | 2 |
| `zustand` | 5.0.12 | 0 | 4 | 0 | 0 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 1 |
| `axios` | 1.13.6 | 0 | 0 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **841** | **119** | **1,638** |

<details>
<summary>Results by rule (91 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 7 | 676 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 46 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 7 | 676 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 34 | 0 | 38 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 19 | 0 | 17 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 3 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 17 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 37 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 14 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 37 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 26 | 4 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 36 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 59 | 0 | 17 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 37 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 65 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 35 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 39 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 79 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 4 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 4 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 4 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 4 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 4 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 25 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 25 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 1 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 20 | 0 | 5 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 37 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 25 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 20 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 20 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 65 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 17 | 4 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 15 | 6 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 20 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 60 | 5 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 20 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 20 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 20 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 9 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 21 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 14 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x), `date-fns` 3.6.0 (rules cover 4.x), `nodemailer` 8.0.5 (rules cover 10.x), `vitest` 4.1.5 (rules cover 5.x).
- **No matching code.** The rules for `axios`, `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 61 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@prisma/adapter-pg`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@testing-library/jest-dom`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/react`, `@types/react-dom`, `@vercel/speed-insights`, `@zohocrm/nodejs-sdk-2.0`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `cmdk`, `dotenv`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `framer-motion`, `input-otp`, `isomorphic-dompurify`, `jsdom`, `lucide-react`, `motion-dom`, `next-themes`, `prisma`, `react-day-picker`, `react-hot-toast`, `react-resizable-panels`, `recharts`, `sonner`, `tailwind-merge`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LexiAssist/Frontend-2.git
cd Frontend-2
git checkout 39c28bde837fe967e83eee649ee9325df595d9ab
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
