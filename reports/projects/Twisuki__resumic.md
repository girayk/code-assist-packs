# Twisuki/resumic

The scan reported no problems. 179 of the 1,428 checks stayed open.

| | |
|---|---|
| Project | [Twisuki/resumic](https://github.com/Twisuki/resumic) |
| Commit | [`d62ef2e`](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 263 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,428 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 294 | The code follows the rule |
| Open | 179 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 955 | The rule does not concern this place or the installed version |
| **Total** | **1,428** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Twisuki__resumic.csv](Twisuki__resumic.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 84 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 28 | Another function builds it. |
| The call cannot be followed | 28 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A configuration value cannot be read | 25 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **179** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/next.config.ts#L1))

<details>
<summary>All 179 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [src/app/(main)/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/%28main%29/page.tsx#L1) | - |
| 2 | `NEXT-APP-001` | [src/app/api/ai/\[...path\]/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L1) | - |
| 3 | `NEXT-APP-001` | [src/app/api/ai/config/\[id\]/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/%5Bid%5D/route.ts#L1) | - |
| 4 | `NEXT-APP-001` | [src/app/api/ai/config/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/route.ts#L1) | - |
| 5 | `NEXT-APP-001` | [src/app/api/auth/github/callback/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/github/callback/route.ts#L1) | - |
| 6 | `NEXT-APP-001` | [src/app/api/auth/github/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/github/route.ts#L1) | - |
| 7 | `NEXT-APP-001` | [src/app/api/auth/logout/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/logout/route.ts#L1) | - |
| 8 | `NEXT-APP-001` | [src/app/api/auth/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/route.ts#L1) | - |
| 9 | `NEXT-APP-001` | [src/app/api/avatar/\[id\]/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/%5Bid%5D/route.ts#L1) | - |
| 10 | `NEXT-APP-001` | [src/app/api/avatar/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/route.ts#L1) | - |
| 11 | `NEXT-APP-001` | [src/app/api/health/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/health/route.ts#L1) | - |
| 12 | `NEXT-APP-001` | [src/app/api/resume/\[id\]/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/%5Bid%5D/route.ts#L1) | - |
| 13 | `NEXT-APP-001` | [src/app/api/resume/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/route.ts#L1) | - |
| 14 | `NEXT-APP-001` | [src/app/api/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/route.ts#L1) | - |
| 15 | `NEXT-APP-001` | [src/app/me/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/me/page.tsx#L1) | - |
| 16 | `NEXT-APP-001` | [src/app/print/\[id\]/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/print/%5Bid%5D/page.tsx#L1) | - |
| 17 | `NEXT-APP-001` | [src/app/twis/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/twis/page.tsx#L1) | - |
| 18 | `NEXT-CLIENT-001` | [src/app/(main)/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/%28main%29/page.tsx#L1) | - |
| 19 | `NEXT-CLIENT-001` | [src/app/(main)/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/%28main%29/page.tsx#L1) | - |
| 20 | `NEXT-CLIENT-001` | [src/app/me/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/me/page.tsx#L1) | - |
| 21 | `NEXT-CLIENT-001` | [src/app/me/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/me/page.tsx#L1) | - |
| 22 | `NEXT-CLIENT-001` | [src/app/print/\[id\]/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/print/%5Bid%5D/page.tsx#L1) | - |
| 23 | `NEXT-CLIENT-001` | [src/app/print/\[id\]/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/print/%5Bid%5D/page.tsx#L1) | - |
| 24 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 25 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/next.config.ts#L1) | Unresolved configuration field distDir |
| 26 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/next.config.ts#L1) | Unresolved configuration field basePath |
| 27 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/next.config.ts#L1) | Unresolved configuration combination |
| 28 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/layout.tsx#L1) | - |
| 29 | `NEXT-FETCH-001` | [src/app/twis/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/twis/page.tsx#L1) | - |
| 30 | `NEXT-GROUP-001` | [src/app/(main)/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/%28main%29/page.tsx#L1) | - |
| 31 | `NEXT-GROUP-001` | [src/app/me/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/me/page.tsx#L1) | - |
| 32 | `NEXT-GROUP-001` | [src/app/twis/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/twis/page.tsx#L1) | - |
| 33 | `NEXT-HANDLER-001` | [src/app/api/ai/\[...path\]/route.ts:10](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L10) | Unresolved result flow for DELETE |
| 34 | `NEXT-HANDLER-001` | [src/app/api/ai/\[...path\]/route.ts:10](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L10) | Unresolved result flow for GET |
| 35 | `NEXT-HANDLER-001` | [src/app/api/ai/\[...path\]/route.ts:10](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L10) | Unresolved result flow for HEAD |
| 36 | `NEXT-HANDLER-001` | [src/app/api/ai/\[...path\]/route.ts:10](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L10) | Unresolved result flow for OPTIONS |
| 37 | `NEXT-HANDLER-001` | [src/app/api/ai/\[...path\]/route.ts:10](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L10) | Unresolved result flow for PATCH |
| 38 | `NEXT-HANDLER-001` | [src/app/api/ai/\[...path\]/route.ts:10](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L10) | Unresolved result flow for POST |
| 39 | `NEXT-HANDLER-001` | [src/app/api/ai/\[...path\]/route.ts:10](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L10) | Unresolved result flow for PUT |
| 40 | `NEXT-HANDLER-001` | [src/app/api/ai/config/\[id\]/route.ts:9](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/%5Bid%5D/route.ts#L9) | Unresolved result flow for POST |
| 41 | `NEXT-HANDLER-001` | [src/app/api/ai/config/\[id\]/route.ts:17](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/%5Bid%5D/route.ts#L17) | Unresolved result flow for PATCH |
| 42 | `NEXT-HANDLER-001` | [src/app/api/ai/config/\[id\]/route.ts:26](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/%5Bid%5D/route.ts#L26) | Unresolved result flow for DELETE |
| 43 | `NEXT-HANDLER-001` | [src/app/api/ai/config/route.ts:10](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/route.ts#L10) | Unresolved result for GET |
| 44 | `NEXT-HANDLER-001` | [src/app/api/ai/config/route.ts:16](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/route.ts#L16) | Unresolved result flow for POST |
| 45 | `NEXT-HANDLER-001` | [src/app/api/auth/github/callback/route.ts:9](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/github/callback/route.ts#L9) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [src/app/api/auth/github/route.ts:8](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/github/route.ts#L8) | Unresolved result flow for GET |
| 47 | `NEXT-HANDLER-001` | [src/app/api/auth/logout/route.ts:8](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/logout/route.ts#L8) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [src/app/api/auth/route.ts:9](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/route.ts#L9) | Unresolved result for GET |
| 49 | `NEXT-HANDLER-001` | [src/app/api/avatar/\[id\]/route.ts:10](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/%5Bid%5D/route.ts#L10) | Unresolved result flow for PUT |
| 50 | `NEXT-HANDLER-001` | [src/app/api/avatar/\[id\]/route.ts:23](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/%5Bid%5D/route.ts#L23) | Unresolved result flow for DELETE |
| 51 | `NEXT-HANDLER-001` | [src/app/api/avatar/route.ts:9](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/route.ts#L9) | Unresolved result for GET |
| 52 | `NEXT-HANDLER-001` | [src/app/api/avatar/route.ts:16](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/route.ts#L16) | Unresolved result for POST |
| 53 | `NEXT-HANDLER-001` | [src/app/api/health/route.ts:9](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/health/route.ts#L9) | Unresolved result for GET |
| 54 | `NEXT-HANDLER-001` | [src/app/api/resume/\[id\]/route.ts:11](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/%5Bid%5D/route.ts#L11) | Unresolved result flow for GET |
| 55 | `NEXT-HANDLER-001` | [src/app/api/resume/\[id\]/route.ts:23](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/%5Bid%5D/route.ts#L23) | Unresolved result flow for PUT |
| 56 | `NEXT-HANDLER-001` | [src/app/api/resume/\[id\]/route.ts:36](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/%5Bid%5D/route.ts#L36) | Unresolved result flow for PATCH |
| 57 | `NEXT-HANDLER-001` | [src/app/api/resume/\[id\]/route.ts:49](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/%5Bid%5D/route.ts#L49) | Unresolved result flow for DELETE |
| 58 | `NEXT-HANDLER-001` | [src/app/api/resume/route.ts:10](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/route.ts#L10) | Unresolved result for GET |
| 59 | `NEXT-HANDLER-001` | [src/app/api/resume/route.ts:16](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/route.ts#L16) | Unresolved result flow for POST |
| 60 | `NEXT-HANDLER-001` | [src/app/api/route.ts:9](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/route.ts#L9) | Unresolved result for GET |
| 61 | `NEXT-IMAGE-001` | [src/app/(main)/components/trial-upgrade-dialog.tsx:176](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/%28main%29/components/trial-upgrade-dialog.tsx#L176) | Cannot verify next/image#default width, height |
| 62 | `NEXT-IMAGE-001` | [src/app/(main)/components/trial-upgrade-dialog.tsx:207](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/%28main%29/components/trial-upgrade-dialog.tsx#L207) | Cannot verify next/image#default width, height |
| 63 | `NEXT-IMAGE-001` | [src/app/(main)/sections/navbar/avatar.tsx:32](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/%28main%29/sections/navbar/avatar.tsx#L32) | Cannot verify next/image#default width, height |
| 64 | `NEXT-IMAGE-001` | [src/app/(main)/sections/right/options/profile-edit-dialog/avatar-picker-dialog.tsx:251](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/%28main%29/sections/right/options/profile-edit-dialog/avatar-picker-dialog.tsx#L251) | Cannot verify next/image#default width, height |
| 65 | `NEXT-IMAGE-001` | [src/app/(main)/sections/right/options/profile-edit-dialog/avatar-section.tsx:93](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/%28main%29/sections/right/options/profile-edit-dialog/avatar-section.tsx#L93) | Cannot verify next/image#default width, height |
| 66 | `NEXT-ISR-001` | [src/app/api/ai/\[...path\]/route.ts:16](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L16) | Unresolved invocation target |
| 67 | `NEXT-ISR-001` | [src/app/api/ai/\[...path\]/route.ts:17](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L17) | Unresolved invocation target |
| 68 | `NEXT-ISR-001` | [src/app/api/ai/\[...path\]/route.ts:18](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L18) | Unresolved invocation target |
| 69 | `NEXT-ISR-001` | [src/app/api/ai/\[...path\]/route.ts:19](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L19) | Unresolved invocation target |
| 70 | `NEXT-ISR-001` | [src/app/api/ai/\[...path\]/route.ts:20](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L20) | Unresolved invocation target |
| 71 | `NEXT-ISR-001` | [src/app/api/ai/\[...path\]/route.ts:21](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L21) | Unresolved invocation target |
| 72 | `NEXT-ISR-001` | [src/app/api/ai/\[...path\]/route.ts:22](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L22) | Unresolved invocation target |
| 73 | `NEXT-ISR-001` | [src/app/api/ai/config/\[id\]/route.ts:9](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/%5Bid%5D/route.ts#L9) | Unresolved invocation target |
| 74 | `NEXT-ISR-001` | [src/app/api/ai/config/\[id\]/route.ts:17](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/%5Bid%5D/route.ts#L17) | Unresolved invocation target |
| 75 | `NEXT-ISR-001` | [src/app/api/ai/config/\[id\]/route.ts:26](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/%5Bid%5D/route.ts#L26) | Unresolved invocation target |
| 76 | `NEXT-ISR-001` | [src/app/api/ai/config/route.ts:9](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/route.ts#L9) | Unresolved invocation target |
| 77 | `NEXT-ISR-001` | [src/app/api/ai/config/route.ts:16](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/route.ts#L16) | Unresolved invocation target |
| 78 | `NEXT-ISR-001` | [src/app/api/auth/github/callback/route.ts:9](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/github/callback/route.ts#L9) | Unresolved invocation target |
| 79 | `NEXT-ISR-001` | [src/app/api/auth/github/route.ts:8](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/github/route.ts#L8) | Unresolved invocation target |
| 80 | `NEXT-ISR-001` | [src/app/api/auth/logout/route.ts:8](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/logout/route.ts#L8) | Unresolved invocation target |
| 81 | `NEXT-ISR-001` | [src/app/api/auth/route.ts:8](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/route.ts#L8) | Unresolved invocation target |
| 82 | `NEXT-ISR-001` | [src/app/api/avatar/\[id\]/route.ts:10](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/%5Bid%5D/route.ts#L10) | Unresolved invocation target |
| 83 | `NEXT-ISR-001` | [src/app/api/avatar/\[id\]/route.ts:23](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/%5Bid%5D/route.ts#L23) | Unresolved invocation target |
| 84 | `NEXT-ISR-001` | [src/app/api/avatar/route.ts:8](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/route.ts#L8) | Unresolved invocation target |
| 85 | `NEXT-ISR-001` | [src/app/api/avatar/route.ts:15](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/route.ts#L15) | Unresolved invocation target |
| 86 | `NEXT-ISR-001` | [src/app/api/health/route.ts:8](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/health/route.ts#L8) | Unresolved invocation target |
| 87 | `NEXT-ISR-001` | [src/app/api/resume/\[id\]/route.ts:11](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/%5Bid%5D/route.ts#L11) | Unresolved invocation target |
| 88 | `NEXT-ISR-001` | [src/app/api/resume/\[id\]/route.ts:23](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/%5Bid%5D/route.ts#L23) | Unresolved invocation target |
| 89 | `NEXT-ISR-001` | [src/app/api/resume/\[id\]/route.ts:36](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/%5Bid%5D/route.ts#L36) | Unresolved invocation target |
| 90 | `NEXT-ISR-001` | [src/app/api/resume/\[id\]/route.ts:49](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/%5Bid%5D/route.ts#L49) | Unresolved invocation target |
| 91 | `NEXT-ISR-001` | [src/app/api/resume/route.ts:9](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/route.ts#L9) | Unresolved invocation target |
| 92 | `NEXT-ISR-001` | [src/app/api/resume/route.ts:16](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/route.ts#L16) | Unresolved invocation target |
| 93 | `NEXT-ISR-001` | [src/app/api/route.ts:8](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/route.ts#L8) | Unresolved invocation target |
| 94 | `NEXT-LAYOUT-001` | [src/app/layout.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/layout.tsx#L1) | - |
| 95 | `NEXT-LINK-001` | [src/components/markdown/components/a.tsx:21](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/components/markdown/components/a.tsx#L21) | Cannot verify next/link#default href, as |
| 96 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/next.config.ts#L1) | Unresolved configuration combination |
| 97 | `NEXT-META-001` | [src/app/(main)/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/%28main%29/page.tsx#L1) | - |
| 98 | `NEXT-META-001` | [src/app/layout.tsx:8](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/layout.tsx#L8) | - |
| 99 | `NEXT-META-001` | [src/app/me/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/me/page.tsx#L1) | - |
| 100 | `NEXT-META-001` | [src/app/print/\[id\]/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/print/%5Bid%5D/page.tsx#L1) | - |
| 101 | `NEXT-META-001` | [src/app/twis/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/twis/page.tsx#L1) | - |
| 102 | `NEXT-RSC-001` | [prisma/db.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/prisma/db.ts#L1) | - |
| 103 | `NEXT-RSC-001` | [src/app/api/ai/\[...path\]/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L1) | - |
| 104 | `NEXT-RSC-001` | [src/app/api/ai/config/\[id\]/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/%5Bid%5D/route.ts#L1) | - |
| 105 | `NEXT-RSC-001` | [src/app/api/ai/config/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/route.ts#L1) | - |
| 106 | `NEXT-RSC-001` | [src/app/api/auth/github/callback/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/github/callback/route.ts#L1) | - |
| 107 | `NEXT-RSC-001` | [src/app/api/auth/github/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/github/route.ts#L1) | - |
| 108 | `NEXT-RSC-001` | [src/app/api/auth/logout/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/logout/route.ts#L1) | - |
| 109 | `NEXT-RSC-001` | [src/app/api/auth/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/route.ts#L1) | - |
| 110 | `NEXT-RSC-001` | [src/app/api/avatar/\[id\]/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/%5Bid%5D/route.ts#L1) | - |
| 111 | `NEXT-RSC-001` | [src/app/api/avatar/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/route.ts#L1) | - |
| 112 | `NEXT-RSC-001` | [src/app/api/health/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/health/route.ts#L1) | - |
| 113 | `NEXT-RSC-001` | [src/app/api/resume/\[id\]/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/%5Bid%5D/route.ts#L1) | - |
| 114 | `NEXT-RSC-001` | [src/app/api/resume/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/route.ts#L1) | - |
| 115 | `NEXT-RSC-001` | [src/app/api/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/route.ts#L1) | - |
| 116 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/layout.tsx#L1) | - |
| 117 | `NEXT-RSC-001` | [src/app/twis/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/twis/page.tsx#L1) | - |
| 118 | `NEXT-RSC-001` | [src/config/avatar.ts:4](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/config/avatar.ts#L4) | - |
| 119 | `NEXT-RSC-001` | [src/config/env.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/config/env.ts#L1) | - |
| 120 | `NEXT-RSC-001` | [src/lib/id.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/lib/id.ts#L1) | - |
| 121 | `NEXT-RSC-001` | [src/server/api/index.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/api/index.ts#L1) | - |
| 122 | `NEXT-RSC-001` | [src/server/auth.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/auth.ts#L1) | - |
| 123 | `NEXT-RSC-001` | [src/server/auth/cookie.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/auth/cookie.ts#L1) | - |
| 124 | `NEXT-RSC-001` | [src/server/auth/crypto.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/auth/crypto.ts#L1) | - |
| 125 | `NEXT-RSC-001` | [src/server/auth/github.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/auth/github.ts#L1) | - |
| 126 | `NEXT-RSC-001` | [src/server/auth/jwt.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/auth/jwt.ts#L1) | - |
| 127 | `NEXT-RSC-001` | [src/server/blob.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/blob.ts#L1) | - |
| 128 | `NEXT-RSC-001` | [src/server/controller/ai-config.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/controller/ai-config.ts#L1) | - |
| 129 | `NEXT-RSC-001` | [src/server/controller/ai.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/controller/ai.ts#L1) | - |
| 130 | `NEXT-RSC-001` | [src/server/controller/auth.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/controller/auth.ts#L1) | - |
| 131 | `NEXT-RSC-001` | [src/server/controller/avatar.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/controller/avatar.ts#L1) | - |
| 132 | `NEXT-RSC-001` | [src/server/controller/handle.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/controller/handle.ts#L1) | - |
| 133 | `NEXT-RSC-001` | [src/server/controller/health.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/controller/health.ts#L1) | - |
| 134 | `NEXT-RSC-001` | [src/server/controller/index.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/controller/index.ts#L1) | - |
| 135 | `NEXT-RSC-001` | [src/server/controller/resume.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/controller/resume.ts#L1) | - |
| 136 | `NEXT-RSC-001` | [src/server/db.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/db.ts#L1) | - |
| 137 | `NEXT-RSC-001` | [src/server/repo/ai-config.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/repo/ai-config.ts#L1) | - |
| 138 | `NEXT-RSC-001` | [src/server/repo/avatar.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/repo/avatar.ts#L1) | - |
| 139 | `NEXT-RSC-001` | [src/server/repo/health.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/repo/health.ts#L1) | - |
| 140 | `NEXT-RSC-001` | [src/server/repo/index.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/repo/index.ts#L1) | - |
| 141 | `NEXT-RSC-001` | [src/server/repo/resume.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/repo/resume.ts#L1) | - |
| 142 | `NEXT-RSC-001` | [src/server/repo/user.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/repo/user.ts#L1) | - |
| 143 | `NEXT-RSC-001` | [src/server/service/ai-config.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/service/ai-config.ts#L1) | - |
| 144 | `NEXT-RSC-001` | [src/server/service/ai.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/service/ai.ts#L1) | - |
| 145 | `NEXT-RSC-001` | [src/server/service/avatar.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/service/avatar.ts#L1) | - |
| 146 | `NEXT-RSC-001` | [src/server/service/error.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/service/error.ts#L1) | - |
| 147 | `NEXT-RSC-001` | [src/server/service/health.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/service/health.ts#L1) | - |
| 148 | `NEXT-RSC-001` | [src/server/service/index.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/service/index.ts#L1) | - |
| 149 | `NEXT-RSC-001` | [src/server/service/resume.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/server/service/resume.ts#L1) | - |
| 150 | `NEXT-RSC-001` | [src/shared/error-code.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/shared/error-code.ts#L1) | - |
| 151 | `NEXT-RUNTIME-002` | [src/app/(main)/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/%28main%29/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 152 | `NEXT-RUNTIME-002` | [src/app/api/ai/\[...path\]/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/%5B...path%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 153 | `NEXT-RUNTIME-002` | [src/app/api/ai/config/\[id\]/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/%5Bid%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 154 | `NEXT-RUNTIME-002` | [src/app/api/ai/config/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/ai/config/route.ts#L1) | Unresolved configuration field cacheComponents |
| 155 | `NEXT-RUNTIME-002` | [src/app/api/auth/github/callback/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/github/callback/route.ts#L1) | Unresolved configuration field cacheComponents |
| 156 | `NEXT-RUNTIME-002` | [src/app/api/auth/github/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/github/route.ts#L1) | Unresolved configuration field cacheComponents |
| 157 | `NEXT-RUNTIME-002` | [src/app/api/auth/logout/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/logout/route.ts#L1) | Unresolved configuration field cacheComponents |
| 158 | `NEXT-RUNTIME-002` | [src/app/api/auth/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/auth/route.ts#L1) | Unresolved configuration field cacheComponents |
| 159 | `NEXT-RUNTIME-002` | [src/app/api/avatar/\[id\]/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/%5Bid%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 160 | `NEXT-RUNTIME-002` | [src/app/api/avatar/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/avatar/route.ts#L1) | Unresolved configuration field cacheComponents |
| 161 | `NEXT-RUNTIME-002` | [src/app/api/health/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/health/route.ts#L1) | Unresolved configuration field cacheComponents |
| 162 | `NEXT-RUNTIME-002` | [src/app/api/resume/\[id\]/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/%5Bid%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 163 | `NEXT-RUNTIME-002` | [src/app/api/resume/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/resume/route.ts#L1) | Unresolved configuration field cacheComponents |
| 164 | `NEXT-RUNTIME-002` | [src/app/api/route.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/api/route.ts#L1) | Unresolved configuration field cacheComponents |
| 165 | `NEXT-RUNTIME-002` | [src/app/layout.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 166 | `NEXT-RUNTIME-002` | [src/app/me/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/me/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 167 | `NEXT-RUNTIME-002` | [src/app/print/\[id\]/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/print/%5Bid%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 168 | `NEXT-RUNTIME-002` | [src/app/twis/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/twis/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 169 | `NEXT-SCRIPT-001` | [src/app/twis/page.tsx:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/app/twis/page.tsx#L1) | - |
| 170 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/next.config.ts#L1) | Unresolved configuration field target |
| 171 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 172 | `TQ-QUERY-002` | [src/components/query-provider.tsx:45](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/components/query-provider.tsx#L45) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 173 | `TQ-QUERY-006` | [src/hooks/ai/configs.ts:18](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/hooks/ai/configs.ts#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 174 | `TQ-QUERY-006` | [src/hooks/query/avatar.ts:11](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/hooks/query/avatar.ts#L11) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 175 | `TQ-QUERY-006` | [src/hooks/query/resume.ts:12](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/hooks/query/resume.ts#L12) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 176 | `TQ-QUERY-006` | [src/hooks/query/resume.ts:36](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/hooks/query/resume.ts#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 177 | `TQ-QUERY-006` | [src/hooks/session.ts:23](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/hooks/session.ts#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 178 | `TQ-QUERY-012` | [src/hooks/query/resume.ts:36](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/hooks/query/resume.ts#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 179 | `TQ-QUERY-012` | [src/hooks/session.ts:23](https://github.com/Twisuki/resumic/blob/d62ef2e9e405eee681d12cd1efe276912d737288/src/hooks/session.ts#L23) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.3 | 0 | 8 | 171 | 955 |
| `react` | 19.2.8 | 0 | 112 | 0 | 0 |
| `zod` | 4.5.4 | 0 | 91 | 0 | 0 |
| `@tanstack/react-query` | 5.102.8 | 0 | 61 | 8 | 0 |
| `ai` | 7.0.94 | 0 | 10 | 0 | 0 |
| `zustand` | 5.0.15 | 0 | 9 | 0 | 0 |
| `jose` | 6.2.12 | 0 | 3 | 0 | 0 |
| `@prisma/client` | 7.10.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **294** | **179** | **955** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 1 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 8 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 456 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 17 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 456 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 6 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 2 | 3 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 3 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 28 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 5 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 28 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 7 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 5 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 49 | 3 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 28 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 18 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 3 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 4 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 35 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 62 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 18 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 5 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 3 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 18 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 23 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 56 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 4 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 4 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@prisma/client`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/openai`, `@antfu/eslint-config`, `@commitlint/cli`, `@commitlint/config-conventional`, `@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@eslint-react/eslint-plugin`, `@prisma/cli-engine`, `@prisma/orm-postgres`, `@tabler/icons-react`, `@tailwindcss/postcss`, `@tanstack/eslint-plugin-query`, `@tanstack/react-query-devtools`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/blob`, `browser-image-compression`, `class-variance-authority`, `clsx`, `cn`, `dotenv`, `eslint`, `eslint-plugin-format`, `eslint-plugin-react-refresh`, `html-react-parser`, `husky`, `immer`, `lucide-react`, `markdown-it`, `nanoid`, `next-themes`, `prisma`, `radix-ui`, `react-easy-crop`, `shadcn`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Twisuki/resumic.git
cd resumic
git checkout d62ef2e9e405eee681d12cd1efe276912d737288
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
