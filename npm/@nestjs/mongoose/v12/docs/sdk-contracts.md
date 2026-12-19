# `@nestjs/mongoose` 12.0.2 (pinned checkout `5f66e984…`) — engine-independent SDK contracts

Scope: the code shipped by `nestjs/mongoose` in the pinned archive checkout
(`5f66e9841fc9af2b0d630d37e62458cd92ad8d92`, release `12.0.2`, pack pin `12.0.2`): module
registration, token derivation, provider/model construction, schema factories and decorators,
connection lifecycle and the shipped pipes/errors. Every row is verified against that checkout;
line ranges are 1-based and inclusive. The `mongoose` and `mongodb` drivers are peer dependencies and
are only referenced where this package calls into them.

## 1. Throw sites and error classes

| API / trigger | Condition | Error / message | Source |
| --- | --- | --- | --- |
| `DefinitionsFactory.createForClass(target)` (also reached through `SchemaFactory.createForClass`) | `target` is falsy | `Error` — `Target class "undefined" passed in to the "DefinitionsFactory#createForClass()" method is "undefined".` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/factories/definitions.factory.ts#L17-L23 |
| schema `ref` inspection | a class reference is invoked without `new` (`ref: SomeClass` instead of `ref: () => SomeClass`) | `Error` — `Unsupported syntax: Class constructor "<Name>" cannot be invoked without 'new'. Make sure to wrap your class reference in an arrow function (for example, "ref: () => <Name>").` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/factories/definitions.factory.ts#L114-L122 |
| property type resolution | `@Prop()` on a union/intersection/ambiguous type without an explicit `type` | `CannotDetermineTypeError` — `Cannot determine a type for the "<Host>.<prop>" field (union/intersection/ambiguous type was used). Make sure your property is decorated with a "@Prop({ type: TYPE_HERE })" decorator.` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/errors/cannot-determine-type.error.ts#L1-L7 |
| `ParseObjectIdPipe.transform(value)` | `Types.ObjectId.isValid(value)` is false | `BadRequestException` — `Invalid ObjectId: '<value>' is not a valid MongoDB ObjectId` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/pipes/parse-object-id.pipe.ts#L5-L17 |
| `IsObjectIdPipe.transform(value)` | same validity check, returns the string unchanged | `BadRequestException` — same message | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/pipes/is-object-id.pipe.ts#L5-L17 |
| `MongooseModule.forRootAsync(options)` | `options` missing / nullish | `TypeError` reading `options.connectionName` (the first statement of the method) | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose-core.module.ts#L105-L111 |
| `MongooseModule.forFeatureAsync(modelFactories)` | non-iterable value | `TypeError` from `modelFactories.reduce` (the parameter defaults to `[]`) | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose.providers.ts#L116-L124 |

## 2. Token derivation (constants and helpers)

| API | Contract | Source |
| --- | --- | --- |
| `DEFAULT_DB_CONNECTION` | `'DatabaseConnection'` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose.constants.ts#L1 |
| `MONGOOSE_MODULE_OPTIONS` / `MONGOOSE_CONNECTION_NAME` | `'MongooseModuleOptions'` / `'MongooseConnectionName'` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose.constants.ts#L2-L3 |
| `RAW_OBJECT_DEFINITION` | `'RAW_OBJECT_DEFINITION'` — marker for raw schema definitions | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose.constants.ts#L5 |
| `getModelToken(model, connectionName?)` | `` `${model}Model` `` when no connection name; otherwise `` `${getConnectionToken(name)}/${model}Model` `` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/common/mongoose.utils.ts#L9-L14 |
| `getConnectionToken(name?)` | `'DatabaseConnection'` for no name or `DEFAULT_DB_CONNECTION`; `${name}Connection` otherwise | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/common/mongoose.utils.ts#L19-L23 |
| `getWaitForModelInitToken(connectionName?)` | `${connectionToken}/WaitForModelInit` (optional provider injected into model factories) | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/common/mongoose.utils.ts#L25-L27 |
| `handleRetry(retryAttempts, retryDelay, verboseRetryLog)` | defaults `9`, `3000` ms, `false`; logs `Unable to connect to the database.` and rethrows on the last attempt | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/common/mongoose.utils.ts#L29-L65 |

## 3. Decorators and what they bind

| Decorator | Contract | Source |
| --- | --- | --- |
| `@InjectModel(model, connectionName?)` | `Inject(getModelToken(model, connectionName))` — parameter/property decorator | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/common/mongoose.decorators.ts#L7-L8 |
| `@InjectConnection(name?)` | `Inject(getConnectionToken(name))` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/common/mongoose.decorators.ts#L13-L14 |
| `@Schema(options?)` / `@Prop(options?)` / `@Virtual(options?)` | metadata decorators consumed by the `DefinitionsFactory` / `VirtualsFactory`; see `lib/decorators/*` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/decorators/schema.decorator.ts#L1-L20 |
| `SchemaFactory.createForClass(target)` | builds a `mongoose.Schema` from the `@Prop()`/`@Schema()` metadata of `target`; delegates to `DefinitionsFactory` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/factories/schema.factory.ts#L1-L29 |

## 4. Module API contracts

| API | Contract | Source |
| --- | --- | --- |
| `MongooseModule.forRoot(uri, options?)` | registers the connection provider (with retry via `handleRetry`) and the `waitForModelInit` provider; exports the connection token | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose-core.module.ts#L39-L103 |
| `MongooseModule.forRootAsync(options)` | reads `options.connectionName`, builds `MONGOOSE_CONNECTION_NAME`, the options provider and the connection provider; `useFactory`/`useClass`/`useExisting` carry `MongooseOptionsFactory` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose-core.module.ts#L105-L175 |
| `createAsyncProviders(options)` | `useExisting`/`useFactory` → one options provider; otherwise adds `{ provide: useClass, useClass }` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose-core.module.ts#L177-L184 |
| `createAsyncOptionsProvider(options)` | `useFactory` with `inject: options.inject || []`, else an `optionsFactory.createMongooseOptions()` provider | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose-core.module.ts#L186-L213 |
| `createMongooseConnection(...)` | creates the connection, calls `connectionFactory` and `onConnectionCreate`, then awaits `connection.asPromise()` **unless** `lazyConnection` is set | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose-core.module.ts#L215-L232 |
| shutdown | `onApplicationShutdown()` resolves the connection provider from `ModuleRef` and awaits `connection.close()` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose-core.module.ts#L234-L239 |
| `MongooseModule.forFeature(models, connectionName?)` | provider factory for synchronous model definitions `{ name, schema, collection?, discriminators? }` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose.module.ts#L35-L46 |
| `MongooseModule.forFeatureAsync(factories, connectionName?)` | provider factory for async definitions `{ name, useFactory, inject?, imports?, collection?, discriminators? }` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose.module.ts#L47-L60 |
| `createMongooseProviders(connectionName?, models?)` | one provider per model: `getModelToken(name, connectionName)` → `useFactory(connection, waitForModelInit?)` compiling or reusing `connection.models[name]` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose.providers.ts#L78-L114 |
| `createMongooseAsyncProviders(connectionName?, factories?)` | one async provider per factory plus one per discriminator; `inject` is `[connectionToken, waitForModelInitToken, ...factory.inject]` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose.providers.ts#L116-L150 |

## 5. Options, defaults and package metadata

| Option / fact | Default / contract | Source |
| --- | --- | --- |
| `uri`, `retryAttempts`, `retryDelay`, `connectionName`, `connectionFactory`, `lazyConnection`, `onConnectionCreate`, `verboseRetryLog` | `MongooseModuleOptions` fields; retry defaults 9 attempts / 3000 ms / silent | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/interfaces/mongoose-options.interface.ts#L8-L19 |
| `waitForModelInit` | module-level switch (overridable per model with `ModelDefinition#waitForModelInit`); when on, model factories wait for the connection to open, which matters for `lazyConnection` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/interfaces/mongoose-options.interface.ts#L21-L29 |
| `AsyncModelFactory` | omits `collection`, `discriminators` and `waitForModelInit` from `ModelDefinition` and adds `useFactory`/`inject`/`imports` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/interfaces/async-model-factory.interface.ts#L1-L18 |
| `ModelDefinition` | `{ name, schema, collection?, discriminators?, waitForModelInit? }` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/interfaces/model-definition.interface.ts#L1-L26 |
| peer dependencies | `@nestjs/common`/`@nestjs/core` `^11.0.0 \|\| ^12.0.0`, `mongoose` `^7.0.0 \|\| ^8.0.0 \|\| ^9.0.0`, `rxjs ^7.0.0` | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/package.json#L62-L67 |
| package format | ESM-only (`type: module`), no `engines` field | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/package.json#L1-L19 |
| discriminator providers | each discriminator `d` gets its own `getModelToken(d.name, connectionName)` provider wired to the same factory | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose.providers.ts#L148-L160 |
