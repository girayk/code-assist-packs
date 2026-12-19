# Evidence — `@nestjs/websockets` 12.7.2 (pack line `nest-websockets`)

Pinned pack version: `12.7.2`. Offline archive release: `12.7.3`.
Full pinned commit of the archive checkout: `5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf`
(`nestjs/nest`, directory `packages/websockets`).

## Archive delta (12.7.2 → 12.7.3)

The pack stays on `12.7.2`, and the baseline rules (`NEST-WS-002`, `-003`, `-004`) keep the
`v12.7.2` tag URLs they were published with. The offline research archive is the next patch
release, `12.7.3`, so every citation added in this pass — the two new selectors, every
`bestPractices` source and every line range in this directory — uses the full 40-character commit
above and was verified line by line against that checkout. The three preserved rule sites exist
unchanged at the archive commit:

| Preserved rule | Tag citation (kept verbatim) | Same site at `5c944cee…` |
| --- | --- | --- |
| `NEST-WS-002` | `packages/websockets/web-sockets-controller.ts#L116-L126` | port resolution `web-sockets-controller.ts#L116-L122`, throw at `#L120-L122` |
| `NEST-WS-003` | `packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17` | identical `#L8-L17` |
| `NEST-WS-004` | `packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32` | identical `#L24-L40` implementation, `isOptions` at `#L28`, metadata writes at `#L34-L38` |

The mechanism behind `NEST-WS-004` is also what makes `NEST-WS-005` true: `WebSocketGateway` decides
by `isObject(portOrOptions)` whether the first argument is options (`L28`), reads the port from the
first argument only (`L30-L32`) and stores the rest verbatim as `GATEWAY_OPTIONS` (`L38`); the
controller reads the port from `PORT_METADATA` and validates it with `Number.isInteger`
(`web-sockets-controller.ts#L117-L122`).

## Status legend

- **Test** — a paired upstream test (the `test` URL) exercises the same failure for the same
  argument condition.
- **Document (advisory)** — the rule is advisory: the selector only reports an explicit,
  provable literal misuse and never a shape the engine cannot resolve. The evidence is the
  documented runtime contract.
- **Manifest** — decided from package metadata (no rule of this pack).

## Per-rule evidence (5 rules)

| Rule | Layer | Status | Evidence | Source | Test |
| --- | --- | --- | --- | --- | --- |
| `NEST-WS-002` | participant contract — gateway port | Test | The effective port must be an integer; omitted calls and options-only calls select the default 0. | https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/web-sockets-controller.ts#L116-L126 | https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/test/web-sockets-controller.spec.ts#L98-L152 |
| `NEST-WS-003` | `@SubscribeMessage(name)` argument 0 | Document (advisory) | `SubscribeMessage` stores its argument as the handler's message metadata; a call without an argument registers the handler under `undefined`. | https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17 | — |
| `NEST-WS-004` | `@WebSocketGateway({ port })` argument 0 field `port` | Document (advisory) | `WebSocketGateway` reads the port from its first argument only; a `port` property inside the options object is stored but never read. | https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32 | — |
| `NEST-WS-005` | `@WebSocketGateway(port, { port })` argument 1 field `port` | Document (advisory) | New in this pass. In the two-argument call `options` is the second argument and is stored as-is (`L30-L38`); `port` is taken from `portOrOptions` only, so a `port` property in the options object is never read and the gateway keeps the first-argument port. | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38 | — |
| `NEST-WS-006` | `@SubscribeMessage('')` argument 0 | Document (advisory) | New in this pass. `SubscribeMessage` never validates its argument: it defines `MESSAGE_METADATA` with whatever was passed, and the metadata explorer copies that value into `message` for the handler binding. An empty-string or non-string literal becomes the handler's event key. `allowMissing: true` keeps a missing argument with `NEST-WS-003` so the two rules never report the same call. | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17 | — |

### Why the two new rules are advisory

Neither rule blocks. `NEST-WS-005` could only become blocking with an upstream test that drives
`WebSocketGateway(port, { port })` through a participant bootstrap and asserts the effective port;
the controller test covers the integer check, not the option field. `NEST-WS-006` has no throw
site at all — the decorator stores the value, and no upstream test asserts a rejection for an
empty event name. Both therefore stay `"advisory": true` and report only a literal, provable
misuse (`port:` written in the second argument, `''`/`42` written as an event name); any
identifier, call expression or conditional is left unresolved and stays silent.

## Deliberate zero-false-positive omissions

| Candidate | Why it stayed out |
| --- | --- |
| Gateways sharing a server with a differing `verifyClient`/`allowRequest` throw at startup (`socket-server-provider.ts#L127-L147`, paired test `test/socket-server-provider.spec.ts#L199-L228`) | The failure depends on two *separate* `@WebSocketGateway` declarations on the same port+path and on declaration order. A per-decorator selector cannot see the sibling gateway or which one is created first, and the engine has no cross-decorator pairing primitive, so the condition is documented as `NEST-WS-BP-003` instead of a rule. |
| Differing non-check options on a shared server are only warned about (`socket-server-provider.ts#L148-L158`) | Same cross-gateway problem, and the runtime only logs a warning — it never fails, so a blocking rule would be wrong even with pairing support. |
| `namespace` set on a `WsAdapter` gateway ("`WsAdapter` throws") | The throw lives in `@nestjs/platform-ws`, outside `packages/websockets` and outside this pack's dependency scope; the archived contract note that documents it (`gateway-metadata.interface.ts#L63-L64`) does not describe a throw in this package. Documented as `NEST-WS-BP-009`. |
| `@MessageBody(<number>)` / `@Ack(x)` / `@ConnectedSocket(x)` non-options non-string first argument | `createPipesWsParamDecorator` (`utils/param.utils.ts#L64-L80`) pushes a non-string, non-nil first argument into the pipes array instead of rejecting it; the failure surfaces later inside `PipesConsumer` in `@nestjs/core`, so the error is not this package's contract. Left to code review. |
| `handleConnection`/`afterInit` used as a gate, un-awaited async hooks | Behavioural and always a legal program; no throw site. Documented as `NEST-WS-BP-004` and `NEST-WS-BP-019`. |
| `cors` / `transports` / `pingInterval` / `maxHttpBufferSize` / adapter limit values | Every combination is a legal program; the choice is deployment-specific. Documented as `NEST-WS-BP-011` and `NEST-WS-BP-022`. |
| Global exception filters not applying to gateways | Documented (`docs.nestjs.com/websockets/exception-filters.md`) but a legal program — the absence of a filter binding cannot be proven from a gateway that simply expects defaults. `NEST-WS-BP-015`. |
| `BaseWsExceptionFilter({ includeCause: true })` echoing client data | Default behaviour, legal program; the payload may hold nothing sensitive. `NEST-WS-BP-016`. |
| Adapter `create`/`bindMessageHandlers` not implemented | Still an open engine gap recorded by the baseline pack (an abstract-member contract on `extends`); unchanged in this pass. |
| `port` supplied through `PORT_METADATA` by a wrapper decorator or re-assignment | Out of scope: the value is not statically resolvable at the decorator site, and a rule would false-positive on legitimate wrapper factories. |

## Scope and examples

Snippets assume `import { WebSocketGateway, SubscribeMessage, MessageBody } from '@nestjs/websockets'`.
`readValue()` stands for an opaque application value.

| Rule | Invalid | Valid neighbor | Left unresolved (advisory) |
| --- | --- | --- | --- |
| `NEST-WS-002` | `@WebSocketGateway(1.5)` | `@WebSocketGateway(3001)` | `@WebSocketGateway(Number(process.env.PORT))` |
| `NEST-WS-003` | `@SubscribeMessage()` | `@SubscribeMessage('events')` | `@SubscribeMessage(EVENTS.CREATED)` |
| `NEST-WS-004` | `@WebSocketGateway({ port: 3001 })` | `@WebSocketGateway(3001, { path: '/ws' })` | `@WebSocketGateway(readValue())` |
| `NEST-WS-005` | `@WebSocketGateway(3001, { port: 3002 })` | `@WebSocketGateway(3001, { path: '/ws' })` | `@WebSocketGateway(3001, gatewayOptions)` |
| `NEST-WS-006` | `@SubscribeMessage('')`, `@SubscribeMessage(42)` | `@SubscribeMessage('events')` | ``@SubscribeMessage(`event:${name}`)`` |

Best-practice documents split by topic: `nest-websockets/<topic>.md` for `core` (inline),
`gateways-and-adapters`, `guards-pipes-filters`, `auth-and-scaling`.
