# EllenMusik/sudoku_backend

The scan reported no problems. 10 of the 39 checks stayed open.

| | |
|---|---|
| Project | [EllenMusik/sudoku_backend](https://github.com/EllenMusik/sudoku_backend) |
| Commit | [`f72e9c0`](https://github.com/EllenMusik/sudoku_backend/tree/f72e9c0f1592e62e8a76f06af58e236d501c96d5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 39 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **39** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EllenMusik__sudoku_backend.csv](EllenMusik__sudoku_backend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [server.ts:29](https://github.com/EllenMusik/sudoku_backend/blob/f72e9c0f1592e62e8a76f06af58e236d501c96d5/server.ts#L29) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [server.ts:33](https://github.com/EllenMusik/sudoku_backend/blob/f72e9c0f1592e62e8a76f06af58e236d501c96d5/server.ts#L33) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [server.ts:44](https://github.com/EllenMusik/sudoku_backend/blob/f72e9c0f1592e62e8a76f06af58e236d501c96d5/server.ts#L44) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [server.ts:56](https://github.com/EllenMusik/sudoku_backend/blob/f72e9c0f1592e62e8a76f06af58e236d501c96d5/server.ts#L56) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-016` | [server.ts:29](https://github.com/EllenMusik/sudoku_backend/blob/f72e9c0f1592e62e8a76f06af58e236d501c96d5/server.ts#L29) | Cannot verify fastify#default bodyLimit |
| 6 | `FASTIFY-016` | [server.ts:33](https://github.com/EllenMusik/sudoku_backend/blob/f72e9c0f1592e62e8a76f06af58e236d501c96d5/server.ts#L33) | Cannot verify fastify#default bodyLimit |
| 7 | `FASTIFY-016` | [server.ts:44](https://github.com/EllenMusik/sudoku_backend/blob/f72e9c0f1592e62e8a76f06af58e236d501c96d5/server.ts#L44) | Cannot verify fastify#default bodyLimit |
| 8 | `FASTIFY-016` | [server.ts:56](https://github.com/EllenMusik/sudoku_backend/blob/f72e9c0f1592e62e8a76f06af58e236d501c96d5/server.ts#L56) | Cannot verify fastify#default bodyLimit |
| 9 | `FASTIFY-021` | [server.ts:29](https://github.com/EllenMusik/sudoku_backend/blob/f72e9c0f1592e62e8a76f06af58e236d501c96d5/server.ts#L29) | Cannot verify fastify#default schema.body |
| 10 | `FASTIFY-021` | [server.ts:33](https://github.com/EllenMusik/sudoku_backend/blob/f72e9c0f1592e62e8a76f06af58e236d501c96d5/server.ts#L33) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.2.1 | 0 | 13 | 10 | 16 |
| **Total** | | **0** | **13** | **10** | **16** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-010`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L129) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 8 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 4 | 4 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 8 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 4 | 4 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 3 | 2 | 0 |

</details>

## Not covered

- **No rule pack.** 7 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cookie`, `@fastify/cors`, `@fastify/jwt`, `@fastify/session`, `@types/node`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EllenMusik/sudoku_backend.git
cd sudoku_backend
git checkout f72e9c0f1592e62e8a76f06af58e236d501c96d5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
