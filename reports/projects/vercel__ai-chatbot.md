# vercel/ai-chatbot

The scan reported no problems. 163 of the 1,778 checks stayed open.

| | |
|---|---|
| Project | [vercel/ai-chatbot](https://github.com/vercel/ai-chatbot) |
| Commit | [`a8989b5`](https://github.com/vercel/ai-chatbot/tree/a8989b522fa3672a2ae52f053105e40993b36ca1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 156 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,778 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 528 | The code follows the rule |
| Open | 163 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,087 | The rule does not concern this place or the installed version |
| **Total** | **1,778** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [vercel__ai-chatbot.csv](vercel__ai-chatbot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 90 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 26 | For example, a function builds the configuration. |
| An export or result cannot be read | 18 | Another function builds it. |
| The call cannot be followed | 14 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **163** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/next.config.ts#L1))

<details>
<summary>All 163 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [components/chat/weather.tsx:349](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/components/chat/weather.tsx#L349) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [components/chat/weather.tsx:400](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/components/chat/weather.tsx#L400) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [components/chat/weather.tsx:424](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/components/chat/weather.tsx#L424) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [components/chat/weather.tsx:428](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/components/chat/weather.tsx#L428) | Unresolved argument of date-fns#format |
| 5 | `DRIZZLE-014` | [lib/db/queries.ts:285](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/db/queries.ts#L285) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 6 | `DRIZZLE-018` | [lib/db/queries.ts:233](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/db/queries.ts#L233) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 7 | `DRIZZLE-018` | [lib/db/queries.ts:437](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/db/queries.ts#L437) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 8 | `NEXT-ACTION-001` | [app/(auth)/actions.ts:18](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/actions.ts#L18) | - |
| 9 | `NEXT-ACTION-001` | [app/(auth)/actions.ts:54](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/actions.ts#L54) | - |
| 10 | `NEXT-ACTION-001` | [app/(chat)/actions.ts:13](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/actions.ts#L13) | - |
| 11 | `NEXT-ACTION-001` | [app/(chat)/actions.ts:18](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/actions.ts#L18) | - |
| 12 | `NEXT-ACTION-001` | [app/(chat)/actions.ts:40](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/actions.ts#L40) | - |
| 13 | `NEXT-ACTION-001` | [artifacts/actions.ts:6](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/artifacts/actions.ts#L6) | - |
| 14 | `NEXT-APP-001` | [app/(auth)/api/auth/\[...nextauth\]/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/api/auth/%5B...nextauth%5D/route.ts#L1) | - |
| 15 | `NEXT-APP-001` | [app/(auth)/api/auth/guest/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/api/auth/guest/route.ts#L1) | - |
| 16 | `NEXT-APP-001` | [app/(auth)/login/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/login/page.tsx#L1) | - |
| 17 | `NEXT-APP-001` | [app/(auth)/register/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/register/page.tsx#L1) | - |
| 18 | `NEXT-APP-001` | [app/(chat)/api/chat/\[id\]/stream/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/%5Bid%5D/stream/route.ts#L1) | - |
| 19 | `NEXT-APP-001` | [app/(chat)/api/chat/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/route.ts#L1) | - |
| 20 | `NEXT-APP-001` | [app/(chat)/api/document/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/document/route.ts#L1) | - |
| 21 | `NEXT-APP-001` | [app/(chat)/api/files/upload/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/files/upload/route.ts#L1) | - |
| 22 | `NEXT-APP-001` | [app/(chat)/api/history/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/history/route.ts#L1) | - |
| 23 | `NEXT-APP-001` | [app/(chat)/api/messages/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/messages/route.ts#L1) | - |
| 24 | `NEXT-APP-001` | [app/(chat)/api/models/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/models/route.ts#L1) | - |
| 25 | `NEXT-APP-001` | [app/(chat)/api/suggestions/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/suggestions/route.ts#L1) | - |
| 26 | `NEXT-APP-001` | [app/(chat)/api/vote/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/vote/route.ts#L1) | - |
| 27 | `NEXT-APP-001` | [app/(chat)/chat/\[id\]/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/chat/%5Bid%5D/page.tsx#L1) | - |
| 28 | `NEXT-APP-001` | [app/(chat)/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/page.tsx#L1) | - |
| 29 | `NEXT-CLIENT-001` | [app/(auth)/login/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/login/page.tsx#L1) | - |
| 30 | `NEXT-CLIENT-001` | [app/(auth)/login/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/login/page.tsx#L1) | - |
| 31 | `NEXT-CLIENT-001` | [app/(auth)/register/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/register/page.tsx#L1) | - |
| 32 | `NEXT-CLIENT-001` | [app/(auth)/register/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/register/page.tsx#L1) | - |
| 33 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 34 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/next.config.ts#L1) | Unresolved configuration field distDir |
| 35 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/next.config.ts#L1) | Unresolved configuration field basePath |
| 36 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/next.config.ts#L1) | Unresolved configuration combination |
| 37 | `NEXT-FETCH-001` | [app/(auth)/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/layout.tsx#L1) | - |
| 38 | `NEXT-FETCH-001` | [app/(chat)/chat/\[id\]/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/chat/%5Bid%5D/page.tsx#L1) | - |
| 39 | `NEXT-FETCH-001` | [app/(chat)/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/layout.tsx#L1) | - |
| 40 | `NEXT-FETCH-001` | [app/(chat)/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/page.tsx#L1) | - |
| 41 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/layout.tsx#L1) | - |
| 42 | `NEXT-GROUP-001` | [app/(auth)/login/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/login/page.tsx#L1) | - |
| 43 | `NEXT-GROUP-001` | [app/(auth)/register/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/register/page.tsx#L1) | - |
| 44 | `NEXT-GROUP-001` | [app/(chat)/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/page.tsx#L1) | - |
| 45 | `NEXT-HANDLER-001` | [app/(auth)/api/auth/\[...nextauth\]/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved entry GET |
| 46 | `NEXT-HANDLER-001` | [app/(auth)/api/auth/\[...nextauth\]/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved entry POST |
| 47 | `NEXT-HANDLER-001` | [app/(auth)/api/auth/guest/route.ts:6](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/api/auth/guest/route.ts#L6) | Unresolved result flow for GET |
| 48 | `NEXT-HANDLER-001` | [app/(chat)/api/chat/\[id\]/stream/route.ts:2](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/%5Bid%5D/stream/route.ts#L2) | - |
| 49 | `NEXT-HANDLER-001` | [app/(chat)/api/chat/route.ts:70](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/route.ts#L70) | Unresolved result flow for POST |
| 50 | `NEXT-HANDLER-001` | [app/(chat)/api/chat/route.ts:447](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/route.ts#L447) | Unresolved result flow for DELETE |
| 51 | `NEXT-HANDLER-001` | [app/(chat)/api/document/route.ts:19](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/document/route.ts#L19) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [app/(chat)/api/document/route.ts:51](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/document/route.ts#L51) | Unresolved result flow for POST |
| 53 | `NEXT-HANDLER-001` | [app/(chat)/api/document/route.ts:110](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/document/route.ts#L110) | Unresolved result flow for DELETE |
| 54 | `NEXT-HANDLER-001` | [app/(chat)/api/files/upload/route.ts:18](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/files/upload/route.ts#L18) | Unresolved result flow for POST |
| 55 | `NEXT-HANDLER-001` | [app/(chat)/api/history/route.ts:6](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/history/route.ts#L6) | Unresolved result flow for GET |
| 56 | `NEXT-HANDLER-001` | [app/(chat)/api/history/route.ts:39](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/history/route.ts#L39) | Unresolved result flow for DELETE |
| 57 | `NEXT-HANDLER-001` | [app/(chat)/api/messages/route.ts:5](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/messages/route.ts#L5) | Unresolved result flow for GET |
| 58 | `NEXT-HANDLER-001` | [app/(chat)/api/models/route.ts:3](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/models/route.ts#L3) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [app/(chat)/api/suggestions/route.ts:5](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/suggestions/route.ts#L5) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [app/(chat)/api/vote/route.ts:17](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/vote/route.ts#L17) | Unresolved result flow for GET |
| 61 | `NEXT-HANDLER-001` | [app/(chat)/api/vote/route.ts:49](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/vote/route.ts#L49) | Unresolved result flow for PATCH |
| 62 | `NEXT-IMAGE-001` | [components/chat/preview-attachment.tsx:23](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/components/chat/preview-attachment.tsx#L23) | Cannot verify next/image#default width, height |
| 63 | `NEXT-INSTRUMENT-001` | [instrumentation.ts:5](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/instrumentation.ts#L5) | Unresolved configuration field output |
| 64 | `NEXT-ISR-001` | [app/(auth)/api/auth/\[...nextauth\]/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved entry GET |
| 65 | `NEXT-ISR-001` | [app/(auth)/api/auth/\[...nextauth\]/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved entry POST |
| 66 | `NEXT-ISR-001` | [app/(auth)/api/auth/guest/route.ts:6](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/api/auth/guest/route.ts#L6) | Unresolved invocation target |
| 67 | `NEXT-ISR-001` | [app/(chat)/api/chat/\[id\]/stream/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/%5Bid%5D/stream/route.ts#L1) | - |
| 68 | `NEXT-ISR-001` | [app/(chat)/api/chat/route.ts:70](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/route.ts#L70) | Unsupported invocation path |
| 69 | `NEXT-ISR-001` | [app/(chat)/api/chat/route.ts:447](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/route.ts#L447) | Unresolved invocation target |
| 70 | `NEXT-ISR-001` | [app/(chat)/api/document/route.ts:19](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/document/route.ts#L19) | Unresolved invocation target |
| 71 | `NEXT-ISR-001` | [app/(chat)/api/document/route.ts:51](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/document/route.ts#L51) | Unresolved invocation target |
| 72 | `NEXT-ISR-001` | [app/(chat)/api/document/route.ts:110](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/document/route.ts#L110) | Unresolved invocation target |
| 73 | `NEXT-ISR-001` | [app/(chat)/api/files/upload/route.ts:18](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/files/upload/route.ts#L18) | Unresolved invocation target |
| 74 | `NEXT-ISR-001` | [app/(chat)/api/history/route.ts:6](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/history/route.ts#L6) | Unresolved invocation target |
| 75 | `NEXT-ISR-001` | [app/(chat)/api/history/route.ts:39](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/history/route.ts#L39) | Unresolved invocation target |
| 76 | `NEXT-ISR-001` | [app/(chat)/api/messages/route.ts:5](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/messages/route.ts#L5) | Unresolved invocation target |
| 77 | `NEXT-ISR-001` | [app/(chat)/api/models/route.ts:3](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/models/route.ts#L3) | Unresolved invocation target |
| 78 | `NEXT-ISR-001` | [app/(chat)/api/suggestions/route.ts:5](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/suggestions/route.ts#L5) | Unresolved invocation target |
| 79 | `NEXT-ISR-001` | [app/(chat)/api/vote/route.ts:17](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/vote/route.ts#L17) | Unresolved invocation target |
| 80 | `NEXT-ISR-001` | [app/(chat)/api/vote/route.ts:49](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/vote/route.ts#L49) | Unsupported invocation path |
| 81 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/layout.tsx#L1) | - |
| 82 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/next.config.ts#L1) | Unresolved configuration combination |
| 83 | `NEXT-META-001` | [app/(auth)/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/layout.tsx#L1) | - |
| 84 | `NEXT-META-001` | [app/(auth)/login/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/login/page.tsx#L1) | - |
| 85 | `NEXT-META-001` | [app/(auth)/register/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/register/page.tsx#L1) | - |
| 86 | `NEXT-META-001` | [app/(chat)/chat/\[id\]/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/chat/%5Bid%5D/page.tsx#L1) | - |
| 87 | `NEXT-META-001` | [app/(chat)/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/layout.tsx#L1) | - |
| 88 | `NEXT-META-001` | [app/(chat)/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/page.tsx#L1) | - |
| 89 | `NEXT-META-001` | [app/layout.tsx:9](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/layout.tsx#L9) | - |
| 90 | `NEXT-PROXY-001` | [proxy.ts:5](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/proxy.ts#L5) | - |
| 91 | `NEXT-PROXY-002` | [proxy.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/proxy.ts#L1) | - |
| 92 | `NEXT-RSC-001` | [app/(auth)/api/auth/\[...nextauth\]/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/api/auth/%5B...nextauth%5D/route.ts#L1) | - |
| 93 | `NEXT-RSC-001` | [app/(auth)/api/auth/guest/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/api/auth/guest/route.ts#L1) | - |
| 94 | `NEXT-RSC-001` | [app/(auth)/auth.config.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/auth.config.ts#L1) | - |
| 95 | `NEXT-RSC-001` | [app/(auth)/auth.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/auth.ts#L1) | - |
| 96 | `NEXT-RSC-001` | [app/(auth)/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/layout.tsx#L1) | - |
| 97 | `NEXT-RSC-001` | [app/(chat)/api/chat/\[id\]/stream/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/%5Bid%5D/stream/route.ts#L1) | - |
| 98 | `NEXT-RSC-001` | [app/(chat)/api/chat/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/route.ts#L1) | - |
| 99 | `NEXT-RSC-001` | [app/(chat)/api/chat/schema.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/schema.ts#L1) | - |
| 100 | `NEXT-RSC-001` | [app/(chat)/api/document/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/document/route.ts#L1) | - |
| 101 | `NEXT-RSC-001` | [app/(chat)/api/files/upload/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/files/upload/route.ts#L1) | - |
| 102 | `NEXT-RSC-001` | [app/(chat)/api/history/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/history/route.ts#L1) | - |
| 103 | `NEXT-RSC-001` | [app/(chat)/api/messages/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/messages/route.ts#L1) | - |
| 104 | `NEXT-RSC-001` | [app/(chat)/api/models/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/models/route.ts#L1) | - |
| 105 | `NEXT-RSC-001` | [app/(chat)/api/suggestions/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/suggestions/route.ts#L1) | - |
| 106 | `NEXT-RSC-001` | [app/(chat)/api/vote/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/vote/route.ts#L1) | - |
| 107 | `NEXT-RSC-001` | [app/(chat)/chat/\[id\]/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/chat/%5Bid%5D/page.tsx#L1) | - |
| 108 | `NEXT-RSC-001` | [app/(chat)/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/layout.tsx#L1) | - |
| 109 | `NEXT-RSC-001` | [app/(chat)/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/page.tsx#L1) | - |
| 110 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/layout.tsx#L1) | - |
| 111 | `NEXT-RSC-001` | [artifacts/code/server.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/artifacts/code/server.ts#L1) | - |
| 112 | `NEXT-RSC-001` | [artifacts/sheet/server.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/artifacts/sheet/server.ts#L1) | - |
| 113 | `NEXT-RSC-001` | [artifacts/text/server.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/artifacts/text/server.ts#L1) | - |
| 114 | `NEXT-RSC-001` | [components/chat/icons.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/components/chat/icons.tsx#L1) | - |
| 115 | `NEXT-RSC-001` | [instrumentation.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/instrumentation.ts#L1) | - |
| 116 | `NEXT-RSC-001` | [lib/ai/entitlements.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ai/entitlements.ts#L1) | - |
| 117 | `NEXT-RSC-001` | [lib/ai/generate-title.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ai/generate-title.ts#L1) | - |
| 118 | `NEXT-RSC-001` | [lib/ai/models.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ai/models.ts#L1) | - |
| 119 | `NEXT-RSC-001` | [lib/ai/prompts.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ai/prompts.ts#L1) | - |
| 120 | `NEXT-RSC-001` | [lib/ai/providers.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ai/providers.ts#L1) | - |
| 121 | `NEXT-RSC-001` | [lib/ai/tools/create-document.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ai/tools/create-document.ts#L1) | - |
| 122 | `NEXT-RSC-001` | [lib/ai/tools/edit-document.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ai/tools/edit-document.ts#L1) | - |
| 123 | `NEXT-RSC-001` | [lib/ai/tools/get-weather.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ai/tools/get-weather.ts#L1) | - |
| 124 | `NEXT-RSC-001` | [lib/ai/tools/request-suggestions.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ai/tools/request-suggestions.ts#L1) | - |
| 125 | `NEXT-RSC-001` | [lib/ai/tools/update-document.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ai/tools/update-document.ts#L1) | - |
| 126 | `NEXT-RSC-001` | [lib/artifacts/server.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/artifacts/server.ts#L1) | - |
| 127 | `NEXT-RSC-001` | [lib/constants.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/constants.ts#L1) | - |
| 128 | `NEXT-RSC-001` | [lib/db/queries.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/db/queries.ts#L1) | - |
| 129 | `NEXT-RSC-001` | [lib/db/schema.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/db/schema.ts#L1) | - |
| 130 | `NEXT-RSC-001` | [lib/db/utils.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/db/utils.ts#L1) | - |
| 131 | `NEXT-RSC-001` | [lib/errors.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/errors.ts#L1) | - |
| 132 | `NEXT-RSC-001` | [lib/ratelimit.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ratelimit.ts#L1) | - |
| 133 | `NEXT-RSC-001` | [lib/utils.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/utils.ts#L1) | - |
| 134 | `NEXT-RSC-001` | [proxy.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/proxy.ts#L1) | - |
| 135 | `NEXT-RUNTIME-002` | [app/(auth)/api/auth/\[...nextauth\]/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 136 | `NEXT-RUNTIME-002` | [app/(auth)/api/auth/guest/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/api/auth/guest/route.ts#L1) | Unresolved configuration field cacheComponents |
| 137 | `NEXT-RUNTIME-002` | [app/(auth)/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 138 | `NEXT-RUNTIME-002` | [app/(auth)/login/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/login/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 139 | `NEXT-RUNTIME-002` | [app/(auth)/register/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28auth%29/register/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 140 | `NEXT-RUNTIME-002` | [app/(chat)/api/chat/\[id\]/stream/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/%5Bid%5D/stream/route.ts#L1) | Unresolved configuration field cacheComponents |
| 141 | `NEXT-RUNTIME-002` | [app/(chat)/api/chat/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/route.ts#L1) | Unresolved configuration field cacheComponents |
| 142 | `NEXT-RUNTIME-002` | [app/(chat)/api/document/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/document/route.ts#L1) | Unresolved configuration field cacheComponents |
| 143 | `NEXT-RUNTIME-002` | [app/(chat)/api/files/upload/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/files/upload/route.ts#L1) | Unresolved configuration field cacheComponents |
| 144 | `NEXT-RUNTIME-002` | [app/(chat)/api/history/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/history/route.ts#L1) | Unresolved configuration field cacheComponents |
| 145 | `NEXT-RUNTIME-002` | [app/(chat)/api/messages/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/messages/route.ts#L1) | Unresolved configuration field cacheComponents |
| 146 | `NEXT-RUNTIME-002` | [app/(chat)/api/models/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/models/route.ts#L1) | Unresolved configuration field cacheComponents |
| 147 | `NEXT-RUNTIME-002` | [app/(chat)/api/suggestions/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/suggestions/route.ts#L1) | Unresolved configuration field cacheComponents |
| 148 | `NEXT-RUNTIME-002` | [app/(chat)/api/vote/route.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/vote/route.ts#L1) | Unresolved configuration field cacheComponents |
| 149 | `NEXT-RUNTIME-002` | [app/(chat)/chat/\[id\]/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/chat/%5Bid%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 150 | `NEXT-RUNTIME-002` | [app/(chat)/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 151 | `NEXT-RUNTIME-002` | [app/(chat)/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 152 | `NEXT-RUNTIME-002` | [app/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 153 | `NEXT-SCRIPT-001` | [app/(chat)/chat/\[id\]/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/chat/%5Bid%5D/page.tsx#L1) | - |
| 154 | `NEXT-SCRIPT-001` | [app/(chat)/layout.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/layout.tsx#L1) | Opaque rendered elements |
| 155 | `NEXT-SCRIPT-001` | [app/(chat)/page.tsx:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/page.tsx#L1) | - |
| 156 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/next.config.ts#L1) | Unresolved configuration field target |
| 157 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 158 | `REACT-DOM-003` | [components/chat/text-editor.tsx:224](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/components/chat/text-editor.tsx#L224) | A condition decides whether react-dom#createPortal runs |
| 159 | `REDIS-002` | [lib/ratelimit.ts:13](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ratelimit.ts#L13) | A condition decides whether redis#createClient runs |
| 160 | `REDIS-003` | [lib/ratelimit.ts:13](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ratelimit.ts#L13) | A condition decides whether redis#createClient runs |
| 161 | `REDIS-006` | [lib/ratelimit.ts:13](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ratelimit.ts#L13) | A condition decides whether redis#createClient runs |
| 162 | `REDIS-007` | [lib/ratelimit.ts:13](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ratelimit.ts#L13) | A condition decides whether redis#createClient runs |
| 163 | `REDIS-008` | [lib/ratelimit.ts:13](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/ratelimit.ts#L13) | A condition decides whether redis#createClient runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.10 | 0 | 8 | 150 | 1,082 |
| `react` | 19.2.7 | 0 | 338 | 0 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 109 | 3 | 0 |
| `zod` | 4.4.3 | 0 | 56 | 0 | 0 |
| `ai` | 7.0.15 | 0 | 16 | 0 | 0 |
| `next-auth` | 5.0.0-beta.25 | 0 | 0 | 0 | 5 |
| `redis` | 6.1.0 | 0 | 0 | 5 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 4 | 0 |
| `react-dom` | 19.2.7 | 0 | 1 | 1 | 0 |
| `tailwindcss` | 4.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **528** | **163** | **1,087** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 2 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 5 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 9 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 4 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 92 | 0 | 0 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 4 | 1 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 6 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 6 | 521 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 15 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 527 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 4 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 5 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 3 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 17 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 17 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 7 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 7 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 43 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 17 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 18 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 3 | 3 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 0 | 2 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 0 | 2 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 27 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 12 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 64 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 24 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 209 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 1 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 16 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 9 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 26 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `next-auth` 5.0.0-beta.25 (rules cover 4.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 75 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/otel`, `@ai-sdk/provider`, `@ai-sdk/react`, `@biomejs/biome`, `@codemirror/lang-python`, `@codemirror/state`, `@codemirror/theme-one-dark`, `@codemirror/view`, `@opentelemetry/api`, `@opentelemetry/api-logs`, `@playwright/test`, `@radix-ui/react-use-controllable-state`, `@streamdown/cjk`, `@streamdown/code`, `@streamdown/math`, `@streamdown/mermaid`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/d3-scale`, `@types/node`, `@types/papaparse`, `@types/pdf-parse`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `@vercel/blob`, `@vercel/functions`, `@vercel/otel`, `babel-plugin-react-compiler`, `bcrypt-ts`, `botid`, `class-variance-authority`, `classnames`, `clsx`, `cmdk`, `codemirror`, `diff-match-patch`, `dotenv`, `drizzle-kit`, `fast-deep-equal`, `framer-motion`, `husky`, `katex`, `lint-staged`, `lucide-react`, `motion`, `nanoid`, `next-themes`, `orderedmap`, `papaparse`, `postcss`, `postgres`, `prosemirror-example-setup`, `prosemirror-inputrules`, `prosemirror-markdown`, `prosemirror-model`, `prosemirror-schema-basic`, `prosemirror-schema-list`, `prosemirror-state`, `prosemirror-view`, `radix-ui`, `react-data-grid`, `resumable-stream`, `server-only`, `shiki`, `sonner`, `streamdown`, `swr`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `typescript`, `ultracite`, `use-stick-to-bottom`, `usehooks-ts`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/vercel/ai-chatbot.git
cd ai-chatbot
git checkout a8989b522fa3672a2ae52f053105e40993b36ca1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
