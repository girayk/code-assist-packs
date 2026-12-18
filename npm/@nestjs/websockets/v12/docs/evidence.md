# nest-websockets evidence

Pinned release: `@nestjs/websockets` `12.7.2` (`@nestjs/nest` tag `v12.7.2`).

## Rules

| Rule | Upstream source | Counterexample |
| --- | --- | --- |
| `NEST-WS-002` | [web-sockets-controller.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/web-sockets-controller.ts#L116-L126) | `@WebSocketGateway(1.5)` reaches `InvalidSocketPortException`; covered by [web-sockets-controller.spec.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/test/web-sockets-controller.spec.ts#L98-L152). |
| `NEST-WS-003` | [subscribe-message.decorator.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | `@SubscribeMessage()` stores an undefined event name for the handler. |

## Deferred

- **Abstract members are not checked.** A custom adapter must implement `create` and `bindMessageHandlers` ([ws-adapter.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/adapters/ws-adapter.ts#L79-L93)). Impact: medium. Smallest primitive: an abstract-member contract on `extends`.
- **An ignored option cannot be flagged.** `@WebSocketGateway({ port: 3000 })` reads the port only from the positional argument ([socket-gateway.decorator.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L28-L32)), so the option is silently dropped. Impact: high. Smallest primitive: a forbidden-field check on an argument object.
