# farazmunirgohar-vxa/Veroxa

The scan reported no problems. 90 of the 1,425 checks stayed open.

| | |
|---|---|
| Project | [farazmunirgohar-vxa/Veroxa](https://github.com/farazmunirgohar-vxa/Veroxa) |
| Commit | [`889759a`](https://github.com/farazmunirgohar-vxa/Veroxa/tree/889759ac373eebe5faca31ecebdc515377e2417c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 317 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,425 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 215 | The code follows the rule |
| Open | 90 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,120 | The rule does not concern this place or the installed version |
| **Total** | **1,425** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [farazmunirgohar-vxa__Veroxa.csv](farazmunirgohar-vxa__Veroxa.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The call cannot be followed | 31 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 22 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 17 | Another function builds it. |
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| **Total** | **90** | |

<details>
<summary>All 90 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [artifacts/api-server/src/app.ts:72](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/api-server/src/app.ts#L72) | Unresolved condition argument of express#default |
| 2 | `NEXT-FETCH-001` | [artifacts/veroxa-sites/app/\[...slug\]/page.tsx:1](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [artifacts/veroxa-sites/app/client/\[\[...slug\]\]/page.tsx:1](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/client/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/audit-requests/route.ts:53](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/audit-requests/route.ts#L53) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/internal/momo/content-ai/dispatch/route.ts:142](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/content-ai/dispatch/route.ts#L142) | Unresolved result for POST |
| 6 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/internal/momo/content-ai/recover/route.ts:74](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/content-ai/recover/route.ts#L74) | Unresolved result for POST |
| 7 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/internal/momo/media/recover/route.ts:155](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/media/recover/route.ts#L155) | Unresolved result for POST |
| 8 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts:327](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts#L327) | Unresolved result for POST |
| 9 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/internal/veroxa/media/inspection-preflight/route.ts:198](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/media/inspection-preflight/route.ts#L198) | Unresolved result for POST |
| 10 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/media/assessment/route.ts:255](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/media/assessment/route.ts#L255) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/media/finalize/route.ts:258](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/media/finalize/route.ts#L258) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/openai/webhook/route.ts:62](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/openai/webhook/route.ts#L62) | Unresolved result for POST |
| 13 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/team/content-ai/approve/route.ts:56](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/content-ai/approve/route.ts#L56) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/team/content-ai/package/route.ts:168](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/content-ai/package/route.ts#L168) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/team/media-ai/improve/route.ts:363](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/media-ai/improve/route.ts#L363) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/team/media-ai/improve/route.ts:363](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/media-ai/improve/route.ts#L363) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/team/media-ai/status/route.ts:55](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/media-ai/status/route.ts#L55) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/api/team/restaurant-audits/research/research-core.ts:683](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/restaurant-audits/research/research-core.ts#L683) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [artifacts/veroxa-sites/app/auth/callback/route.ts:9](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/auth/callback/route.ts#L9) | Unresolved result flow for GET |
| 20 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/audit-requests/route.ts:53](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/audit-requests/route.ts#L53) | Unresolved invocation target |
| 21 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/internal/momo/content-ai/dispatch/route.ts:141](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/content-ai/dispatch/route.ts#L141) | Unresolved invocation target |
| 22 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/internal/momo/content-ai/recover/route.ts:73](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/content-ai/recover/route.ts#L73) | Unresolved invocation target |
| 23 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/internal/momo/media/recover/route.ts:154](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/media/recover/route.ts#L154) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts:326](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts#L326) | Unsupported invocation expression |
| 25 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/internal/veroxa/media/inspection-preflight/route.ts:197](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/media/inspection-preflight/route.ts#L197) | Unresolved invocation target |
| 26 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/media/assessment/route.ts:255](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/media/assessment/route.ts#L255) | Unsupported invocation expression |
| 27 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/media/finalize/route.ts:258](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/media/finalize/route.ts#L258) | Unsupported invocation path |
| 28 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/momo/ready-image/prepare/route.ts:4](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/momo/ready-image/prepare/route.ts#L4) | Unsupported invocation expression |
| 29 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/openai/webhook/route.ts:61](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/openai/webhook/route.ts#L61) | Unresolved invocation target |
| 30 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/team/content-ai/approve/route.ts:56](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/content-ai/approve/route.ts#L56) | Unresolved invocation target |
| 31 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/team/content-ai/package/route.ts:168](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/content-ai/package/route.ts#L168) | Unsupported invocation expression |
| 32 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/team/media-ai/improve/route.ts:363](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/media-ai/improve/route.ts#L363) | Unsupported invocation expression |
| 33 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/team/media-ai/status/route.ts:55](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/media-ai/status/route.ts#L55) | Unresolved invocation target |
| 34 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/api/team/restaurant-audits/research/route.ts:121](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/restaurant-audits/research/route.ts#L121) | Unresolved invocation target |
| 35 | `NEXT-ISR-001` | [artifacts/veroxa-sites/app/auth/callback/route.ts:9](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/auth/callback/route.ts#L9) | Unresolved invocation target |
| 36 | `NEXT-LINK-001` | [artifacts/veroxa-sites/app/page.tsx:305](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/page.tsx#L305) | Cannot verify next/link#default href, as |
| 37 | `NEXT-LINK-001` | [artifacts/veroxa-sites/app/page.tsx:311](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/page.tsx#L311) | Cannot verify next/link#default href, as |
| 38 | `NEXT-LINK-001` | [artifacts/veroxa-sites/app/page.tsx:366](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/page.tsx#L366) | Cannot verify next/link#default href, as |
| 39 | `NEXT-RSC-001` | [artifacts/veroxa-sites/app/\[...slug\]/page.tsx:1](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-RSC-001` | [artifacts/veroxa-sites/app/client/\[\[...slug\]\]/page.tsx:1](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/client/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 41 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/audit-requests/route.ts:53](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/audit-requests/route.ts#L53) | Unresolved invocation target |
| 42 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/internal/momo/content-ai/dispatch/route.ts:141](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/content-ai/dispatch/route.ts#L141) | Unresolved invocation target |
| 43 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/internal/momo/content-ai/recover/route.ts:73](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/content-ai/recover/route.ts#L73) | Unresolved invocation target |
| 44 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/internal/momo/media/recover/route.ts:154](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/media/recover/route.ts#L154) | Unresolved invocation target |
| 45 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts:326](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts#L326) | Unsupported invocation expression |
| 46 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/internal/veroxa/media/inspection-preflight/route.ts:197](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/media/inspection-preflight/route.ts#L197) | Unresolved invocation target |
| 47 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/media/assessment/route.ts:255](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/media/assessment/route.ts#L255) | Unsupported invocation expression |
| 48 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/media/finalize/route.ts:258](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/media/finalize/route.ts#L258) | Unsupported invocation path |
| 49 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/momo/ready-image/prepare/route.ts:4](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/momo/ready-image/prepare/route.ts#L4) | Unresolved entry mode |
| 50 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/openai/webhook/route.ts:61](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/openai/webhook/route.ts#L61) | Unresolved invocation target |
| 51 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/team/content-ai/approve/route.ts:56](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/content-ai/approve/route.ts#L56) | Unresolved invocation target |
| 52 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/team/content-ai/package/route.ts:168](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/content-ai/package/route.ts#L168) | Unsupported invocation expression |
| 53 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/team/media-ai/improve/route.ts:363](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/media-ai/improve/route.ts#L363) | Unsupported invocation expression |
| 54 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/team/media-ai/status/route.ts:55](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/media-ai/status/route.ts#L55) | Unresolved invocation target |
| 55 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/api/team/restaurant-audits/research/route.ts:121](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/restaurant-audits/research/route.ts#L121) | Unresolved invocation target |
| 56 | `NEXT-RUNTIME-001` | [artifacts/veroxa-sites/app/auth/callback/route.ts:9](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/auth/callback/route.ts#L9) | Unresolved invocation target |
| 57 | `OPENAI-002` | [artifacts/veroxa-sites/app/api/internal/momo/content-ai/recover/route.ts:21](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/content-ai/recover/route.ts#L21) | A condition decides whether openai#default runs |
| 58 | `OPENAI-002` | [artifacts/veroxa-sites/app/api/openai/webhook/route.ts:14](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/openai/webhook/route.ts#L14) | A condition decides whether openai#default runs |
| 59 | `OPENAI-003` | [artifacts/veroxa-sites/app/api/internal/momo/content-ai/recover/route.ts:21](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/content-ai/recover/route.ts#L21) | A condition decides whether openai#default runs |
| 60 | `OPENAI-003` | [artifacts/veroxa-sites/app/api/openai/webhook/route.ts:14](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/openai/webhook/route.ts#L14) | A condition decides whether openai#default runs |
| 61 | `SUPABASE-002` | [artifacts/veroxa-sites/app/api/internal/momo/media/recover/route.ts:35](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/media/recover/route.ts#L35) | A condition decides whether @supabase/supabase-js#createClient runs |
| 62 | `SUPABASE-002` | [artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts:108](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts#L108) | A condition decides whether @supabase/supabase-js#createClient runs |
| 63 | `SUPABASE-002` | [artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts:127](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts#L127) | A condition decides whether @supabase/supabase-js#createClient runs |
| 64 | `SUPABASE-002` | [artifacts/veroxa-sites/app/api/internal/veroxa/media/inspection-preflight/route.ts:51](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/media/inspection-preflight/route.ts#L51) | A condition decides whether @supabase/supabase-js#createClient runs |
| 65 | `SUPABASE-002` | [artifacts/veroxa-sites/app/api/team/restaurant-audits/research/route.ts:68](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/restaurant-audits/research/route.ts#L68) | Unresolved argument of @supabase/supabase-js#createClient |
| 66 | `SUPABASE-002` | [scripts/src/provision-approved-momo-client-identity.ts:22](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/scripts/src/provision-approved-momo-client-identity.ts#L22) | Unresolved argument of @supabase/supabase-js#createClient |
| 67 | `SUPABASE-002` | [scripts/src/provision-approved-team-identity.ts:22](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/scripts/src/provision-approved-team-identity.ts#L22) | Unresolved argument of @supabase/supabase-js#createClient |
| 68 | `SUPABASE-002` | [scripts/src/smoke-approved-team-auth.ts:41](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/scripts/src/smoke-approved-team-auth.ts#L41) | Unresolved argument of @supabase/supabase-js#createClient |
| 69 | `SUPABASE-002` | [scripts/src/smoke-approved-team-auth.ts:56](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/scripts/src/smoke-approved-team-auth.ts#L56) | Unresolved argument of @supabase/supabase-js#createClient |
| 70 | `SUPABASE-003` | [artifacts/veroxa-sites/app/api/internal/momo/media/recover/route.ts:35](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/media/recover/route.ts#L35) | A condition decides whether @supabase/supabase-js#createClient runs |
| 71 | `SUPABASE-003` | [artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts:108](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts#L108) | A condition decides whether @supabase/supabase-js#createClient runs |
| 72 | `SUPABASE-003` | [artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts:127](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts#L127) | A condition decides whether @supabase/supabase-js#createClient runs |
| 73 | `SUPABASE-003` | [artifacts/veroxa-sites/app/api/internal/veroxa/media/inspection-preflight/route.ts:51](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/media/inspection-preflight/route.ts#L51) | A condition decides whether @supabase/supabase-js#createClient runs |
| 74 | `SUPABASE-003` | [artifacts/veroxa-sites/app/api/team/restaurant-audits/research/route.ts:68](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/team/restaurant-audits/research/route.ts#L68) | Unresolved argument of @supabase/supabase-js#createClient |
| 75 | `SUPABASE-003` | [scripts/src/provision-approved-momo-client-identity.ts:22](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/scripts/src/provision-approved-momo-client-identity.ts#L22) | Unresolved argument of @supabase/supabase-js#createClient |
| 76 | `SUPABASE-003` | [scripts/src/provision-approved-team-identity.ts:22](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/scripts/src/provision-approved-team-identity.ts#L22) | Unresolved argument of @supabase/supabase-js#createClient |
| 77 | `SUPABASE-003` | [scripts/src/smoke-approved-team-auth.ts:41](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/scripts/src/smoke-approved-team-auth.ts#L41) | Unresolved argument of @supabase/supabase-js#createClient |
| 78 | `SUPABASE-003` | [scripts/src/smoke-approved-team-auth.ts:56](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/scripts/src/smoke-approved-team-auth.ts#L56) | Unresolved argument of @supabase/supabase-js#createClient |
| 79 | `SUPABASE-006` | [artifacts/veroxa-sites/app/api/internal/momo/media/recover/route.ts:35](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/momo/media/recover/route.ts#L35) | A condition decides whether @supabase/supabase-js#createClient runs |
| 80 | `SUPABASE-006` | [artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts:108](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts#L108) | A condition decides whether @supabase/supabase-js#createClient runs |
| 81 | `SUPABASE-006` | [artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts:127](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/acceptance-auth-proof/route.ts#L127) | A condition decides whether @supabase/supabase-js#createClient runs |
| 82 | `SUPABASE-006` | [artifacts/veroxa-sites/app/api/internal/veroxa/media/inspection-preflight/route.ts:51](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/artifacts/veroxa-sites/app/api/internal/veroxa/media/inspection-preflight/route.ts#L51) | A condition decides whether @supabase/supabase-js#createClient runs |
| 83 | `TQ-QUERY-001` | [lib/api-client-react/src/generated/api.ts:96](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/lib/api-client-react/src/generated/api.ts#L96) | Unresolved argument of @tanstack/react-query#useQuery |
| 84 | `TQ-QUERY-006` | [lib/api-client-react/src/generated/api.ts:96](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/lib/api-client-react/src/generated/api.ts#L96) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 85 | `TQ-QUERY-012` | [lib/api-client-react/src/generated/api.ts:96](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/lib/api-client-react/src/generated/api.ts#L96) | Cannot verify @tanstack/react-query#useQuery enabled |
| 86 | `TQ-QUERY-014` | [lib/api-client-react/src/generated/api.ts:96](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/lib/api-client-react/src/generated/api.ts#L96) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 87 | `TQ-QUERY-015` | [lib/api-client-react/src/generated/api.ts:96](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/lib/api-client-react/src/generated/api.ts#L96) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 88 | `TQ-QUERY-016` | [lib/api-client-react/src/generated/api.ts:96](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/lib/api-client-react/src/generated/api.ts#L96) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 89 | `TQ-QUERY-017` | [lib/api-client-react/src/generated/api.ts:96](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/lib/api-client-react/src/generated/api.ts#L96) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 90 | `TQ-QUERY-019` | [lib/api-client-react/src/generated/api.ts:96](https://github.com/farazmunirgohar-vxa/Veroxa/blob/889759ac373eebe5faca31ecebdc515377e2417c/lib/api-client-react/src/generated/api.ts#L96) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.6 | 0 | 96 | 55 | 1,108 |
| `react` | 19.2.6 | 0 | 87 | 0 | 0 |
| `@supabase/supabase-js` | 2.106.1, 2.110.2 | 0 | 6 | 22 | 0 |
| `express` | 5.2.1 | 0 | 21 | 1 | 2 |
| `@tanstack/react-query` | 5.100.9 | 0 | 0 | 8 | 0 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 7 |
| `openai` | 7.3.0 | 0 | 1 | 4 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 1 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 2 |
| `@vitejs/plugin-react` | 6.0.2 | 0 | 1 | 0 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 1 | 0 | 0 |
| `vite` | 8.0.13 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.6 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **215** | **90** | **1,120** |

<details>
<summary>Results by rule (64 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 7 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 7 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 533 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 20 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 533 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 2 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 16 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 16 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 6 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 5 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 55 | 2 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 16 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 21 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 2 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 2 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 1 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 1 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 29 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 48 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 9 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 9 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 5 | 4 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `pino` 9.14.0 (rules cover 10.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `cookie-parser`, `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, so their rules did not run.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/vite-plugin`, `@supabase/ssr`, `@tailwindcss/postcss`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-rsc`, `ajv`, `ajv-formats`, `drizzle-kit`, `drizzle-zod`, `esbuild`, `esbuild-plugin-pino`, `eslint`, `eslint-config-next`, `fast-png`, `jpeg-js`, `miniflare`, `orval`, `pino-http`, `pino-pretty`, `prettier`, `react-server-dom-webpack`, `thread-stream`, `tsx`, `typescript`, `vinext`, `wrangler`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/farazmunirgohar-vxa/Veroxa.git
cd Veroxa
git checkout 889759ac373eebe5faca31ecebdc515377e2417c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
