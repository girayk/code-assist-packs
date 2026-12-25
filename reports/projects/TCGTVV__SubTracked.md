# TCGTVV/SubTracked

The scan reported no problems. 48 of the 576 checks stayed open.

| | |
|---|---|
| Project | [TCGTVV/SubTracked](https://github.com/TCGTVV/SubTracked) |
| Commit | [`c42878b`](https://github.com/TCGTVV/SubTracked/tree/c42878b3bef931901e898700bfb20f1d1cf4e357) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 95 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 576 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 383 | The code follows the rule |
| Open | 48 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 145 | The rule does not concern this place or the installed version |
| **Total** | **576** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TCGTVV__SubTracked.csv](TCGTVV__SubTracked.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 26 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 22 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **48** | |

<details>
<summary>All 48 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/ArchivedSavingsSection.tsx:52](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/ArchivedSavingsSection.tsx#L52) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/components/BalanceForecastChart.tsx:172](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/BalanceForecastChart.tsx#L172) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/components/BalanceForecastChart.tsx:182](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/BalanceForecastChart.tsx#L182) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/components/BalanceForecastChart.tsx:183](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/BalanceForecastChart.tsx#L183) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [src/components/DateField.tsx:24](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/DateField.tsx#L24) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [src/components/OverviewSection.tsx:25](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/OverviewSection.tsx#L25) | A condition decides whether date-fns#format runs |
| 7 | `DATEFNS-008` | [src/components/OverviewSection.tsx:31](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/OverviewSection.tsx#L31) | A condition decides whether date-fns#format runs |
| 8 | `DATEFNS-008` | [src/components/OverviewSection.tsx:191](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/OverviewSection.tsx#L191) | A condition decides whether date-fns#format runs |
| 9 | `DATEFNS-008` | [src/components/SettingsDialog.tsx:166](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/SettingsDialog.tsx#L166) | Unresolved argument of date-fns#format |
| 10 | `DATEFNS-008` | [src/components/SettingsDialog.tsx:202](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/SettingsDialog.tsx#L202) | Unresolved argument of date-fns#format |
| 11 | `DATEFNS-008` | [src/components/SimulationSection.tsx:23](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/SimulationSection.tsx#L23) | A condition decides whether date-fns#format runs |
| 12 | `DATEFNS-008` | [src/components/StatusCard.tsx:126](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/StatusCard.tsx#L126) | A condition decides whether date-fns#format runs |
| 13 | `DATEFNS-008` | [src/components/StatusCard.tsx:132](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/StatusCard.tsx#L132) | A condition decides whether date-fns#format runs |
| 14 | `DATEFNS-008` | [src/components/StatusCard.tsx:139](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/StatusCard.tsx#L139) | A condition decides whether date-fns#format runs |
| 15 | `DATEFNS-008` | [src/components/UpcomingSection.tsx:48](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/UpcomingSection.tsx#L48) | A condition decides whether date-fns#format runs |
| 16 | `DATEFNS-008` | [src/components/UpcomingSection.tsx:77](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/UpcomingSection.tsx#L77) | A condition decides whether date-fns#format runs |
| 17 | `DATEFNS-008` | [src/components/YearlyLoadSection.tsx:69](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/YearlyLoadSection.tsx#L69) | A condition decides whether date-fns#format runs |
| 18 | `DATEFNS-008` | [src/components/YearlyLoadSection.tsx:99](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/YearlyLoadSection.tsx#L99) | Unresolved argument of date-fns#format |
| 19 | `DATEFNS-008` | [src/components/YearlyLoadSection.tsx:137](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/YearlyLoadSection.tsx#L137) | A condition decides whether date-fns#format runs |
| 20 | `DATEFNS-008` | [src/components/YearlyLoadSection.tsx:138](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/YearlyLoadSection.tsx#L138) | A condition decides whether date-fns#format runs |
| 21 | `DATEFNS-008` | [src/components/YearlyLoadSection.tsx:147](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/YearlyLoadSection.tsx#L147) | Unresolved argument of date-fns#format |
| 22 | `DATEFNS-008` | [src/lib/format.ts:137](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/lib/format.ts#L137) | A condition decides whether date-fns#format runs |
| 23 | `DATEFNS-008` | [src/lib/recurrence.ts:75](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/lib/recurrence.ts#L75) | Unresolved argument of date-fns#format |
| 24 | `DATEFNS-009` | [src/components/ArchivedSavingsSection.tsx:52](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/ArchivedSavingsSection.tsx#L52) | Unresolved argument of date-fns#parseISO |
| 25 | `DATEFNS-009` | [src/components/BalanceForecastChart.tsx:53](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/BalanceForecastChart.tsx#L53) | Unresolved argument of date-fns#parseISO |
| 26 | `DATEFNS-009` | [src/components/BalanceForecastChart.tsx:172](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/BalanceForecastChart.tsx#L172) | Unresolved argument of date-fns#parseISO |
| 27 | `DATEFNS-009` | [src/components/DateField.tsx:21](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/DateField.tsx#L21) | A condition decides whether date-fns#parseISO runs |
| 28 | `DATEFNS-009` | [src/components/OverviewSection.tsx:25](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/OverviewSection.tsx#L25) | A condition decides whether date-fns#parseISO runs |
| 29 | `DATEFNS-009` | [src/components/OverviewSection.tsx:31](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/OverviewSection.tsx#L31) | A condition decides whether date-fns#parseISO runs |
| 30 | `DATEFNS-009` | [src/components/OverviewSection.tsx:191](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/OverviewSection.tsx#L191) | A condition decides whether date-fns#parseISO runs |
| 31 | `DATEFNS-009` | [src/components/SettingsDialog.tsx:38](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/SettingsDialog.tsx#L38) | Unresolved argument of date-fns#parseISO |
| 32 | `DATEFNS-009` | [src/components/SettingsDialog.tsx:42](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/SettingsDialog.tsx#L42) | Unresolved argument of date-fns#parseISO |
| 33 | `DATEFNS-009` | [src/components/SimulationSection.tsx:23](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/SimulationSection.tsx#L23) | A condition decides whether date-fns#parseISO runs |
| 34 | `DATEFNS-009` | [src/components/StatusCard.tsx:126](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/StatusCard.tsx#L126) | A condition decides whether date-fns#parseISO runs |
| 35 | `DATEFNS-009` | [src/components/StatusCard.tsx:132](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/StatusCard.tsx#L132) | A condition decides whether date-fns#parseISO runs |
| 36 | `DATEFNS-009` | [src/components/StatusCard.tsx:139](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/StatusCard.tsx#L139) | A condition decides whether date-fns#parseISO runs |
| 37 | `DATEFNS-009` | [src/components/UpcomingSection.tsx:48](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/UpcomingSection.tsx#L48) | A condition decides whether date-fns#parseISO runs |
| 38 | `DATEFNS-009` | [src/components/UpcomingSection.tsx:77](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/UpcomingSection.tsx#L77) | A condition decides whether date-fns#parseISO runs |
| 39 | `DATEFNS-009` | [src/components/YearlyLoadSection.tsx:21](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/components/YearlyLoadSection.tsx#L21) | Unresolved argument of date-fns#parseISO |
| 40 | `DATEFNS-010` | [src/lib/bankdays.ts:51](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/lib/bankdays.ts#L51) | Unresolved argument of date-fns#addDays |
| 41 | `DATEFNS-010` | [src/lib/bankdays.ts:67](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/lib/bankdays.ts#L67) | Unresolved argument of date-fns#addDays |
| 42 | `DATEFNS-010` | [src/lib/cancellation.ts:18](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/lib/cancellation.ts#L18) | Unresolved argument of date-fns#addDays |
| 43 | `DATEFNS-010` | [src/lib/cancellation.ts:19](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/lib/cancellation.ts#L19) | Unresolved argument of date-fns#addDays |
| 44 | `DATEFNS-010` | [src/lib/cancellation.ts:47](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/lib/cancellation.ts#L47) | A condition decides whether date-fns#addDays runs |
| 45 | `DATEFNS-010` | [src/lib/coverage.ts:69](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/lib/coverage.ts#L69) | Unresolved argument of date-fns#addDays |
| 46 | `DATEFNS-010` | [src/lib/coverage.ts:69](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/lib/coverage.ts#L69) | Unresolved argument of date-fns#addDays |
| 47 | `DATEFNS-010` | [src/lib/coverage.ts:503](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/lib/coverage.ts#L503) | Unresolved argument of date-fns#addDays |
| 48 | `DATEFNS-010` | [src/lib/recurrence.ts:35](https://github.com/TCGTVV/SubTracked/blob/c42878b3bef931901e898700bfb20f1d1cf4e357/src/lib/recurrence.ts#L35) | A condition decides whether date-fns#addDays runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.2 | 0 | 336 | 0 | 74 |
| `date-fns` | 4.4.0 | 0 | 16 | 48 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 59 |
| `react` | 19.2.7 | 0 | 30 | 0 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 12 |
| `react-dom` | 19.2.7 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.1 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **383** | **48** | **145** |

<details>
<summary>Results by rule (27 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 12 | 23 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 16 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 4 | 9 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 8 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 18 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 58 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 16 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 58 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 16 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 58 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 16 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 81 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 33 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 58 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 16 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 7 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 22 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 26 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `vite` 7.3.5 (rules cover 8.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@fontsource/inter`, `@tailwindcss/vite`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-autostart`, `@tauri-apps/plugin-notification`, `@testing-library/jest-dom`, `@types/react`, `@types/react-dom`, `@wdio/cli`, `@wdio/local-runner`, `@wdio/mocha-framework`, `@wdio/spec-reporter`, `axe-core`, `class-variance-authority`, `clsx`, `jsdom`, `knip`, `lefthook`, `lucide-react`, `radix-ui`, `react-day-picker`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TCGTVV/SubTracked.git
cd SubTracked
git checkout c42878b3bef931901e898700bfb20f1d1cf4e357
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
