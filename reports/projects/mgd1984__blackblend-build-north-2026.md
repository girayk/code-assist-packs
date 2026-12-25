# mgd1984/blackblend-build-north-2026

The scan reported no problems. 54 of the 992 checks stayed open.

| | |
|---|---|
| Project | [mgd1984/blackblend-build-north-2026](https://github.com/mgd1984/blackblend-build-north-2026) |
| Commit | [`adb4090`](https://github.com/mgd1984/blackblend-build-north-2026/tree/adb4090657dfefbd9f32ed14b5de985a3885f562) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 145 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 992 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 422 | The code follows the rule |
| Open | 54 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 516 | The rule does not concern this place or the installed version |
| **Total** | **992** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mgd1984__blackblend-build-north-2026.csv](mgd1984__blackblend-build-north-2026.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 20 | Another function builds it. |
| The call cannot be followed | 20 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 5 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **54** | |

<details>
<summary>All 54 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-006` | [apps/studio/lib/scene-store.ts:61](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/lib/scene-store.ts#L61) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 2 | `DRIZZLE-018` | [apps/studio/lib/scene-store.ts:54](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/lib/scene-store.ts#L54) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 3 | `DRIZZLE-018` | [apps/studio/lib/workflow-store.ts:68](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/lib/workflow-store.ts#L68) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 4 | `JOSE-007` | [apps/studio/lib/clerk-session.ts:8](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/lib/clerk-session.ts#L8) | A condition decides whether jose#createRemoteJWKSet runs |
| 5 | `JOSE-009` | [apps/studio/lib/clerk-session.ts:8](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/lib/clerk-session.ts#L8) | A condition decides whether jose#createRemoteJWKSet runs |
| 6 | `NEXT-FETCH-001` | [apps/studio/app/studio/page.tsx:1](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/studio/page.tsx#L1) | Unsupported view flow |
| 7 | `NEXT-FETCH-001` | [apps/studio/app/workflows/page.tsx:1](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/workflows/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-HANDLER-001` | [apps/studio/app/api/billing/metronome/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/billing/metronome/route.ts#L6) | Unresolved result for POST |
| 9 | `NEXT-HANDLER-001` | [apps/studio/app/api/billing/route.ts:7](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/billing/route.ts#L7) | Unresolved result for GET |
| 10 | `NEXT-HANDLER-001` | [apps/studio/app/api/billing/stripe/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/billing/stripe/route.ts#L6) | Unresolved result for POST |
| 11 | `NEXT-HANDLER-001` | [apps/studio/app/api/briefs/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/briefs/route.ts#L6) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [apps/studio/app/api/briefs/route.ts:23](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/briefs/route.ts#L23) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [apps/studio/app/api/generation-media/route.ts:5](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/generation-media/route.ts#L5) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [apps/studio/app/api/generation-source/route.ts:5](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/generation-source/route.ts#L5) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [apps/studio/app/api/generations/route.ts:7](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/generations/route.ts#L7) | Unresolved result for GET |
| 16 | `NEXT-HANDLER-001` | [apps/studio/app/api/generations/route.ts:9](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/generations/route.ts#L9) | Unresolved result for POST |
| 17 | `NEXT-HANDLER-001` | [apps/studio/app/api/scene-agent/route.ts:12](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/scene-agent/route.ts#L12) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [apps/studio/app/api/scene-agent/route.ts:40](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/scene-agent/route.ts#L40) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [apps/studio/app/api/scene-example/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/scene-example/route.ts#L6) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [apps/studio/app/api/scene-geometry/route.ts:9](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/scene-geometry/route.ts#L9) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [apps/studio/app/api/scenes/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/scenes/route.ts#L6) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [apps/studio/app/api/scenes/route.ts:21](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/scenes/route.ts#L21) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [apps/studio/app/api/version/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/version/route.ts#L6) | Unresolved result for GET |
| 24 | `NEXT-HANDLER-001` | [apps/studio/app/api/workflow-media/route.ts:5](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/workflow-media/route.ts#L5) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [apps/studio/app/api/workflows/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/workflows/route.ts#L6) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [apps/studio/app/api/workflows/route.ts:15](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/workflows/route.ts#L15) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [apps/studio/app/mcp/route.ts:125](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/mcp/route.ts#L125) | Unresolved result flow for POST |
| 28 | `NEXT-ISR-001` | [apps/studio/app/api/billing/metronome/route.ts:5](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/billing/metronome/route.ts#L5) | Unresolved invocation target |
| 29 | `NEXT-ISR-001` | [apps/studio/app/api/billing/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/billing/route.ts#L6) | Unresolved invocation target |
| 30 | `NEXT-ISR-001` | [apps/studio/app/api/billing/stripe/route.ts:5](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/billing/stripe/route.ts#L5) | Unresolved invocation target |
| 31 | `NEXT-ISR-001` | [apps/studio/app/api/briefs/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/briefs/route.ts#L6) | Unsupported invocation path |
| 32 | `NEXT-ISR-001` | [apps/studio/app/api/briefs/route.ts:23](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/briefs/route.ts#L23) | Unresolved invocation target |
| 33 | `NEXT-ISR-001` | [apps/studio/app/api/generation-media/route.ts:5](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/generation-media/route.ts#L5) | Unsupported invocation path |
| 34 | `NEXT-ISR-001` | [apps/studio/app/api/generation-source/route.ts:5](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/generation-source/route.ts#L5) | Unsupported invocation path |
| 35 | `NEXT-ISR-001` | [apps/studio/app/api/generations/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/generations/route.ts#L6) | Unresolved invocation target |
| 36 | `NEXT-ISR-001` | [apps/studio/app/api/generations/route.ts:8](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/generations/route.ts#L8) | Unresolved invocation target |
| 37 | `NEXT-ISR-001` | [apps/studio/app/api/scene-agent/route.ts:12](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/scene-agent/route.ts#L12) | Unresolved invocation target |
| 38 | `NEXT-ISR-001` | [apps/studio/app/api/scene-agent/route.ts:40](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/scene-agent/route.ts#L40) | Unresolved invocation target |
| 39 | `NEXT-ISR-001` | [apps/studio/app/api/scene-example/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/scene-example/route.ts#L6) | Unresolved invocation target |
| 40 | `NEXT-ISR-001` | [apps/studio/app/api/scene-geometry/route.ts:9](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/scene-geometry/route.ts#L9) | Unresolved invocation target |
| 41 | `NEXT-ISR-001` | [apps/studio/app/api/scenes/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/scenes/route.ts#L6) | Unsupported invocation path |
| 42 | `NEXT-ISR-001` | [apps/studio/app/api/scenes/route.ts:21](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/scenes/route.ts#L21) | Unresolved invocation target |
| 43 | `NEXT-ISR-001` | [apps/studio/app/api/version/route.ts:5](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/version/route.ts#L5) | Unresolved invocation target |
| 44 | `NEXT-ISR-001` | [apps/studio/app/api/workflow-media/route.ts:5](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/workflow-media/route.ts#L5) | Unsupported invocation path |
| 45 | `NEXT-ISR-001` | [apps/studio/app/api/workflows/route.ts:6](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/workflows/route.ts#L6) | Unresolved invocation target |
| 46 | `NEXT-ISR-001` | [apps/studio/app/api/workflows/route.ts:15](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/api/workflows/route.ts#L15) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [apps/studio/app/mcp/route.ts:125](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/mcp/route.ts#L125) | Unsupported invocation path |
| 48 | `NEXT-LINK-001` | [apps/studio/app/home.tsx:364](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/home.tsx#L364) | Cannot verify next/link#default href, as |
| 49 | `NEXT-RSC-001` | [apps/studio/app/studio/page.tsx:1](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/studio/page.tsx#L1) | Unsupported view flow |
| 50 | `NEXT-RSC-001` | [apps/studio/app/workflows/page.tsx:1](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/workflows/page.tsx#L1) | Unresolved nested view calls |
| 51 | `NEXT-SCRIPT-001` | [apps/studio/app/studio/page.tsx:1](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/studio/page.tsx#L1) | Unsupported view flow |
| 52 | `OPENAI-006` | [apps/studio/lib/openai-blender.ts:92](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/lib/openai-blender.ts#L92) | A condition decides whether openai#default runs |
| 53 | `REACT-DOM-003` | [apps/studio/app/studio/comparison.tsx:445](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/app/studio/comparison.tsx#L445) | A condition decides whether react-dom#createPortal runs |
| 54 | `VITE-007` | [apps/studio/vite.config.ts:8](https://github.com/mgd1984/blackblend-build-north-2026/blob/adb4090657dfefbd9f32ed14b5de985a3885f562/apps/studio/vite.config.ts#L8) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.2 | 0 | 106 | 46 | 506 |
| `zod` | 4.6.7 | 0 | 175 | 0 | 0 |
| `react` | 19.2.8 | 0 | 75 | 0 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 49 | 3 | 0 |
| `openai` | 7.41.0 | 0 | 9 | 1 | 1 |
| `stripe` | 22.6.0 | 0 | 0 | 0 | 9 |
| `jose` | 6.2.13 | 0 | 5 | 2 | 0 |
| `vite` | 8.3.5 | 0 | 2 | 1 | 0 |
| `@vitejs/plugin-react` | 6.0.2 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **422** | **54** | **516** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 10 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 1 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 37 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 2 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 220 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 21 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 220 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 2 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 20 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 20 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 15 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 7 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 47 | 2 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 20 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 22 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 2 | 1 | 3 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 3 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 3 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 1 | 0 |
| [`OPENAI-011`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/query-request-options.ts#L49-L72) | 0 | 2 | 0 | 1 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 31 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 37 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 3 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 41 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 16 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 11 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 99 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `stripe` 22.6.0 (rules cover 23.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clerk/react`, `@cloudflare/vite-plugin`, `@cloudflare/workers-types`, `@fal-ai/client`, `@openai/agents-core`, `@openai/agents-openai`, `@radix-ui/react-popover`, `@radix-ui/react-slot`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `@vitejs/plugin-rsc`, `class-variance-authority`, `clsx`, `drizzle-kit`, `eslint`, `eslint-config-next`, `fill-range`, `lucide-react`, `mediabunny`, `prettier`, `react-server-dom-webpack`, `tailwind-merge`, `three`, `typescript`, `vinext`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mgd1984/blackblend-build-north-2026.git
cd blackblend-build-north-2026
git checkout adb4090657dfefbd9f32ed14b5de985a3885f562
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
