# `@nestjs/typeorm` 12.0.3 (pinned checkout `2e3a2d93…`) — engine-independent SDK contracts

Scope: the code shipped by `nestjs/typeorm` in the pinned archive checkout
(`2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3`, release `12.0.3`, pack pin `12.0.3`): module registration,
token derivation, repository/entity-manager providers, the bootstrap retry loop and the data source
shutdown handling. Every row is verified against that checkout; line ranges are 1-based and inclusive.
TypeORM (`typeorm`) is a peer dependency: its `DataSource`, `EntityManager` and `EntitySchema` are only
referenced where this package builds tokens or providers for them.

## 1. Throw sites and messages

| API / trigger | Condition | Error / message | Source |
| --- | --- | --- | --- |
| `getRepositoryToken(entity, dataSource?)` | `entity` is `null` or `undefined` | `CircularDependencyException('@InjectRepository()')` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50 |
| `getRepositoryToken(EntitySchema)` | schema declares neither `target` nor `name` | `Error` — `EntitySchema must have either "target" or "name" defined` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L63-L74 |
| `getCustomRepositoryToken(repository)` | `repository` is `null` or `undefined` | `CircularDependencyException('@InjectRepository()')` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L84-L89 |
| duplicate data source name (`DataSourceNameRegistry.register`) | the name is already registered | **warning only** — `A data source with the <name> name is already registered. Multiple data sources must be registered with unique names; otherwise, they will override each other. …` (the throwing exception is commented out) | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/data-source-name.registry.ts#L14-L26 |
| data source shutdown failure (`onApplicationShutdown`) | `dataSource.destroy()` rejects | logged: `Failed to close the "<name>" data source: <message>` (not rethrown) | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L152-L168 |

## 2. Token derivation

| Helper | Contract | Source |
| --- | --- | --- |
| constants | `TYPEORM_MODULE_OPTIONS = 'TypeOrmModuleOptions'`, `TYPEORM_MODULE_ID = 'TypeOrmModuleId'`, `TYPEORM_DATA_SOURCE_NAME = 'TypeOrmDataSourceName'`, `DEFAULT_DATA_SOURCE_NAME = 'default'` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.constants.ts#L1-L4 |
| `getDataSourceName(dataSource?)` | a string is returned as-is; otherwise `dataSource?.name || 'default'` (nullish is safe) | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L24-L33 |
| `getDataSourcePrefix(dataSource?)` | `''` for the default data source, `` `${name}_` `` otherwise | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L119-L124 |
| `getDataSourceToken(dataSource?)` | the `DataSource` class for the default data source, `` `${name}DataSource` `` otherwise; `getConnectionToken` is an alias | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L99-L111 |
| `getEntityManagerToken(dataSource?)` | the `EntityManager` class for the default data source, `` `${name}EntityManager` `` otherwise | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L132-L139 |
| `getRepositoryToken(entity, dataSource?)` | custom repository class (`Repository`/`AbstractRepository` subclass) → the class itself, prefixed when named; `EntitySchema` → `${prefix}${target.name ?? name}Repository`; anything else → `${prefix}${entity.name}Repository` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L51-L75 |
| `getCustomRepositoryToken(repository)` | `repository.name` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L84-L89 |
| `handleRetry(retryAttempts, retryDelay, dataSourceName, verboseRetryLog, toRetry?)` | defaults `10` attempts, `3000` ms, default data source name, `false`; logs `Unable to connect to the database… Retrying (n)…` and rethrows on the last attempt | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L141-L179 |

## 3. Module registration and provider construction

| API | Contract | Source |
| --- | --- | --- |
| `TypeOrmModule.forRoot(options?, name?)` | when `name` is given it overrides `options.name`; delegates to `TypeOrmCoreModule.forRoot(...)` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L26-L33 |
| `TypeOrmModule.forFeature(entities = [], dataSource = 'default')` | builds one provider per entity, registers them in `EntitiesMetadataStorage` and **exports** them | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46 |
| `TypeOrmModule.forRootAsync(options)` | delegates to `TypeOrmCoreModule.forRootAsync(options)` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L48-L53 |
| `TypeOrmCoreModule` | `@Global()` module: `forRoot` registers `TYPEORM_MODULE_OPTIONS`, the data source provider and the entity-manager provider, and exports the data source token | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L36-L60 |
| `createTypeOrmProviders(entities, dataSource)` | `provide: getRepositoryToken(entity, dataSource)`, `inject: [getDataSourceToken(dataSource)]`; `mongodb` → `getMongoRepository`, tree entities → `getTreeRepository`, otherwise `getRepository`; `EntitySchema` is resolved through `options.target ?? options.name` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.providers.ts#L10-L42 |
| `createAsyncProviders(options)` | `useExisting` or `useFactory` → only the options provider; otherwise adds `{ provide: useClass, useClass }` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L184 |
| `createAsyncOptionsProvider(options)` | `useFactory` with `inject: options.inject || []`; else an `optionsFactory.createTypeOrmOptions(options.name)` provider injected with `useClass || useExisting` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L186-L206 |
| entity-manager provider | `provide: getEntityManagerToken(options)`, `useFactory: (dataSource) => dataSource.manager` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L208-L216 |
| data source factory | `new DataSource(options)` by default (or a `dataSourceFactory`); with `autoLoadEntities` the `forFeature` entities of that data source are appended to `options.entities` (array or object map); `initialize()` runs only when `!isInitialized && !manualInitialization` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L218-L248 |
| retry wiring | the factory is wrapped in `handleRetry(options.retryAttempts, options.retryDelay, dataSourceToken, options.verboseRetryLog, options.toRetry)` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L249-L258 |

## 4. Options, lifecycle and package metadata

| Option / fact | Default / contract | Source |
| --- | --- | --- |
| `retryAttempts` / `retryDelay` | optional numbers; the `handleRetry` defaults are 10 attempts and 3000 ms | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/interfaces/typeorm-options.interface.ts#L17-L22 |
| `autoLoadEntities` | when true, entities registered with `forFeature` are added to the data source options | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/interfaces/typeorm-options.interface.ts#L34 |
| `verboseRetryLog` | include the driver error message in the retry log | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/interfaces/typeorm-options.interface.ts#L38 |
| `manualInitialization` | when true the data source is created but not initialized by the module (`initialize()` is the application's job) | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/interfaces/typeorm-options.interface.ts#L45 |
| shutdown | `onApplicationShutdown()` resolves the data source token through `ModuleRef`, calls `destroy()` when it is initialized, and always unregisters the name from `DataSourceNameRegistry` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L152-L168 |
| `engines.node` | `>=20.19.0` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32 |
| peer dependencies | `@nestjs/common`/`@nestjs/core` `^10.0.0 \|\| ^11.0.0 \|\| ^12.0.0`, `typeorm ^0.3.0 \|\| ^1.0.0-dev`, `rxjs ^7.2.0`, `reflect-metadata ^0.1.13 \|\| ^0.2.0` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L70-L76 |
| package format | ESM-only (`type: module`) | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L1-L20 |
