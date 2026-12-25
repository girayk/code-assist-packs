# ShadeyShadezz/LAUNCHPAD-MISSION-CTRL

The scan reported no problems. 51 of the 590 checks stayed open.

| | |
|---|---|
| Project | [ShadeyShadezz/LAUNCHPAD-MISSION-CTRL](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL) |
| Commit | [`2eb5d5e`](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/tree/2eb5d5e0da61bdee71232a740b295f898230fd6c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 60 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 590 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 164 | The code follows the rule |
| Open | 51 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 375 | The rule does not concern this place or the installed version |
| **Total** | **590** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ShadeyShadezz__LAUNCHPAD-MISSION-CTRL.csv](ShadeyShadezz__LAUNCHPAD-MISSION-CTRL.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 21 | Another function builds it. |
| The call cannot be followed | 21 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **51** | |

<details>
<summary>All 51 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [app/api/auth/login/route.ts:55](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/auth/login/route.ts#L55) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [app/lib/auth.ts:41](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/lib/auth.ts#L41) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `JWT-003` | [app/lib/auth.ts:33](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/lib/auth.ts#L33) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-003` | [proxy.ts:20](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/proxy.ts#L20) | Unresolved argument of jsonwebtoken#default.verify |
| 5 | `JWT-004` | [app/lib/auth.ts:33](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/lib/auth.ts#L33) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-004` | [proxy.ts:20](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/proxy.ts#L20) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `NEXT-HANDLER-001` | [app/api/activity-logs/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/activity-logs/route.ts#L5) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [app/api/auth/login/route.ts:18](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/auth/login/route.ts#L18) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [app/api/auth/logout/route.ts:3](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/auth/logout/route.ts#L3) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [app/api/auth/session/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/auth/session/route.ts#L5) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [app/api/email/generate/route.ts:26](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/email/generate/route.ts#L26) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [app/api/email/send/route.ts:7](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/email/send/route.ts#L7) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [app/api/health/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/health/route.ts#L5) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [app/api/interactions/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/interactions/route.ts#L5) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [app/api/interactions/route.ts:25](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/interactions/route.ts#L25) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [app/api/partners/\[id\]/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/partners/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [app/api/partners/\[id\]/route.ts:37](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/partners/%5Bid%5D/route.ts#L37) | Unresolved result flow for PUT |
| 18 | `NEXT-HANDLER-001` | [app/api/partners/\[id\]/route.ts:121](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/partners/%5Bid%5D/route.ts#L121) | Unresolved result flow for DELETE |
| 19 | `NEXT-HANDLER-001` | [app/api/partners/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/partners/route.ts#L5) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [app/api/partners/route.ts:27](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/partners/route.ts#L27) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [app/api/partnerships/route.ts:14](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/partnerships/route.ts#L14) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [app/api/staff-notes/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/staff-notes/route.ts#L5) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [app/api/staff-notes/route.ts:22](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/staff-notes/route.ts#L22) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [app/api/staff/\[id\]/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/staff/%5Bid%5D/route.ts#L5) | Unresolved result flow for PUT |
| 25 | `NEXT-HANDLER-001` | [app/api/staff/\[id\]/route.ts:51](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/staff/%5Bid%5D/route.ts#L51) | Unresolved result flow for DELETE |
| 26 | `NEXT-HANDLER-001` | [app/api/staff/route.ts:6](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/staff/route.ts#L6) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [app/api/staff/route.ts:28](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/staff/route.ts#L28) | Unresolved result flow for POST |
| 28 | `NEXT-ISR-001` | [app/api/activity-logs/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/activity-logs/route.ts#L5) | Unsupported invocation path |
| 29 | `NEXT-ISR-001` | [app/api/auth/login/route.ts:18](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/auth/login/route.ts#L18) | Unsupported invocation path |
| 30 | `NEXT-ISR-001` | [app/api/auth/logout/route.ts:3](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/auth/logout/route.ts#L3) | Unresolved invocation target |
| 31 | `NEXT-ISR-001` | [app/api/auth/session/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/auth/session/route.ts#L5) | Unsupported invocation path |
| 32 | `NEXT-ISR-001` | [app/api/email/generate/route.ts:26](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/email/generate/route.ts#L26) | Unsupported invocation path |
| 33 | `NEXT-ISR-001` | [app/api/email/send/route.ts:7](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/email/send/route.ts#L7) | Unsupported invocation path |
| 34 | `NEXT-ISR-001` | [app/api/health/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/health/route.ts#L5) | Unsupported invocation expression |
| 35 | `NEXT-ISR-001` | [app/api/interactions/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/interactions/route.ts#L5) | Unsupported invocation path |
| 36 | `NEXT-ISR-001` | [app/api/interactions/route.ts:25](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/interactions/route.ts#L25) | Unsupported invocation path |
| 37 | `NEXT-ISR-001` | [app/api/partners/\[id\]/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/partners/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 38 | `NEXT-ISR-001` | [app/api/partners/\[id\]/route.ts:37](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/partners/%5Bid%5D/route.ts#L37) | Unsupported invocation path |
| 39 | `NEXT-ISR-001` | [app/api/partners/\[id\]/route.ts:121](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/partners/%5Bid%5D/route.ts#L121) | Unsupported invocation path |
| 40 | `NEXT-ISR-001` | [app/api/partners/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/partners/route.ts#L5) | Unsupported invocation path |
| 41 | `NEXT-ISR-001` | [app/api/partners/route.ts:27](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/partners/route.ts#L27) | Unsupported invocation path |
| 42 | `NEXT-ISR-001` | [app/api/partnerships/route.ts:14](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/partnerships/route.ts#L14) | Unsupported invocation path |
| 43 | `NEXT-ISR-001` | [app/api/staff-notes/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/staff-notes/route.ts#L5) | Unsupported invocation path |
| 44 | `NEXT-ISR-001` | [app/api/staff-notes/route.ts:22](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/staff-notes/route.ts#L22) | Unsupported invocation path |
| 45 | `NEXT-ISR-001` | [app/api/staff/\[id\]/route.ts:5](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/staff/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 46 | `NEXT-ISR-001` | [app/api/staff/\[id\]/route.ts:51](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/staff/%5Bid%5D/route.ts#L51) | Unsupported invocation path |
| 47 | `NEXT-ISR-001` | [app/api/staff/route.ts:6](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/staff/route.ts#L6) | Unsupported invocation path |
| 48 | `NEXT-ISR-001` | [app/api/staff/route.ts:28](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/staff/route.ts#L28) | Unsupported invocation path |
| 49 | `NEXT-LINK-001` | [app/components/sidebar.tsx:164](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/components/sidebar.tsx#L164) | Cannot verify next/link#default href, as |
| 50 | `RESEND-004` | [app/api/email/send/route.ts:20](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/api/email/send/route.ts#L20) | Unresolved argument of resend#Resend |
| 51 | `RESEND-004` | [app/email/actions.ts:11](https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL/blob/2eb5d5e0da61bdee71232a740b295f898230fd6c/app/email/actions.ts#L11) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.9 | 0 | 144 | 43 | 269 |
| `react` | 18.3.1 | 0 | 0 | 0 | 72 |
| `jsonwebtoken` | 9.0.3 | 0 | 16 | 6 | 10 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 21 |
| `resend` | 6.13.0 | 0 | 4 | 2 | 0 |
| `openai` | 4.104.0 | 0 | 0 | 0 | 3 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 0 |
| `express` | 4.22.2 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **164** | **51** | **375** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 71 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 33 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 71 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 36 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 0 | 18 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 16 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 21 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 21 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 6 | 1 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 21 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 23 | 0 | 18 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 21 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 35 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 19 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 3 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 3 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 3 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 3 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 3 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 3 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 3 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 2 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 30 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 38 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 2 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 2 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.22.0 (rules cover 7.x), `express` 4.22.2 (rules cover 5.x), `openai` 4.104.0 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.19 (rules cover 4.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `cors` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/bcryptjs`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `bcryptjs`, `class-variance-authority`, `clsx`, `dotenv`, `lucide-react`, `postcss`, `prisma`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ShadeyShadezz/LAUNCHPAD-MISSION-CTRL.git
cd LAUNCHPAD-MISSION-CTRL
git checkout 2eb5d5e0da61bdee71232a740b295f898230fd6c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
