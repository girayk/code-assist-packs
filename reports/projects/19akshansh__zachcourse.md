# 19akshansh/zachcourse

The scan reported no problems. 42 of the 842 checks stayed open.

| | |
|---|---|
| Project | [19akshansh/zachcourse](https://github.com/19akshansh/zachcourse) |
| Commit | [`0a02601`](https://github.com/19akshansh/zachcourse/tree/0a0260144ddaf45abd68bb0bd0877fae3fba13d9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 70 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 842 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 603 | The code follows the rule |
| Open | 42 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 197 | The rule does not concern this place or the installed version |
| **Total** | **842** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [19akshansh__zachcourse.csv](19akshansh__zachcourse.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 33 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **42** | |

<details>
<summary>All 42 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AI-SDK-009` | [server.ts:312](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/server.ts#L312) | A condition decides whether ai#generateObject runs |
| 2 | `AI-SDK-009` | [server.ts:329](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/server.ts#L329) | Cannot verify ai#generateText prompt, messages |
| 3 | `AI-SDK-009` | [src/lib/gemini-client.ts:32](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/lib/gemini-client.ts#L32) | A condition decides whether ai#generateObject runs |
| 4 | `AI-SDK-009` | [src/lib/gemini-client.ts:40](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/lib/gemini-client.ts#L40) | A condition decides whether ai#generateText runs |
| 5 | `AI-SDK-009` | [src/lib/gemini-client.ts:67](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/lib/gemini-client.ts#L67) | A condition decides whether ai#generateObject runs |
| 6 | `AI-SDK-009` | [src/lib/gemini-client.ts:75](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/lib/gemini-client.ts#L75) | A condition decides whether ai#generateText runs |
| 7 | `AI-SDK-009` | [src/server/agents/roadmap-agent.ts:104](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/agents/roadmap-agent.ts#L104) | A condition decides whether ai#generateObject runs |
| 8 | `BETTER-AUTH-004` | [src/lib/auth.ts:8](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/lib/auth.ts#L8) | Cannot verify better-auth#betterAuth secret |
| 9 | `MULTER-004` | [server.ts:364](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/server.ts#L364) | Cannot verify multer#default limits.fileSize |
| 10 | `REACT-DOM-003` | [src/components/LanguageSwitcher.tsx:48](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/components/LanguageSwitcher.tsx#L48) | A condition decides whether react-dom#createPortal runs |
| 11 | `REACT-DOM-003` | [src/components/ProgressDashboard.tsx:254](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/components/ProgressDashboard.tsx#L254) | A condition decides whether react-dom#createPortal runs |
| 12 | `REACT-DOM-003` | [src/components/tour/TourLauncher.tsx:75](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/components/tour/TourLauncher.tsx#L75) | A condition decides whether react-dom#createPortal runs |
| 13 | `TRPC-010` | [src/server/trpc.ts:468](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L468) | A condition decides whether @trpc/server#TRPCError runs |
| 14 | `TRPC-010` | [src/server/trpc.ts:491](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L491) | A condition decides whether @trpc/server#TRPCError runs |
| 15 | `TRPC-010` | [src/server/trpc.ts:500](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L500) | A condition decides whether @trpc/server#TRPCError runs |
| 16 | `TRPC-010` | [src/server/trpc.ts:519](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L519) | A condition decides whether @trpc/server#TRPCError runs |
| 17 | `TRPC-010` | [src/server/trpc.ts:527](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L527) | A condition decides whether @trpc/server#TRPCError runs |
| 18 | `TRPC-010` | [src/server/trpc.ts:1300](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L1300) | A condition decides whether @trpc/server#TRPCError runs |
| 19 | `TRPC-010` | [src/server/trpc.ts:1308](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L1308) | A condition decides whether @trpc/server#TRPCError runs |
| 20 | `TRPC-011` | [src/server/trpc.ts:468](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L468) | A condition decides whether @trpc/server#TRPCError runs |
| 21 | `TRPC-011` | [src/server/trpc.ts:491](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L491) | A condition decides whether @trpc/server#TRPCError runs |
| 22 | `TRPC-011` | [src/server/trpc.ts:500](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L500) | A condition decides whether @trpc/server#TRPCError runs |
| 23 | `TRPC-011` | [src/server/trpc.ts:519](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L519) | A condition decides whether @trpc/server#TRPCError runs |
| 24 | `TRPC-011` | [src/server/trpc.ts:527](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L527) | A condition decides whether @trpc/server#TRPCError runs |
| 25 | `TRPC-011` | [src/server/trpc.ts:1300](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L1300) | A condition decides whether @trpc/server#TRPCError runs |
| 26 | `TRPC-011` | [src/server/trpc.ts:1308](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L1308) | A condition decides whether @trpc/server#TRPCError runs |
| 27 | `TRPC-012` | [src/server/trpc.ts:468](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L468) | A condition decides whether @trpc/server#TRPCError runs |
| 28 | `TRPC-012` | [src/server/trpc.ts:491](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L491) | A condition decides whether @trpc/server#TRPCError runs |
| 29 | `TRPC-012` | [src/server/trpc.ts:500](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L500) | A condition decides whether @trpc/server#TRPCError runs |
| 30 | `TRPC-012` | [src/server/trpc.ts:519](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L519) | A condition decides whether @trpc/server#TRPCError runs |
| 31 | `TRPC-012` | [src/server/trpc.ts:527](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L527) | A condition decides whether @trpc/server#TRPCError runs |
| 32 | `TRPC-012` | [src/server/trpc.ts:1300](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L1300) | A condition decides whether @trpc/server#TRPCError runs |
| 33 | `TRPC-012` | [src/server/trpc.ts:1308](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/trpc.ts#L1308) | A condition decides whether @trpc/server#TRPCError runs |
| 34 | `ZOD-027` | [src/server/agents/roadmap-agent.ts:191](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/agents/roadmap-agent.ts#L191) | A condition decides whether zod#z.object runs |
| 35 | `ZOD-027` | [src/server/agents/roadmap-agent.ts:193](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/agents/roadmap-agent.ts#L193) | A condition decides whether zod#z.object runs |
| 36 | `ZOD-029` | [src/server/agents/roadmap-agent.ts:194](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/agents/roadmap-agent.ts#L194) | A condition decides whether zod#z.enum runs |
| 37 | `ZOD-031` | [src/server/agents/roadmap-agent.ts:193](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/agents/roadmap-agent.ts#L193) | A condition decides whether zod#z.array runs |
| 38 | `ZOD-056` | [src/server/agents/roadmap-agent.ts:192](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/agents/roadmap-agent.ts#L192) | A condition decides whether zod#z.boolean runs |
| 39 | `ZOD-056` | [src/server/agents/roadmap-agent.ts:195](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/agents/roadmap-agent.ts#L195) | A condition decides whether zod#z.string runs |
| 40 | `ZOD-056` | [src/server/agents/roadmap-agent.ts:196](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/agents/roadmap-agent.ts#L196) | A condition decides whether zod#z.string runs |
| 41 | `ZOD-056` | [src/server/agents/roadmap-agent.ts:197](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/agents/roadmap-agent.ts#L197) | A condition decides whether zod#z.string runs |
| 42 | `ZOD-056` | [src/server/agents/roadmap-agent.ts:199](https://github.com/19akshansh/zachcourse/blob/0a0260144ddaf45abd68bb0bd0877fae3fba13d9/src/server/agents/roadmap-agent.ts#L199) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.4.3 | 0 | 322 | 9 | 0 |
| `@trpc/server` | 11.18.0 | 0 | 137 | 21 | 1 |
| `react` | 19.2.7 | 0 | 110 | 0 | 0 |
| `express` | 4.22.2 | 0 | 0 | 0 | 92 |
| `react-i18next` | 17.0.8 | 0 | 0 | 0 | 37 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 28 |
| `ai` | 7.0.4 | 0 | 13 | 7 | 0 |
| `helmet` | 8.2.0 | 0 | 0 | 0 | 14 |
| `react-hook-form` | 7.80.0 | 0 | 10 | 0 | 0 |
| `nodemailer` | 9.0.1 | 0 | 0 | 0 | 9 |
| `multer` | 2.2.0 | 0 | 7 | 1 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 6 |
| `vitest` | 4.1.9 | 0 | 0 | 0 | 5 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 2 |
| `react-dom` | 19.2.7 | 0 | 1 | 3 | 0 |
| `better-auth` | 1.6.22 | 0 | 1 | 1 | 1 |
| `i18next` | 26.3.4 | 0 | 0 | 0 | 2 |
| `tailwindcss` | 4.3.1 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **603** | **42** | **197** |

<details>
<summary>Results by rule (88 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 9 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 2 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 2 | 7 | 0 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 16 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 51 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 17 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 1 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 4 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 4 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 4 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 4 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 4 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 4 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 4 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 54 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 55 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 3 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 37 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 2 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 2 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 2 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 2 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 2 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 1 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 45 | 7 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 45 | 7 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 45 | 7 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 3 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 70 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 12 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 24 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 216 | 5 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x), `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `express` 4.22.2 (rules cover 5.x), `helmet` 8.2.0 (rules cover 9.x), `i18next` 26.3.4 (rules cover 27.x), `nodemailer` 9.0.1 (rules cover 10.x), `react-i18next` 17.0.8 (rules cover 18.x), `vite` 6.4.3 (rules cover 8.x), `vitest` 4.1.9 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/google`, `@axe-core/react`, `@better-auth/api-key`, `@dagrejs/dagre`, `@google/genai`, `@hookform/resolvers`, `@iamtraction/google-translate`, `@modelcontextprotocol/sdk`, `@tailwindcss/vite`, `@trpc/client`, `@types/cors`, `@types/express`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/pdf-parse`, `@vitalets/google-translate-api`, `@xyflow/react`, `autoprefixer`, `bing-translate-api`, `dotenv`, `esbuild`, `express-rate-limit`, `glob`, `html2canvas`, `i18next-browser-languagedetector`, `katex`, `localforage`, `lucide-react`, `motion`, `pdf-parse`, `prisma`, `react-joyride`, `react-markdown`, `recharts`, `rehype-katex`, `remark-math`, `sonner`, `tsx`, `typescript`, `vite-plugin-pwa`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/19akshansh/zachcourse.git
cd zachcourse
git checkout 0a0260144ddaf45abd68bb0bd0877fae3fba13d9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
