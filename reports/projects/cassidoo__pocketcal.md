# cassidoo/pocketcal

The scan reported no problems. 25 of the 64 checks stayed open.

| | |
|---|---|
| Project | [cassidoo/pocketcal](https://github.com/cassidoo/pocketcal) |
| Commit | [`7f49b50`](https://github.com/cassidoo/pocketcal/tree/7f49b50e102d559691277e8317847102e8f53ac8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 23 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 64 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 33 | The code follows the rule |
| Open | 25 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **64** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cassidoo__pocketcal.csv](cassidoo__pocketcal.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| **Total** | **25** | |

<details>
<summary>All 25 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/Calendar.tsx:436](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/components/Calendar.tsx#L436) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/components/Calendar.tsx:492](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/components/Calendar.tsx#L492) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/components/Sidebar.tsx:369](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/components/Sidebar.tsx#L369) | A condition decides whether date-fns#format runs |
| 4 | `DATEFNS-009` | [src/components/Calendar.tsx:54](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/components/Calendar.tsx#L54) | Unresolved argument of date-fns#parseISO |
| 5 | `DATEFNS-009` | [src/components/Calendar.tsx:55](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/components/Calendar.tsx#L55) | Unresolved argument of date-fns#parseISO |
| 6 | `DATEFNS-009` | [src/components/Calendar.tsx:210](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/components/Calendar.tsx#L210) | A condition decides whether date-fns#parseISO runs |
| 7 | `DATEFNS-009` | [src/components/Calendar.tsx:211](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/components/Calendar.tsx#L211) | A condition decides whether date-fns#parseISO runs |
| 8 | `DATEFNS-009` | [src/components/Calendar.tsx:254](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/components/Calendar.tsx#L254) | A condition decides whether date-fns#parseISO runs |
| 9 | `DATEFNS-009` | [src/components/Calendar.tsx:255](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/components/Calendar.tsx#L255) | A condition decides whether date-fns#parseISO runs |
| 10 | `DATEFNS-009` | [src/ics.ts:29](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/ics.ts#L29) | Unresolved argument of date-fns#parseISO |
| 11 | `DATEFNS-009` | [src/ics.ts:31](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/ics.ts#L31) | Unresolved argument of date-fns#parseISO |
| 12 | `DATEFNS-009` | [src/store.ts:255](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/store.ts#L255) | A condition decides whether date-fns#parseISO runs |
| 13 | `DATEFNS-009` | [src/store.ts:321](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/store.ts#L321) | A condition decides whether date-fns#parseISO runs |
| 14 | `DATEFNS-009` | [src/store.ts:356](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/store.ts#L356) | Unresolved argument of date-fns#parseISO |
| 15 | `DATEFNS-009` | [src/store.ts:357](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/store.ts#L357) | Unresolved argument of date-fns#parseISO |
| 16 | `DATEFNS-009` | [src/store.ts:385](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/store.ts#L385) | Unresolved argument of date-fns#parseISO |
| 17 | `DATEFNS-009` | [src/store.ts:386](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/store.ts#L386) | Unresolved argument of date-fns#parseISO |
| 18 | `DATEFNS-009` | [src/store.ts:398](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/store.ts#L398) | Unresolved argument of date-fns#parseISO |
| 19 | `DATEFNS-009` | [src/store.ts:399](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/store.ts#L399) | Unresolved argument of date-fns#parseISO |
| 20 | `DATEFNS-010` | [src/components/Calendar.tsx:224](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/components/Calendar.tsx#L224) | A condition decides whether date-fns#addDays runs |
| 21 | `DATEFNS-010` | [src/components/Calendar.tsx:268](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/components/Calendar.tsx#L268) | A condition decides whether date-fns#addDays runs |
| 22 | `DATEFNS-010` | [src/store.ts:294](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/store.ts#L294) | A condition decides whether date-fns#addDays runs |
| 23 | `DATEFNS-010` | [src/store.ts:297](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/store.ts#L297) | A condition decides whether date-fns#addDays runs |
| 24 | `DATEFNS-012` | [src/components/Calendar.tsx:57](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/components/Calendar.tsx#L57) | Cannot verify date-fns#eachDayOfInterval start, end |
| 25 | `DATEFNS-012` | [src/store.ts:412](https://github.com/cassidoo/pocketcal/blob/7f49b50e102d559691277e8317847102e8f53ac8/src/store.ts#L412) | Cannot verify date-fns#eachDayOfInterval start, end |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `date-fns` | 4.1.0 | 0 | 5 | 25 | 0 |
| `react` | 19.1.0 | 0 | 25 | 0 | 0 |
| `@vitejs/plugin-react` | 4.4.0 | 0 | 0 | 0 | 6 |
| `zustand` | 5.0.3 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.1.0 | 0 | 1 | 0 | 0 |
| `vite` | 6.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **33** | **25** | **6** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 4 | 3 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 16 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 4 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 13 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.4.0 (rules cover 6.x), `vite` 6.3.5 (rules cover 8.x).
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@types/react`, `@types/react-dom`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `lz-string`, `nanoid`, `react-colorful`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cassidoo/pocketcal.git
cd pocketcal
git checkout 7f49b50e102d559691277e8317847102e8f53ac8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
