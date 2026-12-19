# Drizzle ORM

The [pack](../pack.json) pins [Drizzle ORM](https://registry.npmjs.org/drizzle-orm/0.45.4). It checks the table builders and relation declarations that Drizzle dereferences immediately, follows the `drizzle()` instance through the `update().set()` and `transaction()` chains, checks `sql.raw` for runtime interpolation, and declares the `sql` entry points consumed by raw SQL policy checks.

Wave 3 adds `DRIZZLE-025`, which extends the lazy-thenable contract to the relational query builders (`db.query.<table>.findMany()` / `findFirst()`), and 24 `bestPractices` across eight topics (core, schema and relations, drizzle-kit migrations, queries and joins, transactions, raw SQL and security, connections and serverless, performance and indexing).

The [evidence](evidence.md) records the upstream lines, synthetic examples and the contracts the current engine cannot express. The [SDK contracts](sdk-contracts.md) inventory 30 runtime contracts of the 0.45.4 API.
