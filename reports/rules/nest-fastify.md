# Rules for @nestjs/platform-fastify

This page shows the evidence for each of the 3 rules for `@nestjs/platform-fastify`. The rules were reviewed for release 12.7.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, no decision in real code | 3 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-UPLOAD-001`](#nest-upload-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-UPLOAD-002`](#nest-upload-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-UPLOAD-003`](#nest-upload-003) | Warning | Catches known mistakes, no decision in real code | 0 | 4 | 0 | 0 | 0 | 3 of 3 |

## NEST-UPLOAD-001

MultipartModule.registerAsync() reads options.imports at once, so a call without options throws a TypeError while the module file is loaded. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/platform-fastify/multipart/multipart.module.ts#L37-L42))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 12.5.1: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 12.1.2: 3 of 3, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.6.3: 3 of 3).

## NEST-UPLOAD-002

listen derives the port from its first argument and rejects a missing or invalid port before Fastify starts listening. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/platform-fastify/adapters/fastify-adapter.ts#L810-L861))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 12.5.1: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 12.1.2: 3 of 3, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.6.3: 3 of 3).

## NEST-UPLOAD-003

register() passes its first argument to Fastify, which throws "Plugin must be a function or a promise" for another value. An object with a default function also works. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/platform-fastify/adapters/fastify-adapter.ts#L1194-L1212))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 4 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 12.5.1: 1 of 1, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 12.1.2: 1 of 1, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.6.3: 1 of 1).

[All rules](../rules.md)
