# MikroORM core

The [pack](../pack.json) pins [MikroORM core](https://registry.npmjs.org/@mikro-orm%2fcore/7.2.15). It checks explicit initialization options and compatible Node engine declarations, and detects calls to removed `initSync` and constructions of removed `ArrayCollection`. It advises on missing entity metadata, builder properties and request-context callbacks.

The [evidence](evidence.md) records the release requirements, upstream assertions, synthetic examples, and discovery and context limits. The [additional release record](../releases/7.2.13.json) links the checks verified for that release.

Wave 3 adds eight verified rules (MIKRO-008 – MIKRO-015) for configuration validation (`driver`, `dbName`/`clientUrl`), EntityManager option conflicts (`fields` + `exclude`), the `orderBy` requirement of `findByCursor()`, and the removed `persistAndFlush()`/`removeAndFlush()` (MIKRO-012 to MIKRO-015 also on `orm.em.fork()`, with a driver package import and on an `EntityManager` injected by NestJS), plus 27 `bestPractices` across nine topics: core, unit of work and identity map, request context and fork, entities and relations, loading and populate, migrations and schema, transactions and concurrency, raw SQL and query builder, and v7 upgrades. The [SDK contracts](sdk-contracts.md) inventory 30 runtime and packaging contracts of the 7.2.15 API.
