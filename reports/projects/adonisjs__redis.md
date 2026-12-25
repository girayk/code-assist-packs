# adonisjs/redis

The scan reported no problems. 12 of the 13 checks stayed open.

| | |
|---|---|
| Project | [adonisjs/redis](https://github.com/adonisjs/redis), "AdonisJS addon for Redis" |
| Commit | [`fcc8b4b`](https://github.com/adonisjs/redis/tree/fcc8b4be3751aa67f44d6df05bf7544065264f8b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 31 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 13 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **13** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [adonisjs__redis.csv](adonisjs__redis.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/connections/redis\_connection.ts:80](https://github.com/adonisjs/redis/blob/fcc8b4be3751aa67f44d6df05bf7544065264f8b/src/connections/redis_connection.ts#L80) | Cannot verify ioredis#Redis protocol |
| 2 | `IOREDIS-009` | [src/connections/redis\_connection.ts:120](https://github.com/adonisjs/redis/blob/fcc8b4be3751aa67f44d6df05bf7544065264f8b/src/connections/redis_connection.ts#L120) | Cannot verify ioredis#Redis protocol |
| 3 | `IOREDIS-010` | [src/connections/redis\_connection.ts:80](https://github.com/adonisjs/redis/blob/fcc8b4be3751aa67f44d6df05bf7544065264f8b/src/connections/redis_connection.ts#L80) | Cannot verify ioredis#Redis sentinels |
| 4 | `IOREDIS-010` | [src/connections/redis\_connection.ts:120](https://github.com/adonisjs/redis/blob/fcc8b4be3751aa67f44d6df05bf7544065264f8b/src/connections/redis_connection.ts#L120) | Cannot verify ioredis#Redis sentinels |
| 5 | `IOREDIS-011` | [src/connections/redis\_connection.ts:80](https://github.com/adonisjs/redis/blob/fcc8b4be3751aa67f44d6df05bf7544065264f8b/src/connections/redis_connection.ts#L80) | Cannot verify ioredis#Redis name |
| 6 | `IOREDIS-011` | [src/connections/redis\_connection.ts:120](https://github.com/adonisjs/redis/blob/fcc8b4be3751aa67f44d6df05bf7544065264f8b/src/connections/redis_connection.ts#L120) | Cannot verify ioredis#Redis name |
| 7 | `IOREDIS-016` | [src/connections/redis\_connection.ts:80](https://github.com/adonisjs/redis/blob/fcc8b4be3751aa67f44d6df05bf7544065264f8b/src/connections/redis_connection.ts#L80) | Cannot verify ioredis#Redis retryStrategy |
| 8 | `IOREDIS-016` | [src/connections/redis\_connection.ts:120](https://github.com/adonisjs/redis/blob/fcc8b4be3751aa67f44d6df05bf7544065264f8b/src/connections/redis_connection.ts#L120) | Cannot verify ioredis#Redis retryStrategy |
| 9 | `IOREDIS-017` | [src/connections/redis\_connection.ts:80](https://github.com/adonisjs/redis/blob/fcc8b4be3751aa67f44d6df05bf7544065264f8b/src/connections/redis_connection.ts#L80) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 10 | `IOREDIS-017` | [src/connections/redis\_connection.ts:120](https://github.com/adonisjs/redis/blob/fcc8b4be3751aa67f44d6df05bf7544065264f8b/src/connections/redis_connection.ts#L120) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 11 | `IOREDIS-019` | [src/connections/redis\_connection.ts:80](https://github.com/adonisjs/redis/blob/fcc8b4be3751aa67f44d6df05bf7544065264f8b/src/connections/redis_connection.ts#L80) | Cannot verify ioredis#Redis himportFieldsets |
| 12 | `IOREDIS-019` | [src/connections/redis\_connection.ts:120](https://github.com/adonisjs/redis/blob/fcc8b4be3751aa67f44d6df05bf7544065264f8b/src/connections/redis_connection.ts#L120) | Cannot verify ioredis#Redis himportFieldsets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.1.0 | 0 | 1 | 12 | 0 |
| **Total** | | **0** | **1** | **12** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@adonisjs/assembler`, `@adonisjs/core`, `@adonisjs/eslint-config`, `@adonisjs/prettier-config`, `@adonisjs/tsconfig`, `@japa/assert`, `@japa/expect-type`, `@japa/file-system`, `@japa/runner`, `@poppinss/ts-exec`, `@poppinss/utils`, `@release-it/conventional-changelog`, `@types/node`, `c8`, `copyfiles`, `cross-env`, `del-cli`, `dotenv`, `emittery`, `eslint`, `prettier`, `release-it`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/adonisjs/redis.git
cd redis
git checkout fcc8b4be3751aa67f44d6df05bf7544065264f8b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
