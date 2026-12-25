# letstri/permix

The scan reported no problems. 56 of the 1,188 checks stayed open.

| | |
|---|---|
| Project | [letstri/permix](https://github.com/letstri/permix) |
| Commit | [`966c360`](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 260 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,188 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 649 | The code follows the rule |
| Open | 56 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 483 | The rule does not concern this place or the installed version |
| **Total** | **1,188** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [letstri__permix.csv](letstri__permix.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 42 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 6 | It comes from other components or from a condition. |
| An export or result cannot be read | 1 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **56** | |

<details>
<summary>All 56 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [examples/express-trpc-react/server/main.ts:70](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/express-trpc-react/server/main.ts#L70) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-022` | [examples/express/main.ts:30](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/express/main.ts#L30) | Unresolved argument of express#default.Router |
| 3 | `EXPRESS-022` | [examples/express/main.ts:34](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/express/main.ts#L34) | Unresolved argument of express#default.Router |
| 4 | `EXPRESS-022` | [permix/src/express/permix.test.ts:43](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L43) | Unresolved argument of express#default |
| 5 | `EXPRESS-022` | [permix/src/express/permix.test.ts:65](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L65) | Unresolved argument of express#default |
| 6 | `EXPRESS-022` | [permix/src/express/permix.test.ts:93](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L93) | Unresolved argument of express#default |
| 7 | `EXPRESS-022` | [permix/src/express/permix.test.ts:123](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L123) | Unresolved argument of express#default |
| 8 | `EXPRESS-022` | [permix/src/express/permix.test.ts:150](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L150) | Unresolved argument of express#default |
| 9 | `EXPRESS-022` | [permix/src/express/permix.test.ts:178](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L178) | Unresolved argument of express#default |
| 10 | `EXPRESS-022` | [permix/src/express/permix.test.ts:204](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L204) | Unresolved argument of express#default |
| 11 | `EXPRESS-022` | [permix/src/express/permix.test.ts:257](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L257) | Unresolved argument of express#default |
| 12 | `EXPRESS-022` | [permix/src/express/permix.test.ts:260](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L260) | Unresolved argument of express#default |
| 13 | `EXPRESS-022` | [permix/src/express/permix.test.ts:292](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L292) | Unresolved argument of express#default |
| 14 | `EXPRESS-022` | [permix/src/express/permix.test.ts:295](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L295) | Unresolved argument of express#default |
| 15 | `EXPRESS-022` | [permix/src/express/permix.test.ts:433](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L433) | Unresolved argument of express#default |
| 16 | `EXPRESS-022` | [permix/src/express/permix.test.ts:472](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L472) | Unresolved argument of express#default |
| 17 | `EXPRESS-022` | [permix/src/express/permix.test.ts:569](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L569) | Unresolved argument of express#default |
| 18 | `EXPRESS-022` | [permix/src/express/permix.test.ts:676](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/express/permix.test.ts#L676) | Unresolved argument of express#default |
| 19 | `FASTIFY-006` | [permix/src/fastify/permix.test.ts:606](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L606) | Unresolved argument of fastify#default |
| 20 | `FASTIFY-014` | [permix/src/fastify/permix.test.ts:229](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L229) | Cannot verify fastify#default handlerTimeout |
| 21 | `FASTIFY-014` | [permix/src/fastify/permix.test.ts:291](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L291) | Cannot verify fastify#default handlerTimeout |
| 22 | `FASTIFY-014` | [permix/src/fastify/permix.test.ts:310](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L310) | Cannot verify fastify#default handlerTimeout |
| 23 | `FASTIFY-014` | [permix/src/fastify/permix.test.ts:332](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L332) | Cannot verify fastify#default handlerTimeout |
| 24 | `FASTIFY-014` | [permix/src/fastify/permix.test.ts:607](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L607) | Cannot verify fastify#default handlerTimeout |
| 25 | `FASTIFY-016` | [permix/src/fastify/permix.test.ts:229](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L229) | Cannot verify fastify#default bodyLimit |
| 26 | `FASTIFY-016` | [permix/src/fastify/permix.test.ts:291](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L291) | Cannot verify fastify#default bodyLimit |
| 27 | `FASTIFY-016` | [permix/src/fastify/permix.test.ts:310](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L310) | Cannot verify fastify#default bodyLimit |
| 28 | `FASTIFY-016` | [permix/src/fastify/permix.test.ts:332](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L332) | Cannot verify fastify#default bodyLimit |
| 29 | `FASTIFY-016` | [permix/src/fastify/permix.test.ts:607](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L607) | Cannot verify fastify#default bodyLimit |
| 30 | `FASTIFY-021` | [permix/src/fastify/permix.test.ts:229](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L229) | Cannot verify fastify#default schema.body |
| 31 | `FASTIFY-021` | [permix/src/fastify/permix.test.ts:291](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L291) | Cannot verify fastify#default schema.body |
| 32 | `FASTIFY-021` | [permix/src/fastify/permix.test.ts:310](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L310) | Cannot verify fastify#default schema.body |
| 33 | `FASTIFY-021` | [permix/src/fastify/permix.test.ts:332](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L332) | Cannot verify fastify#default schema.body |
| 34 | `FASTIFY-021` | [permix/src/fastify/permix.test.ts:607](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/fastify/permix.test.ts#L607) | Cannot verify fastify#default schema.body |
| 35 | `NEST-GLOBAL-001` | [examples/nest/main.ts:49](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/nest/main.ts#L49) | Unresolved shared registration |
| 36 | `NEST-GLOBAL-002` | [examples/nest/main.ts:49](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/nest/main.ts#L49) | Unresolved shared registration |
| 37 | `NEST-GLOBAL-003` | [examples/nest/main.ts:49](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/nest/main.ts#L49) | Unresolved shared registration |
| 38 | `NEST-GUARD-001` | [permix/src/nest/permix.test.ts:665](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/nest/permix.test.ts#L665) | Unproven argument context |
| 39 | `NEXT-FETCH-001` | [examples/next/app/layout.tsx:1](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/next/app/layout.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-FETCH-001` | [examples/next/app/page.tsx:1](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/next/app/page.tsx#L1) | Unresolved nested view calls |
| 41 | `NEXT-FETCH-001` | [examples/next/app/posts/\[id\]/page.tsx:1](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/next/app/posts/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 42 | `NEXT-HANDLER-001` | [examples/next/app/api/posts/route.ts:3](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/next/app/api/posts/route.ts#L3) | Unresolved result flow for POST |
| 43 | `NEXT-ISR-001` | [examples/next/app/api/posts/route.ts:3](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/next/app/api/posts/route.ts#L3) | Unresolved invocation target |
| 44 | `NEXT-RSC-001` | [examples/next/app/layout.tsx:1](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/next/app/layout.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-RSC-001` | [examples/next/app/page.tsx:1](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/next/app/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-RSC-001` | [examples/next/app/posts/\[id\]/page.tsx:1](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/next/app/posts/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 47 | `REACT-001` | [docs/src/lib/source.ts:17](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/docs/src/lib/source.ts#L17) | A condition decides whether react#createElement runs |
| 48 | `REACT-013` | [permix/src/react/hooks.ts:53](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/react/hooks.ts#L53) | Unresolved argument of react#useSyncExternalStore |
| 49 | `REACT-014` | [permix/src/react/hooks.ts:53](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/react/hooks.ts#L53) | Unresolved argument of react#useSyncExternalStore |
| 50 | `REACT-ROUTER-008` | [permix/src/react-router/permix.test.ts:242](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/react-router/permix.test.ts#L242) | Unresolved argument of react-router#redirect |
| 51 | `TQ-ROUTER-004` | [docs/src/router.tsx:9](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/docs/src/router.tsx#L9) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 52 | `TQ-ROUTER-004` | [examples/tanstack-start/src/router.tsx:11](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/examples/tanstack-start/src/router.tsx#L11) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 53 | `TQ-ROUTER-008` | [docs/src/start.ts:25](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/docs/src/start.ts#L25) | A condition decides whether @tanstack/react-router#redirect runs |
| 54 | `TQ-ROUTER-009` | [docs/src/routes/docs/$.tsx:25](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/docs/src/routes/docs/%24.tsx#L25) | A condition decides whether @tanstack/react-router#notFound runs |
| 55 | `VUE-005` | [permix/src/nuxt/runtime/app/app.test.ts:426](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/nuxt/runtime/app/app.test.ts#L426) | Unresolved argument of vue#createSSRApp |
| 56 | `VUE-005` | [permix/src/nuxt/runtime/app/app.test.ts:432](https://github.com/letstri/permix/blob/966c360e172920a923a9c89d5801683ed99c9e0e/permix/src/nuxt/runtime/app/app.test.ts#L432) | Unresolved argument of vue#createSSRApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.6 | 0 | 21 | 8 | 379 |
| `supertest` | 7.3.2 | 0 | 189 | 0 | 0 |
| `fastify` | 5.12.8 | 0 | 52 | 16 | 38 |
| `@testing-library/react` | 16.3.3 | 0 | 71 | 0 | 17 |
| `@trpc/server` | 11.36.7 | 0 | 80 | 0 | 7 |
| `express` | 5.2.1 | 0 | 43 | 18 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 41 | 0 | 8 |
| `vitest` | 5.1.2 | 0 | 44 | 0 | 0 |
| `react` | 19.2.4, 19.3.1 | 0 | 36 | 3 | 0 |
| `vue` | 3.5.35 | 0 | 21 | 2 | 0 |
| `elysia` | 1.4.32 | 0 | 0 | 0 | 21 |
| `@tanstack/react-router` | 1.171.0 | 0 | 15 | 4 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 5 | 4 | 4 |
| `react-router` | 8.5.3 | 0 | 12 | 1 | 0 |
| `zod` | 4.6.7 | 0 | 10 | 0 | 0 |
| `react-dom` | 19.2.4, 19.3.1 | 0 | 6 | 0 | 0 |
| `drizzle-orm` | 1.0.0-rc.6 | 0 | 0 | 0 | 4 |
| `svelte` | 5.56.0 | 0 | 1 | 0 | 2 |
| `@nestjs/testing` | 12.6.3 | 0 | 2 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 2 |
| `hono` | 4.13.23 | 0 | 0 | 0 | 1 |
| `@nestjs/platform-fastify` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@sveltejs/kit` | 3.5.0 | 0 | 0 | 0 | 0 |
| `better-auth` | 1.7.30 | 0 | 0 | 0 | 0 |
| `nuxt` | 4.7.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **649** | **56** | **483** |

<details>
<summary>Results by rule (125 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 4 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 21 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 30 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 12 | 17 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 2 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 2 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 1 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 18 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 19 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 14 | 5 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 19 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 14 | 5 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 5 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 1 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 1 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 1 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 0 | 179 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 3 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 180 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 3 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 3 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 8 | 3 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 4 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 3 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 15 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 5 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 2 | 0 | 0 |
| [`REACT-ROUTER-006`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L4393-L4396) | 0 | 2 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 4 | 1 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-013`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 58 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 72 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 58 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTE-005`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76) | 0 | 0 | 0 | 2 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 17 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 3 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 17 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 17 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 3 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 7 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 17 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 1 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 1 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-013`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/lazyRouteComponent.tsx#L16-L35) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 2 | 0 | 0 |
| [`TRPC-003`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 18 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 7 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 7 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 7 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 4 | 0 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 4 | 0 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 4 | 0 | 0 |
| [`TRPC-013`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L510-L576) | 0 | 18 | 0 | 0 |
| [`TRPC-014`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 18 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 8 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 8 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 8 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 8 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 8 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 8 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 16 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 8 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 6 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 13 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 7 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 5 | 2 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 2 | 0 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 2 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 4 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.6 (rules cover 0.x), `hono` 4.13.23 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `@sveltejs/kit`, `better-auth`, `nuxt`, `rxjs`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 73 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@nestjs/common`, `@nestjs/platform-express`, `@remixicon/react`, `@solidjs/testing-library`, `@solidjs/vite-plugin`, `@solidjs/web`, `@sveltejs/adapter-auto`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/devtools-vite`, `@tanstack/react-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tanstack/router-cli`, `@tanstack/router-plugin`, `@testing-library/dom`, `@testing-library/jest-dom`, `@testing-library/svelte`, `@trpc/client`, `@types/cors`, `@types/express`, `@types/mdx`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vercel/analytics`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `@vue/test-utils`, `@vue/tsconfig`, `effect`, `effect-v3`, `fastify-plugin`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-twoslash`, `fumadocs-ui`, `happy-dom`, `husky`, `jsdom`, `lucide-react`, `mermaid`, `nitro`, `npm-run-all2`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `reflect-metadata`, `shiki`, `solid-js`, `solid-js-v1`, `solid-testing-library-v1`, `svelte-check`, `takumi-js`, `taze`, `tsdown`, `tsx`, `turbo`, `typescript`, `ultracite`, `vite-plugin-solid`, `vite-tsconfig-paths`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/letstri/permix.git
cd permix
git checkout 966c360e172920a923a9c89d5801683ed99c9e0e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
