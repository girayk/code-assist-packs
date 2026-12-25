# cyxou/firefly-iii-telegram-bot

The scan reported no problems. 21 of the 49 checks stayed open.

| | |
|---|---|
| Project | [cyxou/firefly-iii-telegram-bot](https://github.com/cyxou/firefly-iii-telegram-bot) |
| Commit | [`b9d6ab9`](https://github.com/cyxou/firefly-iii-telegram-bot/tree/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 380 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 49 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 16 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 12 | The rule does not concern this place or the installed version |
| **Total** | **49** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cyxou__firefly-iii-telegram-bot.csv](cyxou__firefly-iii-telegram-bot.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/lib/redis.ts:9](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/lib/redis.ts#L9) | Cannot verify ioredis#Redis protocol |
| 2 | `IOREDIS-010` | [src/lib/redis.ts:9](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/lib/redis.ts#L9) | Cannot verify ioredis#Redis sentinels |
| 3 | `IOREDIS-016` | [src/lib/redis.ts:9](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/lib/redis.ts#L9) | Cannot verify ioredis#Redis retryStrategy |
| 4 | `IOREDIS-017` | [src/lib/redis.ts:9](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/lib/redis.ts#L9) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 5 | `IOREDIS-019` | [src/lib/redis.ts:9](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/lib/redis.ts#L9) | Cannot verify ioredis#Redis himportFieldsets |
| 6 | `VALIBOT-006` | [src/config.ts:32](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L32) | Cannot verify valibot#parse ~run |
| 7 | `VALIBOT-007` | [src/config.ts:9](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L9) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/config.ts:10](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L10) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/config.ts:19](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L19) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-008` | [src/config.ts:9](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L9) | Unresolved argument of valibot#pipe |
| 11 | `VALIBOT-008` | [src/config.ts:10](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L10) | Unresolved argument of valibot#pipe |
| 12 | `VALIBOT-008` | [src/config.ts:19](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L19) | Unresolved argument of valibot#pipe |
| 13 | `VALIBOT-009` | [src/config.ts:9](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L9) | Unresolved argument of valibot#regex |
| 14 | `VALIBOT-015` | [src/config.ts:11](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L11) | Cannot verify valibot#optional ~run |
| 15 | `VALIBOT-015` | [src/config.ts:20](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L20) | Cannot verify valibot#optional ~run |
| 16 | `VALIBOT-015` | [src/config.ts:23](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L23) | Cannot verify valibot#optional ~run |
| 17 | `VALIBOT-015` | [src/config.ts:24](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L24) | Cannot verify valibot#optional ~run |
| 18 | `VALIBOT-015` | [src/config.ts:25](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L25) | Cannot verify valibot#optional ~run |
| 19 | `VALIBOT-015` | [src/config.ts:26](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L26) | Cannot verify valibot#optional ~run |
| 20 | `VALIBOT-015` | [src/config.ts:27](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L27) | Cannot verify valibot#optional ~run |
| 21 | `VALIBOT-015` | [src/config.ts:28](https://github.com/cyxou/firefly-iii-telegram-bot/blob/b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3/src/config.ts#L28) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pino` | 10.4.0 | 0 | 10 | 0 | 11 |
| `valibot` | 1.5.0 | 0 | 3 | 16 | 0 |
| `ioredis` | 6.0.0 | 0 | 0 | 5 | 1 |
| `vitest` | 5.0.5 | 0 | 3 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **16** | **21** | **12** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 3 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 3 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 1 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 3 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 3 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 3 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 3 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 3 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 3 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 8 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `axios` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@grammyjs/i18n`, `@grammyjs/menu`, `@grammyjs/router`, `@grammyjs/runner`, `@grammyjs/storage-redis`, `@openapitools/openapi-generator-cli`, `@types/bun`, `dayjs`, `grammy`, `oxfmt`, `oxlint`, `pino-pretty`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cyxou/firefly-iii-telegram-bot.git
cd firefly-iii-telegram-bot
git checkout b9d6ab9e6e0a3ddce738aee76318e34a87b12bd3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
