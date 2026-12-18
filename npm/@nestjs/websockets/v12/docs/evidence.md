# nest-websockets evidence

Pinned release: `@nestjs/websockets` `12.7.2` (`@nestjs/nest` tag `v12.7.2`).

## Rules

| Rule | Upstream source | Counterexample |
| --- | --- | --- |
| `NEST-WS-002` | [web-sockets-controller.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/web-sockets-controller.ts#L116-L126) | `@WebSocketGateway(1.5)` reaches `InvalidSocketPortException`; covered by [web-sockets-controller.spec.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/test/web-sockets-controller.spec.ts#L98-L152). |
| `NEST-WS-003` | [subscribe-message.decorator.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | `@SubscribeMessage()` stores an undefined event name for the handler. |
| `NEST-WS-004` | [socket-gateway.decorator.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | `@WebSocketGateway({ port: 3000 })` keeps the port only in the options object, while `PORT_METADATA` stays `0` ([web-sockets-controller.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/web-sockets-controller.ts#L116-L122)). |

## Deferred

- **Abstract members are not checked.** A custom adapter must implement `create` and `bindMessageHandlers` ([ws-adapter.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/adapters/ws-adapter.ts#L79-L93)). Impact: medium. Smallest primitive: an abstract-member contract on `extends`.
