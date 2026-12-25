# Rules for pg-boss

This page shows the evidence for each of the 9 rules for `pg-boss`. The rules were reviewed for release 12.41.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 7 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`PGBOSS-001`](#pgboss-001) | Error | Catches known mistakes, decides in real code | 78 | 6 | 0 | 0 | 0 | 6 of 6 |
| [`PGBOSS-002`](#pgboss-002) | Error | Catches known mistakes, decides in real code | 58 | 8 | 0 | 0 | 0 | 6 of 6 |
| [`PGBOSS-003`](#pgboss-003) | Error | Catches known mistakes, decides in real code | 41 | 26 | 0 | 0 | 0 | 6 of 6 |
| [`PGBOSS-004`](#pgboss-004) | Error | Catches known mistakes, decides in real code | 15 | 12 | 0 | 0 | 0 | 9 of 9 |
| [`PGBOSS-005`](#pgboss-005) | Error | Catches known mistakes, no decision in real code | 0 | 5 | 0 | 0 | 0 | 6 of 6 |
| [`PGBOSS-006`](#pgboss-006) | Warning | Catches known mistakes, decides in real code | 25 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`PGBOSS-007`](#pgboss-007) | Error | Catches known mistakes, decides in real code | 51 | 15 | 0 | 0 | 0 | 6 of 6 |
| [`PGBOSS-008`](#pgboss-008) | Warning | Catches known mistakes, decides in real code | 57 | 9 | 0 | 0 | 0 | 3 of 3 |
| [`PGBOSS-009`](#pgboss-009) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |

## PGBOSS-001

new PgBoss() throws an AssertionError without a connection string or a configuration object. ([source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 78 checks passed and 6 stayed open. The rule reached a decision in 40 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Aimagine-life/Betsy](https://github.com/Aimagine-life/Betsy/tree/3bc47e747ec3091806b7c5146eede7b1baaf671d) with release 12.18.2: 2 of 2, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 12.38.0: 2 of 2, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 12.40.0: 2 of 2).

## PGBOSS-002

PgBoss.send() requires a queue name or a request object as its first argument. ([source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 58 checks passed and 8 stayed open. The rule reached a decision in 15 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([Aimagine-life/Betsy](https://github.com/Aimagine-life/Betsy/tree/3bc47e747ec3091806b7c5146eede7b1baaf671d) with release 12.18.2: 2 of 2, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 12.38.0: 2 of 2, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 12.40.0: 2 of 2).

## PGBOSS-003

PgBoss.work() requires a queue name as its first argument. ([source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 41 checks passed and 26 stayed open. The rule reached a decision in 16 repositories.
- **Known mistakes:** 6 of 6 caught ([Aimagine-life/Betsy](https://github.com/Aimagine-life/Betsy/tree/3bc47e747ec3091806b7c5146eede7b1baaf671d) with release 12.18.2: 2 of 2, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 12.38.0: 2 of 2, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 12.40.0: 2 of 2).

## PGBOSS-004

PgBoss.schedule() requires a non-empty recurrence expression. ([source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/scheduling.md#L151-L160))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 15 checks passed and 12 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 9 of 9 caught ([Aimagine-life/Betsy](https://github.com/Aimagine-life/Betsy/tree/3bc47e747ec3091806b7c5146eede7b1baaf671d) with release 12.18.2: 3 of 3, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 12.38.0: 3 of 3, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 12.40.0: 3 of 3).

## PGBOSS-005

PgBoss.insert() requires an array of job objects as its second argument. ([source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L338-L344))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 5 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Aimagine-life/Betsy](https://github.com/Aimagine-life/Betsy/tree/3bc47e747ec3091806b7c5146eede7b1baaf671d) with release 12.18.2: 2 of 2, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 12.38.0: 2 of 2, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 12.40.0: 2 of 2).

## PGBOSS-006

The consumer Node.js engine declaration must overlap the range supported by pg-boss. ([source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 25 checks passed and 0 stayed open. The rule reached a decision in 23 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Aimagine-life/Betsy](https://github.com/Aimagine-life/Betsy/tree/3bc47e747ec3091806b7c5146eede7b1baaf671d) with release 12.18.2: 1 of 1, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 12.38.0: 1 of 1, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 12.40.0: 1 of 1).

## PGBOSS-007

PgBoss.send() cannot take a function as its second argument. In the positional form the second argument is the job payload, and the API guard rejects a function with 'send() cannot accept a function as the payload. Did you intend to use work()?'. The object overload send({ name }) has no second argument and is unaffected. ([source](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 51 checks passed and 15 stayed open. The rule reached a decision in 14 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([Aimagine-life/Betsy](https://github.com/Aimagine-life/Betsy/tree/3bc47e747ec3091806b7c5146eede7b1baaf671d) with release 12.18.2: 2 of 2, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 12.38.0: 2 of 2, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 12.40.0: 2 of 2).

## PGBOSS-008

PgBoss.send(name, data, options) expects an options object (or null / omitted) as its third argument. A non-object third argument is rejected by the API guard with 'options should be an object'. ([source](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 57 checks passed and 9 stayed open. The rule reached a decision in 14 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 3 of 3 caught ([Aimagine-life/Betsy](https://github.com/Aimagine-life/Betsy/tree/3bc47e747ec3091806b7c5146eede7b1baaf671d) with release 12.18.2: 1 of 1, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 12.38.0: 1 of 1, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 12.40.0: 1 of 1).

## PGBOSS-009

pg-boss 12 has no default export. The import fails, or the imported value is not a constructor. ([source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/index.ts#L73-L101))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Aimagine-life/Betsy](https://github.com/Aimagine-life/Betsy/tree/3bc47e747ec3091806b7c5146eede7b1baaf671d) with release 12.18.2: 3 of 3, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 12.38.0: 3 of 3, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 12.40.0: 3 of 3).

[All rules](../rules.md)
