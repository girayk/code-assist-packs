# EricCheng2222/vox-ambient-assistant

The scan reported no problems. 220 of the 4,371 checks stayed open.

| | |
|---|---|
| Project | [EricCheng2222/vox-ambient-assistant](https://github.com/EricCheng2222/vox-ambient-assistant) |
| Commit | [`c4146bf`](https://github.com/EricCheng2222/vox-ambient-assistant/tree/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 456 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,371 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,010 | The code follows the rule |
| Open | 220 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3,141 | The rule does not concern this place or the installed version |
| **Total** | **4,371** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EricCheng2222__vox-ambient-assistant.csv.gz](EricCheng2222__vox-ambient-assistant.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 104 | Another function builds it. |
| The call cannot be followed | 104 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 1 | It comes from other components or from a condition. |
| **Total** | **220** | |

<details>
<summary>All 220 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [lib/conversation-store.ts:298](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/lib/conversation-store.ts#L298) | Unresolved argument of drizzle-orm#sql.join |
| 2 | `DRIZZLE-006` | [lib/preference-store.ts:55](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/lib/preference-store.ts#L55) | Unresolved argument of drizzle-orm/d1#drizzle |
| 3 | `DRIZZLE-006` | [lib/profile-store.ts:213](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/lib/profile-store.ts#L213) | Unresolved argument of drizzle-orm/d1#drizzle |
| 4 | `DRIZZLE-006` | [lib/reminder-store.ts:280](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/lib/reminder-store.ts#L280) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 5 | `DRIZZLE-006` | [lib/social-state-store.ts:117](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/lib/social-state-store.ts#L117) | Unresolved argument of drizzle-orm/d1#drizzle |
| 6 | `DRIZZLE-018` | [lib/proactive-text-store.ts:80](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/lib/proactive-text-store.ts#L80) | Unresolved argument of drizzle-orm/d1#drizzle |
| 7 | `DRIZZLE-018` | [lib/today-store.ts:57](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/lib/today-store.ts#L57) | Unresolved argument of drizzle-orm/d1#drizzle |
| 8 | `DRIZZLE-018` | [lib/today-store.ts:92](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/lib/today-store.ts#L92) | Unresolved argument of drizzle-orm/d1#drizzle |
| 9 | `DRIZZLE-022` | [lib/mcp-client.ts:179](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/lib/mcp-client.ts#L179) | Cannot verify drizzle-orm/d1#drizzle set |
| 10 | `NEXT-HANDLER-001` | [app/api/answer-jobs/mac/route.ts:18](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/answer-jobs/mac/route.ts#L18) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [app/api/answer-jobs/route.ts:13](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/answer-jobs/route.ts#L13) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [app/api/answer-jobs/route.ts:60](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/answer-jobs/route.ts#L60) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [app/api/answer-jobs/tick/route.ts:10](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/answer-jobs/tick/route.ts#L10) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [app/api/attachments/route.ts:65](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/attachments/route.ts#L65) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/auth/route.ts:11](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/auth/route.ts#L11) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [app/api/auth/route.ts:23](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/auth/route.ts#L23) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [app/api/auth/route.ts:78](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/auth/route.ts#L78) | Unresolved result for DELETE |
| 18 | `NEXT-HANDLER-001` | [app/api/browser-agent/next/route.ts:18](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/browser-agent/next/route.ts#L18) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [app/api/connections/callback/route.ts:9](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/callback/route.ts#L9) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [app/api/connections/callback/route.ts:86](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/callback/route.ts#L86) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [app/api/connections/flashcards/route.ts:13](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/flashcards/route.ts#L13) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [app/api/connections/flashcards/route.ts:23](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/flashcards/route.ts#L23) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [app/api/connections/flashcards/route.ts:38](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/flashcards/route.ts#L38) | Unresolved result flow for DELETE |
| 24 | `NEXT-HANDLER-001` | [app/api/connections/mail/route.ts:15](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/mail/route.ts#L15) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [app/api/connections/mail/route.ts:33](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/mail/route.ts#L33) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [app/api/connections/mail/route.ts:58](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/mail/route.ts#L58) | Unresolved result flow for DELETE |
| 27 | `NEXT-HANDLER-001` | [app/api/connections/velo/route.ts:13](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/velo/route.ts#L13) | Unresolved result flow for GET |
| 28 | `NEXT-HANDLER-001` | [app/api/connections/velo/route.ts:23](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/velo/route.ts#L23) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [app/api/connections/velo/route.ts:38](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/velo/route.ts#L38) | Unresolved result flow for DELETE |
| 30 | `NEXT-HANDLER-001` | [app/api/conversation/read/route.ts:5](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/conversation/read/route.ts#L5) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [app/api/conversation/route.ts:12](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/conversation/route.ts#L12) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [app/api/conversation/route.ts:29](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/conversation/route.ts#L29) | Unresolved result flow for POST |
| 33 | `NEXT-HANDLER-001` | [app/api/conversation/route.ts:80](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/conversation/route.ts#L80) | Unresolved result flow for PATCH |
| 34 | `NEXT-HANDLER-001` | [app/api/conversation/route.ts:127](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/conversation/route.ts#L127) | Unresolved result flow for DELETE |
| 35 | `NEXT-HANDLER-001` | [app/api/device-commands/route.ts:15](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/device-commands/route.ts#L15) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [app/api/device-commands/route.ts:31](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/device-commands/route.ts#L31) | Unresolved result flow for POST |
| 37 | `NEXT-HANDLER-001` | [app/api/device-commands/route.ts:53](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/device-commands/route.ts#L53) | Unresolved result flow for PATCH |
| 38 | `NEXT-HANDLER-001` | [app/api/device-pairing/route.ts:30](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/device-pairing/route.ts#L30) | Unresolved result flow for GET |
| 39 | `NEXT-HANDLER-001` | [app/api/device-pairing/route.ts:40](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/device-pairing/route.ts#L40) | Unresolved result flow for POST |
| 40 | `NEXT-HANDLER-001` | [app/api/device-pairing/route.ts:89](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/device-pairing/route.ts#L89) | Unresolved result flow for DELETE |
| 41 | `NEXT-HANDLER-001` | [app/api/diagnostics/route.ts:6](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/diagnostics/route.ts#L6) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [app/api/files/route.ts:201](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/files/route.ts#L201) | Unresolved result flow for GET |
| 43 | `NEXT-HANDLER-001` | [app/api/files/route.ts:233](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/files/route.ts#L233) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [app/api/files/route.ts:364](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/files/route.ts#L364) | Unresolved result flow for DELETE |
| 45 | `NEXT-HANDLER-001` | [app/api/flashcards/study-token/route.ts:6](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/flashcards/study-token/route.ts#L6) | Unresolved result flow for POST |
| 46 | `NEXT-HANDLER-001` | [app/api/invites/route.ts:6](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/invites/route.ts#L6) | Unresolved result flow for GET |
| 47 | `NEXT-HANDLER-001` | [app/api/invites/route.ts:20](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/invites/route.ts#L20) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [app/api/jev-presence/route.ts:50](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/jev-presence/route.ts#L50) | Unresolved result flow for POST |
| 49 | `NEXT-HANDLER-001` | [app/api/jev-route/route.ts:240](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/jev-route/route.ts#L240) | Unresolved result flow for POST |
| 50 | `NEXT-HANDLER-001` | [app/api/locations/devices/route.ts:15](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/locations/devices/route.ts#L15) | Unresolved result flow for POST |
| 51 | `NEXT-HANDLER-001` | [app/api/locations/devices/route.ts:30](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/locations/devices/route.ts#L30) | Unresolved result flow for DELETE |
| 52 | `NEXT-HANDLER-001` | [app/api/locations/ping/route.ts:7](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/locations/ping/route.ts#L7) | Unresolved result flow for POST |
| 53 | `NEXT-HANDLER-001` | [app/api/locations/route.ts:5](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/locations/route.ts#L5) | Unresolved result flow for GET |
| 54 | `NEXT-HANDLER-001` | [app/api/mail/code/route.ts:19](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/mail/code/route.ts#L19) | Unresolved result flow for POST |
| 55 | `NEXT-HANDLER-001` | [app/api/mail/token/route.ts:6](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/mail/token/route.ts#L6) | Unresolved result flow for POST |
| 56 | `NEXT-HANDLER-001` | [app/api/memories/route.ts:41](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/memories/route.ts#L41) | Unresolved result flow for GET |
| 57 | `NEXT-HANDLER-001` | [app/api/memories/route.ts:56](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/memories/route.ts#L56) | Unresolved result flow for POST |
| 58 | `NEXT-HANDLER-001` | [app/api/memories/route.ts:180](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/memories/route.ts#L180) | Unresolved result flow for PATCH |
| 59 | `NEXT-HANDLER-001` | [app/api/memories/route.ts:226](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/memories/route.ts#L226) | Unresolved result flow for DELETE |
| 60 | `NEXT-HANDLER-001` | [app/api/oauth/authorization-server/route.ts:5](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/oauth/authorization-server/route.ts#L5) | Unresolved result for GET |
| 61 | `NEXT-HANDLER-001` | [app/api/oauth/authorize/route.ts:210](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/oauth/authorize/route.ts#L210) | Unresolved result flow for GET |
| 62 | `NEXT-HANDLER-001` | [app/api/oauth/authorize/route.ts:219](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/oauth/authorize/route.ts#L219) | Unresolved result flow for POST |
| 63 | `NEXT-HANDLER-001` | [app/api/oauth/register/route.ts:16](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/oauth/register/route.ts#L16) | Unresolved result flow for POST |
| 64 | `NEXT-HANDLER-001` | [app/api/oauth/token/route.ts:25](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/oauth/token/route.ts#L25) | Unresolved result flow for POST |
| 65 | `NEXT-HANDLER-001` | [app/api/oauth/userinfo/route.ts:8](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/oauth/userinfo/route.ts#L8) | Unresolved result flow for GET |
| 66 | `NEXT-HANDLER-001` | [app/api/openai/realtime-sip/internal/route.ts:63](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/openai/realtime-sip/internal/route.ts#L63) | Unresolved result flow for POST |
| 67 | `NEXT-HANDLER-001` | [app/api/openai/realtime-sip/route.ts:19](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/openai/realtime-sip/route.ts#L19) | Unresolved result flow for POST |
| 68 | `NEXT-HANDLER-001` | [app/api/panels/route.ts:82](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/panels/route.ts#L82) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [app/api/panels/route.ts:95](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/panels/route.ts#L95) | Unresolved result flow for POST |
| 70 | `NEXT-HANDLER-001` | [app/api/panels/route.ts:156](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/panels/route.ts#L156) | Unresolved result flow for PATCH |
| 71 | `NEXT-HANDLER-001` | [app/api/panels/route.ts:201](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/panels/route.ts#L201) | Unresolved result flow for DELETE |
| 72 | `NEXT-HANDLER-001` | [app/api/phone-assistant/route.ts:48](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/phone-assistant/route.ts#L48) | Unresolved result flow for GET |
| 73 | `NEXT-HANDLER-001` | [app/api/phone-assistant/route.ts:61](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/phone-assistant/route.ts#L61) | Unresolved result flow for POST |
| 74 | `NEXT-HANDLER-001` | [app/api/phone-assistant/route.ts:130](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/phone-assistant/route.ts#L130) | Unresolved result flow for PATCH |
| 75 | `NEXT-HANDLER-001` | [app/api/phone-assistant/route.ts:175](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/phone-assistant/route.ts#L175) | Unresolved result flow for DELETE |
| 76 | `NEXT-HANDLER-001` | [app/api/phone-assistant/texts/route.ts:31](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/phone-assistant/texts/route.ts#L31) | Unresolved result flow for GET |
| 77 | `NEXT-HANDLER-001` | [app/api/phone-assistant/texts/route.ts:53](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/phone-assistant/texts/route.ts#L53) | Unresolved result flow for POST |
| 78 | `NEXT-HANDLER-001` | [app/api/preferences/route.ts:16](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/preferences/route.ts#L16) | Unresolved result flow for GET |
| 79 | `NEXT-HANDLER-001` | [app/api/preferences/route.ts:34](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/preferences/route.ts#L34) | Unresolved result flow for PATCH |
| 80 | `NEXT-HANDLER-001` | [app/api/proactive/tick/route.ts:26](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/proactive/tick/route.ts#L26) | Unresolved result flow for POST |
| 81 | `NEXT-HANDLER-001` | [app/api/profile/consolidate/route.ts:9](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/profile/consolidate/route.ts#L9) | Unresolved result flow for POST |
| 82 | `NEXT-HANDLER-001` | [app/api/profile/nightly/route.ts:7](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/profile/nightly/route.ts#L7) | Unresolved result flow for POST |
| 83 | `NEXT-HANDLER-001` | [app/api/profile/route.ts:19](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/profile/route.ts#L19) | Unresolved result flow for GET |
| 84 | `NEXT-HANDLER-001` | [app/api/profile/route.ts:35](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/profile/route.ts#L35) | Unresolved result flow for PATCH |
| 85 | `NEXT-HANDLER-001` | [app/api/profile/route.ts:88](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/profile/route.ts#L88) | Unresolved result flow for DELETE |
| 86 | `NEXT-HANDLER-001` | [app/api/push/devices/route.ts:16](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/push/devices/route.ts#L16) | Unresolved result flow for GET |
| 87 | `NEXT-HANDLER-001` | [app/api/push/devices/route.ts:22](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/push/devices/route.ts#L22) | Unresolved result flow for POST |
| 88 | `NEXT-HANDLER-001` | [app/api/push/devices/route.ts:32](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/push/devices/route.ts#L32) | Unresolved result flow for DELETE |
| 89 | `NEXT-HANDLER-001` | [app/api/push/pending/route.ts:11](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/push/pending/route.ts#L11) | Unresolved result flow for GET |
| 90 | `NEXT-HANDLER-001` | [app/api/realtime-token/route.ts:14](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/realtime-token/route.ts#L14) | Unresolved result flow for POST |
| 91 | `NEXT-HANDLER-001` | [app/api/reason/route.ts:66](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reason/route.ts#L66) | Unresolved result flow for GET |
| 92 | `NEXT-HANDLER-001` | [app/api/reason/route.ts:72](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reason/route.ts#L72) | Unresolved result flow for POST |
| 93 | `NEXT-HANDLER-001` | [app/api/reminders/call-dispatch/route.ts:18](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/call-dispatch/route.ts#L18) | Unresolved result flow for POST |
| 94 | `NEXT-HANDLER-001` | [app/api/reminders/due/route.ts:4](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/due/route.ts#L4) | Unresolved result flow for POST |
| 95 | `NEXT-HANDLER-001` | [app/api/reminders/location-calls/route.ts:7](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/location-calls/route.ts#L7) | Unresolved result flow for GET |
| 96 | `NEXT-HANDLER-001` | [app/api/reminders/location-calls/route.ts:25](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/location-calls/route.ts#L25) | Unresolved result flow for POST |
| 97 | `NEXT-HANDLER-001` | [app/api/reminders/route.ts:67](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/route.ts#L67) | Unresolved result flow for GET |
| 98 | `NEXT-HANDLER-001` | [app/api/reminders/route.ts:82](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/route.ts#L82) | Unresolved result flow for POST |
| 99 | `NEXT-HANDLER-001` | [app/api/reminders/route.ts:243](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/route.ts#L243) | Unresolved result flow for PATCH |
| 100 | `NEXT-HANDLER-001` | [app/api/reminders/route.ts:347](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/route.ts#L347) | Unresolved result flow for DELETE |
| 101 | `NEXT-HANDLER-001` | [app/api/speech/route.ts:12](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/speech/route.ts#L12) | Unresolved result flow for POST |
| 102 | `NEXT-HANDLER-001` | [app/api/stage/facts/route.ts:24](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/stage/facts/route.ts#L24) | Unresolved result flow for POST |
| 103 | `NEXT-HANDLER-001` | [app/api/stage/page/route.ts:29](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/stage/page/route.ts#L29) | Unresolved result flow for GET |
| 104 | `NEXT-HANDLER-001` | [app/api/stage/recent/route.ts:13](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/stage/recent/route.ts#L13) | Unresolved result flow for GET |
| 105 | `NEXT-HANDLER-001` | [app/api/stage/recent/route.ts:19](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/stage/recent/route.ts#L19) | Unresolved result flow for POST |
| 106 | `NEXT-HANDLER-001` | [app/api/stage/recent/route.ts:37](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/stage/recent/route.ts#L37) | Unresolved result flow for DELETE |
| 107 | `NEXT-HANDLER-001` | [app/api/today/route.ts:7](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/today/route.ts#L7) | Unresolved result flow for GET |
| 108 | `NEXT-HANDLER-001` | [app/api/trip/route.ts:11](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/trip/route.ts#L11) | Unresolved result flow for GET |
| 109 | `NEXT-HANDLER-001` | [app/api/twilio/greeting/route.ts:3](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/twilio/greeting/route.ts#L3) | Unresolved result flow for POST |
| 110 | `NEXT-HANDLER-001` | [app/api/twilio/sms/route.ts:12](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/twilio/sms/route.ts#L12) | Unresolved result flow for POST |
| 111 | `NEXT-HANDLER-001` | [app/api/twilio/voice/route.ts:39](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/twilio/voice/route.ts#L39) | Unresolved result flow for POST |
| 112 | `NEXT-HANDLER-001` | [app/api/velo/token/route.ts:6](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/velo/token/route.ts#L6) | Unresolved result flow for POST |
| 113 | `NEXT-HANDLER-001` | [app/api/weather/route.ts:26](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/weather/route.ts#L26) | Unresolved result flow for GET |
| 114 | `NEXT-ISR-001` | [app/api/answer-jobs/mac/route.ts:18](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/answer-jobs/mac/route.ts#L18) | Unresolved invocation target |
| 115 | `NEXT-ISR-001` | [app/api/answer-jobs/route.ts:13](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/answer-jobs/route.ts#L13) | Unresolved invocation target |
| 116 | `NEXT-ISR-001` | [app/api/answer-jobs/route.ts:60](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/answer-jobs/route.ts#L60) | Unresolved invocation target |
| 117 | `NEXT-ISR-001` | [app/api/answer-jobs/tick/route.ts:10](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/answer-jobs/tick/route.ts#L10) | Unresolved invocation target |
| 118 | `NEXT-ISR-001` | [app/api/attachments/route.ts:65](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/attachments/route.ts#L65) | Unresolved invocation target |
| 119 | `NEXT-ISR-001` | [app/api/auth/route.ts:11](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/auth/route.ts#L11) | Unresolved invocation target |
| 120 | `NEXT-ISR-001` | [app/api/auth/route.ts:23](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/auth/route.ts#L23) | Unresolved invocation target |
| 121 | `NEXT-ISR-001` | [app/api/auth/route.ts:77](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/auth/route.ts#L77) | Unresolved invocation target |
| 122 | `NEXT-ISR-001` | [app/api/browser-agent/next/route.ts:18](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/browser-agent/next/route.ts#L18) | Unresolved invocation target |
| 123 | `NEXT-ISR-001` | [app/api/connections/callback/route.ts:9](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/callback/route.ts#L9) | Unresolved invocation target |
| 124 | `NEXT-ISR-001` | [app/api/connections/callback/route.ts:86](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/callback/route.ts#L86) | Unresolved invocation target |
| 125 | `NEXT-ISR-001` | [app/api/connections/flashcards/route.ts:13](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/flashcards/route.ts#L13) | Unresolved invocation target |
| 126 | `NEXT-ISR-001` | [app/api/connections/flashcards/route.ts:23](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/flashcards/route.ts#L23) | Unsupported invocation path |
| 127 | `NEXT-ISR-001` | [app/api/connections/flashcards/route.ts:38](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/flashcards/route.ts#L38) | Unresolved invocation target |
| 128 | `NEXT-ISR-001` | [app/api/connections/mail/route.ts:15](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/mail/route.ts#L15) | Unsupported invocation path |
| 129 | `NEXT-ISR-001` | [app/api/connections/mail/route.ts:33](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/mail/route.ts#L33) | Unsupported invocation path |
| 130 | `NEXT-ISR-001` | [app/api/connections/mail/route.ts:58](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/mail/route.ts#L58) | Unresolved invocation target |
| 131 | `NEXT-ISR-001` | [app/api/connections/velo/route.ts:13](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/velo/route.ts#L13) | Unresolved invocation target |
| 132 | `NEXT-ISR-001` | [app/api/connections/velo/route.ts:23](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/velo/route.ts#L23) | Unsupported invocation path |
| 133 | `NEXT-ISR-001` | [app/api/connections/velo/route.ts:38](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/connections/velo/route.ts#L38) | Unresolved invocation target |
| 134 | `NEXT-ISR-001` | [app/api/conversation/read/route.ts:5](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/conversation/read/route.ts#L5) | Unresolved invocation target |
| 135 | `NEXT-ISR-001` | [app/api/conversation/route.ts:12](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/conversation/route.ts#L12) | Unsupported invocation path |
| 136 | `NEXT-ISR-001` | [app/api/conversation/route.ts:29](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/conversation/route.ts#L29) | Unresolved invocation target |
| 137 | `NEXT-ISR-001` | [app/api/conversation/route.ts:80](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/conversation/route.ts#L80) | Unsupported invocation path |
| 138 | `NEXT-ISR-001` | [app/api/conversation/route.ts:127](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/conversation/route.ts#L127) | Unsupported invocation path |
| 139 | `NEXT-ISR-001` | [app/api/device-commands/route.ts:15](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/device-commands/route.ts#L15) | Unresolved invocation target |
| 140 | `NEXT-ISR-001` | [app/api/device-commands/route.ts:31](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/device-commands/route.ts#L31) | Unresolved invocation target |
| 141 | `NEXT-ISR-001` | [app/api/device-commands/route.ts:53](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/device-commands/route.ts#L53) | Unresolved invocation target |
| 142 | `NEXT-ISR-001` | [app/api/device-pairing/route.ts:30](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/device-pairing/route.ts#L30) | Unresolved invocation target |
| 143 | `NEXT-ISR-001` | [app/api/device-pairing/route.ts:40](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/device-pairing/route.ts#L40) | Unresolved invocation target |
| 144 | `NEXT-ISR-001` | [app/api/device-pairing/route.ts:89](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/device-pairing/route.ts#L89) | Unresolved invocation target |
| 145 | `NEXT-ISR-001` | [app/api/diagnostics/route.ts:6](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/diagnostics/route.ts#L6) | Unresolved invocation target |
| 146 | `NEXT-ISR-001` | [app/api/files/route.ts:201](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/files/route.ts#L201) | Unsupported invocation path |
| 147 | `NEXT-ISR-001` | [app/api/files/route.ts:233](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/files/route.ts#L233) | Unresolved invocation target |
| 148 | `NEXT-ISR-001` | [app/api/files/route.ts:364](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/files/route.ts#L364) | Unresolved invocation target |
| 149 | `NEXT-ISR-001` | [app/api/flashcards/study-token/route.ts:6](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/flashcards/study-token/route.ts#L6) | Unresolved invocation target |
| 150 | `NEXT-ISR-001` | [app/api/invites/route.ts:6](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/invites/route.ts#L6) | Unsupported invocation path |
| 151 | `NEXT-ISR-001` | [app/api/invites/route.ts:20](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/invites/route.ts#L20) | Unresolved invocation target |
| 152 | `NEXT-ISR-001` | [app/api/jev-presence/route.ts:50](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/jev-presence/route.ts#L50) | Unresolved invocation target |
| 153 | `NEXT-ISR-001` | [app/api/jev-route/route.ts:240](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/jev-route/route.ts#L240) | Unsupported invocation expression |
| 154 | `NEXT-ISR-001` | [app/api/locations/devices/route.ts:15](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/locations/devices/route.ts#L15) | Unresolved invocation target |
| 155 | `NEXT-ISR-001` | [app/api/locations/devices/route.ts:30](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/locations/devices/route.ts#L30) | Unresolved invocation target |
| 156 | `NEXT-ISR-001` | [app/api/locations/ping/route.ts:7](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/locations/ping/route.ts#L7) | Unresolved invocation target |
| 157 | `NEXT-ISR-001` | [app/api/locations/route.ts:5](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/locations/route.ts#L5) | Unsupported invocation path |
| 158 | `NEXT-ISR-001` | [app/api/mail/code/route.ts:19](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/mail/code/route.ts#L19) | Unresolved invocation target |
| 159 | `NEXT-ISR-001` | [app/api/mail/token/route.ts:6](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/mail/token/route.ts#L6) | Unresolved invocation target |
| 160 | `NEXT-ISR-001` | [app/api/memories/route.ts:41](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/memories/route.ts#L41) | Unsupported invocation path |
| 161 | `NEXT-ISR-001` | [app/api/memories/route.ts:56](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/memories/route.ts#L56) | Unresolved invocation target |
| 162 | `NEXT-ISR-001` | [app/api/memories/route.ts:180](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/memories/route.ts#L180) | Unresolved invocation target |
| 163 | `NEXT-ISR-001` | [app/api/memories/route.ts:226](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/memories/route.ts#L226) | Unresolved invocation target |
| 164 | `NEXT-ISR-001` | [app/api/oauth/authorization-server/route.ts:4](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/oauth/authorization-server/route.ts#L4) | Unresolved invocation target |
| 165 | `NEXT-ISR-001` | [app/api/oauth/authorize/route.ts:210](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/oauth/authorize/route.ts#L210) | Unsupported invocation expression |
| 166 | `NEXT-ISR-001` | [app/api/oauth/authorize/route.ts:219](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/oauth/authorize/route.ts#L219) | Unresolved invocation target |
| 167 | `NEXT-ISR-001` | [app/api/oauth/register/route.ts:16](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/oauth/register/route.ts#L16) | Unresolved invocation target |
| 168 | `NEXT-ISR-001` | [app/api/oauth/token/route.ts:25](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/oauth/token/route.ts#L25) | Unresolved invocation target |
| 169 | `NEXT-ISR-001` | [app/api/oauth/userinfo/route.ts:8](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/oauth/userinfo/route.ts#L8) | Unresolved invocation target |
| 170 | `NEXT-ISR-001` | [app/api/openai/realtime-sip/internal/route.ts:63](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/openai/realtime-sip/internal/route.ts#L63) | Unresolved invocation target |
| 171 | `NEXT-ISR-001` | [app/api/openai/realtime-sip/route.ts:19](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/openai/realtime-sip/route.ts#L19) | Unresolved invocation target |
| 172 | `NEXT-ISR-001` | [app/api/panels/route.ts:82](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/panels/route.ts#L82) | Unsupported invocation path |
| 173 | `NEXT-ISR-001` | [app/api/panels/route.ts:95](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/panels/route.ts#L95) | Unresolved invocation target |
| 174 | `NEXT-ISR-001` | [app/api/panels/route.ts:156](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/panels/route.ts#L156) | Unresolved invocation target |
| 175 | `NEXT-ISR-001` | [app/api/panels/route.ts:201](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/panels/route.ts#L201) | Unresolved invocation target |
| 176 | `NEXT-ISR-001` | [app/api/phone-assistant/route.ts:48](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/phone-assistant/route.ts#L48) | Unresolved invocation target |
| 177 | `NEXT-ISR-001` | [app/api/phone-assistant/route.ts:61](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/phone-assistant/route.ts#L61) | Unresolved invocation target |
| 178 | `NEXT-ISR-001` | [app/api/phone-assistant/route.ts:130](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/phone-assistant/route.ts#L130) | Unresolved invocation target |
| 179 | `NEXT-ISR-001` | [app/api/phone-assistant/route.ts:175](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/phone-assistant/route.ts#L175) | Unresolved invocation target |
| 180 | `NEXT-ISR-001` | [app/api/phone-assistant/texts/route.ts:31](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/phone-assistant/texts/route.ts#L31) | Unresolved invocation target |
| 181 | `NEXT-ISR-001` | [app/api/phone-assistant/texts/route.ts:53](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/phone-assistant/texts/route.ts#L53) | Unresolved invocation target |
| 182 | `NEXT-ISR-001` | [app/api/preferences/route.ts:16](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/preferences/route.ts#L16) | Unsupported invocation path |
| 183 | `NEXT-ISR-001` | [app/api/preferences/route.ts:34](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/preferences/route.ts#L34) | Unresolved invocation target |
| 184 | `NEXT-ISR-001` | [app/api/proactive/tick/route.ts:26](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/proactive/tick/route.ts#L26) | Unresolved invocation target |
| 185 | `NEXT-ISR-001` | [app/api/profile/consolidate/route.ts:9](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/profile/consolidate/route.ts#L9) | Unresolved invocation target |
| 186 | `NEXT-ISR-001` | [app/api/profile/nightly/route.ts:7](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/profile/nightly/route.ts#L7) | Unsupported invocation path |
| 187 | `NEXT-ISR-001` | [app/api/profile/route.ts:19](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/profile/route.ts#L19) | Unsupported invocation path |
| 188 | `NEXT-ISR-001` | [app/api/profile/route.ts:35](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/profile/route.ts#L35) | Unresolved invocation target |
| 189 | `NEXT-ISR-001` | [app/api/profile/route.ts:88](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/profile/route.ts#L88) | Unsupported invocation path |
| 190 | `NEXT-ISR-001` | [app/api/push/devices/route.ts:16](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/push/devices/route.ts#L16) | Unresolved invocation target |
| 191 | `NEXT-ISR-001` | [app/api/push/devices/route.ts:22](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/push/devices/route.ts#L22) | Unresolved invocation target |
| 192 | `NEXT-ISR-001` | [app/api/push/devices/route.ts:32](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/push/devices/route.ts#L32) | Unresolved invocation target |
| 193 | `NEXT-ISR-001` | [app/api/push/pending/route.ts:11](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/push/pending/route.ts#L11) | Unresolved invocation target |
| 194 | `NEXT-ISR-001` | [app/api/realtime-token/route.ts:14](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/realtime-token/route.ts#L14) | Unresolved invocation target |
| 195 | `NEXT-ISR-001` | [app/api/reason/route.ts:66](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reason/route.ts#L66) | Unresolved invocation target |
| 196 | `NEXT-ISR-001` | [app/api/reason/route.ts:72](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reason/route.ts#L72) | Unresolved invocation target |
| 197 | `NEXT-ISR-001` | [app/api/reminders/call-dispatch/route.ts:18](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/call-dispatch/route.ts#L18) | Unsupported invocation path |
| 198 | `NEXT-ISR-001` | [app/api/reminders/due/route.ts:4](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/due/route.ts#L4) | Unsupported invocation path |
| 199 | `NEXT-ISR-001` | [app/api/reminders/location-calls/route.ts:7](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/location-calls/route.ts#L7) | Unsupported invocation path |
| 200 | `NEXT-ISR-001` | [app/api/reminders/location-calls/route.ts:25](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/location-calls/route.ts#L25) | Unresolved invocation target |
| 201 | `NEXT-ISR-001` | [app/api/reminders/route.ts:67](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/route.ts#L67) | Unsupported invocation path |
| 202 | `NEXT-ISR-001` | [app/api/reminders/route.ts:82](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/route.ts#L82) | Unresolved invocation target |
| 203 | `NEXT-ISR-001` | [app/api/reminders/route.ts:243](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/route.ts#L243) | Unresolved invocation target |
| 204 | `NEXT-ISR-001` | [app/api/reminders/route.ts:347](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/reminders/route.ts#L347) | Unresolved invocation target |
| 205 | `NEXT-ISR-001` | [app/api/speech/route.ts:12](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/speech/route.ts#L12) | Unresolved invocation target |
| 206 | `NEXT-ISR-001` | [app/api/stage/facts/route.ts:24](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/stage/facts/route.ts#L24) | Unresolved invocation target |
| 207 | `NEXT-ISR-001` | [app/api/stage/page/route.ts:29](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/stage/page/route.ts#L29) | Unsupported invocation path |
| 208 | `NEXT-ISR-001` | [app/api/stage/recent/route.ts:13](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/stage/recent/route.ts#L13) | Unresolved invocation target |
| 209 | `NEXT-ISR-001` | [app/api/stage/recent/route.ts:19](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/stage/recent/route.ts#L19) | Unresolved invocation target |
| 210 | `NEXT-ISR-001` | [app/api/stage/recent/route.ts:37](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/stage/recent/route.ts#L37) | Unresolved invocation target |
| 211 | `NEXT-ISR-001` | [app/api/today/route.ts:7](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/today/route.ts#L7) | Unresolved invocation target |
| 212 | `NEXT-ISR-001` | [app/api/trip/route.ts:11](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/trip/route.ts#L11) | Unresolved invocation target |
| 213 | `NEXT-ISR-001` | [app/api/twilio/greeting/route.ts:3](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/twilio/greeting/route.ts#L3) | Unsupported invocation expression |
| 214 | `NEXT-ISR-001` | [app/api/twilio/sms/route.ts:12](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/twilio/sms/route.ts#L12) | Unsupported invocation expression |
| 215 | `NEXT-ISR-001` | [app/api/twilio/voice/route.ts:39](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/twilio/voice/route.ts#L39) | Unsupported invocation expression |
| 216 | `NEXT-ISR-001` | [app/api/velo/token/route.ts:6](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/velo/token/route.ts#L6) | Unresolved invocation target |
| 217 | `NEXT-ISR-001` | [app/api/weather/route.ts:26](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/api/weather/route.ts#L26) | Unresolved invocation target |
| 218 | `NEXT-SCRIPT-001` | [app/page.tsx:1](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/app/page.tsx#L1) | Unsupported view flow |
| 219 | `RHF-001` | [components/ui/form.tsx:40](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 220 | `RHF-010` | [components/ui/form.tsx:40](https://github.com/EricCheng2222/vox-ambient-assistant/blob/c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.4 | 0 | 230 | 209 | 3,135 |
| `drizzle-orm` | 0.45.2 | 0 | 522 | 9 | 0 |
| `react` | 19.2.6 | 0 | 250 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 6 |
| `openai` | 7.23.0 | 0 | 4 | 0 | 0 |
| `react-hook-form` | 7.85.0 | 0 | 1 | 2 | 0 |
| `@vitejs/plugin-react` | 6.0.2 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.6 | 0 | 1 | 0 | 0 |
| `vite` | 8.0.13 | 0 | 1 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,010** | **220** | **3,141** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 33 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 33 | 4 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 422 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 29 | 3 | 0 |
| [`DRIZZLE-022`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/query-builders/insert.ts#L348-L366) | 0 | 5 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 1,478 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 61 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 1,478 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 2 | 104 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 2 | 104 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 157 | 0 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 106 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 62 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`OPENAI-007`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/resources/webhooks/webhooks.ts#L198-L245) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 104 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 130 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 2 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `date-fns`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ag-ui/core`, `@ag-ui/encoder`, `@base-ui/react`, `@cloudflare/vite-plugin`, `@cloudflare/workers-types`, `@hookform/resolvers`, `@modelcontextprotocol/sdk`, `@openai/codex-sdk`, `@shadcn/react`, `@tailwindcss/postcss`, `@types/leaflet`, `@types/node`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-rsc`, `bonjour-service`, `class-variance-authority`, `clsx`, `cmdk`, `drizzle-kit`, `electron`, `electron-builder`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `fflate`, `input-otp`, `leaflet`, `lucide-react`, `mqtt`, `next-themes`, `qrcode`, `radix-ui`, `react-day-picker`, `react-resizable-panels`, `react-server-dom-webpack`, `recharts`, `sherpa-onnx-node`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `vaul`, `vinext`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EricCheng2222/vox-ambient-assistant.git
cd vox-ambient-assistant
git checkout c4146bfe796edccb8fe4a1dbea4bd9a9fe53fb3c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
