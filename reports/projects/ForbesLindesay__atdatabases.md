# ForbesLindesay/atdatabases

The scan reported no problems. 20 of the 217 checks stayed open.

| | |
|---|---|
| Project | [ForbesLindesay/atdatabases](https://github.com/ForbesLindesay/atdatabases) |
| Commit | [`8cecc6b`](https://github.com/ForbesLindesay/atdatabases/tree/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 345 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 217 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 83 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 114 | The rule does not concern this place or the installed version |
| **Total** | **217** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ForbesLindesay__atdatabases.csv](ForbesLindesay__atdatabases.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MYSQL2-002` | [packages/mysql-test/src/index.ts:56](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql-test/src/index.ts#L56) | Cannot verify mysql2#createConnection ssl |
| 2 | `MYSQL2-002` | [packages/mysql/src/ConnectionPool.ts:53](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/ConnectionPool.ts#L53) | Cannot verify mysql2/promise#createConnection ssl |
| 3 | `MYSQL2-003` | [packages/mysql-test/src/index.ts:56](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql-test/src/index.ts#L56) | Cannot verify mysql2#createConnection maxPreparedStatements |
| 4 | `MYSQL2-003` | [packages/mysql/src/ConnectionPool.ts:53](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/ConnectionPool.ts#L53) | Cannot verify mysql2/promise#createConnection maxPreparedStatements |
| 5 | `MYSQL2-003` | [packages/mysql/src/\_\_tests\_\_/dates.test.mysql.ts:11](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/__tests__/dates.test.mysql.ts#L11) | Cannot verify mysql2/promise#createConnection maxPreparedStatements |
| 6 | `MYSQL2-003` | [packages/mysql/src/\_\_tests\_\_/dates.test.mysql.ts:15](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/__tests__/dates.test.mysql.ts#L15) | Cannot verify mysql2/promise#createConnection maxPreparedStatements |
| 7 | `MYSQL2-004` | [packages/mysql/src/ConnectionPool.ts:61](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/ConnectionPool.ts#L61) | Unresolved argument of mysql2/promise#Connection |
| 8 | `MYSQL2-004` | [packages/mysql/src/ConnectionPool.ts:63](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/ConnectionPool.ts#L63) | Unresolved argument of mysql2/promise#Connection |
| 9 | `MYSQL2-004` | [packages/mysql/src/MySqlDriver.ts:78](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/MySqlDriver.ts#L78) | Unresolved argument of mysql2/promise#Connection |
| 10 | `MYSQL2-004` | [packages/mysql/src/MySqlDriver.ts:212](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/MySqlDriver.ts#L212) | Unresolved argument of mysql2/promise#Connection |
| 11 | `MYSQL2-004` | [packages/mysql/src/MySqlDriver.ts:225](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/MySqlDriver.ts#L225) | Unresolved argument of mysql2/promise#Connection |
| 12 | `MYSQL2-004` | [packages/mysql/src/\_\_tests\_\_/dates.test.mysql.ts:63](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/__tests__/dates.test.mysql.ts#L63) | Unresolved argument of mysql2/promise#createConnection |
| 13 | `MYSQL2-004` | [packages/mysql/src/\_\_tests\_\_/dates.test.mysql.ts:82](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/__tests__/dates.test.mysql.ts#L82) | Unresolved argument of mysql2/promise#createConnection |
| 14 | `MYSQL2-004` | [packages/mysql/src/\_\_tests\_\_/dates.test.mysql.ts:187](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/__tests__/dates.test.mysql.ts#L187) | Unresolved argument of mysql2/promise#createConnection |
| 15 | `MYSQL2-004` | [packages/mysql/src/\_\_tests\_\_/dates.test.mysql.ts:206](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/__tests__/dates.test.mysql.ts#L206) | Unresolved argument of mysql2/promise#createConnection |
| 16 | `MYSQL2-004` | [packages/mysql/src/\_\_tests\_\_/dates.test.mysql.ts:308](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/__tests__/dates.test.mysql.ts#L308) | Unresolved argument of mysql2/promise#createConnection |
| 17 | `MYSQL2-004` | [packages/mysql/src/\_\_tests\_\_/dates.test.mysql.ts:327](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/__tests__/dates.test.mysql.ts#L327) | Unresolved argument of mysql2/promise#createConnection |
| 18 | `MYSQL2-004` | [packages/mysql/src/\_\_tests\_\_/dates.test.mysql.ts:488](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/mysql/src/__tests__/dates.test.mysql.ts#L488) | Unresolved argument of mysql2/promise#createConnection |
| 19 | `NEXT-LINK-001` | [packages/website/pages/blog/index.tsx:40](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/website/pages/blog/index.tsx#L40) | Cannot verify next/link#default href, as |
| 20 | `REACT-020` | [packages/website/components/FeatureWithCode.tsx:121](https://github.com/ForbesLindesay/atdatabases/blob/8cecc6b47632fd0c0d2d942f92e01d9f9f17b233/packages/website/components/FeatureWithCode.tsx#L121) | Unresolved argument of react#Children.map |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.1 | 0 | 42 | 1 | 107 |
| `mysql2` | 3.11.4 | 0 | 17 | 18 | 5 |
| `react` | 16.9.0, 19.3.1 | 0 | 23 | 1 | 2 |
| `pg` | 8.8.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 2.2.19 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **83** | **20** | **114** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 2 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 2 | 2 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 4 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 3 | 12 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 10 | 0 | 5 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 47 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 47 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 5 | 0 | 0 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 5 | 0 | 0 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 5 | 0 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 0 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 6 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 13 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 6 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 7 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 8 | 0 | 1 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 16.9.0 (rules cover 19.x), `tailwindcss` 2.2.19 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 74 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/core`, `@babel/code-frame`, `@babel/core`, `@babel/preset-env`, `@emotion/babel-plugin`, `@emotion/css`, `@emotion/react`, `@emotion/server`, `@emotion/styled`, `@google-cloud/bigquery`, `@tailwindcss/forms`, `@tailwindcss/typography`, `@types/better-sqlite3`, `@types/big.js`, `@types/cuid`, `@types/deep-equal`, `@types/github-slugger`, `@types/ms`, `@types/node`, `@types/pluralize`, `@types/react`, `@types/semver`, `@types/sqlite3`, `@types/uppercamelcase`, `alasql`, `babel-plugin-macros`, `babel-preset-expo`, `better-sqlite3`, `big.js`, `camelcase`, `cosmiconfig`, `cross-spawn`, `cuid`, `deep-equal`, `detect-port`, `expo`, `expo-sqlite`, `front-matter`, `funtypes`, `github-actions-workflow-builder`, `github-slugger`, `highlight.js`, `image-size`, `interrogator`, `is-interactive`, `is-promise`, `jiti`, `lsr`, `mdast-util-from-markdown`, `mdast-util-gfm-table`, `micromark-extension-gfm-table`, `mkdirp`, `modern-spawn`, `ms`, `next-sitemap`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `parameter-reducers`, `pg-cursor`, `pg-error-constants`, `pg-types`, `pluralize`, `publint`, `react-native`, `semver`, `sqlite3`, `throat`, `tsdown`, `twin.macro`, `type-assertions`, `typescript`, `uppercamelcase`, `websql`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ForbesLindesay/atdatabases.git
cd atdatabases
git checkout 8cecc6b47632fd0c0d2d942f92e01d9f9f17b233
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
