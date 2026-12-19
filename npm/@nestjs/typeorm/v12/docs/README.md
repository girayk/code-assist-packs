# nest-typeorm (`@nestjs/typeorm` v12)

NestJS integration for TypeORM: data source registration (`TypeOrmModule.forRoot` / `forRootAsync`,
named data sources, `autoLoadEntities`, `manualInitialization`), repository and entity-manager
providers (`forFeature`, `@InjectRepository`, `@InjectDataSource`, `getRepositoryToken`,
`getDataSourceToken`, `getEntityManagerToken`) and the data source lifecycle (bootstrap retry and
`onApplicationShutdown → destroy()`).

TypeORM itself (`DataSource`, `EntityManager`, `QueryRunner`, migrations) is a peer dependency: it is
referenced here only where `@nestjs/typeorm` builds tokens, providers or shutdown handling for it.
Companion Nest packages are not asserted by any rule or best practice in this pack.

## Versions and pins

| Fact | Value |
| --- | --- |
| Pack line / dependency | `nest-typeorm` / `@nestjs/typeorm` |
| Pinned pack version | `12.0.3` |
| Offline archive release | `12.0.3` (no delta) |
| Full pinned commit (new rules, best practices, all documents here) | `2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3` |
| Earlier commits still cited by the preserved rules | `6c21d6b64fec5227b28ae903ab25ecbddb5b17c8` (`evidence`, `NEST-TYPEORM-001`/`-002`), `2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3` (`NEST-TYPEORM-003`) |
| Upstream repository | https://github.com/nestjs/typeorm |
| Node.js requirement (manifest) | `engines.node: ">=20.19.0"` (`package.json#L30-L32`) |
| Package format | ESM-only (`type: module`) |
| Peer dependencies | `@nestjs/common`/`@nestjs/core` `^10 \|\| ^11 \|\| ^12`, `typeorm ^0.3.0 \|\| ^1.0.0-dev`, `rxjs ^7.2.0`, `reflect-metadata ^0.1.13 \|\| ^0.2.0` |

## What this pack verifies

The pack carries 5 selectors, one `manifest` declaration and 6 rule IDs — **1 blocking**
(`NEST-TYPEORM-004`, the manifest `engines.node` rule added in this pass) and 5 advisory:

| Rule | Layer | Status | What it catches | Source |
| --- | --- | --- | --- | --- |
| `NEST-TYPEORM-001` | `getRepositoryToken(entity, dataSource?)` | advisory | a nullish entity/repository argument | https://github.com/nestjs/typeorm/blob/6c21d6b64fec5227b28ae903ab25ecbddb5b17c8/lib/common/typeorm.utils.ts#L44-L50 |
| `NEST-TYPEORM-002` | `@InjectRepository(entity, dataSource?)` | advisory | a nullish entity/repository argument | https://github.com/nestjs/typeorm/blob/6c21d6b64fec5227b28ae903ab25ecbddb5b17c8/lib/common/typeorm.utils.ts#L44-L50 |
| `NEST-TYPEORM-003` | module graph (`forFeature` ↔ `@InjectRepository`, per data source) | advisory | a repository injected for an entity the owning module never registered on that data source | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46 |
| `NEST-TYPEORM-004` | `manifest` `engines.node` | **blocking, manifest** (new) | a consumer `engines.node` range with no overlap with `>=20.19.0` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32 |
| `NEST-TYPEORM-005` | `TypeOrmModule.forRootAsync(options)` | advisory (new) | an options object with none of `useFactory`, `useClass`, `useExisting` | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206 |
| `NEST-TYPEORM-006` | `new EntitySchema(options)` | advisory (new, paired test) | an `EntitySchema` that declares neither `target` nor `name` → `getRepositoryToken()` throws | https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L63-L74 |

The 3 baseline selectors and the `features` block are preserved from `HEAD`; `NEST-TYPEORM-005` and
`NEST-TYPEORM-006` are appended after them, and the new `manifest` block carries `NEST-TYPEORM-004`
(the pack had no `manifest` before this pass).

## Best-practice topics

`bestPractices` holds 22 entries, `NEST-TYPEORM-BP-001` … `NEST-TYPEORM-BP-022`, split over four
topics. The `core` entries render inline in the release guide; every other topic renders as its own
topic guide file, `nest-typeorm/<topic>.md`.

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 5 | `forRootAsync` + `ConfigService`, unique data-source names, the Node 20.19/ESM/peer floor, `manualInitialization` + shutdown `destroy()`, one `forRoot()` in a `@Global()` core module |
| `datasource-and-repositories` | 6 | `autoLoadEntities` + `forFeature()`, token derivation, `DataSource` vs `EntityManager`, `EntitySchema` target/name, exporting `TypeOrmModule`, never returning raw entities |
| `transactions-and-migrations` | 6 | transaction-bound `EntityManager`, `QueryRunner` release, short transactions + isolation level, `synchronize: false` + migrations, migrations without DI, transactional outbox |
| `testing-and-performance` | 5 | overriding repository tokens in unit tests, `manualInitialization` in DI-only tests, deliberate relation loading (N+1), column projection + bounded result sets, bootstrap retry sizing |

Every entry carries `severity` (`must` / `should` / `avoid` / `info`), a concrete trigger, guidance with
the runtime invariant behind it, `avoid` / `prefer`, a checklist, a short example and a source. Sources
are pinned GitHub blobs of the commit above with in-range line numbers, or archived
`https://docs.nestjs.com/llms-full.txt#<anchor>` pages from the offline documentation set (the archive
holds the NestJS chapter text for `#typeorm`, `#modules`, `#custom-providers`, `#configuration`,
`#lifecycle-events`, `#serialization`, `#production-rules` and `#transactional-outbox`).

## Documents in this directory

| File | Contents |
| --- | --- |
| [`evidence.md`](./evidence.md) | per-rule evidence for all 6 rule IDs (status `Manifest` / `Document (advisory)` / `Test`), the version note, the deliberate zero-false-positive omission list, and the scope-and-examples table |
| [`sdk-contracts.md`](./sdk-contracts.md) | engine-independent contract inventory: throw sites and messages, token derivation, `forRoot`/`forRootAsync`/`forFeature` provider construction, options and defaults, lifecycle ordering, package metadata — every row pinned to the commit above |

This directory is ignored by the runtime loader and is not part of the distributed pack.
