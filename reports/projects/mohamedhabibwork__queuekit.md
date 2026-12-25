# mohamedhabibwork/queuekit

The scan reported no problems.

| | |
|---|---|
| Project | [mohamedhabibwork/queuekit](https://github.com/mohamedhabibwork/queuekit), "Runtime-neutral TypeScript queues, messaging, pub/sub, and streams without losing provider-native types." |
| Commit | [`3a8bf44`](https://github.com/mohamedhabibwork/queuekit/tree/3a8bf44ddf9a7023229ae57907ca31f8bc01a132) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 62 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 21 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **21** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mohamedhabibwork__queuekit.csv](mohamedhabibwork__queuekit.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.11 | 0 | 0 | 0 | 18 |
| `bullmq` | 6.3.4 | 0 | 1 | 0 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 1 |
| `redis` | 6.2.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **2** | **0** | **19** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 16 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ioredis` 5.11.1 (rules cover 6.x), `vitest` 4.1.11 (rules cover 5.x).
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-sqs`, `@azure/service-bus`, `@google-cloud/pubsub`, `@types/amqplib`, `@types/node`, `amqplib`, `kafkajs`, `nats`, `oxfmt`, `oxlint`, `rimraf`, `tsup`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mohamedhabibwork/queuekit.git
cd queuekit
git checkout 3a8bf44ddf9a7023229ae57907ca31f8bc01a132
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
