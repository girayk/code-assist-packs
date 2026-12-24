# JoostKiens/fahsai

The scan reported no problems. 47 of the 625 checks stayed open.

| | |
|---|---|
| Project | [JoostKiens/fahsai](https://github.com/JoostKiens/fahsai) |
| Commit | [`682c4a8`](https://github.com/JoostKiens/fahsai/tree/682c4a80425b0a5cd72d291d60f49925543ff77f) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 481 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 625 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 306 | The code follows the rule |
| Open | 47 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 272 | The rule does not concern this place or the installed version |
| **Total** | **625** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JoostKiens__fahsai.csv](JoostKiens__fahsai.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 47 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **47** | |

<details>
<summary>All 47 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [packages/backend/src/lib/error-handler.test.ts:26](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L26) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [packages/backend/src/lib/error-handler.test.ts:29](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L29) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [packages/backend/src/lib/error-handler.test.ts:32](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L32) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [packages/backend/src/lib/error-handler.test.ts:35](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L35) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [packages/backend/src/lib/error-handler.test.ts:43](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L43) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [packages/backend/src/lib/error-handler.test.ts:46](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L46) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [packages/backend/src/lib/error-handler.test.ts:62](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L62) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [packages/backend/src/lib/error-handler.test.ts:65](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L65) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [packages/backend/src/lib/error-handler.test.ts:69](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L69) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [packages/backend/src/lib/error-handler.test.ts:72](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L72) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [packages/backend/src/lib/error-handler.test.ts:180](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L180) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-016` | [packages/backend/src/lib/error-handler.test.ts:26](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L26) | Cannot verify fastify#default bodyLimit |
| 13 | `FASTIFY-016` | [packages/backend/src/lib/error-handler.test.ts:29](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L29) | Cannot verify fastify#default bodyLimit |
| 14 | `FASTIFY-016` | [packages/backend/src/lib/error-handler.test.ts:32](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L32) | Cannot verify fastify#default bodyLimit |
| 15 | `FASTIFY-016` | [packages/backend/src/lib/error-handler.test.ts:35](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L35) | Cannot verify fastify#default bodyLimit |
| 16 | `FASTIFY-016` | [packages/backend/src/lib/error-handler.test.ts:43](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L43) | Cannot verify fastify#default bodyLimit |
| 17 | `FASTIFY-016` | [packages/backend/src/lib/error-handler.test.ts:46](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L46) | Cannot verify fastify#default bodyLimit |
| 18 | `FASTIFY-016` | [packages/backend/src/lib/error-handler.test.ts:62](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L62) | Cannot verify fastify#default bodyLimit |
| 19 | `FASTIFY-016` | [packages/backend/src/lib/error-handler.test.ts:65](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L65) | Cannot verify fastify#default bodyLimit |
| 20 | `FASTIFY-016` | [packages/backend/src/lib/error-handler.test.ts:69](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L69) | Cannot verify fastify#default bodyLimit |
| 21 | `FASTIFY-016` | [packages/backend/src/lib/error-handler.test.ts:72](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L72) | Cannot verify fastify#default bodyLimit |
| 22 | `FASTIFY-016` | [packages/backend/src/lib/error-handler.test.ts:180](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L180) | Cannot verify fastify#default bodyLimit |
| 23 | `FASTIFY-021` | [packages/backend/src/lib/error-handler.test.ts:26](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L26) | Cannot verify fastify#default schema.body |
| 24 | `FASTIFY-021` | [packages/backend/src/lib/error-handler.test.ts:29](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L29) | Cannot verify fastify#default schema.body |
| 25 | `FASTIFY-021` | [packages/backend/src/lib/error-handler.test.ts:32](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L32) | Cannot verify fastify#default schema.body |
| 26 | `FASTIFY-021` | [packages/backend/src/lib/error-handler.test.ts:35](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L35) | Cannot verify fastify#default schema.body |
| 27 | `FASTIFY-021` | [packages/backend/src/lib/error-handler.test.ts:43](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L43) | Cannot verify fastify#default schema.body |
| 28 | `FASTIFY-021` | [packages/backend/src/lib/error-handler.test.ts:46](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L46) | Cannot verify fastify#default schema.body |
| 29 | `FASTIFY-021` | [packages/backend/src/lib/error-handler.test.ts:62](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L62) | Cannot verify fastify#default schema.body |
| 30 | `FASTIFY-021` | [packages/backend/src/lib/error-handler.test.ts:65](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L65) | Cannot verify fastify#default schema.body |
| 31 | `FASTIFY-021` | [packages/backend/src/lib/error-handler.test.ts:69](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/lib/error-handler.test.ts#L69) | Cannot verify fastify#default schema.body |
| 32 | `REACT-005` | [packages/frontend/.storybook/preview.tsx:93](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/.storybook/preview.tsx#L93) | Unresolved argument of react#useContext |
| 33 | `REACT-DOM-003` | [packages/frontend/src/components/SidebarToggleFAB.tsx:17](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/src/components/SidebarToggleFAB.tsx#L17) | Unresolved argument of react-dom#createPortal |
| 34 | `SUPABASE-002` | [packages/backend/src/db/client.ts:10](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/db/client.ts#L10) | Unresolved argument of @supabase/supabase-js#createClient |
| 35 | `SUPABASE-003` | [packages/backend/src/db/client.ts:10](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/backend/src/db/client.ts#L10) | Unresolved argument of @supabase/supabase-js#createClient |
| 36 | `TQ-QUERY-002` | [packages/frontend/.storybook/preview.tsx:179](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/.storybook/preview.tsx#L179) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 37 | `TQ-QUERY-012` | [packages/frontend/src/components/InfoPanel/useStationBaseline.ts:6](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/src/components/InfoPanel/useStationBaseline.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [packages/frontend/src/components/InfoPanel/useStationHistory.ts:17](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/src/components/InfoPanel/useStationHistory.ts#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [packages/frontend/src/hooks/useCamsGrid.ts:20](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/src/hooks/useCamsGrid.ts#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-012` | [packages/frontend/src/hooks/useFires.ts:14](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/src/hooks/useFires.ts#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [packages/frontend/src/hooks/useNearestCamsPoint.ts:7](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/src/hooks/useNearestCamsPoint.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-012` | [packages/frontend/src/hooks/usePm25Timeline.ts:21](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/src/hooks/usePm25Timeline.ts#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 43 | `TQ-QUERY-012` | [packages/frontend/src/hooks/usePowerPlants.ts:6](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/src/hooks/usePowerPlants.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 44 | `TQ-QUERY-012` | [packages/frontend/src/hooks/useStationReadings.ts:32](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/src/hooks/useStationReadings.ts#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 45 | `TQ-QUERY-012` | [packages/frontend/src/hooks/useWind.ts:14](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/src/hooks/useWind.ts#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 46 | `TQ-QUERY-013` | [packages/frontend/src/components/Header/Header.test.tsx:11](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/src/components/Header/Header.test.tsx#L11) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 47 | `TQ-QUERY-013` | [packages/frontend/src/components/Scrubber/Scrubber.test.tsx:19](https://github.com/JoostKiens/fahsai/blob/682c4a80425b0a5cd72d291d60f49925543ff77f/packages/frontend/src/components/Scrubber/Scrubber.test.tsx#L19) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.10, 5.0.5 | 0 | 53 | 0 | 205 |
| `react` | 19.3.0 | 0 | 131 | 1 | 0 |
| `@tanstack/react-query` | 5.104.1 | 0 | 84 | 12 | 0 |
| `fastify` | 5.12.5 | 0 | 10 | 31 | 24 |
| `react-i18next` | 17.0.15 | 0 | 0 | 0 | 36 |
| `react-dom` | 19.3.0 | 0 | 9 | 1 | 0 |
| `zustand` | 5.0.15 | 0 | 8 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 3 | 0 | 4 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 5 | 0 | 1 |
| `@supabase/supabase-js` | 2.117.2 | 0 | 1 | 2 | 0 |
| `astro` | 7.4.4 | 0 | 2 | 0 | 0 |
| `i18next` | 26.4.2 | 0 | 0 | 0 | 2 |
| `playwright` | 1.64.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **306** | **47** | **272** |

<details>
<summary>Results by rule (54 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-009`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/defineMiddleware.ts#L3-L5) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 7 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 12 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 11 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 12 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 11 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 9 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 0 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 1 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 50 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 9 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 65 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 7 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 1 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 4 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 32 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 9 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 4 | 2 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 14 | 0 | 25 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 33 | 0 | 78 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 16 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 2 | 0 | 78 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 8 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 4 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.4.2 (rules cover 27.x), `react-i18next` 17.0.15 (rules cover 18.x), `vitest` 4.1.10 (rules cover 5.x).
- **No matching code.** The rules for `playwright`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 62 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/react`, `@astrojs/vercel`, `@base-ui/react`, `@commitlint/cli`, `@commitlint/config-conventional`, `@deck.gl/core`, `@deck.gl/extensions`, `@deck.gl/geo-layers`, `@deck.gl/layers`, `@deck.gl/mapbox`, `@deck.gl/mesh-layers`, `@fastify/compress`, `@fastify/cors`, `@fastify/swagger`, `@fastify/swagger-ui`, `@fastify/type-provider-typebox`, `@fontsource/geist-mono`, `@fontsource/ibm-plex-sans-thai`, `@google/generative-ai`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-mcp`, `@storybook/addon-vitest`, `@storybook/react-vite`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@turf/boolean-point-in-polygon`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supercluster`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@upstash/ratelimit`, `@upstash/redis`, `@vercel/analytics`, `@vercel/speed-insights`, `@vitest/browser-playwright`, `ajv-formats`, `csv-parse`, `eslint`, `eslint-config-prettier`, `eslint-plugin-react-hooks`, `eslint-plugin-storybook`, `fuse.js`, `husky`, `jsdom`, `lint-staged`, `mapbox-gl`, `motion`, `msw`, `msw-storybook-addon`, `p-retry`, `prettier`, `railway`, `rollbar`, `sonner`, `storybook`, `supercluster`, `tsx`, `typebox`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JoostKiens/fahsai.git
cd fahsai
git checkout 682c4a80425b0a5cd72d291d60f49925543ff77f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
