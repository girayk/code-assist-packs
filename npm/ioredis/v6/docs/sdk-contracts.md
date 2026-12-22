# ioredis 6.2.0 SDK & runtime contracts (46 contracts)

An **engine-independent** inventory of the runtime contracts the `ioredis`
6.2.0 package enforces, independent of what the deterministic engine can
express today. Every row carries a code pattern, the failure it produces and a
permalink pinned to `redis/ioredis` commit `e41374b52a2c86973ec4ce1c2e81672392eb815e`.

**Failure vocabulary**

| Term | Meaning |
| --- | --- |
| `throws` | synchronous exception at construction or definition time |
| `rejects` | the returned promise rejects |
| `silent` | no error; the batch never runs or the option is ignored |
| `breaking` | behaviour that differs from what the option name suggests |

**Total: 46 contracts** — 17 client construction and connection options, 9
pipelining and transactions, 12 cluster and sentinel, 8 commands, scripts,
packaging and errors.

## Contracts

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-01 | `new Redis()` opens the connection during construction | `const r = new Redis()` | resolves: connects immediately unless `lazyConnect: true` | [README.md#L139-L141](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L139-L141) |
| C-02 | A `redis://` connection string is parsed as the first argument | `new Redis('redis://:pw@127.0.0.1:6380/4')` | safe: credentials, db and TLS come from the URL | [README.md#L157-L168](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L157-L168) |
| C-03 | Only `rediss://` turns on TLS for a URL | `new Redis('rediss://redis.example.com')` | safe: TLS enabled; a `rediss://` string in `host` is not a TLS URL | [README.md#L1040-L1041](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L1040-L1041) |
| C-04 | `replyMapping: 'resp3'` requires protocol 3 | `new Redis({ replyMapping: 'resp3', protocol: 2 })` | throws `The "resp3" replyMapping is only supported with protocol 3` | [lib/Redis.ts#L1486-L1490](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) |
| C-05 | Protocol defaults to 3 and replyMapping to `legacy` | `new Redis()` | safe: RESP3 transport with RESP2-compatible reply shapes | [lib/redis/RedisOptions.ts#L387-L388](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/RedisOptions.ts#L387-L388) |
| C-06 | `himportFieldsets` must be an array | `new Redis({ himportFieldsets: {} })` | throws TypeError `himportFieldsets must be an array` | [lib/himport/HimportCoordinator.ts#L90-L92](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L92) |
| C-07 | Each HIMPORT fieldset must be an object with a string/Buffer name and array fields | `himportFieldsets: ['x']` | throws TypeError `Each HIMPORT fieldset must be an object` | [lib/himport/HimportCoordinator.ts#L96-L108](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L96-L108) |
| C-08 | HIMPORT fieldset names must be unique after binary canonicalization | two fieldsets named `same` | throws TypeError `Duplicate HIMPORT fieldset name` | [lib/himport/HimportCoordinator.ts#L111-L113](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L111-L113) |
| C-09 | Every HIMPORT field must be a string or Buffer | `fields: [1]` | throws TypeError `Each HIMPORT field must be a string or Buffer` | [lib/himport/HimportCoordinator.ts#L117-L121](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L117-L121) |
| C-10 | Configured fieldsets are deep-copied and frozen at construction | `new Redis({ himportFieldsets: [...] })` | safe: later mutation of the source objects has no effect | [lib/Redis.ts#L197-L199](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L197-L199) |
| C-11 | `sentinels` must contain at least one sentinel | `new Redis({ sentinels: [], name: 'mymaster' })` | throws `Requires at least one sentinel to connect to.` | [lib/connectors/SentinelConnector/index.ts#L92-L94](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L94) |
| C-12 | Sentinel mode requires the master name | `new Redis({ sentinels: [{ host: 'h', port: 26379 }] })` | throws `Requires the name of master.` | [lib/connectors/SentinelConnector/index.ts#L95-L97](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L95-L97) |
| C-13 | A custom `Connector` replaces the sentinel/standalone connector | `new Redis({ Connector: MyConnector, sentinels: [] })` | safe: `SentinelConnector` is never constructed | [lib/Redis.ts#L239-L245](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L239-L245) |
| C-14 | `retryStrategy` must be a function | `new Redis({ retryStrategy: 5000 })` | silent: writes `retryStrategy is not a function` to the debug output only and closes; no reconnect | [lib/redis/event_handler.ts#L403-L406](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) |
| C-15 | A `retryStrategy` that returns a non-number stops reconnecting | `retryStrategy: () => null` | silent: `close()` runs and the connection is not re-established | [lib/redis/event_handler.ts#L409-L414](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L409-L414) |
| C-16 | A negative `maxRetriesPerRequest` is ignored | `new Redis({ maxRetriesPerRequest: -1 })` | silent: only a debug line; the queue is never flushed | [lib/redis/event_handler.ts#L425-L437](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L425-L437) |
| C-17 | `maxRetriesPerRequest` defaults to 20 for the whole queue | `new Redis()` | rejects queued commands with `MaxRetriesPerRequestError` | [lib/redis/RedisOptions.ts#L393-L393](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/RedisOptions.ts#L393-L393) |
| C-18 | `MaxRetriesPerRequestError` message embeds the limit | offline queue flush | rejects `Reached the max retries per request limit (which is 20). Refer to "maxRetriesPerRequest" option for details.` | [lib/errors/MaxRetriesPerRequestError.ts#L4-L6](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/errors/MaxRetriesPerRequestError.ts#L4-L6) |
| C-19 | `enableOfflineQueue: false` rejects commands issued before ready | `new Redis({ enableOfflineQueue: false })` | rejects: the command is not queued | [lib/redis/RedisOptions.ts#L261-L269](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/RedisOptions.ts#L261-L269) |
| C-20 | `lazyConnect: true` postpones the connection | `new Redis({ lazyConnect: true })` | silent: status `wait` until the first command or `connect()` | [lib/redis/RedisOptions.ts#L281-L289](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/RedisOptions.ts#L281-L289) |
| C-21 | An explicit `connect()` rejects on failure and emits `error` | `await redis.connect()` | rejects with the connection error | [README.md#L968-L968](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L968-L968) |
| C-22 | `error` events are emitted only when a listener exists | `new Redis()` without `.on('error')` | no crash: the failure is only printed as `[ioredis] Unhandled error event` with console.error | [README.md#L968-L968](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L968-L968) |
| C-23 | `enableReadyCheck` gates the `ready` event on INFO loading | `new Redis({ enableReadyCheck: true })` | behaviour: `ready` waits for the dataset to load | [lib/redis/RedisOptions.ts#L271-L278](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/RedisOptions.ts#L271-L278) |
| C-24 | `socketTimeout` destroys an idle socket and rejects in-flight commands | `new Redis({ socketTimeout: 5000 })` | rejects running commands, then triggers the retry strategy | [lib/redis/RedisOptions.ts#L48-L54](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/RedisOptions.ts#L48-L54) |
| C-25 | `commandTimeout` rejects a command that gets no reply | `new Redis({ commandTimeout: 1000 })` | rejects `Command timed out` | [lib/redis/RedisOptions.ts#L28-L32](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/RedisOptions.ts#L28-L32) |
| C-26 | `blockingTimeout` arms nothing unless it is positive, and never cancels the command on the server | `new Redis({ blockingTimeout: 0 })` or `-1` | silent: blocking commands keep the server-side timeout only. With a positive value and `blpop(key, 0)` the abandoned command still removes the next item, which is lost | [README.md#L921-L926](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L921-L926) |
| C-27 | `path` selects an IPC socket and ignores host, port and family | `new Redis({ path: '/tmp/redis.sock', host: 'h' })` | silent: the TCP fields are never read | [lib/connectors/StandaloneConnector.ts#L30-L45](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/StandaloneConnector.ts#L30-L45) |
| C-28 | `autoResubscribe` re-subscribes previous channels after reconnect | `new Redis({ autoResubscribe: true })` | behaviour: channels subscribed before the drop are restored | [lib/redis/RedisOptions.ts#L109-L114](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/RedisOptions.ts#L109-L114) |
| C-29 | `pipeline()` only queues commands in memory | `redis.pipeline().set('a', '1')` | silent: nothing is sent without `exec()` | [lib/Pipeline.ts#L255-L274](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) |
| C-30 | `exec()` sends the batch and resolves with `[err, result]` pairs | `await redis.pipeline().set('a', '1').get('a').exec()` | resolves: one pair per queued command, in order | [README.md#L394-L398](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L394-L398) |
| C-31 | `multi()` returns a Pipeline with MULTI queued | `redis.multi().set('a', '1')` | silent: the transaction is sent only by `exec()` | [lib/transaction.ts#L34-L39](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/transaction.ts#L34-L39) |
| C-32 | `multi({ pipeline: false })` sends a bare MULTI immediately | `await redis.multi({ pipeline: false })` | behaviour: commands are sent at once, close with `redis.exec()` | [lib/transaction.ts#L31-L33](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/transaction.ts#L31-L33) |
| C-33 | `cluster.multi({ pipeline: false })` is unsupported | `cluster.multi({ pipeline: false })` | breaking: a bare MULTI goes to one node, the following commands are not grouped | [README.md#L1407-L1407](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L1407-L1407) |
| C-34 | A syntax error aborts the whole transaction | `redis.multi().set('foo').exec()` | rejects `EXECABORT Transaction discarded because of previous errors.` with `previousErrors` | [README.md#L473-L484](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L473-L484) |
| C-35 | A second `exec()` on the same multi() does not send new commands | `const m = redis.multi(); await m.exec(); await m.exec()` | silent: the second call resolves and commands added after the first `exec()` are not sent | [lib/transaction.ts#L74-L79](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/transaction.ts#L74-L79) |
| C-36 | All keys in a Cluster pipeline must belong to one node | `cluster.pipeline().mget('a', 'b')` across slots | rejects: the batch goes to a single node | [README.md#L1406-L1406](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L1406-L1406) |
| C-37 | `new Cluster()` needs a non-empty startup node list | `new Cluster()` | an explicit `connect()` rejects ``` `startupNodes` should contain at least one node. ```; otherwise the client keeps reconnecting and commands stay pending | [lib/cluster/index.ts#L1480-L1482](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L1480-L1482) |
| C-38 | `scaleReads` accepts only `all`, `master`, `slave` or a function | `new Cluster(nodes, { scaleReads: 'bad' })` | throws `Invalid option scaleReads "bad". Expected "all", "master", "slave" or a custom function` | [lib/cluster/index.ts#L187-L197](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L187-L197) |
| C-39 | `subscriberNodeRole` accepts only `all`, `master` or `slave` | `new Cluster(nodes, { subscriberNodeRole: 'bad' })` | throws `Invalid option subscriberNodeRole "bad". Expected "all", "master" or "slave"` | [lib/cluster/index.ts#L199-L205](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L199-L205) |
| C-40 | `shardedSubscriberHealthCheckInterval` must be null or >= 1000ms | `new Cluster(nodes, { shardedSubscriberHealthCheckInterval: 500 })` | throws `Invalid option shardedSubscriberHealthCheckInterval "500". Expected null or a number of at least 1000` | [lib/cluster/index.ts#L208-L225](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L208-L225) |
| C-41 | `cluster.nodes(role)` rejects any other role | `cluster.nodes('bad')` | throws `Invalid role` | [lib/cluster/index.ts#L567-L574](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L567-L574) |
| C-42 | Cluster node connections do not reconnect by default | `new Cluster(nodes)` | silent: a lost node stays down until a MOVED refreshes the slots | [lib/cluster/ClusterOptions.ts#L329-L329](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/ClusterOptions.ts#L329-L329) |
| C-43 | Per-node options inside `redisOptions` are dropped by Cluster | `new Cluster(nodes, { redisOptions: { retryStrategy } })` | silent: `retryStrategy`, `enableOfflineQueue`, `readOnly` and `maintNotifications` come from ConnectionPool | [lib/cluster/ConnectionPool.ts#L79-L101](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/ConnectionPool.ts#L79-L101) |
| C-44 | `himportFieldsets` inside `redisOptions` is deleted | `new Cluster(nodes, { redisOptions: { himportFieldsets } })` | silent: the Cluster constructor removes the key, it must be top level | [lib/cluster/index.ts#L227-L227](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L227-L227) |
| C-45 | `cluster.scan()` cannot scan the whole cluster | `for (;;) cluster.scan(cursor)` | silent: a keyless command is routed to a random node | [README.md#L1348-L1348](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L1348-L1348) |
| C-46 | With `protocol: 2`, subscriber mode rejects every non-subscription command (a RESP3 connection, the default, still accepts them) | `redis.subscribe('c'); redis.get('k')` | rejects: only subscribe/psubscribe/unsubscribe/punsubscribe/ping/quit are valid | [README.md#L225-L225](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L225-L225) |

## Adjacent runtime facts (no separate row)

- `defineCommand(name, definition)` reads `definition.lua` immediately and hashes it in
  [`Script`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L63-L81);
  omitting `lua` fails at definition time. Omitting `numberOfKeys` is legal and switches the
  command to the dynamic-key form, where the key count is the first argument
  ([README.md#L572-L586](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L572-L586)).
- Sharded Pub/Sub needs `shardedSubscribers: true` and channels that share one hash slot
  ([README.md#L1441-L1441](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L1441-L1441)).
- `showFriendlyErrorStack` rewrites error stacks for debugging only and is documented as
  unsuitable for production
  ([README.md#L1686-L1686](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L1686-L1686)).
- Managed HIMPORT fieldsets require Redis 8.10 or newer
  ([README.md#L325-L327](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L325-L327)).
- `engines.node` is `>=20.0.0`
  ([package.json#L88-L90](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90)).
