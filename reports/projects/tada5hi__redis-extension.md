# tada5hi/redis-extension

The scan reported no problems. 18 of the 38 checks stayed open.

| | |
|---|---|
| Project | [tada5hi/redis-extension](https://github.com/tada5hi/redis-extension), "Key watchers, typed values, scoreboards and key paths for ioredis clients and clusters." |
| Commit | [`a269e31`](https://github.com/tada5hi/redis-extension/tree/a269e31dbc09dad77d98976dfaadf92382ed249e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 36 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 38 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 20 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **38** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [tada5hi__redis-extension.csv](tada5hi__redis-extension.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-001` | [src/driver/cluster.ts:12](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/cluster.ts#L12) | Unresolved argument of ioredis#Cluster |
| 2 | `IOREDIS-005` | [src/driver/cluster.ts:12](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/cluster.ts#L12) | Cannot verify ioredis#Cluster subscriberNodeRole |
| 3 | `IOREDIS-009` | [src/driver/client.ts:28](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/client.ts#L28) | A condition decides whether ioredis#Redis runs |
| 4 | `IOREDIS-009` | [src/driver/client.ts:31](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/client.ts#L31) | Cannot verify ioredis#Redis protocol |
| 5 | `IOREDIS-010` | [src/driver/client.ts:28](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/client.ts#L28) | A condition decides whether ioredis#Redis runs |
| 6 | `IOREDIS-010` | [src/driver/client.ts:31](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/client.ts#L31) | Cannot verify ioredis#Redis sentinels |
| 7 | `IOREDIS-011` | [src/driver/client.ts:28](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/client.ts#L28) | A condition decides whether ioredis#Redis runs |
| 8 | `IOREDIS-011` | [src/driver/client.ts:31](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/client.ts#L31) | Cannot verify ioredis#Redis name |
| 9 | `IOREDIS-013` | [src/driver/cluster.ts:12](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/cluster.ts#L12) | Cannot verify ioredis#Cluster scaleReads |
| 10 | `IOREDIS-014` | [src/driver/cluster.ts:12](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/cluster.ts#L12) | Cannot verify ioredis#Cluster shardedSubscriberHealthCheckInterval |
| 11 | `IOREDIS-016` | [src/driver/client.ts:28](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/client.ts#L28) | A condition decides whether ioredis#Redis runs |
| 12 | `IOREDIS-016` | [src/driver/client.ts:31](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/client.ts#L31) | Cannot verify ioredis#Redis retryStrategy |
| 13 | `IOREDIS-017` | [src/driver/client.ts:28](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/client.ts#L28) | A condition decides whether ioredis#Redis runs |
| 14 | `IOREDIS-017` | [src/driver/client.ts:31](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/client.ts#L31) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 15 | `IOREDIS-018` | [src/driver/cluster.ts:12](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/cluster.ts#L12) | Cannot verify ioredis#Cluster redisOptions.retryStrategy, redisOptions.enableOfflineQueue, redisOptions.readOnly, redisOptions.maintNotifications, redisOptions. |
| 16 | `IOREDIS-019` | [src/driver/client.ts:28](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/client.ts#L28) | A condition decides whether ioredis#Redis runs |
| 17 | `IOREDIS-019` | [src/driver/client.ts:31](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/client.ts#L31) | Cannot verify ioredis#Redis himportFieldsets |
| 18 | `IOREDIS-021` | [src/driver/cluster.ts:12](https://github.com/tada5hi/redis-extension/blob/a269e31dbc09dad77d98976dfaadf92382ed249e/src/driver/cluster.ts#L12) | Cannot verify ioredis#Cluster himportFieldsets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 13 | 18 | 0 |
| `vitest` | 5.1.0 | 0 | 7 | 0 | 0 |
| **Total** | | **0** | **20** | **18** | **0** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-001`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L1480-L1482) | 0 | 0 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-005`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L196-L204) | 0 | 0 | 1 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 12 | 0 | 0 |
| [`IOREDIS-013`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L187-L197) | 0 | 0 | 1 | 0 |
| [`IOREDIS-014`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L208-L225) | 0 | 0 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-018`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/ClusterOptions.ts#L212-L225) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`IOREDIS-021`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L164-L166) | 0 | 0 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 6 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tada5hi/commitlint-config`, `@tada5hi/eslint-config`, `@tada5hi/tsconfig`, `@types/node`, `@vitest/coverage-v8`, `cross-env`, `eslint`, `husky`, `monoship`, `testcontainers`, `tsdown`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/tada5hi/redis-extension.git
cd redis-extension
git checkout a269e31dbc09dad77d98976dfaadf92382ed249e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
