# MikroORM core

The [pack](../pack.json) pins [`@mikro-orm/core` 7.2.15](https://registry.npmjs.org/@mikro-orm%2fcore/7.2.15). It checks explicit options on direct module-level core `MikroORM.init()` calls and declared Node.js ranges in consumer manifests. It advises on missing entity properties and invalid request-context callback arguments at calls resolved to this package.

The [evidence](evidence.md) records the release requirements, upstream assertions, synthetic examples, and remaining engine work. Each check covers one input contract. Entity discovery, driver behavior, and the active request context require additional evidence.

The [7.2.13 release pin](../releases/7.2.13.json) supplies exact evidence for the two blocking checks on that release.
