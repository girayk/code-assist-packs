# sequelize

The [pack](../pack.json) pins [sequelize](https://registry.npmjs.org/sequelize/6.37.8) 6.37.8 — the v6 line, not the `@sequelize/core` rewrite. It blocks the two `sequelize.query()` value conflicts that throw (`replacements` + `bind`, and a `sql.values` object + `options.replacements`), an unsupported `dialect` passed to `new Sequelize({ ... })`, a SQLite instance with a `timezone` other than `+00:00`, and the `sequelize.import()` method that v6 removed. Every other rule is advisory: a consumer whose `engines.node` range does not overlap the published `>=10.0.0`, interpolated SQL in `sequelize.query()`, interpolated `Sequelize.literal()`, the deprecated `operatorsAliases` option, and un-awaited `query()`/`transaction()` promises. `new Sequelize(uri)`, `new Sequelize(uri, options)` and `new Sequelize(db, user, pass, options)` are treated as valid neighbours of the options-object rules.

The pack also carries 30 `bestPractices` across five topics: core (7), models and associations (6), queries and raw SQL (7), transactions and hooks (6), migrations and pooling (4).

The [evidence](evidence.md) records the pinned upstream lines, the paired rejection tests, the synthetic examples and the deliberate zero-FP omissions. The [SDK contracts](sdk-contracts.md) inventory 46 runtime contracts of the 6.37.8 API.
