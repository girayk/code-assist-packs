# CoorenLabs/CoorenLabs

The scan reported no problems. 1 of the 27 checks stayed open.

| | |
|---|---|
| Project | [CoorenLabs/CoorenLabs](https://github.com/CoorenLabs/CoorenLabs) |
| Commit | [`7eb9f8d`](https://github.com/CoorenLabs/CoorenLabs/tree/7eb9f8d0f9e139fb95e12b4ef6dd8409553e1fa6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 120 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 27 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 26 | The rule does not concern this place or the installed version |
| **Total** | **27** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CoorenLabs__CoorenLabs.csv](CoorenLabs__CoorenLabs.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ELYSIA-004` | [src/providers/manga/atsu/route.ts:18](https://github.com/CoorenLabs/CoorenLabs/blob/7eb9f8d0f9e139fb95e12b4ef6dd8409553e1fa6/src/providers/manga/atsu/route.ts#L18) | Cannot verify elysia#Elysia cookie.secrets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `elysia` | 1.4.28 | 0 | 0 | 1 | 26 |
| **Total** | | **0** | **0** | **1** | **26** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 1 | 26 |

</details>

## Not covered

- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elysiajs/cors`, `@elysiajs/node`, `@elysiajs/openapi`, `@eslint/js`, `@types/bun`, `cheerio`, `eslint`, `globals`, `puppeteer-real-browser`, `typescript`, `typescript-eslint`, `wreq-js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CoorenLabs/CoorenLabs.git
cd CoorenLabs
git checkout 7eb9f8d0f9e139fb95e12b4ef6dd8409553e1fa6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
