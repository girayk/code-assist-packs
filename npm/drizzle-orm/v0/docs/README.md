# Drizzle ORM

The [pack](../pack.json) pins [Drizzle ORM](https://registry.npmjs.org/drizzle-orm/0.45.4). It checks the table builders and relation declarations that Drizzle dereferences immediately, follows the `drizzle()` instance through the `update().set()` and `transaction()` chains, checks `sql.raw` for runtime interpolation, and declares the `sql` entry points consumed by raw SQL policy checks.

The [evidence](evidence.md) records the upstream lines, synthetic examples and the contracts the current engine cannot express.
