# Release evidence for 7.2.13

| Rule | Status | Detail |
| --- | --- | --- |
| MIKRO-PG-001 | Hold | The [driver's TypeScript signature](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) takes an options argument. The [upstream test](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/tests/features/stored-routines/helpers.test.ts#L138-L157) initializes the PostgreSQL ORM with explicit options and checks the schema helper's generated security clauses. The [driver wrapper](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L26-L36) supplies a driver before delegating. The [core constructor](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/core/src/MikroORM.ts#L153-L157) then merges environment settings, so an omitted argument can work at runtime. |

Each example imports `MikroORM` from `@mikro-orm/postgresql`.

An isolated run of the published package initialized the PostgreSQL driver with explicit options. It also initialized with omitted or null arguments when the environment provided the required settings. These controls completed without opening a database connection.

### Advisory finding

```ts
const pending = MikroORM.init()
```

### Valid neighbor

```ts
import { Book } from './book.entity'

const pending = MikroORM.init({ dbName: 'library', entities: [Book] })
```

### Unresolved

```ts
import type { Options } from '@mikro-orm/postgresql'

declare function loadOptions(): Options
const pending = MikroORM.init(loadOptions())
```

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Effective PostgreSQL options | Follow configuration sources and driver defaults to the active initialization without reading environment values. See the [driver setup guide](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/docs/docs/usage-with-sql.md#L42-L53). |
| Driver-specific query contracts | Resolve the receiver, entity metadata, and SQL operation before checking driver restrictions. |
