# yang991178/fluent-reader

The scan reported no problems. 4 of the 203 checks stayed open.

| | |
|---|---|
| Project | [yang991178/fluent-reader](https://github.com/yang991178/fluent-reader), "Modern desktop RSS reader" |
| Commit | [`5912070`](https://github.com/yang991178/fluent-reader/tree/5912070309759eff37204a5046caba3c780fa4c0) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 101 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 203 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 199 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **203** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [yang991178__fluent-reader.csv](yang991178__fluent-reader.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-018` | [src/scripts/db.ts:138](https://github.com/yang991178/fluent-reader/blob/5912070309759eff37204a5046caba3c780fa4c0/src/scripts/db.ts#L138) | Unresolved argument of drizzle-orm/sqlite-proxy#drizzle |
| 2 | `DRIZZLE-018` | [src/scripts/db.ts:147](https://github.com/yang991178/fluent-reader/blob/5912070309759eff37204a5046caba3c780fa4c0/src/scripts/db.ts#L147) | Unresolved argument of drizzle-orm/sqlite-proxy#drizzle |
| 3 | `DRIZZLE-018` | [src/scripts/models/item.ts:249](https://github.com/yang991178/fluent-reader/blob/5912070309759eff37204a5046caba3c780fa4c0/src/scripts/models/item.ts#L249) | Unresolved argument of drizzle-orm/sqlite-proxy#drizzle |
| 4 | `DRIZZLE-022` | [src/scripts/models/source.ts:434](https://github.com/yang991178/fluent-reader/blob/5912070309759eff37204a5046caba3c780fa4c0/src/scripts/models/source.ts#L434) | Cannot verify drizzle-orm/sqlite-proxy#drizzle set |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 113 | 0 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 85 | 4 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **199** | **4** | **0** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 59 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 2 | 3 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-022`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/query-builders/insert.ts#L348-L366) | 0 | 0 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 29 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 75 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fluentui/react`, `@fluentui/react-components`, `@fluentui/react-migration-v8-v9`, `@fluentui/react-shared-contexts`, `@griffel/react`, `@griffel/webpack-plugin`, `@jocmp/mercury-parser`, `@types/lovefield`, `@types/nedb`, `@types/react`, `@types/react-dom`, `better-sqlite3`, `css-loader`, `drizzle-kit`, `electron`, `electron-builder`, `electron-react-devtools`, `electron-store`, `font-list`, `html-webpack-plugin`, `js-md5`, `lovefield`, `mini-css-extract-plugin`, `node-polyfill-webpack-plugin`, `prettier`, `qrcode.react`, `react-intl-universal`, `react-redux`, `redux`, `redux-thunk`, `reselect`, `rss-parser`, `ts-loader`, `typescript`, `webpack`, `webpack-cli`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/yang991178/fluent-reader.git
cd fluent-reader
git checkout 5912070309759eff37204a5046caba3c780fa4c0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
