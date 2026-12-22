# `@nestjs/graphql` v14.2.2 — code-assist pack

Deterministic rules and reviewed best practices for **`@nestjs/graphql` 14.2.2** (`nestjs/graphql`,
monorepo packages `packages/graphql`, `packages/apollo`, `packages/mercurius`, pinned at
`2aa74f24ba581bff9cd2a37b3a991aead9bdb317`). Everything in this pack is derived from that pinned
checkout and the archived official documentation; every citation is a pinned
`blob/<sha>/...#Lx-Ly` permalink or an archived docs URL.

- Rules: **6** unique ids, prefix `NEST-GQL-` — **6 blocking**, **0 advisory**.
- Best practices: **24** entries, prefix `NEST-GQL-BP-`, across the 5 required topics.
- Engine-independent contract inventory: **48** numbered rows in [`sdk-contracts.md`](sdk-contracts.md).
- Per-rule status and justification: [`evidence.md`](evidence.md).

## Rule table

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| NEST-GQL-001 | `checks` `nonEmptyString` on `registerEnumType` argument 1 `name` | yes | `registerEnumType` throws unless the options object carries a non-empty string `name`. |
| NEST-GQL-002 | `checks` `nonEmptyString` on `createUnionType` argument 0 `name` | yes | `createUnionType` throws unless the options object carries a non-empty string `name`. |
| NEST-GQL-003 | `checks` `function` on `createUnionType` argument 0 `types` | yes | Union member types must be supplied as a thunk (`() => [A, B]`), never as an array. |
| NEST-GQL-004 | `argumentContract` `decoratorTarget` rejecting `accessor` | yes | `@ResolveField()` only installs resolver metadata for methods; on a getter the metadata decorator throws a `TypeError`. |
| NEST-GQL-005 | `argumentContract` `function` on path `driver` of `GraphQLModule.forRoot` argument 0 | yes | `forRoot` requires a driver class: `assertDriver` throws `Missing "driver" option...` and the class is bound with `useClass`. |
| NEST-GQL-006 | `argumentContract` `function` on path `driver` of `GraphQLModule.forRootAsync` argument 0 | yes | `forRootAsync` reads the driver from the async options object itself; the factory result is `Omit<T, 'driver'>`. |

NEST-GQL-005 and NEST-GQL-006 are located with `within: { decorator: Module, field: imports }` so they
also fire where GraphQL modules are actually registered (`@Module({ imports: [...] })`) and not only
at a module top level.

## Best-practice topics

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 5 | Required `driver` class, choosing code first vs schema first, `forRootAsync` wiring, `graphiql` vs the deprecated `playground` alias, scoping endpoints with `include`/`registerIn`. |
| `schema-and-resolvers` | 7 | `autoSchemaFile` forms and `sortSchema`, `buildSchemaOptions.orphanedTypes`, `@ResolveField` + `fieldResolverEnhancers`, `@InterfaceType` resolution, custom scalars and scalar modes, schema-first definitions generation, the optional CLI plugin. |
| `context-and-dataloaders` | 4 | Per-request `context`, request-scoped DataLoaders, `{ cache: false }` for subscription loaders, per-connection state on `extra` over graphql-ws. |
| `errors-and-security` | 4 | `formatError` masking and the driver's `autoTransformHttpErrors` wrapper, disabling introspection (including on the subscriptions server), complexity limits, WebSocket authorization with `onConnect`/`onSubscribe`. |
| `federation-and-plugins` | 4 | Federation subgraphs and the `gateway`/`server` split, singleton `@Plugin()` providers, directives through `transformSchema` (`directiveResolvers` is ignored), what the gateway `transformSchema` is not. |

## Files

- [`evidence.md`](evidence.md) — one row per rule id: Block / Document / Hold, the reason, the pinned
  source plus upstream test permalinks, a dedicated section per new rule, the held contracts table
  and the "Deferred / deliberately omitted" list.
- [`sdk-contracts.md`](sdk-contracts.md) — 48 numbered, engine-independent contract rows for
  `@nestjs/graphql@14.2.2` and its Apollo/Mercurius drivers, each with the detection pattern that
  would observe it.

Related research notes kept for this pack line:

- [nestjs-ext-graphql.md](https://github.com/girayk/code-assist/blob/main/docs/research/nestjs-ext-graphql.md)
- [nestjs-integrations-coverage.md](https://github.com/girayk/code-assist/blob/main/docs/research/framework-inventory/nestjs-integrations-coverage.md)

## Zero-false-positive notes

- Blocking is limited to the categories the authoring spec allows: the three type-factory throws that
  have paired upstream rejection tests in `tests/type-factories/enum-union-options-validation.spec.ts`
  (NEST-GQL-001 … NEST-GQL-003). No `manifest` declaration is added: `manifest.json` records
  `"engines": null` for 14.2.2, so there is no published `engines.node` range to compare against.
- NEST-GQL-004, NEST-GQL-005 and NEST-GQL-006 block without a paired upstream test: the failure
  follows from the cited source and was reproduced with the pinned package.
- NEST-GQL-005/006 only report when the options object is a literal. Options passed as a variable,
  built by a call, or spread from another object stay `unknown`, and so does a `driver` given as an
  imported class (the engine cannot resolve a constructor from another package), so a canonical
  `driver: ApolloDriver` registration produces no finding.
- Configuration facts with no observable call-site violation — `sortSchema`, `transformAutoSchemaFile`,
  `orphanedTypes`, `include`/`registerIn`, `definitions.path`, introspection defaults, `directiveResolvers`
  being ignored, `formatError` masking, DataLoader scoping — are documented as best practices and SDK
  contracts instead of rules.

## Verification

- `verify.cjs`: `parsePack ok`, 4 preserved selectors + 2 appended, 52 URLs verified offline, 24
  bestPractices entries with the topic counts above, `sdk-contracts.md` row count ≥ 20, 0 leak hits.
- `smoke.cjs` (real `analyze()`): 16 cases — every new rule has a violating fixture, a valid neighbour
  and an opaque fixture; NEST-GQL-001 … NEST-GQL-004 each have a violating and a valid fixture. All 16
  pass.
