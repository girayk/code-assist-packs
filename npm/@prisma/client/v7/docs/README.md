# prisma-client pack (v7)

Deterministic checks, production-grade best practices, and an engine-independent
contract inventory for [`@prisma/client`](https://registry.npmjs.org/@prisma/client/7.10.1),
pinned to **@prisma/client 7.10.1** (upstream `prisma/orm` commit
`97ea359250335c1a174504c9b2b7e5fe030ab937`, annotated tag `7.10.1`).

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source verified
against the upstream repository; every best practice cites archived official
Prisma ORM 7 documentation (`/docs/orm/v7/...`, `/docs/guides/upgrade-prisma-orm/v7`,
`/docs/ai/prompts/prisma-7`) or a pinned source permalink. See
[evidence.md](evidence.md) for the rule ledger and Engine Gaps, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory.

## Deterministic rules (19: 13 blocking, 6 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| PRISMA-001 | instance `$transaction` arg 0 | yes | Argument must be an array of promises or an interactive-transaction callback; anything else reaches `_transactionWithArray` and throws. |
| PRISMA-002 | instance `$queryRaw` arg 0 | yes | `$queryRaw` is a tag function: the SQL template or `Prisma.sql` argument is required. |
| PRISMA-003 | instance `$executeRaw` arg 0 | yes | `$executeRaw` is a tag function: the SQL template or `Prisma.sql` argument is required. |
| PRISMA-004 | instance `$queryRawUnsafe` arg 0 | no | `$queryRawUnsafe()` requires the SQL string as its first argument. |
| PRISMA-005 | instance `$executeRawUnsafe` arg 0 | no | `$executeRawUnsafe()` requires the SQL string as its first argument. |
| PRISMA-006 | manifest `engines.node` | no | Declared Node.js range must overlap `^20.19 \|\| ^22.12 \|\| >=24.0`, the range in `packages/client/package.json`. |
| PRISMA-007 | instance `$queryRaw` arg 0 (string) | yes | A plain string is rejected: the argument must carry `raw` (tagged template) or `sql` (`Prisma.sql`). |
| PRISMA-008 | instance `$executeRaw` arg 0 (string) | yes | Same tag-function check as PRISMA-007 for `$executeRaw`. |
| PRISMA-009 | instance `$queryRawUnsafe` arg 0 (interpolation) | no | Interpolated or concatenated runtime values bypass parameter binding in the unsafe method. |
| PRISMA-010 | instance `$executeRawUnsafe` arg 0 (interpolation) | no | Same interpolation guard for `$executeRawUnsafe`. |
| PRISMA-011 | `new PrismaClient(opts)` arg 0 | yes | Exactly one of `adapter` or `accelerateUrl`; providing both or neither throws (paired unit tests). |
| PRISMA-012 | `new PrismaClient(opts)` arg 0 (removed keys) | yes | `datasourceUrl` and `datasources` were removed in v7; any unknown property throws `Unknown property`. |
| PRISMA-013 | instance `$use` (prohibit) | yes | Client middleware was removed in v7; calling `$use` is a `TypeError`. |
| PRISMA-014 | raw await | no | `$queryRaw`/`$executeRaw`/`$queryRawUnsafe`/`$executeRawUnsafe` return lazy `PrismaPromise`s; a bare statement never sends the query. |
| PRISMA-015 | `new PrismaClient(opts)` arg 0 (allowedKeys) | yes | Unknown constructor keys are rejected at runtime; the v7 options object accepts only `errorFormat`, `adapter`, `accelerateUrl`, `log`, `transactionOptions`, `omit`, `comments`, `queryPlanCacheMaxSize` (+ `__internal`). |
| PRISMA-016 | `comments` option | yes | `comments` must be an array of SQL commenter plugin functions; strings, objects and `null` throw. |
| PRISMA-017 | `queryPlanCacheMaxSize` option | yes | Must be an integer `>= 0`; floats, strings and other non-numbers throw. |
| PRISMA-018 | `accelerateUrl` option | yes | When provided it must be a non-empty string; non-strings and blank strings throw. |
| PRISMA-019 | `omit` option | yes | `omit` must be an object; strings, numbers, booleans, functions and `null` throw. |

The full engine-independent set of 46 client contracts is catalogued in
[sdk-contracts.md](sdk-contracts.md).

## Best practices (50 across 8 topics)

`core` renders inline in `guides/prisma-client.md`; the other topics render as
`guides/prisma-client/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives exact option names, exact error text,
exact env vars and CLI commands, a `checklist`, and a short `example` with an
accurate `exampleLang` (`prisma` for schema fragments, `sql` for SQL, `bash`,
`json`, or default `ts`).

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | Driver-adapter client in one shared module, explicit `.env` loading, `prisma generate`, `migrate deploy` only in production, parameterized raw SQL. |
| schema-modeling | 7 | `@map`/`@@map` naming, both-sided relations and referential actions, indexing `where`/`orderBy`/FK columns, enum vs String, index type/`ops`/`map`, multi-file schema, `@@schema` multi-schema. |
| migrations | 5 | Baselining an existing database, explicit seeding via `migrations.seed`, immutable applied migrations and squashing, expand-and-contract, `shadowDatabaseUrl` in `prisma.config.ts`. |
| connections-and-serverless | 6 | One client per process plus `globalThis` in dev, no `$disconnect()` per request, module-scope clients in FaaS (except Cloudflare Workers), adapter-owned pool sizing, TLS certificate checks (`P1011`), `accelerateUrl` retirement. |
| queries-and-performance | 7 | N+1 elimination, `select`/`omit`, cursor pagination, bulk methods, `relationLoadStrategy`, `queryPlanCacheMaxSize`, SQL commenter plugins. |
| transactions | 7 | Short interactive transactions and timeouts, unawaited PrismaPromises in `$transaction([...])`, `P2034` retries, `transactionOptions` defaults, idempotent/OCC read-modify-write, serial `Promise.all`, D1 batch-only. |
| raw-sql-and-security | 6 | Tagged templates, static-SQL unsafe calls with `$1` / `?` parameters, `Prisma.join`/`sql`/`empty`, row-count/DDL/identifier limits, TypedSQL, `P2010` handling. |
| v7-upgrades | 7 | `prisma-client` generator + `output`, `url`/`directUrl`/`shadowDatabaseUrl` into `prisma.config.ts`, constructor option removals, ESM + Node/TS floors, `$use` → `$extends`, CLI flag/env-var removals, MongoDB unsupported. |

## SDK & API contract inventory

[sdk-contracts.md](sdk-contracts.md) lists 46 runtime contracts and v7 breaking
changes (constructor validation, raw API, transactions, lifecycle, logging,
extensions, Prisma Config, engine floor) with real code patterns, failure
severity, and pinned permalinks — independent of current engine support.

## Reading the guide

With `documentation: true` (the default), a bound consumer must `Read` the
complete `guides/prisma-client.md` before editing source files. Read the
relevant `guides/prisma-client/<topic>.md` before working in that area.
