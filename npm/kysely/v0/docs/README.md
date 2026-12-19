# Kysely

The [pack](../pack.json) pins [Kysely](https://registry.npmjs.org/kysely/0.29.10). It checks the `new Kysely()` dialect contract, flags interpolated `sql.raw()` / `sql.lit()` arguments, requires every builder statement to be consumed, forbids the throwing `Transaction` stubs inside `transaction().execute()` callbacks, and declares the `kysely` entries (including the `sql` tagged template) consumed by raw SQL policy checks.

The pack also carries 35 `bestPractices` across seven topics (core, schema and types, queries and joins, transactions and connections, raw SQL and security, migrations and plugins, dialects and performance).

The [evidence](evidence.md) records the pinned upstream lines, the synthetic examples and the contracts the current engine cannot express. The [SDK contracts](sdk-contracts.md) inventory 48 runtime contracts of the 0.29.10 API.
