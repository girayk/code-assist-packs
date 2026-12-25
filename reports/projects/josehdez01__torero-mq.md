# josehdez01/torero-mq

The scan reported no problems. 9 of the 78 checks stayed open.

| | |
|---|---|
| Project | [josehdez01/torero-mq](https://github.com/josehdez01/torero-mq), "Type-safe BullMQ queues you can tame." |
| Commit | [`1a6260d`](https://github.com/josehdez01/torero-mq/tree/1a6260d6d2caa8b7b1d763951cfc442e27cd529d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 23 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 78 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 68 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **78** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [josehdez01__torero-mq.csv](josehdez01__torero-mq.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [src/client.ts:185](https://github.com/josehdez01/torero-mq/blob/1a6260d6d2caa8b7b1d763951cfc442e27cd529d/src/client.ts#L185) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-003` | [src/worker.ts:130](https://github.com/josehdez01/torero-mq/blob/1a6260d6d2caa8b7b1d763951cfc442e27cd529d/src/worker.ts#L130) | Unresolved argument of bullmq#Worker |
| 3 | `BULLMQ-003` | [tests/integration/observability.test.ts:64](https://github.com/josehdez01/torero-mq/blob/1a6260d6d2caa8b7b1d763951cfc442e27cd529d/tests/integration/observability.test.ts#L64) | Unresolved argument of bullmq#Worker |
| 4 | `BULLMQ-004` | [src/events.ts:28](https://github.com/josehdez01/torero-mq/blob/1a6260d6d2caa8b7b1d763951cfc442e27cd529d/src/events.ts#L28) | Unresolved argument of bullmq#QueueEvents |
| 5 | `IOREDIS-009` | [tests/integration/lifecycle.test.ts:93](https://github.com/josehdez01/torero-mq/blob/1a6260d6d2caa8b7b1d763951cfc442e27cd529d/tests/integration/lifecycle.test.ts#L93) | Cannot verify ioredis#Redis protocol |
| 6 | `IOREDIS-010` | [tests/integration/lifecycle.test.ts:93](https://github.com/josehdez01/torero-mq/blob/1a6260d6d2caa8b7b1d763951cfc442e27cd529d/tests/integration/lifecycle.test.ts#L93) | Cannot verify ioredis#Redis sentinels |
| 7 | `IOREDIS-016` | [tests/integration/lifecycle.test.ts:93](https://github.com/josehdez01/torero-mq/blob/1a6260d6d2caa8b7b1d763951cfc442e27cd529d/tests/integration/lifecycle.test.ts#L93) | Cannot verify ioredis#Redis retryStrategy |
| 8 | `IOREDIS-017` | [tests/integration/lifecycle.test.ts:93](https://github.com/josehdez01/torero-mq/blob/1a6260d6d2caa8b7b1d763951cfc442e27cd529d/tests/integration/lifecycle.test.ts#L93) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 9 | `IOREDIS-019` | [tests/integration/lifecycle.test.ts:93](https://github.com/josehdez01/torero-mq/blob/1a6260d6d2caa8b7b1d763951cfc442e27cd529d/tests/integration/lifecycle.test.ts#L93) | Cannot verify ioredis#Redis himportFieldsets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 54 | 0 | 0 |
| `vitest` | 5.0.5 | 0 | 12 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 5 | 1 |
| `bullmq` | 6.3.17 | 0 | 1 | 4 | 0 |
| **Total** | | **0** | **68** | **9** | **1** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 2 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 3 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 6 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 11 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 43 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/cli`, `@standard-schema/spec`, `@types/node`, `@vitest/coverage-v8`, `oxlint`, `prettier`, `superjson`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/josehdez01/torero-mq.git
cd torero-mq
git checkout 1a6260d6d2caa8b7b1d763951cfc442e27cd529d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
