# CaffeinatedCanine/Archivist

The scan reported no problems. 9 of the 74 checks stayed open.

| | |
|---|---|
| Project | [CaffeinatedCanine/Archivist](https://github.com/CaffeinatedCanine/Archivist) |
| Commit | [`18cb497`](https://github.com/CaffeinatedCanine/Archivist/tree/18cb497e4e0dc25b2b76972afc82c99ce316c1db) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 63 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 74 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 63 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **74** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CaffeinatedCanine__Archivist.csv](CaffeinatedCanine__Archivist.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-016` | [utils/settings.ts:145](https://github.com/CaffeinatedCanine/Archivist/blob/18cb497e4e0dc25b2b76972afc82c99ce316c1db/utils/settings.ts#L145) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 2 | `DRIZZLE-017` | [scripts/migrate-from-v1.ts:215](https://github.com/CaffeinatedCanine/Archivist/blob/18cb497e4e0dc25b2b76972afc82c99ce316c1db/scripts/migrate-from-v1.ts#L215) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 3 | `DRIZZLE-018` | [utils/settings.ts:206](https://github.com/CaffeinatedCanine/Archivist/blob/18cb497e4e0dc25b2b76972afc82c99ce316c1db/utils/settings.ts#L206) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 4 | `DRIZZLE-021` | [utils/settings.ts:154](https://github.com/CaffeinatedCanine/Archivist/blob/18cb497e4e0dc25b2b76972afc82c99ce316c1db/utils/settings.ts#L154) | Cannot verify drizzle-orm/mysql2#drizzle set |
| 5 | `DRIZZLE-021` | [utils/settings.ts:166](https://github.com/CaffeinatedCanine/Archivist/blob/18cb497e4e0dc25b2b76972afc82c99ce316c1db/utils/settings.ts#L166) | Cannot verify drizzle-orm/mysql2#drizzle set |
| 6 | `DRIZZLE-021` | [utils/settings.ts:178](https://github.com/CaffeinatedCanine/Archivist/blob/18cb497e4e0dc25b2b76972afc82c99ce316c1db/utils/settings.ts#L178) | Cannot verify drizzle-orm/mysql2#drizzle set |
| 7 | `DRIZZLE-021` | [utils/settings.ts:190](https://github.com/CaffeinatedCanine/Archivist/blob/18cb497e4e0dc25b2b76972afc82c99ce316c1db/utils/settings.ts#L190) | Cannot verify drizzle-orm/mysql2#drizzle set |
| 8 | `MYSQL2-002` | [scripts/migrate-from-v1.ts:179](https://github.com/CaffeinatedCanine/Archivist/blob/18cb497e4e0dc25b2b76972afc82c99ce316c1db/scripts/migrate-from-v1.ts#L179) | Cannot verify mysql2/promise#default.createPool ssl |
| 9 | `MYSQL2-003` | [scripts/migrate-from-v1.ts:179](https://github.com/CaffeinatedCanine/Archivist/blob/18cb497e4e0dc25b2b76972afc82c99ce316c1db/scripts/migrate-from-v1.ts#L179) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.4 | 0 | 62 | 7 | 2 |
| `mysql2` | 3.24.6 | 0 | 1 | 2 | 0 |
| **Total** | | **0** | **63** | **9** | **2** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 21 | 0 | 0 |
| [`DRIZZLE-016`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 1 | 1 | 0 |
| [`DRIZZLE-017`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 6 | 1 | 0 |
| [`DRIZZLE-021`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/query-builders/insert.ts#L273-L279) | 0 | 1 | 4 | 0 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 11 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 1 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fujocoded/ao3.js`, `@top-gg/sdk`, `@types/common-tags`, `@types/node`, `@types/turndown`, `bottleneck`, `common-tags`, `dayjs`, `discord.js`, `discordbotlist`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `globals`, `node-cron`, `patch-package`, `prettier`, `tsx`, `turndown`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CaffeinatedCanine/Archivist.git
cd Archivist
git checkout 18cb497e4e0dc25b2b76972afc82c99ce316c1db
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
