# TypeORM

The [pack](../pack.json) pins [TypeORM](https://registry.npmjs.org/typeorm/1.1.4). TypeORM 1.x is a different API surface from 0.3: the global connection helpers, `Connection`, `AbstractRepository`, the container integration, `findOneById`/`findByIds`/`exist()`, `printSql()`, `onConflict()` and the string-based find options are all gone. The pack blocks those removed symbols, enforces the `findOne()` and empty-criteria runtime contracts that 1.x throws on, flags interpolated `DataSource.query()` / `QueryRunner.query()` arguments and declares the raw SQL entry points for policy checks.

The pack also carries 40 `bestPractices` across eight topics (core, data source and connections, entities and relations, queries and query builder, transactions and locking, migrations and schema, raw SQL and security, v1 migration).

The [evidence](evidence.md) records the pinned upstream lines, the paired rejection tests and the contracts the current engine cannot express. The [SDK contracts](sdk-contracts.md) inventory 60 runtime contracts of the 1.1.4 API.
