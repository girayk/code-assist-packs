# Sakshampardesi5831/phone-based-booking

The scan reported no problems. 12 of the 36 checks stayed open.

| | |
|---|---|
| Project | [Sakshampardesi5831/phone-based-booking](https://github.com/Sakshampardesi5831/phone-based-booking) |
| Commit | [`33b7570`](https://github.com/Sakshampardesi5831/phone-based-booking/tree/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 36 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 21 | The rule does not concern this place or the installed version |
| **Total** | **36** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Sakshampardesi5831__phone-based-booking.csv](Sakshampardesi5831__phone-based-booking.csv).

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
| 1 | `AWS-S3-004` | [index.ts:323](https://github.com/Sakshampardesi5831/phone-based-booking/blob/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4/index.ts#L323) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `FASTIFY-014` | [index.ts:880](https://github.com/Sakshampardesi5831/phone-based-booking/blob/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4/index.ts#L880) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [index.ts:1004](https://github.com/Sakshampardesi5831/phone-based-booking/blob/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4/index.ts#L1004) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [index.ts:3098](https://github.com/Sakshampardesi5831/phone-based-booking/blob/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4/index.ts#L3098) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [index.ts:3132](https://github.com/Sakshampardesi5831/phone-based-booking/blob/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4/index.ts#L3132) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [index.ts:3166](https://github.com/Sakshampardesi5831/phone-based-booking/blob/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4/index.ts#L3166) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-016` | [index.ts:880](https://github.com/Sakshampardesi5831/phone-based-booking/blob/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4/index.ts#L880) | Cannot verify fastify#default bodyLimit |
| 8 | `FASTIFY-016` | [index.ts:1004](https://github.com/Sakshampardesi5831/phone-based-booking/blob/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4/index.ts#L1004) | Cannot verify fastify#default bodyLimit |
| 9 | `FASTIFY-016` | [index.ts:3098](https://github.com/Sakshampardesi5831/phone-based-booking/blob/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4/index.ts#L3098) | Cannot verify fastify#default bodyLimit |
| 10 | `FASTIFY-016` | [index.ts:3132](https://github.com/Sakshampardesi5831/phone-based-booking/blob/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4/index.ts#L3132) | Cannot verify fastify#default bodyLimit |
| 11 | `FASTIFY-016` | [index.ts:3166](https://github.com/Sakshampardesi5831/phone-based-booking/blob/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4/index.ts#L3166) | Cannot verify fastify#default bodyLimit |
| 12 | `FASTIFY-021` | [index.ts:880](https://github.com/Sakshampardesi5831/phone-based-booking/blob/33b75704536a70d7c7b7880cf28e2ab4fe0f75b4/index.ts#L880) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.2.1 | 0 | 1 | 11 | 10 |
| `ioredis` | 5.6.1 | 0 | 0 | 0 | 10 |
| `@aws-sdk/client-s3` | 3.817.0 | 0 | 2 | 1 | 1 |
| `drizzle-orm` | 0.43.1 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.14.1 | 0 | 0 | 0 | 0 |
| `openai` | 4.98.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3** | **12** | **21** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 1 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 5 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 5 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 5 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 5 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 4 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.43.1 (rules cover 0.x), `ioredis` 5.6.1 (rules cover 6.x), `openai` 4.98.0 (rules cover 7.x).
- **No matching code.** The rules for `mysql2` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@fastify/formbody`, `@fastify/websocket`, `@types/luxon`, `@types/node`, `@types/ws`, `base64url`, `chrono-node`, `dotenv`, `drizzle-kit`, `luxon`, `nodemon`, `ts-node`, `tsx`, `twilio`, `typescript`, `uuid`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Sakshampardesi5831/phone-based-booking.git
cd phone-based-booking
git checkout 33b75704536a70d7c7b7880cf28e2ab4fe0f75b4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
