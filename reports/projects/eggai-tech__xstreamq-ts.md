# eggai-tech/xstreamq-ts

The scan reported no problems. 24 of the 81 checks stayed open.

| | |
|---|---|
| Project | [eggai-tech/xstreamq-ts](https://github.com/eggai-tech/xstreamq-ts), "A cheap SQS on Redis with at-least-once delivery, retries, exponential backoff, and a dead-letter queue for projects that already run Redis." |
| Commit | [`a61306b`](https://github.com/eggai-tech/xstreamq-ts/tree/a61306b3dddedfb3e262e89d6b59fb655bf95713) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 53 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 81 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 24 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 33 | The rule does not concern this place or the installed version |
| **Total** | **81** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [eggai-tech__xstreamq-ts.csv](eggai-tech__xstreamq-ts.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `IOREDIS-003` | [src/connection.ts:167](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/src/connection.ts#L167) | Unresolved argument of ioredis#Redis |
| 2 | `IOREDIS-003` | [src/connection.ts:168](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/src/connection.ts#L168) | Unresolved argument of ioredis#Redis |
| 3 | `IOREDIS-007` | [src/connection.ts:167](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/src/connection.ts#L167) | Cannot verify ioredis#Redis lua |
| 4 | `IOREDIS-007` | [src/connection.ts:168](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/src/connection.ts#L168) | Cannot verify ioredis#Redis lua |
| 5 | `IOREDIS-009` | [loadtest/harness/supervisor.ts:104](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/loadtest/harness/supervisor.ts#L104) | Cannot verify ioredis#Redis protocol |
| 6 | `IOREDIS-009` | [loadtest/harness/worker.ts:78](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/loadtest/harness/worker.ts#L78) | Cannot verify ioredis#Redis protocol |
| 7 | `IOREDIS-009` | [src/connection.ts:91](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/src/connection.ts#L91) | Cannot verify ioredis#Redis protocol |
| 8 | `IOREDIS-009` | [tests/helpers/redis.ts:9](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/tests/helpers/redis.ts#L9) | Cannot verify ioredis#default protocol |
| 9 | `IOREDIS-010` | [loadtest/harness/supervisor.ts:104](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/loadtest/harness/supervisor.ts#L104) | Cannot verify ioredis#Redis sentinels |
| 10 | `IOREDIS-010` | [loadtest/harness/worker.ts:78](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/loadtest/harness/worker.ts#L78) | Cannot verify ioredis#Redis sentinels |
| 11 | `IOREDIS-010` | [src/connection.ts:91](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/src/connection.ts#L91) | Cannot verify ioredis#Redis sentinels |
| 12 | `IOREDIS-010` | [tests/helpers/redis.ts:9](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/tests/helpers/redis.ts#L9) | Cannot verify ioredis#default sentinels |
| 13 | `IOREDIS-016` | [loadtest/harness/supervisor.ts:104](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/loadtest/harness/supervisor.ts#L104) | Cannot verify ioredis#Redis retryStrategy |
| 14 | `IOREDIS-016` | [loadtest/harness/worker.ts:78](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/loadtest/harness/worker.ts#L78) | Cannot verify ioredis#Redis retryStrategy |
| 15 | `IOREDIS-016` | [src/connection.ts:91](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/src/connection.ts#L91) | Cannot verify ioredis#Redis retryStrategy |
| 16 | `IOREDIS-016` | [tests/helpers/redis.ts:9](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/tests/helpers/redis.ts#L9) | Cannot verify ioredis#default retryStrategy |
| 17 | `IOREDIS-017` | [loadtest/harness/supervisor.ts:104](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/loadtest/harness/supervisor.ts#L104) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 18 | `IOREDIS-017` | [loadtest/harness/worker.ts:78](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/loadtest/harness/worker.ts#L78) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 19 | `IOREDIS-017` | [src/connection.ts:91](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/src/connection.ts#L91) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 20 | `IOREDIS-017` | [tests/helpers/redis.ts:9](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/tests/helpers/redis.ts#L9) | Cannot verify ioredis#default maxRetriesPerRequest |
| 21 | `IOREDIS-019` | [loadtest/harness/supervisor.ts:104](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/loadtest/harness/supervisor.ts#L104) | Cannot verify ioredis#Redis himportFieldsets |
| 22 | `IOREDIS-019` | [loadtest/harness/worker.ts:78](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/loadtest/harness/worker.ts#L78) | Cannot verify ioredis#Redis himportFieldsets |
| 23 | `IOREDIS-019` | [src/connection.ts:91](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/src/connection.ts#L91) | Cannot verify ioredis#Redis himportFieldsets |
| 24 | `IOREDIS-019` | [tests/helpers/redis.ts:9](https://github.com/eggai-tech/xstreamq-ts/blob/a61306b3dddedfb3e262e89d6b59fb655bf95713/tests/helpers/redis.ts#L9) | Cannot verify ioredis#default himportFieldsets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 4 | 24 | 5 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 28 |
| `zod` | 4.4.3 | 0 | 20 | 0 | 0 |
| **Total** | | **0** | **24** | **24** | **33** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-003`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L63-L72) | 0 | 0 | 2 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-007`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L63-L81) | 0 | 0 | 2 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 4 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 4 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 4 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 3 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 4 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 4 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 4 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 25 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.10 (rules cover 5.x).
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@standard-schema/spec`, `@types/node`, `@vitest/coverage-v8`, `eslint`, `globals`, `prettier`, `tsdown`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/eggai-tech/xstreamq-ts.git
cd xstreamq-ts
git checkout a61306b3dddedfb3e262e89d6b59fb655bf95713
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
