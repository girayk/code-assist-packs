# Release evidence for 7.2.15

| Rule | Status | Detail |
| --- | --- | --- |
| MIKRO-001 | Document | The [upgrade guide](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) explicitly requires the options argument. The [published implementation](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/MikroORM.ts#L121-L134) rejects missing and falsy options before loading optional dependencies. The [upstream positive assertion](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/MikroORM.test.ts#L73-L82) verifies that explicit SQLite options initialize the ORM with its migrator and seeder. |
| MIKRO-002 | Manifest | The [published package manifest](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) and [upgrade guide](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L10-L12) require Node.js 22.17.0 or newer. The check detects disjoint declared ranges. A missing declaration is inapplicable, and an unrecognized range is unresolved. |
| MIKRO-003 | Hold | The [implementation](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574) enumerates the supplied property map. The [upstream positive assertion](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/defineEntity.test.ts#L122-L144) compares the metadata from a property builder callback with the equivalent schema. A matching upstream rejection assertion for a missing `properties` field remains to be established. |
| MIKRO-004 | Hold | The [implementation](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33) passes the callback to async-local storage. The [upstream positive assertions](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/RequestContext.test.ts#L23-L49) exercise synchronous and asynchronous callbacks and assert that the fork is cleared afterward. A matching upstream rejection assertion for a missing or non-callable callback remains to be established. |

## Additional release evidence for 7.2.13

The [7.2.13 pin](../releases/7.2.13.json) binds the two blocking checks to the [published release](https://registry.npmjs.org/@mikro-orm%2fcore/7.2.13). For `MIKRO-001`, the [upgrade requirement](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/docs/docs/upgrading-v6-to-v7.md#L263-L272), [implementation guard](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/core/src/MikroORM.ts#L129-L134), and [upstream positive assertion](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/tests/MikroORM.test.ts#L73-L82) support the same direct core call check. For `MIKRO-002`, the [published engine range](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/core/package.json#L69-L71) and [upgrade requirement](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/docs/docs/upgrading-v6-to-v7.md#L11-L13) support the same range intersection. The examples below apply to both pinned releases.

## Synthetic examples

### MIKRO-001

All three examples import `MikroORM` from `@mikro-orm/core`. The argument check covers a direct module-level call or variable initializer. An `await` wrapped around the call and calls inside functions remain unresolved.

Violation

```ts
const pendingOrm = MikroORM.init()
```

Valid neighbor

```ts
import { SqliteDriver } from '@mikro-orm/sqlite'
import { Book } from './book.entity'

const pendingOrm = MikroORM.init({ driver: SqliteDriver, dbName: ':memory:', entities: [Book] })
await pendingOrm
```

Unresolved

```ts
declare function loadOptions(): Parameters<typeof MikroORM.init>[0]
const pendingOrm = MikroORM.init(loadOptions())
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

All three examples import `RequestContext` from `@mikro-orm/core` and assume an initialized entity manager `em`. The argument check covers direct module-level calls. A call inside middleware remains unresolved.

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

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Awaited and nested initialization | Establish applicability for calls beneath `await` and inside startup functions. The [upgrade guide](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) shows the directly awaited form. |
| Removed and moved APIs | Recognize removed members such as `initSync` and resolve effective exports for moved imports. See the [initialization migration](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L254-L261). |
| Initialization and discovery | Resolve effective driver and entity options, including driver defaults and discovery paths. Evaluate known entity path lists against synchronous initialization and distinguish async `driverOptions` callbacks. See the [discovery assertions](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/Webpack.test.ts#L39-L48) and [driver callback rejection](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/tests/MikroORM.test.ts#L243-L253). |
| Entity registration and request lifetimes | Track `setClass()` relative to discovery, and follow request and transaction callbacks to the entity manager they activate. See [entity registration order](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/define-entity.md#L59-L66) and [request scope setup](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33). |
| Raw query ordering | Track raw SQL symbols and normal keys on effective `orderBy` objects at resolved query entry points. See the [ordering migration](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L219-L225). |
