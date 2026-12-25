# rogerpadilla/ts-orm-benchmark

The scan reported no problems. 9 of the 63 checks stayed open.

| | |
|---|---|
| Project | [rogerpadilla/ts-orm-benchmark](https://github.com/rogerpadilla/ts-orm-benchmark), "TypeScript ORM benchmark: what each one costs on a full PostgreSQL round trip, and which mistakes its types catch. Drizzle vs MikroORM vs Prisma vs Sequelize vs TypeORM vs UQL" |
| Commit | [`fe53751`](https://github.com/rogerpadilla/ts-orm-benchmark/tree/fe5375174e11c2a03100bf87212f7c1af5277054) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 74 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 63 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 51 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **63** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rogerpadilla__ts-orm-benchmark.csv](rogerpadilla__ts-orm-benchmark.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-002` | [scripts/fixture.ts:61](https://github.com/rogerpadilla/ts-orm-benchmark/blob/fe5375174e11c2a03100bf87212f7c1af5277054/scripts/fixture.ts#L61) | A condition decides whether pg#default.Pool runs |
| 2 | `PG-005` | [scripts/fixture.ts:61](https://github.com/rogerpadilla/ts-orm-benchmark/blob/fe5375174e11c2a03100bf87212f7c1af5277054/scripts/fixture.ts#L61) | A condition decides whether pg#default.Pool runs |
| 3 | `PG-006` | [scripts/fixture.ts:61](https://github.com/rogerpadilla/ts-orm-benchmark/blob/fe5375174e11c2a03100bf87212f7c1af5277054/scripts/fixture.ts#L61) | A condition decides whether pg#default.Pool runs |
| 4 | `PG-008` | [scripts/fixture.ts:61](https://github.com/rogerpadilla/ts-orm-benchmark/blob/fe5375174e11c2a03100bf87212f7c1af5277054/scripts/fixture.ts#L61) | A condition decides whether pg#default.Pool runs |
| 5 | `PG-010` | [scripts/fixture.ts:61](https://github.com/rogerpadilla/ts-orm-benchmark/blob/fe5375174e11c2a03100bf87212f7c1af5277054/scripts/fixture.ts#L61) | A condition decides whether pg#default.Pool runs |
| 6 | `PG-019` | [scripts/fixture.ts:61](https://github.com/rogerpadilla/ts-orm-benchmark/blob/fe5375174e11c2a03100bf87212f7c1af5277054/scripts/fixture.ts#L61) | A condition decides whether pg#default.Pool runs |
| 7 | `SEQUELIZE-005` | [tools/sequelize/client.ts:7](https://github.com/rogerpadilla/ts-orm-benchmark/blob/fe5375174e11c2a03100bf87212f7c1af5277054/tools/sequelize/client.ts#L7) | Cannot verify sequelize#Sequelize operatorsAliases |
| 8 | `SEQUELIZE-009` | [tools/sequelize/client.ts:7](https://github.com/rogerpadilla/ts-orm-benchmark/blob/fe5375174e11c2a03100bf87212f7c1af5277054/tools/sequelize/client.ts#L7) | Cannot verify sequelize#Sequelize dialect |
| 9 | `SEQUELIZE-010` | [tools/sequelize/client.ts:7](https://github.com/rogerpadilla/ts-orm-benchmark/blob/fe5375174e11c2a03100bf87212f7c1af5277054/tools/sequelize/client.ts#L7) | Cannot verify sequelize#Sequelize timezone |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 31 | 6 | 3 |
| `drizzle-orm` | 0.45.4 | 0 | 12 | 0 | 0 |
| `@mikro-orm/core` | 7.2.16 | 0 | 6 | 0 | 0 |
| `sequelize` | 6.37.8 | 0 | 0 | 3 | 0 |
| `@mikro-orm/postgresql` | 7.2.16 | 0 | 1 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **51** | **9** | **3** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 6 | 0 | 0 |
| [`MIKRO-003`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574) | 0 | 6 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 1 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 3 | 1 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 3 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 3 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 4 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 3 | 1 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 4 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 3 | 1 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 4 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 4 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@prisma/orm-family-sql`, `@prisma/orm-framework`, `@prisma/orm-postgres`, `@prisma/orm-target-postgres`, `@prisma/orm-toolchain`, `@types/bun`, `@types/pg`, `oxfmt`, `oxlint`, `prisma`, `typescript`, `uql-orm`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rogerpadilla/ts-orm-benchmark.git
cd ts-orm-benchmark
git checkout fe5375174e11c2a03100bf87212f7c1af5277054
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
