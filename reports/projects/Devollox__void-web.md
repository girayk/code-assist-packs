# Devollox/void-web

The scan reported no problems. 83 of the 1,111 checks stayed open.

| | |
|---|---|
| Project | [Devollox/void-web](https://github.com/Devollox/void-web) |
| Commit | [`31397c0`](https://github.com/Devollox/void-web/tree/31397c0b75a740116055f1f02771c22d67a0a888) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 146 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,111 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 352 | The code follows the rule |
| Open | 83 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 676 | The rule does not concern this place or the installed version |
| **Total** | **1,111** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Devollox__void-web.csv](Devollox__void-web.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 36 | Another function builds it. |
| The call cannot be followed | 32 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **83** | |

<details>
<summary>All 83 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/(site)/desktop/connect/page.tsx:1](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28site%29/desktop/connect/page.tsx#L1) | Unsupported view flow |
| 2 | `NEXT-FETCH-001` | [src/app/(site)/plugins/page.tsx:1](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28site%29/plugins/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/(site)/profile/\[id\]/page.tsx:1](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28site%29/profile/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/(site)/schedule/\[type\]/\[id\]/page.tsx:1](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28site%29/schedule/%5Btype%5D/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-HANDLER-001` | [src/app/(api)/api/action/exchange/route.ts:81](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/action/exchange/route.ts#L81) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [src/app/(api)/api/action/ticket/route.ts:60](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/action/ticket/route.ts#L60) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [src/app/(api)/api/auth/\[...nextauth\]/route.ts:110](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/%5B...nextauth%5D/route.ts#L110) | Unresolved entry GET |
| 8 | `NEXT-HANDLER-001` | [src/app/(api)/api/auth/\[...nextauth\]/route.ts:110](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/%5B...nextauth%5D/route.ts#L110) | Unresolved entry POST |
| 9 | `NEXT-HANDLER-001` | [src/app/(api)/api/auth/avatars/\[userId\]/route.ts:10](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/avatars/%5BuserId%5D/route.ts#L10) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [src/app/(api)/api/auth/desktop/connect/route.ts:41](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/desktop/connect/route.ts#L41) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [src/app/(api)/api/auth/desktop/exchange/route.ts:57](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/desktop/exchange/route.ts#L57) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [src/app/(api)/api/auth/desktop/status/route.ts:23](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/desktop/status/route.ts#L23) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [src/app/(api)/api/auth/desktop/ticket/route.ts:32](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/desktop/ticket/route.ts#L32) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [src/app/(api)/api/auth/fuckoffnextauth/\[provider\]/route.ts:5](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/fuckoffnextauth/%5Bprovider%5D/route.ts#L5) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [src/app/(api)/api/auth/fuckoffnextauth/\[provider\]/route.ts:17](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/fuckoffnextauth/%5Bprovider%5D/route.ts#L17) | Unresolved result for POST |
| 16 | `NEXT-HANDLER-001` | [src/app/(api)/api/auth/users/sync/route.ts:37](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/users/sync/route.ts#L37) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [src/app/(api)/api/v0/route.ts:4](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v0/route.ts#L4) | Unresolved result for GET |
| 18 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/analytics/app/route.ts:58](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/analytics/app/route.ts#L58) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/analytics/app/route.ts:86](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/analytics/app/route.ts#L86) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/analytics/configs/route.ts:51](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/analytics/configs/route.ts#L51) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/authors/\[authorId\]/add-config/route.ts:112](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/authors/%5BauthorId%5D/add-config/route.ts#L112) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/authors/\[authorId\]/configs/route.ts:169](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/authors/%5BauthorId%5D/configs/route.ts#L169) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/authors/resolve/route.ts:193](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/authors/resolve/route.ts#L193) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/authors/resolve/route.ts:201](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/authors/resolve/route.ts#L201) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/configs/\[id\]/copy/route.ts:11](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/configs/%5Bid%5D/copy/route.ts#L11) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/configs/\[id\]/delete/route.ts:10](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/configs/%5Bid%5D/delete/route.ts#L10) | Unresolved result flow for DELETE |
| 27 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/configs/\[id\]/download/route.ts:9](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/configs/%5Bid%5D/download/route.ts#L9) | Unresolved result flow for GET |
| 28 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/configs/\[id\]/route.ts:12](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/configs/%5Bid%5D/route.ts#L12) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/configs/route.ts:42](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/configs/route.ts#L42) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/cron/health-check/route.ts:37](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/cron/health-check/route.ts#L37) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/github/releases/route.ts:68](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/github/releases/route.ts#L68) | Unresolved result flow for POST |
| 32 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/incidents/route.ts:19](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/incidents/route.ts#L19) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/incidents/route.ts:33](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/incidents/route.ts#L33) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/incidents/route.ts:61](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/incidents/route.ts#L61) | Unresolved result flow for PATCH |
| 35 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/route.ts:4](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/route.ts#L4) | Unresolved result for GET |
| 36 | `NEXT-HANDLER-001` | [src/app/(api)/api/v1/uptime/route.ts:5](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/uptime/route.ts#L5) | Unresolved result flow for GET |
| 37 | `NEXT-HANDLER-001` | [src/app/(api)/api/v2/github/releases/route.ts:86](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v2/github/releases/route.ts#L86) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [src/app/(api)/api/v3/github/releases/route.ts:47](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v3/github/releases/route.ts#L47) | Unresolved result flow for POST |
| 39 | `NEXT-IMAGE-001` | [src/components/rpc-preview/index.tsx:118](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/components/rpc-preview/index.tsx#L118) | Cannot verify next/image#default width, height |
| 40 | `NEXT-IMAGE-001` | [src/components/statuses-preview/status-user.tsx:61](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/components/statuses-preview/status-user.tsx#L61) | Cannot verify next/image#default width, height |
| 41 | `NEXT-IMAGE-001` | [src/components/statuses-preview/status-user.tsx:76](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/components/statuses-preview/status-user.tsx#L76) | Cannot verify next/image#default width, height |
| 42 | `NEXT-ISR-001` | [src/app/(api)/api/action/exchange/route.ts:81](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/action/exchange/route.ts#L81) | Unresolved invocation target |
| 43 | `NEXT-ISR-001` | [src/app/(api)/api/action/ticket/route.ts:60](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/action/ticket/route.ts#L60) | Unresolved invocation target |
| 44 | `NEXT-ISR-001` | [src/app/(api)/api/auth/\[...nextauth\]/route.ts:110](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/%5B...nextauth%5D/route.ts#L110) | Unresolved entry GET |
| 45 | `NEXT-ISR-001` | [src/app/(api)/api/auth/\[...nextauth\]/route.ts:110](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/%5B...nextauth%5D/route.ts#L110) | Unresolved entry POST |
| 46 | `NEXT-ISR-001` | [src/app/(api)/api/auth/avatars/\[userId\]/route.ts:10](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/avatars/%5BuserId%5D/route.ts#L10) | Unsupported invocation path |
| 47 | `NEXT-ISR-001` | [src/app/(api)/api/auth/desktop/connect/route.ts:41](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/desktop/connect/route.ts#L41) | Unsupported invocation expression |
| 48 | `NEXT-ISR-001` | [src/app/(api)/api/auth/desktop/exchange/route.ts:57](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/desktop/exchange/route.ts#L57) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [src/app/(api)/api/auth/desktop/status/route.ts:23](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/desktop/status/route.ts#L23) | Unresolved invocation target |
| 50 | `NEXT-ISR-001` | [src/app/(api)/api/auth/desktop/ticket/route.ts:32](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/desktop/ticket/route.ts#L32) | Unresolved invocation target |
| 51 | `NEXT-ISR-001` | [src/app/(api)/api/auth/fuckoffnextauth/\[provider\]/route.ts:5](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/fuckoffnextauth/%5Bprovider%5D/route.ts#L5) | Unsupported invocation expression |
| 52 | `NEXT-ISR-001` | [src/app/(api)/api/auth/fuckoffnextauth/\[provider\]/route.ts:16](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/fuckoffnextauth/%5Bprovider%5D/route.ts#L16) | Unsupported invocation expression |
| 53 | `NEXT-ISR-001` | [src/app/(api)/api/auth/users/sync/route.ts:37](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/auth/users/sync/route.ts#L37) | Unsupported invocation path |
| 54 | `NEXT-ISR-001` | [src/app/(api)/api/v0/route.ts:3](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v0/route.ts#L3) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [src/app/(api)/api/v1/analytics/app/route.ts:58](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/analytics/app/route.ts#L58) | Unsupported invocation path |
| 56 | `NEXT-ISR-001` | [src/app/(api)/api/v1/analytics/app/route.ts:86](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/analytics/app/route.ts#L86) | Unsupported invocation path |
| 57 | `NEXT-ISR-001` | [src/app/(api)/api/v1/analytics/configs/route.ts:51](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/analytics/configs/route.ts#L51) | Unsupported invocation path |
| 58 | `NEXT-ISR-001` | [src/app/(api)/api/v1/authors/\[authorId\]/add-config/route.ts:112](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/authors/%5BauthorId%5D/add-config/route.ts#L112) | Unsupported invocation path |
| 59 | `NEXT-ISR-001` | [src/app/(api)/api/v1/authors/\[authorId\]/configs/route.ts:169](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/authors/%5BauthorId%5D/configs/route.ts#L169) | Unresolved invocation target |
| 60 | `NEXT-ISR-001` | [src/app/(api)/api/v1/authors/resolve/route.ts:193](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/authors/resolve/route.ts#L193) | Unresolved invocation target |
| 61 | `NEXT-ISR-001` | [src/app/(api)/api/v1/authors/resolve/route.ts:201](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/authors/resolve/route.ts#L201) | Unsupported invocation path |
| 62 | `NEXT-ISR-001` | [src/app/(api)/api/v1/configs/\[id\]/copy/route.ts:11](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/configs/%5Bid%5D/copy/route.ts#L11) | Unsupported invocation path |
| 63 | `NEXT-ISR-001` | [src/app/(api)/api/v1/configs/\[id\]/delete/route.ts:10](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/configs/%5Bid%5D/delete/route.ts#L10) | Unsupported invocation path |
| 64 | `NEXT-ISR-001` | [src/app/(api)/api/v1/configs/\[id\]/download/route.ts:9](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/configs/%5Bid%5D/download/route.ts#L9) | Unsupported invocation path |
| 65 | `NEXT-ISR-001` | [src/app/(api)/api/v1/configs/\[id\]/route.ts:12](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/configs/%5Bid%5D/route.ts#L12) | Unsupported invocation path |
| 66 | `NEXT-ISR-001` | [src/app/(api)/api/v1/configs/route.ts:42](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/configs/route.ts#L42) | Unsupported invocation path |
| 67 | `NEXT-ISR-001` | [src/app/(api)/api/v1/cron/health-check/route.ts:37](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/cron/health-check/route.ts#L37) | Unresolved invocation target |
| 68 | `NEXT-ISR-001` | [src/app/(api)/api/v1/github/releases/route.ts:68](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/github/releases/route.ts#L68) | Unsupported invocation path |
| 69 | `NEXT-ISR-001` | [src/app/(api)/api/v1/incidents/route.ts:19](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/incidents/route.ts#L19) | Unresolved invocation target |
| 70 | `NEXT-ISR-001` | [src/app/(api)/api/v1/incidents/route.ts:33](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/incidents/route.ts#L33) | Unresolved invocation target |
| 71 | `NEXT-ISR-001` | [src/app/(api)/api/v1/incidents/route.ts:61](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/incidents/route.ts#L61) | Unresolved invocation target |
| 72 | `NEXT-ISR-001` | [src/app/(api)/api/v1/route.ts:3](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/route.ts#L3) | Unresolved invocation target |
| 73 | `NEXT-ISR-001` | [src/app/(api)/api/v1/uptime/route.ts:5](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v1/uptime/route.ts#L5) | Unresolved invocation target |
| 74 | `NEXT-ISR-001` | [src/app/(api)/api/v2/github/releases/route.ts:86](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v2/github/releases/route.ts#L86) | Unsupported invocation path |
| 75 | `NEXT-ISR-001` | [src/app/(api)/api/v3/github/releases/route.ts:47](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28api%29/api/v3/github/releases/route.ts#L47) | Unsupported invocation path |
| 76 | `NEXT-LINK-001` | [src/components/status-info/info-box.tsx:42](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/components/status-info/info-box.tsx#L42) | Cannot verify next/link#default href, as |
| 77 | `NEXT-LINK-001` | [src/components/status-info/info-box.tsx:48](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/components/status-info/info-box.tsx#L48) | Cannot verify next/link#default href, as |
| 78 | `NEXT-RSC-001` | [src/app/(site)/desktop/connect/page.tsx:1](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28site%29/desktop/connect/page.tsx#L1) | Unsupported view flow |
| 79 | `NEXT-RSC-001` | [src/app/(site)/plugins/page.tsx:1](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28site%29/plugins/page.tsx#L1) | Unresolved nested view calls |
| 80 | `NEXT-RSC-001` | [src/app/(site)/profile/\[id\]/page.tsx:1](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28site%29/profile/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 81 | `NEXT-RSC-001` | [src/app/(site)/schedule/\[type\]/\[id\]/page.tsx:1](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28site%29/schedule/%5Btype%5D/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 82 | `NEXT-SCRIPT-001` | [src/app/(site)/desktop/connect/page.tsx:1](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28site%29/desktop/connect/page.tsx#L1) | Unsupported view flow |
| 83 | `NEXT-SCRIPT-001` | [src/app/(site)/plugins/page.tsx:1](https://github.com/Devollox/void-web/blob/31397c0b75a740116055f1f02771c22d67a0a888/src/app/%28site%29/plugins/page.tsx#L1) | Unsupported view flow |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.9 | 0 | 195 | 83 | 675 |
| `react` | 19.2.7 | 0 | 157 | 0 | 0 |
| `next-auth` | 5.0.0-beta.31 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| `redis` | 6.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **352** | **83** | **676** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 260 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 49 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 260 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 44 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 18 | 4 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 17 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 34 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 34 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 2 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 22 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 85 | 4 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 34 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 50 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 2 | 19 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 51 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 19 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 81 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `next-auth` 5.0.0-beta.31 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `redis` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/upstash-redis-adapter`, `@types/node`, `@types/react`, `@types/react-dom`, `@upstash/redis`, `@vercel/analytics`, `@vercel/speed-insights`, `babel-plugin-react-compiler`, `eslint`, `eslint-config-next`, `eslint-plugin-react-hooks`, `firebase`, `firebase-admin`, `lucide-react`, `motion`, `react-markdown`, `recharts`, `sass`, `steam-next-auth`, `systeminformation`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Devollox/void-web.git
cd void-web
git checkout 31397c0b75a740116055f1f02771c22d67a0a888
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
