# adrew201/geeks

The scan reported no problems. 20 of the 309 checks stayed open.

| | |
|---|---|
| Project | [adrew201/geeks](https://github.com/adrew201/geeks) |
| Commit | [`f1a4339`](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 211 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 309 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 275 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **309** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [adrew201__geeks.csv](adrew201__geeks.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [src/app.ts:18](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/app.ts#L18) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [src/lib/errors.test.ts:16](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/lib/errors.test.ts#L16) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [src/lib/errors.test.ts:40](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/lib/errors.test.ts#L40) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [src/plugins/webhooks/webhooks.test.ts:123](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/plugins/webhooks/webhooks.test.ts#L123) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-016` | [src/app.ts:18](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/app.ts#L18) | Cannot verify fastify#default bodyLimit |
| 6 | `FASTIFY-016` | [src/lib/errors.test.ts:16](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/lib/errors.test.ts#L16) | Cannot verify fastify#default bodyLimit |
| 7 | `FASTIFY-016` | [src/lib/errors.test.ts:40](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/lib/errors.test.ts#L40) | Cannot verify fastify#default bodyLimit |
| 8 | `FASTIFY-016` | [src/plugins/webhooks/webhooks.test.ts:123](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/plugins/webhooks/webhooks.test.ts#L123) | Cannot verify fastify#default bodyLimit |
| 9 | `FASTIFY-021` | [src/app.ts:18](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/app.ts#L18) | Cannot verify fastify#default schema.body |
| 10 | `FASTIFY-021` | [src/lib/errors.test.ts:16](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/lib/errors.test.ts#L16) | Cannot verify fastify#default schema.body |
| 11 | `FASTIFY-021` | [src/lib/errors.test.ts:40](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/lib/errors.test.ts#L40) | Cannot verify fastify#default schema.body |
| 12 | `IOREDIS-009` | [src/lib/queues.ts:5](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/lib/queues.ts#L5) | Cannot verify ioredis#Redis protocol |
| 13 | `IOREDIS-010` | [src/lib/queues.ts:5](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/lib/queues.ts#L5) | Cannot verify ioredis#Redis sentinels |
| 14 | `IOREDIS-016` | [src/lib/queues.ts:5](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/lib/queues.ts#L5) | Cannot verify ioredis#Redis retryStrategy |
| 15 | `IOREDIS-017` | [src/lib/queues.ts:5](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/lib/queues.ts#L5) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 16 | `IOREDIS-019` | [src/lib/queues.ts:5](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/lib/queues.ts#L5) | Cannot verify ioredis#Redis himportFieldsets |
| 17 | `PRISMA-001` | [src/lib/ranking/index.ts:78](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/lib/ranking/index.ts#L78) | A condition decides whether @prisma/client#PrismaClient runs |
| 18 | `PRISMA-001` | [src/plugins/clips/service.ts:196](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/src/plugins/clips/service.ts#L196) | A condition decides whether @prisma/client#PrismaClient runs |
| 19 | `REACT-ROUTER-010` | [web/src/main.tsx:18](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/web/src/main.tsx#L18) | Cannot verify react-router#RouterProvider router |
| 20 | `VITE-007` | [web/vite.config.ts:10](https://github.com/adrew201/geeks/blob/f1a4339bf7a2f7c5861024fe07d43db5115c1971/web/vite.config.ts#L10) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 161 | 0 | 0 |
| `vitest` | 5.1.0 | 0 | 43 | 0 | 0 |
| `fastify` | 5.12.8 | 0 | 14 | 11 | 8 |
| `bullmq` | 6.7.2 | 0 | 28 | 0 | 4 |
| `@prisma/client` | 7.10.1 | 0 | 13 | 2 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 6 | 0 | 1 |
| `ioredis` | 6.0.0 | 0 | 0 | 5 | 1 |
| `react-router` | 8.5.1 | 0 | 4 | 1 | 0 |
| `vite` | 8.3.7 | 0 | 2 | 1 | 0 |
| `@anthropic-ai/sdk` | 1.7.0 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **275** | **20** | **14** |

<details>
<summary>Results by rule (59 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 1 | 0 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 4 | 0 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 4 | 0 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 4 | 0 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 4 | 0 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 4 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 4 | 0 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 4 | 0 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 4 | 0 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 2 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 12 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 4 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 4 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 4 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 4 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 3 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 6 | 2 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 38 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 27 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 88 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 12 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 13 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 18 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fastify/cors`, `@fastify/jwt`, `@fontsource/plus-jakarta-sans`, `@fontsource/space-grotesk`, `@prisma/adapter-pg`, `@tailwindcss/vite`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `ag-charts-community`, `ag-charts-react`, `ag-grid-community`, `ag-grid-react`, `clsx`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `lucide-react`, `prisma`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/adrew201/geeks.git
cd geeks
git checkout f1a4339bf7a2f7c5861024fe07d43db5115c1971
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
