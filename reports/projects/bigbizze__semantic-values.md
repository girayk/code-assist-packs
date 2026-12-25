# bigbizze/semantic-values

The scan reported no problems. 5 of the 114 checks stayed open.

| | |
|---|---|
| Project | [bigbizze/semantic-values](https://github.com/bigbizze/semantic-values), "Zod-native brands as frozen plain data, plus mints: values only a designated check can produce" |
| Commit | [`0412ee7`](https://github.com/bigbizze/semantic-values/tree/0412ee7d15b6418fe20ce284c6fc4219a1b34900) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 39 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 114 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 109 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **114** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bigbizze__semantic-values.csv](bigbizze__semantic-values.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `ZOD-007` | [test/semantic.test.ts:184](https://github.com/bigbizze/semantic-values/blob/0412ee7d15b6418fe20ce284c6fc4219a1b34900/test/semantic.test.ts#L184) | Cannot verify zod#z.codec decode, encode |
| 2 | `ZOD-007` | [test/semantic.test.ts:204](https://github.com/bigbizze/semantic-values/blob/0412ee7d15b6418fe20ce284c6fc4219a1b34900/test/semantic.test.ts#L204) | Cannot verify zod#z.codec decode, encode |
| 3 | `ZOD-056` | [test/process.test.ts:179](https://github.com/bigbizze/semantic-values/blob/0412ee7d15b6418fe20ce284c6fc4219a1b34900/test/process.test.ts#L179) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 4 | `ZOD-056` | [test/process.test.ts:180](https://github.com/bigbizze/semantic-values/blob/0412ee7d15b6418fe20ce284c6fc4219a1b34900/test/process.test.ts#L180) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 5 | `ZOD-056` | [test/process.test.ts:181](https://github.com/bigbizze/semantic-values/blob/0412ee7d15b6418fe20ce284c6fc4219a1b34900/test/process.test.ts#L181) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 109 | 5 | 0 |
| **Total** | | **0** | **109** | **5** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-007`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2581-L2595) | 0 | 15 | 2 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 18 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 10 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 62 | 3 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `next`, `playwright`, `react`, `react-dom`, `zod`, so their rules did not run.
- **No rule pack.** 3 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `sealed-semantics`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bigbizze/semantic-values.git
cd semantic-values
git checkout 0412ee7d15b6418fe20ce284c6fc4219a1b34900
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
