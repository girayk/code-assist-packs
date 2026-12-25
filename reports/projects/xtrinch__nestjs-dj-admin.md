# xtrinch/nestjs-dj-admin

The scan reported no problems. 47 of the 1,616 checks stayed open.

| | |
|---|---|
| Project | [xtrinch/nestjs-dj-admin](https://github.com/xtrinch/nestjs-dj-admin), "NestJS-native admin framework inspired by Django admin" |
| Commit | [`9596ac6`](https://github.com/xtrinch/nestjs-dj-admin/tree/9596ac6a18accdd07e3d88a409833441254e4933) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 230 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,616 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 192 | The code follows the rule |
| Open | 47 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,377 | The rule does not concern this place or the installed version |
| **Total** | **1,616** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [xtrinch__nestjs-dj-admin.csv](xtrinch__nestjs-dj-admin.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 42 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **47** | |

<details>
<summary>All 47 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-012` | [examples/mikroorm-demo-app/src/database/demo-data.service.ts:43](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/examples/mikroorm-demo-app/src/database/demo-data.service.ts#L43) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 2 | `MIKRO-012` | [examples/mikroorm-demo-app/src/database/demo-data.service.ts:62](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/examples/mikroorm-demo-app/src/database/demo-data.service.ts#L62) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 3 | `MIKRO-012` | [examples/mikroorm-demo-app/src/database/demo-data.service.ts:63](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/examples/mikroorm-demo-app/src/database/demo-data.service.ts#L63) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 4 | `MIKRO-012` | [examples/mikroorm-demo-app/src/database/demo-data.service.ts:90](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/examples/mikroorm-demo-app/src/database/demo-data.service.ts#L90) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 5 | `MIKRO-012` | [examples/mikroorm-demo-app/src/database/demo-data.service.ts:105](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/examples/mikroorm-demo-app/src/database/demo-data.service.ts#L105) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 6 | `MIKRO-012` | [examples/mikroorm-demo-app/src/database/demo-data.service.ts:106](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/examples/mikroorm-demo-app/src/database/demo-data.service.ts#L106) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 7 | `MIKRO-012` | [examples/mikroorm-demo-app/src/database/demo-data.service.ts:135](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/examples/mikroorm-demo-app/src/database/demo-data.service.ts#L135) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 8 | `MIKRO-012` | [examples/mikroorm-demo-app/src/database/demo-data.service.ts:142](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/examples/mikroorm-demo-app/src/database/demo-data.service.ts#L142) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 9 | `MIKRO-012` | [src/admin/adapters/mikroorm.adapter.ts:253](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/src/admin/adapters/mikroorm.adapter.ts#L253) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 10 | `PG-001` | [scripts/setup-prisma-example.mjs:25](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/scripts/setup-prisma-example.mjs#L25) | A condition decides whether pg#Client runs |
| 11 | `PG-004` | [scripts/setup-prisma-example.mjs:25](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/scripts/setup-prisma-example.mjs#L25) | A condition decides whether pg#Client runs |
| 12 | `PG-004` | [tests/adapter-contract.test.ts:708](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L708) | Unresolved condition argument of pg#Client |
| 13 | `PG-004` | [tests/adapter-contract.test.ts:718](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L718) | Unresolved condition argument of pg#Client |
| 14 | `PG-004` | [tests/adapter-contract.test.ts:729](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L729) | Unresolved condition argument of pg#Client |
| 15 | `PG-004` | [tests/adapter-contract.test.ts:750](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L750) | Unresolved condition argument of pg#Client |
| 16 | `PG-004` | [tests/adapter-contract.test.ts:767](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L767) | Unresolved condition argument of pg#Client |
| 17 | `PG-006` | [scripts/setup-prisma-example.mjs:25](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/scripts/setup-prisma-example.mjs#L25) | A condition decides whether pg#Client runs |
| 18 | `PG-006` | [tests/adapter-contract.test.ts:708](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L708) | Unresolved argument of pg#Client |
| 19 | `PG-006` | [tests/adapter-contract.test.ts:718](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L718) | Unresolved argument of pg#Client |
| 20 | `PG-006` | [tests/adapter-contract.test.ts:729](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L729) | Unresolved argument of pg#Client |
| 21 | `PG-006` | [tests/adapter-contract.test.ts:750](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L750) | Unresolved argument of pg#Client |
| 22 | `PG-006` | [tests/adapter-contract.test.ts:767](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L767) | Unresolved argument of pg#Client |
| 23 | `PG-008` | [scripts/setup-prisma-example.mjs:25](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/scripts/setup-prisma-example.mjs#L25) | A condition decides whether pg#Client runs |
| 24 | `PG-008` | [tests/adapter-contract.test.ts:708](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L708) | Cannot verify pg#Client text |
| 25 | `PG-008` | [tests/adapter-contract.test.ts:718](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L718) | Cannot verify pg#Client text |
| 26 | `PG-008` | [tests/adapter-contract.test.ts:729](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L729) | Cannot verify pg#Client text |
| 27 | `PG-008` | [tests/adapter-contract.test.ts:750](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L750) | Cannot verify pg#Client text |
| 28 | `PG-008` | [tests/adapter-contract.test.ts:767](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L767) | Cannot verify pg#Client text |
| 29 | `PG-010` | [scripts/setup-prisma-example.mjs:25](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/scripts/setup-prisma-example.mjs#L25) | A condition decides whether pg#Client runs |
| 30 | `PG-010` | [tests/adapter-contract.test.ts:708](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L708) | Unresolved condition argument of pg#Client |
| 31 | `PG-010` | [tests/adapter-contract.test.ts:718](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L718) | Unresolved condition argument of pg#Client |
| 32 | `PG-010` | [tests/adapter-contract.test.ts:729](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L729) | Unresolved condition argument of pg#Client |
| 33 | `PG-010` | [tests/adapter-contract.test.ts:750](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L750) | Unresolved condition argument of pg#Client |
| 34 | `PG-010` | [tests/adapter-contract.test.ts:767](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L767) | Unresolved condition argument of pg#Client |
| 35 | `PG-011` | [scripts/setup-prisma-example.mjs:16](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/scripts/setup-prisma-example.mjs#L16) | Cannot verify pg#Client sslnegotiation |
| 36 | `PG-011` | [tests/adapter-contract.test.ts:705](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L705) | Cannot verify pg#Client sslnegotiation |
| 37 | `PG-011` | [tests/adapter-contract.test.ts:715](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L715) | Cannot verify pg#Client sslnegotiation |
| 38 | `PG-011` | [tests/adapter-contract.test.ts:725](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L725) | Cannot verify pg#Client sslnegotiation |
| 39 | `PG-011` | [tests/adapter-contract.test.ts:744](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L744) | Cannot verify pg#Client sslnegotiation |
| 40 | `PG-011` | [tests/adapter-contract.test.ts:757](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L757) | Cannot verify pg#Client sslnegotiation |
| 41 | `PG-014` | [tests/adapter-contract.test.ts:705](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L705) | Cannot verify pg#Client ssl |
| 42 | `PG-014` | [tests/adapter-contract.test.ts:715](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L715) | Cannot verify pg#Client ssl |
| 43 | `PG-014` | [tests/adapter-contract.test.ts:725](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L725) | Cannot verify pg#Client ssl |
| 44 | `PG-014` | [tests/adapter-contract.test.ts:744](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L744) | Cannot verify pg#Client ssl |
| 45 | `PG-014` | [tests/adapter-contract.test.ts:757](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/tests/adapter-contract.test.ts#L757) | Cannot verify pg#Client ssl |
| 46 | `PRISMA-005` | [examples/prisma-demo-app/src/database/demo-data.service.ts:16](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/examples/prisma-demo-app/src/database/demo-data.service.ts#L16) | Unresolved argument of @prisma/client#PrismaClient |
| 47 | `PRISMA-010` | [examples/prisma-demo-app/src/database/demo-data.service.ts:16](https://github.com/xtrinch/nestjs-dj-admin/blob/9596ac6a18accdd07e3d88a409833441254e4933/examples/prisma-demo-app/src/database/demo-data.service.ts#L16) | Unresolved argument of @prisma/client#PrismaClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.1.6 | 0 | 0 | 0 | 1,346 |
| `pg` | 8.16.3 | 0 | 44 | 36 | 4 |
| `react` | 19.2.0 | 0 | 76 | 0 | 0 |
| `zod` | 4.3.6 | 0 | 41 | 0 | 0 |
| `@prisma/client` | 7.7.0 | 0 | 14 | 2 | 1 |
| `playwright` | 1.59.1 | 0 | 8 | 0 | 6 |
| `@mikro-orm/core` | 7.0.11 | 0 | 4 | 9 | 0 |
| `typeorm` | 0.3.25 | 0 | 0 | 0 | 8 |
| `@vitejs/plugin-react` | 5.0.4 | 0 | 0 | 0 | 6 |
| `bullmq` | 5.74.1 | 0 | 0 | 0 | 6 |
| `@mikro-orm/postgresql` | 7.0.11 | 0 | 2 | 0 | 0 |
| `express` | 5.1.0 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 1 | 0 | 0 |
| `@mikro-orm/nestjs` | 7.0.1 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.15.2 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 7.1.10 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **192** | **47** | **1,377** |

<details>
<summary>Results by rule (75 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 2 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 3 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 2 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 2 | 9 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 2 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 3 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 3 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 10 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 0 | 3 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 124 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 124 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 22 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 22 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 22 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 37 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 37 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 37 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 37 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 37 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 130 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 10 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 86 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 6 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 7 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 25 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 139 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 139 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 139 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 139 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 7 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 7 | 1 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 6 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 6 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 6 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 6 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 1 | 6 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 5 | 2 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 7 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 7 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 8 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 1 | 0 | 6 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 3 | 0 | 0 |
| [`PRISMA-005`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 0 | 1 | 0 |
| [`PRISMA-010`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 0 | 1 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 2 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 2 | 0 | 0 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 2 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 2 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 2 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 2 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 37 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 38 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 0 | 4 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 0 | 1 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 22 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 17 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/core` 11.1.6 (rules cover 12.x), `@vitejs/plugin-react` 5.0.4 (rules cover 6.x), `bullmq` 5.74.1 (rules cover 6.x), `typeorm` 0.3.25 (rules cover 1.x), `vite` 7.1.10 (rules cover 8.x).
- **No matching code.** The rules for `@mikro-orm/nestjs`, `mysql2`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@mikro-orm/decorators`, `@mikro-orm/migrations`, `@nestjs/common`, `@nestjs/platform-express`, `@prisma/adapter-pg`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `class-transformer`, `class-validator`, `concurrently`, `eslint`, `globals`, `lucide-react`, `nodemon`, `playwright-core`, `prisma`, `reflect-metadata`, `ts-node`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/xtrinch/nestjs-dj-admin.git
cd nestjs-dj-admin
git checkout 9596ac6a18accdd07e3d88a409833441254e4933
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
