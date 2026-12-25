# Rules for @nestjs/typeorm

This page shows the evidence for each of the 6 rules for `@nestjs/typeorm`. The rules were reviewed for release 12.0.3. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 6 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-TYPEORM-001`](#nest-typeorm-001) | Error | Catches known mistakes, decides in real code | 1,483 | 257 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-TYPEORM-002`](#nest-typeorm-002) | Error | Catches known mistakes, decides in real code | 1,847 | 192 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-TYPEORM-003`](#nest-typeorm-003) | Warning | Catches known mistakes, decides in real code | 1,431 | 280 | 0 | 0 | 0 | 2 of 3 |
| [`NEST-TYPEORM-004`](#nest-typeorm-004) | Warning | Catches known mistakes, decides in real code | 95 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-TYPEORM-005`](#nest-typeorm-005) | Warning | Catches known mistakes, decides in real code | 84 | 44 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-TYPEORM-006`](#nest-typeorm-006) | Warning | Catches known mistakes, decides in real code | 349 | 12 | 0 | 0 | 0 | 6 of 6 |

## NEST-TYPEORM-001

getRepositoryToken() throws CircularDependencyException when the entity is undefined or null. The usual cause is a circular import. ([source](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,483 checks passed and 257 stayed open. The rule reached a decision in 23 repositories.
- **New projects:** 136 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.2: 3 of 3, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.3: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 12.0.3: 3 of 3).

## NEST-TYPEORM-002

@InjectRepository() throws CircularDependencyException while the class is defined when the entity is undefined or null. The usual cause is a circular import. ([source](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,847 checks passed and 192 stayed open. The rule reached a decision in 67 repositories.
- **New projects:** 459 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.2: 3 of 3, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.3: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 12.0.3: 3 of 3).

## NEST-TYPEORM-003

Check that the repository entity is visible to the owning module on the requested data source. ([source](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,431 checks passed and 280 stayed open. The rule reached a decision in 51 repositories.
- **New projects:** 375 decisions, no findings.
- **Known mistakes:** 2 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.2: 0 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.3: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 12.0.3: 1 of 1).
- **Missed known mistakes:** 1 stayed open.

## NEST-TYPEORM-004

The consumer Node.js engine declaration must overlap the range supported by @nestjs/typeorm 12. ([source](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 95 checks passed and 0 stayed open. The rule reached a decision in 50 repositories.
- **New projects:** 15 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.3: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 12.0.3: 1 of 1).

## NEST-TYPEORM-005

TypeOrmModule.forRootAsync needs one of useFactory, useClass or useExisting to build the TypeOrmModuleOptions provider. ([source](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 84 checks passed and 44 stayed open. The rule reached a decision in 48 repositories.
- **New projects:** 22 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.3: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 12.0.3: 1 of 1).

## NEST-TYPEORM-006

getRepositoryToken() throws 'EntitySchema must have either "target" or "name" defined' for a schema that declares neither option. ([source](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L63-L74))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 349 checks passed and 12 stayed open. The rule reached a decision in 8 repositories.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.3: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 12.0.3: 2 of 2).

[All rules](../rules.md)
