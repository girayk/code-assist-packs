# julia-script/effectmq

The scan reported no problems. 46 of the 168 checks stayed open.

| | |
|---|---|
| Project | [julia-script/effectmq](https://github.com/julia-script/effectmq), "Effect-based message queue" |
| Commit | [`c656ceb`](https://github.com/julia-script/effectmq/tree/c656ceb5f409c001c34bf106b6a4c9c0c0619f39) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 84 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 168 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 16 | The code follows the rule |
| Open | 46 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 106 | The rule does not concern this place or the installed version |
| **Total** | **168** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [julia-script__effectmq.csv](julia-script__effectmq.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 15 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 12 | For example, a function builds the configuration. |
| The rendered output cannot be read | 6 | It comes from other components or from a condition. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 3 | Another function builds it. |
| **Total** | **46** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([apps/docs/next.config.mjs:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/next.config.mjs#L1))

<details>
<summary>All 46 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [apps/docs/app/api/search/route.ts:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/api/search/route.ts#L1) | - |
| 2 | `NEXT-APP-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 3 | `NEXT-APP-001` | [apps/docs/app/page.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/page.tsx#L1) | - |
| 4 | `NEXT-CONFIG-001` | [apps/docs/next.config.mjs:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 5 | `NEXT-CONFIG-002` | [apps/docs/next.config.mjs:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/next.config.mjs#L1) | Unresolved configuration field distDir |
| 6 | `NEXT-CONFIG-003` | [apps/docs/next.config.mjs:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/next.config.mjs#L1) | Unresolved configuration field basePath |
| 7 | `NEXT-EXPORT-001` | [apps/docs/next.config.mjs:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/next.config.mjs#L1) | Unresolved configuration combination |
| 8 | `NEXT-FETCH-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [apps/docs/app/docs/layout.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [apps/docs/app/layout.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/layout.tsx#L1) | - |
| 11 | `NEXT-FETCH-001` | [apps/docs/app/page.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-GROUP-001` | [apps/docs/app/page.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/page.tsx#L1) | - |
| 13 | `NEXT-HANDLER-001` | [apps/docs/app/api/search/route.ts:4](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/api/search/route.ts#L4) | Unresolved entry GET |
| 14 | `NEXT-ISR-001` | [apps/docs/app/api/search/route.ts:4](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/api/search/route.ts#L4) | Unresolved entry GET |
| 15 | `NEXT-LAYOUT-001` | [apps/docs/app/layout.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/layout.tsx#L1) | - |
| 16 | `NEXT-LOCALE-001` | [apps/docs/next.config.mjs:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/next.config.mjs#L1) | Unresolved configuration combination |
| 17 | `NEXT-META-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 18 | `NEXT-META-001` | [apps/docs/app/docs/layout.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/docs/layout.tsx#L1) | - |
| 19 | `NEXT-META-001` | [apps/docs/app/layout.tsx:6](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/layout.tsx#L6) | - |
| 20 | `NEXT-META-001` | [apps/docs/app/page.tsx:10](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/page.tsx#L10) | - |
| 21 | `NEXT-RENDER-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:39](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L39) | Unresolved return for generateStaticParams |
| 22 | `NEXT-RSC-001` | [apps/docs/app/api/search/route.ts:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/api/search/route.ts#L1) | - |
| 23 | `NEXT-RSC-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-RSC-001` | [apps/docs/app/docs/layout.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-RSC-001` | [apps/docs/app/layout.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/layout.tsx#L1) | - |
| 26 | `NEXT-RSC-001` | [apps/docs/app/page.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-RSC-001` | [apps/docs/components/mdx.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/components/mdx.tsx#L1) | - |
| 28 | `NEXT-RSC-001` | [apps/docs/lib/layout.shared.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/lib/layout.shared.tsx#L1) | - |
| 29 | `NEXT-RSC-001` | [apps/docs/lib/source.ts:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/lib/source.ts#L1) | - |
| 30 | `NEXT-RUNTIME-002` | [apps/docs/app/api/search/route.ts:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/api/search/route.ts#L1) | Unresolved configuration field cacheComponents |
| 31 | `NEXT-RUNTIME-002` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 32 | `NEXT-RUNTIME-002` | [apps/docs/app/docs/layout.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/docs/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 33 | `NEXT-RUNTIME-002` | [apps/docs/app/layout.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 34 | `NEXT-RUNTIME-002` | [apps/docs/app/page.tsx:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/app/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 35 | `NEXT-TARGET-001` | [apps/docs/next.config.mjs:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/next.config.mjs#L1) | Unresolved configuration field target |
| 36 | `NEXT-WORKSPACE-001` | [apps/docs/next.config.mjs:1](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/apps/docs/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 37 | `REDIS-002` | [src/NodeRedisPool.ts:268](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/src/NodeRedisPool.ts#L268) | A condition decides whether redis#createClientPool runs |
| 38 | `REDIS-002` | [src/NodeRedisPool.ts:276](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/src/NodeRedisPool.ts#L276) | A condition decides whether redis#createSentinel runs |
| 39 | `REDIS-002` | [src/NodeRedisPool.ts:473](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/src/NodeRedisPool.ts#L473) | A condition decides whether redis#createSentinel runs |
| 40 | `REDIS-002` | [src/NodeRedisPool.ts:476](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/src/NodeRedisPool.ts#L476) | Cannot verify redis#createClient unstableResp3, unstableResp3Modules |
| 41 | `REDIS-003` | [src/NodeRedisPool.ts:476](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/src/NodeRedisPool.ts#L476) | Cannot verify redis#createClient RESP |
| 42 | `REDIS-005` | [src/NodeRedisPool.ts:276](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/src/NodeRedisPool.ts#L276) | A condition decides whether redis#createSentinel runs |
| 43 | `REDIS-005` | [src/NodeRedisPool.ts:473](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/src/NodeRedisPool.ts#L473) | A condition decides whether redis#createSentinel runs |
| 44 | `REDIS-006` | [src/NodeRedisPool.ts:476](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/src/NodeRedisPool.ts#L476) | Cannot verify redis#createClient RESP |
| 45 | `REDIS-007` | [src/NodeRedisPool.ts:476](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/src/NodeRedisPool.ts#L476) | Cannot verify redis#createClient emitInvalidate |
| 46 | `REDIS-008` | [src/NodeRedisPool.ts:476](https://github.com/julia-script/effectmq/blob/c656ceb5f409c001c34bf106b6a4c9c0c0619f39/src/NodeRedisPool.ts#L476) | Cannot verify redis#createClient RESP |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.1 | 0 | 4 | 36 | 63 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 43 |
| `redis` | 6.1.0 | 0 | 1 | 10 | 0 |
| `react` | 19.2.8 | 0 | 8 | 0 | 0 |
| `vitest` | 5.0.1 | 0 | 3 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **16** | **46** | **106** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 7 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 7 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 7 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 7 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 7 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 7 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 25 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 3 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 25 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 4 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 1 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 3 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 4 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 8 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 5 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 3 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 4 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-005`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/sentinel/index.ts#L929-L933) | 0 | 0 | 2 | 0 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ioredis` 5.11.1 (rules cover 6.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@changesets/cli`, `@effect/platform-node`, `@effect/vitest`, `@tailwindcss/postcss`, `@testcontainers/redis`, `@types/mdx`, `@types/node`, `@types/react`, `@types/react-dom`, `effect`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-ui`, `msgpackr`, `postcss`, `testcontainers`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/julia-script/effectmq.git
cd effectmq
git checkout c656ceb5f409c001c34bf106b6a4c9c0c0619f39
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
