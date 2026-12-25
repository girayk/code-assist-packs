# marcospcmartins/event-driven-audit-pipeline

The scan reported no problems. 4 of the 80 checks stayed open.

| | |
|---|---|
| Project | [marcospcmartins/event-driven-audit-pipeline](https://github.com/marcospcmartins/event-driven-audit-pipeline), "Reference implementation of an event-driven audit trail: transactional outbox, RabbitMQ with retry/DLQ, idempotent consumers and a CQRS read model. NestJS + TypeScript." |
| Commit | [`e744795`](https://github.com/marcospcmartins/event-driven-audit-pipeline/tree/e744795683bff44ec70a39570572278fb50d6d28) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 46 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 80 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 76 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **80** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [marcospcmartins__event-driven-audit-pipeline.csv](marcospcmartins__event-driven-audit-pipeline.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `NEST-CQRS-004` | [src/infrastructure/http/audit-events.controller.ts:19](https://github.com/marcospcmartins/event-driven-audit-pipeline/blob/e744795683bff44ec70a39570572278fb50d6d28/src/infrastructure/http/audit-events.controller.ts#L19) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 2 | `NEST-CQRS-004` | [src/infrastructure/messaging/audit-event.consumer.ts:49](https://github.com/marcospcmartins/event-driven-audit-pipeline/blob/e744795683bff44ec70a39570572278fb50d6d28/src/infrastructure/messaging/audit-event.consumer.ts#L49) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 3 | `NEST-CQRS-005` | [src/infrastructure/http/timeline.controller.ts:30](https://github.com/marcospcmartins/event-driven-audit-pipeline/blob/e744795683bff44ec70a39570572278fb50d6d28/src/infrastructure/http/timeline.controller.ts#L30) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 4 | `NEST-LOG-001` | [test/support/setup.ts:5](https://github.com/marcospcmartins/event-driven-audit-pipeline/blob/e744795683bff44ec70a39570572278fb50d6d28/test/support/setup.ts#L5) | Unresolved argument of @nestjs/common#Logger.overrideLogger |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 40 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 22 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 9 | 0 | 0 |
| `@nestjs/cqrs` | 12.1.3 | 0 | 3 | 3 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 1 | 1 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **76** | **4** | **0** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 3 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 2 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 1 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 7 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 18 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 7 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 7 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 8 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `amqplib`, `eslint`, `mongodb`, `prettier`, `reflect-metadata`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/marcospcmartins/event-driven-audit-pipeline.git
cd event-driven-audit-pipeline
git checkout e744795683bff44ec70a39570572278fb50d6d28
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
