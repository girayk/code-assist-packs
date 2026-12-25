# caesarakalaeii/Caterpillar

The scan reported no problems. 5 of the 7 checks stayed open.

| | |
|---|---|
| Project | [caesarakalaeii/Caterpillar](https://github.com/caesarakalaeii/Caterpillar), "Long-running autonomous coding agent supervisor. See DESIGN.md." |
| Commit | [`5a7bcee`](https://github.com/caesarakalaeii/Caterpillar/tree/5a7bceec8859e00014142348bac5a673daa5b9d8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 371 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **7** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [caesarakalaeii__Caterpillar.csv](caesarakalaeii__Caterpillar.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/redis/plane.ts:252](https://github.com/caesarakalaeii/Caterpillar/blob/5a7bceec8859e00014142348bac5a673daa5b9d8/src/redis/plane.ts#L252) | Cannot verify ioredis#Redis protocol |
| 2 | `IOREDIS-010` | [src/redis/plane.ts:252](https://github.com/caesarakalaeii/Caterpillar/blob/5a7bceec8859e00014142348bac5a673daa5b9d8/src/redis/plane.ts#L252) | Cannot verify ioredis#Redis sentinels |
| 3 | `IOREDIS-016` | [src/redis/plane.ts:252](https://github.com/caesarakalaeii/Caterpillar/blob/5a7bceec8859e00014142348bac5a673daa5b9d8/src/redis/plane.ts#L252) | Cannot verify ioredis#Redis retryStrategy |
| 4 | `IOREDIS-017` | [src/redis/plane.ts:252](https://github.com/caesarakalaeii/Caterpillar/blob/5a7bceec8859e00014142348bac5a673daa5b9d8/src/redis/plane.ts#L252) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 5 | `IOREDIS-019` | [src/redis/plane.ts:252](https://github.com/caesarakalaeii/Caterpillar/blob/5a7bceec8859e00014142348bac5a673daa5b9d8/src/redis/plane.ts#L252) | Cannot verify ioredis#Redis himportFieldsets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 1 | 5 | 1 |
| **Total** | | **0** | **1** | **5** | **1** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@earendil-works/pi-agent-core`, `@earendil-works/pi-ai`, `@types/node`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/caesarakalaeii/Caterpillar.git
cd Caterpillar
git checkout 5a7bceec8859e00014142348bac5a673daa5b9d8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
