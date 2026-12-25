# aerixity-labs/vaulby

The scan reported no problems. 3 of the 26 checks stayed open.

| | |
|---|---|
| Project | [aerixity-labs/vaulby](https://github.com/aerixity-labs/vaulby), "GetReflect — automatic, scheduled backups of your 1Password vaults to JSON and CSV on your own Mac" |
| Commit | [`2aaca77`](https://github.com/aerixity-labs/vaulby/tree/2aaca771bfebf4423b616a4434430e59012e0254) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 30 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 26 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 20 | The rule does not concern this place or the installed version |
| **Total** | **26** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aerixity-labs__vaulby.csv](aerixity-labs__vaulby.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/backup.ts:70](https://github.com/aerixity-labs/vaulby/blob/2aaca771bfebf4423b616a4434430e59012e0254/src/backup.ts#L70) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [src/status.ts:47](https://github.com/aerixity-labs/vaulby/blob/2aaca771bfebf4423b616a4434430e59012e0254/src/status.ts#L47) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [src/utils/fs.ts:24](https://github.com/aerixity-labs/vaulby/blob/2aaca771bfebf4423b616a4434430e59012e0254/src/utils/fs.ts#L24) | Unresolved argument of date-fns#format |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.0 | 0 | 0 | 0 | 20 |
| `date-fns` | 4.1.0 | 0 | 3 | 3 | 0 |
| **Total** | | **0** | **3** | **3** | **20** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 3 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 7 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 12 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.0 (rules cover 5.x).
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clack/prompts`, `@types/node`, `@types/papaparse`, `@types/plist`, `chalk`, `husky`, `oxfmt`, `oxlint`, `p-limit`, `papaparse`, `path-exists`, `plist`, `tsx`, `typescript`, `untildify`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aerixity-labs/vaulby.git
cd vaulby
git checkout 2aaca771bfebf4423b616a4434430e59012e0254
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
