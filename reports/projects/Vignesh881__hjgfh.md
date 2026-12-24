# Vignesh881/hjgfh

The scan reported 3 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [Vignesh881/hjgfh](https://github.com/Vignesh881/hjgfh) |
| Commit | [`37ac3ac`](https://github.com/Vignesh881/hjgfh/tree/37ac3ac89f8872be0285ea27a55c52f9d018a756) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 83 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 387 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 88 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 280 | The rule does not concern this place or the installed version |
| **Total** | **387** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Vignesh881__hjgfh.csv](Vignesh881__hjgfh.csv).

## Findings

### 1. Warning: `MYSQL2-004`, 3 places

| | |
|---|---|
| Rule | `MYSQL2-004` ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31)) |
| Severity | Warning |
| Library | `mysql2` 3.16.1 |
| Review | Not reviewed |

**Problem.** mysql2/promise query() and execute() send the SQL text verbatim, so interpolating runtime values bypasses placeholder binding.

**Fix.** Bind values with placeholders: await conn.execute('SELECT * FROM t WHERE id = ?', [id]), or escape identifiers with escapeId().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-022` | [sever/server.js:21](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/sever/server.js#L21) | Unresolved argument of express#default |
| 2 | `MYSQL2-002` | [server/db.js:76](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/server/db.js#L76) | Cannot verify mysql2/promise#default.createPool ssl |
| 3 | `MYSQL2-002` | [server/mysqlAdapter.js:39](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/server/mysqlAdapter.js#L39) | Cannot verify mysql2/promise#default.createConnection ssl |
| 4 | `MYSQL2-002` | [src/lib/mysqlAdapter.js:30](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/src/lib/mysqlAdapter.js#L30) | Cannot verify mysql2/promise#default.createPool ssl |
| 5 | `MYSQL2-002` | [test-planetscale.js:55](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/test-planetscale.js#L55) | Cannot verify mysql2/promise#default.createConnection ssl |
| 6 | `MYSQL2-003` | [server/db.js:76](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/server/db.js#L76) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 7 | `MYSQL2-003` | [src/lib/mysqlAdapter.js:30](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/src/lib/mysqlAdapter.js#L30) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 8 | `MYSQL2-003` | [test-planetscale.js:55](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/test-planetscale.js#L55) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 9 | `MYSQL2-004` | [server/server.js:1264](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/server/server.js#L1264) | Unresolved argument of mysql2/promise#default.createPool |
| 10 | `MYSQL2-004` | [server/server.js:1455](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/server/server.js#L1455) | Unresolved argument of mysql2/promise#default.createPool |
| 11 | `MYSQL2-004` | [server/server.js:1458](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/server/server.js#L1458) | Unresolved argument of mysql2/promise#default.createPool |
| 12 | `MYSQL2-004` | [server/server.js:1537](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/server/server.js#L1537) | Unresolved argument of mysql2/promise#default.createPool |
| 13 | `MYSQL2-004` | [server/server.js:1767](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/server/server.js#L1767) | Unresolved argument of mysql2/promise#default.createPool |
| 14 | `MYSQL2-004` | [server/server.js:1898](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/server/server.js#L1898) | Unresolved argument of mysql2/promise#default.createPool |
| 15 | `MYSQL2-004` | [server/server.js:2055](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/server/server.js#L2055) | Unresolved argument of mysql2/promise#default.createPool |
| 16 | `MYSQL2-004` | [server/server.js:2089](https://github.com/Vignesh881/hjgfh/blob/37ac3ac89f8872be0285ea27a55c52f9d018a756/server/server.js#L2089) | Unresolved argument of mysql2/promise#default.createPool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1 | 0 | 0 | 0 | 184 |
| `mysql2` | 3.15.2, 3.15.3, 3.16.1 | 3 | 77 | 15 | 0 |
| `express` | 4.22.1, 5.1.0 | 0 | 3 | 1 | 85 |
| `multer` | 2.0.2 | 0 | 8 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 7 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 4 |
| `pg` | 8.18.0 | 0 | 0 | 0 | 0 |
| `zustand` | 4.5.7 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **88** | **16** | **280** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 2 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 6 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 40 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 1 | 32 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 4 | 4 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 5 | 3 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 3 | 24 | 8 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 38 | 0 | 0 |
| [`MYSQL2-007`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L21) | 0 | 6 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 4 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 41 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 48 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 91 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 7 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.1 (rules cover 5.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `zustand` 4.5.7 (rules cover 5.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 10 bundled or binary files were left out.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@planetscale/database`, `@types/lodash.shuffle`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `clsx`, `copyfiles`, `docx`, `dotenv`, `html-to-image`, `html2canvas`, `html5-qrcode`, `immer`, `jspdf`, `jspdf-autotable`, `lodash.shuffle`, `nodemon`, `p-limit`, `qrcode`, `react-scripts`, `react-syntax-highlighter`, `sql.js`, `sqlite3`, `typescript`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Vignesh881/hjgfh.git
cd hjgfh
git checkout 37ac3ac89f8872be0285ea27a55c52f9d018a756
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
