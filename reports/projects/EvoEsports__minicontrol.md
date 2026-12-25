# EvoEsports/minicontrol

The scan reported no problems. 8 of the 19 checks stayed open.

| | |
|---|---|
| Project | [EvoEsports/minicontrol](https://github.com/EvoEsports/minicontrol) |
| Commit | [`c9301e7`](https://github.com/EvoEsports/minicontrol/tree/c9301e7d557b9d8007116a29dc4f31227063ef90) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 104 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 19 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 8 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **19** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EvoEsports__minicontrol.csv](EvoEsports__minicontrol.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-004` | [trakman.ts:16](https://github.com/EvoEsports/minicontrol/blob/c9301e7d557b9d8007116a29dc4f31227063ef90/trakman.ts#L16) | Unresolved condition argument of pg#default.Client |
| 2 | `PG-006` | [trakman.ts:16](https://github.com/EvoEsports/minicontrol/blob/c9301e7d557b9d8007116a29dc4f31227063ef90/trakman.ts#L16) | Unresolved argument of pg#default.Client |
| 3 | `PG-008` | [trakman.ts:16](https://github.com/EvoEsports/minicontrol/blob/c9301e7d557b9d8007116a29dc4f31227063ef90/trakman.ts#L16) | Cannot verify pg#default.Client text |
| 4 | `PG-010` | [trakman.ts:16](https://github.com/EvoEsports/minicontrol/blob/c9301e7d557b9d8007116a29dc4f31227063ef90/trakman.ts#L16) | Unresolved condition argument of pg#default.Client |
| 5 | `PG-011` | [trakman.ts:12](https://github.com/EvoEsports/minicontrol/blob/c9301e7d557b9d8007116a29dc4f31227063ef90/trakman.ts#L12) | Cannot verify pg#default.Client sslnegotiation |
| 6 | `SEQUELIZE-005` | [migrate.ts:5](https://github.com/EvoEsports/minicontrol/blob/c9301e7d557b9d8007116a29dc4f31227063ef90/migrate.ts#L5) | Cannot verify sequelize#Sequelize operatorsAliases |
| 7 | `SEQUELIZE-009` | [migrate.ts:5](https://github.com/EvoEsports/minicontrol/blob/c9301e7d557b9d8007116a29dc4f31227063ef90/migrate.ts#L5) | Cannot verify sequelize#Sequelize dialect |
| 8 | `SEQUELIZE-010` | [migrate.ts:5](https://github.com/EvoEsports/minicontrol/blob/c9301e7d557b9d8007116a29dc4f31227063ef90/migrate.ts#L5) | Cannot verify sequelize#Sequelize timezone |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.15.1 | 0 | 6 | 5 | 1 |
| `sequelize` | 6.37.7 | 0 | 1 | 3 | 0 |
| `@sentry/node` | 9.12.0 | 0 | 0 | 0 | 2 |
| `mysql2` | 3.14.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **8** | **8** | **3** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 0 | 0 | 1 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sentry/node` 9.12.0 (rules cover 11.x).
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@faker-js/faker`, `@types/node`, `@types/semver`, `@types/xmlrpc`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `dependency-graph`, `eslint`, `gbx`, `husky`, `lzo-ts`, `pg-hstore`, `prebuild-install`, `reflect-metadata`, `semver`, `sequelize-typescript`, `sqlite3`, `tar-fs`, `tm-essentials`, `tsx`, `twing`, `umzug`, `xmlrpc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EvoEsports/minicontrol.git
cd minicontrol
git checkout c9301e7d557b9d8007116a29dc4f31227063ef90
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
