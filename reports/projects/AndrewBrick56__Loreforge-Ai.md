# AndrewBrick56/Loreforge-Ai

The scan reported no problems. 81 of the 1,154 checks stayed open.

| | |
|---|---|
| Project | [AndrewBrick56/Loreforge-Ai](https://github.com/AndrewBrick56/Loreforge-Ai) |
| Commit | [`70e1b89`](https://github.com/AndrewBrick56/Loreforge-Ai/tree/70e1b8961ed1b8800f3143d7940b5df037df880e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 146 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,154 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 209 | The code follows the rule |
| Open | 81 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 864 | The rule does not concern this place or the installed version |
| **Total** | **1,154** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AndrewBrick56__Loreforge-Ai.csv](AndrewBrick56__Loreforge-Ai.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 29 | Another function builds it. |
| The call cannot be followed | 29 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 18 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **81** | |

<details>
<summary>All 81 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [src/app/api/launch-projects/route.ts:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/launch-projects/route.ts#L1) | Ambiguous owners in src/app/api/launch-projects |
| 2 | `NEXT-FETCH-001` | [src/app/account/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/account/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/c/\[id\]/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/c/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/characters/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/characters/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/explore/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/explore/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/launch-kit/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/launch-kit/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/launchpads/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/launchpads/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/login/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/login/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/tokens/\[mint\]/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/tokens/%5Bmint%5D/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/u/\[username\]/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/u/%5Busername%5D/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-HANDLER-001` | [src/app/api/characters/\[id\]/brand/route.ts:29](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/brand/route.ts#L29) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [src/app/api/characters/\[id\]/like/route.ts:7](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/like/route.ts#L7) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [src/app/api/characters/\[id\]/route.ts:22](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/route.ts#L22) | Unresolved result flow for PATCH |
| 14 | `NEXT-HANDLER-001` | [src/app/api/characters/\[id\]/route.ts:77](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/route.ts#L77) | Unresolved result flow for DELETE |
| 15 | `NEXT-HANDLER-001` | [src/app/api/characters/\[id\]/scenes/route.ts:32](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/scenes/route.ts#L32) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [src/app/api/characters/\[id\]/token-ideas/route.ts:10](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/token-ideas/route.ts#L10) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [src/app/api/characters/\[id\]/token/preview/route.ts:18](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/token/preview/route.ts#L18) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [src/app/api/characters/\[id\]/token/route.ts:56](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/token/route.ts#L56) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [src/app/api/characters/\[id\]/token/route.ts:165](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/token/route.ts#L165) | Unresolved result flow for DELETE |
| 20 | `NEXT-HANDLER-001` | [src/app/api/characters/\[id\]/token/route.ts:203](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/token/route.ts#L203) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [src/app/api/characters/\[id\]/view/route.ts:19](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/view/route.ts#L19) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [src/app/api/characters/route.ts:45](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/route.ts#L45) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [src/app/api/cron/cleanup-pending/route.ts:29](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/cron/cleanup-pending/route.ts#L29) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/api/generate/route.ts:76](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/generate/route.ts#L76) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [src/app/api/identity/route.ts:34](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/identity/route.ts#L34) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [src/app/api/launch-projects/route.ts:35](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/launch-projects/route.ts#L35) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [src/app/api/launch-projects/route.ts:70](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/launch-projects/route.ts#L70) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [src/app/api/launch-projects/route.tsx:24](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/launch-projects/route.tsx#L24) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/api/launch-projects/route.tsx:59](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/launch-projects/route.tsx#L59) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [src/app/api/launchpads/\[launchpadId\]/handoff/route.ts:29](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/launchpads/%5BlaunchpadId%5D/handoff/route.ts#L29) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [src/app/api/profile/route.ts:22](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/profile/route.ts#L22) | Unresolved result flow for PATCH |
| 32 | `NEXT-HANDLER-001` | [src/app/api/tokens/\[mint\]/route.ts:8](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/tokens/%5Bmint%5D/route.ts#L8) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [src/app/api/tokens/route.ts:7](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/tokens/route.ts#L7) | Unresolved result flow for GET |
| 34 | `NEXT-HANDLER-001` | [src/app/api/wallet/challenge/route.ts:10](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/wallet/challenge/route.ts#L10) | Unresolved result flow for POST |
| 35 | `NEXT-HANDLER-001` | [src/app/api/wallet/link/route.ts:8](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/wallet/link/route.ts#L8) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [src/app/api/wallet/link/route.ts:30](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/wallet/link/route.ts#L30) | Unresolved result flow for DELETE |
| 37 | `NEXT-HANDLER-001` | [src/app/api/wallet/token-ownership/route.ts:49](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/wallet/token-ownership/route.ts#L49) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [src/app/api/wallet/verify/route.ts:12](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/wallet/verify/route.ts#L12) | Unresolved result flow for POST |
| 39 | `NEXT-HANDLER-001` | [src/app/auth/callback/route.ts:7](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/auth/callback/route.ts#L7) | Unresolved result flow for GET |
| 40 | `NEXT-ISR-001` | [src/app/api/characters/\[id\]/brand/route.ts:29](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/brand/route.ts#L29) | Unresolved invocation target |
| 41 | `NEXT-ISR-001` | [src/app/api/characters/\[id\]/like/route.ts:7](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/like/route.ts#L7) | Unresolved invocation target |
| 42 | `NEXT-ISR-001` | [src/app/api/characters/\[id\]/route.ts:22](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/route.ts#L22) | Unresolved invocation target |
| 43 | `NEXT-ISR-001` | [src/app/api/characters/\[id\]/route.ts:77](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/route.ts#L77) | Unresolved invocation target |
| 44 | `NEXT-ISR-001` | [src/app/api/characters/\[id\]/scenes/route.ts:32](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/scenes/route.ts#L32) | Unresolved invocation target |
| 45 | `NEXT-ISR-001` | [src/app/api/characters/\[id\]/token-ideas/route.ts:10](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/token-ideas/route.ts#L10) | Unresolved invocation target |
| 46 | `NEXT-ISR-001` | [src/app/api/characters/\[id\]/token/preview/route.ts:18](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/token/preview/route.ts#L18) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [src/app/api/characters/\[id\]/token/route.ts:56](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/token/route.ts#L56) | Unresolved invocation target |
| 48 | `NEXT-ISR-001` | [src/app/api/characters/\[id\]/token/route.ts:165](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/token/route.ts#L165) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [src/app/api/characters/\[id\]/token/route.ts:203](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/token/route.ts#L203) | Unresolved invocation target |
| 50 | `NEXT-ISR-001` | [src/app/api/characters/\[id\]/view/route.ts:19](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/%5Bid%5D/view/route.ts#L19) | Unresolved invocation target |
| 51 | `NEXT-ISR-001` | [src/app/api/characters/route.ts:45](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/characters/route.ts#L45) | Unresolved invocation target |
| 52 | `NEXT-ISR-001` | [src/app/api/cron/cleanup-pending/route.ts:29](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/cron/cleanup-pending/route.ts#L29) | Unresolved invocation target |
| 53 | `NEXT-ISR-001` | [src/app/api/generate/route.ts:76](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/generate/route.ts#L76) | Unsupported invocation path |
| 54 | `NEXT-ISR-001` | [src/app/api/identity/route.ts:34](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/identity/route.ts#L34) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [src/app/api/launch-projects/route.ts:35](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/launch-projects/route.ts#L35) | Unresolved invocation target |
| 56 | `NEXT-ISR-001` | [src/app/api/launch-projects/route.ts:70](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/launch-projects/route.ts#L70) | Unresolved invocation target |
| 57 | `NEXT-ISR-001` | [src/app/api/launch-projects/route.tsx:24](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/launch-projects/route.tsx#L24) | Unresolved invocation target |
| 58 | `NEXT-ISR-001` | [src/app/api/launch-projects/route.tsx:59](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/launch-projects/route.tsx#L59) | Unresolved invocation target |
| 59 | `NEXT-ISR-001` | [src/app/api/launchpads/\[launchpadId\]/handoff/route.ts:29](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/launchpads/%5BlaunchpadId%5D/handoff/route.ts#L29) | Unresolved invocation target |
| 60 | `NEXT-ISR-001` | [src/app/api/profile/route.ts:22](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/profile/route.ts#L22) | Unresolved invocation target |
| 61 | `NEXT-ISR-001` | [src/app/api/tokens/\[mint\]/route.ts:8](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/tokens/%5Bmint%5D/route.ts#L8) | Unresolved invocation target |
| 62 | `NEXT-ISR-001` | [src/app/api/tokens/route.ts:7](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/tokens/route.ts#L7) | Unresolved invocation target |
| 63 | `NEXT-ISR-001` | [src/app/api/wallet/challenge/route.ts:10](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/wallet/challenge/route.ts#L10) | Unsupported invocation path |
| 64 | `NEXT-ISR-001` | [src/app/api/wallet/link/route.ts:8](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/wallet/link/route.ts#L8) | Unresolved invocation target |
| 65 | `NEXT-ISR-001` | [src/app/api/wallet/link/route.ts:30](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/wallet/link/route.ts#L30) | Unresolved invocation target |
| 66 | `NEXT-ISR-001` | [src/app/api/wallet/token-ownership/route.ts:49](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/wallet/token-ownership/route.ts#L49) | Unsupported invocation path |
| 67 | `NEXT-ISR-001` | [src/app/api/wallet/verify/route.ts:12](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/api/wallet/verify/route.ts#L12) | Unresolved invocation target |
| 68 | `NEXT-ISR-001` | [src/app/auth/callback/route.ts:7](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/auth/callback/route.ts#L7) | Unresolved invocation target |
| 69 | `NEXT-LINK-001` | [src/components/layout/site-header.tsx:37](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/components/layout/site-header.tsx#L37) | Cannot verify next/link#default href, as |
| 70 | `NEXT-LINK-001` | [src/components/layout/site-header.tsx:65](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/components/layout/site-header.tsx#L65) | Cannot verify next/link#default href, as |
| 71 | `NEXT-RSC-001` | [src/app/account/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/account/page.tsx#L1) | Unresolved nested view calls |
| 72 | `NEXT-RSC-001` | [src/app/c/\[id\]/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/c/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 73 | `NEXT-RSC-001` | [src/app/characters/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/characters/page.tsx#L1) | Unresolved nested view calls |
| 74 | `NEXT-RSC-001` | [src/app/explore/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/explore/page.tsx#L1) | Unresolved nested view calls |
| 75 | `NEXT-RSC-001` | [src/app/launch-kit/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/launch-kit/page.tsx#L1) | Unresolved nested view calls |
| 76 | `NEXT-RSC-001` | [src/app/launchpads/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/launchpads/page.tsx#L1) | Unresolved nested view calls |
| 77 | `NEXT-RSC-001` | [src/app/login/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/login/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-RSC-001` | [src/app/tokens/\[mint\]/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/tokens/%5Bmint%5D/page.tsx#L1) | Unresolved nested view calls |
| 79 | `NEXT-RSC-001` | [src/app/u/\[username\]/page.tsx:1](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/app/u/%5Busername%5D/page.tsx#L1) | Unresolved nested view calls |
| 80 | `SUPABASE-002` | [src/lib/supabase/server.ts:37](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/lib/supabase/server.ts#L37) | Unresolved argument of @supabase/supabase-js#createClient |
| 81 | `SUPABASE-003` | [src/lib/supabase/server.ts:37](https://github.com/AndrewBrick56/Loreforge-Ai/blob/70e1b8961ed1b8800f3143d7940b5df037df880e/src/lib/supabase/server.ts#L37) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.2 | 0 | 168 | 79 | 719 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 145 |
| `react` | 19.2.8 | 0 | 38 | 0 | 0 |
| `@supabase/supabase-js` | 2.117.2 | 0 | 1 | 2 | 0 |
| `openai` | 7.23.0 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **209** | **81** | **864** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 304 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 33 | 1 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 304 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 26 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 9 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 9 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 29 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 29 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 40 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 13 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 65 | 9 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 29 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 36 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 12 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 23 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 26 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 20 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 4 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 95 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource-variable/orbitron`, `@fontsource-variable/space-grotesk`, `@jup-ag/jup-mobile-adapter`, `@reown/appkit`, `@reown/appkit-adapter-solana`, `@reown/appkit-wallet-button`, `@solana/wallet-adapter-base`, `@solana/wallet-adapter-react`, `@solana/wallet-adapter-react-ui`, `@solana/web3.js`, `@supabase/ssr`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `clsx`, `eslint`, `eslint-config-next`, `framer-motion`, `lucide-react`, `server-only`, `supabase`, `tailwind-merge`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AndrewBrick56/Loreforge-Ai.git
cd Loreforge-Ai
git checkout 70e1b8961ed1b8800f3143d7940b5df037df880e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
