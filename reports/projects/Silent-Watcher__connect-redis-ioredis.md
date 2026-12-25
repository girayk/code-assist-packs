# Silent-Watcher/connect-redis-ioredis

The scan reported no problems. 24 of the 52 checks stayed open.

| | |
|---|---|
| Project | [Silent-Watcher/connect-redis-ioredis](https://github.com/Silent-Watcher/connect-redis-ioredis), "Use an existing ioredis connection with connect-redis' RedisStore." |
| Commit | [`e5356e6`](https://github.com/Silent-Watcher/connect-redis-ioredis/tree/e5356e6252920235eecf09f75d0e25d8da3bdafb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 52 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 18 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10 | The rule does not concern this place or the installed version |
| **Total** | **52** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Silent-Watcher__connect-redis-ioredis.csv](Silent-Watcher__connect-redis-ioredis.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [examples/express-session.ts:19](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/examples/express-session.ts#L19) | Cannot verify ioredis#Redis protocol |
| 2 | `IOREDIS-009` | [tests/integration.test.ts:18](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L18) | Cannot verify ioredis#Redis protocol |
| 3 | `IOREDIS-009` | [tests/integration.test.ts:258](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L258) | Cannot verify ioredis#Redis protocol |
| 4 | `IOREDIS-009` | [tests/integration.test.ts:270](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L270) | Cannot verify ioredis#Redis protocol |
| 5 | `IOREDIS-010` | [examples/express-session.ts:19](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/examples/express-session.ts#L19) | Cannot verify ioredis#Redis sentinels |
| 6 | `IOREDIS-010` | [tests/integration.test.ts:18](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L18) | Cannot verify ioredis#Redis sentinels |
| 7 | `IOREDIS-010` | [tests/integration.test.ts:258](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L258) | Cannot verify ioredis#Redis sentinels |
| 8 | `IOREDIS-010` | [tests/integration.test.ts:270](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L270) | Cannot verify ioredis#Redis sentinels |
| 9 | `IOREDIS-011` | [examples/express-session.ts:19](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/examples/express-session.ts#L19) | Cannot verify ioredis#Redis name |
| 10 | `IOREDIS-011` | [tests/integration.test.ts:18](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L18) | Cannot verify ioredis#Redis name |
| 11 | `IOREDIS-011` | [tests/integration.test.ts:258](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L258) | Cannot verify ioredis#Redis name |
| 12 | `IOREDIS-011` | [tests/integration.test.ts:270](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L270) | Cannot verify ioredis#Redis name |
| 13 | `IOREDIS-016` | [examples/express-session.ts:19](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/examples/express-session.ts#L19) | Cannot verify ioredis#Redis retryStrategy |
| 14 | `IOREDIS-016` | [tests/integration.test.ts:18](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L18) | Cannot verify ioredis#Redis retryStrategy |
| 15 | `IOREDIS-016` | [tests/integration.test.ts:258](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L258) | Cannot verify ioredis#Redis retryStrategy |
| 16 | `IOREDIS-016` | [tests/integration.test.ts:270](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L270) | Cannot verify ioredis#Redis retryStrategy |
| 17 | `IOREDIS-017` | [examples/express-session.ts:19](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/examples/express-session.ts#L19) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 18 | `IOREDIS-017` | [tests/integration.test.ts:18](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L18) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 19 | `IOREDIS-017` | [tests/integration.test.ts:258](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L258) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 20 | `IOREDIS-017` | [tests/integration.test.ts:270](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L270) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 21 | `IOREDIS-019` | [examples/express-session.ts:19](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/examples/express-session.ts#L19) | Cannot verify ioredis#Redis himportFieldsets |
| 22 | `IOREDIS-019` | [tests/integration.test.ts:18](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L18) | Cannot verify ioredis#Redis himportFieldsets |
| 23 | `IOREDIS-019` | [tests/integration.test.ts:258](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L258) | Cannot verify ioredis#Redis himportFieldsets |
| 24 | `IOREDIS-019` | [tests/integration.test.ts:270](https://github.com/Silent-Watcher/connect-redis-ioredis/blob/e5356e6252920235eecf09f75d0e25d8da3bdafb/tests/integration.test.ts#L270) | Cannot verify ioredis#Redis himportFieldsets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 13 | 24 | 10 |
| `vitest` | 5.0.3 | 0 | 5 | 0 | 0 |
| **Total** | | **0** | **18** | **24** | **10** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-001`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L1480-L1482) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-005`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L196-L204) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 4 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 4 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 4 | 2 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 4 |
| [`IOREDIS-013`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L187-L197) | 0 | 1 | 0 | 0 |
| [`IOREDIS-014`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L208-L225) | 0 | 1 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 2 | 4 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 2 | 4 | 0 |
| [`IOREDIS-018`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/ClusterOptions.ts#L212-L225) | 0 | 1 | 0 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 2 | 4 | 0 |
| [`IOREDIS-021`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L164-L166) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 3 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Silent-Watcher/connect-redis-ioredis.git
cd connect-redis-ioredis
git checkout e5356e6252920235eecf09f75d0e25d8da3bdafb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
