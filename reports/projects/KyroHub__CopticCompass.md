# KyroHub/CopticCompass

The scan reported no problems. 266 of the 4,802 checks stayed open.

| | |
|---|---|
| Project | [KyroHub/CopticCompass](https://github.com/KyroHub/CopticCompass), "Coptic Compass: a digital Coptology platform with dictionary, grammar, publications, and learning tools." |
| Commit | [`fa9443f`](https://github.com/KyroHub/CopticCompass/tree/fa9443f54fb97731b1e2f35766a8151dff9e3c45) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 776 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,802 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,020 | The code follows the rule |
| Open | 266 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3,516 | The rule does not concern this place or the installed version |
| **Total** | **4,802** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [KyroHub__CopticCompass.csv.gz](KyroHub__CopticCompass.csv.gz).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 86 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 45 | Another function builds it. |
| The call cannot be followed | 45 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 44 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 40 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **266** | |

<details>
<summary>All 266 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/actions/dictionaryEntryActions.ts:332](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/actions/dictionaryEntryActions.ts#L332) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [src/components/NavbarAuthControl.tsx:37](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/NavbarAuthControl.tsx#L37) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [src/features/analytics/components/AnalyticsChartsSection.tsx:29](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/analytics/components/AnalyticsChartsSection.tsx#L29) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [src/features/analytics/components/AnalyticsPieChartCard.tsx:31](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/analytics/components/AnalyticsPieChartCard.tsx#L31) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/features/analytics/lib/useAnalyticsThemeColors.ts:47](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/analytics/lib/useAnalyticsThemeColors.ts#L47) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/features/dictionary/components/EntryActionBarPanel.tsx:35](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/components/EntryActionBarPanel.tsx#L35) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [src/features/dictionary/components/EntryReportPanel.tsx:35](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/components/EntryReportPanel.tsx#L35) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [src/features/dictionary/components/EntrySharePanel.tsx:27](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/components/EntrySharePanel.tsx#L27) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [src/features/dictionary/lib/entryActionBar.ts:115](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L115) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [src/features/dictionary/lib/entryActionBar.ts:126](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L126) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [src/features/dictionary/lib/entryActionBar.ts:136](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L136) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [src/features/dictionary/lib/entryActionBar.ts:143](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L143) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [src/features/dictionary/lib/entryActionBar.ts:159](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L159) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [src/features/dictionary/lib/entryActionBar.ts:279](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L279) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [src/features/dictionary/lib/entryActionBar.ts:332](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L332) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [src/features/dictionary/lib/entryActionBar.ts:369](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L369) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [src/features/dictionary/lib/entryActionBar.ts:383](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L383) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [src/features/dictionary/lib/entryShare.ts:37](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryShare.ts#L37) | Conditional module reachability |
| 19 | `NEXT-ACTION-001` | [src/features/dictionary/lib/entryShare.ts:63](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryShare.ts#L63) | Conditional module reachability |
| 20 | `NEXT-ACTION-001` | [src/features/dictionary/lib/entryShare.ts:103](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryShare.ts#L103) | Conditional module reachability |
| 21 | `NEXT-ACTION-001` | [src/features/dictionary/lib/useEntryActionBarState.ts:16](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/useEntryActionBarState.ts#L16) | Conditional module reachability |
| 22 | `NEXT-ACTION-001` | [src/features/dictionary/lib/useEntryFavorite.ts:24](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/useEntryFavorite.ts#L24) | Conditional module reachability |
| 23 | `NEXT-ACTION-001` | [src/features/dictionary/lib/useEntryShareActions.ts:25](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/useEntryShareActions.ts#L25) | Conditional module reachability |
| 24 | `NEXT-ACTION-001` | [src/features/shenute/components/FloatingShenuteComposer.tsx:80](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenuteComposer.tsx#L80) | Conditional module reachability |
| 25 | `NEXT-ACTION-001` | [src/features/shenute/components/FloatingShenuteHeader.tsx:30](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenuteHeader.tsx#L30) | Conditional module reachability |
| 26 | `NEXT-ACTION-001` | [src/features/shenute/components/FloatingShenuteMessages.tsx:72](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenuteMessages.tsx#L72) | Conditional module reachability |
| 27 | `NEXT-ACTION-001` | [src/features/shenute/components/FloatingShenutePanel.tsx:233](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenutePanel.tsx#L233) | Conditional module reachability |
| 28 | `NEXT-ACTION-001` | [src/features/shenute/components/FloatingShenuteProviderControls.tsx:27](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenuteProviderControls.tsx#L27) | Conditional module reachability |
| 29 | `NEXT-ACTION-001` | [src/features/shenute/components/FloatingShenuteWindow.tsx:12](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenuteWindow.tsx#L12) | Conditional module reachability |
| 30 | `NEXT-ACTION-001` | [src/features/shenute/components/floatingShenuteContext.ts:77](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/floatingShenuteContext.ts#L77) | Conditional module reachability |
| 31 | `NEXT-ACTION-001` | [src/features/shenute/components/floatingShenuteContext.ts:101](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/floatingShenuteContext.ts#L101) | Conditional module reachability |
| 32 | `NEXT-ACTION-001` | [src/features/shenute/components/floatingShenuteContext.ts:136](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/floatingShenuteContext.ts#L136) | Conditional module reachability |
| 33 | `NEXT-ACTION-001` | [src/features/shenute/components/floatingShenuteContext.ts:156](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/floatingShenuteContext.ts#L156) | Conditional module reachability |
| 34 | `NEXT-ACTION-001` | [src/features/shenute/components/floatingShenuteContext.ts:211](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/floatingShenuteContext.ts#L211) | Conditional module reachability |
| 35 | `NEXT-ACTION-001` | [src/features/shenute/components/floatingShenuteContext.ts:231](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/floatingShenuteContext.ts#L231) | Conditional module reachability |
| 36 | `NEXT-ACTION-001` | [src/features/shenute/components/useFloatingShenuteChatHistoryDownload.ts:68](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenuteChatHistoryDownload.ts#L68) | Conditional module reachability |
| 37 | `NEXT-ACTION-001` | [src/features/shenute/components/useFloatingShenuteComposerSubmit.ts:71](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenuteComposerSubmit.ts#L71) | Conditional module reachability |
| 38 | `NEXT-ACTION-001` | [src/features/shenute/components/useFloatingShenuteComposerSubmit.ts:182](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenuteComposerSubmit.ts#L182) | Conditional module reachability |
| 39 | `NEXT-ACTION-001` | [src/features/shenute/components/useFloatingShenutePanelChrome.ts:114](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenutePanelChrome.ts#L114) | Conditional module reachability |
| 40 | `NEXT-ACTION-001` | [src/features/shenute/components/useFloatingShenutePanelChrome.ts:131](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenutePanelChrome.ts#L131) | Conditional module reachability |
| 41 | `NEXT-ACTION-001` | [src/features/shenute/components/useFloatingShenutePanelChrome.ts:177](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenutePanelChrome.ts#L177) | Conditional module reachability |
| 42 | `NEXT-ACTION-001` | [src/features/shenute/components/useFloatingShenutePanelChrome.ts:198](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenutePanelChrome.ts#L198) | Conditional module reachability |
| 43 | `NEXT-ACTION-001` | [src/features/shenute/components/useFloatingShenutePanelState.ts:10](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenutePanelState.ts#L10) | Conditional module reachability |
| 44 | `NEXT-CACHE-001` | [src/actions/dictionaryEntryActions.ts:332](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/actions/dictionaryEntryActions.ts#L332) | Conditional module reachability |
| 45 | `NEXT-CACHE-001` | [src/components/NavbarAuthControl.tsx:37](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/NavbarAuthControl.tsx#L37) | Conditional module reachability |
| 46 | `NEXT-CACHE-001` | [src/features/analytics/components/AnalyticsChartsSection.tsx:29](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/analytics/components/AnalyticsChartsSection.tsx#L29) | Conditional module reachability |
| 47 | `NEXT-CACHE-001` | [src/features/analytics/components/AnalyticsPieChartCard.tsx:31](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/analytics/components/AnalyticsPieChartCard.tsx#L31) | Conditional module reachability |
| 48 | `NEXT-CACHE-001` | [src/features/analytics/lib/useAnalyticsThemeColors.ts:47](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/analytics/lib/useAnalyticsThemeColors.ts#L47) | Conditional module reachability |
| 49 | `NEXT-CACHE-001` | [src/features/dictionary/components/EntryActionBarPanel.tsx:35](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/components/EntryActionBarPanel.tsx#L35) | Conditional module reachability |
| 50 | `NEXT-CACHE-001` | [src/features/dictionary/components/EntryReportPanel.tsx:35](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/components/EntryReportPanel.tsx#L35) | Conditional module reachability |
| 51 | `NEXT-CACHE-001` | [src/features/dictionary/components/EntrySharePanel.tsx:27](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/components/EntrySharePanel.tsx#L27) | Conditional module reachability |
| 52 | `NEXT-CACHE-001` | [src/features/dictionary/lib/entryActionBar.ts:115](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L115) | Conditional module reachability |
| 53 | `NEXT-CACHE-001` | [src/features/dictionary/lib/entryActionBar.ts:126](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L126) | Conditional module reachability |
| 54 | `NEXT-CACHE-001` | [src/features/dictionary/lib/entryActionBar.ts:136](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L136) | Conditional module reachability |
| 55 | `NEXT-CACHE-001` | [src/features/dictionary/lib/entryActionBar.ts:143](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L143) | Conditional module reachability |
| 56 | `NEXT-CACHE-001` | [src/features/dictionary/lib/entryActionBar.ts:159](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L159) | Conditional module reachability |
| 57 | `NEXT-CACHE-001` | [src/features/dictionary/lib/entryActionBar.ts:279](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L279) | Conditional module reachability |
| 58 | `NEXT-CACHE-001` | [src/features/dictionary/lib/entryActionBar.ts:332](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L332) | Conditional module reachability |
| 59 | `NEXT-CACHE-001` | [src/features/dictionary/lib/entryActionBar.ts:369](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L369) | Conditional module reachability |
| 60 | `NEXT-CACHE-001` | [src/features/dictionary/lib/entryActionBar.ts:383](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryActionBar.ts#L383) | Conditional module reachability |
| 61 | `NEXT-CACHE-001` | [src/features/dictionary/lib/entryShare.ts:37](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryShare.ts#L37) | Conditional module reachability |
| 62 | `NEXT-CACHE-001` | [src/features/dictionary/lib/entryShare.ts:63](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryShare.ts#L63) | Conditional module reachability |
| 63 | `NEXT-CACHE-001` | [src/features/dictionary/lib/entryShare.ts:103](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/entryShare.ts#L103) | Conditional module reachability |
| 64 | `NEXT-CACHE-001` | [src/features/dictionary/lib/useEntryActionBarState.ts:16](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/useEntryActionBarState.ts#L16) | Conditional module reachability |
| 65 | `NEXT-CACHE-001` | [src/features/dictionary/lib/useEntryFavorite.ts:24](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/useEntryFavorite.ts#L24) | Conditional module reachability |
| 66 | `NEXT-CACHE-001` | [src/features/dictionary/lib/useEntryShareActions.ts:25](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/lib/useEntryShareActions.ts#L25) | Conditional module reachability |
| 67 | `NEXT-CACHE-001` | [src/features/shenute/components/FloatingShenuteComposer.tsx:80](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenuteComposer.tsx#L80) | Conditional module reachability |
| 68 | `NEXT-CACHE-001` | [src/features/shenute/components/FloatingShenuteHeader.tsx:30](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenuteHeader.tsx#L30) | Conditional module reachability |
| 69 | `NEXT-CACHE-001` | [src/features/shenute/components/FloatingShenuteMessages.tsx:72](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenuteMessages.tsx#L72) | Conditional module reachability |
| 70 | `NEXT-CACHE-001` | [src/features/shenute/components/FloatingShenutePanel.tsx:233](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenutePanel.tsx#L233) | Conditional module reachability |
| 71 | `NEXT-CACHE-001` | [src/features/shenute/components/FloatingShenuteProviderControls.tsx:27](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenuteProviderControls.tsx#L27) | Conditional module reachability |
| 72 | `NEXT-CACHE-001` | [src/features/shenute/components/FloatingShenuteWindow.tsx:12](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenuteWindow.tsx#L12) | Conditional module reachability |
| 73 | `NEXT-CACHE-001` | [src/features/shenute/components/floatingShenuteContext.ts:77](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/floatingShenuteContext.ts#L77) | Conditional module reachability |
| 74 | `NEXT-CACHE-001` | [src/features/shenute/components/floatingShenuteContext.ts:101](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/floatingShenuteContext.ts#L101) | Conditional module reachability |
| 75 | `NEXT-CACHE-001` | [src/features/shenute/components/floatingShenuteContext.ts:136](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/floatingShenuteContext.ts#L136) | Conditional module reachability |
| 76 | `NEXT-CACHE-001` | [src/features/shenute/components/floatingShenuteContext.ts:156](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/floatingShenuteContext.ts#L156) | Conditional module reachability |
| 77 | `NEXT-CACHE-001` | [src/features/shenute/components/floatingShenuteContext.ts:211](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/floatingShenuteContext.ts#L211) | Conditional module reachability |
| 78 | `NEXT-CACHE-001` | [src/features/shenute/components/floatingShenuteContext.ts:231](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/floatingShenuteContext.ts#L231) | Conditional module reachability |
| 79 | `NEXT-CACHE-001` | [src/features/shenute/components/useFloatingShenuteChatHistoryDownload.ts:68](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenuteChatHistoryDownload.ts#L68) | Conditional module reachability |
| 80 | `NEXT-CACHE-001` | [src/features/shenute/components/useFloatingShenuteComposerSubmit.ts:71](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenuteComposerSubmit.ts#L71) | Conditional module reachability |
| 81 | `NEXT-CACHE-001` | [src/features/shenute/components/useFloatingShenuteComposerSubmit.ts:182](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenuteComposerSubmit.ts#L182) | Conditional module reachability |
| 82 | `NEXT-CACHE-001` | [src/features/shenute/components/useFloatingShenutePanelChrome.ts:114](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenutePanelChrome.ts#L114) | Conditional module reachability |
| 83 | `NEXT-CACHE-001` | [src/features/shenute/components/useFloatingShenutePanelChrome.ts:131](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenutePanelChrome.ts#L131) | Conditional module reachability |
| 84 | `NEXT-CACHE-001` | [src/features/shenute/components/useFloatingShenutePanelChrome.ts:177](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenutePanelChrome.ts#L177) | Conditional module reachability |
| 85 | `NEXT-CACHE-001` | [src/features/shenute/components/useFloatingShenutePanelChrome.ts:198](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenutePanelChrome.ts#L198) | Conditional module reachability |
| 86 | `NEXT-CACHE-001` | [src/features/shenute/components/useFloatingShenutePanelState.ts:10](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/useFloatingShenutePanelState.ts#L10) | Conditional module reachability |
| 87 | `NEXT-FETCH-001` | [src/app/(app)/admin/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28app%29/admin/page.tsx#L1) | Unresolved nested view calls |
| 88 | `NEXT-FETCH-001` | [src/app/(app)/forgot-password/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28app%29/forgot-password/page.tsx#L1) | Unresolved nested view calls |
| 89 | `NEXT-FETCH-001` | [src/app/(app)/ocr/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28app%29/ocr/page.tsx#L1) | Unresolved nested view calls |
| 90 | `NEXT-FETCH-001` | [src/app/(app)/update-password/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28app%29/update-password/page.tsx#L1) | Unresolved nested view calls |
| 91 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/admin/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/admin/page.tsx#L1) | Unresolved nested view calls |
| 92 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/analytics/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/analytics/page.tsx#L1) | Unresolved nested view calls |
| 93 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/communications/confirm/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/communications/confirm/page.tsx#L1) | Unresolved nested view calls |
| 94 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/communications/preferences/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/communications/preferences/page.tsx#L1) | Unresolved nested view calls |
| 95 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/cookies/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/cookies/page.tsx#L1) | Unresolved nested view calls |
| 96 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/developers/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/developers/page.tsx#L1) | Unresolved nested view calls |
| 97 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/dictionary/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/dictionary/page.tsx#L1) | Unresolved nested view calls |
| 98 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/entry/\[id\]/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/entry/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 99 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/faq/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/faq/page.tsx#L1) | Unresolved nested view calls |
| 100 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/grammar/\[slug\]/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/grammar/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 101 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/grammar/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/grammar/page.tsx#L1) | Unresolved nested view calls |
| 102 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/page.tsx#L1) | Unresolved nested view calls |
| 103 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/practice/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/practice/page.tsx#L1) | Unresolved nested view calls |
| 104 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/privacy/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/privacy/page.tsx#L1) | Unresolved nested view calls |
| 105 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/publications/\[id\]/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/publications/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 106 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/publications/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/publications/page.tsx#L1) | Unresolved nested view calls |
| 107 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/team/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/team/page.tsx#L1) | Unresolved nested view calls |
| 108 | `NEXT-FETCH-001` | [src/app/(site)/\[locale\]/terms/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/terms/page.tsx#L1) | Unresolved nested view calls |
| 109 | `NEXT-HANDLER-001` | [src/app/api/admin/rag/ingest-json-sources/route.ts:7](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/admin/rag/ingest-json-sources/route.ts#L7) | Unresolved result for POST |
| 110 | `NEXT-HANDLER-001` | [src/app/api/admin/rag/ingest/route.ts:7](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/admin/rag/ingest/route.ts#L7) | Unresolved result for POST |
| 111 | `NEXT-HANDLER-001` | [src/app/api/admin/rag/logs/route.ts:6](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/admin/rag/logs/route.ts#L6) | Unresolved result for GET |
| 112 | `NEXT-HANDLER-001` | [src/app/api/admin/rag/status/route.ts:6](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/admin/rag/status/route.ts#L6) | Unresolved result for GET |
| 113 | `NEXT-HANDLER-001` | [src/app/api/ocr/route.ts:49](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/ocr/route.ts#L49) | Unresolved result flow for POST |
| 114 | `NEXT-HANDLER-001` | [src/app/api/og/route.tsx:157](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/og/route.tsx#L157) | Unresolved result flow for GET |
| 115 | `NEXT-HANDLER-001` | [src/app/api/openapi.json/route.ts:14](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/openapi.json/route.ts#L14) | Unresolved result for GET |
| 116 | `NEXT-HANDLER-001` | [src/app/api/openapi.json/route.ts:22](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/openapi.json/route.ts#L22) | Unresolved result for OPTIONS |
| 117 | `NEXT-HANDLER-001` | [src/app/api/resend/webhook/route.ts:6](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/resend/webhook/route.ts#L6) | Unresolved result for POST |
| 118 | `NEXT-HANDLER-001` | [src/app/api/shenute/feedback/route.ts:6](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/shenute/feedback/route.ts#L6) | Unresolved result for POST |
| 119 | `NEXT-HANDLER-001` | [src/app/api/shenute/history/route.ts:8](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/shenute/history/route.ts#L8) | Unresolved result for GET |
| 120 | `NEXT-HANDLER-001` | [src/app/api/shenute/history/route.ts:12](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/shenute/history/route.ts#L12) | Unresolved result for POST |
| 121 | `NEXT-HANDLER-001` | [src/app/api/shenute/history/route.ts:16](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/shenute/history/route.ts#L16) | Unresolved result for DELETE |
| 122 | `NEXT-HANDLER-001` | [src/app/api/shenute/route.ts:11](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/shenute/route.ts#L11) | Unresolved result for POST |
| 123 | `NEXT-HANDLER-001` | [src/app/api/v1/analytics/drilldown/route.ts:34](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/analytics/drilldown/route.ts#L34) | Unresolved result flow for GET |
| 124 | `NEXT-HANDLER-001` | [src/app/api/v1/analytics/drilldown/route.ts:167](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/analytics/drilldown/route.ts#L167) | Unresolved result for OPTIONS |
| 125 | `NEXT-HANDLER-001` | [src/app/api/v1/dictionary/search-index/route.ts:14](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/dictionary/search-index/route.ts#L14) | Unresolved result for GET |
| 126 | `NEXT-HANDLER-001` | [src/app/api/v1/dictionary/search-index/route.ts:21](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/dictionary/search-index/route.ts#L21) | Unresolved result for OPTIONS |
| 127 | `NEXT-HANDLER-001` | [src/app/api/v1/dictionary/search/route.ts:23](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/dictionary/search/route.ts#L23) | Unresolved result flow for GET |
| 128 | `NEXT-HANDLER-001` | [src/app/api/v1/dictionary/search/route.ts:141](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/dictionary/search/route.ts#L141) | Unresolved result for OPTIONS |
| 129 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/concepts/\[id\]/route.ts:19](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/concepts/%5Bid%5D/route.ts#L19) | Unresolved result flow for GET |
| 130 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/concepts/\[id\]/route.ts:39](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/concepts/%5Bid%5D/route.ts#L39) | Unresolved result for OPTIONS |
| 131 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/concepts/route.ts:18](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/concepts/route.ts#L18) | Unresolved result flow for GET |
| 132 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/concepts/route.ts:38](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/concepts/route.ts#L38) | Unresolved result for OPTIONS |
| 133 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/examples/route.ts:18](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/examples/route.ts#L18) | Unresolved result flow for GET |
| 134 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/examples/route.ts:38](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/examples/route.ts#L38) | Unresolved result for OPTIONS |
| 135 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/exercises/route.ts:18](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/exercises/route.ts#L18) | Unresolved result flow for GET |
| 136 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/exercises/route.ts:38](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/exercises/route.ts#L38) | Unresolved result for OPTIONS |
| 137 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/footnotes/route.ts:18](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/footnotes/route.ts#L18) | Unresolved result flow for GET |
| 138 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/footnotes/route.ts:38](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/footnotes/route.ts#L38) | Unresolved result for OPTIONS |
| 139 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/lessons/\[slug\]/route.ts:19](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/lessons/%5Bslug%5D/route.ts#L19) | Unresolved result flow for GET |
| 140 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/lessons/\[slug\]/route.ts:39](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/lessons/%5Bslug%5D/route.ts#L39) | Unresolved result for OPTIONS |
| 141 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/lessons/route.ts:18](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/lessons/route.ts#L18) | Unresolved result flow for GET |
| 142 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/lessons/route.ts:41](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/lessons/route.ts#L41) | Unresolved result for OPTIONS |
| 143 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/manifest/route.ts:14](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/manifest/route.ts#L14) | Unresolved result for GET |
| 144 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/manifest/route.ts:22](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/manifest/route.ts#L22) | Unresolved result for OPTIONS |
| 145 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/route.ts:13](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/route.ts#L13) | Unresolved result for GET |
| 146 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/route.ts:20](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/route.ts#L20) | Unresolved result for OPTIONS |
| 147 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/sources/\[id\]/route.ts:19](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/sources/%5Bid%5D/route.ts#L19) | Unresolved result flow for GET |
| 148 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/sources/\[id\]/route.ts:39](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/sources/%5Bid%5D/route.ts#L39) | Unresolved result for OPTIONS |
| 149 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/sources/route.ts:18](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/sources/route.ts#L18) | Unresolved result flow for GET |
| 150 | `NEXT-HANDLER-001` | [src/app/api/v1/grammar/sources/route.ts:38](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/sources/route.ts#L38) | Unresolved result for OPTIONS |
| 151 | `NEXT-HANDLER-001` | [src/app/auth/callback/route.ts:11](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/auth/callback/route.ts#L11) | Unresolved result flow for GET |
| 152 | `NEXT-HANDLER-001` | [src/app/sitemaps/\[id\]/route.ts:13](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/sitemaps/%5Bid%5D/route.ts#L13) | Unresolved result flow for GET |
| 153 | `NEXT-HEADER-001` | [next.config.ts:23](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/next.config.ts#L23) | Unresolved collection headers |
| 154 | `NEXT-HEADER-001` | [next.config.ts:27](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/next.config.ts#L27) | Unresolved collection headers |
| 155 | `NEXT-HEADER-001` | [next.config.ts:31](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/next.config.ts#L31) | Unresolved collection headers |
| 156 | `NEXT-IMAGE-001` | [src/features/dashboard/components/DashboardWelcomePanel.tsx:43](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dashboard/components/DashboardWelcomePanel.tsx#L43) | Cannot verify next/image#default width, height |
| 157 | `NEXT-IMAGE-001` | [src/features/profile/components/ProfileForm.tsx:154](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/profile/components/ProfileForm.tsx#L154) | Cannot verify next/image#default width, height |
| 158 | `NEXT-IMAGE-001` | [src/features/shenute/components/FloatingShenuteComposer.tsx:193](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/FloatingShenuteComposer.tsx#L193) | Cannot verify next/image#default width, height |
| 159 | `NEXT-IMAGE-001` | [src/features/shenute/components/ShenuteAttachmentPanel.tsx:79](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/components/ShenuteAttachmentPanel.tsx#L79) | Cannot verify next/image#default width, height |
| 160 | `NEXT-IMAGE-001` | [src/features/team/components/TeamPageClient.tsx:348](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/team/components/TeamPageClient.tsx#L348) | Cannot verify next/image#default width, height |
| 161 | `NEXT-ISR-001` | [src/app/api/admin/rag/ingest-json-sources/route.ts:6](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/admin/rag/ingest-json-sources/route.ts#L6) | Unsupported invocation path |
| 162 | `NEXT-ISR-001` | [src/app/api/admin/rag/ingest/route.ts:6](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/admin/rag/ingest/route.ts#L6) | Unresolved invocation target |
| 163 | `NEXT-ISR-001` | [src/app/api/admin/rag/logs/route.ts:5](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/admin/rag/logs/route.ts#L5) | Unsupported invocation path |
| 164 | `NEXT-ISR-001` | [src/app/api/admin/rag/status/route.ts:5](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/admin/rag/status/route.ts#L5) | Unsupported invocation path |
| 165 | `NEXT-ISR-001` | [src/app/api/ocr/route.ts:49](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/ocr/route.ts#L49) | Unsupported invocation path |
| 166 | `NEXT-ISR-001` | [src/app/api/og/route.tsx:157](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/og/route.tsx#L157) | Unresolved invocation target |
| 167 | `NEXT-ISR-001` | [src/app/api/openapi.json/route.ts:13](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/openapi.json/route.ts#L13) | Unsupported invocation expression |
| 168 | `NEXT-ISR-001` | [src/app/api/openapi.json/route.ts:21](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/openapi.json/route.ts#L21) | Unresolved invocation target |
| 169 | `NEXT-ISR-001` | [src/app/api/resend/webhook/route.ts:5](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/resend/webhook/route.ts#L5) | Unsupported invocation path |
| 170 | `NEXT-ISR-001` | [src/app/api/shenute/feedback/route.ts:5](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/shenute/feedback/route.ts#L5) | Unsupported invocation path |
| 171 | `NEXT-ISR-001` | [src/app/api/shenute/history/route.ts:7](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/shenute/history/route.ts#L7) | Unsupported invocation path |
| 172 | `NEXT-ISR-001` | [src/app/api/shenute/history/route.ts:11](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/shenute/history/route.ts#L11) | Unsupported invocation path |
| 173 | `NEXT-ISR-001` | [src/app/api/shenute/history/route.ts:15](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/shenute/history/route.ts#L15) | Unsupported invocation path |
| 174 | `NEXT-ISR-001` | [src/app/api/shenute/route.ts:10](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/shenute/route.ts#L10) | Unsupported invocation path |
| 175 | `NEXT-ISR-001` | [src/app/api/v1/analytics/drilldown/route.ts:34](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/analytics/drilldown/route.ts#L34) | Unsupported invocation expression |
| 176 | `NEXT-ISR-001` | [src/app/api/v1/analytics/drilldown/route.ts:166](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/analytics/drilldown/route.ts#L166) | Unresolved invocation target |
| 177 | `NEXT-ISR-001` | [src/app/api/v1/dictionary/search-index/route.ts:13](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/dictionary/search-index/route.ts#L13) | Unsupported invocation expression |
| 178 | `NEXT-ISR-001` | [src/app/api/v1/dictionary/search-index/route.ts:20](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/dictionary/search-index/route.ts#L20) | Unresolved invocation target |
| 179 | `NEXT-ISR-001` | [src/app/api/v1/dictionary/search/route.ts:23](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/dictionary/search/route.ts#L23) | Unsupported invocation expression |
| 180 | `NEXT-ISR-001` | [src/app/api/v1/dictionary/search/route.ts:140](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/dictionary/search/route.ts#L140) | Unresolved invocation target |
| 181 | `NEXT-ISR-001` | [src/app/api/v1/grammar/concepts/\[id\]/route.ts:19](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/concepts/%5Bid%5D/route.ts#L19) | Unresolved invocation target |
| 182 | `NEXT-ISR-001` | [src/app/api/v1/grammar/concepts/\[id\]/route.ts:38](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/concepts/%5Bid%5D/route.ts#L38) | Unresolved invocation target |
| 183 | `NEXT-ISR-001` | [src/app/api/v1/grammar/concepts/route.ts:18](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/concepts/route.ts#L18) | Unresolved invocation target |
| 184 | `NEXT-ISR-001` | [src/app/api/v1/grammar/concepts/route.ts:37](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/concepts/route.ts#L37) | Unresolved invocation target |
| 185 | `NEXT-ISR-001` | [src/app/api/v1/grammar/examples/route.ts:18](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/examples/route.ts#L18) | Unresolved invocation target |
| 186 | `NEXT-ISR-001` | [src/app/api/v1/grammar/examples/route.ts:37](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/examples/route.ts#L37) | Unresolved invocation target |
| 187 | `NEXT-ISR-001` | [src/app/api/v1/grammar/exercises/route.ts:18](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/exercises/route.ts#L18) | Unresolved invocation target |
| 188 | `NEXT-ISR-001` | [src/app/api/v1/grammar/exercises/route.ts:37](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/exercises/route.ts#L37) | Unresolved invocation target |
| 189 | `NEXT-ISR-001` | [src/app/api/v1/grammar/footnotes/route.ts:18](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/footnotes/route.ts#L18) | Unresolved invocation target |
| 190 | `NEXT-ISR-001` | [src/app/api/v1/grammar/footnotes/route.ts:37](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/footnotes/route.ts#L37) | Unresolved invocation target |
| 191 | `NEXT-ISR-001` | [src/app/api/v1/grammar/lessons/\[slug\]/route.ts:19](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/lessons/%5Bslug%5D/route.ts#L19) | Unresolved invocation target |
| 192 | `NEXT-ISR-001` | [src/app/api/v1/grammar/lessons/\[slug\]/route.ts:38](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/lessons/%5Bslug%5D/route.ts#L38) | Unresolved invocation target |
| 193 | `NEXT-ISR-001` | [src/app/api/v1/grammar/lessons/route.ts:18](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/lessons/route.ts#L18) | Unresolved invocation target |
| 194 | `NEXT-ISR-001` | [src/app/api/v1/grammar/lessons/route.ts:40](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/lessons/route.ts#L40) | Unresolved invocation target |
| 195 | `NEXT-ISR-001` | [src/app/api/v1/grammar/manifest/route.ts:13](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/manifest/route.ts#L13) | Unsupported invocation expression |
| 196 | `NEXT-ISR-001` | [src/app/api/v1/grammar/manifest/route.ts:21](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/manifest/route.ts#L21) | Unresolved invocation target |
| 197 | `NEXT-ISR-001` | [src/app/api/v1/grammar/route.ts:12](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/route.ts#L12) | Unresolved invocation target |
| 198 | `NEXT-ISR-001` | [src/app/api/v1/grammar/route.ts:19](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/route.ts#L19) | Unresolved invocation target |
| 199 | `NEXT-ISR-001` | [src/app/api/v1/grammar/sources/\[id\]/route.ts:19](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/sources/%5Bid%5D/route.ts#L19) | Unresolved invocation target |
| 200 | `NEXT-ISR-001` | [src/app/api/v1/grammar/sources/\[id\]/route.ts:38](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/sources/%5Bid%5D/route.ts#L38) | Unresolved invocation target |
| 201 | `NEXT-ISR-001` | [src/app/api/v1/grammar/sources/route.ts:18](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/sources/route.ts#L18) | Unresolved invocation target |
| 202 | `NEXT-ISR-001` | [src/app/api/v1/grammar/sources/route.ts:37](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/api/v1/grammar/sources/route.ts#L37) | Unresolved invocation target |
| 203 | `NEXT-ISR-001` | [src/app/auth/callback/route.ts:11](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/auth/callback/route.ts#L11) | Unresolved invocation target |
| 204 | `NEXT-ISR-001` | [src/app/sitemap.xml/route.ts:13](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/sitemap.xml/route.ts#L13) | Unsupported invocation expression |
| 205 | `NEXT-ISR-001` | [src/app/sitemaps/\[id\]/route.ts:13](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/sitemaps/%5Bid%5D/route.ts#L13) | Unsupported invocation expression |
| 206 | `NEXT-LINK-001` | [src/components/BreadcrumbTrail.tsx:46](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/BreadcrumbTrail.tsx#L46) | Cannot verify next/link#default href, as |
| 207 | `NEXT-LINK-001` | [src/components/Footer.tsx:93](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/Footer.tsx#L93) | Cannot verify next/link#default href, as |
| 208 | `NEXT-LINK-001` | [src/components/Navbar.tsx:91](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/Navbar.tsx#L91) | Cannot verify next/link#default href, as |
| 209 | `NEXT-LINK-001` | [src/components/Navbar.tsx:110](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/Navbar.tsx#L110) | Cannot verify next/link#default href, as |
| 210 | `NEXT-LINK-001` | [src/components/Navbar.tsx:182](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/Navbar.tsx#L182) | Cannot verify next/link#default href, as |
| 211 | `NEXT-LINK-001` | [src/components/Navbar.tsx:310](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/Navbar.tsx#L310) | Cannot verify next/link#default href, as |
| 212 | `NEXT-LINK-001` | [src/components/Navbar.tsx:455](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/Navbar.tsx#L455) | Cannot verify next/link#default href, as |
| 213 | `NEXT-LINK-001` | [src/components/NavbarAuthControl.tsx:145](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/NavbarAuthControl.tsx#L145) | Cannot verify next/link#default href, as |
| 214 | `NEXT-LINK-001` | [src/components/NavbarAuthControl.tsx:208](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/NavbarAuthControl.tsx#L208) | Cannot verify next/link#default href, as |
| 215 | `NEXT-LINK-001` | [src/components/NavbarAuthControl.tsx:231](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/NavbarAuthControl.tsx#L231) | Cannot verify next/link#default href, as |
| 216 | `NEXT-LINK-001` | [src/components/NotFoundPage.tsx:195](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/NotFoundPage.tsx#L195) | Cannot verify next/link#default href, as |
| 217 | `NEXT-LINK-001` | [src/components/RouteErrorState.tsx:81](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/RouteErrorState.tsx#L81) | Cannot verify next/link#default href, as |
| 218 | `NEXT-LINK-001` | [src/features/developers/components/DevelopersPageClient.tsx:264](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/developers/components/DevelopersPageClient.tsx#L264) | Cannot verify next/link#default href, as |
| 219 | `NEXT-LINK-001` | [src/features/developers/components/DevelopersPageClient.tsx:327](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/developers/components/DevelopersPageClient.tsx#L327) | Cannot verify next/link#default href, as |
| 220 | `NEXT-LINK-001` | [src/features/dictionary/components/DictionaryEntryRelations.tsx:59](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/dictionary/components/DictionaryEntryRelations.tsx#L59) | Cannot verify next/link#default href, as |
| 221 | `NEXT-LINK-001` | [src/features/grammar/components/GrammarLessonLearnerPanel.tsx:284](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/grammar/components/GrammarLessonLearnerPanel.tsx#L284) | Cannot verify next/link#default href, as |
| 222 | `NEXT-LINK-001` | [src/features/grammar/components/GrammarLessonPageClient.tsx:299](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/grammar/components/GrammarLessonPageClient.tsx#L299) | Cannot verify next/link#default href, as |
| 223 | `NEXT-LINK-001` | [src/features/home/components/HomePageClient.tsx:110](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/home/components/HomePageClient.tsx#L110) | Cannot verify next/link#default href, as |
| 224 | `NEXT-LINK-001` | [src/features/practice/components/AnswerContextPanel.tsx:77](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/practice/components/AnswerContextPanel.tsx#L77) | Cannot verify next/link#default href, as |
| 225 | `NEXT-LINK-001` | [src/features/practice/components/DeckPickerDialog.tsx:156](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/practice/components/DeckPickerDialog.tsx#L156) | Cannot verify next/link#default href, as |
| 226 | `NEXT-LINK-001` | [src/features/practice/components/FlashcardFace.tsx:119](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/practice/components/FlashcardFace.tsx#L119) | Cannot verify next/link#default href, as |
| 227 | `NEXT-LINK-001` | [src/features/practice/components/FlashcardFace.tsx:189](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/practice/components/FlashcardFace.tsx#L189) | Cannot verify next/link#default href, as |
| 228 | `NEXT-LINK-001` | [src/features/practice/components/PracticePageClient.tsx:150](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/practice/components/PracticePageClient.tsx#L150) | Cannot verify next/link#default href, as |
| 229 | `NEXT-LINK-001` | [src/features/practice/components/PracticePageClient.tsx:554](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/practice/components/PracticePageClient.tsx#L554) | Cannot verify next/link#default href, as |
| 230 | `NEXT-RENDER-001` | [src/app/(site)/\[locale\]/grammar/\[slug\]/page.tsx:31](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/grammar/%5Bslug%5D/page.tsx#L31) | Unresolved return for generateStaticParams |
| 231 | `NEXT-RSC-001` | [src/app/(app)/admin/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28app%29/admin/page.tsx#L1) | Unresolved nested view calls |
| 232 | `NEXT-RSC-001` | [src/app/(app)/forgot-password/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28app%29/forgot-password/page.tsx#L1) | Unresolved nested view calls |
| 233 | `NEXT-RSC-001` | [src/app/(app)/ocr/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28app%29/ocr/page.tsx#L1) | Unresolved nested view calls |
| 234 | `NEXT-RSC-001` | [src/app/(app)/update-password/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28app%29/update-password/page.tsx#L1) | Unresolved nested view calls |
| 235 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/admin/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/admin/page.tsx#L1) | Unresolved nested view calls |
| 236 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/analytics/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/analytics/page.tsx#L1) | Unresolved nested view calls |
| 237 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/communications/confirm/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/communications/confirm/page.tsx#L1) | Unresolved nested view calls |
| 238 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/communications/preferences/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/communications/preferences/page.tsx#L1) | Unresolved nested view calls |
| 239 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/cookies/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/cookies/page.tsx#L1) | Unresolved nested view calls |
| 240 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/developers/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/developers/page.tsx#L1) | Unresolved nested view calls |
| 241 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/dictionary/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/dictionary/page.tsx#L1) | Unresolved nested view calls |
| 242 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/entry/\[id\]/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/entry/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 243 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/faq/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/faq/page.tsx#L1) | Unresolved nested view calls |
| 244 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/grammar/\[slug\]/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/grammar/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 245 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/grammar/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/grammar/page.tsx#L1) | Unresolved nested view calls |
| 246 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/page.tsx#L1) | Unresolved nested view calls |
| 247 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/practice/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/practice/page.tsx#L1) | Unresolved nested view calls |
| 248 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/privacy/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/privacy/page.tsx#L1) | Unresolved nested view calls |
| 249 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/publications/\[id\]/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/publications/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 250 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/publications/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/publications/page.tsx#L1) | Unresolved nested view calls |
| 251 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/team/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/team/page.tsx#L1) | Unresolved nested view calls |
| 252 | `NEXT-RSC-001` | [src/app/(site)/\[locale\]/terms/page.tsx:1](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/app/%28site%29/%5Blocale%5D/terms/page.tsx#L1) | Unresolved nested view calls |
| 253 | `REACT-009` | [src/components/LanguageProvider.tsx:55](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/LanguageProvider.tsx#L55) | A condition decides whether react#startTransition runs |
| 254 | `REACT-009` | [src/components/LanguageProvider.tsx:64](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/components/LanguageProvider.tsx#L64) | A condition decides whether react#startTransition runs |
| 255 | `REACT-013` | [src/lib/useMediaQuery.ts:36](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/lib/useMediaQuery.ts#L36) | Unresolved argument of react#useSyncExternalStore |
| 256 | `REACT-014` | [src/lib/useMediaQuery.ts:36](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/lib/useMediaQuery.ts#L36) | Unresolved argument of react#useSyncExternalStore |
| 257 | `RESEND-004` | [src/features/communications/lib/server/resend.ts:451](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/communications/lib/server/resend.ts#L451) | Unresolved argument of resend#Resend |
| 258 | `RESEND-004` | [src/features/communications/lib/server/resendWebhooks.ts:982](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/communications/lib/server/resendWebhooks.ts#L982) | A condition decides whether resend#Resend runs |
| 259 | `RESEND-004` | [src/lib/notifications/email.ts:104](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/lib/notifications/email.ts#L104) | Unresolved argument of resend#Resend |
| 260 | `RESEND-005` | [src/lib/notifications/email.ts:105](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/lib/notifications/email.ts#L105) | Cannot verify resend#Resend idempotencyKey |
| 261 | `SUPABASE-002` | [scripts/distillExtractChunks.mts:55](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/scripts/distillExtractChunks.mts#L55) | Unresolved argument of @supabase/supabase-js#createClient |
| 262 | `SUPABASE-002` | [src/features/shenute/lib/server/retrieval.ts:191](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/lib/server/retrieval.ts#L191) | Unresolved argument of @supabase/supabase-js#createClient |
| 263 | `SUPABASE-002` | [src/lib/supabase/serviceRole.ts:48](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/lib/supabase/serviceRole.ts#L48) | Unresolved argument of @supabase/supabase-js#createClient |
| 264 | `SUPABASE-003` | [scripts/distillExtractChunks.mts:55](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/scripts/distillExtractChunks.mts#L55) | Unresolved argument of @supabase/supabase-js#createClient |
| 265 | `SUPABASE-003` | [src/features/shenute/lib/server/retrieval.ts:191](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/features/shenute/lib/server/retrieval.ts#L191) | Unresolved argument of @supabase/supabase-js#createClient |
| 266 | `SUPABASE-003` | [src/lib/supabase/serviceRole.ts:48](https://github.com/KyroHub/CopticCompass/blob/fa9443f54fb97731b1e2f35766a8151dff9e3c45/src/lib/supabase/serviceRole.ts#L48) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.1 | 0 | 593 | 252 | 3,354 |
| `react` | 19.2.7 | 0 | 420 | 4 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 152 |
| `@supabase/supabase-js` | 2.108.1 | 0 | 4 | 6 | 0 |
| `ai` | 6.0.345 | 0 | 0 | 0 | 9 |
| `resend` | 6.12.4 | 0 | 2 | 4 | 0 |
| `openai` | 6.42.0 | 0 | 0 | 0 | 1 |
| `vite` | 8.4.2 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,020** | **266** | **3,516** |

<details>
<summary>Results by rule (65 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 0 | 0 | 1 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 4 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 4 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 28 | 43 | 1,524 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 72 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 43 | 1,552 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 92 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 24 | 22 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 7 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 21 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 1 | 44 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 5 | 3 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 5 | 9 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 45 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 2 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 64 | 24 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 5 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 46 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 3 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 2 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 315 | 22 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 45 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 74 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 43 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 15 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 20 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 7 | 2 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 5 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 12 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 12 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 12 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 78 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 28 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 227 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 3 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 1 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 3 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 3 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 3 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 7 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 36 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 4 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 103 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 6.0.345 (rules cover 7.x), `openai` 6.42.0 (rules cover 7.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/google`, `@ai-sdk/react`, `@gradio/client`, `@huggingface/inference`, `@next/env`, `@playwright/test`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@radix-ui/react-tooltip`, `@supabase/ssr`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@upstash/ratelimit`, `@upstash/redis`, `@vercel/analytics`, `@vercel/speed-insights`, `browser-image-compression`, `eslint`, `eslint-config-next`, `eslint-plugin-import`, `html-to-image`, `husky`, `jspdf`, `knip`, `lint-staged`, `lucide-react`, `mammoth`, `next-themes`, `postcss`, `prettier`, `react-icons`, `react-markdown`, `recharts`, `remark-gfm`, `server-only`, `sharp`, `swagger-ui-dist`, `ts-fsrs`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KyroHub/CopticCompass.git
cd CopticCompass
git checkout fa9443f54fb97731b1e2f35766a8151dff9e3c45
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
