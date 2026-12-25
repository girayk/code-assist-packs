# Rules for @nestjs/cqrs

This page shows the evidence for each of the 5 rules for `@nestjs/cqrs`. The rules were reviewed for release 12.1.3. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 3 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-CQRS-001`](#nest-cqrs-001) | Warning | Catches known mistakes, no decision in real code | 0 | 13 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-CQRS-002`](#nest-cqrs-002) | Warning | Catches known mistakes, no decision in real code | 0 | 7 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-CQRS-003`](#nest-cqrs-003) | Warning | Catches known mistakes, decides in real code | 690 | 7 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-CQRS-004`](#nest-cqrs-004) | Error | Catches known mistakes, decides in real code | 3 | 501 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-CQRS-005`](#nest-cqrs-005) | Error | Catches known mistakes, decides in real code | 7 | 237 | 0 | 0 | 0 | 9 of 9 |

## NEST-CQRS-001

When CqrsModule is imported, a @CommandHandler provider without an execute method stops the startup with InvalidCommandHandlerException. A request-scoped handler fails only when its command is executed. ([source](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L123-L127))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 13 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([chuanghiduoc/nestjs-fastify-nx](https://github.com/chuanghiduoc/nestjs-fastify-nx/tree/fc6101337df24a90e34f1621c3081bc84918a4a1) with release 12.1.3: 1 of 1, [ever-co/demand](https://github.com/ever-co/demand/tree/4aa4fd1c00665567773df160c6aa679ceab726f0) with release 12.1.3: 1 of 1, [gumilmo/wallet-test-task](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) with release 12.1.3: 1 of 1).

## NEST-CQRS-002

When CqrsModule is imported, a @QueryHandler provider without an execute method stops the startup with InvalidQueryHandlerException. A request-scoped handler fails only when its query is executed. ([source](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L126-L130))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 7 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([chuanghiduoc/nestjs-fastify-nx](https://github.com/chuanghiduoc/nestjs-fastify-nx/tree/fc6101337df24a90e34f1621c3081bc84918a4a1) with release 12.1.3: 1 of 1, [ever-co/demand](https://github.com/ever-co/demand/tree/4aa4fd1c00665567773df160c6aa679ceab726f0) with release 12.1.3: 1 of 1, [gumilmo/wallet-test-task](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) with release 12.1.3: 1 of 1).

## NEST-CQRS-003

@CommandHandler and @QueryHandler store metadata on their argument. A missing value, text or number throws while the class is defined. An object, a list or an arrow function is accepted, but no command or query ever reaches the handler. ([source](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 690 checks passed and 7 stayed open. The rule reached a decision in 29 repositories.
- **New projects:** 39 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([chuanghiduoc/nestjs-fastify-nx](https://github.com/chuanghiduoc/nestjs-fastify-nx/tree/fc6101337df24a90e34f1621c3081bc84918a4a1) with release 12.1.3: 2 of 2, [ever-co/demand](https://github.com/ever-co/demand/tree/4aa4fd1c00665567773df160c6aa679ceab726f0) with release 12.1.3: 2 of 2, [gumilmo/wallet-test-task](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) with release 12.1.3: 2 of 2).

## NEST-CQRS-004

CommandBus.execute reads the prototype of the command it is given, which fails when no command is passed. ([source](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 501 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 9 of 9 caught ([chuanghiduoc/nestjs-fastify-nx](https://github.com/chuanghiduoc/nestjs-fastify-nx/tree/fc6101337df24a90e34f1621c3081bc84918a4a1) with release 12.1.3: 3 of 3, [ever-co/demand](https://github.com/ever-co/demand/tree/4aa4fd1c00665567773df160c6aa679ceab726f0) with release 12.1.3: 3 of 3, [gumilmo/wallet-test-task](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) with release 12.1.3: 3 of 3).

## NEST-CQRS-005

QueryBus.execute reads the prototype of the query it is given, which fails when no query is passed. ([source](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 7 checks passed and 237 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 9 of 9 caught ([chuanghiduoc/nestjs-fastify-nx](https://github.com/chuanghiduoc/nestjs-fastify-nx/tree/fc6101337df24a90e34f1621c3081bc84918a4a1) with release 12.1.3: 3 of 3, [ever-co/demand](https://github.com/ever-co/demand/tree/4aa4fd1c00665567773df160c6aa679ceab726f0) with release 12.1.3: 3 of 3, [gumilmo/wallet-test-task](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) with release 12.1.3: 3 of 3).

[All rules](../rules.md)
