# MohdAnas007/BatchProcessing

The scan reported no problems. 26 of the 166 checks stayed open.

| | |
|---|---|
| Project | [MohdAnas007/BatchProcessing](https://github.com/MohdAnas007/BatchProcessing) |
| Commit | [`15e92e9`](https://github.com/MohdAnas007/BatchProcessing/tree/15e92e989fa449a6e0627e39c72a536a6fb09f1f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 24 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 166 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 56 | The code follows the rule |
| Open | 26 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 84 | The rule does not concern this place or the installed version |
| **Total** | **166** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MohdAnas007__BatchProcessing.csv](MohdAnas007__BatchProcessing.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 3 | Another function builds it. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **26** | |

<details>
<summary>All 26 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [lib/Queue/redis.ts:5](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/lib/Queue/redis.ts#L5) | Cannot verify ioredis#default protocol |
| 2 | `IOREDIS-009` | [pubsub/publisher.ts:6](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/pubsub/publisher.ts#L6) | Cannot verify ioredis#default protocol |
| 3 | `IOREDIS-009` | [pubsub/subscriber.ts:5](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/pubsub/subscriber.ts#L5) | Cannot verify ioredis#default protocol |
| 4 | `IOREDIS-010` | [lib/Queue/redis.ts:5](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/lib/Queue/redis.ts#L5) | Cannot verify ioredis#default sentinels |
| 5 | `IOREDIS-010` | [pubsub/publisher.ts:6](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/pubsub/publisher.ts#L6) | Cannot verify ioredis#default sentinels |
| 6 | `IOREDIS-010` | [pubsub/subscriber.ts:5](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/pubsub/subscriber.ts#L5) | Cannot verify ioredis#default sentinels |
| 7 | `IOREDIS-011` | [pubsub/publisher.ts:6](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/pubsub/publisher.ts#L6) | Cannot verify ioredis#default name |
| 8 | `IOREDIS-011` | [pubsub/subscriber.ts:5](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/pubsub/subscriber.ts#L5) | Cannot verify ioredis#default name |
| 9 | `IOREDIS-016` | [lib/Queue/redis.ts:5](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/lib/Queue/redis.ts#L5) | Cannot verify ioredis#default retryStrategy |
| 10 | `IOREDIS-016` | [pubsub/publisher.ts:6](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/pubsub/publisher.ts#L6) | Cannot verify ioredis#default retryStrategy |
| 11 | `IOREDIS-016` | [pubsub/subscriber.ts:5](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/pubsub/subscriber.ts#L5) | Cannot verify ioredis#default retryStrategy |
| 12 | `IOREDIS-017` | [lib/Queue/redis.ts:5](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/lib/Queue/redis.ts#L5) | Cannot verify ioredis#default maxRetriesPerRequest |
| 13 | `IOREDIS-017` | [pubsub/publisher.ts:6](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/pubsub/publisher.ts#L6) | Cannot verify ioredis#default maxRetriesPerRequest |
| 14 | `IOREDIS-017` | [pubsub/subscriber.ts:5](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/pubsub/subscriber.ts#L5) | Cannot verify ioredis#default maxRetriesPerRequest |
| 15 | `IOREDIS-019` | [lib/Queue/redis.ts:5](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/lib/Queue/redis.ts#L5) | Cannot verify ioredis#default himportFieldsets |
| 16 | `IOREDIS-019` | [pubsub/publisher.ts:6](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/pubsub/publisher.ts#L6) | Cannot verify ioredis#default himportFieldsets |
| 17 | `IOREDIS-019` | [pubsub/subscriber.ts:5](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/pubsub/subscriber.ts#L5) | Cannot verify ioredis#default himportFieldsets |
| 18 | `NEXT-HANDLER-001` | [app/api/retry/route.tsx:7](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/app/api/retry/route.tsx#L7) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [app/api/url/route.tsx:8](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/app/api/url/route.tsx#L8) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [app/api/url/route.tsx:47](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/app/api/url/route.tsx#L47) | Unresolved result flow for GET |
| 21 | `NEXT-ISR-001` | [app/api/retry/route.tsx:7](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/app/api/retry/route.tsx#L7) | Unsupported invocation path |
| 22 | `NEXT-ISR-001` | [app/api/url/route.tsx:8](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/app/api/url/route.tsx#L8) | Unsupported invocation path |
| 23 | `NEXT-ISR-001` | [app/api/url/route.tsx:47](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/app/api/url/route.tsx#L47) | Unresolved invocation target |
| 24 | `SEQUELIZE-005` | [db/sequelize.ts:11](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/db/sequelize.ts#L11) | A condition decides whether sequelize#Sequelize runs |
| 25 | `SEQUELIZE-009` | [db/sequelize.ts:11](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/db/sequelize.ts#L11) | A condition decides whether sequelize#Sequelize runs |
| 26 | `SEQUELIZE-010` | [db/sequelize.ts:11](https://github.com/MohdAnas007/BatchProcessing/blob/15e92e989fa449a6e0627e39c72a536a6fb09f1f/db/sequelize.ts#L11) | A condition decides whether sequelize#Sequelize runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.5 | 0 | 29 | 6 | 76 |
| `bullmq` | 6.3.7 | 0 | 19 | 0 | 3 |
| `ioredis` | 6.0.0 | 0 | 0 | 17 | 1 |
| `axios` | 1.20.0 | 0 | 4 | 0 | 4 |
| `react` | 19.2.8 | 0 | 4 | 0 | 0 |
| `sequelize` | 6.37.8 | 0 | 0 | 3 | 0 |
| `pg` | 8.23.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **56** | **26** | **84** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 2 | 0 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 2 | 0 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 3 | 0 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 3 | 0 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 3 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 3 | 0 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 3 | 0 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 3 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 3 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 3 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 3 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 3 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 3 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 26 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 4 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 26 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 3 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 3 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 3 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 14 | 0 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 5 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg`, `react-dom`, `socket.io`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `crypto`, `dotenv`, `eslint`, `eslint-config-next`, `lucide-react`, `pg-hstore`, `socket.io-client`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MohdAnas007/BatchProcessing.git
cd BatchProcessing
git checkout 15e92e989fa449a6e0627e39c72a536a6fb09f1f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
