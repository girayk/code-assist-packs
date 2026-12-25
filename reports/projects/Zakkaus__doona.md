# Zakkaus/doona

The scan reported no problems. 70 of the 2,008 checks stayed open.

| | |
|---|---|
| Project | [Zakkaus/doona](https://github.com/Zakkaus/doona), "Static web UI for the daeuniverse native API." |
| Commit | [`ee015eb`](https://github.com/Zakkaus/doona/tree/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,258 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,008 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,924 | The code follows the rule |
| Open | 70 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **2,008** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Zakkaus__doona.csv](Zakkaus__doona.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 58 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| **Total** | **70** | |

<details>
<summary>All 70 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `OPENAPI-FETCH-005` | [src/api/client.ts:162](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/api/client.ts#L162) | Cannot verify openapi-fetch#default fetch |
| 2 | `OPENAPI-FETCH-005` | [src/api/client.ts:165](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/api/client.ts#L165) | Cannot verify openapi-fetch#default fetch |
| 3 | `OPENAPI-FETCH-006` | [src/api/client.ts:162](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/api/client.ts#L162) | Cannot verify openapi-fetch#default bodySerializer |
| 4 | `OPENAPI-FETCH-006` | [src/api/client.ts:165](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/api/client.ts#L165) | Cannot verify openapi-fetch#default bodySerializer |
| 5 | `OPENAPI-FETCH-007` | [src/api/client.ts:162](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/api/client.ts#L162) | Cannot verify openapi-fetch#default querySerializer |
| 6 | `OPENAPI-FETCH-007` | [src/api/client.ts:165](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/api/client.ts#L165) | Cannot verify openapi-fetch#default querySerializer |
| 7 | `OPENAPI-FETCH-008` | [src/api/client.ts:162](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/api/client.ts#L162) | Unresolved argument of openapi-fetch#default |
| 8 | `OPENAPI-FETCH-008` | [src/api/client.ts:165](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/api/client.ts#L165) | Unresolved argument of openapi-fetch#default |
| 9 | `REACT-001` | [src/ui/DaeCode.tsx:8](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/ui/DaeCode.tsx#L8) | A condition decides whether react#createElement runs |
| 10 | `REACT-005` | [apps/lite/src/i18n/index.tsx:12](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/i18n/index.tsx#L12) | Unresolved argument of react#useContext |
| 11 | `REACT-005` | [apps/lite/src/ui.tsx:52](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/ui.tsx#L52) | Unresolved argument of react#useContext |
| 12 | `REACT-005` | [src/features/nodes/NodeTable.tsx:67](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/features/nodes/NodeTable.tsx#L67) | Unresolved argument of react#useContext |
| 13 | `REACT-005` | [src/features/nodes/NodeTable.tsx:71](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/features/nodes/NodeTable.tsx#L71) | Unresolved argument of react#useContext |
| 14 | `REACT-005` | [src/shell/widgets/WidgetCard.tsx:78](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/WidgetCard.tsx#L78) | Unresolved argument of react#useContext |
| 15 | `REACT-005` | [src/shell/widgets/modules/nodes.tsx:43](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/modules/nodes.tsx#L43) | Unresolved argument of react#useContext |
| 16 | `REACT-005` | [src/shell/widgets/modules/nodes.tsx:116](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/modules/nodes.tsx#L116) | Unresolved argument of react#useContext |
| 17 | `REACT-005` | [src/shell/widgets/modules/nodes.tsx:180](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/modules/nodes.tsx#L180) | Unresolved argument of react#useContext |
| 18 | `REACT-005` | [src/shell/widgets/modules/runtime.tsx:242](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/modules/runtime.tsx#L242) | Unresolved argument of react#useContext |
| 19 | `REACT-005` | [src/shell/widgets/modules/runtime.tsx:658](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/modules/runtime.tsx#L658) | Unresolved argument of react#useContext |
| 20 | `REACT-005` | [src/shell/widgets/reads.ts:39](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/reads.ts#L39) | Unresolved argument of react#useContext |
| 21 | `REACT-005` | [src/shell/widgets/reads.ts:46](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/reads.ts#L46) | Unresolved argument of react#useContext |
| 22 | `REACT-005` | [src/ui/Button.tsx:109](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/ui/Button.tsx#L109) | Unresolved argument of react#useContext |
| 23 | `REACT-005` | [src/ui/Empty.tsx:31](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/ui/Empty.tsx#L31) | Unresolved argument of react#useContext |
| 24 | `REACT-005` | [src/ui/Table.tsx:153](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/ui/Table.tsx#L153) | Unresolved argument of react#useContext |
| 25 | `REACT-007` | [apps/lite/src/App.tsx:23](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/App.tsx#L23) | A condition decides whether react#lazy runs |
| 26 | `REACT-007` | [src/ui/preloadable.ts:21](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/ui/preloadable.ts#L21) | Unresolved argument of react#lazy |
| 27 | `REACT-009` | [apps/lite/src/App.tsx:145](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/App.tsx#L145) | A condition decides whether react#startTransition runs |
| 28 | `REACT-009` | [apps/lite/src/App.tsx:211](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/App.tsx#L211) | A condition decides whether react#startTransition runs |
| 29 | `REACT-009` | [apps/lite/src/App.tsx:223](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/App.tsx#L223) | A condition decides whether react#startTransition runs |
| 30 | `REACT-009` | [apps/lite/src/App.tsx:228](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/App.tsx#L228) | A condition decides whether react#startTransition runs |
| 31 | `REACT-009` | [apps/lite/src/Nodes.tsx:88](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/Nodes.tsx#L88) | A condition decides whether react#startTransition runs |
| 32 | `REACT-009` | [apps/lite/src/RuleList.tsx:336](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/RuleList.tsx#L336) | A condition decides whether react#startTransition runs |
| 33 | `REACT-009` | [apps/lite/src/state.ts:27](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/state.ts#L27) | A condition decides whether react#startTransition runs |
| 34 | `REACT-009` | [src/shell/route.ts:141](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/route.ts#L141) | A condition decides whether react#startTransition runs |
| 35 | `REACT-013` | [apps/lite/src/NodeProbes.tsx:25](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/NodeProbes.tsx#L25) | Unresolved argument of react#useSyncExternalStore |
| 36 | `REACT-013` | [src/features/shared/useCopyDiagnostics.ts:10](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/features/shared/useCopyDiagnostics.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 37 | `REACT-013` | [src/features/shared/useCopyDiagnostics.ts:12](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/features/shared/useCopyDiagnostics.ts#L12) | Unresolved argument of react#useSyncExternalStore |
| 38 | `REACT-013` | [src/shell/widgets/Widgets.tsx:41](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/Widgets.tsx#L41) | Unresolved argument of react#useSyncExternalStore |
| 39 | `REACT-013` | [src/shell/widgets/host.tsx:76](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/host.tsx#L76) | Unresolved argument of react#useSyncExternalStore |
| 40 | `REACT-013` | [src/store/action.ts:71](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/action.ts#L71) | Unresolved argument of react#useSyncExternalStore |
| 41 | `REACT-013` | [src/store/events.ts:208](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/events.ts#L208) | Unresolved argument of react#useSyncExternalStore |
| 42 | `REACT-013` | [src/store/logs.ts:31](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/logs.ts#L31) | Unresolved argument of react#useSyncExternalStore |
| 43 | `REACT-013` | [src/store/logs.ts:32](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/logs.ts#L32) | Unresolved argument of react#useSyncExternalStore |
| 44 | `REACT-013` | [src/store/logs.ts:57](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/logs.ts#L57) | Unresolved argument of react#useSyncExternalStore |
| 45 | `REACT-013` | [src/store/logs.ts:122](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/logs.ts#L122) | Unresolved argument of react#useSyncExternalStore |
| 46 | `REACT-013` | [src/store/pendingRules.ts:58](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/pendingRules.ts#L58) | Unresolved argument of react#useSyncExternalStore |
| 47 | `REACT-013` | [src/store/resource.ts:57](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/resource.ts#L57) | Unresolved argument of react#useSyncExternalStore |
| 48 | `REACT-013` | [src/store/resourceCore.ts:133](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/resourceCore.ts#L133) | Unresolved argument of react#useSyncExternalStore |
| 49 | `REACT-013` | [src/store/rings.ts:170](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/rings.ts#L170) | Unresolved argument of react#useSyncExternalStore |
| 50 | `REACT-013` | [src/store/sharedControl.ts:37](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/sharedControl.ts#L37) | Unresolved argument of react#useSyncExternalStore |
| 51 | `REACT-013` | [src/ui/charts/tip.tsx:120](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/ui/charts/tip.tsx#L120) | Unresolved argument of react#useSyncExternalStore |
| 52 | `REACT-014` | [apps/lite/src/NodeProbes.tsx:25](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/NodeProbes.tsx#L25) | Unresolved argument of react#useSyncExternalStore |
| 53 | `REACT-014` | [src/features/shared/useCopyDiagnostics.ts:10](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/features/shared/useCopyDiagnostics.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 54 | `REACT-014` | [src/features/shared/useCopyDiagnostics.ts:12](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/features/shared/useCopyDiagnostics.ts#L12) | Unresolved argument of react#useSyncExternalStore |
| 55 | `REACT-014` | [src/shell/widgets/Widgets.tsx:41](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/Widgets.tsx#L41) | Unresolved argument of react#useSyncExternalStore |
| 56 | `REACT-014` | [src/shell/widgets/host.tsx:76](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/host.tsx#L76) | Unresolved argument of react#useSyncExternalStore |
| 57 | `REACT-014` | [src/store/action.ts:71](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/action.ts#L71) | Unresolved argument of react#useSyncExternalStore |
| 58 | `REACT-014` | [src/store/events.ts:208](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/events.ts#L208) | Unresolved argument of react#useSyncExternalStore |
| 59 | `REACT-014` | [src/store/logs.ts:31](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/logs.ts#L31) | Unresolved argument of react#useSyncExternalStore |
| 60 | `REACT-014` | [src/store/logs.ts:32](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/logs.ts#L32) | Unresolved argument of react#useSyncExternalStore |
| 61 | `REACT-014` | [src/store/logs.ts:57](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/logs.ts#L57) | Unresolved argument of react#useSyncExternalStore |
| 62 | `REACT-014` | [src/store/logs.ts:122](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/logs.ts#L122) | Unresolved argument of react#useSyncExternalStore |
| 63 | `REACT-014` | [src/store/pendingRules.ts:58](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/pendingRules.ts#L58) | Unresolved argument of react#useSyncExternalStore |
| 64 | `REACT-014` | [src/store/resource.ts:57](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/store/resource.ts#L57) | Unresolved argument of react#useSyncExternalStore |
| 65 | `REACT-014` | [src/ui/charts/tip.tsx:120](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/ui/charts/tip.tsx#L120) | Unresolved argument of react#useSyncExternalStore |
| 66 | `REACT-017` | [src/shell/widgets/Editors.tsx:260](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/Editors.tsx#L260) | Unresolved argument of react#useMemo |
| 67 | `REACT-018` | [src/shell/widgets/Editors.tsx:260](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/shell/widgets/Editors.tsx#L260) | Unresolved argument of react#useMemo |
| 68 | `REACT-020` | [apps/lite/src/ui/CollectionToolbar.tsx:24](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/apps/lite/src/ui/CollectionToolbar.tsx#L24) | Unresolved argument of react#Children.map |
| 69 | `REACT-DOM-003` | [src/ui/PageActions.tsx:7](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/ui/PageActions.tsx#L7) | A condition decides whether react-dom#createPortal runs |
| 70 | `REACT-DOM-003` | [src/ui/charts/tip.tsx:204](https://github.com/Zakkaus/doona/blob/ee015eb575c9235c3e476c04a8a3c2c1f3bb981d/src/ui/charts/tip.tsx#L204) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0 | 0 | 1,391 | 60 | 0 |
| `vitest` | 5.1.2 | 0 | 464 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 66 | 8 | 0 |
| `@vitejs/plugin-react` | 4.7.0, 5.2.0 | 0 | 0 | 0 | 13 |
| `react-dom` | 19.3.0 | 0 | 3 | 2 | 0 |
| `vite` | 6.4.6, 8.4.5 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **1,924** | **70** | **14** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 64 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 2 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 2 | 0 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 2 | 0 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 0 | 2 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 2 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 13 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 16 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 57 | 15 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 4 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 30 | 2 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 11 | 8 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 12 | 17 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 15 | 14 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 257 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 267 | 1 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 691 | 1 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 1 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 14 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 2 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 65 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 96 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 33 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 170 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 99 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0, 5.2.0 (rules cover 6.x), `vite` 6.4.6 (rules cover 8.x).
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astryxdesign/build`, `@astryxdesign/cli`, `@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@axe-core/playwright`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/language`, `@codemirror/lint`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@fontsource-variable/figtree`, `@fontsource-variable/noto-sans-sc`, `@fontsource-variable/noto-sans-tc`, `@lezer/highlight`, `@playwright/test`, `@react-aria/optimize-locales-plugin`, `@stylexjs/stylex`, `@stylexjs/unplugin`, `@types/d3-shape`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `ajv`, `ajv-formats`, `d3-shape`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import-x`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react-hooks`, `globals`, `lightningcss`, `openapi-typescript`, `prettier`, `qrcode.react`, `react-aria`, `react-aria-components`, `stylelint`, `terser`, `typescript`, `typescript-eslint`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Zakkaus/doona.git
cd doona
git checkout ee015eb575c9235c3e476c04a8a3c2c1f3bb981d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
