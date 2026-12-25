# Hombre2021/ashaac-nextjs

The scan reported no problems. 103 of the 1,390 checks stayed open.

| | |
|---|---|
| Project | [Hombre2021/ashaac-nextjs](https://github.com/Hombre2021/ashaac-nextjs) |
| Commit | [`0c79a21`](https://github.com/Hombre2021/ashaac-nextjs/tree/0c79a21208084221664b0debaf6308b10f3ac289) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 144 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,390 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 435 | The code follows the rule |
| Open | 103 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 852 | The rule does not concern this place or the installed version |
| **Total** | **1,390** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Hombre2021__ashaac-nextjs.csv](Hombre2021__ashaac-nextjs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 39 | Another function builds it. |
| The call cannot be followed | 36 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 24 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **103** | |

<details>
<summary>All 103 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/about/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/about/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/app/ac-repair/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/ac-repair/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/contact/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/contact/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/emergency-hvac-repair-west-jordan/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/emergency-hvac-repair-west-jordan/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/emergency-hvac-repair/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/emergency-hvac-repair/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/faqs/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/faqs/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/furnace-repair/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/furnace-repair/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/projects/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/projects/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/reviews/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/reviews/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/service-areas/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/service-areas/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/services/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/services/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/valley/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/valley/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-HANDLER-001` | [src/app/api/assistant/appointments/manage/route.ts:101](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/appointments/manage/route.ts#L101) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [src/app/api/assistant/callback-textability/route.ts:29](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/callback-textability/route.ts#L29) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [src/app/api/assistant/chat/route.ts:141](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/chat/route.ts#L141) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [src/app/api/assistant/costs/route.ts:15](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/costs/route.ts#L15) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [src/app/api/assistant/hotlist/route.ts:47](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/hotlist/route.ts#L47) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [src/app/api/assistant/knowledge/ingest/route.ts:57](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/knowledge/ingest/route.ts#L57) | Unresolved result for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/assistant/knowledge/ingest/route.ts:61](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/knowledge/ingest/route.ts#L61) | Unresolved result for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/assistant/knowledge/status/route.ts:6](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/knowledge/status/route.ts#L6) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [src/app/api/assistant/lead/route.ts:359](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/lead/route.ts#L359) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [src/app/api/assistant/metrics/route.ts:19](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/metrics/route.ts#L19) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [src/app/api/assistant/parity/confidence/route.ts:33](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/parity/confidence/route.ts#L33) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/api/assistant/parity/daily/route.ts:30](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/parity/daily/route.ts#L30) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [src/app/api/assistant/parity/daily/route.ts:60](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/parity/daily/route.ts#L60) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [src/app/api/assistant/phone/mcp/route.ts:757](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/phone/mcp/route.ts#L757) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [src/app/api/assistant/phone/route.ts:1475](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/phone/route.ts#L1475) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [src/app/api/assistant/phone/tts/route.ts:10](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/phone/tts/route.ts#L10) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/api/assistant/phone/typing/route.ts:3](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/phone/typing/route.ts#L3) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [src/app/api/assistant/phone/typing/route.ts:3](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/phone/typing/route.ts#L3) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [src/app/api/assistant/spam/reviews/route.ts:24](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/spam/reviews/route.ts#L24) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [src/app/api/assistant/spam/rules/route.ts:24](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/spam/rules/route.ts#L24) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [src/app/api/assistant/spam/rules/route.ts:33](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/spam/rules/route.ts#L33) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [src/app/api/assistant/spam/rules/route.ts:61](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/spam/rules/route.ts#L61) | Unresolved result flow for DELETE |
| 35 | `NEXT-HANDLER-001` | [src/app/api/assistant/text-threads/open/route.ts:27](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/text-threads/open/route.ts#L27) | Unresolved result flow for POST |
| 36 | `NEXT-HANDLER-001` | [src/app/api/assistant/text-threads/route.ts:4](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/text-threads/route.ts#L4) | Unresolved result flow for GET |
| 37 | `NEXT-HANDLER-001` | [src/app/api/book/availability/route.ts:11](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/book/availability/route.ts#L11) | Unresolved result flow for GET |
| 38 | `NEXT-HANDLER-001` | [src/app/api/book/health/route.ts:49](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/book/health/route.ts#L49) | Unresolved result flow for GET |
| 39 | `NEXT-HANDLER-001` | [src/app/api/book/route.ts:205](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/book/route.ts#L205) | Unresolved result flow for GET |
| 40 | `NEXT-HANDLER-001` | [src/app/api/book/route.ts:236](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/book/route.ts#L236) | Unresolved result flow for POST |
| 41 | `NEXT-HANDLER-001` | [src/app/api/book/upload/route.ts:26](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/book/upload/route.ts#L26) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [src/app/api/contact/route.ts:15](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/contact/route.ts#L15) | Unresolved result flow for POST |
| 43 | `NEXT-HANDLER-001` | [src/app/api/diy/route.ts:32](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/diy/route.ts#L32) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [src/app/api/manager/appointments/route.ts:18](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/manager/appointments/route.ts#L18) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [src/app/api/manager/assistant-dashboard/route.ts:143](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/manager/assistant-dashboard/route.ts#L143) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [src/app/api/webhooks/meta/messenger/route.ts:54](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/webhooks/meta/messenger/route.ts#L54) | Unresolved result flow for GET |
| 47 | `NEXT-HANDLER-001` | [src/app/api/webhooks/meta/messenger/route.ts:68](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/webhooks/meta/messenger/route.ts#L68) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [src/app/api/webhooks/openai/realtime/control/route.ts:21](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/webhooks/openai/realtime/control/route.ts#L21) | Unresolved result flow for POST |
| 49 | `NEXT-HANDLER-001` | [src/app/api/webhooks/openai/realtime/route.ts:538](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/webhooks/openai/realtime/route.ts#L538) | Unresolved result flow for POST |
| 50 | `NEXT-HANDLER-001` | [src/app/api/webhooks/twilio/sms/route.ts:64](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/webhooks/twilio/sms/route.ts#L64) | Unresolved result flow for POST |
| 51 | `NEXT-ISR-001` | [src/app/api/assistant/appointments/manage/route.ts:101](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/appointments/manage/route.ts#L101) | Unresolved invocation target |
| 52 | `NEXT-ISR-001` | [src/app/api/assistant/callback-textability/route.ts:29](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/callback-textability/route.ts#L29) | Unsupported invocation path |
| 53 | `NEXT-ISR-001` | [src/app/api/assistant/chat/route.ts:141](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/chat/route.ts#L141) | Unresolved invocation target |
| 54 | `NEXT-ISR-001` | [src/app/api/assistant/costs/route.ts:15](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/costs/route.ts#L15) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [src/app/api/assistant/hotlist/route.ts:47](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/hotlist/route.ts#L47) | Unresolved invocation target |
| 56 | `NEXT-ISR-001` | [src/app/api/assistant/knowledge/ingest/route.ts:56](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/knowledge/ingest/route.ts#L56) | Unresolved invocation target |
| 57 | `NEXT-ISR-001` | [src/app/api/assistant/knowledge/ingest/route.ts:60](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/knowledge/ingest/route.ts#L60) | Unresolved invocation target |
| 58 | `NEXT-ISR-001` | [src/app/api/assistant/knowledge/status/route.ts:6](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/knowledge/status/route.ts#L6) | Unresolved invocation target |
| 59 | `NEXT-ISR-001` | [src/app/api/assistant/lead/route.ts:359](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/lead/route.ts#L359) | Unsupported invocation expression |
| 60 | `NEXT-ISR-001` | [src/app/api/assistant/metrics/route.ts:19](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/metrics/route.ts#L19) | Unresolved invocation target |
| 61 | `NEXT-ISR-001` | [src/app/api/assistant/parity/confidence/route.ts:33](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/parity/confidence/route.ts#L33) | Unresolved invocation target |
| 62 | `NEXT-ISR-001` | [src/app/api/assistant/parity/daily/route.ts:30](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/parity/daily/route.ts#L30) | Unresolved invocation target |
| 63 | `NEXT-ISR-001` | [src/app/api/assistant/parity/daily/route.ts:60](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/parity/daily/route.ts#L60) | Unresolved invocation target |
| 64 | `NEXT-ISR-001` | [src/app/api/assistant/phone/mcp/route.ts:757](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/phone/mcp/route.ts#L757) | Unresolved invocation target |
| 65 | `NEXT-ISR-001` | [src/app/api/assistant/phone/route.ts:1475](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/phone/route.ts#L1475) | Unresolved invocation target |
| 66 | `NEXT-ISR-001` | [src/app/api/assistant/phone/tts/route.ts:10](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/phone/tts/route.ts#L10) | Unresolved invocation target |
| 67 | `NEXT-ISR-001` | [src/app/api/assistant/spam/reviews/route.ts:24](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/spam/reviews/route.ts#L24) | Unresolved invocation target |
| 68 | `NEXT-ISR-001` | [src/app/api/assistant/spam/rules/route.ts:24](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/spam/rules/route.ts#L24) | Unresolved invocation target |
| 69 | `NEXT-ISR-001` | [src/app/api/assistant/spam/rules/route.ts:33](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/spam/rules/route.ts#L33) | Unresolved invocation target |
| 70 | `NEXT-ISR-001` | [src/app/api/assistant/spam/rules/route.ts:61](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/spam/rules/route.ts#L61) | Unresolved invocation target |
| 71 | `NEXT-ISR-001` | [src/app/api/assistant/text-threads/open/route.ts:27](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/text-threads/open/route.ts#L27) | Unresolved invocation target |
| 72 | `NEXT-ISR-001` | [src/app/api/assistant/text-threads/route.ts:4](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/assistant/text-threads/route.ts#L4) | Unresolved invocation target |
| 73 | `NEXT-ISR-001` | [src/app/api/book/availability/route.ts:11](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/book/availability/route.ts#L11) | Unsupported invocation expression |
| 74 | `NEXT-ISR-001` | [src/app/api/book/health/route.ts:49](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/book/health/route.ts#L49) | Unsupported invocation path |
| 75 | `NEXT-ISR-001` | [src/app/api/book/route.ts:205](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/book/route.ts#L205) | Unresolved invocation target |
| 76 | `NEXT-ISR-001` | [src/app/api/book/route.ts:236](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/book/route.ts#L236) | Unresolved invocation target |
| 77 | `NEXT-ISR-001` | [src/app/api/book/upload/route.ts:26](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/book/upload/route.ts#L26) | Unresolved invocation target |
| 78 | `NEXT-ISR-001` | [src/app/api/contact/route.ts:15](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/contact/route.ts#L15) | Unsupported invocation path |
| 79 | `NEXT-ISR-001` | [src/app/api/diy/route.ts:32](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/diy/route.ts#L32) | Unsupported invocation path |
| 80 | `NEXT-ISR-001` | [src/app/api/manager/appointments/route.ts:18](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/manager/appointments/route.ts#L18) | Unresolved invocation target |
| 81 | `NEXT-ISR-001` | [src/app/api/manager/assistant-dashboard/route.ts:143](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/manager/assistant-dashboard/route.ts#L143) | Unresolved invocation target |
| 82 | `NEXT-ISR-001` | [src/app/api/webhooks/meta/messenger/route.ts:54](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/webhooks/meta/messenger/route.ts#L54) | Unsupported invocation path |
| 83 | `NEXT-ISR-001` | [src/app/api/webhooks/meta/messenger/route.ts:68](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/webhooks/meta/messenger/route.ts#L68) | Unresolved invocation target |
| 84 | `NEXT-ISR-001` | [src/app/api/webhooks/openai/realtime/control/route.ts:21](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/webhooks/openai/realtime/control/route.ts#L21) | Unresolved invocation target |
| 85 | `NEXT-ISR-001` | [src/app/api/webhooks/openai/realtime/route.ts:538](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/webhooks/openai/realtime/route.ts#L538) | Unresolved invocation target |
| 86 | `NEXT-ISR-001` | [src/app/api/webhooks/twilio/sms/route.ts:64](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/api/webhooks/twilio/sms/route.ts#L64) | Unsupported invocation path |
| 87 | `NEXT-LINK-001` | [src/app/service-areas/page.tsx:103](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/service-areas/page.tsx#L103) | Cannot verify next/link#default href, as |
| 88 | `NEXT-LINK-001` | [src/components/LocalServicePage.tsx:127](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/components/LocalServicePage.tsx#L127) | Cannot verify next/link#default href, as |
| 89 | `NEXT-LINK-001` | [src/components/ServiceAreasSection.tsx:117](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/components/ServiceAreasSection.tsx#L117) | Cannot verify next/link#default href, as |
| 90 | `NEXT-LINK-001` | [src/components/ServiceAreasSection.tsx:119](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/components/ServiceAreasSection.tsx#L119) | Cannot verify next/link#default href, as |
| 91 | `NEXT-RENDER-001` | [src/app/services/\[city\]/\[offering\]/page.tsx:24](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/services/%5Bcity%5D/%5Boffering%5D/page.tsx#L24) | Unresolved return for generateStaticParams |
| 92 | `NEXT-RSC-001` | [src/app/about/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/about/page.tsx#L1) | Unresolved nested view calls |
| 93 | `NEXT-RSC-001` | [src/app/ac-repair/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/ac-repair/page.tsx#L1) | Unresolved nested view calls |
| 94 | `NEXT-RSC-001` | [src/app/contact/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/contact/page.tsx#L1) | Unresolved nested view calls |
| 95 | `NEXT-RSC-001` | [src/app/emergency-hvac-repair-west-jordan/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/emergency-hvac-repair-west-jordan/page.tsx#L1) | Unresolved nested view calls |
| 96 | `NEXT-RSC-001` | [src/app/emergency-hvac-repair/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/emergency-hvac-repair/page.tsx#L1) | Unresolved nested view calls |
| 97 | `NEXT-RSC-001` | [src/app/faqs/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/faqs/page.tsx#L1) | Unresolved nested view calls |
| 98 | `NEXT-RSC-001` | [src/app/furnace-repair/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/furnace-repair/page.tsx#L1) | Unresolved nested view calls |
| 99 | `NEXT-RSC-001` | [src/app/projects/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/projects/page.tsx#L1) | Unresolved nested view calls |
| 100 | `NEXT-RSC-001` | [src/app/reviews/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/reviews/page.tsx#L1) | Unresolved nested view calls |
| 101 | `NEXT-RSC-001` | [src/app/service-areas/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/service-areas/page.tsx#L1) | Unresolved nested view calls |
| 102 | `NEXT-RSC-001` | [src/app/services/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/services/page.tsx#L1) | Unresolved nested view calls |
| 103 | `NEXT-RSC-001` | [src/app/valley/page.tsx:1](https://github.com/Hombre2021/ashaac-nextjs/blob/0c79a21208084221664b0debaf6308b10f3ac289/src/app/valley/page.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.3 | 0 | 393 | 103 | 852 |
| `react` | 19.2.3 | 0 | 34 | 0 | 0 |
| `react-hook-form` | 7.70.0 | 0 | 5 | 0 | 0 |
| `openai` | 7.1.0 | 0 | 3 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **435** | **103** | **852** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 312 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 61 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 312 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 58 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 17 | 12 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 29 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 2 | 38 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 1 | 0 | 26 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 4 | 36 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 141 | 4 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 31 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 15 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 86 | 12 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 40 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 62 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 30 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`OPENAI-007`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/resources/webhooks/webhooks.ts#L198-L245) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 17 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@playwright/test`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/ws`, `@vercel/blob`, `eslint`, `eslint-config-next`, `next-seo`, `next-sitemap`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Hombre2021/ashaac-nextjs.git
cd ashaac-nextjs
git checkout 0c79a21208084221664b0debaf6308b10f3ac289
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
