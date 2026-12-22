# Evidence — `@nestjs/typeorm` 12.0.3 (pack line `nest-typeorm`)

Pinned pack version: `12.0.3`. Offline archive release: `12.0.3` (no version delta).
Full pinned commit of the archive checkout (new rules, best practices, all documents here):
`2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3` (`nestjs/typeorm`).

## Notes on this pass

- The preserved rules keep the commit URLs they shipped with (`6c21d6b64fec5227b28ae903ab25ecbddb5b17c8`
  for `NEST-TYPEORM-001`/`-002` and the `evidence` list, `2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3` for
  `NEST-TYPEORM-003`). No existing selector or citation was edited.
- The pack had no `manifest` block; this pass adds one `declarations[0]` entry for the published
  `engines.node: ">=20.19.0"` (`package.json#L30-L32`) with rule ID `NEST-TYPEORM-004`. Like every
  rule in the pack it is advisory; it is decided from package metadata, not from source syntax.

## Status legend

- **Manifest** — decided from package metadata (compares declared semver ranges).
- **Reproduced** — the rule blocks: the failure follows from the cited source and was reproduced
  with the pinned package.
- **Document (advisory)** — the selector only reports an explicit, provable literal misuse; the evidence
  is the runtime contract at the cited lines.
- **Test** — an upstream test exercises the same runtime failure for the same condition (the rule still
  stays advisory when the test does not assert the exact error text).

## Per-rule evidence (6 rules)

| Rule | Layer | Status | Evidence | Source | Test |
| --- | --- | --- | --- | --- | --- |
| `NEST-TYPEORM-001` | `getRepositoryToken(entity, dataSource?)` argument 0 | Reproduced | A nullish entity is rejected with `CircularDependencyException('@InjectRepository()')`; the `nonNullish` test reports only a provable nullish literal. | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50 | — |
| `NEST-TYPEORM-002` | `@InjectRepository(entity, dataSource?)` argument 0 | Reproduced | Same guard as `NEST-TYPEORM-001`, reached through the decorator. | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50 | — |
| `NEST-TYPEORM-003` | module graph: repository visibility per data source | Document (advisory) | An injected repository must be registered with `TypeOrmModule.forFeature([Entity], dataSource)` in a module visible to the owner (or exported through an import). | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46 | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/tests/e2e/typeorm.spec.ts#L12-L25 |
| `NEST-TYPEORM-004` | `manifest` `engines.node` | **Manifest** (advisory) — **new** | The published package declares `engines: { node: ">=20.19.0" }`. The check compares the consumer's declared range with that range; a missing `engines.node` field is not reported. | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32 | — |
| `NEST-TYPEORM-005` | `TypeOrmModule.forRootAsync(options)` argument 0 | Document (advisory) — **new** | `createAsyncProviders` builds the options provider from `useExisting`/`useFactory`/`useClass`; with none of the three, `createAsyncOptionsProvider` injects `[undefined]` and registers a provider with `useClass: undefined`. The `atLeastOnePresent` check sees only the literal options object; an identifier or spread stays unresolved. | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206 | — |
| `NEST-TYPEORM-006` | `new EntitySchema(options)` argument 0 | Test (kept advisory) — **new** | `getRepositoryToken()` derives the token from `options.target.name` or `options.name` and throws `EntitySchema must have either "target" or "name" defined` when neither exists. The upstream unit test asserts exactly that message for the same condition; the rule stays advisory because the throw happens in the token helper, not in the `new EntitySchema(...)` call the selector matches. | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L63-L74 | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/tests/unit/typeorm-utils.spec.ts#L25-L33 |

## Deliberate zero-false-positive omissions

| Candidate | Why it stayed out |
| --- | --- |
| Requiring a literal `url`/`host`/`password` in `forRoot`/`forRootAsync` | `forRootAsync({ useFactory: (config: ConfigService) => ({ url: config.get('DATABASE_URL') }) })` and `PG*` environment variables are the recommended forms; a rule demanding inline credentials would false-positive on every configuration-driven app. Documented in `NEST-TYPEORM-BP-001`. |
| `synchronize: true` | Legal in development and in tests; flagging it statically would block working programs. Documented in `NEST-TYPEORM-BP-015`. |
| Duplicate data-source names | `DataSourceNameRegistry.register` only logs a warning — the throw is commented out precisely because it caused regressions (`lib/data-source-name.registry.ts#L14-L26`). A blocking rule here would contradict the library. Documented in `NEST-TYPEORM-BP-002`. |
| Nullish `getDataSourceToken()` / `@InjectDataSource()` | The token helper normalizes a nullish name to `'default'` (`typeorm.utils.ts#L24-L33`), so `getDataSourceToken()` is a legal call. |
| `retryAttempts` / `retryDelay` values | Any positive integers are legal; the defaults (10 attempts, 3000 ms) are a tuning decision. Documented in `NEST-TYPEORM-BP-022`. |
| Transaction-manager misuse (using an injected repository inside a transaction) | Requires data-flow analysis across a method body; a per-call selector cannot prove it. Documented in `NEST-TYPEORM-BP-012`. |
| N+1 / eager relations | Query-shape and performance concerns that depend on runtime relation configuration; not provable from a single call site. Documented in `NEST-TYPEORM-BP-020` and `-021`. |
| `forRootAsync` with `useClass` not implementing `TypeOrmOptionsFactory` | Structural typing is erased in the analysed source and the class may come from another module; a rule would need whole-program type resolution. |
| Migration classes with injected dependencies | TypeORM instantiates migrations itself; detecting DI in a class that extends `MigrationInterface` is a valid architectural check but not a runtime throw, and it is a cross-file property. Documented in `NEST-TYPEORM-BP-016`. |

## Scope and examples

Snippets assume `import { TypeOrmModule } from '@nestjs/typeorm'` and `import { EntitySchema } from 'typeorm'`.
`options`, `Photo` and `TypeOrmConfigService` stand for application values. `engines.node` rows evaluate
the consumer's `package.json`.

| Rule | Invalid | Valid neighbor | Left unresolved (advisory) |
| --- | --- | --- | --- |
| `NEST-TYPEORM-001` / `-002` | `getRepositoryToken(null)` | `getRepositoryToken(Photo)` | `getRepositoryToken(entityFromConfig)` |
| `NEST-TYPEORM-003` | `@InjectRepository(Photo)` without a visible `forFeature([Photo])` | repository registered in the owning module | repository provided through a re-exported module |
| `NEST-TYPEORM-004` | `engines: { node: "18.x" }` or `"20.0.0"` | `engines: { node: ">=20.19.0" }`, `"^22.0.0"` | no `engines` field at all |
| `NEST-TYPEORM-005` | `TypeOrmModule.forRootAsync({})`, `forRootAsync({ inject: [] })` | `forRootAsync({ useFactory: () => ({ type: 'postgres', url }) })`, `{ useClass }`, `{ useExisting }` | `forRootAsync(options)` |
| `NEST-TYPEORM-006` | `new EntitySchema({ columns: {} })` | `new EntitySchema({ name: 'Photo', columns: {} })`, `new EntitySchema({ target: Photo, … })` | `new EntitySchema(options)` |

Best-practice documents split by topic: `nest-typeorm/<topic>.md` for `core` (inline),
`datasource-and-repositories`, `transactions-and-migrations`, `testing-and-performance`.
