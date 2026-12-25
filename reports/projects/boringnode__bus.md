# boringnode/bus

The scan reported no problems. 18 of the 43 checks stayed open.

| | |
|---|---|
| Project | [boringnode/bus](https://github.com/boringnode/bus), "A simple and lean driver-based service bus implementation" |
| Commit | [`1570eb4`](https://github.com/boringnode/bus/tree/1570eb45ddabb994d08ee93d7b63336d396932ae) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 33 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 43 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 12 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **43** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [boringnode__bus.csv](boringnode__bus.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/transports/redis.ts:95](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/src/transports/redis.ts#L95) | A condition decides whether ioredis#Redis runs |
| 2 | `IOREDIS-009` | [src/transports/redis.ts:97](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/src/transports/redis.ts#L97) | A condition decides whether ioredis#Redis runs |
| 3 | `IOREDIS-009` | [tests/drivers/redis\_transport.spec.ts:295](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/tests/drivers/redis_transport.spec.ts#L295) | Cannot verify ioredis#Redis protocol |
| 4 | `IOREDIS-010` | [src/transports/redis.ts:95](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/src/transports/redis.ts#L95) | A condition decides whether ioredis#Redis runs |
| 5 | `IOREDIS-010` | [src/transports/redis.ts:97](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/src/transports/redis.ts#L97) | A condition decides whether ioredis#Redis runs |
| 6 | `IOREDIS-010` | [tests/drivers/redis\_transport.spec.ts:295](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/tests/drivers/redis_transport.spec.ts#L295) | Cannot verify ioredis#Redis sentinels |
| 7 | `IOREDIS-011` | [src/transports/redis.ts:95](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/src/transports/redis.ts#L95) | A condition decides whether ioredis#Redis runs |
| 8 | `IOREDIS-011` | [src/transports/redis.ts:97](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/src/transports/redis.ts#L97) | A condition decides whether ioredis#Redis runs |
| 9 | `IOREDIS-011` | [tests/drivers/redis\_transport.spec.ts:295](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/tests/drivers/redis_transport.spec.ts#L295) | Cannot verify ioredis#Redis name |
| 10 | `IOREDIS-016` | [src/transports/redis.ts:95](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/src/transports/redis.ts#L95) | A condition decides whether ioredis#Redis runs |
| 11 | `IOREDIS-016` | [src/transports/redis.ts:97](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/src/transports/redis.ts#L97) | A condition decides whether ioredis#Redis runs |
| 12 | `IOREDIS-016` | [tests/drivers/redis\_transport.spec.ts:295](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/tests/drivers/redis_transport.spec.ts#L295) | Cannot verify ioredis#Redis retryStrategy |
| 13 | `IOREDIS-017` | [src/transports/redis.ts:95](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/src/transports/redis.ts#L95) | A condition decides whether ioredis#Redis runs |
| 14 | `IOREDIS-017` | [src/transports/redis.ts:97](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/src/transports/redis.ts#L97) | A condition decides whether ioredis#Redis runs |
| 15 | `IOREDIS-017` | [tests/drivers/redis\_transport.spec.ts:295](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/tests/drivers/redis_transport.spec.ts#L295) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 16 | `IOREDIS-019` | [src/transports/redis.ts:95](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/src/transports/redis.ts#L95) | A condition decides whether ioredis#Redis runs |
| 17 | `IOREDIS-019` | [src/transports/redis.ts:97](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/src/transports/redis.ts#L97) | A condition decides whether ioredis#Redis runs |
| 18 | `IOREDIS-019` | [tests/drivers/redis\_transport.spec.ts:295](https://github.com/boringnode/bus/blob/1570eb45ddabb994d08ee93d7b63336d396932ae/tests/drivers/redis_transport.spec.ts#L295) | Cannot verify ioredis#Redis himportFieldsets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 12 | 18 | 13 |
| **Total** | | **0** | **12** | **18** | **13** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-001`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L1480-L1482) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-005`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L196-L204) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 3 | 3 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 3 | 3 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 3 | 3 |
| [`IOREDIS-013`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L187-L197) | 0 | 0 | 0 | 1 |
| [`IOREDIS-014`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L208-L225) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 3 | 3 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 3 | 3 | 0 |
| [`IOREDIS-018`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/ClusterOptions.ts#L212-L225) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 3 | 3 | 0 |
| [`IOREDIS-021`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L164-L166) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@adonisjs/eslint-config`, `@adonisjs/prettier-config`, `@adonisjs/tsconfig`, `@japa/assert`, `@japa/expect-type`, `@japa/runner`, `@paralleldrive/cuid2`, `@poppinss/ts-exec`, `@poppinss/utils`, `@swc/core`, `@testcontainers/hivemq`, `@testcontainers/redis`, `@types/node`, `@types/object-hash`, `c8`, `del-cli`, `eslint`, `mqtt`, `object-hash`, `prettier`, `release-it`, `testcontainers`, `tsup`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/boringnode/bus.git
cd bus
git checkout 1570eb45ddabb994d08ee93d7b63336d396932ae
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
