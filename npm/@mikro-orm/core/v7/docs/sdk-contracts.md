# MikroORM core 7.2.15 SDK & runtime contracts (30 contracts)

An **engine-independent** inventory of the runtime and packaging contracts
`@mikro-orm/core` 7.2.15 enforces, independent of what the deterministic engine
can express today. Every row carries a code pattern, the failure it produces
and a permalink pinned to `mikro-orm/mikro-orm` commit
`7dcd1b2d820af61c60ef1932e942f5a921889c46` (the release the pack pins; the
2.16 patch line numbers are identical for every cited file).

**Failure vocabulary**

| Term | Meaning |
| --- | --- |
| `throws` | runtime exception on the call (`Error`, `ValidationError`, `MetadataError`, `OptimisticLockError`) |
| `rejects` | the returned promise rejects after awaiting (`init`, `flush`, `findByCursor`) |
| `silent` | no error; the ORM behaves differently from what the code assumes |
| `breaking` | API removed or changed in MikroORM 7 |

**Total: 30 contracts** — 7 configuration, 6 EntityManager, 5 removals, 5
v7 breaking changes, 4 query and loading, 3 packaging and runtime.

## A. Configuration validation (7)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-01 | The `type` option was removed in v6 | `MikroORM.init({ type: 'postgresql', ... })` | throws `The \`type\` option has been removed in v6, please fill in the \`driver\` option instead...` | [Configuration.ts#L552-L557](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L552-L557) |
| C-02 | `driver` is mandatory | `new MikroORM({ entities: [Author], clientUrl: '' })` | throws `No driver specified, please fill in the \`driver\` option...` | [Configuration.ts#L559-L565](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L559-L565) |
| C-03 | Either `dbName` or `clientUrl` is mandatory, in the options or through the `MIKRO_ORM_DB_NAME` or `MIKRO_ORM_CLIENT_URL` environment variable | `new MikroORM({ driver: MongoDriver, entities: [Author], dbName: '' })` | throws `No database specified, please fill in \`dbName\` or \`clientUrl\` option` | [Configuration.ts#L563-L565](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565) |
| C-04 | `clientUrl` must contain a pathname | `new MikroORM({ driver: MongoDriver, entities: [Author], clientUrl: '...' })` | throws `No database specified, \`clientUrl\` option provided but it's missing the pathname.` | [Configuration.ts#L505-L508](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L505-L508) |
| C-05 | Discovery must find at least one entity unless warned off | `new MikroORM({ driver: MongoDriver, entities: [], dbName: 'test' })` | throws `No entities found, please use \`entities\` option` while `discovery.warnWhenNoEntities` is on (default) | [Configuration.ts#L567-L569](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L567-L569) |
| C-06 | `driverOptions` may be a function, but not an async one | `driverOptions: async () => ({ ... })` | throws `` `driverOptions` callback cannot be async `` | [Configuration.ts#L571-L574](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L571-L574) |
| C-07 | An unregistered routine name fails at call time | `em.callRoutine(...)` with a name not in `routines` | throws `Routine '<name>' is not registered in the 'routines' config option.` | [EntityManager.ts#L2505](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L2505) |

The upstream constructor test asserts C-02, C-03 and C-05 in a single case:
[tests/MikroORM.test.ts#L25-L44](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/MikroORM.test.ts#L25-L44).

## B. EntityManager contracts (6)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-08 | `fields` and `exclude` cannot be combined | `em.find(Book, {}, { fields: ['title'], exclude: ['isbn'] })` | throws `ValidationError: Cannot combine 'fields' and 'exclude' option.` | [EntityManager.ts#L3692-L3694](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) |
| C-09 | `findAll(entity, options)` takes options as the second argument | `em.findAll(Book, { fields: ['title'], exclude: ['isbn'] })` | throws the same `Cannot combine 'fields' and 'exclude' option.` error | [EntityManager.ts#L427-L435](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L427-L435) |
| C-10 | Cursor pagination requires an explicit `orderBy` | `em.findByCursor(User, { before: { id: 5 }, after: { id: 15 } })` | rejects with `Explicit \`orderBy\` option required` | [EntityManager.ts#L1152-L1154](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L1152-L1154) |
| C-11 | `unionWhere` is SQL-only | `em.find(Book, {}, { unionWhere: [...] })` on a non-SQL driver | throws `unionWhere is only supported on SQL drivers` | [EntityManager.ts#L707-L709](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L707-L709) |
| C-12 | Filter callbacks that declare arguments need arguments | filter registered with `cond.length > 0` and no params | throws `No arguments provided for filter '<name>'` | [EntityManager.ts#L1008-L1010](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L1008-L1010) |
| C-13 | `countBy` is driver-dependent | `em.countBy(Entity, ...)` on a driver without support | throws `<EntityManager>.countBy() is not supported by the current driver` | [EntityManager.ts#L2922](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L2922) |

## C. Removed APIs (5)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-14 | `MikroORM.initSync()` was removed | `MikroORM.initSync({ ... })` | throwing `TypeError: MikroORM.initSync is not a function` | [upgrading-v6-to-v7.md#L254-L261](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L254-L261) |
| C-15 | `ArrayCollection` was removed | `new ArrayCollection(owner)` | throws at import/construction; construct `Collection` instead | [upgrading-v6-to-v7.md#L487-L489](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L487-L489) |
| C-16 | `persistAndFlush()` / `removeAndFlush()` were removed | `await em.persistAndFlush(entity)` | throws `TypeError: em.persistAndFlush is not a function` | [upgrading-v6-to-v7.md#L110-L112](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L110-L112) |
| C-17 | `MikroORM.init()` requires an options argument | `MikroORM.init()` | rejects: configuration validation fails because no options were passed | [upgrading-v6-to-v7.md#L263-L272](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) |
| C-18 | The `connect` option was removed | `MikroORM.init({ connect: false, ... })` | silent/breaking: the option no longer controls initialisation | [upgrading-v6-to-v7.md#L311-L313](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L311-L313) |

## D. MikroORM 7 breaking changes (5)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-19 | ESM only, Node 22.17+, TypeScript 5.8+, modern `moduleResolution` | `require('@mikro-orm/core')` or `"moduleResolution": "node"` | breaking at build/install time | [upgrading-v6-to-v7.md#L7-L25](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L7-L25) |
| C-20 | Decorators moved to `@mikro-orm/decorators` | `import { Entity } from '@mikro-orm/core'` | breaking: decorators are no longer exported from core | [upgrading-v6-to-v7.md#L49-L56](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L49-L56) |
| C-21 | String entity references are no longer supported | `em.find('User')` | throws/silent: the entity name must be a class or EntitySchema reference | [upgrading-v6-to-v7.md#L114-L118](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L114-L118) |
| C-22 | QueryBuilder is no longer awaitable | `await em.createQueryBuilder(Book, 'b').select('*')` | silent: awaiting a non-thenable returns the builder, not results; call `getResult()` / `getResultList()` | [upgrading-v6-to-v7.md#L151-L154](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L151-L154) |
| C-23 | Environment variables no longer override explicit config | `MikroORM.init({ host: 'localhost' })` with `MIKRO_ORM_HOST` set | silent: the explicit value wins unless `preferEnvVars: true` is set | [upgrading-v6-to-v7.md#L282-L305](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L282-L305) |

## E. Query and loading behaviour (4)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-24 | The default loading strategy is `balanced` in v7 | relation read without an explicit strategy | silent: query count/shape changes versus v6 defaults | [upgrading-v6-to-v7.md#L215-L217](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L215-L217) |
| C-25 | Mixed `orderBy` with string and raw keys is rejected | `orderBy: { title: 'asc', [raw('lower(name)')]: 'asc' }` | throws while building the query | [upgrading-v6-to-v7.md#L219-L226](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L219-L226) |
| C-26 | `raw()` returns a `RawQueryFragment` | `author.age = raw('age + 1')` | breaking at compile time: an explicit type parameter is required for property assignment | [upgrading-v6-to-v7.md#L341-L352](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L341-L352) |
| C-27 | `@CreateRequestContext` requires an async handler | `@CreateRequestContext() handle() { ... }` on a sync method | throws/does not compile: the decorator requires an async function | [upgrading-v6-to-v7.md#L228-L231](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L228-L231) |

## F. Packaging and runtime (3)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-28 | Node.js runtime floor | `engines.node: ">=20"` in the consumer manifest | breaking: `@mikro-orm/core` 7.2.15 requires Node.js 22.17.0+ | [packages/core/package.json#L69-L71](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) |
| C-29 | `ReflectMetadataProvider` is no longer the default | decorator entities without an explicit `metadataProvider` | silent/throws during discovery: metadata is not reflected | [upgrading-v6-to-v7.md#L73-L86](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L73-L86) |
| C-30 | The query runner is Kysely, not Knex | `driverOptions.connection` / knex-specific options | breaking: `driverOptions` structure changed with the Kysely switch | [upgrading-v6-to-v7.md#L87-L109](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L87-L109) |
