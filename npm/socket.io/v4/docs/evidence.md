# socket.io v4 evidence ledger

Pinned release: **socket.io 4.8.4**. Upstream: `socketio/socket.io`, commit
`c239eb5d8945cee40a696a26e4aca00016f9565f` (paths below are relative to the
repository root, so `lib/socket.ts` means
`packages/socket.io/lib/socket.ts`, and `packages/engine.io/...` is the sibling
package in the same monorepo). All `blob/<SHA>` URLs in `pack.json` were checked
against a checkout at that exact commit; every line anchor is within the cited
file's length. Documentation claims cite the published v4 docs pages copied
verbatim from the docs URL list (`docs/v4/...` slugs below).

## Deterministic rule evidence

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| SOCKETIO-001 (blocking, reproduced) | `lib/socket-types.ts#L39-L51` (reserved set); `lib/broadcast-operator.ts#L213-L215` (guard reached by `io.emit`, `io.to(...).emit`, `io.timeout(...).emit` through `lib/namespace.ts#L462-L470`); `lib/broadcast-operator.ts#L324-L340` and `lib/socket.ts#L294-L311` (`emitWithAck` delegates to `emit`) | `test/namespaces.ts#L388-L394` (`expect(() => io.emit("connect")).to.throwException(/"connect" is a reserved event name/)`) | Emit-path reserved set: `connect`, `connect_error`, `disconnect`, `disconnecting`, `newListener`, `removeListener`. Error text: `"<ev>" is a reserved event name`. |
| SOCKETIO-002 (blocking, reproduced) | `lib/socket.ts#L235-L245` (guard at `#L239-L241`); `lib/socket-types.ts#L39-L51` | `test/socket.ts#L880-L891` (`expect(() => s.emit("connect_error")).to.throwException(/"connect_error" is a reserved event name/)`, inside `io.on("connection", (s) => ...)`) | Same set on the `Socket` handed to `io.on("connection", (socket) => ...)` and `io.use((socket, next) => ...)`; selector uses callback-parameter tracking with `param: 0`. |
| SOCKETIO-003 (blocking, reproduced) | `lib/namespace.ts#L64-L66` (cluster reserved set); `lib/namespace.ts#L543-L545` (guard); `lib/namespace.ts#L569-L590` (`serverSideEmitWithAck` → `serverSideEmit`); `lib/index.ts#L1003-L1010` (`io.serverSideEmit` → `this.sockets.serverSideEmit`) | — (no dedicated upstream test; the emit-path reserved test above is the closest coverage) | Cluster reserved set: `connect`, `connection`, `new_namespace`. Note the sets differ: `disconnect` is **allowed** on `serverSideEmit` (smoke `SOCKETIO-003 neighbor/disconnect-is-allowed-on-serverSideEmit`), and `new_namespace` is allowed on `emit`. |
| SOCKETIO-004 (blocking, reproduced) | `lib/index.ts#L485-L495` (`if ("function" == typeof srv) throw new Error(msg)`); `lib/index.ts#L343-L344` (constructor forwards a truthy `srv` to `attach`) | — (no test in `packages/socket.io/test/*.ts` matches the message) | `new Server(fn)` throws `You are trying to attach socket.io to an express request handler function. Please pass a http.Server instance.` only when arg 0 is a definite function. |
| SOCKETIO-005 (blocking, reproduced) | `lib/index.ts#L485-L495`; `lib/index.ts#L471-L477` (`listen` delegates to `attach`) | — (same) | Same guard for explicit `io.attach(fn)` / `io.listen(fn)`. |
| SOCKETIO-006 (blocking, reproduced) | `docs/v4/migrating-from-2-x-to-3-0/` (states the removals); `lib/index.ts#L346-L348` (`cors` middleware replaces `origins`); `lib/index.ts#L1042-L1044` and `lib/namespace.ts#L606` (`allSockets()` replaces `clients(cb)`); `lib/namespace.ts#L141-L144` (`sockets` Map replaces `Namespace.connected`) | — | `origins`, `set` and `clients` appear nowhere on `Server` or `Namespace` in the pinned `lib/*.ts` tree (only internal `Map#set` calls). Calling them throws `TypeError: x is not a function`. |
| SOCKETIO-007 (blocking, reproduced) | `docs/v4/migrating-from-2-x-to-3-0/` (`Socket.binary()` is removed); `lib/socket.ts#L889-L930` (the getters that *do* exist: `disconnected`, `request`, `conn`, `rooms`) | — | `binary`, `set` and `get` methods appear nowhere in `lib/socket.ts`. The rule checks only `binary`: `set` and `get` also exist on a `Buffer` or a `Map` that a client sends, and the engine takes the first parameter of a nested `socket.on()` handler for the socket. `socket.connected` (`lib/socket.ts#L127`), `socket.disconnected` (`#L889-L891`), `socket.conn`, `socket.request`, `socket.rooms`, `socket.data` and `socket.use` (`#L853-L856`) exist and must never be flagged. |
| SOCKETIO-008 (blocking, reproduced) | `lib/index.ts#L485-L519` (`attach`); `lib/index.ts#L596-L602` (`initEngine`); `packages/engine.io/lib/engine.io.ts#L59-L65` (`attach` helper); `packages/engine.io/lib/server.ts#L971-L981` | — | `io.attach()` → `attach(undefined, opts)` → `engine.attach(undefined)` → `server.listeners("request")` at `packages/engine.io/lib/server.ts#L981` → `TypeError: Cannot read properties of undefined (reading 'listeners')`. |
| SOCKETIO-009 (advisory) | `lib/namespace.ts#L219-L227` (`use` only does `this._fns.push(fn)`); `lib/index.ts#L879-L887` (`io.use` → `this.sockets.use`) | — | No validation and no documented throw: a non-function middleware is stored and fails later at connection time. |
| SOCKETIO-010 (advisory) | `packages/socket.io/package.json#L81-L83` (`"engines": { "node": ">=10.2.0" }`) | — (manifest requirement) | The consumer `engines.node` range must overlap `>=10.2.0` (`intersects` semantics: `>=8.0.0` is accepted, `>=6 <10` is flagged). |

Selector-shape reference: the emit reserved-event rule matches `emit` and
`emitWithAck` on the server, on `sockets`, `local` and `volatile`, and after the
steps `to`, `in`, `except`, `timeout` and `compress`
(`lib/broadcast-operator.ts#L48-L113` returns a new operator per step, and
`Server` getters `local`/`sockets` at `lib/index.ts#L233-L238`, `#L1082-L1084`
yield the same reserved-set guard). A wildcard such as `*.emit` is wrong here:
`io.engine`, `io.httpServer`, `adapter` and `socket.conn` are plain event emitters
that accept these names. `of` is left out for `emit`, because
`io.of(regexp).emit()` runs without a guard while no child namespace exists
(`lib/parent-namespace.ts#L54-L63`).

### Why SOCKETIO-004 and SOCKETIO-005 block

The guard (`lib/index.ts#L489-L494`) is the first statement of `attach()` and has
no other condition, and the constructor passes every function to `attach()`. There
is no paired upstream test in `packages/socket.io/test/*.ts`, but the failure was
reproduced with the published package for arrow functions, function declarations,
classes and an Express app. The argument test is `notFunction` with
`allowMissing: true`, so an identifier (`new Server(app)` where `app` comes from
`express()`) stays uncertain and produces no finding.

### Why SOCKETIO-009 is advisory

`Namespace#use(fn)` (`lib/namespace.ts#L219-L227`) performs no validation: it
pushes the argument into `this._fns` and returns `this`. There is therefore no
throw message to quote, and the failure surfaces later when the stored value is
invoked. The rule only flags a definite non-function literal (`{kind:"function"}`
with `allowMissing: true`) and is advisory, so unknown values stay silent.

### What SOCKETIO-008 reports (blocking)

`io.attach()` with no argument has no valid interpretation: `attach(undefined)`
reaches engine.io's `attach()` helper (`packages/engine.io/lib/engine.io.ts#L59-L65`)
which calls `engine.attach(server, options)` unconditionally, and
`packages/engine.io/lib/server.ts#L981` dereferences `server.listeners("request")`.
The resulting `TypeError` was reproduced with the published package.
The rule uses the `{kind:"present"}` contract on argument 0 of `attach`/`listen`,
which is satisfied by any unresolved identifier (so `io.attach(srv)` is silent)
and only fires for a missing/`undefined`/`null` first argument.

## Engine Gaps

Real 4.8.4 contracts the current AST engine cannot express cleanly. Each gap is
probed by the `GAP ...` cases of the smoke runner (`tools/smoke-socket.io.cjs`),
which assert that no finding is produced, so they stay silent instead of risky.

| # | Contract | Why the engine cannot express it cleanly | Evidence |
| --- | --- | --- | --- |
| 1 | `io.of(/^\/dynamic-\d+$/g)` / `y` throws `stateful regular expressions are not supported` | `argumentContract` tests only understand string/number/boolean literals; a regex literal value resolves to an unresolved value, so the flags (`global`/`sticky`) are not observable. | `lib/index.ts#L785-L790`; `test/namespaces.ts#L772-L784`; smoke `GAP stateful-regexp-in-io.of`. |
| 2 | `socket.emit("disconnect")` inside a handler defined elsewhere: `function handler(socket) {...}; io.on("connection", handler)` | Callback-parameter tracking only recognizes an inline arrow/function expression that is a direct argument of the call; a referenced function declaration is not linked to the `connection` event. | `src/sites.ts` `receiver` callback branch; smoke `GAP detached-connection-handler`. |
| 3 | CommonJS call of the module: `require("socket.io")(app)` as the first statement | `const { Server } = require("socket.io")` is tracked, but the argument of a direct call of the module value is not checked. | `src/sites.ts` `receiver`. |
| 4 | `namespace.connected` (removed v2 object) | A `kind: "member"` check cannot separate a `Namespace` receiver from the socket receiver, because the receiver of a `connection` callback is attributed to `socket.io#Server` (base origin). Flagging a member named `connected` would also flag the valid `socket.connected`. | `lib/namespace.ts#L141-L144`; `lib/socket.ts#L127`; smoke `GAP namespace-connected-property`. |
| 5 | `io.of(regexp).fetchSockets()` throws `fetchSockets() is not supported on parent namespaces`; `allSockets()` without adapter throws `No adapter for this namespace...` | Both throws depend on the runtime class of the receiver (a `ParentNamespace`), which static origin resolution does not provide for the result of `io.of(regexp)`. | `lib/parent-namespace.ts#L101-L108`; `lib/broadcast-operator.ts#L341-L354`; smoke `GAP parent-namespace-fetchSockets`. |
| 6 | `io.of()` with no argument yields the namespace `/undefined`; `socket.join()` with no argument joins the room `undefined`; `socket.emit()` with no argument sends an event named `undefined` | None of these has a runtime guard — they are silently wrong rather than throwing — so they are documented in `sdk-contracts.md` instead of shipped as rules. | `lib/index.ts#L809`; `lib/socket.ts#L461-L468`; `lib/socket.ts#L235-L242`. |
| 7 | `socket.join("room").leave("room")` chaining (the JSDoc at `lib/socket.ts#L479` suggests chaining) | `join`/`leave` return `Promise<void> | void` (`lib/socket.ts#L461-L468`, `#L485-L489`); return types are not modelled, so a chained call cannot be proven invalid by the AST engine. | `lib/socket.ts#L461-L489`. |
| 8 | `@deprecated` live APIs: `io.allSockets()`, `io.of(nsp).allSockets()`, `io.to(...).allSockets()` | Deprecation is only a JSDoc annotation; no runtime behaviour distinguishes them. | `lib/index.ts#L1036-L1044`; `lib/broadcast-operator.ts#L341-L354`; `lib/namespace.ts#L600-L610`. |
| 9 | Reserved event emitted inside a branch: `if (flag) io.emit("disconnect")` | A call in a conditional branch is evaluated as uncertain by the engine (deliberate false-negative policy). A call inside a function is checked. | smoke `GAP branch-wrapped-reserved-emit`. |
| 10 | Aliased/destructured receivers: `const nsp = io.of("/n"); const { emit } = nsp; emit("disconnect")` | Origin resolution follows property-access chains and const initializers, not destructured callables. | `src/sites.ts` `receiver`. |

### Verified contracts delivered as best practices only (no runtime rejection)

- `maxHttpBufferSize` / `perMessageDeflate` / `connectTimeout` / `pingInterval` /
  `pingTimeout` / `serveClient` / `allowEIO3` options (SOCKETIO-BP-003, BP-004,
  BP-013, BP-014): documented defaults with behaviour trade-offs, no throw.
- `skipMiddlewares` default merge (SOCKETIO-BP-031): `lib/index.ts#L329-L336`
  fills `skipMiddlewares: true` together with
  `maxDisconnectionDuration: 2 * 60 * 1000`; the option is a security-relevant
  default but not a type error.
- `socket.rooms` iteration (SOCKETIO-BP-018), `socket.to()` sender exclusion
  (BP-016), immutable `to()`/`in()`/`except()` operators (BP-017), sticky
  sessions (BP-025) and delivery guarantees (BP-020..BP-022): runtime behaviour
  and architecture, not statically provable API misuse.

## Best-practice source verification

Documentation claims were checked against the v4 docs pages (offline mirror of
the published pages; the `docs/v4/...` slugs below are the page paths):

| Claim | Verified page |
| --- | --- |
| `path` default `/socket.io/`, must match the client | `docs/v4/server-options/` |
| `serveClient` default `true`, serves `socket.io.js`, `socket.io.min.js`, `socket.io.msgpack.min.js` | `docs/v4/server-options/` |
| `connectTimeout` default `45000` | `docs/v4/server-options/` |
| `pingInterval` default `25000`, `pingTimeout` default `20000` (raised in 4.0.0), `ping timeout` reason | `docs/v4/server-options/` |
| `maxHttpBufferSize` default `1e6`; `perMessageDeflate` off by default, `threshold` default `1024` | `docs/v4/server-options/` |
| `allowEIO3` default `false`, `Unsupported protocol version` | `docs/v4/server-options/` |
| `cors` option and the `cors` package options (`origin`, `methods`, `allowedHeaders`, `exposedHeaders`, `credentials`, `maxAge`) | `docs/v4/handling-cors/`, `docs/v4/server-options/` |
| CORS applies only to browsers and only to HTTP long-polling; use `allowRequest` for real restriction | `docs/v4/handling-cors/` |
| Middlewares run in order, first `next(err)` short-circuits, client receives `connect_error` with `err.message`/`err.data` | `docs/v4/middlewares/` |
| Always call `next()`; the socket is not connected during middleware (no `disconnect` emitted) | `docs/v4/middlewares/` |
| Express middleware via `io.engine.use()` since 4.6.0; `req._query.sid === undefined` for handshake-only | `docs/v4/middlewares/` |
| `socket.handshake.auth` carries client `auth`; `socket.data`; `disconnect`/`disconnecting` reason table; `socket.use()` + `error` event | `docs/v4/server-socket-instance/` |
| Rooms are server-only; joined rooms are left automatically; `disconnecting` still sees the rooms; `create-room`/`delete-room`/`join-room`/`leave-room` adapter events; `adapter.rooms`/`adapter.sids` | `docs/v4/rooms/` |
| Chained `to()` is a union and delivers once; `socket.to(room)` excludes the sender; `except()` | `docs/v4/rooms/` |
| Dynamic namespaces from RegExp or function; parent namespace `use()`/`emit()`; `cleanupEmptyChildNamespaces` since 4.6.0; prefer function form for authorization | `docs/v4/namespaces/` |
| Message ordering guaranteed; at-most-once by default with no server buffer; client `retries` + `ackTimeout`; server-to-client at-least-once with persisted ids and an `auth` offset | `docs/v4/delivery-guarantees` |
| `emit-cheatsheet` acknowledgement/timeout variants for socket, room, namespace and cross-server | `docs/v4/emit-cheatsheet/`, `docs/v4/broadcasting-events/` |
| Connection state recovery is opt-in; recovery is not always successful; `maxDisconnectionDuration`; `skipMiddlewares` caution; Redis Pub/Sub adapter unsupported, Redis Streams/Mongo supported | `docs/v4/connection-state-recovery` |
| Server-side recovery needs at least one emitted event to initialise the offset; `socket.recovered` on client and server | `docs/v4/connection-state-recovery` |
| Client buffers events while disconnected; `reconnection`, `reconnectionDelay` 1000, `reconnectionDelayMax` 5000, `randomizationFactor`, `retries`, `ackTimeout`, `auth`, `transports`, `withCredentials` | `docs/v4/client-offline-behavior/`, `docs/v4/client-options/` |
| Replace the in-memory adapter; `io.of("/").adapter`; `io.adapter()` warning; emitters and utility methods (`socketsJoin`, `socketsLeave`, `disconnectSockets`, `serverSideEmit`) | `docs/v4/adapter/` |
| `createAdapter(pubClient, subClient)` with `redis`/`ioredis`/cluster; sharded Pub/Sub via `shardedSubscribers: true` | `docs/v4/redis-adapter/` |
| Sticky sessions / session affinity for long-polling; `ip_hash`, cookie affinity, Ingress, HAProxy, Traefik; sticky sessions unnecessary with WebSocket-only | `docs/v4/using-multiple-nodes/` |
| v2→v3 removals: `origins` → `cors`, `io.set` removed, `Namespace.connected` → `sockets` Map, `Socket.rooms` is a Set, `Socket.binary()` removed, `Namespace.clients()` → `allSockets()` | `docs/v4/migrating-from-2-x-to-3-0/` |
| v3→v4: mutable `to()` fixed, `except()`, `to(array)`, utility methods, `pingTimeout` default raised | `docs/v4/migrating-from-3-x-to-4-0/` |
| `DEBUG=socket.io*` / `DEBUG=socket.io:client*` scopes, `localStorage.debug` | `docs/v4/logging-and-debugging/` |
| `io.close()` disconnects every socket (`server shutting down`), closes adapters/engine/httpServer | `docs/v4/server-api/`, `docs/v4/server-instance/` |
