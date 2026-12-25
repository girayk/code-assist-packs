# Rules for sequelize

This page shows the evidence for each of the 11 rules for `sequelize`. The rules were reviewed for release 6.37.8. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 7 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`SEQUELIZE-001`](#sequelize-001) | Warning | Catches known mistakes, decides in real code | 19 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`SEQUELIZE-002`](#sequelize-002) | Warning | Confirmed in real code | 119 | 121 | 4 | 0 | 0 | 6 of 6 |
| [`SEQUELIZE-003`](#sequelize-003) | Warning | Catches known mistakes, decides in real code | 241 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`SEQUELIZE-004`](#sequelize-004) | Warning | Catches known mistakes, decides in real code | 32 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`SEQUELIZE-005`](#sequelize-005) | Warning | Catches known mistakes, decides in real code | 8 | 38 | 0 | 0 | 0 | 6 of 6 |
| [`SEQUELIZE-006`](#sequelize-006) | Warning | Confirmed in real code | 128 | 40 | 8 | 0 | 3 | 9 of 9 |
| [`SEQUELIZE-007`](#sequelize-007) | Error | Catches known mistakes, decides in real code | 117 | 89 | 0 | 0 | 0 | 12 of 12 |
| [`SEQUELIZE-008`](#sequelize-008) | Error | Catches known mistakes, no decision in real code | 0 | 137 | 0 | 0 | 0 | 9 of 9 |
| [`SEQUELIZE-009`](#sequelize-009) | Error | Catches known mistakes, decides in real code | 7 | 39 | 0 | 0 | 0 | 12 of 12 |
| [`SEQUELIZE-010`](#sequelize-010) | Error | Catches known mistakes, decides in real code | 3 | 39 | 0 | 0 | 0 | 12 of 12 |
| [`SEQUELIZE-011`](#sequelize-011) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |

## SEQUELIZE-001

The declared Node.js range must overlap the range supported by this release of sequelize (>=10.0.0). ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 19 checks passed and 0 stayed open. The rule reached a decision in 19 repositories.
- **Known mistakes:** 3 of 3 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 6.37.7: 1 of 1, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.37.8: 1 of 1, [KhoiriTahmid/bukusaku-be](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) with release 6.37.8: 1 of 1).

## SEQUELIZE-002

sequelize.query() sends the SQL text to the database as given: only values that arrive through options.replacements or options.bind are escaped. Runtime values interpolated into the string reach the server verbatim. ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619))

- **Verdict:** Confirmed in real code.
- **Real code:** 119 checks passed and 121 stayed open. The rule reached a decision in 7 repositories.
- **Findings:** 4 right.
- **Corrected:** with v2026.12.24, 33 findings were wrong. Now it is 0.
- **New projects:** 21 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 6.37.7: 2 of 2, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.37.8: 2 of 2, [KhoiriTahmid/bukusaku-be](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) with release 6.37.8: 2 of 2).

## SEQUELIZE-003

sequelize.query() is an async method with no callback form in v6; a bare call leaves the rejection unhandled and the connection is only released when the promise settles. ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L535-L540))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 241 checks passed and 0 stayed open. The rule reached a decision in 12 repositories.
- **New projects:** 32 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 6.37.7: 2 of 2, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.37.8: 2 of 2, [KhoiriTahmid/bukusaku-be](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) with release 6.37.8: 2 of 2).

## SEQUELIZE-004

sequelize.transaction() always returns a promise: with a callback it settles after the commit or rollback, without one it resolves to the Transaction you must commit or roll back yourself. ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1178-L1189))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 32 checks passed and 0 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 6.37.7: 2 of 2, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.37.8: 2 of 2, [KhoiriTahmid/bukusaku-be](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) with release 6.37.8: 2 of 2).

## SEQUELIZE-005

options.operatorsAliases is deprecated in v6: a plain object triggers deprecation SEQUELIZE0003 (string based operators) and a boolean triggers SEQUELIZE0004 (a no-op since v5). Operators are referenced with Sequelize.Op symbols. ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8 checks passed and 38 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 6.37.7: 2 of 2, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.37.8: 2 of 2, [KhoiriTahmid/bukusaku-be](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) with release 6.37.8: 2 of 2).

## SEQUELIZE-006

Sequelize.literal() wraps its argument in a value that is not escaped, so the string is emitted into the SQL text verbatim; interpolating runtime input into it is a SQL injection sink. ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061))

- **Verdict:** Confirmed in real code.
- **Real code:** 128 checks passed and 40 stayed open. The rule reached a decision in 12 repositories.
- **Findings:** 8 right, 3 unclear.
- **Corrected:** with v2026.12.24, 1 finding was wrong. Now it is 0.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 6.37.7: 3 of 3, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.37.8: 3 of 3, [KhoiriTahmid/bukusaku-be](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) with release 6.37.8: 3 of 3).

## SEQUELIZE-007

sequelize.query() throws "Both `replacements` and `bind` cannot be set at the same time" when one call supplies both; the docs state that a query can have either bind parameters or replacements. ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 117 checks passed and 89 stayed open. The rule reached a decision in 4 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 6.37.7: 4 of 4, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.37.8: 4 of 4, [KhoiriTahmid/bukusaku-be](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) with release 6.37.8: 4 of 4).

## SEQUELIZE-008

sequelize.query({ query, values }, { replacements }) throws "Both `sql.values` and `options.replacements` cannot be set at the same time". ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 137 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 6.37.7: 3 of 3, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.37.8: 3 of 3, [KhoiriTahmid/bukusaku-be](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) with release 6.37.8: 3 of 3).

## SEQUELIZE-009

The constructor throws "The dialect &lt;name> is not supported. Supported dialects: mssql, mariadb, mysql, oracle, postgres, db2 and sqlite." for an unknown dialect value (postgresql is normalised to postgres, snowflake is also dispatched by the switch). ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 7 checks passed and 39 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 6.37.7: 4 of 4, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.37.8: 4 of 4, [KhoiriTahmid/bukusaku-be](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) with release 6.37.8: 4 of 4).

## SEQUELIZE-010

A sqlite instance whose timezone is anything other than the default '+00:00' throws "Setting a custom timezone is not supported by SQLite, dates are always returned as UTC. Please remove the custom timezone parameter." ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 39 stayed open. The rule reached a decision in 2 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 6.37.7: 4 of 4, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.37.8: 4 of 4, [KhoiriTahmid/bukusaku-be](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) with release 6.37.8: 4 of 4).

## SEQUELIZE-011

sequelize.import() was removed in v6: the upgrade guide lists it under breaking changes and points CLI users at sequelize-cli@6. ([source](https://github.com/sequelize/website/blob/de671652f74396ccea1dca4834a78b096e50def5/versioned_docs/version-6.x.x/other-topics/upgrade.md#L33))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([ChrisDuran19/plataforma-comunicacion-inclusiva](https://github.com/ChrisDuran19/plataforma-comunicacion-inclusiva/tree/5b3f5d7c5c5ce8af18a369b66b9709f7160a7c8d) with release 6.37.7: 3 of 3, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.37.8: 3 of 3, [KhoiriTahmid/bukusaku-be](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) with release 6.37.8: 3 of 3).

Every finding with its verdict is listed in [sequelize.csv](sequelize.csv).

[All rules](../rules.md)
