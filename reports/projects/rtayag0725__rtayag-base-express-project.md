# rtayag0725/rtayag-base-express-project

The scan reported no problems. 18 of the 50 checks stayed open.

| | |
|---|---|
| Project | [rtayag0725/rtayag-base-express-project](https://github.com/rtayag0725/rtayag-base-express-project) |
| Commit | [`5725c7d`](https://github.com/rtayag0725/rtayag-base-express-project/tree/5725c7df3ca29aa64c159adf2b1fe37d207f59bb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 50 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 29 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **50** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rtayag0725__rtayag-base-express-project.csv](rtayag0725__rtayag-base-express-project.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-002` | [src/index.js:26](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L26) | Unresolved argument of pg#default.Pool |
| 2 | `PG-002` | [src/index.js:35](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L35) | Unresolved argument of pg#default.Pool |
| 3 | `PG-002` | [src/index.js:39](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L39) | Unresolved argument of pg#default.Pool |
| 4 | `PG-005` | [src/index.js:26](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L26) | Unresolved argument of pg#default.Pool |
| 5 | `PG-005` | [src/index.js:35](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L35) | Unresolved argument of pg#default.Pool |
| 6 | `PG-005` | [src/index.js:39](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L39) | Unresolved argument of pg#default.Pool |
| 7 | `PG-006` | [src/index.js:26](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L26) | Unresolved argument of pg#default.Pool |
| 8 | `PG-006` | [src/index.js:35](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L35) | Unresolved argument of pg#default.Pool |
| 9 | `PG-006` | [src/index.js:39](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L39) | Unresolved argument of pg#default.Pool |
| 10 | `PG-008` | [src/index.js:26](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L26) | Cannot verify pg#default.Pool text |
| 11 | `PG-008` | [src/index.js:35](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L35) | Cannot verify pg#default.Pool text |
| 12 | `PG-008` | [src/index.js:39](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L39) | Cannot verify pg#default.Pool text |
| 13 | `PG-010` | [src/index.js:26](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L26) | Unresolved argument of pg#default.Pool |
| 14 | `PG-010` | [src/index.js:35](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L35) | Unresolved argument of pg#default.Pool |
| 15 | `PG-010` | [src/index.js:39](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L39) | Unresolved argument of pg#default.Pool |
| 16 | `PG-019` | [src/index.js:26](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L26) | Unresolved argument of pg#default.Pool |
| 17 | `PG-019` | [src/index.js:35](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L35) | Unresolved argument of pg#default.Pool |
| 18 | `PG-019` | [src/index.js:39](https://github.com/rtayag0725/rtayag-base-express-project/blob/5725c7df3ca29aa64c159adf2b1fe37d207f59bb/src/index.js#L39) | Unresolved argument of pg#default.Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.16.0 | 0 | 27 | 18 | 3 |
| `express` | 5.1.0 | 0 | 2 | 0 | 0 |
| **Total** | | **0** | **29** | **18** | **3** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 3 | 3 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 3 | 3 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 3 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 3 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 3 | 3 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 3 | 3 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/express`, `@types/node`, `@types/pg`, `ts-node-dev`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rtayag0725/rtayag-base-express-project.git
cd rtayag-base-express-project
git checkout 5725c7df3ca29aa64c159adf2b1fe37d207f59bb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
