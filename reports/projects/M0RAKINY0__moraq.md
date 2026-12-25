# M0RAKINY0/moraq

The scan reported no problems. 12 of the 25 checks stayed open.

| | |
|---|---|
| Project | [M0RAKINY0/moraq](https://github.com/M0RAKINY0/moraq), "AI gateway library for Node: one API across LLM providers, with fallbacks, rate limiting and caching." |
| Commit | [`d6daeeb`](https://github.com/M0RAKINY0/moraq/tree/d6daeeb431d68eb749309278ea87b750d4cd373b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 41 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 25 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 9 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **25** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [M0RAKINY0__moraq.csv](M0RAKINY0__moraq.csv).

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
| 1 | `IOREDIS-009` | [test/redis/connection.test.ts:4](https://github.com/M0RAKINY0/moraq/blob/d6daeeb431d68eb749309278ea87b750d4cd373b/test/redis/connection.test.ts#L4) | Cannot verify ioredis#Redis protocol |
| 2 | `IOREDIS-009` | [test/redis/store.test.ts:8](https://github.com/M0RAKINY0/moraq/blob/d6daeeb431d68eb749309278ea87b750d4cd373b/test/redis/store.test.ts#L8) | Cannot verify ioredis#Redis protocol |
| 3 | `IOREDIS-010` | [test/redis/connection.test.ts:4](https://github.com/M0RAKINY0/moraq/blob/d6daeeb431d68eb749309278ea87b750d4cd373b/test/redis/connection.test.ts#L4) | Cannot verify ioredis#Redis sentinels |
| 4 | `IOREDIS-010` | [test/redis/store.test.ts:8](https://github.com/M0RAKINY0/moraq/blob/d6daeeb431d68eb749309278ea87b750d4cd373b/test/redis/store.test.ts#L8) | Cannot verify ioredis#Redis sentinels |
| 5 | `IOREDIS-011` | [test/redis/connection.test.ts:4](https://github.com/M0RAKINY0/moraq/blob/d6daeeb431d68eb749309278ea87b750d4cd373b/test/redis/connection.test.ts#L4) | Cannot verify ioredis#Redis name |
| 6 | `IOREDIS-011` | [test/redis/store.test.ts:8](https://github.com/M0RAKINY0/moraq/blob/d6daeeb431d68eb749309278ea87b750d4cd373b/test/redis/store.test.ts#L8) | Cannot verify ioredis#Redis name |
| 7 | `IOREDIS-016` | [test/redis/connection.test.ts:4](https://github.com/M0RAKINY0/moraq/blob/d6daeeb431d68eb749309278ea87b750d4cd373b/test/redis/connection.test.ts#L4) | Cannot verify ioredis#Redis retryStrategy |
| 8 | `IOREDIS-016` | [test/redis/store.test.ts:8](https://github.com/M0RAKINY0/moraq/blob/d6daeeb431d68eb749309278ea87b750d4cd373b/test/redis/store.test.ts#L8) | Cannot verify ioredis#Redis retryStrategy |
| 9 | `IOREDIS-017` | [test/redis/connection.test.ts:4](https://github.com/M0RAKINY0/moraq/blob/d6daeeb431d68eb749309278ea87b750d4cd373b/test/redis/connection.test.ts#L4) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 10 | `IOREDIS-017` | [test/redis/store.test.ts:8](https://github.com/M0RAKINY0/moraq/blob/d6daeeb431d68eb749309278ea87b750d4cd373b/test/redis/store.test.ts#L8) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 11 | `IOREDIS-019` | [test/redis/connection.test.ts:4](https://github.com/M0RAKINY0/moraq/blob/d6daeeb431d68eb749309278ea87b750d4cd373b/test/redis/connection.test.ts#L4) | Cannot verify ioredis#Redis himportFieldsets |
| 12 | `IOREDIS-019` | [test/redis/store.test.ts:8](https://github.com/M0RAKINY0/moraq/blob/d6daeeb431d68eb749309278ea87b750d4cd373b/test/redis/store.test.ts#L8) | Cannot verify ioredis#Redis himportFieldsets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.1.0 | 0 | 1 | 12 | 0 |
| `redis` | 6.4.0 | 0 | 4 | 0 | 4 |
| `vitest` | 5.1.2 | 0 | 4 | 0 | 0 |
| **Total** | | **0** | **9** | **12** | **4** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 1 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `express`, `next`, `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@size-limit/preset-small-lib`, `@types/node`, `@types/react`, `husky`, `publint`, `size-limit`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/M0RAKINY0/moraq.git
cd moraq
git checkout d6daeeb431d68eb749309278ea87b750d4cd373b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
