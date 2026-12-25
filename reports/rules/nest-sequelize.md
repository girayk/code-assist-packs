# Rules for @nestjs/sequelize

This page shows the evidence for each of the 3 rules for `@nestjs/sequelize`. The rules were reviewed for release 12.0.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 3 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-SEQUELIZE-001`](#nest-sequelize-001) | Error | Catches known mistakes, decides in real code | 71 | 95 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-SEQUELIZE-002`](#nest-sequelize-002) | Error | Catches known mistakes, decides in real code | 284 | 110 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-SEQUELIZE-003`](#nest-sequelize-003) | Warning | Catches known mistakes, decides in real code | 391 | 0 | 0 | 0 | 0 | 3 of 3 |

## NEST-SEQUELIZE-001

getModelToken() throws CircularDependencyException when the model is undefined or null. The usual cause is a circular import. ([source](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/common/sequelize.utils.ts#L20-L28))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 71 checks passed and 95 stayed open. The rule reached a decision in 2 repositories.
- **New projects:** 93 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 12.0.0: 3 of 3, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 12.0.1: 3 of 3, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 12.0.1: 3 of 3).

## NEST-SEQUELIZE-002

@InjectModel() throws CircularDependencyException while the class is defined when the model is undefined or null. The usual cause is a circular import. ([source](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/common/sequelize.utils.ts#L20-L28))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 284 checks passed and 110 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 259 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 12.0.0: 3 of 3, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 12.0.1: 3 of 3, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 12.0.1: 3 of 3).

## NEST-SEQUELIZE-003

Check that the model is visible to the owning module on the requested Sequelize connection. ([source](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/sequelize.module.ts#L24-L35))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 391 checks passed and 0 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 259 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 12.0.0: 1 of 1, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 12.0.1: 1 of 1, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 12.0.1: 1 of 1).

[All rules](../rules.md)
