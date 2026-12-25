# avifenesh/glide-mq

The scan reported no problems. 46 of the 903 checks stayed open.

| | |
|---|---|
| Project | [avifenesh/glide-mq](https://github.com/avifenesh/glide-mq), "High-performance message queue for Node.js with AI-native primitives - built on Valkey/Redis with Rust NAPI bindings" |
| Commit | [`d473b52`](https://github.com/avifenesh/glide-mq/tree/d473b528cadcb0ab628c79243b58c57b57a2ffb6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 243 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 903 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 16 | The code follows the rule |
| Open | 46 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 841 | The rule does not concern this place or the installed version |
| **Total** | **903** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [avifenesh__glide-mq.csv](avifenesh__glide-mq.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 46 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **46** | |

<details>
<summary>All 46 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [benchmarks/ci-friendly.ts:102](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/ci-friendly.ts#L102) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-002` | [benchmarks/elasticache-head-to-head.ts:175](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/elasticache-head-to-head.ts#L175) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-003` | [benchmarks/ci-friendly.ts:105](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/ci-friendly.ts#L105) | Unresolved argument of bullmq#Worker |
| 4 | `BULLMQ-003` | [benchmarks/elasticache-head-to-head.ts:193](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/elasticache-head-to-head.ts#L193) | Unresolved argument of bullmq#Worker |
| 5 | `BULLMQ-005` | [benchmarks/elasticache-head-to-head.ts:182](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/elasticache-head-to-head.ts#L182) | Cannot verify bullmq#Queue debounce |
| 6 | `BULLMQ-005` | [benchmarks/latency.ts:69](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/latency.ts#L69) | Cannot verify bullmq#Queue debounce |
| 7 | `BULLMQ-005` | [benchmarks/latency.ts:180](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/latency.ts#L180) | Cannot verify bullmq#Queue debounce |
| 8 | `BULLMQ-005` | [benchmarks/memory.ts:74](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/memory.ts#L74) | Cannot verify bullmq#Queue debounce |
| 9 | `BULLMQ-005` | [benchmarks/profile-bull-c10.ts:18](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/profile-bull-c10.ts#L18) | Cannot verify bullmq#Queue debounce |
| 10 | `BULLMQ-005` | [benchmarks/throughput.ts:54](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/throughput.ts#L54) | Cannot verify bullmq#Queue debounce |
| 11 | `BULLMQ-005` | [benchmarks/throughput.ts:127](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/throughput.ts#L127) | Cannot verify bullmq#Queue debounce |
| 12 | `BULLMQ-006` | [benchmarks/elasticache-head-to-head.ts:182](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/elasticache-head-to-head.ts#L182) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 13 | `BULLMQ-006` | [benchmarks/latency.ts:69](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/latency.ts#L69) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 14 | `BULLMQ-006` | [benchmarks/latency.ts:180](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/latency.ts#L180) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 15 | `BULLMQ-006` | [benchmarks/memory.ts:74](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/memory.ts#L74) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 16 | `BULLMQ-006` | [benchmarks/profile-bull-c10.ts:18](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/profile-bull-c10.ts#L18) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 17 | `BULLMQ-006` | [benchmarks/throughput.ts:54](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/throughput.ts#L54) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 18 | `BULLMQ-006` | [benchmarks/throughput.ts:127](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/throughput.ts#L127) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 19 | `BULLMQ-007` | [benchmarks/elasticache-head-to-head.ts:182](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/elasticache-head-to-head.ts#L182) | Cannot verify bullmq#Queue priority |
| 20 | `BULLMQ-007` | [benchmarks/latency.ts:69](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/latency.ts#L69) | Cannot verify bullmq#Queue priority |
| 21 | `BULLMQ-007` | [benchmarks/latency.ts:180](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/latency.ts#L180) | Cannot verify bullmq#Queue priority |
| 22 | `BULLMQ-007` | [benchmarks/memory.ts:74](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/memory.ts#L74) | Cannot verify bullmq#Queue priority |
| 23 | `BULLMQ-007` | [benchmarks/profile-bull-c10.ts:18](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/profile-bull-c10.ts#L18) | Cannot verify bullmq#Queue priority |
| 24 | `BULLMQ-007` | [benchmarks/throughput.ts:54](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/throughput.ts#L54) | Cannot verify bullmq#Queue priority |
| 25 | `BULLMQ-007` | [benchmarks/throughput.ts:127](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/throughput.ts#L127) | Cannot verify bullmq#Queue priority |
| 26 | `BULLMQ-008` | [benchmarks/elasticache-head-to-head.ts:182](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/elasticache-head-to-head.ts#L182) | Cannot verify bullmq#Queue repeat |
| 27 | `BULLMQ-008` | [benchmarks/latency.ts:69](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/latency.ts#L69) | Cannot verify bullmq#Queue repeat |
| 28 | `BULLMQ-008` | [benchmarks/latency.ts:180](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/latency.ts#L180) | Cannot verify bullmq#Queue repeat |
| 29 | `BULLMQ-008` | [benchmarks/memory.ts:74](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/memory.ts#L74) | Cannot verify bullmq#Queue repeat |
| 30 | `BULLMQ-008` | [benchmarks/profile-bull-c10.ts:18](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/profile-bull-c10.ts#L18) | Cannot verify bullmq#Queue repeat |
| 31 | `BULLMQ-008` | [benchmarks/throughput.ts:54](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/throughput.ts#L54) | Cannot verify bullmq#Queue repeat |
| 32 | `BULLMQ-008` | [benchmarks/throughput.ts:127](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/throughput.ts#L127) | Cannot verify bullmq#Queue repeat |
| 33 | `BULLMQ-016` | [benchmarks/elasticache-head-to-head.ts:182](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/elasticache-head-to-head.ts#L182) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 34 | `BULLMQ-016` | [benchmarks/latency.ts:69](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/latency.ts#L69) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 35 | `BULLMQ-016` | [benchmarks/latency.ts:180](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/latency.ts#L180) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 36 | `BULLMQ-016` | [benchmarks/memory.ts:74](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/memory.ts#L74) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 37 | `BULLMQ-016` | [benchmarks/profile-bull-c10.ts:18](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/profile-bull-c10.ts#L18) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 38 | `BULLMQ-016` | [benchmarks/throughput.ts:54](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/throughput.ts#L54) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 39 | `BULLMQ-016` | [benchmarks/throughput.ts:127](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/throughput.ts#L127) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 40 | `BULLMQ-017` | [benchmarks/elasticache-head-to-head.ts:182](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/elasticache-head-to-head.ts#L182) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 41 | `BULLMQ-017` | [benchmarks/latency.ts:69](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/latency.ts#L69) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 42 | `BULLMQ-017` | [benchmarks/latency.ts:180](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/latency.ts#L180) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 43 | `BULLMQ-017` | [benchmarks/memory.ts:74](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/memory.ts#L74) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 44 | `BULLMQ-017` | [benchmarks/profile-bull-c10.ts:18](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/profile-bull-c10.ts#L18) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 45 | `BULLMQ-017` | [benchmarks/throughput.ts:54](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/throughput.ts#L54) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 46 | `BULLMQ-017` | [benchmarks/throughput.ts:127](https://github.com/avifenesh/glide-mq/blob/d473b528cadcb0ab628c79243b58c57b57a2ffb6/benchmarks/throughput.ts#L127) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.12 | 0 | 0 | 0 | 804 |
| `bullmq` | 6.9.1 | 0 | 12 | 46 | 0 |
| `ioredis` | 5.10.1 | 0 | 0 | 0 | 35 |
| `express` | 5.2.1 | 0 | 4 | 0 | 1 |
| `ai` | 6.0.300 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **16** | **46** | **841** |

<details>
<summary>Results by rule (26 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 0 | 0 | 1 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 6 | 2 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 5 | 2 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 7 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 7 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 7 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 7 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 7 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 7 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`IOREDIS-002`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155) | 0 | 0 | 0 | 4 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 5 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 5 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 5 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 5 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 5 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 5 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 31 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 726 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 19 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 27 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 6.0.300 (rules cover 7.x), `ioredis` 5.10.1 (rules cover 6.x), `vitest` 4.1.12 (rules cover 5.x).
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/openai`, `@glidemq/speedkey`, `@langchain/core`, `@langchain/openai`, `@types/express`, `@types/node`, `@typescript/native`, `@vitest/coverage-v8`, `cron-parser`, `eslint`, `eslint-config-prettier`, `langchain`, `prettier`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/avifenesh/glide-mq.git
cd glide-mq
git checkout d473b528cadcb0ab628c79243b58c57b57a2ffb6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
