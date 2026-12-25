# Rules for drizzle-orm

This page shows the evidence for each of the 24 rules for `drizzle-orm`. The rules were reviewed for release 0.45.4. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 22 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`DRIZZLE-001`](#drizzle-001) | Error | Catches known mistakes, decides in real code | 4,905 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`DRIZZLE-002`](#drizzle-002) | Error | Catches known mistakes, decides in real code | 409 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`DRIZZLE-003`](#drizzle-003) | Error | Catches known mistakes, decides in real code | 1,624 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`DRIZZLE-004`](#drizzle-004) | Warning | Catches known mistakes, decides in real code | 1,019 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`DRIZZLE-005`](#drizzle-005) | Error | Catches known mistakes, decides in real code | 41 | 706 | 0 | 0 | 0 | 6 of 6 |
| [`DRIZZLE-006`](#drizzle-006) | Error | Catches known mistakes, decides in real code | 892 | 259 | 0 | 0 | 0 | 87 of 87 |
| [`DRIZZLE-007`](#drizzle-007) | Error | Catches known mistakes, decides in real code | 306 | 20 | 0 | 0 | 0 | 63 of 63 |
| [`DRIZZLE-008`](#drizzle-008) | Warning | Confirmed in real code | 458 | 1,091 | 53 | 7 | 16 | 9 of 9 |
| [`DRIZZLE-009`](#drizzle-009) | Error | Catches known mistakes, decides in real code | 36 | 63 | 0 | 0 | 0 | 75 of 75 |
| [`DRIZZLE-010`](#drizzle-010) | Warning | Catches known mistakes, decides in real code | 401 | 32 | 0 | 0 | 0 | 3 of 3 |
| [`DRIZZLE-011`](#drizzle-011) | Warning | Catches known mistakes, no decision in real code | 0 | 20 | 0 | 0 | 0 | 3 of 3 |
| [`DRIZZLE-012`](#drizzle-012) | Warning | Catches known mistakes, decides in real code | 22,373 | 0 | 0 | 0 | 0 | 1170 of 1170 |
| [`DRIZZLE-013`](#drizzle-013) | Warning | Catches known mistakes, decides in real code | 5 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`DRIZZLE-014`](#drizzle-014) | Error | Catches known mistakes, decides in real code | 271 | 101 | 0 | 0 | 0 | 6 of 6 |
| [`DRIZZLE-015`](#drizzle-015) | Error | Catches known mistakes, decides in real code | 214 | 30 | 0 | 0 | 0 | 6 of 6 |
| [`DRIZZLE-016`](#drizzle-016) | Error | Catches known mistakes, decides in real code | 95 | 20 | 0 | 0 | 0 | 6 of 6 |
| [`DRIZZLE-017`](#drizzle-017) | Error | Catches known mistakes, decides in real code | 42 | 4 | 0 | 0 | 0 | 6 of 6 |
| [`DRIZZLE-018`](#drizzle-018) | Error | Catches known mistakes, decides in real code | 1,811 | 442 | 0 | 0 | 0 | 3 of 3 |
| [`DRIZZLE-020`](#drizzle-020) | Error | Catches known mistakes, decides in real code | 74 | 25 | 0 | 0 | 0 | 39 of 39 |
| [`DRIZZLE-021`](#drizzle-021) | Error | Catches known mistakes, decides in real code | 15 | 6 | 0 | 0 | 0 | 24 of 24 |
| [`DRIZZLE-022`](#drizzle-022) | Error | Catches known mistakes, decides in real code | 45 | 7 | 0 | 0 | 0 | 33 of 33 |
| [`DRIZZLE-023`](#drizzle-023) | Error | Catches known mistakes, decides in real code | 268 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`DRIZZLE-024`](#drizzle-024) | Warning | Catches known mistakes, decides in real code | 245 | 23 | 0 | 0 | 0 | 3 of 3 |
| [`DRIZZLE-025`](#drizzle-025) | Warning | Catches known mistakes, decides in real code | 1,180 | 0 | 0 | 0 | 0 | 180 of 180 |

## DRIZZLE-001

pgTable() requires a columns map or a callback that returns one. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4,905 checks passed and 0 stayed open. The rule reached a decision in 160 repositories.
- **New projects:** 195 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 2 of 2, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 2 of 2, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 2 of 2).

## DRIZZLE-002

mysqlTable() requires a columns map or a callback that returns one. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 409 checks passed and 0 stayed open. The rule reached a decision in 28 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 2 of 2, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 2 of 2, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 2 of 2).

## DRIZZLE-003

sqliteTable() requires a columns map or a callback that returns one. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,624 checks passed and 0 stayed open. The rule reached a decision in 60 repositories.
- **New projects:** 262 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 2 of 2, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 2 of 2, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 2 of 2).

## DRIZZLE-004

relations() requires a callback that declares the table relations. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,019 checks passed and 0 stayed open. The rule reached a decision in 76 repositories.
- **New projects:** 81 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 1 of 1, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 1 of 1, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 1 of 1).

## DRIZZLE-005

sql.join() requires an array of SQL chunks. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 41 checks passed and 706 stayed open. The rule reached a decision in 17 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 2 of 2, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 2 of 2, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 2 of 2).

## DRIZZLE-006

update().set() requires at least one column value that is not undefined; an empty object throws "No values to set" and a missing or null argument throws a TypeError. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 892 checks passed and 259 stayed open. The rule reached a decision in 57 repositories.
- **New projects:** 53 decisions, no findings.
- **Known mistakes:** 87 of 87 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 29 of 29, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 29 of 29, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 29 of 29).

## DRIZZLE-007

transaction() requires a callback that receives the transaction handle. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 306 checks passed and 20 stayed open. The rule reached a decision in 42 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 63 of 63 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 21 of 21, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 21 of 21, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 21 of 21).

## DRIZZLE-008

sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513))

- **Verdict:** Confirmed in real code.
- **Real code:** 458 checks passed and 1,091 stayed open. The rule reached a decision in 44 repositories.
- **Findings:** 53 right, 7 wrong, 16 unclear.
- **Corrected:** with v2026.12.24, 298 findings were wrong. Now it is 7.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 3 of 3, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 3 of 3, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 3 of 3).

## DRIZZLE-009

onConflictDoUpdate() requires both a conflict target and a set map; a missing target or set throws while building the upsert. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 36 checks passed and 63 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 75 of 75 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 25 of 25, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 25 of 25, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 25 of 25).

## DRIZZLE-010

drizzle() requires a client, connection string or config object; an empty call defers a TypeError to the first query. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 401 checks passed and 32 stayed open. The rule reached a decision in 88 repositories.
- **New projects:** 19 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 1 of 1, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 1 of 1, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 1 of 1).

## DRIZZLE-011

drizzle() from drizzle-orm/mysql2 requires mode when a schema is provided; it throws otherwise. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 20 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 1 of 1, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 1 of 1, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 1 of 1).

## DRIZZLE-012

Query builders are lazy thenables: a bare insert/update/delete/select statement never runs. The same holds for execute(), except on the MySQL drivers, where execute() runs at once and a missing await loses its error. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 22,373 checks passed and 0 stayed open. The rule reached a decision in 134 repositories.
- **New projects:** 1,101 decisions, no findings.
- **Known mistakes:** 1170 of 1170 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 390 of 390, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 390 of 390, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 390 of 390).

## DRIZZLE-013

singlestoreEnum(name, values) requires a non-empty values array; an empty array throws. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/singlestore-core/columns/enum.ts#L73-L84))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 1 of 1, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 1 of 1, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 1 of 1).

## DRIZZLE-014

update().set() requires at least one column value that is not undefined; an empty object throws "No values to set" and a missing or null argument throws a TypeError. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 271 checks passed and 101 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 2 of 2, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 2 of 2, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 2 of 2).

## DRIZZLE-015

transaction() requires a callback that receives the transaction handle. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 214 checks passed and 30 stayed open. The rule reached a decision in 16 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 2 of 2, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 2 of 2, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 2 of 2).

## DRIZZLE-016

update().set() requires at least one column value that is not undefined; an empty object throws "No values to set" and a missing or null argument throws a TypeError. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 95 checks passed and 20 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 2 of 2, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 2 of 2, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 2 of 2).

## DRIZZLE-017

transaction() requires a callback that receives the transaction handle. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 42 checks passed and 4 stayed open. The rule reached a decision in 10 repositories.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 2 of 2, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 2 of 2, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 2 of 2).

## DRIZZLE-018

insert().values() requires a row object or a non-empty array of rows; an empty array throws "values() must be called with at least one value" and a missing or null argument throws a TypeError. An empty object is valid and inserts the column defaults. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,811 checks passed and 442 stayed open. The rule reached a decision in 100 repositories.
- **New projects:** 318 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 1 of 1, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 1 of 1, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 1 of 1).
- **Not counted:** 90 tries, because values() turns a number or a boolean into a row of defaults and does not throw.

## DRIZZLE-020

onConflictDoUpdate() requires a non-empty set map; an empty object throws "No values to set" while building the upsert. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 74 checks passed and 25 stayed open. The rule reached a decision in 21 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 39 of 39 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 13 of 13, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 13 of 13, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 13 of 13).

## DRIZZLE-021

onDuplicateKeyUpdate() requires a non-empty set map; an empty set throws "No values to set" and a missing set throws a TypeError while building the upsert. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/query-builders/insert.ts#L273-L279))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 15 checks passed and 6 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 24 of 24 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 8 of 8, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 8 of 8, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 8 of 8).

## DRIZZLE-022

onConflictDoUpdate() requires a non-empty set map; an empty set throws "No values to set" and a missing set throws a TypeError while building the upsert. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/query-builders/insert.ts#L348-L366))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 7 stayed open. The rule reached a decision in 12 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 33 of 33 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 11 of 11, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 11 of 11, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 11 of 11).

## DRIZZLE-023

mysqlEnum() accepts a name string or a non-empty values array/enum object; an empty array, an empty enum object or any other value throws, at the latest when the table is defined. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 268 checks passed and 0 stayed open. The rule reached a decision in 15 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 3 of 3, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 3 of 3, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 3 of 3).

## DRIZZLE-024

mysqlEnum(name, values) requires a non-empty values array or enum object; an empty array or empty enum object throws. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 245 checks passed and 23 stayed open. The rule reached a decision in 14 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 1 of 1, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 1 of 1, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 1 of 1).

## DRIZZLE-025

Relational query builders (db.query.&lt;table>.findMany()/findFirst()) return a QueryPromise that only executes when awaited, returned or consumed; a bare statement never reaches the database. ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,180 checks passed and 0 stayed open. The rule reached a decision in 30 repositories.
- **New projects:** 60 decisions, no findings.
- **Known mistakes:** 180 of 180 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 0.45.4: 60 of 60, [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) with release 0.45.2: 60 of 60, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 0.45.4: 60 of 60).

Every finding with its verdict is listed in [drizzle-orm.csv](drizzle-orm.csv).

[All rules](../rules.md)
