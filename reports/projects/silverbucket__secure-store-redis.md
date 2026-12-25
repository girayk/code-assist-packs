# silverbucket/secure-store-redis

The scan reported no problems. 12 of the 94 checks stayed open.

| | |
|---|---|
| Project | [silverbucket/secure-store-redis](https://github.com/silverbucket/secure-store-redis), "A simple wrapper to encrypt and decrypt data stored in Redis" |
| Commit | [`06efa54`](https://github.com/silverbucket/secure-store-redis/tree/06efa54797f37e1e92ff9caf6c255160bbc5505d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 94 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 38 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 44 | The rule does not concern this place or the installed version |
| **Total** | **94** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [silverbucket__secure-store-redis.csv](silverbucket__secure-store-redis.csv).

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
| 1 | `IOREDIS-009` | [src/index.ts:410](https://github.com/silverbucket/secure-store-redis/blob/06efa54797f37e1e92ff9caf6c255160bbc5505d/src/index.ts#L410) | A condition decides whether ioredis#Redis runs |
| 2 | `IOREDIS-009` | [src/index.ts:411](https://github.com/silverbucket/secure-store-redis/blob/06efa54797f37e1e92ff9caf6c255160bbc5505d/src/index.ts#L411) | A condition decides whether ioredis#Redis runs |
| 3 | `IOREDIS-010` | [src/index.ts:410](https://github.com/silverbucket/secure-store-redis/blob/06efa54797f37e1e92ff9caf6c255160bbc5505d/src/index.ts#L410) | A condition decides whether ioredis#Redis runs |
| 4 | `IOREDIS-010` | [src/index.ts:411](https://github.com/silverbucket/secure-store-redis/blob/06efa54797f37e1e92ff9caf6c255160bbc5505d/src/index.ts#L411) | A condition decides whether ioredis#Redis runs |
| 5 | `IOREDIS-011` | [src/index.ts:410](https://github.com/silverbucket/secure-store-redis/blob/06efa54797f37e1e92ff9caf6c255160bbc5505d/src/index.ts#L410) | A condition decides whether ioredis#Redis runs |
| 6 | `IOREDIS-011` | [src/index.ts:411](https://github.com/silverbucket/secure-store-redis/blob/06efa54797f37e1e92ff9caf6c255160bbc5505d/src/index.ts#L411) | A condition decides whether ioredis#Redis runs |
| 7 | `IOREDIS-016` | [src/index.ts:410](https://github.com/silverbucket/secure-store-redis/blob/06efa54797f37e1e92ff9caf6c255160bbc5505d/src/index.ts#L410) | A condition decides whether ioredis#Redis runs |
| 8 | `IOREDIS-016` | [src/index.ts:411](https://github.com/silverbucket/secure-store-redis/blob/06efa54797f37e1e92ff9caf6c255160bbc5505d/src/index.ts#L411) | A condition decides whether ioredis#Redis runs |
| 9 | `IOREDIS-017` | [src/index.ts:410](https://github.com/silverbucket/secure-store-redis/blob/06efa54797f37e1e92ff9caf6c255160bbc5505d/src/index.ts#L410) | A condition decides whether ioredis#Redis runs |
| 10 | `IOREDIS-017` | [src/index.ts:411](https://github.com/silverbucket/secure-store-redis/blob/06efa54797f37e1e92ff9caf6c255160bbc5505d/src/index.ts#L411) | A condition decides whether ioredis#Redis runs |
| 11 | `IOREDIS-019` | [src/index.ts:410](https://github.com/silverbucket/secure-store-redis/blob/06efa54797f37e1e92ff9caf6c255160bbc5505d/src/index.ts#L410) | A condition decides whether ioredis#Redis runs |
| 12 | `IOREDIS-019` | [src/index.ts:411](https://github.com/silverbucket/secure-store-redis/blob/06efa54797f37e1e92ff9caf6c255160bbc5505d/src/index.ts#L411) | A condition decides whether ioredis#Redis runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 38 | 12 | 44 |
| **Total** | | **0** | **38** | **12** | **44** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 12 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 12 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 12 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 1 | 0 | 8 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 12 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 12 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 12 | 2 | 0 |

</details>

## Not covered

- **No rule pack.** 7 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@types/bun`, `@types/debug`, `@types/node`, `debug`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/silverbucket/secure-store-redis.git
cd secure-store-redis
git checkout 06efa54797f37e1e92ff9caf6c255160bbc5505d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
