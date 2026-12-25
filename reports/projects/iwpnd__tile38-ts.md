# iwpnd/tile38-ts

The scan reported no problems. 7 of the 8 checks stayed open.

| | |
|---|---|
| Project | [iwpnd/tile38-ts](https://github.com/iwpnd/tile38-ts), "A Node.js Tile38 client written in TypeScript" |
| Commit | [`c02dcb7`](https://github.com/iwpnd/tile38-ts/tree/c02dcb7d9ccac2eb39e7c43937b13bb655881cdf) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 87 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 8 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **8** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [iwpnd__tile38-ts.csv](iwpnd__tile38-ts.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-002` | [src/Client.ts:158](https://github.com/iwpnd/tile38-ts/blob/c02dcb7d9ccac2eb39e7c43937b13bb655881cdf/src/Client.ts#L158) | Unresolved argument of ioredis#Redis |
| 2 | `IOREDIS-009` | [src/Client.ts:130](https://github.com/iwpnd/tile38-ts/blob/c02dcb7d9ccac2eb39e7c43937b13bb655881cdf/src/Client.ts#L130) | Cannot verify ioredis#Redis protocol |
| 3 | `IOREDIS-010` | [src/Client.ts:130](https://github.com/iwpnd/tile38-ts/blob/c02dcb7d9ccac2eb39e7c43937b13bb655881cdf/src/Client.ts#L130) | Cannot verify ioredis#Redis sentinels |
| 4 | `IOREDIS-011` | [src/Client.ts:130](https://github.com/iwpnd/tile38-ts/blob/c02dcb7d9ccac2eb39e7c43937b13bb655881cdf/src/Client.ts#L130) | Cannot verify ioredis#Redis name |
| 5 | `IOREDIS-016` | [src/Client.ts:130](https://github.com/iwpnd/tile38-ts/blob/c02dcb7d9ccac2eb39e7c43937b13bb655881cdf/src/Client.ts#L130) | Cannot verify ioredis#Redis retryStrategy |
| 6 | `IOREDIS-017` | [src/Client.ts:130](https://github.com/iwpnd/tile38-ts/blob/c02dcb7d9ccac2eb39e7c43937b13bb655881cdf/src/Client.ts#L130) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 7 | `IOREDIS-019` | [src/Client.ts:130](https://github.com/iwpnd/tile38-ts/blob/c02dcb7d9ccac2eb39e7c43937b13bb655881cdf/src/Client.ts#L130) | Cannot verify ioredis#Redis himportFieldsets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 1 | 7 | 0 |
| **Total** | | **0** | **1** | **7** | **0** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-002`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155) | 0 | 0 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@semantic-release/changelog`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@semantic-release/release-notes-generator`, `@types/jest`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vpriem/geojson`, `conventional-changelog-conventionalcommits`, `conventional-changelog-writer`, `devmoji`, `eslint`, `eslint-import-resolver-typescript`, `eslint-plugin-simple-import-sort`, `husky`, `jest`, `lint-staged`, `pinst`, `prettier`, `rimraf`, `semantic-release`, `ts-jest`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/iwpnd/tile38-ts.git
cd tile38-ts
git checkout c02dcb7d9ccac2eb39e7c43937b13bb655881cdf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
