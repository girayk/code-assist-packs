# Rules for @nestjs/bullmq

This page shows the evidence for each of the 5 rules for `@nestjs/bullmq`. The rules were reviewed for release 12.0.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 4 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-QUEUE-001`](#nest-queue-001) | Warning | Catches known mistakes, decides in real code | 2 | 128 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-QUEUE-002`](#nest-queue-002) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-QUEUE-004`](#nest-queue-004) | Warning | Catches known mistakes, decides in real code | 149 | 175 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-QUEUE-005`](#nest-queue-005) | Warning | Catches known mistakes, decides in real code | 238 | 28 | 0 | 0 | 0 | 12 of 12 |
| [`NEST-QUEUE-006`](#nest-queue-006) | Error | Catches known mistakes, decides in real code | 64 | 9 | 0 | 0 | 0 | 12 of 12 |

## NEST-QUEUE-001

When BullModule.registerQueue() is imported and the application starts, a @Processor class that does not extend WorkerHost stops the startup with "Processor class should inherit from the abstract WorkerHost class". ([source](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 128 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.0: 1 of 1, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 12.0.0: 1 of 1, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 12.0.2: 1 of 1).

## NEST-QUEUE-002

When BullModule.registerQueue() is imported and the application starts, a @QueueEventsListener class that does not extend QueueEventsHost stops the startup with InvalidQueueEventsListenerClassError. ([source](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L308-L311))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.0: 1 of 1, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 12.0.0: 1 of 1, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 12.0.2: 1 of 1).

## NEST-QUEUE-004

Check that the named queue is visible to the owning module. ([source](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 149 checks passed and 175 stayed open. The rule reached a decision in 26 repositories.
- **Corrected:** with v2026.12.24, 11 findings were wrong. Now it is 0.
- **New projects:** 23 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.0: 1 of 1, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 12.0.0: 1 of 1, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 12.0.2: 1 of 1).

## NEST-QUEUE-005

A string or an array has no name property, so the queue is registered as "default" and @InjectQueue('audio') cannot be resolved. null throws at once. ([source](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 238 checks passed and 28 stayed open. The rule reached a decision in 44 repositories.
- **New projects:** 22 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.0: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 12.0.0: 4 of 4, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 12.0.2: 4 of 4).

## NEST-QUEUE-006

BullModule.forRoot() and forRootAsync() read their first argument at once, so a call without it throws a TypeError while the module file is loaded. ([source](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 64 checks passed and 9 stayed open. The rule reached a decision in 43 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.0: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 12.0.0: 4 of 4, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 12.0.2: 4 of 4).

[All rules](../rules.md)
