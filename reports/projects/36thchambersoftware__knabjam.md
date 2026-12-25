# 36thchambersoftware/knabjam

The scan reported no problems. 119 of the 477 checks stayed open.

| | |
|---|---|
| Project | [36thchambersoftware/knabjam](https://github.com/36thchambersoftware/knabjam) |
| Commit | [`558b094`](https://github.com/36thchambersoftware/knabjam/tree/558b09415bdee44e1223db85cfc868371a5a0dd2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 48 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 477 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 125 | The code follows the rule |
| Open | 119 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 233 | The rule does not concern this place or the installed version |
| **Total** | **477** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [36thchambersoftware__knabjam.csv](36thchambersoftware__knabjam.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 104 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 11 | Another function builds it. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **119** | |

<details>
<summary>All 119 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [apps/web/src/server/auth.ts:57](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/server/auth.ts#L57) | Cannot verify better-auth#betterAuth secret |
| 2 | `JOSE-002` | [apps/web/src/server/realtime.ts:24](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/server/realtime.ts#L24) | Unresolved argument of jose#importJWK |
| 3 | `NEXT-FETCH-001` | [apps/web/src/app/page.tsx:1](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-HANDLER-001` | [apps/web/src/app/api/\[\[...route\]\]/route.ts:2](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/api/%5B%5B...route%5D%5D/route.ts#L2) | Unresolved entry DELETE |
| 5 | `NEXT-HANDLER-001` | [apps/web/src/app/api/\[\[...route\]\]/route.ts:3](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/api/%5B%5B...route%5D%5D/route.ts#L3) | Unresolved entry GET |
| 6 | `NEXT-HANDLER-001` | [apps/web/src/app/api/\[\[...route\]\]/route.ts:4](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/api/%5B%5B...route%5D%5D/route.ts#L4) | Unresolved entry PATCH |
| 7 | `NEXT-HANDLER-001` | [apps/web/src/app/api/\[\[...route\]\]/route.ts:5](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/api/%5B%5B...route%5D%5D/route.ts#L5) | Unresolved entry POST |
| 8 | `NEXT-HANDLER-001` | [apps/web/src/app/api/\[\[...route\]\]/route.ts:6](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/api/%5B%5B...route%5D%5D/route.ts#L6) | Unresolved entry PUT |
| 9 | `NEXT-HANDLER-001` | [apps/web/src/app/api/internal/outbox/route.ts:41](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/api/internal/outbox/route.ts#L41) | Unresolved result flow for POST |
| 10 | `NEXT-ISR-001` | [apps/web/src/app/api/\[\[...route\]\]/route.ts:2](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/api/%5B%5B...route%5D%5D/route.ts#L2) | Unresolved entry DELETE |
| 11 | `NEXT-ISR-001` | [apps/web/src/app/api/\[\[...route\]\]/route.ts:3](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/api/%5B%5B...route%5D%5D/route.ts#L3) | Unresolved entry GET |
| 12 | `NEXT-ISR-001` | [apps/web/src/app/api/\[\[...route\]\]/route.ts:4](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/api/%5B%5B...route%5D%5D/route.ts#L4) | Unresolved entry PATCH |
| 13 | `NEXT-ISR-001` | [apps/web/src/app/api/\[\[...route\]\]/route.ts:5](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/api/%5B%5B...route%5D%5D/route.ts#L5) | Unresolved entry POST |
| 14 | `NEXT-ISR-001` | [apps/web/src/app/api/\[\[...route\]\]/route.ts:6](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/api/%5B%5B...route%5D%5D/route.ts#L6) | Unresolved entry PUT |
| 15 | `NEXT-ISR-001` | [apps/web/src/app/api/internal/outbox/route.ts:41](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/api/internal/outbox/route.ts#L41) | Unresolved invocation target |
| 16 | `NEXT-RSC-001` | [apps/web/src/app/page.tsx:1](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/page.tsx#L1) | Unresolved nested view calls |
| 17 | `PG-002` | [packages/db/test/foundation.integration.test.ts:43](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L43) | Unresolved argument of pg#Pool |
| 18 | `PG-002` | [packages/db/test/foundation.integration.test.ts:49](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L49) | Unresolved argument of pg#Pool |
| 19 | `PG-002` | [packages/db/test/foundation.integration.test.ts:125](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L125) | Unresolved argument of pg#Pool |
| 20 | `PG-002` | [packages/db/test/foundation.integration.test.ts:165](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L165) | Unresolved argument of pg#Pool |
| 21 | `PG-002` | [packages/db/test/foundation.integration.test.ts:190](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L190) | Unresolved argument of pg#Pool |
| 22 | `PG-002` | [packages/db/test/foundation.integration.test.ts:418](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L418) | Unresolved argument of pg#Pool |
| 23 | `PG-002` | [packages/db/test/foundation.integration.test.ts:493](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L493) | Unresolved argument of pg#Pool |
| 24 | `PG-002` | [packages/db/test/foundation.integration.test.ts:498](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L498) | Unresolved argument of pg#Pool |
| 25 | `PG-002` | [packages/db/test/foundation.integration.test.ts:524](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L524) | Unresolved argument of pg#Pool |
| 26 | `PG-002` | [packages/db/test/foundation.integration.test.ts:555](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L555) | Unresolved argument of pg#Pool |
| 27 | `PG-002` | [packages/db/test/foundation.integration.test.ts:558](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L558) | Unresolved argument of pg#Pool |
| 28 | `PG-002` | [packages/db/test/foundation.integration.test.ts:597](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L597) | Unresolved argument of pg#Pool |
| 29 | `PG-002` | [packages/db/test/foundation.integration.test.ts:602](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L602) | Unresolved argument of pg#Pool |
| 30 | `PG-002` | [packages/db/test/foundation.integration.test.ts:608](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L608) | Unresolved argument of pg#Pool |
| 31 | `PG-002` | [packages/db/test/foundation.integration.test.ts:623](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L623) | Unresolved argument of pg#Pool |
| 32 | `PG-002` | [packages/db/test/foundation.integration.test.ts:650](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L650) | Unresolved argument of pg#Pool |
| 33 | `PG-005` | [packages/db/test/foundation.integration.test.ts:43](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L43) | Unresolved argument of pg#Pool |
| 34 | `PG-005` | [packages/db/test/foundation.integration.test.ts:49](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L49) | Unresolved argument of pg#Pool |
| 35 | `PG-005` | [packages/db/test/foundation.integration.test.ts:125](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L125) | Unresolved argument of pg#Pool |
| 36 | `PG-005` | [packages/db/test/foundation.integration.test.ts:165](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L165) | Unresolved argument of pg#Pool |
| 37 | `PG-005` | [packages/db/test/foundation.integration.test.ts:190](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L190) | Unresolved argument of pg#Pool |
| 38 | `PG-005` | [packages/db/test/foundation.integration.test.ts:418](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L418) | Unresolved argument of pg#Pool |
| 39 | `PG-005` | [packages/db/test/foundation.integration.test.ts:493](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L493) | Unresolved argument of pg#Pool |
| 40 | `PG-005` | [packages/db/test/foundation.integration.test.ts:498](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L498) | Unresolved argument of pg#Pool |
| 41 | `PG-005` | [packages/db/test/foundation.integration.test.ts:524](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L524) | Unresolved argument of pg#Pool |
| 42 | `PG-005` | [packages/db/test/foundation.integration.test.ts:555](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L555) | Unresolved argument of pg#Pool |
| 43 | `PG-005` | [packages/db/test/foundation.integration.test.ts:558](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L558) | Unresolved argument of pg#Pool |
| 44 | `PG-005` | [packages/db/test/foundation.integration.test.ts:597](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L597) | Unresolved argument of pg#Pool |
| 45 | `PG-005` | [packages/db/test/foundation.integration.test.ts:602](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L602) | Unresolved argument of pg#Pool |
| 46 | `PG-005` | [packages/db/test/foundation.integration.test.ts:608](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L608) | Unresolved argument of pg#Pool |
| 47 | `PG-005` | [packages/db/test/foundation.integration.test.ts:623](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L623) | Unresolved argument of pg#Pool |
| 48 | `PG-005` | [packages/db/test/foundation.integration.test.ts:650](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L650) | Unresolved argument of pg#Pool |
| 49 | `PG-006` | [packages/db/test/foundation.integration.test.ts:43](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L43) | Unresolved argument of pg#Pool |
| 50 | `PG-006` | [packages/db/test/foundation.integration.test.ts:49](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L49) | Unresolved argument of pg#Pool |
| 51 | `PG-006` | [packages/db/test/foundation.integration.test.ts:125](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L125) | Unresolved argument of pg#Pool |
| 52 | `PG-006` | [packages/db/test/foundation.integration.test.ts:165](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L165) | Unresolved argument of pg#Pool |
| 53 | `PG-006` | [packages/db/test/foundation.integration.test.ts:190](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L190) | Unresolved argument of pg#Pool |
| 54 | `PG-006` | [packages/db/test/foundation.integration.test.ts:418](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L418) | Unresolved argument of pg#Pool |
| 55 | `PG-006` | [packages/db/test/foundation.integration.test.ts:493](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L493) | Unresolved argument of pg#Pool |
| 56 | `PG-006` | [packages/db/test/foundation.integration.test.ts:498](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L498) | Unresolved argument of pg#Pool |
| 57 | `PG-006` | [packages/db/test/foundation.integration.test.ts:524](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L524) | Unresolved argument of pg#Pool |
| 58 | `PG-006` | [packages/db/test/foundation.integration.test.ts:555](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L555) | Unresolved argument of pg#Pool |
| 59 | `PG-006` | [packages/db/test/foundation.integration.test.ts:558](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L558) | Unresolved argument of pg#Pool |
| 60 | `PG-006` | [packages/db/test/foundation.integration.test.ts:597](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L597) | Unresolved argument of pg#Pool |
| 61 | `PG-006` | [packages/db/test/foundation.integration.test.ts:602](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L602) | Unresolved argument of pg#Pool |
| 62 | `PG-006` | [packages/db/test/foundation.integration.test.ts:608](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L608) | Unresolved argument of pg#Pool |
| 63 | `PG-006` | [packages/db/test/foundation.integration.test.ts:623](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L623) | Unresolved argument of pg#Pool |
| 64 | `PG-006` | [packages/db/test/foundation.integration.test.ts:650](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L650) | Unresolved argument of pg#Pool |
| 65 | `PG-008` | [packages/db/test/foundation.integration.test.ts:43](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L43) | Cannot verify pg#Pool text |
| 66 | `PG-008` | [packages/db/test/foundation.integration.test.ts:49](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L49) | Cannot verify pg#Pool text |
| 67 | `PG-008` | [packages/db/test/foundation.integration.test.ts:125](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L125) | Cannot verify pg#Pool text |
| 68 | `PG-008` | [packages/db/test/foundation.integration.test.ts:165](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L165) | Cannot verify pg#Pool text |
| 69 | `PG-008` | [packages/db/test/foundation.integration.test.ts:190](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L190) | Cannot verify pg#Pool text |
| 70 | `PG-008` | [packages/db/test/foundation.integration.test.ts:418](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L418) | Cannot verify pg#Pool text |
| 71 | `PG-008` | [packages/db/test/foundation.integration.test.ts:493](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L493) | Cannot verify pg#Pool text |
| 72 | `PG-008` | [packages/db/test/foundation.integration.test.ts:498](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L498) | Cannot verify pg#Pool text |
| 73 | `PG-008` | [packages/db/test/foundation.integration.test.ts:524](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L524) | Cannot verify pg#Pool text |
| 74 | `PG-008` | [packages/db/test/foundation.integration.test.ts:555](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L555) | Cannot verify pg#Pool text |
| 75 | `PG-008` | [packages/db/test/foundation.integration.test.ts:558](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L558) | Cannot verify pg#Pool text |
| 76 | `PG-008` | [packages/db/test/foundation.integration.test.ts:597](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L597) | Cannot verify pg#Pool text |
| 77 | `PG-008` | [packages/db/test/foundation.integration.test.ts:602](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L602) | Cannot verify pg#Pool text |
| 78 | `PG-008` | [packages/db/test/foundation.integration.test.ts:608](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L608) | Cannot verify pg#Pool text |
| 79 | `PG-008` | [packages/db/test/foundation.integration.test.ts:623](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L623) | Cannot verify pg#Pool text |
| 80 | `PG-008` | [packages/db/test/foundation.integration.test.ts:650](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L650) | Cannot verify pg#Pool text |
| 81 | `PG-010` | [packages/db/test/foundation.integration.test.ts:43](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L43) | Unresolved argument of pg#Pool |
| 82 | `PG-010` | [packages/db/test/foundation.integration.test.ts:49](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L49) | Unresolved argument of pg#Pool |
| 83 | `PG-010` | [packages/db/test/foundation.integration.test.ts:125](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L125) | Unresolved argument of pg#Pool |
| 84 | `PG-010` | [packages/db/test/foundation.integration.test.ts:165](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L165) | Unresolved argument of pg#Pool |
| 85 | `PG-010` | [packages/db/test/foundation.integration.test.ts:190](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L190) | Unresolved argument of pg#Pool |
| 86 | `PG-010` | [packages/db/test/foundation.integration.test.ts:418](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L418) | Unresolved argument of pg#Pool |
| 87 | `PG-010` | [packages/db/test/foundation.integration.test.ts:493](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L493) | Unresolved argument of pg#Pool |
| 88 | `PG-010` | [packages/db/test/foundation.integration.test.ts:498](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L498) | Unresolved argument of pg#Pool |
| 89 | `PG-010` | [packages/db/test/foundation.integration.test.ts:524](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L524) | Unresolved argument of pg#Pool |
| 90 | `PG-010` | [packages/db/test/foundation.integration.test.ts:555](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L555) | Unresolved argument of pg#Pool |
| 91 | `PG-010` | [packages/db/test/foundation.integration.test.ts:558](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L558) | Unresolved argument of pg#Pool |
| 92 | `PG-010` | [packages/db/test/foundation.integration.test.ts:597](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L597) | Unresolved argument of pg#Pool |
| 93 | `PG-010` | [packages/db/test/foundation.integration.test.ts:602](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L602) | Unresolved argument of pg#Pool |
| 94 | `PG-010` | [packages/db/test/foundation.integration.test.ts:608](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L608) | Unresolved argument of pg#Pool |
| 95 | `PG-010` | [packages/db/test/foundation.integration.test.ts:623](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L623) | Unresolved argument of pg#Pool |
| 96 | `PG-010` | [packages/db/test/foundation.integration.test.ts:650](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L650) | Unresolved argument of pg#Pool |
| 97 | `PG-011` | [packages/db/test/client.test.ts:20](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/client.test.ts#L20) | Cannot verify pg#Client sslnegotiation |
| 98 | `PG-011` | [packages/db/test/client.test.ts:44](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/client.test.ts#L44) | Cannot verify pg#Client sslnegotiation |
| 99 | `PG-014` | [packages/db/test/client.test.ts:20](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/client.test.ts#L20) | Cannot verify pg#Client ssl |
| 100 | `PG-014` | [packages/db/test/client.test.ts:44](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/client.test.ts#L44) | Cannot verify pg#Client ssl |
| 101 | `PG-019` | [packages/db/test/foundation.integration.test.ts:43](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L43) | Unresolved argument of pg#Pool |
| 102 | `PG-019` | [packages/db/test/foundation.integration.test.ts:49](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L49) | Unresolved argument of pg#Pool |
| 103 | `PG-019` | [packages/db/test/foundation.integration.test.ts:125](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L125) | Unresolved argument of pg#Pool |
| 104 | `PG-019` | [packages/db/test/foundation.integration.test.ts:165](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L165) | Unresolved argument of pg#Pool |
| 105 | `PG-019` | [packages/db/test/foundation.integration.test.ts:190](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L190) | Unresolved argument of pg#Pool |
| 106 | `PG-019` | [packages/db/test/foundation.integration.test.ts:418](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L418) | Unresolved argument of pg#Pool |
| 107 | `PG-019` | [packages/db/test/foundation.integration.test.ts:493](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L493) | Unresolved argument of pg#Pool |
| 108 | `PG-019` | [packages/db/test/foundation.integration.test.ts:498](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L498) | Unresolved argument of pg#Pool |
| 109 | `PG-019` | [packages/db/test/foundation.integration.test.ts:524](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L524) | Unresolved argument of pg#Pool |
| 110 | `PG-019` | [packages/db/test/foundation.integration.test.ts:555](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L555) | Unresolved argument of pg#Pool |
| 111 | `PG-019` | [packages/db/test/foundation.integration.test.ts:558](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L558) | Unresolved argument of pg#Pool |
| 112 | `PG-019` | [packages/db/test/foundation.integration.test.ts:597](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L597) | Unresolved argument of pg#Pool |
| 113 | `PG-019` | [packages/db/test/foundation.integration.test.ts:602](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L602) | Unresolved argument of pg#Pool |
| 114 | `PG-019` | [packages/db/test/foundation.integration.test.ts:608](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L608) | Unresolved argument of pg#Pool |
| 115 | `PG-019` | [packages/db/test/foundation.integration.test.ts:623](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L623) | Unresolved argument of pg#Pool |
| 116 | `PG-019` | [packages/db/test/foundation.integration.test.ts:650](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/test/foundation.integration.test.ts#L650) | Unresolved argument of pg#Pool |
| 117 | `RESEND-004` | [apps/web/src/server/auth.ts:54](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/server/auth.ts#L54) | Unresolved argument of resend#Resend |
| 118 | `TQ-QUERY-002` | [apps/web/src/app/providers.tsx:10](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/apps/web/src/app/providers.tsx#L10) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 119 | `ZOD-056` | [packages/db/src/client.ts:28](https://github.com/36thchambersoftware/knabjam/blob/558b09415bdee44e1223db85cfc868371a5a0dd2/packages/db/src/client.ts#L28) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 0 | 100 | 74 |
| `next` | 16.5.1 | 0 | 42 | 14 | 106 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 51 |
| `zod` | 4.6.7 | 0 | 50 | 1 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 14 | 0 | 0 |
| `jose` | 6.3.0 | 0 | 7 | 1 | 1 |
| `react` | 19.3.1 | 0 | 7 | 0 | 0 |
| `@tanstack/react-query` | 5.108.7 | 0 | 2 | 1 | 0 |
| `better-auth` | 1.7.30 | 0 | 1 | 1 | 1 |
| `resend` | 6.42.0 | 0 | 2 | 1 | 0 |
| `hono` | 5.0.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **125** | **119** | **233** |

<details>
<summary>Results by rule (67 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 1 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 5 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 38 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 5 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 38 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 1 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 6 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 6 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 10 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 4 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 11 | 1 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 6 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 3 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 16 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 16 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 16 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 16 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 0 | 16 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 16 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 0 | 10 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 0 | 0 | 10 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 0 | 0 | 1 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 16 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 26 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 1 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 0 | 0 | 10 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 7 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 16 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 15 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 6 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 13 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 15 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 34 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `hono`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/drizzle-adapter`, `@hono/vercel`, `@hono/zod-openapi`, `@radix-ui/react-slot`, `@tailwindcss/postcss`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@upstash/qstash`, `@upstash/ratelimit`, `@upstash/redis`, `class-variance-authority`, `clsx`, `drizzle-kit`, `eslint`, `eslint-config-next`, `fast-check`, `framer-motion`, `supabase`, `tailwind-merge`, `turbo`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/36thchambersoftware/knabjam.git
cd knabjam
git checkout 558b09415bdee44e1223db85cfc868371a5a0dd2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
