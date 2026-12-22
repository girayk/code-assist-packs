# socket.io pack (v4)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for the
[`socket.io`](https://www.npmjs.com/package/socket.io) server, pinned to
**socket.io 4.8.4** (upstream `socketio/socket.io` commit
`c239eb5d8945cee40a696a26e4aca00016f9565f`).

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source verified
against the upstream repository at that commit (SOCKETIO-006 and SOCKETIO-007 cite the
migration guide, because lines of code cannot show a removal); every best practice cites
official Socket.IO documentation copied verbatim from the v4 docs set. See
[evidence.md](evidence.md) for the rule ledger and Engine Gaps, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory.

## Deterministic rules (10: 8 blocking, 2 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| SOCKETIO-001 | instance `emit` / `emitWithAck` arg 0 | yes | Reserved event names (`connect`, `connect_error`, `disconnect`, `disconnecting`, `newListener`, `removeListener`) throw `"<ev>" is a reserved event name` on `Server`/`Namespace`/`BroadcastOperator` receivers, including `io.to(...)`, `io.sockets`, `io.timeout(...)` and `io.local` chains. `io.of(...).emit()` is not checked: on a parent namespace without a child it runs. |
| SOCKETIO-002 | instance `emit` / `emitWithAck` arg 0 inside `on`/`once`/`use` callbacks | yes | Same reserved set on the `socket` object handed to `io.on("connection", (socket) => ...)` and to `io.use((socket, next) => ...)`; `socket.to(...)`, `socket.broadcast` and `socket.timeout(...)` chains included. |
| SOCKETIO-003 | instance `serverSideEmit` / `serverSideEmitWithAck` arg 0 | yes | The cluster-event set is different: `connect`, `connection`, `new_namespace` throw; `disconnect` is *allowed* on this path. |
| SOCKETIO-004 | `new Server(app)` arg 0 | yes | A definite function (Express app / request handler) is forwarded to `attach()` and throws `You are trying to attach socket.io to an express request handler function...`. |
| SOCKETIO-005 | instance `attach(app)` / `listen(app)` arg 0 | yes | Same guard for the explicit attach/listen calls with a definite function argument. |
| SOCKETIO-006 | removed `Server`/`Namespace` methods (`prohibit`) | yes | `origins()`, `set()` and `clients()` no longer exist since 3.0 (`TypeError: x is not a function`); the receiver set is exact so `io.of("/").adapter.rooms.set(...)` (a `Map`) is never flagged. |
| SOCKETIO-007 | removed `Socket` method in connection callbacks (`prohibit`) | yes | `socket.binary()` was removed in 3.0. `socket.set()` and `socket.get()` (removed in 1.0) are not checked, because the first parameter of a nested handler can be a `Buffer` or a `Map` with these methods; `socket.connected`, `socket.disconnected`, `socket.conn`, `socket.request`, `socket.rooms` and `socket.data` still exist and are not flagged. |
| SOCKETIO-008 | instance `attach()` / `listen()` arg 0 | yes | Calling attach/listen with no argument reaches engine.io `attach(undefined)` and throws `TypeError: Cannot read properties of undefined (reading 'listeners')`. |
| SOCKETIO-009 | instance `use` / `of.use` arg 0 | advisory | `Namespace#use(fn)` performs no validation in 4.8.4 (it only pushes into `_fns`), so a definite non-function middleware fails later at connection time instead of a documented guard. |
| SOCKETIO-010 | manifest `engines.node` | advisory | Consumer Node engine range must overlap `>=10.2.0` (`packages/socket.io/package.json` `engines.node`). |

The full engine-independent set of 50 SDK/API contracts is catalogued in
[sdk-contracts.md](sdk-contracts.md).

## Best practices (38 across 8 topics)

`core` renders inline in `guides/socketio.md`; the other topics render as
`guides/socketio/<topic>.md` with a compact index in the main guide (topic-split
mode). Each entry gives exact option names, exact event names, concrete code
patterns, edge cases, a `checklist`, and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | Explicit `http.Server` + constructor wiring, `path` parity, `serveClient`, heartbeat/`connectTimeout` sizing, WebSocket-only transport. |
| auth-and-middleware | 5 | `io.use()` + `socket.handshake.auth`, always calling `next()`, per-namespace and parent-namespace middleware, `io.engine.use()` for Express middleware, `socket.data`. |
| cors-and-security | 4 | Explicit `cors` option, CORS vs `allowRequest` + middleware, `maxHttpBufferSize` + `perMessageDeflate`, `allowEIO3`. |
| rooms-and-namespaces | 5 | Room naming and `join`, `socket.to()` sender exclusion, union `to()` + `except()` immutability, `socket.rooms` as a `Set`, namespaces and authorized dynamic namespaces. |
| delivery-and-acks | 4 | At-most-once default, client `retries` + `ackTimeout`, server→client `offset` replay, `timeout()` + ack callbacks and `emitWithAck`. |
| scaling-and-adapters | 5 | `adapter`/`io.adapter()`, sticky sessions or no long-polling, cluster-wide utility methods, emitter packages, adapter room events. |
| reconnection-and-recovery | 4 | Explicit `connectionStateRecovery` with bounded `maxDisconnectionDuration`, `socket.recovered` + resync, `skipMiddlewares` default, deliberate vs recoverable disconnects. |
| error-handling | 6 | `connect_error` from middleware, `disconnect` reasons, `socket.use()` + `error` listener, `io.close()` drain, v2/v3 API migration table, debug scopes and client counts. |

## SDK & API contract inventory

[sdk-contracts.md](sdk-contracts.md) lists 50 real static/runtime/API contracts
and breaking changes for 4.8.4 with real code patterns, failure severity, and
pinned permalinks — independent of current engine support. It also records the
Engine Gaps (regexp flags, deprecation warnings, value-dependent throws) that
the AST engine cannot prove.

## Reading the guide

With `documentation: true` (the default), a bound consumer must `Read` the
complete `guides/socketio.md` before editing source files. Read the relevant
`guides/socketio/<topic>.md` before working in that area.
