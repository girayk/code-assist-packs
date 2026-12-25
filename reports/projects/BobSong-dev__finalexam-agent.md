# BobSong-dev/finalexam-agent

The scan reported no problems. 152 of the 1,656 checks stayed open.

| | |
|---|---|
| Project | [BobSong-dev/finalexam-agent](https://github.com/BobSong-dev/finalexam-agent) |
| Commit | [`c2613e2`](https://github.com/BobSong-dev/finalexam-agent/tree/c2613e2b59a1de6c8425e6e3498a08be28d372c9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 214 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,656 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 269 | The code follows the rule |
| Open | 152 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,235 | The rule does not concern this place or the installed version |
| **Total** | **1,656** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BobSong-dev__finalexam-agent.csv](BobSong-dev__finalexam-agent.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 90 | Another function builds it. |
| The code may not run | 38 | It depends on a condition that the source does not settle. |
| The call cannot be followed | 12 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 3 | It comes from other components or from a condition. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **152** | |

<details>
<summary>All 152 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [app/components/calendar-subscribe-card.tsx:10](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/components/calendar-subscribe-card.tsx#L10) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [app/components/insight-card.tsx:7](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/components/insight-card.tsx#L7) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [app/components/material-card.tsx:13](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/components/material-card.tsx#L13) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [app/components/question-item.tsx:26](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/components/question-item.tsx#L26) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [app/components/tutor-panel.tsx:46](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/components/tutor-panel.tsx#L46) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [app/components/upload-zone.tsx:19](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/components/upload-zone.tsx#L19) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [app/modals/ai-settings-modal.tsx:6](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/modals/ai-settings-modal.tsx#L6) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [app/modals/confirm-modal.tsx:5](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/modals/confirm-modal.tsx#L5) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [app/modals/course-modal.tsx:7](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/modals/course-modal.tsx#L7) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [app/modals/profile-modal.tsx:7](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/modals/profile-modal.tsx#L7) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [app/views/analysis-view.tsx:35](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/views/analysis-view.tsx#L35) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [app/views/community-view.tsx:6](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/views/community-view.tsx#L6) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [app/views/plan-view.tsx:26](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/views/plan-view.tsx#L26) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [app/views/practice-view.tsx:62](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/views/practice-view.tsx#L62) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [lib/agent/practice-action.ts:20](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/agent/practice-action.ts#L20) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [lib/agent/practice-action.ts:78](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/agent/practice-action.ts#L78) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [lib/agent/practice-action.ts:137](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/agent/practice-action.ts#L137) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [lib/agent/practice-action.ts:201](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/agent/practice-action.ts#L201) | Conditional module reachability |
| 19 | `NEXT-ACTION-001` | [lib/agent/practice-action.ts:212](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/agent/practice-action.ts#L212) | Conditional module reachability |
| 20 | `NEXT-CACHE-001` | [app/components/calendar-subscribe-card.tsx:10](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/components/calendar-subscribe-card.tsx#L10) | Conditional module reachability |
| 21 | `NEXT-CACHE-001` | [app/components/insight-card.tsx:7](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/components/insight-card.tsx#L7) | Conditional module reachability |
| 22 | `NEXT-CACHE-001` | [app/components/material-card.tsx:13](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/components/material-card.tsx#L13) | Conditional module reachability |
| 23 | `NEXT-CACHE-001` | [app/components/question-item.tsx:26](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/components/question-item.tsx#L26) | Conditional module reachability |
| 24 | `NEXT-CACHE-001` | [app/components/tutor-panel.tsx:46](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/components/tutor-panel.tsx#L46) | Conditional module reachability |
| 25 | `NEXT-CACHE-001` | [app/components/upload-zone.tsx:19](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/components/upload-zone.tsx#L19) | Conditional module reachability |
| 26 | `NEXT-CACHE-001` | [app/modals/ai-settings-modal.tsx:6](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/modals/ai-settings-modal.tsx#L6) | Conditional module reachability |
| 27 | `NEXT-CACHE-001` | [app/modals/confirm-modal.tsx:5](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/modals/confirm-modal.tsx#L5) | Conditional module reachability |
| 28 | `NEXT-CACHE-001` | [app/modals/course-modal.tsx:7](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/modals/course-modal.tsx#L7) | Conditional module reachability |
| 29 | `NEXT-CACHE-001` | [app/modals/profile-modal.tsx:7](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/modals/profile-modal.tsx#L7) | Conditional module reachability |
| 30 | `NEXT-CACHE-001` | [app/views/analysis-view.tsx:35](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/views/analysis-view.tsx#L35) | Conditional module reachability |
| 31 | `NEXT-CACHE-001` | [app/views/community-view.tsx:6](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/views/community-view.tsx#L6) | Conditional module reachability |
| 32 | `NEXT-CACHE-001` | [app/views/plan-view.tsx:26](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/views/plan-view.tsx#L26) | Conditional module reachability |
| 33 | `NEXT-CACHE-001` | [app/views/practice-view.tsx:62](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/views/practice-view.tsx#L62) | Conditional module reachability |
| 34 | `NEXT-CACHE-001` | [lib/agent/practice-action.ts:20](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/agent/practice-action.ts#L20) | Conditional module reachability |
| 35 | `NEXT-CACHE-001` | [lib/agent/practice-action.ts:78](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/agent/practice-action.ts#L78) | Conditional module reachability |
| 36 | `NEXT-CACHE-001` | [lib/agent/practice-action.ts:137](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/agent/practice-action.ts#L137) | Conditional module reachability |
| 37 | `NEXT-CACHE-001` | [lib/agent/practice-action.ts:201](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/agent/practice-action.ts#L201) | Conditional module reachability |
| 38 | `NEXT-CACHE-001` | [lib/agent/practice-action.ts:212](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/agent/practice-action.ts#L212) | Conditional module reachability |
| 39 | `NEXT-FETCH-001` | [app/page.tsx:1](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/page.tsx#L1) | Unsupported view flow |
| 40 | `NEXT-HANDLER-001` | [app/api/ai/status/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/ai/status/route.ts#L8) | Unresolved result for GET |
| 41 | `NEXT-HANDLER-001` | [app/api/assessments/submit/route.ts:17](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/assessments/submit/route.ts#L17) | Unresolved entry POST |
| 42 | `NEXT-HANDLER-001` | [app/api/auth/otp/request/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/auth/otp/request/route.ts#L8) | Unresolved entry POST |
| 43 | `NEXT-HANDLER-001` | [app/api/auth/otp/verify/route.ts:9](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/auth/otp/verify/route.ts#L9) | Unresolved entry POST |
| 44 | `NEXT-HANDLER-001` | [app/api/calendar.ics/route.ts:15](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/calendar.ics/route.ts#L15) | Unresolved entry GET |
| 45 | `NEXT-HANDLER-001` | [app/api/calendar/token/route.ts:9](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/calendar/token/route.ts#L9) | Unresolved entry GET |
| 46 | `NEXT-HANDLER-001` | [app/api/calendar/token/route.ts:26](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/calendar/token/route.ts#L26) | Unresolved entry POST |
| 47 | `NEXT-HANDLER-001` | [app/api/courses/\[id\]/route.ts:11](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/courses/%5Bid%5D/route.ts#L11) | Unresolved entry PATCH |
| 48 | `NEXT-HANDLER-001` | [app/api/courses/\[id\]/route.ts:30](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/courses/%5Bid%5D/route.ts#L30) | Unresolved entry DELETE |
| 49 | `NEXT-HANDLER-001` | [app/api/courses/\[id\]/synthesize/route.ts:34](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/courses/%5Bid%5D/synthesize/route.ts#L34) | Unresolved result flow for POST |
| 50 | `NEXT-HANDLER-001` | [app/api/courses/route.ts:9](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/courses/route.ts#L9) | Unresolved entry POST |
| 51 | `NEXT-HANDLER-001` | [app/api/cron/digest/route.ts:18](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/cron/digest/route.ts#L18) | Unresolved entry POST |
| 52 | `NEXT-HANDLER-001` | [app/api/health/route.ts:31](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/health/route.ts#L31) | Unresolved result flow for GET |
| 53 | `NEXT-HANDLER-001` | [app/api/insights/\[id\]/route.ts:12](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/insights/%5Bid%5D/route.ts#L12) | Unresolved entry PATCH |
| 54 | `NEXT-HANDLER-001` | [app/api/jobs/route.ts:12](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/jobs/route.ts#L12) | Unresolved result flow for GET |
| 55 | `NEXT-HANDLER-001` | [app/api/live/route.ts:12](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/live/route.ts#L12) | Unresolved result for GET |
| 56 | `NEXT-HANDLER-001` | [app/api/materials/\[id\]/analyze/route.ts:35](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/%5Bid%5D/analyze/route.ts#L35) | Unresolved result flow for POST |
| 57 | `NEXT-HANDLER-001` | [app/api/materials/\[id\]/confirm/route.ts:9](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/%5Bid%5D/confirm/route.ts#L9) | Unresolved entry POST |
| 58 | `NEXT-HANDLER-001` | [app/api/materials/\[id\]/download/route.ts:12](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/%5Bid%5D/download/route.ts#L12) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [app/api/materials/\[id\]/route.ts:15](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/%5Bid%5D/route.ts#L15) | Unresolved entry GET |
| 60 | `NEXT-HANDLER-001` | [app/api/materials/\[id\]/route.ts:26](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/%5Bid%5D/route.ts#L26) | Unresolved entry DELETE |
| 61 | `NEXT-HANDLER-001` | [app/api/materials/route.ts:18](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/route.ts#L18) | Unresolved result flow for GET |
| 62 | `NEXT-HANDLER-001` | [app/api/materials/route.ts:32](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/route.ts#L32) | Unresolved result flow for POST |
| 63 | `NEXT-HANDLER-001` | [app/api/plan/generate/route.ts:26](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/plan/generate/route.ts#L26) | Unresolved result flow for POST |
| 64 | `NEXT-HANDLER-001` | [app/api/plan/missed/route.ts:14](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/plan/missed/route.ts#L14) | Unresolved entry POST |
| 65 | `NEXT-HANDLER-001` | [app/api/plan/rescue/apply/route.ts:19](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/plan/rescue/apply/route.ts#L19) | Unresolved entry POST |
| 66 | `NEXT-HANDLER-001` | [app/api/plan/rescue/preview/route.ts:19](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/plan/rescue/preview/route.ts#L19) | Unresolved entry POST |
| 67 | `NEXT-HANDLER-001` | [app/api/practice/sessions/route.ts:14](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/practice/sessions/route.ts#L14) | Unresolved entry POST |
| 68 | `NEXT-HANDLER-001` | [app/api/profile/learning/route.ts:41](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/profile/learning/route.ts#L41) | Unresolved entry GET |
| 69 | `NEXT-HANDLER-001` | [app/api/profile/learning/route.ts:66](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/profile/learning/route.ts#L66) | Unresolved entry POST |
| 70 | `NEXT-HANDLER-001` | [app/api/questions/\[id\]/answer/route.ts:9](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/questions/%5Bid%5D/answer/route.ts#L9) | Unresolved entry PATCH |
| 71 | `NEXT-HANDLER-001` | [app/api/reminders/\[id\]/dismiss/route.ts:14](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/reminders/%5Bid%5D/dismiss/route.ts#L14) | Unresolved entry POST |
| 72 | `NEXT-HANDLER-001` | [app/api/reminders/route.ts:15](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/reminders/route.ts#L15) | Unresolved entry GET |
| 73 | `NEXT-HANDLER-001` | [app/api/risks/advice/route.ts:17](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/risks/advice/route.ts#L17) | Unresolved entry POST |
| 74 | `NEXT-HANDLER-001` | [app/api/risks/route.ts:14](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/risks/route.ts#L14) | Unresolved entry GET |
| 75 | `NEXT-HANDLER-001` | [app/api/shared/\[id\]/download/route.ts:12](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/%5Bid%5D/download/route.ts#L12) | Unresolved result flow for GET |
| 76 | `NEXT-HANDLER-001` | [app/api/shared/catalog/route.ts:10](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/catalog/route.ts#L10) | Unresolved entry GET |
| 77 | `NEXT-HANDLER-001` | [app/api/shared/contribute/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/contribute/route.ts#L8) | Unresolved entry POST |
| 78 | `NEXT-HANDLER-001` | [app/api/shared/moderate/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/moderate/route.ts#L8) | Unresolved entry POST |
| 79 | `NEXT-HANDLER-001` | [app/api/shared/moderation/queue/route.ts:13](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/moderation/queue/route.ts#L13) | Unresolved entry GET |
| 80 | `NEXT-HANDLER-001` | [app/api/shared/report/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/report/route.ts#L8) | Unresolved entry POST |
| 81 | `NEXT-HANDLER-001` | [app/api/shared/reports/\[id\]/resolve/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/reports/%5Bid%5D/resolve/route.ts#L8) | Unresolved entry POST |
| 82 | `NEXT-HANDLER-001` | [app/api/shared/unlock/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/unlock/route.ts#L8) | Unresolved entry POST |
| 83 | `NEXT-HANDLER-001` | [app/api/tasks/\[id\]/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/tasks/%5Bid%5D/route.ts#L8) | Unresolved entry PATCH |
| 84 | `NEXT-HANDLER-001` | [app/api/tutor/\[insightId\]/route.ts:25](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/tutor/%5BinsightId%5D/route.ts#L25) | Unresolved entry POST |
| 85 | `NEXT-HANDLER-001` | [app/api/tutor/\[insightId\]/thread/route.ts:17](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/tutor/%5BinsightId%5D/thread/route.ts#L17) | Unresolved entry GET |
| 86 | `NEXT-HANDLER-001` | [app/api/tutor/\[insightId\]/thread/route.ts:62](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/tutor/%5BinsightId%5D/thread/route.ts#L62) | Unresolved entry DELETE |
| 87 | `NEXT-HANDLER-001` | [app/api/workspace/export/route.ts:14](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/workspace/export/route.ts#L14) | Unresolved result flow for GET |
| 88 | `NEXT-HANDLER-001` | [app/api/workspace/import/route.ts:15](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/workspace/import/route.ts#L15) | Unresolved entry POST |
| 89 | `NEXT-HANDLER-001` | [app/api/workspace/route.ts:10](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/workspace/route.ts#L10) | Unresolved entry GET |
| 90 | `NEXT-HANDLER-001` | [app/api/workspace/route.ts:23](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/workspace/route.ts#L23) | Unresolved entry PATCH |
| 91 | `NEXT-HEADER-001` | [next.config.ts:21](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/next.config.ts#L21) | Unresolved collection headers |
| 92 | `NEXT-ISR-001` | [app/api/ai/status/route.ts:7](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/ai/status/route.ts#L7) | Unresolved invocation target |
| 93 | `NEXT-ISR-001` | [app/api/assessments/submit/route.ts:17](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/assessments/submit/route.ts#L17) | Unresolved entry POST |
| 94 | `NEXT-ISR-001` | [app/api/auth/otp/request/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/auth/otp/request/route.ts#L8) | Unresolved entry POST |
| 95 | `NEXT-ISR-001` | [app/api/auth/otp/verify/route.ts:9](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/auth/otp/verify/route.ts#L9) | Unresolved entry POST |
| 96 | `NEXT-ISR-001` | [app/api/calendar.ics/route.ts:15](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/calendar.ics/route.ts#L15) | Unresolved entry GET |
| 97 | `NEXT-ISR-001` | [app/api/calendar/token/route.ts:9](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/calendar/token/route.ts#L9) | Unresolved entry GET |
| 98 | `NEXT-ISR-001` | [app/api/calendar/token/route.ts:26](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/calendar/token/route.ts#L26) | Unresolved entry POST |
| 99 | `NEXT-ISR-001` | [app/api/courses/\[id\]/route.ts:11](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/courses/%5Bid%5D/route.ts#L11) | Unresolved entry PATCH |
| 100 | `NEXT-ISR-001` | [app/api/courses/\[id\]/route.ts:30](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/courses/%5Bid%5D/route.ts#L30) | Unresolved entry DELETE |
| 101 | `NEXT-ISR-001` | [app/api/courses/\[id\]/synthesize/route.ts:34](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/courses/%5Bid%5D/synthesize/route.ts#L34) | Unsupported invocation path |
| 102 | `NEXT-ISR-001` | [app/api/courses/route.ts:9](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/courses/route.ts#L9) | Unresolved entry POST |
| 103 | `NEXT-ISR-001` | [app/api/cron/digest/route.ts:18](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/cron/digest/route.ts#L18) | Unresolved entry POST |
| 104 | `NEXT-ISR-001` | [app/api/health/route.ts:31](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/health/route.ts#L31) | Unsupported invocation path |
| 105 | `NEXT-ISR-001` | [app/api/insights/\[id\]/route.ts:12](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/insights/%5Bid%5D/route.ts#L12) | Unresolved entry PATCH |
| 106 | `NEXT-ISR-001` | [app/api/jobs/route.ts:12](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/jobs/route.ts#L12) | Unsupported invocation path |
| 107 | `NEXT-ISR-001` | [app/api/live/route.ts:11](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/live/route.ts#L11) | Unresolved invocation target |
| 108 | `NEXT-ISR-001` | [app/api/materials/\[id\]/analyze/route.ts:35](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/%5Bid%5D/analyze/route.ts#L35) | Unsupported invocation path |
| 109 | `NEXT-ISR-001` | [app/api/materials/\[id\]/confirm/route.ts:9](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/%5Bid%5D/confirm/route.ts#L9) | Unresolved entry POST |
| 110 | `NEXT-ISR-001` | [app/api/materials/\[id\]/download/route.ts:12](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/%5Bid%5D/download/route.ts#L12) | Unsupported invocation path |
| 111 | `NEXT-ISR-001` | [app/api/materials/\[id\]/route.ts:15](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/%5Bid%5D/route.ts#L15) | Unresolved entry GET |
| 112 | `NEXT-ISR-001` | [app/api/materials/\[id\]/route.ts:26](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/%5Bid%5D/route.ts#L26) | Unresolved entry DELETE |
| 113 | `NEXT-ISR-001` | [app/api/materials/route.ts:18](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/route.ts#L18) | Unsupported invocation path |
| 114 | `NEXT-ISR-001` | [app/api/materials/route.ts:32](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/materials/route.ts#L32) | Unsupported invocation path |
| 115 | `NEXT-ISR-001` | [app/api/plan/generate/route.ts:26](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/plan/generate/route.ts#L26) | Unsupported invocation path |
| 116 | `NEXT-ISR-001` | [app/api/plan/missed/route.ts:14](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/plan/missed/route.ts#L14) | Unresolved entry POST |
| 117 | `NEXT-ISR-001` | [app/api/plan/rescue/apply/route.ts:19](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/plan/rescue/apply/route.ts#L19) | Unresolved entry POST |
| 118 | `NEXT-ISR-001` | [app/api/plan/rescue/preview/route.ts:19](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/plan/rescue/preview/route.ts#L19) | Unresolved entry POST |
| 119 | `NEXT-ISR-001` | [app/api/practice/sessions/route.ts:14](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/practice/sessions/route.ts#L14) | Unresolved entry POST |
| 120 | `NEXT-ISR-001` | [app/api/profile/learning/route.ts:41](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/profile/learning/route.ts#L41) | Unresolved entry GET |
| 121 | `NEXT-ISR-001` | [app/api/profile/learning/route.ts:66](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/profile/learning/route.ts#L66) | Unresolved entry POST |
| 122 | `NEXT-ISR-001` | [app/api/questions/\[id\]/answer/route.ts:9](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/questions/%5Bid%5D/answer/route.ts#L9) | Unresolved entry PATCH |
| 123 | `NEXT-ISR-001` | [app/api/reminders/\[id\]/dismiss/route.ts:14](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/reminders/%5Bid%5D/dismiss/route.ts#L14) | Unresolved entry POST |
| 124 | `NEXT-ISR-001` | [app/api/reminders/route.ts:15](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/reminders/route.ts#L15) | Unresolved entry GET |
| 125 | `NEXT-ISR-001` | [app/api/risks/advice/route.ts:17](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/risks/advice/route.ts#L17) | Unresolved entry POST |
| 126 | `NEXT-ISR-001` | [app/api/risks/route.ts:14](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/risks/route.ts#L14) | Unresolved entry GET |
| 127 | `NEXT-ISR-001` | [app/api/shared/\[id\]/download/route.ts:12](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/%5Bid%5D/download/route.ts#L12) | Unsupported invocation path |
| 128 | `NEXT-ISR-001` | [app/api/shared/catalog/route.ts:10](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/catalog/route.ts#L10) | Unresolved entry GET |
| 129 | `NEXT-ISR-001` | [app/api/shared/contribute/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/contribute/route.ts#L8) | Unresolved entry POST |
| 130 | `NEXT-ISR-001` | [app/api/shared/moderate/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/moderate/route.ts#L8) | Unresolved entry POST |
| 131 | `NEXT-ISR-001` | [app/api/shared/moderation/queue/route.ts:13](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/moderation/queue/route.ts#L13) | Unresolved entry GET |
| 132 | `NEXT-ISR-001` | [app/api/shared/report/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/report/route.ts#L8) | Unresolved entry POST |
| 133 | `NEXT-ISR-001` | [app/api/shared/reports/\[id\]/resolve/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/reports/%5Bid%5D/resolve/route.ts#L8) | Unresolved entry POST |
| 134 | `NEXT-ISR-001` | [app/api/shared/unlock/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/shared/unlock/route.ts#L8) | Unresolved entry POST |
| 135 | `NEXT-ISR-001` | [app/api/tasks/\[id\]/route.ts:8](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/tasks/%5Bid%5D/route.ts#L8) | Unresolved entry PATCH |
| 136 | `NEXT-ISR-001` | [app/api/tutor/\[insightId\]/route.ts:25](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/tutor/%5BinsightId%5D/route.ts#L25) | Unresolved entry POST |
| 137 | `NEXT-ISR-001` | [app/api/tutor/\[insightId\]/thread/route.ts:17](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/tutor/%5BinsightId%5D/thread/route.ts#L17) | Unresolved entry GET |
| 138 | `NEXT-ISR-001` | [app/api/tutor/\[insightId\]/thread/route.ts:62](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/tutor/%5BinsightId%5D/thread/route.ts#L62) | Unresolved entry DELETE |
| 139 | `NEXT-ISR-001` | [app/api/workspace/export/route.ts:14](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/workspace/export/route.ts#L14) | Unsupported invocation path |
| 140 | `NEXT-ISR-001` | [app/api/workspace/import/route.ts:15](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/workspace/import/route.ts#L15) | Unresolved entry POST |
| 141 | `NEXT-ISR-001` | [app/api/workspace/route.ts:10](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/workspace/route.ts#L10) | Unresolved entry GET |
| 142 | `NEXT-ISR-001` | [app/api/workspace/route.ts:23](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/api/workspace/route.ts#L23) | Unresolved entry PATCH |
| 143 | `NEXT-RSC-001` | [app/page.tsx:1](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/page.tsx#L1) | Unsupported view flow |
| 144 | `NEXT-SCRIPT-001` | [app/page.tsx:1](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/page.tsx#L1) | Unsupported view flow |
| 145 | `OPENAI-006` | [lib/ai-analysis.ts:632](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/ai-analysis.ts#L632) | A condition decides whether openai#default runs |
| 146 | `OPENAI-006` | [lib/ai-analysis.ts:643](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/ai-analysis.ts#L643) | Cannot verify openai#default timeout |
| 147 | `OPENAI-006` | [lib/ai-analysis.ts:681](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/ai-analysis.ts#L681) | Cannot verify openai#default timeout |
| 148 | `OPENAI-006` | [lib/ai-analysis.ts:697](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/ai-analysis.ts#L697) | Cannot verify openai#default timeout |
| 149 | `OPENAI-006` | [lib/ai-analysis.ts:942](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/ai-analysis.ts#L942) | Cannot verify openai#default timeout |
| 150 | `OPENAI-008` | [lib/ai-analysis.ts:942](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/ai-analysis.ts#L942) | Unresolved argument of openai#default |
| 151 | `OPENAI-009` | [lib/ai-analysis.ts:943](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/lib/ai-analysis.ts#L943) | Unresolved argument of openai#toStreamingFile |
| 152 | `REACT-014` | [app/hooks/use-session-setting.ts:46](https://github.com/BobSong-dev/finalexam-agent/blob/c2613e2b59a1de6c8425e6e3498a08be28d372c9/app/hooks/use-session-setting.ts#L46) | Unresolved argument of react#useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.0 | 0 | 162 | 144 | 1,225 |
| `react` | 19.2.8 | 0 | 84 | 1 | 0 |
| `openai` | 7.4.0 | 0 | 23 | 7 | 10 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **269** | **152** | **1,235** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 19 | 557 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 45 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 19 | 557 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 1 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 51 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 0 | 1 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 51 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 106 | 1 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 51 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 46 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 11 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 11 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 5 | 10 |
| [`OPENAI-008`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L676-L681) | 0 | 0 | 1 | 0 |
| [`OPENAI-009`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L63-L70) | 0 | 0 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 69 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@playwright/test`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint`, `eslint-config-next`, `prettier`, `server-only`, `tsx`, `typescript`, `typescript-eslint`, `unpdf`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BobSong-dev/finalexam-agent.git
cd finalexam-agent
git checkout c2613e2b59a1de6c8425e6e3498a08be28d372c9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
