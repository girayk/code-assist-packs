# tgriesser/db-loader-utils

The scan reported no problems. 16 of the 40 checks stayed open.

| | |
|---|---|
| Project | [tgriesser/db-loader-utils](https://github.com/tgriesser/db-loader-utils), "DataLoader boilerplate and table-bound query helpers for kysely, knex, and redis" |
| Commit | [`1a14471`](https://github.com/tgriesser/db-loader-utils/tree/1a14471bda5d533f4fe32f633acc1121bc0a6289) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 30 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 40 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 20 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **40** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [tgriesser__db-loader-utils.csv](tgriesser__db-loader-utils.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [test/ioredis.test.ts:6](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/ioredis.test.ts#L6) | Cannot verify ioredis#default protocol |
| 2 | `IOREDIS-009` | [test/redis-suite.ts:26](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/redis-suite.ts#L26) | Cannot verify ioredis#default protocol |
| 3 | `IOREDIS-010` | [test/ioredis.test.ts:6](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/ioredis.test.ts#L6) | Cannot verify ioredis#default sentinels |
| 4 | `IOREDIS-010` | [test/redis-suite.ts:26](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/redis-suite.ts#L26) | Cannot verify ioredis#default sentinels |
| 5 | `IOREDIS-011` | [test/ioredis.test.ts:6](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/ioredis.test.ts#L6) | Cannot verify ioredis#default name |
| 6 | `IOREDIS-011` | [test/redis-suite.ts:26](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/redis-suite.ts#L26) | Cannot verify ioredis#default name |
| 7 | `IOREDIS-016` | [test/ioredis.test.ts:6](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/ioredis.test.ts#L6) | Cannot verify ioredis#default retryStrategy |
| 8 | `IOREDIS-016` | [test/redis-suite.ts:26](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/redis-suite.ts#L26) | Cannot verify ioredis#default retryStrategy |
| 9 | `IOREDIS-017` | [test/ioredis.test.ts:6](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/ioredis.test.ts#L6) | Cannot verify ioredis#default maxRetriesPerRequest |
| 10 | `IOREDIS-017` | [test/redis-suite.ts:26](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/redis-suite.ts#L26) | Cannot verify ioredis#default maxRetriesPerRequest |
| 11 | `IOREDIS-019` | [test/ioredis.test.ts:6](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/ioredis.test.ts#L6) | Cannot verify ioredis#default himportFieldsets |
| 12 | `IOREDIS-019` | [test/redis-suite.ts:26](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/redis-suite.ts#L26) | Cannot verify ioredis#default himportFieldsets |
| 13 | `KYSELY-002` | [test/kysely-table.test.ts:20](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/kysely-table.test.ts#L20) | Cannot verify kysely#Kysely dialect |
| 14 | `KYSELY-003` | [test/kysely-table.test.ts:31](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/kysely-table.test.ts#L31) | Unresolved argument of kysely#sql.raw |
| 15 | `KYSELY-003` | [test/kysely-table.test.ts:35](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/kysely-table.test.ts#L35) | Unresolved argument of kysely#sql.raw |
| 16 | `KYSELY-003` | [test/kysely.test.ts:20](https://github.com/tgriesser/db-loader-utils/blob/1a14471bda5d533f4fe32f633acc1121bc0a6289/test/kysely.test.ts#L20) | Unresolved argument of kysely#sql.raw |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 3 | 12 | 0 |
| `kysely` | 0.29.5 | 0 | 6 | 4 | 0 |
| `vitest` | 5.0.0 | 0 | 8 | 0 | 0 |
| `redis` | 6.2.1 | 0 | 3 | 0 | 4 |
| **Total** | | **0** | **20** | **16** | **4** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 1 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 2 | 1 | 0 |
| [`KYSELY-003`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441) | 0 | 0 | 3 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 2 | 0 | 0 |
| [`KYSELY-006`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081) | 0 | 1 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 1 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 5 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@electric-sql/pglite`, `@types/better-sqlite3`, `@types/node`, `@vitest/coverage-v8`, `better-sqlite3`, `dataloader`, `husky`, `knex`, `knex-pglite`, `kysely-pglite-dialect`, `lint-staged`, `prettier`, `tsup`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/tgriesser/db-loader-utils.git
cd db-loader-utils
git checkout 1a14471bda5d533f4fe32f633acc1121bc0a6289
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
