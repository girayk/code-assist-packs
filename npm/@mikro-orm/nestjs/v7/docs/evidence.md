# Release evidence for 7.1.0

| Rule | Status | Detail |
| --- | --- | --- |
| NEST-MIKRO-001 | Document | The [release README](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L57-L60) explicitly requires passing the configuration. The [upstream test](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/tests/mikro-orm.module.test.ts#L90-L100) compiles a module with explicit options and checks the ORM, default context, and entity manager. The documented requirement supplies blocking authority. |
| NEST-MIKRO-002 | Paired | The [upstream test](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/tests/mikro-orm.module.test.ts#L612-L627) registers `forFeature([Foo], 'database1')` and `forFeature({ entities: [Bar] }, 'database2')` and asserts that retrieving `getRepositoryToken(Foo, 'database2')` or `getRepositoryToken(Bar, 'database1')` throws. Paired with `MikroOrmModule.forFeature` registration docs in the [release README](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L83-L119). |

Each synthetic example uses `import { MikroOrmModule } from '@mikro-orm/nestjs'`.

### Violation

```ts
MikroOrmModule.forRoot()
```

### Valid neighbor

```ts
import { SqliteDriver } from '@mikro-orm/sqlite'
import { Book } from './book.entity'

MikroOrmModule.forRoot({ driver: SqliteDriver, dbName: ':memory:', entities: [Book] })
```

### Unresolved argument

```ts
import type { MikroOrmModuleSyncOptions } from '@mikro-orm/nestjs'

declare function readOptions(): MikroOrmModuleSyncOptions
MikroOrmModule.forRoot(readOptions())
```

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Async configuration provider | Check the three accepted provider fields together on each effective options object, including the array overload. See [provider selection](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/src/mikro-orm.providers.ts#L117-L129). |
| Request context | Follow the active middleware and queue or scheduler entry paths, including custom context wrappers and async execution. See [non-HTTP request context](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L182-L194) and [multiple connections](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L365-L367). |
