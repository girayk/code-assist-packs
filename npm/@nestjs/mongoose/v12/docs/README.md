# nest-mongoose (`@nestjs/mongoose` v12)

NestJS integration for Mongoose: synchronous and asynchronous connection registration
(`MongooseModule.forRoot` / `forRootAsync`, named connections), the model feature modules
(`forFeature` / `forFeatureAsync`, `@InjectModel`, `getModelToken`), the schema decorators
(`@Schema()`, `@Prop()`, `@Virtual()` and the `SchemaFactory` / `DefinitionsFactory` builders) and the
connection lifecycle (retry, `lazyConnection`, `onConnectionCreate`, shutdown close).

The `mongoose` driver itself and `mongodb` are peer dependencies: their runtime options and connection
strings are documented here only where `@nestjs/mongoose` passes them through. Companion Nest packages
are not asserted by any rule or best practice in this pack.

## Versions and pins

| Fact | Value |
| --- | --- |
| Pack line / dependency | `nest-mongoose` / `@nestjs/mongoose` |
| Pinned pack version | `12.0.2` |
| Offline archive release | `12.0.2` |
| Full commit of the archive checkout (new rules, best practices, all documents here) | `5f66e9841fc9af2b0d630d37e62458cd92ad8d92` |
| Earlier commits still cited by the preserved rules | `4a5d99a9b068ec7e7d37550414783af246b21917` (`evidence` / `NEST-MONGOOSE-001`), `49d389771c22e414dd96a574b0b0bf15c574cf93` (`NEST-MONGOOSE-002`) |
| Upstream repository | https://github.com/nestjs/mongoose |
| Node.js requirement (manifest) | none declared (`engines: null`) |
| Package format | ESM-only (`type: module`) |
| Peer dependencies | `@nestjs/common ^11.0.0 \|\| ^12.0.0`, `@nestjs/core ^11.0.0 \|\| ^12.0.0`, `mongoose ^7.0.0 \|\| ^8.0.0 \|\| ^9.0.0`, `rxjs ^7.0.0` |

The archive `manifest.json` reports release `12.0.2`, while the pinned checkout's `package.json` still
carries `version: 12.0.1` (the tag/gitHead delta recorded in the baseline evidence). Every line range in
this directory was verified against that pinned checkout.

## What this pack verifies

The pack carries 8 selectors and 6 rule IDs — **all advisory** (no blocking rule):

| Rule | Layer | Status | What it catches | Source |
| --- | --- | --- | --- | --- |
| `NEST-MONGOOSE-001` | `MongooseModule.forFeature(models)` | advisory | a non-array first argument (missing argument is allowed) | https://github.com/nestjs/mongoose/blob/4a5d99a9b068ec7e7d37550414783af246b21917/lib/mongoose.providers.ts#L78-L87 |
| `NEST-MONGOOSE-002` | module graph (`forFeature` ↔ `@InjectModel`, per connection) | advisory | a model injected with a name/connection that the owning module never registered | https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44 |
| `NEST-MONGOOSE-003` | `MongooseModule.forFeatureAsync(factories)` | advisory (new) | a non-array first argument (the provider builder reduces over it) | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose.providers.ts#L116-L124 |
| `NEST-MONGOOSE-004` | `MongooseModule.forRootAsync(options)` | advisory (new) | a missing, nullish or non-object first argument (`connectionName` is read from it) | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/mongoose-core.module.ts#L105-L111 |
| `NEST-MONGOOSE-005` | `@InjectModel(name, connection?)` | advisory (new) | an empty-string model name (the token cannot match a registered provider) | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/common/mongoose.utils.ts#L9-L14 |
| `NEST-MONGOOSE-006` | `SchemaFactory.createForClass` / `DefinitionsFactory.createForClass` | advisory (new) | a nullish target class (`DefinitionsFactory` throws) | https://github.com/nestjs/mongoose/blob/5f66e9841fc9af2b0d630d37e62458cd92ad8d92/lib/factories/definitions.factory.ts#L18-L23 |

The 4 baseline selectors (selectors `[0..3]`) and the `features` block are preserved from `HEAD`; the 4
new selectors are appended after them with IDs `NEST-MONGOOSE-003` … `NEST-MONGOOSE-006`.

## Best-practice topics

`bestPractices` holds 23 entries, `NEST-MONGOOSE-BP-001` … `NEST-MONGOOSE-BP-023`, split over four
topics. The `core` entries render inline in the release guide; every other topic renders as its own
topic guide file, `nest-mongoose/<topic>.md`.

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 6 | configuration-driven URIs, derived tokens, Nest-managed shutdown, the v12 runtime floor, `waitForModelInit`, one connection registration per app |
| `schemas-and-models` | 6 | `@Schema()` + `SchemaFactory`, explicit `@Prop({ type })` for arrays/unions/refs, discriminators, index builds in a release step, lean/index-backed queries, embedded vs raw definitions |
| `connections-and-transactions` | 5 | named connections repeated everywhere, sessions and `withTransaction`, ObjectId pipes, retry/timeout tuning, `onConnectionCreate`/`connectionFactory` |
| `hooks-and-plugins` | 6 | hooks before model compilation (`forFeatureAsync`), function expressions and throwing to abort, per-schema vs per-connection plugins, `@Virtual()`, re-registration behaviour, overriding models in tests |

Every entry carries `severity` (`must` / `should` / `avoid` / `info`), a concrete trigger, guidance with
the runtime invariant behind it, `avoid` / `prefer`, a checklist, a short example and a source. Sources
are pinned GitHub blobs of the commit above with in-range line numbers, or archived
`docs.nestjs.com` anchors from the offline documentation set.

## Documents in this directory

| File | Contents |
| --- | --- |
| [`evidence.md`](./evidence.md) | per-rule evidence for all 6 rule IDs (all advisory), the version/delta note, the deliberate zero-false-positive omission list, and the scope-and-examples table |
| [`sdk-contracts.md`](./sdk-contracts.md) | engine-independent contract inventory: throw sites and messages, token derivation formulas, decorator metadata, module/provider contracts, connection lifecycle options and defaults, pipes and error classes — every row pinned to the commit above |

This directory is ignored by the runtime loader and is not part of the distributed pack.
