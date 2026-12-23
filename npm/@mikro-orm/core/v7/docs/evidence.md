# Release evidence for 7.2.15

| Rule | Status | Detail |
| --- | --- | --- |
| MIKRO-001 | Document | The [upgrade guide](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) explicitly requires the options argument. The [published implementation](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/MikroORM.ts#L121-L134) rejects missing and falsy options before loading optional dependencies. The selector reports a missing or nullish argument and accepts an explicit opaque options argument. The [upstream positive assertion](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/MikroORM.test.ts#L73-L82) verifies that explicit SQLite options initialize the ORM with its migrator and seeder. |
| MIKRO-002 | Manifest (advisory) | The [published package manifest](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) and [upgrade guide](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L10-L12) require Node.js 22.17.0 or newer. The check detects disjoint declared ranges. A missing declaration is inapplicable, and an unrecognized range is unresolved. |
| MIKRO-003 | Blocking | The [implementation](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574) enumerates the supplied property map. The [upstream positive assertion](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/defineEntity.test.ts#L122-L144) compares the metadata from a property builder callback with the equivalent schema. No upstream test asserts the rejection. Reproduced with the published release. |
| MIKRO-004 | Blocking | The [implementation](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33) passes the callback to async-local storage. The [upstream positive assertions](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/RequestContext.test.ts#L23-L49) exercise synchronous and asynchronous callbacks and assert that the fork is cleared afterward. No upstream test asserts the rejection. Reproduced with the published release. |
| MIKRO-005 | Document | The migration guide explicitly removes the static method. The constructor test asserts that explicit supported configuration initializes without throwing. [Source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L254-L261) and [upstream assertion](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/MikroORM.test.ts#L34-L43). |
| MIKRO-006 | Blocking | The constructor dereferences metadata and the test constructs from a class and then adds properties programmatically. The test verifies initialized metadata and does not assert rejection for missing metadata. [Source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) and [upstream assertion](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/EntitySchema.test.ts#L7-L34). Reproduced with the published release. |
| MIKRO-007 | Document | The migration guide explicitly identifies Collection as the replacement. The [upstream test](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/features/collection/wrapper-detection.test.ts#L20-L43) constructs Collection and verifies its identity. [Source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L487-L489). |
| MIKRO-008 | Blocking | [`Configuration.validateOptions()`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L559-L565) throws "No driver specified, please fill in the `driver` option..." when the config has no driver. [`tests/MikroORM.test.ts`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/MikroORM.test.ts#L25-L27) asserts the throw for `new MikroORM({ entities: [Author], clientUrl: '' })`. The selector requires `driver` to be present in the init/constructor options object and reports a gap when the value cannot be resolved. Reproduced with the published release. |
| MIKRO-009 | Hold | The same validator throws "No database specified, please fill in `dbName` or `clientUrl` option" when both are missing from the options and from the `MIKRO_ORM_DB_NAME` and `MIKRO_ORM_CLIENT_URL` environment variables ([Configuration.ts](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565)), asserted by [`tests/MikroORM.test.ts`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/MikroORM.test.ts#L25-L27). The check is `atLeastOnePresent` over dbName/clientUrl. The test exercises empty strings, which are present-but-falsy, so an empty-string config is a false negative (never a false positive). Advisory: the check cannot see those variables. |
| MIKRO-010 | Blocking | `new MikroORM(options)` from `@mikro-orm/core` runs the same validation in the constructor ([Configuration.ts](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L559-L565)); the upstream constructor test asserts the missing-driver throw. Reproduced with the published release. |
| MIKRO-011 | Hold | `new MikroORM(options)` without dbName and clientUrl, in the options or in the same environment variables, throws the same "No database specified" error and is covered by the same upstream test. Advisory: the check cannot see those variables. |
| MIKRO-012 | Hold | [`EntityManager.prepareOptions()`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) throws `ValidationError: Cannot combine 'fields' and 'exclude' option.` when both are set on a find options object. [`partial-loading-exclude.mysql.test.ts`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/features/partial-loading/partial-loading-exclude.mysql.test.ts#L379-L381) asserts the throw for `em.findAll(BookTag2, { fields: ['books.title'], exclude: ['name'] })`. The selector checks argument 2 of `em.find/findOne/findOneOrFail/findAndCount/count/countBy` with `exclusiveKeys`. Blocking: runtime throw with paired upstream test. |
| MIKRO-013 | Hold | `em.findAll(entity, options)` takes its options as argument 1 ([EntityManager.ts](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L427-L435)) and runs the same `prepareOptions` validation, so the same upstream test proves the throw. Blocking: runtime throw with paired upstream test. |
| MIKRO-014 | Hold | [`EntityManager.findByCursor()`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L1152-L1154) throws "Explicit `orderBy` option required" when the options carry no orderBy; [`simple-cursor.test.ts`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/features/cursor-based-pagination/simple-cursor.test.ts#L703-L711) asserts the rejection. The check requires `orderBy` to be present in argument 1. It follows `orm.em`, `orm.em.fork()` and the `MikroORM` class that each driver package exports. Blocking: runtime throw with paired upstream test. |
| MIKRO-015 | Document | [`docs/docs/upgrading-v6-to-v7.md`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L110-L112): "`persistAndFlush` and `removeAndFlush` methods removed — Use `em.persist(entity).flush()` and `em.remove(entity).flush()` instead." `packages/core/src/EntityManager.ts` at this commit defines neither method. The check follows `orm.em`, `orm.em.fork()` and the `MikroORM` class that each driver package exports; a project class that extends an imported class and defines the method itself leaves it unknown. Blocking: official removal expressed as `prohibit`. |
| MIKRO-016 | Blocking | The [migration guide](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L49-L65) moves all decorators to `@mikro-orm/decorators`. The names are the exports of its `legacy` and `es` entry points that `@mikro-orm/core` does not have. The driver packages re-export the core. As an ES module the import fails with a `SyntaxError`, compiled to CommonJS the decorator "is not a function". Reproduced with `@mikro-orm/core` and `@mikro-orm/postgresql` 7.2.15. |

## Additional release evidence for 7.2.13

The [7.2.13 pin](../releases/7.2.13.json) provides matching evidence for initialization and removed APIs on the [published release](https://registry.npmjs.org/@mikro-orm%2fcore/7.2.13). For `MIKRO-001`, the [upgrade requirement](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/docs/docs/upgrading-v6-to-v7.md#L263-L272), [implementation guard](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/core/src/MikroORM.ts#L129-L134), and [upstream positive assertion](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/tests/MikroORM.test.ts#L73-L82) support the same direct core call check. For `MIKRO-002`, the [published engine range](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/core/package.json#L69-L71) and [upgrade requirement](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/docs/docs/upgrading-v6-to-v7.md#L11-L13) support the same range intersection. The release record links the matching removal notes and positive replacement tests. The entity metadata, entity-builder, and request-context advisories have evidence for 7.2.15. `MIKRO-012` to `MIKRO-015` were run with 7.2.13 and are in the release record too.

## Synthetic examples

### MIKRO-001

All three examples import `MikroORM` from `@mikro-orm/core`. Direct calls and direct calls under `await` in startup functions are evaluated when the options can be resolved.

Violation

```ts
async function boot() { await MikroORM.init() }
```

Valid neighbor

```ts
import { SqliteDriver } from '@mikro-orm/sqlite'
import { EntitySchema } from '@mikro-orm/core'

const Book = new EntitySchema({ name: 'Book', properties: { id: { type: 'number', primary: true } } })
await MikroORM.init({ driver: SqliteDriver, dbName: ':memory:', entities: [Book] })
```

Unresolved

```ts
declare function loadOptions(): Parameters<typeof MikroORM.init>[0]
declare const enableOrm: boolean
await MikroORM.init(enableOrm ? loadOptions() : undefined)
```

### MIKRO-002

These are snippets from a consumer manifest with the 7.2.15 release locked.

Violation

```json
{ "engines": { "node": "20.x" } }
```

Valid neighbor

```json
{ "engines": { "node": "^22.17.0" } }
```

Unresolved range

```json
{ "engines": { "node": "company-runtime" } }
```

### MIKRO-003

All three examples import `defineEntity` from `@mikro-orm/core`.

Advisory finding

```ts
defineEntity({ name: 'Book' })
```

Valid neighbor

```ts
defineEntity({ name: 'Book', properties: p => ({ id: p.integer().primary() }) })
```

Unresolved

```ts
declare function loadEntityOptions(): Parameters<typeof defineEntity>[0]
defineEntity(loadEntityOptions())
```

### MIKRO-004

All three examples import `RequestContext` from `@mikro-orm/core` and assume an initialized entity manager `em`. Direct calls inside functions are evaluated when the callback can be resolved.

Advisory finding

```ts
RequestContext.create(em)
```

Valid neighbor

```ts
RequestContext.create(em, () => RequestContext.getEntityManager())
```

Unresolved

```ts
declare function loadHandler(): () => void
RequestContext.create(em, loadHandler())
```

### Additional selector examples

- For `MIKRO-005`, exercise `MikroORM.initSync({})`, `MikroORM.init({ driver: SqliteDriver, dbName: ':memory:', entities: [Book] })`, and `chooseOrm().initSync({})` in order, using the corresponding public imports.
- For `MIKRO-006`, exercise `new EntitySchema()`, `new EntitySchema({ name: 'Book' })`, and `new EntitySchema(input())` in order, using the corresponding public imports.
- For `MIKRO-007`, exercise `new ArrayCollection(owner)`, `new Collection(owner)`, and `new (chooseCollection())(owner)` in order, using the corresponding public imports.


## Wave 3 rules (MIKRO-008 – MIKRO-015)

Synthetic fixtures import `MikroORM` from `@mikro-orm/core` (MIKRO-012 to MIKRO-015 also from a driver package) and resolve the EntityManager through the value returned by `MikroORM.init()`.

| Rule | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| MIKRO-008 / MIKRO-010 | `MikroORM.init({ entities: [] })`, `new MikroORM({ entities: [] })` | `MikroORM.init({ driver: 'sqlite', dbName: ':memory:' })` | `driver: PostgreSqlDriver` (an imported class is opaque, so the check reports a gap) |
| MIKRO-009 / MIKRO-011 | `MikroORM.init({ driver: 'sqlite', entities: [] })` | `MikroORM.init({ driver: 'sqlite', dbName: ':memory:' })` | options passed as an opaque variable |
| MIKRO-012 | `em.find(Book, {}, { fields: ['title'], exclude: ['name'] })`, also on `orm.em.fork()` | `em.find(Book, {}, { fields: ['title'] })` | options argument is an opaque variable |
| MIKRO-013 | `em.findAll(Book, { fields: ['title'], exclude: ['name'] })`, also on `orm.em.fork()` | `em.findAll(Book, { exclude: ['name'] })` | opaque options |
| MIKRO-014 | `em.findByCursor(Book, { first: 10 })`, `orm.em.fork().findByCursor(Book, { first: 10 })` | `em.findByCursor(Book, { orderBy: { id: 'asc' }, first: 10 })` | opaque options |
| MIKRO-015 | `await em.persistAndFlush(book)` / `await orm.em.removeAndFlush(book)` / `await orm.em.fork().persistAndFlush(book)` | `await em.persist(book).flush()` | annotation-typed receivers are inapplicable for `prohibit`; an injected `EntityManager` that the project may replace |

Checks on one options object run in order and stop after the first failure: when `driver` is missing (MIKRO-008/MIKRO-010), the database check (MIKRO-009/MIKRO-011) is reported as inapplicable rather than as a second finding.

MIKRO-012 to MIKRO-015 were also run in NestJS 12.7.2 and 12.6.3 applications with `@mikro-orm/nestjs` 7.1.0 and SQLite. The injected `EntityManager` and `MikroORM` are the package's own instances and every failing call throws. With `{ provide: EntityManager, useValue }` the call reaches the other object, so it is unknown.

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Removed instance methods and moved APIs | Resolve inferred receiver provenance for the former extension getters and string entity references. See the [migration guide](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L491-L499). |
| Initialization and discovery | Resolve effective driver and entity options, including driver defaults and discovery paths. Evaluate known entity path lists against synchronous initialization and distinguish async `driverOptions` callbacks. See the [discovery assertions](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/Webpack.test.ts#L39-L48) and [driver callback rejection](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/MikroORM.test.ts#L243-L253). |
| Entity registration and request lifetimes | Track `setClass()` relative to discovery, and follow request and transaction callbacks to the entity manager they activate. See [entity registration order](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/define-entity.md#L59-L66) and [request scope setup](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33). |
| Raw query ordering | Track raw SQL symbols and normal keys on effective `orderBy` objects at resolved query entry points. See the [ordering migration](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L219-L225). |
| ORM configuration values that are class references | `driver: PostgreSqlDriver` resolves to an opaque value, so MIKRO-008/MIKRO-009 report a gap instead of a finding. Resolving imported class identities as present values would let those rules decide. See [driver option](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L559-L565). |
| Empty-string `dbName`/`clientUrl` | [`validateOptions()`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565) tests falsiness while `atLeastOnePresent` tests presence, so `{ dbName: '' }` is a false negative. A "both falsy" test over two fields is not expressible yet. |
| EntityManager receivers reached through function parameters | A type annotation alone cannot prove the object, so `em.persistAndFlush(...)` is inapplicable and the option checks are unknown. The Wave 3 selectors resolve `orm.em` and `const em = orm.em` from a `MikroORM.init()` result, and constructor injection when the framework pack declares it. See [entity manager](https://mikro-orm.io/docs/entity-manager.md). |

## Post-audit adjustment

- Added `whenArg: { argument: 0, present: true }` to `MIKRO-008` and `MIKRO-009` so 0-arg `MikroORM.init()` (which loads `mikro-orm.config.ts`) is not flagged.
- `MIKRO-009` and `MIKRO-011` are advisory because `packages/core/src/utils/env-vars.ts` loads `MIKRO_ORM_DB_NAME` and `MIKRO_ORM_CLIENT_URL` from environment variables at runtime. The driver has no environment variable, so `MIKRO-008` and `MIKRO-010` block.
