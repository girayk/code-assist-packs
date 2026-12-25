# sajeelhasan14/redpen_web

The scan reported no problems. 55 of the 876 checks stayed open.

| | |
|---|---|
| Project | [sajeelhasan14/redpen_web](https://github.com/sajeelhasan14/redpen_web) |
| Commit | [`1e7e472`](https://github.com/sajeelhasan14/redpen_web/tree/1e7e472ad61c45d9fed011562a94377ff28f2c02) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 109 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 876 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 275 | The code follows the rule |
| Open | 55 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 546 | The rule does not concern this place or the installed version |
| **Total** | **876** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sajeelhasan14__redpen_web.csv](sajeelhasan14__redpen_web.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 12 | Another function builds it. |
| The call cannot be followed | 12 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **55** | |

<details>
<summary>All 55 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [lib/guard/counter.ts:57](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/lib/guard/counter.ts#L57) | Cannot verify ioredis#default protocol |
| 2 | `IOREDIS-010` | [lib/guard/counter.ts:57](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/lib/guard/counter.ts#L57) | Cannot verify ioredis#default sentinels |
| 3 | `IOREDIS-011` | [lib/guard/counter.ts:57](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/lib/guard/counter.ts#L57) | Cannot verify ioredis#default name |
| 4 | `IOREDIS-016` | [lib/guard/counter.ts:57](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/lib/guard/counter.ts#L57) | Cannot verify ioredis#default retryStrategy |
| 5 | `IOREDIS-017` | [lib/guard/counter.ts:57](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/lib/guard/counter.ts#L57) | Cannot verify ioredis#default maxRetriesPerRequest |
| 6 | `IOREDIS-019` | [lib/guard/counter.ts:57](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/lib/guard/counter.ts#L57) | Cannot verify ioredis#default himportFieldsets |
| 7 | `NEXT-FETCH-001` | [app/page.tsx:1](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-HANDLER-001` | [app/api/mark/route.ts:14](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/mark/route.ts#L14) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [app/api/order/route.ts:12](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/order/route.ts#L12) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [app/api/order/route.ts:19](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/order/route.ts#L19) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [app/api/paddle/webhook/route.ts:10](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/paddle/webhook/route.ts#L10) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [app/api/passes-left/route.ts:8](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/passes-left/route.ts#L8) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [app/api/session/route.ts:8](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/session/route.ts#L8) | Unresolved result for GET |
| 14 | `NEXT-HANDLER-001` | [app/api/session/route.ts:11](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/session/route.ts#L11) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/speak/route.ts:9](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/speak/route.ts#L9) | Unresolved result for GET |
| 16 | `NEXT-HANDLER-001` | [app/api/speak/route.ts:12](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/speak/route.ts#L12) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [app/api/waitlist/confirm/route.ts:6](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/waitlist/confirm/route.ts#L6) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [app/api/waitlist/route.ts:12](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/waitlist/route.ts#L12) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [app/api/waitlist/unsubscribe/route.ts:11](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/waitlist/unsubscribe/route.ts#L11) | Unresolved result flow for GET |
| 20 | `NEXT-ISR-001` | [app/api/mark/route.ts:14](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/mark/route.ts#L14) | Unresolved invocation target |
| 21 | `NEXT-ISR-001` | [app/api/order/route.ts:12](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/order/route.ts#L12) | Unsupported invocation path |
| 22 | `NEXT-ISR-001` | [app/api/order/route.ts:19](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/order/route.ts#L19) | Unsupported invocation path |
| 23 | `NEXT-ISR-001` | [app/api/paddle/webhook/route.ts:10](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/paddle/webhook/route.ts#L10) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [app/api/passes-left/route.ts:8](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/passes-left/route.ts#L8) | Unsupported invocation path |
| 25 | `NEXT-ISR-001` | [app/api/session/route.ts:7](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/session/route.ts#L7) | Unresolved invocation target |
| 26 | `NEXT-ISR-001` | [app/api/session/route.ts:11](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/session/route.ts#L11) | Unresolved invocation target |
| 27 | `NEXT-ISR-001` | [app/api/speak/route.ts:8](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/speak/route.ts#L8) | Unresolved invocation target |
| 28 | `NEXT-ISR-001` | [app/api/speak/route.ts:12](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/speak/route.ts#L12) | Unresolved invocation target |
| 29 | `NEXT-ISR-001` | [app/api/waitlist/confirm/route.ts:6](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/waitlist/confirm/route.ts#L6) | Unresolved invocation target |
| 30 | `NEXT-ISR-001` | [app/api/waitlist/route.ts:12](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/waitlist/route.ts#L12) | Unsupported invocation path |
| 31 | `NEXT-ISR-001` | [app/api/waitlist/unsubscribe/route.ts:11](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/api/waitlist/unsubscribe/route.ts#L11) | Unresolved invocation target |
| 32 | `NEXT-RSC-001` | [app/page.tsx:1](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/app/page.tsx#L1) | Unresolved nested view calls |
| 33 | `PG-004` | [scripts/migrate.mjs:20](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/migrate.mjs#L20) | Unresolved condition argument of pg#default.Client |
| 34 | `PG-006` | [lib/db.ts:22](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/lib/db.ts#L22) | Unresolved argument of pg#Pool |
| 35 | `PG-006` | [scripts/migrate.mjs:20](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/migrate.mjs#L20) | Unresolved argument of pg#default.Client |
| 36 | `PG-008` | [lib/db.ts:22](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/lib/db.ts#L22) | Cannot verify pg#Pool text |
| 37 | `PG-008` | [scripts/migrate.mjs:20](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/migrate.mjs#L20) | Cannot verify pg#default.Client text |
| 38 | `PG-010` | [lib/db.ts:22](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/lib/db.ts#L22) | Unresolved condition argument of pg#Pool |
| 39 | `PG-010` | [scripts/migrate.mjs:20](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/migrate.mjs#L20) | Unresolved condition argument of pg#default.Client |
| 40 | `PG-011` | [scripts/migrate.mjs:16](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/migrate.mjs#L16) | Cannot verify pg#default.Client sslnegotiation |
| 41 | `PG-019` | [lib/db.ts:22](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/lib/db.ts#L22) | Unresolved argument of pg#Pool |
| 42 | `PLAYWRIGHT-003` | [scripts/e2e.mjs:129](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L129) | A condition decides whether playwright#chromium.launch.newContext.newPage runs |
| 43 | `PLAYWRIGHT-003` | [scripts/e2e.mjs:166](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L166) | A condition decides whether playwright#chromium.launch.newContext.newPage runs |
| 44 | `PLAYWRIGHT-004` | [scripts/e2e.mjs:129](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L129) | A condition decides whether playwright#chromium.launch.newContext.newPage runs |
| 45 | `PLAYWRIGHT-004` | [scripts/e2e.mjs:166](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L166) | A condition decides whether playwright#chromium.launch.newContext.newPage runs |
| 46 | `PLAYWRIGHT-005` | [scripts/e2e.mjs:125](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L125) | A condition decides whether playwright#chromium.launch.newContext.newPage runs |
| 47 | `PLAYWRIGHT-005` | [scripts/e2e.mjs:147](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L147) | A condition decides whether playwright#chromium.launch.newContext.newPage runs |
| 48 | `PLAYWRIGHT-005` | [scripts/e2e.mjs:161](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L161) | A condition decides whether playwright#chromium.launch.newContext.newPage runs |
| 49 | `PLAYWRIGHT-005` | [scripts/e2e.mjs:180](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L180) | A condition decides whether playwright#chromium.launch.newContext.newPage runs |
| 50 | `PLAYWRIGHT-007` | [scripts/e2e.mjs:60](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L60) | Cannot verify playwright#chromium.launch devtools |
| 51 | `PLAYWRIGHT-007` | [scripts/e2e.mjs:122](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L122) | A condition decides whether playwright#chromium.launch runs |
| 52 | `PLAYWRIGHT-007` | [scripts/e2e.mjs:144](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L144) | A condition decides whether playwright#chromium.launch runs |
| 53 | `PLAYWRIGHT-007` | [scripts/e2e.mjs:159](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L159) | A condition decides whether playwright#chromium.launch runs |
| 54 | `PLAYWRIGHT-007` | [scripts/e2e.mjs:176](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/scripts/e2e.mjs#L176) | A condition decides whether playwright#chromium.launch runs |
| 55 | `RESEND-004` | [lib/email.ts:6](https://github.com/sajeelhasan14/redpen_web/blob/1e7e472ad61c45d9fed011562a94377ff28f2c02/lib/email.ts#L6) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.7 | 0 | 80 | 26 | 543 |
| `zod` | 4.6.5 | 0 | 128 | 0 | 0 |
| `react` | 19.3.0 | 0 | 36 | 0 | 0 |
| `playwright` | 1.63.0 | 0 | 20 | 13 | 0 |
| `pg` | 8.23.1 | 0 | 9 | 9 | 1 |
| `ioredis` | 6.0.0 | 0 | 0 | 6 | 0 |
| `resend` | 6.31.0 | 0 | 2 | 1 | 0 |
| `@anthropic-ai/sdk` | 0.124.0 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **275** | **55** | **546** |

<details>
<summary>Results by rule (65 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 247 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 14 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 247 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 1 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 5 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 12 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 12 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 6 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 43 | 1 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 12 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 15 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 3 | 0 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 1 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 1 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-003`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L839-L840) | 0 | 0 | 2 | 0 |
| [`PLAYWRIGHT-004`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L843-L845) | 0 | 0 | 2 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 0 | 4 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 0 | 5 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 5 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 15 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 22 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 32 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 9 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 15 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 70 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.124.0 (rules cover 1.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@electric-sql/pglite`, `@types/node`, `@types/pg`, `@types/react`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sajeelhasan14/redpen_web.git
cd redpen_web
git checkout 1e7e472ad61c45d9fed011562a94377ff28f2c02
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
