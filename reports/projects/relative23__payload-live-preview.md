# relative23/payload-live-preview

The scan reported no problems. 157 of the 1,126 checks stayed open.

| | |
|---|---|
| Project | [relative23/payload-live-preview](https://github.com/relative23/payload-live-preview), "Live preview for Payload CMS on server-rendered and static frontends (Astro, Next.js, SvelteKit, Nuxt, plain HTML), with React and Vue hooks for client-rendered apps." |
| Commit | [`ab02f6a`](https://github.com/relative23/payload-live-preview/tree/ab02f6aa6437ae25c45b0412bf7def842f1c4007) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,218 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,126 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 121 | The code follows the rule |
| Open | 157 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 848 | The rule does not concern this place or the installed version |
| **Total** | **1,126** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [relative23__payload-live-preview.csv](relative23__payload-live-preview.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 76 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 34 | For example, a function builds the configuration. |
| An export or result cannot be read | 21 | Another function builds it. |
| The rendered output cannot be read | 12 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **157** | |

The scan also recorded these project-wide gaps:

- No verified release binding for astro (missing lock evidence for astro)
- Cannot resolve configuration ([examples/nextjs-payload/next.config.mjs:15](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/next.config.mjs#L15))
- Cannot resolve configuration ([examples/payload-backend/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/next.config.mjs#L1))

<details>
<summary>All 157 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [examples/nextjs-payload/app/(asset)/asset/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/host/page.tsx#L1) | - |
| 2 | `NEXT-APP-001` | [examples/nextjs-payload/app/(asset)/asset/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/page.tsx#L1) | - |
| 3 | `NEXT-APP-001` | [examples/nextjs-payload/app/(inline)/hook/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hook/page.tsx#L1) | - |
| 4 | `NEXT-APP-001` | [examples/nextjs-payload/app/(inline)/hybrid/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/host/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [examples/nextjs-payload/app/(inline)/hybrid/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [examples/nextjs-payload/app/(inline)/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/page.tsx#L1) | - |
| 7 | `NEXT-APP-001` | [examples/nextjs-payload/app/(inline)/payload/fragment/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/payload/fragment/route.ts#L1) | - |
| 8 | `NEXT-APP-001` | [examples/nextjs-payload/app/(inline)/reveal/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/reveal/page.tsx#L1) | - |
| 9 | `NEXT-APP-001` | [examples/nextjs-payload/app/(inline)/route-commit/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/route-commit/page.tsx#L1) | - |
| 10 | `NEXT-APP-001` | [examples/nextjs-payload/app/(inline)/soft-navigation/\[step\]/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/soft-navigation/%5Bstep%5D/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [examples/nextjs-payload/app/payload-live-preview/\[file\]/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/payload-live-preview/%5Bfile%5D/route.ts#L1) | - |
| 12 | `NEXT-APP-001` | [examples/nextjs-payload/app/payload/lifetime-probe/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/payload/lifetime-probe/route.ts#L1) | - |
| 13 | `NEXT-APP-001` | [examples/nextjs-payload/app/preview-session/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/preview-session/route.ts#L1) | - |
| 14 | `NEXT-APP-001` | [examples/payload-backend/src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 15 | `NEXT-APP-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L1) | - |
| 16 | `NEXT-APP-001` | [examples/payload-backend/src/app/(payload)/api/graphql/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/graphql/route.ts#L1) | - |
| 17 | `NEXT-CONFIG-001` | [examples/nextjs-payload/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 18 | `NEXT-CONFIG-001` | [examples/payload-backend/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 19 | `NEXT-CONFIG-002` | [examples/nextjs-payload/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/next.config.mjs#L1) | Unresolved configuration field distDir |
| 20 | `NEXT-CONFIG-002` | [examples/payload-backend/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/next.config.mjs#L1) | Unresolved configuration field distDir |
| 21 | `NEXT-CONFIG-003` | [examples/nextjs-payload/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/next.config.mjs#L1) | Unresolved configuration field basePath |
| 22 | `NEXT-CONFIG-003` | [examples/payload-backend/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/next.config.mjs#L1) | Unresolved configuration field basePath |
| 23 | `NEXT-EXPORT-001` | [examples/nextjs-payload/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/next.config.mjs#L1) | Unresolved configuration combination |
| 24 | `NEXT-EXPORT-001` | [examples/payload-backend/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/next.config.mjs#L1) | Unresolved configuration combination |
| 25 | `NEXT-FETCH-001` | [examples/nextjs-payload/app/(asset)/asset/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/host/page.tsx#L1) | - |
| 26 | `NEXT-FETCH-001` | [examples/nextjs-payload/app/(asset)/asset/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/page.tsx#L1) | - |
| 27 | `NEXT-FETCH-001` | [examples/nextjs-payload/app/(asset)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/layout.tsx#L1) | - |
| 28 | `NEXT-FETCH-001` | [examples/nextjs-payload/app/(inline)/hook/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hook/page.tsx#L1) | - |
| 29 | `NEXT-FETCH-001` | [examples/nextjs-payload/app/(inline)/hybrid/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/host/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-FETCH-001` | [examples/nextjs-payload/app/(inline)/hybrid/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-FETCH-001` | [examples/nextjs-payload/app/(inline)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/layout.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-FETCH-001` | [examples/nextjs-payload/app/(inline)/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-FETCH-001` | [examples/nextjs-payload/app/(inline)/reveal/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/reveal/page.tsx#L1) | - |
| 34 | `NEXT-FETCH-001` | [examples/nextjs-payload/app/(inline)/route-commit/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/route-commit/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-FETCH-001` | [examples/nextjs-payload/app/(inline)/soft-navigation/\[step\]/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/soft-navigation/%5Bstep%5D/page.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-FETCH-001` | [examples/nextjs-payload/app/(inline)/soft-navigation/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/soft-navigation/layout.tsx#L1) | - |
| 37 | `NEXT-FETCH-001` | [examples/payload-backend/src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 38 | `NEXT-FETCH-001` | [examples/payload-backend/src/app/(payload)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/layout.tsx#L1) | - |
| 39 | `NEXT-GROUP-001` | [examples/nextjs-payload/app/(asset)/asset/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/host/page.tsx#L1) | - |
| 40 | `NEXT-GROUP-001` | [examples/nextjs-payload/app/(asset)/asset/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/page.tsx#L1) | - |
| 41 | `NEXT-GROUP-001` | [examples/nextjs-payload/app/(inline)/hook/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hook/page.tsx#L1) | - |
| 42 | `NEXT-GROUP-001` | [examples/nextjs-payload/app/(inline)/hybrid/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/host/page.tsx#L1) | - |
| 43 | `NEXT-GROUP-001` | [examples/nextjs-payload/app/(inline)/hybrid/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/page.tsx#L1) | - |
| 44 | `NEXT-GROUP-001` | [examples/nextjs-payload/app/(inline)/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/page.tsx#L1) | - |
| 45 | `NEXT-GROUP-001` | [examples/nextjs-payload/app/(inline)/reveal/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/reveal/page.tsx#L1) | - |
| 46 | `NEXT-GROUP-001` | [examples/nextjs-payload/app/(inline)/route-commit/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/route-commit/page.tsx#L1) | - |
| 47 | `NEXT-HANDLER-001` | [examples/nextjs-payload/app/(inline)/payload/fragment/route.ts:16](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/payload/fragment/route.ts#L16) | Unresolved entry POST |
| 48 | `NEXT-HANDLER-001` | [examples/nextjs-payload/app/payload-live-preview/\[file\]/route.ts:8](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/payload-live-preview/%5Bfile%5D/route.ts#L8) | Unresolved entry GET |
| 49 | `NEXT-HANDLER-001` | [examples/nextjs-payload/app/payload/lifetime-probe/route.ts:9](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/payload/lifetime-probe/route.ts#L9) | Unresolved result for GET |
| 50 | `NEXT-HANDLER-001` | [examples/nextjs-payload/app/payload/lifetime-probe/route.ts:9](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/payload/lifetime-probe/route.ts#L9) | Unresolved result for POST |
| 51 | `NEXT-HANDLER-001` | [examples/nextjs-payload/app/preview-session/route.ts:30](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/preview-session/route.ts#L30) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:11](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L11) | Unresolved entry GET |
| 53 | `NEXT-HANDLER-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:12](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L12) | Unresolved entry POST |
| 54 | `NEXT-HANDLER-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:13](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L13) | Unresolved entry DELETE |
| 55 | `NEXT-HANDLER-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:14](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L14) | Unresolved entry PATCH |
| 56 | `NEXT-HANDLER-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:15](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L15) | Unresolved entry PUT |
| 57 | `NEXT-HANDLER-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:16](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L16) | Unresolved entry OPTIONS |
| 58 | `NEXT-HANDLER-001` | [examples/payload-backend/src/app/(payload)/api/graphql/route.ts:4](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/graphql/route.ts#L4) | Unresolved entry POST |
| 59 | `NEXT-ISR-001` | [examples/nextjs-payload/app/(inline)/payload/fragment/route.ts:16](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/payload/fragment/route.ts#L16) | Unresolved entry POST |
| 60 | `NEXT-ISR-001` | [examples/nextjs-payload/app/payload-live-preview/\[file\]/route.ts:8](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/payload-live-preview/%5Bfile%5D/route.ts#L8) | Unresolved entry GET |
| 61 | `NEXT-ISR-001` | [examples/nextjs-payload/app/payload/lifetime-probe/route.ts:9](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/payload/lifetime-probe/route.ts#L9) | Unresolved invocation target |
| 62 | `NEXT-ISR-001` | [examples/nextjs-payload/app/payload/lifetime-probe/route.ts:10](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/payload/lifetime-probe/route.ts#L10) | Unresolved invocation target |
| 63 | `NEXT-ISR-001` | [examples/nextjs-payload/app/preview-session/route.ts:30](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/preview-session/route.ts#L30) | Unresolved invocation target |
| 64 | `NEXT-ISR-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:11](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L11) | Unresolved entry GET |
| 65 | `NEXT-ISR-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:12](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L12) | Unresolved entry POST |
| 66 | `NEXT-ISR-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:13](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L13) | Unresolved entry DELETE |
| 67 | `NEXT-ISR-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:14](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L14) | Unresolved entry PATCH |
| 68 | `NEXT-ISR-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:15](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L15) | Unresolved entry PUT |
| 69 | `NEXT-ISR-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:16](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L16) | Unresolved entry OPTIONS |
| 70 | `NEXT-ISR-001` | [examples/payload-backend/src/app/(payload)/api/graphql/route.ts:4](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/graphql/route.ts#L4) | Unresolved entry POST |
| 71 | `NEXT-LAYOUT-001` | [examples/nextjs-payload/app/(asset)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/layout.tsx#L1) | - |
| 72 | `NEXT-LAYOUT-001` | [examples/nextjs-payload/app/(inline)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/layout.tsx#L1) | - |
| 73 | `NEXT-LAYOUT-001` | [examples/payload-backend/src/app/(payload)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/layout.tsx#L1) | Opaque document markup |
| 74 | `NEXT-LOADING-001` | [examples/nextjs-payload/app/(inline)/soft-navigation/\[step\]/loading.tsx:8](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/soft-navigation/%5Bstep%5D/loading.tsx#L8) | - |
| 75 | `NEXT-LOCALE-001` | [examples/nextjs-payload/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/next.config.mjs#L1) | Unresolved configuration combination |
| 76 | `NEXT-LOCALE-001` | [examples/payload-backend/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/next.config.mjs#L1) | Unresolved configuration combination |
| 77 | `NEXT-META-001` | [examples/nextjs-payload/app/(asset)/asset/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/host/page.tsx#L1) | - |
| 78 | `NEXT-META-001` | [examples/nextjs-payload/app/(asset)/asset/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/page.tsx#L1) | - |
| 79 | `NEXT-META-001` | [examples/nextjs-payload/app/(asset)/layout.tsx:22](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/layout.tsx#L22) | - |
| 80 | `NEXT-META-001` | [examples/nextjs-payload/app/(inline)/hook/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hook/page.tsx#L1) | - |
| 81 | `NEXT-META-001` | [examples/nextjs-payload/app/(inline)/hybrid/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/host/page.tsx#L1) | - |
| 82 | `NEXT-META-001` | [examples/nextjs-payload/app/(inline)/hybrid/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/page.tsx#L1) | - |
| 83 | `NEXT-META-001` | [examples/nextjs-payload/app/(inline)/layout.tsx:60](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/layout.tsx#L60) | - |
| 84 | `NEXT-META-001` | [examples/nextjs-payload/app/(inline)/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/page.tsx#L1) | - |
| 85 | `NEXT-META-001` | [examples/nextjs-payload/app/(inline)/reveal/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/reveal/page.tsx#L1) | - |
| 86 | `NEXT-META-001` | [examples/nextjs-payload/app/(inline)/route-commit/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/route-commit/page.tsx#L1) | - |
| 87 | `NEXT-META-001` | [examples/nextjs-payload/app/(inline)/soft-navigation/\[step\]/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/soft-navigation/%5Bstep%5D/page.tsx#L1) | - |
| 88 | `NEXT-META-001` | [examples/nextjs-payload/app/(inline)/soft-navigation/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/soft-navigation/layout.tsx#L1) | - |
| 89 | `NEXT-META-001` | [examples/payload-backend/src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 90 | `NEXT-META-001` | [examples/payload-backend/src/app/(payload)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/layout.tsx#L1) | - |
| 91 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(asset)/asset/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/host/page.tsx#L1) | - |
| 92 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(asset)/asset/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/page.tsx#L1) | - |
| 93 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(asset)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/layout.tsx#L1) | - |
| 94 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/hook/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hook/page.tsx#L1) | - |
| 95 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/hybrid/Hero.tsx:7](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/Hero.tsx#L7) | - |
| 96 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/hybrid/document.ts:6](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/document.ts#L6) | - |
| 97 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/hybrid/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/host/page.tsx#L1) | Unresolved nested view calls |
| 98 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/hybrid/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/page.tsx#L1) | Unresolved nested view calls |
| 99 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/layout.tsx#L1) | Unresolved nested view calls |
| 100 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/page.tsx#L1) | Unresolved nested view calls |
| 101 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/payload/fragment/route.ts:11](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/payload/fragment/route.ts#L11) | - |
| 102 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/reveal/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/reveal/page.tsx#L1) | - |
| 103 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/route-commit/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/route-commit/page.tsx#L1) | Unresolved nested view calls |
| 104 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/soft-navigation/\[step\]/loading.tsx:6](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/soft-navigation/%5Bstep%5D/loading.tsx#L6) | - |
| 105 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/soft-navigation/\[step\]/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/soft-navigation/%5Bstep%5D/page.tsx#L1) | Unresolved nested view calls |
| 106 | `NEXT-RSC-001` | [examples/nextjs-payload/app/(inline)/soft-navigation/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/soft-navigation/layout.tsx#L1) | - |
| 107 | `NEXT-RSC-001` | [examples/nextjs-payload/app/delivery.ts:5](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/delivery.ts#L5) | - |
| 108 | `NEXT-RSC-001` | [examples/nextjs-payload/app/payload-live-preview/\[file\]/route.ts:5](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/payload-live-preview/%5Bfile%5D/route.ts#L5) | - |
| 109 | `NEXT-RSC-001` | [examples/nextjs-payload/app/payload/lifetime-probe/route.ts:5](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/payload/lifetime-probe/route.ts#L5) | - |
| 110 | `NEXT-RSC-001` | [examples/nextjs-payload/app/preview-session/route.ts:16](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/preview-session/route.ts#L16) | - |
| 111 | `NEXT-RSC-001` | [examples/nextjs-payload/app/preview.ts:22](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/preview.ts#L22) | - |
| 112 | `NEXT-RSC-001` | [examples/nextjs-payload/app/styles.ts:5](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/styles.ts#L5) | - |
| 113 | `NEXT-RSC-001` | [examples/nextjs-payload/base-path.mjs:7](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/base-path.mjs#L7) | - |
| 114 | `NEXT-RSC-001` | [examples/nextjs-payload/preview-origin.mjs:7](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/preview-origin.mjs#L7) | - |
| 115 | `NEXT-RSC-001` | [examples/payload-backend/payload.config.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/payload.config.ts#L1) | - |
| 116 | `NEXT-RSC-001` | [examples/payload-backend/src/app/(payload)/admin/\[\[...segments\]\]/not-found.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/not-found.tsx#L1) | - |
| 117 | `NEXT-RSC-001` | [examples/payload-backend/src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 118 | `NEXT-RSC-001` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L1) | - |
| 119 | `NEXT-RSC-001` | [examples/payload-backend/src/app/(payload)/api/graphql/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/graphql/route.ts#L1) | - |
| 120 | `NEXT-RSC-001` | [examples/payload-backend/src/app/(payload)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/layout.tsx#L1) | - |
| 121 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(asset)/asset/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/host/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 122 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(asset)/asset/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 123 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(asset)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 124 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(inline)/hook/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hook/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 125 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(inline)/hybrid/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/host/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 126 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(inline)/hybrid/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 127 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(inline)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 128 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(inline)/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 129 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(inline)/payload/fragment/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/payload/fragment/route.ts#L1) | Unresolved configuration field cacheComponents |
| 130 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(inline)/reveal/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/reveal/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 131 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(inline)/route-commit/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/route-commit/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 132 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(inline)/soft-navigation/\[step\]/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/soft-navigation/%5Bstep%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 133 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/(inline)/soft-navigation/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/soft-navigation/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 134 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/payload-live-preview/\[file\]/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/payload-live-preview/%5Bfile%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 135 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/payload/lifetime-probe/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/payload/lifetime-probe/route.ts#L1) | Unresolved configuration field cacheComponents |
| 136 | `NEXT-RUNTIME-002` | [examples/nextjs-payload/app/preview-session/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/preview-session/route.ts#L1) | Unresolved configuration field cacheComponents |
| 137 | `NEXT-RUNTIME-002` | [examples/payload-backend/src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 138 | `NEXT-RUNTIME-002` | [examples/payload-backend/src/app/(payload)/api/\[...slug\]/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 139 | `NEXT-RUNTIME-002` | [examples/payload-backend/src/app/(payload)/api/graphql/route.ts:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/api/graphql/route.ts#L1) | Unresolved configuration field cacheComponents |
| 140 | `NEXT-RUNTIME-002` | [examples/payload-backend/src/app/(payload)/layout.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/src/app/%28payload%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 141 | `NEXT-SCRIPT-001` | [examples/nextjs-payload/app/(asset)/asset/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28asset%29/asset/host/page.tsx#L1) | - |
| 142 | `NEXT-SCRIPT-001` | [examples/nextjs-payload/app/(inline)/hybrid/host/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/hybrid/host/page.tsx#L1) | - |
| 143 | `NEXT-SCRIPT-001` | [examples/nextjs-payload/app/(inline)/reveal/page.tsx:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/app/%28inline%29/reveal/page.tsx#L1) | - |
| 144 | `NEXT-TARGET-001` | [examples/nextjs-payload/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/next.config.mjs#L1) | Unresolved configuration field target |
| 145 | `NEXT-TARGET-001` | [examples/payload-backend/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/next.config.mjs#L1) | Unresolved configuration field target |
| 146 | `NEXT-WORKSPACE-001` | [examples/nextjs-payload/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/nextjs-payload/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 147 | `NEXT-WORKSPACE-001` | [examples/payload-backend/next.config.mjs:1](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-backend/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 148 | `REACT-013` | [src/adapters/react/use-live-preview-document.ts:52](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/src/adapters/react/use-live-preview-document.ts#L52) | Unresolved argument of react#useSyncExternalStore |
| 149 | `REACT-014` | [src/adapters/react/use-live-preview-document.ts:52](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/src/adapters/react/use-live-preview-document.ts#L52) | Unresolved argument of react#useSyncExternalStore |
| 150 | `VUE-004` | [examples/payload-version-lanes/frontend/vue-client.mjs:9](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-version-lanes/frontend/vue-client.mjs#L9) | Unresolved argument of vue#createSSRApp |
| 151 | `VUE-004` | [examples/payload-version-lanes/frontend/vue-ssr.mjs:9](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-version-lanes/frontend/vue-ssr.mjs#L9) | Unresolved argument of vue#createSSRApp |
| 152 | `VUE-004` | [tests/unit/adapters/nuxt-fragment-context.test.ts:122](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/tests/unit/adapters/nuxt-fragment-context.test.ts#L122) | Unresolved argument of vue#createSSRApp |
| 153 | `VUE-005` | [examples/payload-version-lanes/frontend/vue-client.mjs:9](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-version-lanes/frontend/vue-client.mjs#L9) | Unresolved argument of vue#createSSRApp |
| 154 | `VUE-005` | [examples/payload-version-lanes/frontend/vue-ssr.mjs:9](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/examples/payload-version-lanes/frontend/vue-ssr.mjs#L9) | Unresolved argument of vue#createSSRApp |
| 155 | `VUE-005` | [tests/unit/adapters/nuxt-fragment-context.test.ts:122](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/tests/unit/adapters/nuxt-fragment-context.test.ts#L122) | Unresolved argument of vue#createSSRApp |
| 156 | `VUE-005` | [tests/unit/adapters/vue-composable.test.ts:79](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/tests/unit/adapters/vue-composable.test.ts#L79) | Unresolved argument of vue#createApp |
| 157 | `VUE-005` | [tests/unit/adapters/vue-composable.test.ts:158](https://github.com/relative23/payload-live-preview/blob/ab02f6aa6437ae25c45b0412bf7def842f1c4007/tests/unit/adapters/vue-composable.test.ts#L158) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.12 | 0 | 0 | 0 | 661 |
| `next` | 15.5.29, 16.4.3, 16.5.3 | 0 | 6 | 147 | 163 |
| `@testing-library/react` | 16.3.3 | 0 | 73 | 0 | 24 |
| `react` | 19.2.8, 19.3.0, 19.3.1 | 0 | 21 | 2 | 0 |
| `vue` | 3.5.41, 3.5.48 | 0 | 12 | 8 | 0 |
| `astro` | 7.2.8, 7.4.5, 7.5.2 | 0 | 6 | 0 | 0 |
| `react-dom` | 19.2.8, 19.3.0, 19.3.1 | 0 | 1 | 0 | 0 |
| `svelte` | 5.62.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.2.2, 8.3.5, 8.4.4 | 0 | 1 | 0 | 0 |
| `@sveltejs/kit` | 3.5.3 | 0 | 0 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 0 | 0 | 0 |
| `nuxt` | 4.7.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **121** | **157** | **848** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 4 | 0 | 0 |
| [`ASTRO-009`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/defineMiddleware.ts#L3-L5) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 57 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 16 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 57 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 28 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 2 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 2 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 14 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 8 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 12 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 12 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 3 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 4 | 0 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 2 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 14 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 2 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 30 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 12 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 20 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 3 | 8 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 2 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 2 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 7 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 24 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 24 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 24 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 24 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 182 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 332 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 14 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 39 |
| [`VITEST-005`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270) | 0 | 0 | 0 | 13 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 80 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 2 | 3 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 5 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 3 | 0 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 1 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@sveltejs/kit`, `@vitejs/plugin-react`, `nuxt` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `astro`, so their rules did not run.
- **No rule pack.** 47 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@astrojs/check`, `@astrojs/node`, `@astrojs/react`, `@axe-core/playwright`, `@changesets/cli`, `@codspeed/vitest-plugin`, `@eslint/js`, `@fast-check/vitest`, `@microsoft/api-extractor`, `@payloadcms/db-sqlite`, `@payloadcms/live-preview`, `@payloadcms/next`, `@payloadcms/richtext-lexical`, `@playwright/test`, `@stryker-mutator/core`, `@stryker-mutator/vitest-runner`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@types/jsdom`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `dompurify`, `esbuild`, `eslint`, `fast-check`, `globals`, `jsdom`, `knip`, `linkedom`, `payload`, `pnpm`, `prettier`, `publint`, `sharp`, `terser`, `ts-morph`, `tsup`, `tsx`, `typescript`, `typescript-eslint`, `vue-tsc`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/relative23/payload-live-preview.git
cd payload-live-preview
git checkout ab02f6aa6437ae25c45b0412bf7def842f1c4007
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
