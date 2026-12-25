# Danny7d/MailDesk

The scan reported no problems. 50 of the 454 checks stayed open.

| | |
|---|---|
| Project | [Danny7d/MailDesk](https://github.com/Danny7d/MailDesk) |
| Commit | [`f6f8c2d`](https://github.com/Danny7d/MailDesk/tree/f6f8c2d3564b78319361b593d224ff367193d6ec) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 84 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 454 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 169 | The code follows the rule |
| Open | 50 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 235 | The rule does not concern this place or the installed version |
| **Total** | **454** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Danny7d__MailDesk.csv](Danny7d__MailDesk.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 12 | It comes from other components or from a condition. |
| An export or result cannot be read | 12 | Another function builds it. |
| The call cannot be followed | 8 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **50** | |

<details>
<summary>All 50 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-013` | [apps/api/src/server.ts:52](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/apps/api/src/server.ts#L52) | A condition decides whether fastify#default runs |
| 2 | `FASTIFY-014` | [apps/api/src/server.ts:52](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/apps/api/src/server.ts#L52) | A condition decides whether fastify#default runs |
| 3 | `FASTIFY-015` | [apps/api/src/server.ts:52](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/apps/api/src/server.ts#L52) | A condition decides whether fastify#default runs |
| 4 | `FASTIFY-016` | [apps/api/src/server.ts:52](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/apps/api/src/server.ts#L52) | A condition decides whether fastify#default runs |
| 5 | `NEXT-FETCH-001` | [src/app/dashboard/inbox/\[id\]/page.tsx:1](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/dashboard/inbox/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/dashboard/inbox/page.tsx:1](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/dashboard/inbox/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/dashboard/page.tsx:1](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/dashboard/sent/\[id\]/page.tsx:1](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/dashboard/sent/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 9 | `NEXT-FETCH-001` | [src/app/dashboard/sent/page.tsx:1](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/dashboard/sent/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry GET |
| 11 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry POST |
| 12 | `NEXT-HANDLER-001` | [src/app/api/auth/signup/route.ts:12](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/auth/signup/route.ts#L12) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [src/app/api/emails/reply/\[id\]/route.ts:29](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/emails/reply/%5Bid%5D/route.ts#L29) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [src/app/api/emails/send/route.ts:39](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/emails/send/route.ts#L39) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [src/app/api/providers/resend/connect/route.ts:18](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/providers/resend/connect/route.ts#L18) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [src/app/api/providers/resend/disconnect/route.ts:7](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/providers/resend/disconnect/route.ts#L7) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [src/app/api/providers/resend/senders/route.ts:7](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/providers/resend/senders/route.ts#L7) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [src/app/api/webhooks/resend/\[providerId\]/route.ts:22](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/webhooks/resend/%5BproviderId%5D/route.ts#L22) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [src/app/api/webhooks/resend/route.ts:5](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/webhooks/resend/route.ts#L5) | Unresolved result flow for POST |
| 20 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry GET |
| 21 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry POST |
| 22 | `NEXT-ISR-001` | [src/app/api/auth/signup/route.ts:12](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/auth/signup/route.ts#L12) | Unsupported invocation path |
| 23 | `NEXT-ISR-001` | [src/app/api/emails/reply/\[id\]/route.ts:29](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/emails/reply/%5Bid%5D/route.ts#L29) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [src/app/api/emails/send/route.ts:39](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/emails/send/route.ts#L39) | Unsupported invocation path |
| 25 | `NEXT-ISR-001` | [src/app/api/providers/resend/connect/route.ts:18](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/providers/resend/connect/route.ts#L18) | Unsupported invocation path |
| 26 | `NEXT-ISR-001` | [src/app/api/providers/resend/disconnect/route.ts:7](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/providers/resend/disconnect/route.ts#L7) | Unsupported invocation path |
| 27 | `NEXT-ISR-001` | [src/app/api/providers/resend/senders/route.ts:7](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/providers/resend/senders/route.ts#L7) | Unsupported invocation path |
| 28 | `NEXT-ISR-001` | [src/app/api/webhooks/resend/\[providerId\]/route.ts:22](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/webhooks/resend/%5BproviderId%5D/route.ts#L22) | Unsupported invocation path |
| 29 | `NEXT-ISR-001` | [src/app/api/webhooks/resend/route.ts:5](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/webhooks/resend/route.ts#L5) | Unsupported invocation path |
| 30 | `NEXT-LINK-001` | [src/components/dashboard-layout.tsx:57](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/components/dashboard-layout.tsx#L57) | Cannot verify next/link#default href, as |
| 31 | `NEXT-RSC-001` | [src/app/dashboard/inbox/\[id\]/page.tsx:1](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/dashboard/inbox/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-RSC-001` | [src/app/dashboard/inbox/page.tsx:1](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/dashboard/inbox/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-RSC-001` | [src/app/dashboard/page.tsx:1](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-RSC-001` | [src/app/dashboard/sent/\[id\]/page.tsx:1](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/dashboard/sent/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 35 | `NEXT-RSC-001` | [src/app/dashboard/sent/page.tsx:1](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/dashboard/sent/page.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-SCRIPT-001` | [src/app/dashboard/inbox/page.tsx:1](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/dashboard/inbox/page.tsx#L1) | Unsupported view flow |
| 37 | `NEXT-SCRIPT-001` | [src/app/dashboard/sent/\[id\]/page.tsx:1](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/dashboard/sent/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 38 | `NEXTAUTH-002` | [src/auth.ts:5](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/auth.ts#L5) | Cannot verify next-auth#default providers |
| 39 | `RESEND-004` | [src/app/api/webhooks/resend/\[providerId\]/route.ts:49](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/webhooks/resend/%5BproviderId%5D/route.ts#L49) | Unresolved argument of resend#Resend |
| 40 | `RESEND-004` | [src/app/api/webhooks/resend/route.ts:26](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/webhooks/resend/route.ts#L26) | Unresolved argument of resend#Resend |
| 41 | `RESEND-004` | [src/lib/resend.ts:28](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/lib/resend.ts#L28) | Unresolved argument of resend#Resend |
| 42 | `RESEND-004` | [src/lib/resend.ts:42](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/lib/resend.ts#L42) | Unresolved argument of resend#Resend |
| 43 | `RESEND-004` | [src/lib/resend.ts:76](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/lib/resend.ts#L76) | Unresolved argument of resend#Resend |
| 44 | `RESEND-004` | [src/lib/resend.ts:108](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/lib/resend.ts#L108) | Unresolved argument of resend#Resend |
| 45 | `RESEND-004` | [src/lib/resend.ts:131](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/lib/resend.ts#L131) | Unresolved argument of resend#Resend |
| 46 | `RESEND-004` | [src/lib/resend.ts:199](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/lib/resend.ts#L199) | Unresolved argument of resend#Resend |
| 47 | `RESEND-004` | [src/lib/resend.ts:242](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/lib/resend.ts#L242) | Unresolved argument of resend#Resend |
| 48 | `RESEND-004` | [src/lib/resend.ts:288](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/lib/resend.ts#L288) | Unresolved argument of resend#Resend |
| 49 | `RESEND-006` | [src/app/api/webhooks/resend/\[providerId\]/route.ts:62](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/webhooks/resend/%5BproviderId%5D/route.ts#L62) | Cannot verify resend#Resend payload, webhookSecret, headers, headers.id, headers.timestamp, headers.signature |
| 50 | `RESEND-006` | [src/app/api/webhooks/resend/route.ts:45](https://github.com/Danny7d/MailDesk/blob/f6f8c2d3564b78319361b593d224ff367193d6ec/src/app/api/webhooks/resend/route.ts#L45) | Cannot verify resend#Resend payload, webhookSecret, headers, headers.id, headers.timestamp, headers.signature |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.0 | 0 | 105 | 33 | 208 |
| `zod` | 4.6.6 | 0 | 28 | 0 | 0 |
| `fastify` | 5.12.5 | 0 | 9 | 4 | 3 |
| `resend` | 6.32.1 | 0 | 3 | 12 | 0 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 8 |
| `react` | 19.3.0 | 0 | 8 | 0 | 0 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 7 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 6 |
| `pg` | 8.23.1 | 0 | 4 | 0 | 2 |
| `drizzle-orm` | 0.45.4 | 0 | 5 | 0 | 0 |
| `vitest` | 5.0.3 | 0 | 5 | 0 | 0 |
| `next-auth` | 4.24.15 | 0 | 2 | 1 | 0 |
| `bullmq` | 5.81.5 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **169** | **50** | **235** |

<details>
<summary>Results by rule (79 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 0 | 0 |
| [`FASTIFY-004`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L224-L226) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-009`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L228-L230) | 0 | 0 | 0 | 1 |
| [`FASTIFY-010`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L129) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 1 | 0 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 1 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 1 | 0 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 1 |
| [`FASTIFY-020`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L667-L670) | 0 | 1 | 0 | 0 |
| [`FASTIFY-023`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L285-L294) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 67 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 19 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 67 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 8 | 0 | 16 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 5 | 4 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 8 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 10 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 10 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 33 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 12 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 20 | 5 | 4 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 10 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 21 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 2 | 9 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 2 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 1 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 1 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 1 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 1 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 10 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`RESEND-006`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137) | 0 | 0 | 2 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 4 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 6 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 20 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.22.0 (rules cover 7.x), `bullmq` 5.81.5 (rules cover 6.x), `ioredis` 5.11.1 (rules cover 6.x), `pino` 9.14.0 (rules cover 10.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cors`, `@fastify/helmet`, `@fastify/rate-limit`, `@fastify/sensible`, `@prisma/adapter-pg`, `@tailwindcss/postcss`, `@types/bcryptjs`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `@vitest/mocker`, `bcryptjs`, `dependency-cruiser`, `drizzle-kit`, `esbuild`, `eslint`, `eslint-config-next`, `fastify-plugin`, `framer-motion`, `prisma`, `prom-client`, `tsx`, `turbo`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Danny7d/MailDesk.git
cd MailDesk
git checkout f6f8c2d3564b78319361b593d224ff367193d6ec
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
