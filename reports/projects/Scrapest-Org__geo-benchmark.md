# Scrapest-Org/geo-benchmark

The scan reported no problems. 16 of the 38 checks stayed open.

| | |
|---|---|
| Project | [Scrapest-Org/geo-benchmark](https://github.com/Scrapest-Org/geo-benchmark) |
| Commit | [`4c3bcf9`](https://github.com/Scrapest-Org/geo-benchmark/tree/4c3bcf9546a0ece8e8896f28980b02a566b2949e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 98 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 38 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **38** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Scrapest-Org__geo-benchmark.csv](Scrapest-Org__geo-benchmark.csv).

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
| 1 | `EXPRESS-005` | [apps/app/index.ts:53](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/index.ts#L53) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [apps/app/index.ts:55](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/index.ts#L55) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-014` | [apps/app/index.ts:59](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/index.ts#L59) | Unresolved argument of express#default |
| 4 | `EXPRESS-021` | [apps/app/index.ts:59](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/index.ts#L59) | Unresolved argument of express#default |
| 5 | `EXPRESS-022` | [apps/app/routes/index.ts:19](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/routes/index.ts#L19) | Unresolved argument of express#Router |
| 6 | `EXPRESS-022` | [apps/app/routes/index.ts:20](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/routes/index.ts#L20) | Unresolved argument of express#Router |
| 7 | `EXPRESS-022` | [apps/app/routes/index.ts:21](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/routes/index.ts#L21) | Unresolved argument of express#Router |
| 8 | `EXPRESS-022` | [apps/app/routes/index.ts:22](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/routes/index.ts#L22) | Unresolved argument of express#Router |
| 9 | `VALIBOT-006` | [apps/app/services/tracking.ts:52](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/services/tracking.ts#L52) | Cannot verify valibot#parse ~run |
| 10 | `VALIBOT-006` | [apps/app/services/tracking.ts:63](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/services/tracking.ts#L63) | Cannot verify valibot#parse ~run |
| 11 | `VALIBOT-007` | [apps/app/utils/valibot.ts:3](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/utils/valibot.ts#L3) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [apps/app/utils/valibot.ts:12](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/utils/valibot.ts#L12) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-008` | [apps/app/utils/valibot.ts:3](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/utils/valibot.ts#L3) | Unresolved argument of valibot#pipe |
| 14 | `VALIBOT-008` | [apps/app/utils/valibot.ts:12](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/utils/valibot.ts#L12) | Unresolved argument of valibot#pipe |
| 15 | `VALIBOT-009` | [apps/app/utils/valibot.ts:7](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/utils/valibot.ts#L7) | Unresolved argument of valibot#regex |
| 16 | `VALIBOT-009` | [apps/app/utils/valibot.ts:15](https://github.com/Scrapest-Org/geo-benchmark/blob/4c3bcf9546a0ece8e8896f28980b02a566b2949e/apps/app/utils/valibot.ts#L15) | Unresolved argument of valibot#regex |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 10 | 8 | 2 |
| `valibot` | 1.4.0 | 0 | 3 | 8 | 0 |
| `ioredis` | 5.10.1 | 0 | 0 | 0 | 7 |
| `bullmq` | 5.76.6 | 0 | 0 | 0 | 0 |
| `jose` | 6.2.3 | 0 | 0 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **13** | **16** | **9** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 2 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 5 | 4 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 2 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `bullmq` 5.76.6 (rules cover 6.x), `ioredis` 5.10.1 (rules cover 6.x).
- **No matching code.** The rules for `jose`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bufbuild/protobuf`, `@sentry/bun`, `@types/body-parser`, `@types/bun`, `@types/express`, `@types/node`, `@types/node-telegram-bot-api`, `@types/ws`, `body-parser`, `concurrently`, `dotenv`, `linkedom`, `lru-cache`, `node-telegram-bot-api`, `otpauth`, `p-limit`, `ts-proto`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Scrapest-Org/geo-benchmark.git
cd geo-benchmark
git checkout 4c3bcf9546a0ece8e8896f28980b02a566b2949e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
