# Kanttiinit/web

The scan reported no problems. 11 of the 16 checks stayed open.

| | |
|---|---|
| Project | [Kanttiinit/web](https://github.com/Kanttiinit/web), "Kanttiinit.fi web client." |
| Commit | [`d1a790a`](https://github.com/Kanttiinit/web/tree/d1a790ac1b4a20bb71f30e56e518a33870251f0b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 73 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 16 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **16** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Kanttiinit__web.csv](Kanttiinit__web.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/DaySelector.tsx:106](https://github.com/Kanttiinit/web/blob/d1a790ac1b4a20bb71f30e56e518a33870251f0b/src/components/DaySelector.tsx#L106) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [src/utils.tsx:107](https://github.com/Kanttiinit/web/blob/d1a790ac1b4a20bb71f30e56e518a33870251f0b/src/utils.tsx#L107) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/utils.tsx:138](https://github.com/Kanttiinit/web/blob/d1a790ac1b4a20bb71f30e56e518a33870251f0b/src/utils.tsx#L138) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/utils.tsx:168](https://github.com/Kanttiinit/web/blob/d1a790ac1b4a20bb71f30e56e518a33870251f0b/src/utils.tsx#L168) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [src/utils.tsx:170](https://github.com/Kanttiinit/web/blob/d1a790ac1b4a20bb71f30e56e518a33870251f0b/src/utils.tsx#L170) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-009` | [src/components/ChangeLog.tsx:96](https://github.com/Kanttiinit/web/blob/d1a790ac1b4a20bb71f30e56e518a33870251f0b/src/components/ChangeLog.tsx#L96) | A condition decides whether date-fns#parseISO runs |
| 7 | `DATEFNS-009` | [src/state.ts:156](https://github.com/Kanttiinit/web/blob/d1a790ac1b4a20bb71f30e56e518a33870251f0b/src/state.ts#L156) | Unresolved argument of date-fns#parseISO |
| 8 | `DATEFNS-010` | [src/components/App.tsx:114](https://github.com/Kanttiinit/web/blob/d1a790ac1b4a20bb71f30e56e518a33870251f0b/src/components/App.tsx#L114) | A condition decides whether date-fns#addDays runs |
| 9 | `DATEFNS-010` | [src/state.ts:22](https://github.com/Kanttiinit/web/blob/d1a790ac1b4a20bb71f30e56e518a33870251f0b/src/state.ts#L22) | Unresolved argument of date-fns#addDays |
| 10 | `DATEFNS-011` | [src/index.tsx:44](https://github.com/Kanttiinit/web/blob/d1a790ac1b4a20bb71f30e56e518a33870251f0b/src/index.tsx#L44) | A condition decides whether date-fns#parse runs |
| 11 | `DATEFNS-015` | [src/components/ChangeLog.tsx:96](https://github.com/Kanttiinit/web/blob/d1a790ac1b4a20bb71f30e56e518a33870251f0b/src/components/ChangeLog.tsx#L96) | A condition decides whether date-fns#formatDistanceToNow runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `date-fns` | 4.1.0 | 0 | 3 | 11 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 1 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **3** | **11** | **2** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 5 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 2 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 2 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 0 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.3.1 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x).
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@popperjs/core`, `@solidjs/router`, `@testing-library/jest-dom`, `@types/haversine`, `@types/leaflet`, `@types/semver`, `dotenv`, `fast-sort`, `haversine`, `leaflet`, `npm-run-all2`, `snarkdown`, `solid-icons`, `solid-js`, `solid-styled-components`, `typescript`, `vite-plugin-pwa`, `vite-plugin-solid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Kanttiinit/web.git
cd web
git checkout d1a790ac1b4a20bb71f30e56e518a33870251f0b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
