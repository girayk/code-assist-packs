# Evidence — `@nestjs/graphql` v14.2.2 pack

Pinned checkout: `nestjs/graphql` @ `2aa74f24ba581bff9cd2a37b3a991aead9bdb317`. The monorepo carries
three packages: `packages/graphql` (the module, schema builder, type factories and the graphql-ws
subscription service), `packages/apollo` (Apollo drivers, GraphiQL landing page, the `@Plugin()`
decorator and its explorer) and `packages/mercurius` (Mercurius drivers, hooks and plugins). Every
link below is a pinned `blob/<sha>/...#Lx-Ly` permalink whose path is repo-root relative, or an
archived official documentation page kept with its `.md` suffix exactly as published.

Status meanings:

- **Block** — allowed to fail a build: `prohibit` on a symbol verified absent from the pinned
  package, or a runtime `throw` with a paired upstream test.
- **Document** — a real contract that is not provable under the blocking bar; shipped as `advisory`
  (or as best practice only, when no selector can express it).
- **Hold** — contract known but deliberately not encoded as a rule (reason given).

## Rule rows

| Rule | Status | Why | Source / test |
| --- | --- | --- | --- |
| NEST-GQL-001 | Block (c) | `registerEnumType` throws `registerEnumType requires an "options" object with a non-empty "name" ...` when the options object has no non-empty string `name`, and the upstream validation spec asserts the same rejection. The rule checks `name` on argument 1. | [register-enum-type.factory.ts#L49-L68](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L49-L68); test [enum-union-options-validation.spec.ts#L20-L73](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/tests/type-factories/enum-union-options-validation.spec.ts#L20-L73) |
| NEST-GQL-002 | Block (c) | `createUnionType` validates the same way: a missing or empty `name` throws, asserted by the same upstream spec. The rule checks `name` on argument 0. | [create-union-type.factory.ts#L58-L80](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80); test [enum-union-options-validation.spec.ts#L20-L73](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/tests/type-factories/enum-union-options-validation.spec.ts#L20-L73) |
| NEST-GQL-003 | Block (c) | The same factory requires `types` to be a thunk: an array is rejected at runtime, and the upstream spec covers the `types` shape. The rule checks `types` on argument 0 is a function. | [create-union-type.factory.ts#L58-L80](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80); test [enum-union-options-validation.spec.ts#L20-L73](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/tests/type-factories/enum-union-options-validation.spec.ts#L20-L73) |
| NEST-GQL-004 | Document (advisory) | `@ResolveField()` writes its metadata onto a method; the decorator's descriptor handling is not exercised by an accessor, so the resolver is never registered. No upstream test asserts the accessor case, so the rule stays advisory (`argumentContract` `decoratorTarget` rejecting `accessor`). | [resolve-field.decorator.ts#L100-L115](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115); documented as `NEST-GQL-BP-008` |
| NEST-GQL-005 | Document (advisory) | `GraphQLModule.forRoot` calls `assertDriver(options)`, which logs and throws `Missing "driver" option...` when the options object has none; the driver class is then bound with `useClass: options.driver`. The throw is real but has no paired upstream test in the pinned checkout, so the rule stays advisory. See the section below. | [graphql.module.ts#L109-L127](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127), [graphql.module.ts#L241-L251](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L241-L251), [quick-start.md](https://docs.nestjs.com/graphql/quick-start.md) |
| NEST-GQL-006 | Document (advisory) | `GraphQLModule.forRootAsync` runs the same `assertDriver` before the options are resolved, and the factory result is typed `Omit<T, 'driver'>`, so a driver returned from `useFactory` is silently unused. Same throw, no paired test: advisory. See the section below. | [graphql.module.ts#L129-L148](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148), [gql-module-options.interface.ts#L167-L187](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/interfaces/gql-module-options.interface.ts#L167-L187), [quick-start.md](https://docs.nestjs.com/graphql/quick-start.md) |

Pack totals: **6** rules — **3 blocking** (NEST-GQL-001, NEST-GQL-002, NEST-GQL-003) and **3 advisory**
(NEST-GQL-004, NEST-GQL-005, NEST-GQL-006). No `manifest` declaration is added: the archive
`manifest.json` records `"engines": null` for `@nestjs/graphql@14.2.2`, so there is no published
`engines.node` range for a compatibility rule to compare against.

## New rule: NEST-GQL-005 — `driver` on `GraphQLModule.forRoot`

```jsonc
{ "feature": "graphqlModuleOptions", "kind": "call", "names": ["GraphQLModule.forRoot"],
  "from": "@nestjs/graphql",
  "argumentContract": {
    "argument": 0,
    "within": { "decorator": { "from": "@nestjs/common", "name": "Module" }, "field": "imports" },
    "test": { "kind": "function", "path": ["driver"] },
    "rule": { "id": "NEST-GQL-005", "advisory": true, "source": "…graphql.module.ts#L109-L127", … } } }
```

- **Why it fires:** `forRoot` calls `this.assertDriver(options)` as its first statement, and
  `assertDriver` throws `Error('Missing "driver" option. In the latest version of "@nestjs/graphql"
  package (v10) a new required configuration property called "driver" has been introduced...')` when
  `options.driver` is falsy. The next lines bind `useClass: options.driver` to the
  `AbstractGraphQLDriver` provider, so a non-constructor value (for example the string
  `'ApolloDriver'`) breaks Nest's provider resolution just as surely as an absent one.
  Source: [graphql.module.ts#L109-L127](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127),
  [graphql.module.ts#L241-L251](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L241-L251).
- **Why `within`:** a GraphQL module is registered inside `@Module({ imports: [...] })`. Without the
  `within` location the engine never sees the options object there (it reports an unresolved
  argument), which was verified with the smoke fixtures; with `within` the same rule also fires for
  a top-level `GraphQLModule.forRoot(...)` const.
- **Zero-false-positive notes:** `expect` is only evaluated when the whole options object is a
  literal. `GraphQLModule.forRoot(buildOptions())`, `GraphQLModule.forRoot({ ...base, path: '/g' })`
  and `forRoot({ driver: ApolloDriver, … })` all resolve to `unknown` (no finding): in the last case
  the imported driver class cannot be resolved by the engine, so the report says
  `Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot` rather than claiming a violation.
  This is the same behaviour the other `@nestjs/*` packs show for option checks on
  `Module.forRoot(...)` calls.
- **Smoke:** `NEST-GQL-005` fires for a literal options object without `driver` and for
  `driver: 'ApolloDriver'`; it stays silent for `driver: ApolloDriver`, for a spread base object and
  for options built by a call (the latter two report `unknown`).

## New rule: NEST-GQL-006 — `driver` on `GraphQLModule.forRootAsync`

```jsonc
{ "feature": "graphqlModuleOptions", "kind": "call", "names": ["GraphQLModule.forRootAsync"],
  "from": "@nestjs/graphql",
  "argumentContract": {
    "argument": 0,
    "within": { "decorator": { "from": "@nestjs/common", "name": "Module" }, "field": "imports" },
    "test": { "kind": "function", "path": ["driver"] },
    "rule": { "id": "NEST-GQL-006", "advisory": true, "source": "…graphql.module.ts#L129-L148", … } } }
```

- **Why it fires:** `forRootAsync` calls `assertDriver(options)` on the async options object before
  building the async providers, and `GqlModuleAsyncOptions` types the factory as
  `Omit<TOptions, 'driver'>`, while the driver is bound with `useClass: options.driver` from the
  outer object. A configuration of the shape
  `forRootAsync({ useFactory: () => ({ driver: ApolloDriver }) })` therefore never reaches Nest's
  driver provider and throws the same `Missing "driver" option...` error at module registration.
  Source: [graphql.module.ts#L129-L148](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148),
  [gql-module-options.interface.ts#L167-L187](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/interfaces/gql-module-options.interface.ts#L167-L187),
  [quick-start.md](https://docs.nestjs.com/graphql/quick-start.md).
- **Zero-false-positive notes:** identical to NEST-GQL-005. Async options stored in a variable, or
  built with a spread, stay `unknown`. Registering a driver from a dedicated
  `GqlOptionsFactory.createGqlOptions()` cannot hide it, because `driver` is never part of that
  result type.
- **Smoke:** `NEST-GQL-006` fires for `forRootAsync({ useFactory })` without a driver and for a
  driver returned from the factory; it stays silent for `{ driver: ApolloDriver, useClass: … }` and
  for options passed as a variable.

## Held contracts (deliberately not encoded as rules)

| Contract | Status | Why it is held | Evidence |
| --- | --- | --- | --- |
| `graphql-ws` `server` option must be a `WebSocketServer` created with `{ noServer: true }` | Hold | The driver throws `Custom WebSocketServer passed to "graphql-ws" must be instantiated with "noServer: true".`, but the check reads a runtime `options.noServer` property of an object built elsewhere (typically in a module or a shared file), which no per-call selector can prove. Covered by `NEST-GQL-BP-016`. | [gql-subscription.service.ts#L95-L99](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/services/gql-subscription.service.ts#L95-L99) |
| `@Plugin()` providers must be static (singleton) | Hold | The throw depends on Nest's dependency-tree scope (`isDependencyTreeStatic()`, `isTransient`), which is a wiring property of the whole module graph, not of the decorated class. Covered by `NEST-GQL-BP-022`. | [plugins-explorer.service.ts#L19-L36](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/apollo/lib/services/plugins-explorer.service.ts#L19-L36) |
| `MercuriusGatewayDriver` rejects `transformSchema` | Hold | The driver throws `The "transformSchema" option is not supported by the MercuriusGatewayDriver...`, but the guard runs inside `mergeDefaultOptions` and the only observable call site is the options literal of `GraphQLModule.forRoot({ driver: MercuriusGatewayDriver, transformSchema })`. A selector keyed on `transformSchema` on every `forRoot` call would false-positive on the Apollo drivers, and keying it on the driver class needs identity that the engine cannot prove for an imported symbol. Covered by `NEST-GQL-BP-024`. | [mercurius-gateway.driver.ts#L13-L24](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/mercurius/lib/drivers/mercurius-gateway.driver.ts#L13-L24) |
| Drivers refuse an unsupported HTTP adapter (`No support for current HttpAdapter: …`) | Hold | The platform name is read from `httpAdapterHost.httpAdapter.getType()` at `start()`, so the value is a runtime fact of the application, not of the source text. Covered by `NEST-GQL-BP-001`. | [mercurius.driver.ts#L57-L62](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/mercurius/lib/drivers/mercurius.driver.ts#L57-L62), [apollo-base.driver.ts#L98-L110](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/apollo/lib/drivers/apollo-base.driver.ts#L98-L110) |
| `autoSchemaFile` together with `typePaths`/`typeDefs` silently ignores the SDL | Hold | `generateSchema` branches on `autoSchemaFile` first, so the combination is wasteful rather than fatal, and both options are legal types. A rule would have to prove which of the two the author meant. Documented in `NEST-GQL-BP-002`. | [graphql.factory.ts#L70-L107](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.factory.ts#L70-L107) |
| `directiveResolvers` is ignored and only logs a warning | Hold | The option still exists in `GqlModuleOptions` (marked `@deprecated`), so it is not a symbol absent from the package, and the effect is a startup warning, not a throw. A "must not be set" rule would need to flag a legal option field; the contract is documented in `NEST-GQL-BP-023` instead. | [graphql.factory.ts#L45-L49](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.factory.ts#L45-L49), [gql-module-options.interface.ts#L44-L52](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/interfaces/gql-module-options.interface.ts#L44-L52) |
| `@Directive` SDL must start with `@` | Hold | `@Directive` parses `'type String ' + sdl` eagerly and throws `DirectiveParsingError`, and the mistake (`@Directive('key(fields: "id")')`) is common. The engine's `argumentContract` does support `{ "kind": "prefix", "prefix": "@" }`, but the decorator also accepts an array of SDL strings (`@Directive(['@key(fields: "id")', '@shareable'])`) whose elements no `prefix` test can inspect, so the rule would miss half the call sites while reporting `unknown` for the array form. Documented in `NEST-GQL-BP-023`. | [directive.decorator.ts#L13-L48](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/directive.decorator.ts#L13-L48) |
| `registerEnumType`/`createUnionType` with a `name` that is not a valid GraphQL type name | Hold | The factories only check that `name` is a non-empty string; a name such as `'my-enum'` fails later in the schema builder with a generic GraphQL.js error whose origin the selector engine cannot link back to the call. | [register-enum-type.factory.ts#L49-L68](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L49-L68) |

## Deferred / deliberately omitted

- **`skipInstallation`** — not an option of this release. `GqlModuleOptions`
  ([gql-module-options.interface.ts#L18-L165](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/interfaces/gql-module-options.interface.ts#L18-L165))
  has no such field and no code path reads it, so neither a rule nor a best-practice entry was
  written for it.
- **`manifest.declarations` (`engines.node`)** — the archive `manifest.json` records
  `"engines": null`, so there is no published range to compare against; adding one would invent a
  compatibility contract.
- **A `prohibit` rule for removed symbols** — nothing qualifies. `@nestjs/graphql` 14.2.2 removed
  the `graphql-playground` package and the `subscriptions-transport-ws` transport, but `playground`
  is still a (deprecated) boolean option and `installSubscriptionHandlers` is still read by the
  Apollo driver, so both are legal API; no exported symbol was dropped in a way that a
  `prohibit` rule could prove from the pinned checkout with a zero false-positive rate.
- **`fieldResolverEnhancers` value check** — an `array` + `itemExpect ["nonEmptyString"]` check was
  considered and rejected: the allowed values are `'guards' | 'interceptors' | 'filters'`, and the
  engine's `itemExpect` list has no enum test for string literals, so a check would accept a typo.
  The option is covered by `NEST-GQL-BP-008`.
- **Introspection / GraphiQL defaults in production** — a rule that requires `introspection: false`
  would fire on every development configuration and on any deployment that intentionally exposes the
  schema; the default already follows `NODE_ENV`. Covered by `NEST-GQL-BP-018`.
- **DataLoader and context shape** — DataLoader instances are ordinary constructor calls from the
  `dataloader` package, outside this dependency's surface; the per-request contract is documented in
  `NEST-GQL-BP-014` and `NEST-GQL-BP-015` only.
- **Unencoded option contracts** — `sortSchema`, `transformAutoSchemaFile`, `orphanedTypes`,
  `include`/`registerIn`, `definitions.path` and `formatError` masking are all configuration facts
  with no observable call-site violation, so they live in `docs/sdk-contracts.md` and in the
  `bestPractices` entries rather than in selectors.
