# Rules for typeorm

This page shows the evidence for each of the 13 rules for `typeorm`. The rules were reviewed for release 1.1.4. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 5 |
| Catches known mistakes, no decision in real code | 7 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`TYPEORM-001`](#typeorm-001) | Warning | Catches known mistakes, decides in real code | 119 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`TYPEORM-002`](#typeorm-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 45 of 45 |
| [`TYPEORM-003`](#typeorm-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`TYPEORM-004`](#typeorm-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 21 of 21 |
| [`TYPEORM-005`](#typeorm-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`TYPEORM-006`](#typeorm-006) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 84 of 84 |
| [`TYPEORM-007`](#typeorm-007) | Error | Catches known mistakes, decides in real code | 57 | 1,827 | 0 | 0 | 0 | 12 of 12 |
| [`TYPEORM-008`](#typeorm-008) | Error | Catches known mistakes, no decision in real code | 0 | 202 | 0 | 0 | 0 | 15 of 15 |
| [`TYPEORM-009`](#typeorm-009) | Error | Catches known mistakes, decides in real code | 57 | 1,609 | 0 | 0 | 0 | 24 of 30 |
| [`TYPEORM-010`](#typeorm-010) | Error | Catches known mistakes, no decision in real code | 0 | 130 | 0 | 0 | 0 | 42 of 51 |
| [`TYPEORM-011`](#typeorm-011) | Warning | Confirmed in real code | 233 | 6,293 | 5 | 0 | 0 | 6 of 6 |
| [`TYPEORM-012`](#typeorm-012) | Warning | Catches known mistakes, decides in real code | 21 | 386 | 0 | 0 | 0 | 3 of 3 |
| [`TYPEORM-013`](#typeorm-013) | Error | Catches known mistakes, decides in real code | 1,231 | 120 | 0 | 0 | 0 | 9 of 9 |

## TYPEORM-001

The declared Node.js range must overlap the range supported by this release of typeorm. ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 119 checks passed and 0 stayed open. The rule reached a decision in 61 repositories.
- **New projects:** 14 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 1 of 1).

## TYPEORM-002

TypeORM 1.0 removed the deprecated global connection/repository helpers; they are no longer exported from the package root. ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/apps/website/docs/releases/1.0/02-upgrading-from-0.3.md#L385-L403))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 45 of 45 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 15 of 15, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 15 of 15, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 15 of 15).

## TYPEORM-003

TypeORM 1.0 removed the built-in IoC container integration (useContainer/getFromContainer). ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/apps/website/docs/releases/1.0/02-upgrading-from-0.3.md#L1003-L1010))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 3 of 3, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 3 of 3).

## TYPEORM-004

TypeORM 1.0 removed the Connection alias, ConnectionManager, AbstractRepository and the legacy env/ORM naming helpers from the package root. ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/apps/website/docs/releases/1.0/02-upgrading-from-0.3.md#L326-L413))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 21 of 21 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 7 of 7, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 7 of 7, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 7 of 7).

## TYPEORM-005

@EntityRepository and @RelationCount were removed in TypeORM 1.0. ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/apps/website/docs/releases/1.0/02-upgrading-from-0.3.md#L626-L652))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 3 of 3, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 3 of 3).

## TYPEORM-006

findOneById(), findByIds() and exist() were removed from Repository and EntityManager in TypeORM 1.0; calling them throws "is not a function". ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/apps/website/docs/releases/1.0/02-upgrading-from-0.3.md#L582-L624))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 84 of 84 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 28 of 28, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 28 of 28, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 28 of 28).

## TYPEORM-007

Repository.findOne() throws "You must provide selection conditions in order to find a single row." when the options object has no where. ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 57 checks passed and 1,827 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 12 of 12 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 4 of 4, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 4 of 4, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 4 of 4).

## TYPEORM-008

EntityManager.findOne() throws "You must provide selection conditions in order to find a single row." when the options object has no where. ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 202 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 5 of 5, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 5 of 5, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 5 of 5).

## TYPEORM-009

Repository.update()/delete()/increment()/decrement() throw "Empty criteria(s) are not allowed for the update method." (delete() names the delete method) for empty criteria: {}, [], an empty string or null. ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 57 checks passed and 1,609 stayed open. The rule reached a decision in 2 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 24 of 30 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 10 of 10, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 4 of 10, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 10 of 10).
- **Missed known mistakes:** 6 stayed open.

## TYPEORM-010

EntityManager.update()/delete()/increment()/decrement() throw "Empty criteria(s) are not allowed for the update method." (delete() names the delete method) for empty criteria: {}, [], an empty string or null. ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 130 stayed open. The rule reached no decision.
- **Known mistakes:** 42 of 51 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 17 of 17, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 8 of 17, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 17 of 17).
- **Missed known mistakes:** 9 stayed open.

## TYPEORM-011

DataSource.query() forwards the SQL text to the driver verbatim, so interpolated runtime values bypass parameter binding. ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535))

- **Verdict:** Confirmed in real code.
- **Real code:** 233 checks passed and 6,293 stayed open. The rule reached a decision in 15 repositories.
- **Findings:** 5 right.
- **Corrected:** with v2026.12.24, 67 findings were wrong. Now it is 0.
- **New projects:** 41 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 2 of 2).

## TYPEORM-012

QueryRunner.query() forwards the SQL text to the driver verbatim, so interpolated runtime values bypass parameter binding. ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/query-runner/QueryRunner.ts#L131))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 21 checks passed and 386 stayed open. The rule reached a decision in 5 repositories.
- **Known mistakes:** 3 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 1 of 1).

## TYPEORM-013

new DataSource() reads options.logger and the driver type synchronously, so constructing it without an options object throws. ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,231 checks passed and 120 stayed open. The rule reached a decision in 62 repositories.
- **New projects:** 74 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 1.1.1: 3 of 3, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 1.1.4: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 1.1.4: 3 of 3).

Every finding with its verdict is listed in [typeorm.csv](typeorm.csv).

[All rules](../rules.md)
