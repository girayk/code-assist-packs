# Yuvalheiman1/voice-agent-builder

The scan reported no problems. 46 of the 522 checks stayed open.

| | |
|---|---|
| Project | [Yuvalheiman1/voice-agent-builder](https://github.com/Yuvalheiman1/voice-agent-builder) |
| Commit | [`8a72da7`](https://github.com/Yuvalheiman1/voice-agent-builder/tree/8a72da7af075b2e88c0e6e13f65cfa596f3cd305) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 78 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 522 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 113 | The code follows the rule |
| Open | 46 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 363 | The rule does not concern this place or the installed version |
| **Total** | **522** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Yuvalheiman1__voice-agent-builder.csv](Yuvalheiman1__voice-agent-builder.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 21 | Another function builds it. |
| The call cannot be followed | 21 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **46** | |

<details>
<summary>All 46 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [app/api/agents/\[id\]/route.ts:6](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/agents/%5Bid%5D/route.ts#L6) | Unresolved result flow for PATCH |
| 2 | `NEXT-HANDLER-001` | [app/api/agents/\[id\]/route.ts:19](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/agents/%5Bid%5D/route.ts#L19) | Unresolved result flow for DELETE |
| 3 | `NEXT-HANDLER-001` | [app/api/agents/route.ts:4](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/agents/route.ts#L4) | Unresolved result flow for GET |
| 4 | `NEXT-HANDLER-001` | [app/api/agents/route.ts:19](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/agents/route.ts#L19) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [app/api/assistants/route.ts:3](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/assistants/route.ts#L3) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [app/api/availability/route.ts:4](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/availability/route.ts#L4) | Unresolved result flow for GET |
| 7 | `NEXT-HANDLER-001` | [app/api/booking-settings/route.ts:19](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/booking-settings/route.ts#L19) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [app/api/booking-settings/route.ts:27](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/booking-settings/route.ts#L27) | Unresolved result flow for PATCH |
| 9 | `NEXT-HANDLER-001` | [app/api/calls-log/route.ts:4](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/calls-log/route.ts#L4) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [app/api/calls-log/route.ts:29](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/calls-log/route.ts#L29) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [app/api/calls/route.ts:6](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/calls/route.ts#L6) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [app/api/calls/status/route.ts:14](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/calls/status/route.ts#L14) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [app/api/chat/route.ts:15](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/chat/route.ts#L15) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [app/api/events/route.ts:5](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/events/route.ts#L5) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/leads/\[id\]/route.ts:6](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/leads/%5Bid%5D/route.ts#L6) | Unresolved result flow for PATCH |
| 16 | `NEXT-HANDLER-001` | [app/api/leads/\[id\]/route.ts:19](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/leads/%5Bid%5D/route.ts#L19) | Unresolved result flow for DELETE |
| 17 | `NEXT-HANDLER-001` | [app/api/leads/claim/route.ts:8](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/leads/claim/route.ts#L8) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [app/api/leads/route.ts:4](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/leads/route.ts#L4) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [app/api/leads/route.ts:19](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/leads/route.ts#L19) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [app/api/meetings/route.ts:6](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/meetings/route.ts#L6) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [app/api/vapi/webhook/route.ts:12](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/vapi/webhook/route.ts#L12) | Unresolved result flow for POST |
| 22 | `NEXT-ISR-001` | [app/api/agents/\[id\]/route.ts:6](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/agents/%5Bid%5D/route.ts#L6) | Unsupported invocation path |
| 23 | `NEXT-ISR-001` | [app/api/agents/\[id\]/route.ts:19](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/agents/%5Bid%5D/route.ts#L19) | Unsupported invocation path |
| 24 | `NEXT-ISR-001` | [app/api/agents/route.ts:4](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/agents/route.ts#L4) | Unsupported invocation path |
| 25 | `NEXT-ISR-001` | [app/api/agents/route.ts:19](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/agents/route.ts#L19) | Unsupported invocation path |
| 26 | `NEXT-ISR-001` | [app/api/assistants/route.ts:3](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/assistants/route.ts#L3) | Unsupported invocation path |
| 27 | `NEXT-ISR-001` | [app/api/availability/route.ts:4](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/availability/route.ts#L4) | Unsupported invocation path |
| 28 | `NEXT-ISR-001` | [app/api/booking-settings/route.ts:19](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/booking-settings/route.ts#L19) | Unsupported invocation path |
| 29 | `NEXT-ISR-001` | [app/api/booking-settings/route.ts:27](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/booking-settings/route.ts#L27) | Unsupported invocation path |
| 30 | `NEXT-ISR-001` | [app/api/calls-log/route.ts:4](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/calls-log/route.ts#L4) | Unsupported invocation path |
| 31 | `NEXT-ISR-001` | [app/api/calls-log/route.ts:29](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/calls-log/route.ts#L29) | Unsupported invocation path |
| 32 | `NEXT-ISR-001` | [app/api/calls/route.ts:6](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/calls/route.ts#L6) | Unsupported invocation path |
| 33 | `NEXT-ISR-001` | [app/api/calls/status/route.ts:14](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/calls/status/route.ts#L14) | Unresolved invocation target |
| 34 | `NEXT-ISR-001` | [app/api/chat/route.ts:15](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/chat/route.ts#L15) | Unsupported invocation path |
| 35 | `NEXT-ISR-001` | [app/api/events/route.ts:5](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/events/route.ts#L5) | Unsupported invocation path |
| 36 | `NEXT-ISR-001` | [app/api/leads/\[id\]/route.ts:6](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/leads/%5Bid%5D/route.ts#L6) | Unsupported invocation path |
| 37 | `NEXT-ISR-001` | [app/api/leads/\[id\]/route.ts:19](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/leads/%5Bid%5D/route.ts#L19) | Unsupported invocation path |
| 38 | `NEXT-ISR-001` | [app/api/leads/claim/route.ts:8](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/leads/claim/route.ts#L8) | Unsupported invocation path |
| 39 | `NEXT-ISR-001` | [app/api/leads/route.ts:4](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/leads/route.ts#L4) | Unsupported invocation path |
| 40 | `NEXT-ISR-001` | [app/api/leads/route.ts:19](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/leads/route.ts#L19) | Unsupported invocation path |
| 41 | `NEXT-ISR-001` | [app/api/meetings/route.ts:6](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/meetings/route.ts#L6) | Unsupported invocation path |
| 42 | `NEXT-ISR-001` | [app/api/vapi/webhook/route.ts:12](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/app/api/vapi/webhook/route.ts#L12) | Unresolved invocation target |
| 43 | `RESEND-004` | [lib/email.ts:32](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/lib/email.ts#L32) | Unresolved argument of resend#Resend |
| 44 | `RESEND-005` | [lib/email.ts:33](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/lib/email.ts#L33) | Cannot verify resend#Resend idempotencyKey |
| 45 | `SUPABASE-002` | [lib/db.ts:14](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/lib/db.ts#L14) | Unresolved argument of @supabase/supabase-js#createClient |
| 46 | `SUPABASE-003` | [lib/db.ts:14](https://github.com/Yuvalheiman1/voice-agent-builder/blob/8a72da7af075b2e88c0e6e13f65cfa596f3cd305/lib/db.ts#L14) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.10 | 0 | 53 | 42 | 321 |
| `react` | 19.2.4 | 0 | 44 | 0 | 0 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 42 |
| `zod` | 4.4.3 | 0 | 12 | 0 | 0 |
| `@supabase/supabase-js` | 2.110.2 | 0 | 1 | 2 | 0 |
| `resend` | 6.17.2 | 0 | 1 | 2 | 0 |
| `ai` | 7.0.17 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **113** | **46** | **363** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 1 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 135 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 16 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 135 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 21 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 21 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 29 | 0 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 21 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 17 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 25 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 1 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 17 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 25 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.10 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/openai`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@vapi-ai/server-sdk`, `@vapi-ai/web`, `eslint`, `eslint-config-next`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Yuvalheiman1/voice-agent-builder.git
cd voice-agent-builder
git checkout 8a72da7af075b2e88c0e6e13f65cfa596f3cd305
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
