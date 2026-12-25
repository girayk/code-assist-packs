# FaheemAhmed210/nestjs-cqrs-kafka-exchange

The scan reported no problems. 4 of the 49 checks stayed open.

| | |
|---|---|
| Project | [FaheemAhmed210/nestjs-cqrs-kafka-exchange](https://github.com/FaheemAhmed210/nestjs-cqrs-kafka-exchange), "A small crypto exchange backend: price-time matching engine, CQRS with NestJS, exact bigint balances, and domain events streamed to Kafka." |
| Commit | [`30cc1b1`](https://github.com/FaheemAhmed210/nestjs-cqrs-kafka-exchange/tree/30cc1b107a1fb59e3ce72963f93cf21d335f7d3b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 28 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 49 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 45 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **49** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FaheemAhmed210__nestjs-cqrs-kafka-exchange.csv](FaheemAhmed210__nestjs-cqrs-kafka-exchange.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CQRS-004` | [test/invariants.test.ts:34](https://github.com/FaheemAhmed210/nestjs-cqrs-kafka-exchange/blob/30cc1b107a1fb59e3ce72963f93cf21d335f7d3b/test/invariants.test.ts#L34) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 2 | `NEST-CQRS-004` | [test/invariants.test.ts:35](https://github.com/FaheemAhmed210/nestjs-cqrs-kafka-exchange/blob/30cc1b107a1fb59e3ce72963f93cf21d335f7d3b/test/invariants.test.ts#L35) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 3 | `NEST-CQRS-004` | [test/invariants.test.ts:52](https://github.com/FaheemAhmed210/nestjs-cqrs-kafka-exchange/blob/30cc1b107a1fb59e3ce72963f93cf21d335f7d3b/test/invariants.test.ts#L52) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 4 | `NEST-CQRS-004` | [test/invariants.test.ts:59](https://github.com/FaheemAhmed210/nestjs-cqrs-kafka-exchange/blob/30cc1b107a1fb59e3ce72963f93cf21d335f7d3b/test/invariants.test.ts#L59) | Unresolved argument of @nestjs/cqrs#CommandBus |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/cqrs` | 12.1.3 | 0 | 19 | 4 | 0 |
| `supertest` | 7.3.2 | 0 | 23 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 2 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **45** | **4** | **0** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 9 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 3 | 4 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 7 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 12 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@types/express`, `@types/node`, `@types/supertest`, `class-transformer`, `class-validator`, `kafkajs`, `reflect-metadata`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FaheemAhmed210/nestjs-cqrs-kafka-exchange.git
cd nestjs-cqrs-kafka-exchange
git checkout 30cc1b107a1fb59e3ce72963f93cf21d335f7d3b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
