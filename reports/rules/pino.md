# Rules for pino

This page shows the evidence for each of the 11 rules for `pino`. The rules were reviewed for release 10.4.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 9 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`PINO-001`](#pino-001) | Warning | Catches known mistakes, decides in real code | 278 | 118 | 0 | 0 | 0 | 6 of 6 |
| [`PINO-002`](#pino-002) | Warning | Catches known mistakes, decides in real code | 2 | 119 | 0 | 0 | 0 | 6 of 6 |
| [`PINO-003`](#pino-003) | Warning | Catches known mistakes, decides in real code | 41 | 100 | 0 | 0 | 0 | 6 of 6 |
| [`PINO-004`](#pino-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`PINO-005`](#pino-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`PINO-006`](#pino-006) | Error | Catches known mistakes, decides in real code | 5 | 4 | 0 | 0 | 0 | 12 of 12 |
| [`PINO-007`](#pino-007) | Warning | Catches known mistakes, decides in real code | 5 | 146 | 0 | 0 | 0 | 6 of 6 |
| [`PINO-008`](#pino-008) | Error | Catches known mistakes, decides in real code | 98 | 2 | 0 | 0 | 0 | 9 of 9 |
| [`PINO-009`](#pino-009) | Warning | Catches known mistakes, decides in real code | 11 | 119 | 0 | 0 | 0 | 6 of 6 |
| [`PINO-010`](#pino-010) | Warning | Catches known mistakes, decides in real code | 278 | 118 | 0 | 0 | 0 | 6 of 6 |
| [`PINO-011`](#pino-011) | Error | Catches known mistakes, decides in real code | 254 | 142 | 0 | 0 | 0 | 12 of 12 |

## PINO-001

pino 10 rejects a truthy prettyPrint option: pino({ prettyPrint: true }) throws Error('prettyPrint option is no longer supported, see the pino-pretty package (https://github.com/pinojs/pino-pretty)'). Only the Node.js build checks this; the browser build ignores the option and runs, so the rule is advisory. ([source](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 278 checks passed and 118 stayed open. The rule reached a decision in 101 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 10.3.1: 2 of 2, [iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 10.4.0: 2 of 2, [Julien-R44/verrou](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) with release 10.4.0: 2 of 2).

## PINO-002

pino({ useOnlyCustomLevels: true }) without customLevels throws Error('customLevels is required if useOnlyCustomLevels is set true'). Only the Node.js build checks this; the browser build ignores the option and runs, so the rule is advisory. ([source](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 119 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 10.3.1: 2 of 2, [iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 10.4.0: 2 of 2, [Julien-R44/verrou](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) with release 10.4.0: 2 of 2).

## PINO-003

The transport option and a separate destination argument do not work together. In Node.js a string destination throws Error('only one of option.transport or stream can be specified'), and a stream as the transport option throws 'option.transport do not allow stream'. A stream or object destination next to a transport object is silently ignored and the code runs, so the rule is advisory. ([source](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 41 checks passed and 100 stayed open. The rule reached a decision in 24 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 10.3.1: 2 of 2, [iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 10.4.0: 2 of 2, [Julien-R44/verrou](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) with release 10.4.0: 2 of 2).

## PINO-004

pino.final() no longer exists: pino 10.4.0 exports only destination, transport, multistream, levels, stdSerializers, stdTimeFunctions, symbols, version, default and pino, so pino.final() throws 'TypeError: pino.final is not a function', and in an ES module import { final } from 'pino' does not load (SyntaxError). ([source](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L237-L259))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 10.3.1: 5 of 5, [iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 10.4.0: 5 of 5, [Julien-R44/verrou](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) with release 10.4.0: 5 of 5).

## PINO-005

pino.extreme() no longer exists: pino 10.4.0 exports no extreme static, so pino.extreme() throws TypeError. ([source](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L237-L259))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 10.3.1: 4 of 4, [iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 10.4.0: 4 of 4, [Julien-R44/verrou](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) with release 10.4.0: 4 of 4).

## PINO-006

pino.transport({ target, targets }) throws Error('only one of target or targets can be specified'). ([source](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 4 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 12 of 12 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 10.3.1: 4 of 4, [iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 10.4.0: 4 of 4, [Julien-R44/verrou](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) with release 10.4.0: 4 of 4).

## PINO-007

pino({ transport: { target, targets } }) forwards the transport option to pino.transport() and throws Error('only one of target or targets can be specified'). Only the Node.js build checks this; the browser build ignores the option and runs, so the rule is advisory. ([source](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 146 stayed open. The rule reached a decision in 5 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 10.3.1: 2 of 2, [iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 10.4.0: 2 of 2, [Julien-R44/verrou](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) with release 10.4.0: 2 of 2).

## PINO-008

logger.child() without a bindings argument throws Error('missing bindings for child Pino'). ([source](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 98 checks passed and 2 stayed open. The rule reached a decision in 28 repositories.
- **New projects:** 40 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 10.3.1: 3 of 3, [iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 10.4.0: 3 of 3, [Julien-R44/verrou](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) with release 10.4.0: 3 of 3).

## PINO-009

A truthy mixin that is not a function throws Error('Unknown mixin type "&lt;type>" - expected "function"'). Only the Node.js build checks this; the browser build ignores the option and runs, so the rule is advisory. ([source](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 11 checks passed and 119 stayed open. The rule reached a decision in 10 repositories.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 10.3.1: 2 of 2, [iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 10.4.0: 2 of 2, [Julien-R44/verrou](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) with release 10.4.0: 2 of 2).

## PINO-010

levelComparison must be 'ASC', 'DESC' or a function, otherwise pino throws Error('Levels comparison should be one of "ASC", "DESC" or "function" type'). Only the Node.js build checks this; the browser build ignores the option and runs, so the rule is advisory. ([source](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 278 checks passed and 118 stayed open. The rule reached a decision in 101 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 10.3.1: 2 of 2, [iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 10.4.0: 2 of 2, [Julien-R44/verrou](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) with release 10.4.0: 2 of 2).

## PINO-011

redact.paths must be an array of path strings; any other value throws Error('pino – redact must contain an array of strings'). The Node.js and the browser build both check this, also for a disabled or silent logger. ([source](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 254 checks passed and 142 stayed open. The rule reached a decision in 89 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 10.3.1: 4 of 4, [iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 10.4.0: 4 of 4, [Julien-R44/verrou](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) with release 10.4.0: 4 of 4).

[All rules](../rules.md)
