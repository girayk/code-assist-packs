# parse-community/parse-server-example

The scan reported no problems. 5 of the 11 checks stayed open.

| | |
|---|---|
| Project | [parse-community/parse-server-example](https://github.com/parse-community/parse-server-example), "An example implementation of Parse Server" |
| Commit | [`de9f2b4`](https://github.com/parse-community/parse-server-example/tree/de9f2b4420d1fc9a4d4a3901f02bb3db02df338e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 11 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 11 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **11** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [parse-community__parse-server-example.csv](parse-community__parse-server-example.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [index.ts:14](https://github.com/parse-community/parse-server-example/blob/de9f2b4420d1fc9a4d4a3901f02bb3db02df338e/index.ts#L14) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [index.ts:20](https://github.com/parse-community/parse-server-example/blob/de9f2b4420d1fc9a4d4a3901f02bb3db02df338e/index.ts#L20) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [spec/utils/test-runner.ts:35](https://github.com/parse-community/parse-server-example/blob/de9f2b4420d1fc9a4d4a3901f02bb3db02df338e/spec/utils/test-runner.ts#L35) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-014` | [index.ts:30](https://github.com/parse-community/parse-server-example/blob/de9f2b4420d1fc9a4d4a3901f02bb3db02df338e/index.ts#L30) | Unresolved argument of express#default |
| 5 | `EXPRESS-021` | [index.ts:30](https://github.com/parse-community/parse-server-example/blob/de9f2b4420d1fc9a4d4a3901f02bb3db02df338e/index.ts#L30) | Unresolved argument of express#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 5 | 5 | 1 |
| **Total** | | **0** | **5** | **5** | **1** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@mongodb-js/mongodb-runner`, `@semantic-release/changelog`, `@semantic-release/commit-analyzer`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@semantic-release/release-notes-generator`, `@types/jasmine`, `@types/node`, `@types/parse`, `cross-env`, `eslint`, `globals`, `jasmine`, `nodemon`, `nyc`, `parse`, `parse-server`, `prettier`, `semantic-release`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/parse-community/parse-server-example.git
cd parse-server-example
git checkout de9f2b4420d1fc9a4d4a3901f02bb3db02df338e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
