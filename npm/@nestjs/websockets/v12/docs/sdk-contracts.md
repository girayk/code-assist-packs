# `@nestjs/websockets` 12.7.3 (pack pin 12.7.2) — engine-independent SDK contracts

Scope: the code shipped by `packages/websockets` in the pinned checkout
(`5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf`, archive release `12.7.3`, pack pin `12.7.2`):
gateway decorators and metadata keys, server resolution and sharing, the adapter contract, the
WebSocket enhancer pipeline and the error payload. Every row is verified against that checkout;
line ranges are 1-based and inclusive. `@nestjs/platform-socket.io` (`IoAdapter`) and
`@nestjs/platform-ws` (`WsAdapter`) are separate packages and are only mentioned where this
package loads or types against them.

## 1. Throw sites in `packages/websockets`

| API / trigger | Condition | Error / message | Source |
| --- | --- | --- | --- |
| gateway connect (`WebSocketsController.connectGatewayToServer`) | resolved port is not an integer (`PORT_METADATA`, default `0`) | `InvalidSocketPortException(port, metatype)` → `Invalid port (<port>) in gateway <class>` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/web-sockets-controller.ts#L116-L122 |
| `WsExceptionsHandler.setCustomFilters(filters)` | `filters` is not an array | `InvalidExceptionFilterException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/exceptions/ws-exceptions-handler.ts#L44-L49 |
| gateway guard (`WsContextCreator.createGuardsFn`) | a guard resolves falsy | `WsException('Forbidden resource')` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/context/ws-context-creator.ts#L186-L205 |
| shared server (`SocketServerProvider.ensureOptionsApply`) | a later gateway on the same port+normalized path sets a different `verifyClient` or `allowRequest` | `Error` – `The gateway <name> sets "<key>", but shares the server on port <port>… and the server runs the/no "<key>" of that gateway.` (logged, then thrown; application does not start) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-server-provider.ts#L121-L147 |

## 2. Decorators and the metadata they write

| API | Metadata key written | Value / notes | Source |
| --- | --- | --- | --- |
| `@WebSocketGateway()` | `websockets:is_gateway`, `port`, `websockets:gateway_options` | marks the class; port `0`; options `{}` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/decorators/socket-gateway.decorator.ts#L34-L39 |
| `@WebSocketGateway(options)` | same three keys | first argument detected with `isObject`; port stays `0`, the object becomes the options | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/decorators/socket-gateway.decorator.ts#L28-L32 |
| `@WebSocketGateway(port, options)` | same three keys | port is the first argument verbatim (no integer check here); options is the second argument or `{}` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/decorators/socket-gateway.decorator.ts#L30-L34 |
| `@SubscribeMessage(message)` | `websockets:message_mapping` (`true`), `message` | stored on the handler function; the value is not validated | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17 |
| `@MessageBody(...)` | `PARAM_ARGS_METADATA` (`ROUTE_ARGS_METADATA`) at paramtype `PAYLOAD` | overloads: `()`, `(...pipes)`, `(propertyKey, ...pipes)`, `(propertyKey, options)`, `(options)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/decorators/message-body.decorator.ts#L89-L101 |
| `@ConnectedSocket(...pipes)` | `PARAM_ARGS_METADATA` at paramtype `SOCKET` | created by `createWsParamDecorator(WsParamtype.SOCKET)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/decorators/connected-socket.decorator.ts#L7-L9 |
| `@Ack()` | `PARAM_ARGS_METADATA` at paramtype `ACK` | its presence sets `isAckHandledManually`, which suppresses the automatic response | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/decorators/ack.decorator.ts#L26-L28 |
| `@WebSocketServer()` | `websockets:is_socket` on the property, property seeded with `null` | the native server is assigned later by `assignServerToProperties` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/decorators/gateway-server.decorator.ts#L8-L12 |
| metadata key constants | `websockets:is_gateway`, `message`, `websockets:is_socket`, `namespace`, `port`, `websockets:gateway_options`, `websockets:message_mapping` | `PARAM_ARGS_METADATA` is `ROUTE_ARGS_METADATA` from `@nestjs/common` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/constants.ts#L3-L10 |

## 3. Parameter decorator argument contracts (`createPipesWsParamDecorator`)

| Input shape | Result | Source |
| --- | --- | --- |
| first argument passes `isParameterDecoratorOptions` | used as options: `pipes: opts.pipes ?? []`, `schema: opts.schema`; no property extraction | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/utils/param.utils.ts#L48-L62 |
| first argument is `nil` or a string | used as `data` (property key) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/utils/param.utils.ts#L64-L65 |
| first argument is neither options nor nil/string | `data` stays `undefined`, the value is treated as a **pipe** (`[data, optionsOrPipe, ...pipes]`) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/utils/param.utils.ts#L76-L80 |
| second argument is options | `pipes` merged from `options.pipes` + rest; `schema` taken from the options | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/utils/param.utils.ts#L67-L71 |
| otherwise | `pipes` from `optionsOrPipe` + rest, falsy entries filtered | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/utils/param.utils.ts#L72-L75 |

## 4. Gateway discovery, binding and lifecycle order

| Stage | Contract | Source |
| --- | --- | --- |
| discovery | every module's provider wrappers are scanned; a wrapper is a gateway only when its metatype's metadata keys include `websockets:is_gateway` (so an unregistered gateway class is never connected) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-module.ts#L97-L107 |
| adapter init | the first gateway memoizes one adapter promise; every gateway awaits it, so gateways connect in declaration order | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-module.ts#L118-L129 |
| default adapter | without a registered adapter, `IoAdapter` is imported from `@nestjs/platform-socket.io` and `forceCloseConnections` is copied from the application options | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-module.ts#L168-L185 |
| client acceptance | `rejectClients()` before gateways register, `acceptClients()` after lifecycle hooks; while rejecting, the connection handler closes the client before any gateway hook runs | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/web-sockets-controller.ts#L278-L287 |
| handler discovery | `GatewayMetadataExplorer.explore` walks method names of the prototype and keeps methods whose function carries `websockets:message_mapping` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/gateway-metadata-explorer.ts#L25-L44 |
| manual ack detection | `hasAckDecorator` reads `PARAM_ARGS_METADATA` of the handler and checks for paramtype `ACK` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/gateway-metadata-explorer.ts#L59-L80 |
| enhancer order | `WsContextCreator.create` wraps each handler: exception filter → guards → interceptors → pipes (`createGuardsFn` throws `WsException(FORBIDDEN_MESSAGE)`) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/context/ws-context-creator.ts#L150-L172 |
| `afterInit` | subscribed when the gateway defines `afterInit`; bound to the init stream (`instance.afterInit.bind(instance)`) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/web-sockets-controller.ts#L315-L319 |
| `handleConnection` | bound directly (`instance.handleConnection.bind(instance)`) to the connection stream — no enhancers, and the call is not awaited | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/web-sockets-controller.ts#L321-L336 |
| `handleDisconnect` | bound to the disconnect stream with per-client de-duplication (`WeakSet` of handled clients); the adapter may pass a reason | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/web-sockets-controller.ts#L338-L360 |
| request-scoped gateway | hooks are resolved per connection through `injector.loadPerContext`; a hook declared as a class property only exists on that per-connection instance | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/web-sockets-controller.ts#L522-L560 |
| `@WebSocketServer()` assignment | `assignServerToProperties` scans for `websockets:is_socket` properties and sets them to the server after it exists | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/web-sockets-controller.ts#L801-L810 |

## 5. Server resolution, sharing and path / namespace rules

| Rule | Contract | Source |
| --- | --- | --- |
| server identity | a server is looked up by `{ port, path: normalizeServerPath(options.path) }`; an existing one is reused | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-server-provider.ts#L37-L59 |
| first gateway owns options | the first gateway on a port+path creates the server; later gateways reuse it and their differing options are dropped with a warning | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-server-provider.ts#L127-L158 |
| connection checks | `verifyClient` / `allowRequest` differing on a shared server is an error, not a warning | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-server-provider.ts#L139-L147 |
| adapter payload | `namespace` and `server` are stripped before the options reach `adapter.create(port, options)`; `path` is normalized first | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-server-provider.ts#L61-L75 |
| no listener | port `0`, no HTTP server and an adapter without `httpServer` supporting `createWithoutListener` → server created without listening, with a log line | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-server-provider.ts#L104-L119 |
| namespace key | `{ port, path, namespace: addLeadingSlash(namespace) }`; gateways on the same namespace share one host and its connection/disconnection streams | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-server-provider.ts#L161-L201 |
| root namespace | `'/'` shares the streams of the gateways without a namespace | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-server-provider.ts#L188-L198 |
| path normalization | `path` is normalized only when it is a string (`events`, `/events`, `/events/` are one server); a non-string is passed through | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-server-provider.ts#L215-L223 |
| namespace validation | a string namespace gets a leading slash; a `RegExp` is returned untouched | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-server-provider.ts#L225-L230 |

## 6. Adapter contract (`AbstractWsAdapter`)

| Member | Contract | Source |
| --- | --- | --- |
| constructor | accepts an `INestApplicationContext` (resolves the underlying HTTP server), an HTTP server object, or nothing | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/adapters/ws-adapter.ts#L29-L38 |
| `bindClientConnect(server, cb)` | `server.on('connection', cb)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/adapters/ws-adapter.ts#L40-L42 |
| `bindClientDisconnect(client, cb)` | `client.once('disconnect', cb)` when available, otherwise `client.on('disconnect', cb)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/adapters/ws-adapter.ts#L44-L50 |
| `closeClient(client)` | `terminate()` (ws) → `conn.close()` (socket.io) → `close()`, in that order of availability | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/adapters/ws-adapter.ts#L58-L70 |
| `close(server)` | awaits `server.close(resolve)` when callable | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/adapters/ws-adapter.ts#L72-L75 |
| `dispose()` | optional adapter-wide cleanup, awaited after every server is closed | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/adapters/ws-adapter.ts#L77 |
| `create(port, options)` | abstract | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/adapters/ws-adapter.ts#L79 |
| `createWithoutListener(options)` | optional; used for a port-less gateway in an app without an HTTP server | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/adapters/ws-adapter.ts#L88 |
| `bindMessageHandlers(client, handlers, transform)` | abstract; `transform(data)` returns the Observable that runs the handler through the enhancers | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/adapters/ws-adapter.ts#L89-L93 |
| `forceCloseConnections` | accessor copied from the application's `NestApplicationOptions` when the adapter is initialized | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-module.ts#L169-L174 |

## 7. Exception payload and filters

| Case | Behaviour | Source |
| --- | --- | --- |
| `new WsException('text')` | `message` is the string; `getError()` returns the original value | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/errors/ws-exception.ts#L3-L27 |
| `WsException` with a string/object error | payload `{ status: 'error', message, cause? }`; an object error is emitted as-is under the `exception` event | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/exceptions/base-ws-exception-filter.ts#L117-L150 |
| any other exception | payload `{ status: 'error', message: 'Internal server error', cause? }` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/exceptions/base-ws-exception-filter.ts#L151-L169 |
| `includeCause` option | default `true`; the client's message object is echoed as `cause: { pattern, data }` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/exceptions/base-ws-exception-filter.ts#L65-L105 |
| default `causeFactory` | drops `data` when it holds binary values anywhere (Buffer, ArrayBuffer, views, Blob) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/exceptions/base-ws-exception-filter.ts#L32-L63 |
| native `ws` client | receives `JSON.stringify({ event, data })` through `client.send`; socket.io receives `client.emit(event, payload)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/exceptions/base-ws-exception-filter.ts#L186-L201 |
| unserializable cause | the payload is re-sent without `cause` instead of failing | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/exceptions/base-ws-exception-filter.ts#L203-L224 |
| custom filter dispatch | custom filters run first; their promise is awaited; otherwise the base filter handles the exception (when a client exists) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/exceptions/ws-exceptions-handler.ts#L28-L66 |

## 8. Shutdown ordering and gateway options

| Contract | Detail | Source |
| --- | --- | --- |
| shutdown order | `SocketModule.close()` rejects new clients, awaits `adapter.close(server)` for every server, then `adapter.dispose?.()` and clears the container | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/socket-module.ts#L148-L166 |
| documentation order | gateways close after `onModuleDestroy()` / `beforeApplicationShutdown()` and before `onApplicationShutdown()` in a `NestFactory.create()` application | https://docs.nestjs.com/websockets/adapter.md |
| `path` default | `"/socket.io"` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/interfaces/gateway-metadata.interface.ts#L13-L17 |
| `serveClient` default | `true` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/interfaces/gateway-metadata.interface.ts#L19-L22 |
| timeout defaults | `connectTimeout` 45 000 ms, `pingTimeout` 20 000 ms, `pingInterval` 25 000 ms, `upgradeTimeout` 10 000 ms | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/interfaces/gateway-metadata.interface.ts#L33-L52 |
| `maxHttpBufferSize` default | `1e6` (1 MB) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/interfaces/gateway-metadata.interface.ts#L53-L57 |
| `allowRequest` | socket.io-only handshake hook; `WsAdapter` does not call it and refuses a gateway that sets it without `verifyClient` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/interfaces/gateway-metadata.interface.ts#L58-L69 |
| transport defaults | `transports` `["polling","websocket"]`, `allowUpgrades` `true`, `allowEIO3` `false`, `destroyUpgrade` `true`, `destroyUpgradeTimeout` 1 000 ms | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/interfaces/gateway-metadata.interface.ts#L70-L124 |
| concurrency default | `DEFAULT_MAX_CONCURRENT_MESSAGES = 1000` messages of one client handled at the same time | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/constants.ts#L17-L18 |
| adapter limits (documented) | `IoAdapter`: `maxConcurrentMessages` 1000, `maxWaitingMessages` 10000; `WsAdapter`: `maxPayload` 1 MiB (close code 1009), `maxSendBufferSize` 128 MiB; a non-numeric value falls back to its default | https://docs.nestjs.com/websockets/adapter.md |
| socket events | `connection`, `disconnect`, `close`, `error` constants used by the adapter helpers | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/constants.ts#L12-L15 |
| package shape | ESM-only (`type: module`), no `engines` field, `@nestjs/platform-socket.io` peer is optional | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/package.json#L17-L54 |
