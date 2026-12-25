# Anastasiia-Iarokhovich/Backend-express

The scan reported no problems. 4 of the 23 checks stayed open.

| | |
|---|---|
| Project | [Anastasiia-Iarokhovich/Backend-express](https://github.com/Anastasiia-Iarokhovich/Backend-express) |
| Commit | [`1a11906`](https://github.com/Anastasiia-Iarokhovich/Backend-express/tree/1a11906ef924e576881a6bd97617d720a2a5647c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 22 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 23 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 15 | The rule does not concern this place or the installed version |
| **Total** | **23** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Anastasiia-Iarokhovich__Backend-express.csv](Anastasiia-Iarokhovich__Backend-express.csv).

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
| 1 | `PG-006` | [db.ts:11](https://github.com/Anastasiia-Iarokhovich/Backend-express/blob/1a11906ef924e576881a6bd97617d720a2a5647c/db.ts#L11) | Unresolved argument of pg#Pool |
| 2 | `PG-008` | [db.ts:11](https://github.com/Anastasiia-Iarokhovich/Backend-express/blob/1a11906ef924e576881a6bd97617d720a2a5647c/db.ts#L11) | Cannot verify pg#Pool text |
| 3 | `PG-010` | [db.ts:11](https://github.com/Anastasiia-Iarokhovich/Backend-express/blob/1a11906ef924e576881a6bd97617d720a2a5647c/db.ts#L11) | Unresolved condition argument of pg#Pool |
| 4 | `PG-019` | [db.ts:11](https://github.com/Anastasiia-Iarokhovich/Backend-express/blob/1a11906ef924e576881a6bd97617d720a2a5647c/db.ts#L11) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.19.2 | 0 | 0 | 0 | 13 |
| `pg` | 8.12.0 | 0 | 4 | 4 | 0 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| **Total** | | **0** | **4** | **4** | **15** |

<details>
<summary>Results by rule (12 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 5 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 8 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 1 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 1 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 1 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.19.2 (rules cover 5.x).
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/cors`, `@types/express`, `@types/jest`, `@types/node`, `@types/pg`, `@types/webgl-ext`, `date-holidays`, `jest`, `ts-jest`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Anastasiia-Iarokhovich/Backend-express.git
cd Backend-express
git checkout 1a11906ef924e576881a6bd97617d720a2a5647c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
