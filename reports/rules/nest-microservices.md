# Rules for @nestjs/microservices

This page shows the evidence for each of the 4 rules for `@nestjs/microservices`. The rules were reviewed for release 12.7.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 2 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-GRPC-001`](#nest-grpc-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-KAFKA-001`](#nest-kafka-001) | Error | Catches known mistakes, decides in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-MS-001`](#nest-ms-001) | Warning | Catches known mistakes, decides in real code | 3 | 27 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-MS-002`](#nest-ms-002) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 3 of 3 |

## NEST-GRPC-001

gRPC definition loading requires exactly one of protoPath and packageDefinition. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/microservices/helpers/grpc-helpers.ts#L9-L17))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 12.5.1: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [nordeck/matrix-meetings](https://github.com/nordeck/matrix-meetings/tree/6e540ed2141434fee3c6993e99e1124705686b99) with release 12.7.4: 2 of 2).

## NEST-KAFKA-001

new ClientKafka() reads properties of its client and consumer options at once. null replaces the default object, so the constructor throws a TypeError. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/microservices/client/client-kafka.ts#L132-L158))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 12.5.1: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [nordeck/matrix-meetings](https://github.com/nordeck/matrix-meetings/tree/6e540ed2141434fee3c6993e99e1124705686b99) with release 12.7.4: 2 of 2).

## NEST-MS-001

Nest looks for @MessagePattern and @EventPattern only in controllers. A handler in a provider is ignored: the application starts, and the client gets "There is no matching message handler defined in the remote service." ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/microservices/microservices-module.ts#L76-L112))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 27 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 3 of 3 caught ([iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 12.5.1: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [nordeck/matrix-meetings](https://github.com/nordeck/matrix-meetings/tree/6e540ed2141434fee3c6993e99e1124705686b99) with release 12.7.4: 1 of 1).

## NEST-MS-002

An RPC exception filter should return an Observable. A plain value is sent to the client as a normal answer, and a filter that returns nothing falls back to the default error. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/microservices/exceptions/rpc-exceptions-handler.ts#L31-L69))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([iamolegga/nestjs-pino](https://github.com/iamolegga/nestjs-pino/tree/454a759449384e841eb262f59b6826d890e04b59) with release 12.5.1: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [nordeck/matrix-meetings](https://github.com/nordeck/matrix-meetings/tree/6e540ed2141434fee3c6993e99e1124705686b99) with release 12.7.4: 1 of 1).

[All rules](../rules.md)
