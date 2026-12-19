# Evidence — `@nestjs/mongoose` 12.0.2 (pack line `nest-mongoose`)

Pinned pack version: `12.0.2`. Offline archive release: `12.0.2`.
Full commit of the archive checkout (new rules, best practices, all documents here):
`5f66e9841fc9af2b0d630d37e62458cd92ad8d92` (`nestjs/mongoose`).

## Version and commit notes

- No pack/archive version delta: the pack pins `12.0.2` and the archive release is `12.0.2`.
- The preserved rules keep the commit URLs they shipped with (`4a5d99a9b068ec7e7d37550414783af246b21917`
  for `NEST-MONGOOSE-001` and the `evidence` list, `49d389771c22e414dd96a574b0b0bf15c574cf93` for
  `NEST-MONGOOSE-002`). Those URLs are preserved byte-identically — no rule text or citation of an
  existing rule was edited.
- The archive `manifest.json` names release `12.0.2`, while the pinned checkout's `package.json` still
  declares `version: 12.0.1`; this tag-vs-gitHead delta is the one the baseline evidence already
  recorded. Every line range added in this pass was read and verified against that checkout.

## Status legend

- **Document (advisory)** — the selector only reports an explicit, provable literal misuse and never a
  shape the engine cannot resolve; the evidence is the documented runtime contract (source line + the
  guard / token derivation it relies on). No rule in this pack is blocking, so no rule needs a paired
  upstream rejection test.

## Per-rule evidence (6 rules)

| Rule | Layer | Status | Evidence | Source | Test |
| --- | --- | --- | --- | --- | --- |
| `NEST-MONGOOSE-001` | `MongooseModule.forFeature(models)` argument 0 | Document (advisory) | `forFeature` expects an array of model definitions and reduces over it; a missing argument is allowed by the rule (`allowMissing: true`). | https://github.com/nestjs/mongoose/blob/4a5d99a9b068ec7e7d37550414783af246b21917/lib/mongoose.providers.ts#L78-L87 | — |
| `NEST-MONGOOSE-002` | module graph: model visibility per connection | Document (advisory) | A model injected with `@InjectModel(name, connection)` must be registered with `forFeature` for that connection in a module visible to the owner. | https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44 | https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/tests/e2e/mongoose.spec.ts#L12-L32 |
| `NEST-MONGOOSE-003` | `MongooseModule.forFeatureAsync(factories)` argument 0 | Document (advisory) — **new** | `createMongooseAsyncProviders` reduces over `modelFactories` (default `[]`), so a nullish or non-array value is not iterable; the rule uses the `array` test with `allowMissing: true` so an omitted argument stays valid. | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose.providers.ts#L116-L124 | — |
| `NEST-MONGOOSE-004` | `MongooseModule.forRootAsync(options)` argument 0 | Document (advisory) — **new** | `forRootAsync` reads `options.connectionName` on its first line and builds providers from `options`, so a missing, nullish or non-object argument fails before any connection is created; the `plainObject` test reports only provable non-object literals (identifiers and calls stay unresolved). | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose-core.module.ts#L105-L111 | — |
| `NEST-MONGOOSE-005` | `@InjectModel(model, connection?)` argument 0 | Document (advisory) — **new** | `getModelToken` builds `` `${model}Model` `` (or `` `${connectionToken}/${model}Model` ``), while `forFeature`/`forFeatureAsync` register providers under the same formula from their `name`; an empty-string name can never match a registered token. Identifier and member-expression names (`Cat.name`) stay unresolved. | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/common/mongoose.utils.ts#L9-L14 | — |
| `NEST-MONGOOSE-006` | `SchemaFactory.createForClass` / `DefinitionsFactory.createForClass` argument 0 | Document (advisory) — **new** | `DefinitionsFactory.createForClass` throws `Target class "undefined" passed in to the "DefinitionsFactory#createForClass()" method is "undefined".` for a falsy target; `SchemaFactory.createForClass` delegates to it. The `nonNullish` test reports only a provable nullish literal. | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/factories/definitions.factory.ts#L18-L23 | — |

### Why no rule in this pack is blocking

`NEST-MONGOOSE-003` … `NEST-MONGOOSE-006` each surface as a runtime `TypeError` or thrown `Error`, but
the upstream test suite contains no paired rejection test asserting the same error for the same
argument condition (`tests/e2e/**` covers wiring and token resolution, not argument guards). Under the
pack's blocking bar (manifest range, removed symbol, or a runtime throw with a paired upstream
rejection test) they therefore stay `"advisory": true`.

## Deliberate zero-false-positive omissions

| Candidate | Why it stayed out |
| --- | --- |
| Requiring `uri` in `forRoot(...)` / `forRootAsync(...)` | The connection string legitimately comes from `ConfigService`, `MongooseModule.forRootAsync({ useFactory: (config) => ({ uri: config.get('MONGODB_URI') }) })`, or `uri` is built from `host`/`port`/`database` options. Any rule demanding an inline literal would false-positive on configuration-driven setup. |
| `retryAttempts` / `retryDelay` values | Any positive integer is legal; the defaults (9 attempts, 3000 ms) are a tuning decision. Documented in `NEST-MONGOOSE-BP-016`. |
| `forFeature` / `forFeatureAsync` with an empty array | Legal (no providers) and sometimes intentional in generated code. |
| `@InjectConnection()` with no argument on a multi-connection app | The default connection token is valid even when named connections also exist; the mismatch only surfaces where a specific connection was meant. Documented in `NEST-MONGOOSE-BP-013`. |
| `lazyConnection` and `waitForModelInit` | Both default to off; enabling them is a deployment decision, not a misuse. Documented in `NEST-MONGOOSE-BP-005` and `NEST-MONGOOSE-BP-017`. |
| `@Prop()` missing a `type` for unions, arrays or refs | The error (`CannotDetermineTypeError`) is thrown while a schema is built from a decorated class, which is a reflective/runtime path the selector engine cannot evaluate from source. Documented in `NEST-MONGOOSE-BP-008`. |
| Transaction/session misuse (`startSession` without `withTransaction`, writes outside the session) | Cross-call data flow that a per-call selector cannot prove; documented in `NEST-MONGOOSE-BP-014`. |
| `overwriteModels` in production | Legal option with real trade-offs; documented in `NEST-MONGOOSE-BP-022`. |
| Duplicate `forRoot` registrations in one app | The last registration wins by design in the module container; detecting it needs app-level composition analysis that the pack's `features` block does not model. Documented in `NEST-MONGOOSE-BP-006`. |

## Scope and examples

Snippets assume `import { MongooseModule, InjectModel, Schema, SchemaFactory } from '@nestjs/mongoose'`.
`readValue()` and `factories` / `options` / `target` stand for opaque application values.

| Rule | Invalid | Valid neighbor | Left unresolved (advisory) |
| --- | --- | --- | --- |
| `NEST-MONGOOSE-001` | `MongooseModule.forFeature(null)` | `MongooseModule.forFeature([{ name: 'Cat', schema: CatSchema }])` | `MongooseModule.forFeature(readModels())` |
| `NEST-MONGOOSE-002` | `@InjectModel('Cat')` without a visible `forFeature([{ name: 'Cat', … }])` | model registered in the owning module | model registered through a re-exported module the engine cannot resolve |
| `NEST-MONGOOSE-003` | `MongooseModule.forFeatureAsync('oops')` | `MongooseModule.forFeatureAsync([{ name: 'Cat', useFactory: () => ({}) }])` | `MongooseModule.forFeatureAsync(factories)` |
| `NEST-MONGOOSE-004` | `MongooseModule.forRootAsync()` / `forRootAsync('postgres://x')` | `MongooseModule.forRootAsync({ useFactory: () => ({ uri }) })` | `MongooseModule.forRootAsync(options)` |
| `NEST-MONGOOSE-005` | `@InjectModel('')` | `@InjectModel('Cat')` | `@InjectModel(Cat.name)` |
| `NEST-MONGOOSE-006` | `SchemaFactory.createForClass(undefined)` | `SchemaFactory.createForClass(Cat)` | `SchemaFactory.createForClass(target)` |

Best-practice documents split by topic: `nest-mongoose/<topic>.md` for `core` (inline),
`schemas-and-models`, `connections-and-transactions`, `hooks-and-plugins`.
