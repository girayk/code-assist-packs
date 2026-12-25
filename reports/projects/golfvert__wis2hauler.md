# golfvert/wis2hauler

The scan reported no problems. 14 of the 25 checks stayed open.

| | |
|---|---|
| Project | [golfvert/wis2hauler](https://github.com/golfvert/wis2hauler) |
| Commit | [`b3d5197`](https://github.com/golfvert/wis2hauler/tree/b3d519714c8112981aa0dcfa1fe7f8a103eb06da) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 163 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 25 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 8 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **25** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [golfvert__wis2hauler.csv](golfvert__wis2hauler.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **14** | |

<details>
<summary>All 14 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-001` | [src/redis/ioredis-store.ts:83](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/redis/ioredis-store.ts#L83) | A condition decides whether ioredis#Cluster runs |
| 2 | `IOREDIS-001` | [src/reporter/expiry.ts:29](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/reporter/expiry.ts#L29) | Unresolved argument of ioredis#Cluster |
| 3 | `IOREDIS-005` | [src/redis/ioredis-store.ts:83](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/redis/ioredis-store.ts#L83) | A condition decides whether ioredis#Cluster runs |
| 4 | `IOREDIS-009` | [src/redis/ioredis-store.ts:94](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/redis/ioredis-store.ts#L94) | Cannot verify ioredis#default protocol |
| 5 | `IOREDIS-010` | [src/redis/ioredis-store.ts:94](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/redis/ioredis-store.ts#L94) | Cannot verify ioredis#default sentinels |
| 6 | `IOREDIS-011` | [src/redis/ioredis-store.ts:94](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/redis/ioredis-store.ts#L94) | Cannot verify ioredis#default name |
| 7 | `IOREDIS-013` | [src/redis/ioredis-store.ts:83](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/redis/ioredis-store.ts#L83) | A condition decides whether ioredis#Cluster runs |
| 8 | `IOREDIS-014` | [src/redis/ioredis-store.ts:83](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/redis/ioredis-store.ts#L83) | A condition decides whether ioredis#Cluster runs |
| 9 | `IOREDIS-016` | [src/redis/ioredis-store.ts:94](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/redis/ioredis-store.ts#L94) | Cannot verify ioredis#default retryStrategy |
| 10 | `IOREDIS-017` | [src/redis/ioredis-store.ts:94](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/redis/ioredis-store.ts#L94) | Cannot verify ioredis#default maxRetriesPerRequest |
| 11 | `IOREDIS-018` | [src/redis/ioredis-store.ts:83](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/redis/ioredis-store.ts#L83) | A condition decides whether ioredis#Cluster runs |
| 12 | `IOREDIS-018` | [src/reporter/expiry.ts:29](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/reporter/expiry.ts#L29) | Cannot verify ioredis#Cluster redisOptions.retryStrategy, redisOptions.enableOfflineQueue, redisOptions.readOnly, redisOptions.maintNotifications, redisOptions. |
| 13 | `IOREDIS-019` | [src/redis/ioredis-store.ts:94](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/redis/ioredis-store.ts#L94) | Cannot verify ioredis#default himportFieldsets |
| 14 | `IOREDIS-021` | [src/redis/ioredis-store.ts:83](https://github.com/golfvert/wis2hauler/blob/b3d519714c8112981aa0dcfa1fe7f8a103eb06da/src/redis/ioredis-store.ts#L83) | A condition decides whether ioredis#Cluster runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 8 | 14 | 3 |
| **Total** | | **0** | **8** | **14** | **3** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-001`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L1480-L1482) | 0 | 0 | 2 | 0 |
| [`IOREDIS-005`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L196-L204) | 0 | 1 | 1 | 0 |
| [`IOREDIS-006`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L567-L574) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-013`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L187-L197) | 0 | 1 | 1 | 0 |
| [`IOREDIS-014`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L208-L225) | 0 | 1 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 1 | 0 |
| [`IOREDIS-018`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/ClusterOptions.ts#L212-L225) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 1 | 0 |
| [`IOREDIS-021`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L164-L166) | 0 | 1 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@sinclair/typebox`, `@types/geoip-lite`, `@types/js-yaml`, `ajv`, `bun-types`, `geoip-lite`, `js-yaml`, `mqtt`, `prom-client`, `typescript`, `winston`, `winston-daily-rotate-file`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/golfvert/wis2hauler.git
cd wis2hauler
git checkout b3d519714c8112981aa0dcfa1fe7f8a103eb06da
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
