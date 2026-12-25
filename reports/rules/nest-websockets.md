# Rules for @nestjs/websockets

This page shows the evidence for each of the 5 rules for `@nestjs/websockets`. The rules were reviewed for release 12.7.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 5 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-WS-002`](#nest-ws-002) | Error | Catches known mistakes, decides in real code | 2 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-WS-003`](#nest-ws-003) | Warning | Catches known mistakes, decides in real code | 234 | 50 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-WS-004`](#nest-ws-004) | Warning | Catches known mistakes, decides in real code | 120 | 70 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-WS-005`](#nest-ws-005) | Warning | Catches known mistakes, decides in real code | 126 | 68 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-WS-006`](#nest-ws-006) | Warning | Catches known mistakes, decides in real code | 215 | 69 | 0 | 0 | 0 | 3 of 3 |

## NEST-WS-002

Nest throws InvalidSocketPortException at startup when the first argument of @WebSocketGateway() is not an integer. null, no argument and options alone are fine. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/web-sockets-controller.ts#L116-L126))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 12.3.3: 2 of 2, [saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 12.2.0: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-WS-003

SubscribeMessage stores its message name on the handler, and a handler without one is registered under an undefined event name. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 234 checks passed and 50 stayed open. The rule reached a decision in 33 repositories.
- **New projects:** 28 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 12.3.3: 1 of 1, [saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 12.2.0: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-WS-004

@WebSocketGateway() reads the port only from its first argument. A port inside the options is ignored, and the gateway shares the port of the HTTP server. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 120 checks passed and 70 stayed open. The rule reached a decision in 44 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 12.3.3: 1 of 1, [saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 12.2.0: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-WS-005

WebSocketGateway reads the port from its first argument only. In the two-argument call @WebSocketGateway(port, options) the options object is stored as-is, so a port property inside it is never used and the gateway keeps listening on the first-argument port. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 126 checks passed and 68 stayed open. The rule reached a decision in 45 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 12.3.3: 1 of 1, [saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 12.2.0: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-WS-006

@SubscribeMessage() does not check its argument. An empty text, a number or an object becomes the event key, so only a client that sends exactly the same value reaches the handler. With WsAdapter an object never matches. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 215 checks passed and 69 stayed open. The rule reached a decision in 28 repositories.
- **New projects:** 28 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 12.3.3: 1 of 1, [saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 12.2.0: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

[All rules](../rules.md)
