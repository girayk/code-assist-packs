# Release evidence for 7.2.15

| Rule | Status | Detail |
| --- | --- | --- |
| MIKRO-001 | Document | The [upgrade guide](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) explicitly requires the options argument. The [published implementation](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/MikroORM.ts#L121-L134) rejects missing and falsy options before loading optional dependencies. The selector reports a missing or nullish argument and accepts an explicit opaque options argument. The [upstream positive assertion](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/MikroORM.test.ts#L73-L82) verifies that explicit SQLite options initialize the ORM with its migrator and seeder. |
| MIKRO-002 | Manifest | The [published package manifest](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) and [upgrade guide](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L10-L12) require Node.js 22.17.0 or newer. The check detects disjoint declared ranges. A missing declaration is inapplicable, and an unrecognized range is unresolved. |
| MIKRO-003 | Hold | The [implementation](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574) enumerates the supplied property map. The [upstream positive assertion](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/defineEntity.test.ts#L122-L144) compares the metadata from a property builder callback with the equivalent schema. A matching upstream rejection assertion for a missing `properties` field remains to be established. |
| MIKRO-004 | Hold | The [implementation](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33) passes the callback to async-local storage. The [upstream positive assertions](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/RequestContext.test.ts#L23-L49) exercise synchronous and asynchronous callbacks and assert that the fork is cleared afterward. A matching upstream rejection assertion for a missing or non-callable callback remains to be established. |
| MIKRO-005 | Document | The migration guide explicitly removes the static method. The constructor test asserts that explicit supported configuration initializes without throwing. [Source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L254-L261) and [upstream assertion](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/MikroORM.test.ts#L34-L43). |
| MIKRO-006 | Hold | The constructor dereferences metadata and the test constructs from a class and then adds properties programmatically. The test verifies initialized metadata and does not assert rejection for missing metadata. [Source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) and [upstream assertion](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/EntitySchema.test.ts#L7-L34). |
| MIKRO-007 | Document | The migration guide explicitly identifies Collection as the replacement. The [upstream test](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/features/collection/wrapper-detection.test.ts#L20-L43) constructs Collection and verifies its identity. [Source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L487-L489). |

## Additional release evidence for 7.2.13

The [7.2.13 pin](../releases/7.2.13.json) provides matching evidence for initialization, Node compatibility, and removed APIs on the [published release](https://registry.npmjs.org/@mikro-orm%2fcore/7.2.13). For `MIKRO-001`, the [upgrade requirement](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/docs/docs/upgrading-v6-to-v7.md#L263-L272), [implementation guard](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/core/src/MikroORM.ts#L129-L134), and [upstream positive assertion](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/tests/MikroORM.test.ts#L73-L82) support the same direct core call check. For `MIKRO-002`, the [published engine range](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/core/package.json#L69-L71) and [upgrade requirement](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/docs/docs/upgrading-v6-to-v7.md#L11-L13) support the same range intersection. The release record links the matching removal notes and positive replacement tests. The entity metadata, entity-builder, and request-context advisories have evidence for 7.2.15.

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

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Removed instance methods and moved APIs | Resolve inferred receiver provenance for the former extension getters and string entity references. See the [migration guide](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L491-L499). |
| Initialization and discovery | Resolve effective driver and entity options, including driver defaults and discovery paths. Evaluate known entity path lists against synchronous initialization and distinguish async `driverOptions` callbacks. See the [discovery assertions](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/Webpack.test.ts#L39-L48) and [driver callback rejection](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/MikroORM.test.ts#L243-L253). |
| Entity registration and request lifetimes | Track `setClass()` relative to discovery, and follow request and transaction callbacks to the entity manager they activate. See [entity registration order](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/define-entity.md#L59-L66) and [request scope setup](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33). |
| Raw query ordering | Track raw SQL symbols and normal keys on effective `orderBy` objects at resolved query entry points. See the [ordering migration](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L219-L225). |
