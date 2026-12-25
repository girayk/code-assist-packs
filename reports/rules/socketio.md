# Rules for socket.io

This page shows the evidence for each of the 10 rules for `socket.io`. The rules were reviewed for release 4.8.4. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 8 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`SOCKETIO-001`](#socketio-001) | Error | Catches known mistakes, decides in real code | 68 | 307 | 0 | 0 | 0 | 6 of 6 |
| [`SOCKETIO-002`](#socketio-002) | Error | Catches known mistakes, decides in real code | 48 | 66 | 0 | 0 | 0 | 9 of 9 |
| [`SOCKETIO-003`](#socketio-003) | Error | Catches known mistakes, decides in real code | 1 | 4 | 0 | 0 | 0 | 6 of 6 |
| [`SOCKETIO-004`](#socketio-004) | Error | Catches known mistakes, decides in real code | 21 | 173 | 0 | 0 | 0 | 12 of 12 |
| [`SOCKETIO-005`](#socketio-005) | Error | Catches known mistakes, decides in real code | 1 | 8 | 0 | 0 | 0 | 18 of 18 |
| [`SOCKETIO-006`](#socketio-006) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 69 of 69 |
| [`SOCKETIO-007`](#socketio-007) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`SOCKETIO-008`](#socketio-008) | Error | Catches known mistakes, decides in real code | 6 | 3 | 0 | 0 | 0 | 18 of 18 |
| [`SOCKETIO-009`](#socketio-009) | Warning | Catches known mistakes, decides in real code | 26 | 23 | 0 | 0 | 0 | 18 of 18 |
| [`SOCKETIO-010`](#socketio-010) | Warning | Catches known mistakes, decides in real code | 76 | 0 | 0 | 0 | 0 | 3 of 3 |

## SOCKETIO-001

emit() throws, and emitWithAck() rejects with, Error("&lt;event>" is a reserved event name) when the event name is one of connect, connect_error, disconnect, disconnecting, newListener, removeListener. Guard: lib/broadcast-operator.ts#L213-L215, reached by io.emit, io.to(...).emit and io.timeout(...).emit (io.emit through lib/namespace.ts#L462-L470). ([source](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 68 checks passed and 307 stayed open. The rule reached a decision in 17 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 4.8.1: 2 of 2, [RajivAnandKhanal/LatitudeLord](https://github.com/RajivAnandKhanal/LatitudeLord/tree/9922a035bf33aed9b407bdb2959bb8e12a4907ab) with release 4.8.3: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 4.8.4: 2 of 2).

## SOCKETIO-002

Socket#emit() throws, and Socket#emitWithAck() rejects with, Error("&lt;event>" is a reserved event name) for the reserved set connect, connect_error, disconnect, disconnecting, newListener, removeListener (lib/socket.ts#L239-L241, lib/socket-types.ts#L39-L51). ([source](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 48 checks passed and 66 stayed open. The rule reached a decision in 12 repositories.
- **New projects:** 35 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 4.8.1: 3 of 3, [RajivAnandKhanal/LatitudeLord](https://github.com/RajivAnandKhanal/LatitudeLord/tree/9922a035bf33aed9b407bdb2959bb8e12a4907ab) with release 4.8.3: 3 of 3, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 4.8.4: 3 of 3).

## SOCKETIO-003

serverSideEmit() throws, and serverSideEmitWithAck() rejects with, Error("&lt;event>" is a reserved event name) when the event name is connect, connection or new_namespace (guard: lib/namespace.ts#L543-L545; serverSideEmitWithAck delegates at #L569-L590, io.serverSideEmit at lib/index.ts#L1003-L1010). ([source](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L64-L66))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 4 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 4.8.1: 2 of 2, [RajivAnandKhanal/LatitudeLord](https://github.com/RajivAnandKhanal/LatitudeLord/tree/9922a035bf33aed9b407bdb2959bb8e12a4907ab) with release 4.8.3: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 4.8.4: 2 of 2).

## SOCKETIO-004

When the constructor receives a function it forwards it to attach() (lib/index.ts#L343-L344) which throws Error: You are trying to attach socket.io to an express request handler function. Please pass a http.Server instance. ([source](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 21 checks passed and 173 stayed open. The rule reached a decision in 10 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 12 of 12 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 4.8.1: 4 of 4, [RajivAnandKhanal/LatitudeLord](https://github.com/RajivAnandKhanal/LatitudeLord/tree/9922a035bf33aed9b407bdb2959bb8e12a4907ab) with release 4.8.3: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 4.8.4: 4 of 4).

## SOCKETIO-005

attach() (and listen(), which delegates at lib/index.ts#L471-L477) throw Error: You are trying to attach socket.io to an express request handler function. Please pass a http.Server instance. when the first argument is a function. ([source](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 8 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 18 of 18 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 4.8.1: 6 of 6, [RajivAnandKhanal/LatitudeLord](https://github.com/RajivAnandKhanal/LatitudeLord/tree/9922a035bf33aed9b407bdb2959bb8e12a4907ab) with release 4.8.3: 6 of 6, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 4.8.4: 6 of 6).

## SOCKETIO-006

origins(), set() and clients() were removed in Socket.IO 3.0 and Server and Namespace have no such methods in 4.8.4. Calling them throws TypeError: io.set is not a function. ([source](https://socket.io/docs/v4/migrating-from-2-x-to-3-0/#ioset-is-removed))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 69 of 69 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 4.8.1: 23 of 23, [RajivAnandKhanal/LatitudeLord](https://github.com/RajivAnandKhanal/LatitudeLord/tree/9922a035bf33aed9b407bdb2959bb8e12a4907ab) with release 4.8.3: 23 of 23, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 4.8.4: 23 of 23).

## SOCKETIO-007

Socket#binary() was removed in Socket.IO 3.0. Calling it throws TypeError: socket.binary is not a function. ([source](https://socket.io/docs/v4/migrating-from-2-x-to-3-0/#socketbinary-is-removed))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 4.8.1: 4 of 4, [RajivAnandKhanal/LatitudeLord](https://github.com/RajivAnandKhanal/LatitudeLord/tree/9922a035bf33aed9b407bdb2959bb8e12a4907ab) with release 4.8.3: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 4.8.4: 4 of 4).

## SOCKETIO-008

attach()/listen() with no server argument reach initEngine (lib/index.ts#L596-L602) and engine.io attach (packages/engine.io/lib/engine.io.ts#L59-L65), which calls server.listeners("request") and throws TypeError: Cannot read properties of undefined (reading 'listeners'). ([source](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/engine.io/lib/server.ts#L971-L981))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 3 stayed open. The rule reached a decision in 5 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 18 of 18 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 4.8.1: 6 of 6, [RajivAnandKhanal/LatitudeLord](https://github.com/RajivAnandKhanal/LatitudeLord/tree/9922a035bf33aed9b407bdb2959bb8e12a4907ab) with release 4.8.3: 6 of 6, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 4.8.4: 6 of 6).

## SOCKETIO-009

Namespace#use(fn) only pushes the argument into this._fns (lib/namespace.ts#L219-L227, reached from io.use() at lib/index.ts#L879-L887) without validating it, so a non-function middleware fails later at connection time instead of throwing a documented error. ([source](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 26 checks passed and 23 stayed open. The rule reached a decision in 19 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 18 of 18 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 4.8.1: 6 of 6, [RajivAnandKhanal/LatitudeLord](https://github.com/RajivAnandKhanal/LatitudeLord/tree/9922a035bf33aed9b407bdb2959bb8e12a4907ab) with release 4.8.3: 6 of 6, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 4.8.4: 6 of 6).

## SOCKETIO-010

The consumer Node.js engine declaration must overlap the range supported by socket.io 4.8.4 (engines.node ">=10.2.0"). ([source](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 76 checks passed and 0 stayed open. The rule reached a decision in 71 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 4.8.1: 1 of 1, [RajivAnandKhanal/LatitudeLord](https://github.com/RajivAnandKhanal/LatitudeLord/tree/9922a035bf33aed9b407bdb2959bb8e12a4907ab) with release 4.8.3: 1 of 1, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 4.8.4: 1 of 1).

[All rules](../rules.md)
