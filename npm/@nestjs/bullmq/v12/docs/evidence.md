# @nestjs/bullmq module visibility evidence

The verified npm release is [12.0.2](https://registry.npmjs.org/@nestjs%2fbullmq/12.0.2). The upstream tag `@nestjs/bullmq@12.0.2` resolves to `e1161aa41c204d583d8d4869a6234efc942464c8`. The npm metadata reports the same `gitHead`. The published tarball integrity and compiled registration and token code were checked.

## Rule evidence

| Rule | Status | Evidence |
| --- | --- | --- |
| NEST-QUEUE-004 | Hold | [Registration and exports](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209). [Upstream runtime test](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/e2e/module.e2e-spec.ts#L23-L46). The test resolves a queue exported by the dynamic module and asserts its name. The queue token depends on the queue name. The Redis configuration key selects connection options. These positive assertions support an advisory. |

## Supporting source and test lines

- [Redis configuration key lookup](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L144-L160)
- [`packages/bullmq/lib/bull.providers.ts` lines 193–210](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L193-L210)
- [`packages/bullmq/lib/decorators/inject-queue.decorator.ts` lines 1–11](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/decorators/inject-queue.decorator.ts#L1-L11)
- [`packages/bull-shared/lib/utils/get-queue-token.util.ts` lines 1–3](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bull-shared/lib/utils/get-queue-token.util.ts#L1-L3)
- [`packages/bullmq/e2e/module.e2e-spec.ts` lines 49–86](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/e2e/module.e2e-spec.ts#L49-L86)
- [`packages/bullmq/e2e/shutdown.e2e-spec.ts` lines 29–60](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/e2e/shutdown.e2e-spec.ts#L29-L60)
- [`packages/bullmq/e2e/shutdown.e2e-spec.ts` lines 74–81](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/e2e/shutdown.e2e-spec.ts#L74-L81)

## Deferred (needs engine support)

| Area | Remaining work |
| --- | --- |
| Provider visibility | Read all variadic queue registrations and resolve registerQueueAsync and custom queue-token providers. A separate runtime test injects the second registered queue and checks that adding a job succeeds. |
