# iethree/liturgy-of-the-hours

The scan reported no problems. 1 of the 7 checks stayed open.

| | |
|---|---|
| Project | [iethree/liturgy-of-the-hours](https://github.com/iethree/liturgy-of-the-hours), "A digital liturgy of the hours: a JSON API on Cloudflare Workers + a Preact SPA serving short prayer services drawn from the Book of Common Prayer and beyond." |
| Commit | [`edd207f`](https://github.com/iethree/liturgy-of-the-hours/tree/edd207fe72c0fa9ded77675a06b946821cb2cce1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 38 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **7** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [iethree__liturgy-of-the-hours.csv](iethree__liturgy-of-the-hours.csv).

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
| 1 | `DATEFNS-009` | [src/time.ts:16](https://github.com/iethree/liturgy-of-the-hours/blob/edd207fe72c0fa9ded77675a06b946821cb2cce1/src/time.ts#L16) | Unresolved argument of date-fns#parseISO |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `date-fns` | 4.2.1 | 0 | 6 | 1 | 0 |
| `hono` | 4.13.13 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **6** | **1** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 5 | 0 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.13 (rules cover 5.x).
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@seald-io/nedb`, `@types/bun`, `@types/markdown-it`, `@types/random-seed`, `daily-office-lectionary`, `markdown-it`, `preact`, `preact-iso`, `random-seed`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/iethree/liturgy-of-the-hours.git
cd liturgy-of-the-hours
git checkout edd207fe72c0fa9ded77675a06b946821cb2cce1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
