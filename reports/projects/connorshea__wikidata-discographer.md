# connorshea/wikidata-discographer

The scan reported no problems. 13 of the 461 checks stayed open.

| | |
|---|---|
| Project | [connorshea/wikidata-discographer](https://github.com/connorshea/wikidata-discographer) |
| Commit | [`51790e9`](https://github.com/connorshea/wikidata-discographer/tree/51790e919deca69faa5c8c13578f8fcbbbdaa9cd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 123 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 461 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 443 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **461** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [connorshea__wikidata-discographer.csv](connorshea__wikidata-discographer.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [server/matches.ts:364](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/server/matches.ts#L364) | A condition decides whether drizzle-orm#sql.join runs |
| 2 | `DRIZZLE-005` | [server/mirror.ts:287](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/server/mirror.ts#L287) | A condition decides whether drizzle-orm#sql.join runs |
| 3 | `DRIZZLE-011` | [server/db.ts:13](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/server/db.ts#L13) | Cannot verify drizzle-orm/mysql2#drizzle mode |
| 4 | `DRIZZLE-016` | [server/auth/session.ts:183](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/server/auth/session.ts#L183) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 5 | `DRIZZLE-016` | [server/mirror.ts:295](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/server/mirror.ts#L295) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 6 | `DRIZZLE-016` | [server/submissions.ts:555](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/server/submissions.ts#L555) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 7 | `DRIZZLE-016` | [server/submissions.ts:560](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/server/submissions.ts#L560) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 8 | `DRIZZLE-016` | [server/submissions.ts:741](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/server/submissions.ts#L741) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 9 | `DRIZZLE-018` | [server/artists.db.test.ts:133](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/server/artists.db.test.ts#L133) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 10 | `DRIZZLE-021` | [server/auth/tokens.ts:93](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/server/auth/tokens.ts#L93) | Cannot verify drizzle-orm/mysql2#drizzle set |
| 11 | `REACT-005` | [src/components/common.tsx:10](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/src/components/common.tsx#L10) | Unresolved argument of react#useContext |
| 12 | `REACT-DOM-003` | [src/components/RunSection.tsx:496](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/src/components/RunSection.tsx#L496) | A condition decides whether react-dom#createPortal runs |
| 13 | `REACT-DOM-003` | [src/components/RunSection.tsx:511](https://github.com/connorshea/wikidata-discographer/blob/51790e919deca69faa5c8c13578f8fcbbbdaa9cd/src/components/RunSection.tsx#L511) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.3 | 0 | 290 | 10 | 1 |
| `react` | 19.3.0 | 0 | 130 | 1 | 0 |
| `mysql2` | 3.24.5 | 0 | 17 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 2 |
| `react-dom` | 19.3.0 | 0 | 1 | 2 | 0 |
| `hono` | 4.13.12 | 0 | 0 | 0 | 2 |
| **Total** | | **0** | **443** | **13** | **5** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 1 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 239 | 0 | 0 |
| [`DRIZZLE-016`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 10 | 5 | 0 |
| [`DRIZZLE-017`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 27 | 1 | 0 |
| [`DRIZZLE-021`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/query-builders/insert.ts#L273-L279) | 0 | 2 | 1 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 0 | 1 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 2 | 0 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 2 | 0 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 1 | 0 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 11 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 1 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 54 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 67 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.12 (rules cover 5.x).
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hono/node-server`, `@types/node`, `@types/react`, `@types/react-dom`, `concurrently`, `dotenv`, `drizzle-kit`, `typescript`, `vite-plus`, `wouter`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/connorshea/wikidata-discographer.git
cd wikidata-discographer
git checkout 51790e919deca69faa5c8c13578f8fcbbbdaa9cd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
