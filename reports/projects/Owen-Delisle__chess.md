# Owen-Delisle/chess

The scan reported no problems.

| | |
|---|---|
| Project | [Owen-Delisle/chess](https://github.com/Owen-Delisle/chess) |
| Commit | [`82f5f86`](https://github.com/Owen-Delisle/chess/tree/82f5f8603b6118b2ca8227c8c69c795aec2aa9f9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 109 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 40 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 40 | The rule does not concern this place or the installed version |
| **Total** | **40** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Owen-Delisle__chess.csv](Owen-Delisle__chess.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.18.2 | 0 | 0 | 0 | 40 |
| **Total** | | **0** | **0** | **0** | **40** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 3 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 13 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 0 | 4 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 0 | 4 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 13 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.18.2 (rules cover 5.x).
- **Version not found.** The lock file does not show a usable version of `helmet`, `hono`, `jsonwebtoken`, so their rules did not run.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@esm-bundle/chai`, `@types/bcrypt`, `@types/canvas-confetti`, `@types/express`, `@types/jsonwebtoken`, `@types/uuid`, `bcrypt`, `body-parser`, `bun-types`, `canvas-confetti`, `dotenv`, `express-validator`, `htmx.org`, `prettier`, `sqlite`, `sqlite3`, `tsconfig-paths`, `typescript`, `uuid`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Owen-Delisle/chess.git
cd chess
git checkout 82f5f8603b6118b2ca8227c8c69c795aec2aa9f9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
