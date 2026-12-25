# AntelopeJS/redis

The scan reported no problems. 12 of the 12 checks stayed open.

| | |
|---|---|
| Project | [AntelopeJS/redis](https://github.com/AntelopeJS/redis), "Redis module for AntelopeJS, implementing the Redis and Redis Scheduler interfaces with ioredis" |
| Commit | [`108e449`](https://github.com/AntelopeJS/redis/tree/108e4491e18b8ef83d19b724819811e9eb61a4f9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 12 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **12** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AntelopeJS__redis.csv](AntelopeJS__redis.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/index.ts:53](https://github.com/AntelopeJS/redis/blob/108e4491e18b8ef83d19b724819811e9eb61a4f9/src/index.ts#L53) | A condition decides whether ioredis#default runs |
| 2 | `IOREDIS-009` | [src/index.ts:53](https://github.com/AntelopeJS/redis/blob/108e4491e18b8ef83d19b724819811e9eb61a4f9/src/index.ts#L53) | A condition decides whether ioredis#default runs |
| 3 | `IOREDIS-010` | [src/index.ts:53](https://github.com/AntelopeJS/redis/blob/108e4491e18b8ef83d19b724819811e9eb61a4f9/src/index.ts#L53) | A condition decides whether ioredis#default runs |
| 4 | `IOREDIS-010` | [src/index.ts:53](https://github.com/AntelopeJS/redis/blob/108e4491e18b8ef83d19b724819811e9eb61a4f9/src/index.ts#L53) | A condition decides whether ioredis#default runs |
| 5 | `IOREDIS-011` | [src/index.ts:53](https://github.com/AntelopeJS/redis/blob/108e4491e18b8ef83d19b724819811e9eb61a4f9/src/index.ts#L53) | A condition decides whether ioredis#default runs |
| 6 | `IOREDIS-011` | [src/index.ts:53](https://github.com/AntelopeJS/redis/blob/108e4491e18b8ef83d19b724819811e9eb61a4f9/src/index.ts#L53) | A condition decides whether ioredis#default runs |
| 7 | `IOREDIS-016` | [src/index.ts:53](https://github.com/AntelopeJS/redis/blob/108e4491e18b8ef83d19b724819811e9eb61a4f9/src/index.ts#L53) | A condition decides whether ioredis#default runs |
| 8 | `IOREDIS-016` | [src/index.ts:53](https://github.com/AntelopeJS/redis/blob/108e4491e18b8ef83d19b724819811e9eb61a4f9/src/index.ts#L53) | A condition decides whether ioredis#default runs |
| 9 | `IOREDIS-017` | [src/index.ts:53](https://github.com/AntelopeJS/redis/blob/108e4491e18b8ef83d19b724819811e9eb61a4f9/src/index.ts#L53) | A condition decides whether ioredis#default runs |
| 10 | `IOREDIS-017` | [src/index.ts:53](https://github.com/AntelopeJS/redis/blob/108e4491e18b8ef83d19b724819811e9eb61a4f9/src/index.ts#L53) | A condition decides whether ioredis#default runs |
| 11 | `IOREDIS-019` | [src/index.ts:53](https://github.com/AntelopeJS/redis/blob/108e4491e18b8ef83d19b724819811e9eb61a4f9/src/index.ts#L53) | A condition decides whether ioredis#default runs |
| 12 | `IOREDIS-019` | [src/index.ts:53](https://github.com/AntelopeJS/redis/blob/108e4491e18b8ef83d19b724819811e9eb61a4f9/src/index.ts#L53) | A condition decides whether ioredis#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.2.0 | 0 | 0 | 12 | 0 |
| **Total** | | **0** | **0** | **12** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antelopejs/core`, `@antelopejs/interface-core`, `@antelopejs/interface-redis`, `@antelopejs/interface-redis-scheduler`, `@antelopejs/tooling-configs`, `@types/chai`, `@types/ioredis-mock`, `@types/mocha`, `@types/node`, `chai`, `eslint-plugin-perfectionist`, `ioredis-mock`, `knip`, `lefthook`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `prettier`, `release-it`, `release-it-changelogen`, `rimraf`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AntelopeJS/redis.git
cd redis
git checkout 108e4491e18b8ef83d19b724819811e9eb61a4f9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
