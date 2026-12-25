# Rules for mysql2

This page shows the evidence for each of the 7 rules for `mysql2`. The rules were reviewed for release 3.27.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 6 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`MYSQL2-001`](#mysql2-001) | Warning | Catches known mistakes, decides in real code | 84 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`MYSQL2-002`](#mysql2-002) | Error | Catches known mistakes, decides in real code | 192 | 160 | 0 | 0 | 0 | 33 of 33 |
| [`MYSQL2-003`](#mysql2-003) | Error | Catches known mistakes, decides in real code | 86 | 266 | 0 | 0 | 0 | 30 of 30 |
| [`MYSQL2-004`](#mysql2-004) | Warning | Confirmed in real code | 248 | 193 | 4 | 2 | 0 | 51 of 51 |
| [`MYSQL2-005`](#mysql2-005) | Warning | Catches known mistakes, decides in real code | 58 | 5 | 0 | 0 | 0 | 48 of 48 |
| [`MYSQL2-006`](#mysql2-006) | Warning | Catches known mistakes, decides in real code | 710 | 0 | 0 | 0 | 0 | 144 of 144 |
| [`MYSQL2-007`](#mysql2-007) | Warning | Catches known mistakes, decides in real code | 18 | 1 | 0 | 0 | 0 | 9 of 9 |

## MYSQL2-001

The declared Node.js range must overlap the range supported by this release of mysql2. ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 84 checks passed and 0 stayed open. The rule reached a decision in 66 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 3.26.1: 1 of 1, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 3.24.6: 1 of 1, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.27.0: 1 of 1).

## MYSQL2-002

The ssl option must be an object, the profile name 'Amazon RDS', or false; createConnection() and createPool() throw "SSL profile must be an object, instead it's a &lt;type>" for true, a non-zero number or a function, and "Unknown SSL profile '&lt;name>'" for any other string. ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 192 checks passed and 160 stayed open. The rule reached a decision in 46 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 33 of 33 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 3.26.1: 11 of 11, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 3.24.6: 11 of 11, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.27.0: 11 of 11).

## MYSQL2-003

maxPreparedStatements must be a positive integer; 0, negative numbers, floats, NaN, Infinity, strings and null throw a TypeError instead of falling back to the default. ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 86 checks passed and 266 stayed open. The rule reached a decision in 31 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 30 of 30 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 3.26.1: 10 of 10, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 3.24.6: 10 of 10, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.27.0: 10 of 10).

## MYSQL2-004

mysql2/promise query() and execute() send the SQL text verbatim, so interpolating runtime values bypasses placeholder binding. ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31))

- **Verdict:** Confirmed in real code.
- **Real code:** 248 checks passed and 193 stayed open. The rule reached a decision in 35 repositories.
- **Findings:** 4 right, 2 wrong.
- **Corrected:** with v2026.12.24, 44 findings were wrong. Now it is 2.
- **New projects:** 43 decisions, no findings.
- **Known mistakes:** 51 of 51 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 3.26.1: 17 of 17, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 3.24.6: 17 of 17, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.27.0: 17 of 17).

## MYSQL2-005

Callback-style query() and execute() send the SQL text verbatim, so interpolating runtime values bypasses placeholder binding. ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 58 checks passed and 5 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 48 of 48 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 3.26.1: 16 of 16, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 3.24.6: 16 of 16, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.27.0: 16 of 16).

## MYSQL2-006

query(), execute(), end(), beginTransaction(), commit() and rollback() of mysql2/promise return a promise; a bare statement leaves the rejection unhandled and the transaction state unknown. ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 710 checks passed and 0 stayed open. The rule reached a decision in 48 repositories.
- **New projects:** 136 decisions, no findings.
- **Known mistakes:** 144 of 144 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 3.26.1: 48 of 48, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 3.24.6: 48 of 48, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.27.0: 48 of 48).

## MYSQL2-007

A connection acquired with await pool.getConnection() must be released with connection.release(); a leaked handle exhausts the pool. ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L21))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 18 checks passed and 1 stayed open. The rule reached a decision in 7 repositories.
- **Corrected:** with v2026.12.24, 1 finding was wrong. Now it is 0.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 9 of 9 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 3.26.1: 3 of 3, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 3.24.6: 3 of 3, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.27.0: 3 of 3).

Every finding with its verdict is listed in [mysql2.csv](mysql2.csv).

[All rules](../rules.md)
