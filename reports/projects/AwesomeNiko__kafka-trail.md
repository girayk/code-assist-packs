# AwesomeNiko/kafka-trail

The scan reported no problems. 2 of the 132 checks stayed open.

| | |
|---|---|
| Project | [AwesomeNiko/kafka-trail](https://github.com/AwesomeNiko/kafka-trail), "A Node.js library for managing Kafka messages and BullMQ jobs" |
| Commit | [`9683ca8`](https://github.com/AwesomeNiko/kafka-trail/tree/9683ca855c8845bc119c36b5e4229b5c99e7a7e7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 58 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 132 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 27 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 103 | The rule does not concern this place or the installed version |
| **Total** | **132** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AwesomeNiko__kafka-trail.csv](AwesomeNiko__kafka-trail.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [src/bullmq/index.ts:157](https://github.com/AwesomeNiko/kafka-trail/blob/9683ca855c8845bc119c36b5e4229b5c99e7a7e7/src/bullmq/index.ts#L157) | A condition decides whether bullmq#Queue runs |
| 2 | `BULLMQ-003` | [src/bullmq/index.ts:115](https://github.com/AwesomeNiko/kafka-trail/blob/9683ca855c8845bc119c36b5e4229b5c99e7a7e7/src/bullmq/index.ts#L115) | Unresolved argument of bullmq#Worker |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pino` | 10.4.0 | 0 | 9 | 0 | 103 |
| `zod` | 4.6.6 | 0 | 18 | 0 | 0 |
| `bullmq` | 6.3.12 | 0 | 0 | 2 | 0 |
| `ioredis` | 6.0.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **27** | **2** | **103** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 3 | 0 | 13 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 16 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 16 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 16 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 16 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 3 | 0 | 13 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 3 | 0 | 13 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 9 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `ioredis` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-glue`, `@eslint/eslintrc`, `@eslint/js`, `@jest/globals`, `@napi-rs/cli`, `@opentelemetry/api`, `@testcontainers/redis`, `@testcontainers/redpanda`, `@types/jest`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript/native`, `ajv`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-jest`, `eslint-plugin-unused-imports`, `husky`, `jest`, `kafkajs`, `minimatch`, `prettier`, `rimraf`, `ts-jest`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AwesomeNiko/kafka-trail.git
cd kafka-trail
git checkout 9683ca855c8845bc119c36b5e4229b5c99e7a7e7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
