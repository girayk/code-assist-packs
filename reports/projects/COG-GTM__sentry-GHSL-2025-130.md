# COG-GTM/sentry-GHSL-2025-130

The scan reported no problems. 132 of the 18,961 checks stayed open.

| | |
|---|---|
| Project | [COG-GTM/sentry-GHSL-2025-130](https://github.com/COG-GTM/sentry-GHSL-2025-130) |
| Commit | [`3949ee6`](https://github.com/COG-GTM/sentry-GHSL-2025-130/tree/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 8,377 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 18,961 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 18,821 | The code follows the rule |
| Open | 132 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **18,961** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [COG-GTM__sentry-GHSL-2025-130.csv.gz](COG-GTM__sentry-GHSL-2025-130.csv.gz).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 100 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 32 | It is added in a way that the source does not show completely. |
| **Total** | **132** | |

<details>
<summary>All 132 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-002` | [static/app/components/list/index.tsx:44](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/list/index.tsx#L44) | A condition decides whether react#cloneElement runs |
| 2 | `REACT-002` | [static/app/components/profiling/flamegraph/differentialFlamegraphLayout.tsx:107](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/profiling/flamegraph/differentialFlamegraphLayout.tsx#L107) | Unresolved argument of react#cloneElement |
| 3 | `REACT-002` | [static/app/components/profiling/flamegraph/flamegraphLayout.tsx:292](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/profiling/flamegraph/flamegraphLayout.tsx#L292) | Unresolved argument of react#cloneElement |
| 4 | `REACT-002` | [static/app/locale.tsx:117](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/locale.tsx#L117) | A condition decides whether react#cloneElement runs |
| 5 | `REACT-002` | [static/app/locale.tsx:274](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/locale.tsx#L274) | A condition decides whether react#cloneElement runs |
| 6 | `REACT-002` | [static/app/utils/useHoverOverlay.tsx:292](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useHoverOverlay.tsx#L292) | A condition decides whether react#cloneElement runs |
| 7 | `REACT-002` | [static/app/utils/useHoverOverlay.tsx:302](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useHoverOverlay.tsx#L302) | A condition decides whether react#cloneElement runs |
| 8 | `REACT-002` | [static/app/views/alerts/builder/projectProvider.tsx:83](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/alerts/builder/projectProvider.tsx#L83) | A condition decides whether react#cloneElement runs |
| 9 | `REACT-002` | [static/app/views/alerts/index.tsx:21](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/alerts/index.tsx#L21) | A condition decides whether react#cloneElement runs |
| 10 | `REACT-002` | [static/app/views/dashboards/detail.tsx:919](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/dashboards/detail.tsx#L919) | A condition decides whether react#cloneElement runs |
| 11 | `REACT-002` | [static/gsApp/views/subscriptionPage/subscriptionHeader.tsx:203](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/gsApp/views/subscriptionPage/subscriptionHeader.tsx#L203) | A condition decides whether react#cloneElement runs |
| 12 | `REACT-005` | [static/app/utils/discover/genericDiscoverQuery.tsx:291](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/discover/genericDiscoverQuery.tsx#L291) | Unresolved argument of react#useContext |
| 13 | `REACT-005` | [static/app/views/settings/components/settingsBreadcrumb/context.tsx:92](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/settings/components/settingsBreadcrumb/context.tsx#L92) | Unresolved argument of react#useContext |
| 14 | `REACT-005` | [static/app/views/settings/organizationIntegrations/integrationButton.tsx:35](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/settings/organizationIntegrations/integrationButton.tsx#L35) | Unresolved argument of react#useContext |
| 15 | `REACT-007` | [static/app/components/hookOrDefault.tsx:58](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/hookOrDefault.tsx#L58) | A condition decides whether react#lazy runs |
| 16 | `REACT-007` | [static/app/components/lazyLoad.spec.tsx:33](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/lazyLoad.spec.tsx#L33) | Unresolved argument of react#lazy |
| 17 | `REACT-007` | [static/app/components/lazyLoad.spec.tsx:46](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/lazyLoad.spec.tsx#L46) | Unresolved argument of react#lazy |
| 18 | `REACT-007` | [static/app/components/lazyLoad.spec.tsx:62](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/lazyLoad.spec.tsx#L62) | Unresolved argument of react#lazy |
| 19 | `REACT-007` | [static/app/components/lazyLoad.spec.tsx:81](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/lazyLoad.spec.tsx#L81) | Unresolved argument of react#lazy |
| 20 | `REACT-007` | [static/app/components/lazyLoad.spec.tsx:95](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/lazyLoad.spec.tsx#L95) | Unresolved argument of react#lazy |
| 21 | `REACT-007` | [static/app/components/lazyLoad.spec.tsx:103](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/lazyLoad.spec.tsx#L103) | Unresolved argument of react#lazy |
| 22 | `REACT-007` | [static/app/makeLazyloadComponent.tsx:40](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/makeLazyloadComponent.tsx#L40) | Unresolved argument of react#lazy |
| 23 | `REACT-009` | [static/app/components/events/autofix/autofixOutputStream.tsx:52](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/events/autofix/autofixOutputStream.tsx#L52) | A condition decides whether react#startTransition runs |
| 24 | `REACT-009` | [static/app/components/events/autofix/autofixOutputStream.tsx:67](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/events/autofix/autofixOutputStream.tsx#L67) | A condition decides whether react#startTransition runs |
| 25 | `REACT-009` | [static/app/components/events/autofix/autofixOutputStream.tsx:77](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/events/autofix/autofixOutputStream.tsx#L77) | A condition decides whether react#startTransition runs |
| 26 | `REACT-011` | [static/app/components/searchQueryBuilder/hooks/useQueryBuilderState.tsx:1002](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/searchQueryBuilder/hooks/useQueryBuilderState.tsx#L1002) | Unresolved argument of react#useReducer |
| 27 | `REACT-011` | [static/app/components/tours/tourContext.tsx:177](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/tours/tourContext.tsx#L177) | Unresolved argument of react#useReducer |
| 28 | `REACT-011` | [static/app/utils/useUndoableReducer.spec.tsx:157](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useUndoableReducer.spec.tsx#L157) | Unresolved argument of react#useReducer |
| 29 | `REACT-011` | [static/app/utils/useUndoableReducer.spec.tsx:182](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useUndoableReducer.spec.tsx#L182) | Unresolved argument of react#useReducer |
| 30 | `REACT-011` | [static/app/utils/useUndoableReducer.tsx:85](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useUndoableReducer.tsx#L85) | Unresolved argument of react#useReducer |
| 31 | `REACT-011` | [static/app/views/automations/components/automationBuilderContext.tsx:60](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/automations/components/automationBuilderContext.tsx#L60) | Unresolved argument of react#useReducer |
| 32 | `REACT-011` | [static/app/views/issueDetails/streamline/context.tsx:228](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/issueDetails/streamline/context.tsx#L228) | Unresolved argument of react#useReducer |
| 33 | `REACT-013` | [static/app/components/core/layout/styles.tsx:289](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/core/layout/styles.tsx#L289) | Unresolved argument of react#useSyncExternalStore |
| 34 | `REACT-013` | [static/app/components/workflowEngine/form/useFormField.tsx:49](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/workflowEngine/form/useFormField.tsx#L49) | Unresolved argument of react#useSyncExternalStore |
| 35 | `REACT-013` | [static/app/stores/useLegacyStore.tsx:28](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/stores/useLegacyStore.tsx#L28) | Unresolved argument of react#useSyncExternalStore |
| 36 | `REACT-014` | [static/app/components/workflowEngine/form/useFormField.tsx:49](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/workflowEngine/form/useFormField.tsx#L49) | Unresolved argument of react#useSyncExternalStore |
| 37 | `REACT-014` | [static/app/stores/useLegacyStore.tsx:28](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/stores/useLegacyStore.tsx#L28) | Unresolved argument of react#useSyncExternalStore |
| 38 | `REACT-016` | [static/app/components/replays/replayContext.tsx:326](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/replays/replayContext.tsx#L326) | Unresolved argument of react#useEffect |
| 39 | `REACT-016` | [static/app/views/replays/detail/useVirtualizedGrid.tsx:54](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/replays/detail/useVirtualizedGrid.tsx#L54) | Unresolved argument of react#useEffect |
| 40 | `REACT-017` | [static/app/scrapsProviders/link.tsx:19](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/scrapsProviders/link.tsx#L19) | Unresolved argument of react#useMemo |
| 41 | `REACT-018` | [static/app/scrapsProviders/link.tsx:19](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/scrapsProviders/link.tsx#L19) | Unresolved argument of react#useMemo |
| 42 | `REACT-018` | [static/app/utils/useEffectAfterFirstRender.ts:9](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useEffectAfterFirstRender.ts#L9) | Unresolved argument of react#useEffect |
| 43 | `REACT-020` | [static/app/components/core/compactSelect/composite.tsx:90](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/core/compactSelect/composite.tsx#L90) | Unresolved argument of react#Children.map |
| 44 | `REACT-020` | [static/app/components/list/index.tsx:43](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/list/index.tsx#L43) | A condition decides whether react#Children.map runs |
| 45 | `REACT-DOM-001` | [static/app/bootstrap/processInitQueue.tsx:73](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/bootstrap/processInitQueue.tsx#L73) | A condition decides whether react-dom/client#createRoot runs |
| 46 | `REACT-DOM-003` | [static/app/components/core/inspector.tsx:584](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/core/inspector.tsx#L584) | A condition decides whether react-dom#createPortal runs |
| 47 | `REACT-DOM-003` | [static/app/components/core/tooltip/tooltip.tsx:88](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/core/tooltip/tooltip.tsx#L88) | Unresolved argument of react-dom#createPortal |
| 48 | `REACT-DOM-003` | [static/app/components/dropdownMenu/index.tsx:280](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/dropdownMenu/index.tsx#L280) | A condition decides whether react-dom#createPortal runs |
| 49 | `REACT-DOM-003` | [static/app/components/events/autofix/autofixDiff.tsx:499](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/events/autofix/autofixDiff.tsx#L499) | A condition decides whether react-dom#createPortal runs |
| 50 | `REACT-DOM-003` | [static/app/components/events/autofix/insights/autofixInsightSources.tsx:174](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/events/autofix/insights/autofixInsightSources.tsx#L174) | A condition decides whether react-dom#createPortal runs |
| 51 | `REACT-DOM-003` | [static/app/components/hovercard.tsx:201](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/hovercard.tsx#L201) | Unresolved argument of react-dom#createPortal |
| 52 | `REACT-DOM-003` | [static/app/components/profiling/flamegraph/flamegraphContextMenu.tsx:652](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/profiling/flamegraph/flamegraphContextMenu.tsx#L652) | A condition decides whether react-dom#createPortal runs |
| 53 | `REACT-DOM-003` | [static/app/components/profiling/flamegraph/flamegraphToolbar/differentialFlamegraphSettingsButton.tsx:51](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/profiling/flamegraph/flamegraphToolbar/differentialFlamegraphSettingsButton.tsx#L51) | A condition decides whether react-dom#createPortal runs |
| 54 | `REACT-DOM-003` | [static/app/components/searchQueryBuilder/tokens/filter/valueListBox.tsx:199](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/searchQueryBuilder/tokens/filter/valueListBox.tsx#L199) | A condition decides whether react-dom#createPortal runs |
| 55 | `REACT-DOM-003` | [static/app/components/searchQueryBuilder/tokens/filterKeyListBox/index.tsx:351](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/searchQueryBuilder/tokens/filterKeyListBox/index.tsx#L351) | A condition decides whether react-dom#createPortal runs |
| 56 | `REACT-DOM-003` | [static/app/components/searchQueryBuilder/tokens/filterKeyListBox/index.tsx:407](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/searchQueryBuilder/tokens/filterKeyListBox/index.tsx#L407) | A condition decides whether react-dom#createPortal runs |
| 57 | `REACT-DOM-003` | [static/app/components/themeAndStyleProvider.tsx:68](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/themeAndStyleProvider.tsx#L68) | Unresolved argument of react-dom#createPortal |
| 58 | `REACT-DOM-003` | [static/app/components/tours/components.tsx:394](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/tours/components.tsx#L394) | A condition decides whether react-dom#createPortal runs |
| 59 | `REACT-DOM-003` | [static/app/views/performance/transactionSummary/transactionTags/tagsHeatMap.tsx:424](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/performance/transactionSummary/transactionTags/tagsHeatMap.tsx#L424) | Unresolved argument of react-dom#createPortal |
| 60 | `TLR-001` | [tests/js/sentry-test/reactTestingLibrary.tsx:429](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/tests/js/sentry-test/reactTestingLibrary.tsx#L429) | Unresolved condition argument of @testing-library/react#render |
| 61 | `TLR-005` | [tests/js/sentry-test/reactTestingLibrary.tsx:429](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/tests/js/sentry-test/reactTestingLibrary.tsx#L429) | Cannot verify @testing-library/react#render onUncaughtError |
| 62 | `TLR-006` | [tests/js/sentry-test/reactTestingLibrary.tsx:494](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/tests/js/sentry-test/reactTestingLibrary.tsx#L494) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 63 | `TLR-007` | [tests/js/sentry-test/reactTestingLibrary.tsx:429](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/tests/js/sentry-test/reactTestingLibrary.tsx#L429) | Cannot verify @testing-library/react#render legacyRoot |
| 64 | `TLR-008` | [tests/js/sentry-test/reactTestingLibrary.tsx:494](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/tests/js/sentry-test/reactTestingLibrary.tsx#L494) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 65 | `TLR-014` | [tests/js/sentry-test/reactTestingLibrary.tsx:429](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/tests/js/sentry-test/reactTestingLibrary.tsx#L429) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 66 | `TLR-015` | [tests/js/sentry-test/reactTestingLibrary.tsx:494](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/tests/js/sentry-test/reactTestingLibrary.tsx#L494) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 67 | `TLUE-001` | [static/app/components/events/highlights/editHighlightsModal.spec.tsx:226](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/events/highlights/editHighlightsModal.spec.tsx#L226) | A condition decides whether @testing-library/user-event#default.click runs |
| 68 | `TLUE-001` | [static/app/components/events/highlights/editHighlightsModal.spec.tsx:297](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/events/highlights/editHighlightsModal.spec.tsx#L297) | A condition decides whether @testing-library/user-event#default.click runs |
| 69 | `TLUE-001` | [static/app/components/events/highlights/highlightsDataSection.spec.tsx:104](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/events/highlights/highlightsDataSection.spec.tsx#L104) | A condition decides whether @testing-library/user-event#default.click runs |
| 70 | `TLUE-001` | [static/app/views/discover/table/columnEditModal.spec.tsx:72](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/discover/table/columnEditModal.spec.tsx#L72) | A condition decides whether @testing-library/user-event#default.click runs |
| 71 | `TLUE-001` | [static/app/views/discover/table/columnEditModal.spec.tsx:75](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/discover/table/columnEditModal.spec.tsx#L75) | A condition decides whether @testing-library/user-event#default.click runs |
| 72 | `TLUE-001` | [static/app/views/preprod/buildDetails/main/insights/appSizeInsightsSidebar.spec.tsx:68](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/preprod/buildDetails/main/insights/appSizeInsightsSidebar.spec.tsx#L68) | A condition decides whether @testing-library/user-event#default.click runs |
| 73 | `TLUE-001` | [static/app/views/settings/projectSeer/index.spec.tsx:311](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/settings/projectSeer/index.spec.tsx#L311) | A condition decides whether @testing-library/user-event#default.click runs |
| 74 | `TQ-QUERY-001` | [static/app/components/waitingForEvents.tsx:29](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/waitingForEvents.tsx#L29) | Unresolved argument of @tanstack/react-query#useQuery |
| 75 | `TQ-QUERY-001` | [static/app/utils/api/apiOptions.spec.tsx:91](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L91) | Unresolved argument of @tanstack/react-query#useQuery |
| 76 | `TQ-QUERY-001` | [static/gsAdmin/views/billingPlans.tsx:51](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/gsAdmin/views/billingPlans.tsx#L51) | Unresolved argument of @tanstack/react-query#useQuery |
| 77 | `TQ-QUERY-006` | [static/app/components/waitingForEvents.tsx:29](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/waitingForEvents.tsx#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 78 | `TQ-QUERY-006` | [static/app/utils/api/apiOptions.spec.tsx:91](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L91) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 79 | `TQ-QUERY-006` | [static/app/utils/api/apiOptions.spec.tsx:114](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L114) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 80 | `TQ-QUERY-006` | [static/app/utils/api/apiOptions.ts:60](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.ts#L60) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 81 | `TQ-QUERY-006` | [static/app/utils/discover/genericDiscoverQuery.tsx:406](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/discover/genericDiscoverQuery.tsx#L406) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 82 | `TQ-QUERY-006` | [static/app/utils/queryClient.tsx:149](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/queryClient.tsx#L149) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 83 | `TQ-QUERY-006` | [static/app/utils/queryClient.tsx:285](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/queryClient.tsx#L285) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 84 | `TQ-QUERY-006` | [static/app/utils/useRelease.tsx:17](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useRelease.tsx#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 85 | `TQ-QUERY-006` | [static/gsAdmin/views/billingPlans.tsx:51](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/gsAdmin/views/billingPlans.tsx#L51) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 86 | `TQ-QUERY-007` | [static/app/utils/queryClient.tsx:171](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/queryClient.tsx#L171) | Cannot verify @tanstack/react-query#useQueries queries |
| 87 | `TQ-QUERY-012` | [static/app/components/prevent/repoSelector/useSyncRepos.tsx:56](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/prevent/repoSelector/useSyncRepos.tsx#L56) | Cannot verify @tanstack/react-query#useQuery enabled |
| 88 | `TQ-QUERY-012` | [static/app/components/waitingForEvents.tsx:29](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/waitingForEvents.tsx#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 89 | `TQ-QUERY-012` | [static/app/utils/api/apiOptions.spec.tsx:91](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L91) | Cannot verify @tanstack/react-query#useQuery enabled |
| 90 | `TQ-QUERY-012` | [static/app/utils/api/apiOptions.spec.tsx:114](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L114) | Cannot verify @tanstack/react-query#useQuery enabled |
| 91 | `TQ-QUERY-012` | [static/app/utils/discover/genericDiscoverQuery.tsx:406](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/discover/genericDiscoverQuery.tsx#L406) | Cannot verify @tanstack/react-query#useQuery enabled |
| 92 | `TQ-QUERY-012` | [static/app/utils/queryClient.tsx:149](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/queryClient.tsx#L149) | Cannot verify @tanstack/react-query#useQuery enabled |
| 93 | `TQ-QUERY-012` | [static/app/utils/queryClient.tsx:285](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/queryClient.tsx#L285) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 94 | `TQ-QUERY-012` | [static/app/utils/useRelease.tsx:17](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useRelease.tsx#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 95 | `TQ-QUERY-012` | [static/app/views/performance/newTraceDetails/traceApi/useTraceMeta.tsx:172](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/performance/newTraceDetails/traceApi/useTraceMeta.tsx#L172) | Cannot verify @tanstack/react-query#useQuery enabled |
| 96 | `TQ-QUERY-012` | [static/gsAdmin/views/billingPlans.tsx:51](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/gsAdmin/views/billingPlans.tsx#L51) | Cannot verify @tanstack/react-query#useQuery enabled |
| 97 | `TQ-QUERY-014` | [static/app/components/waitingForEvents.tsx:29](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/waitingForEvents.tsx#L29) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 98 | `TQ-QUERY-014` | [static/app/utils/api/apiOptions.spec.tsx:91](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L91) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 99 | `TQ-QUERY-014` | [static/app/utils/api/apiOptions.spec.tsx:114](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L114) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 100 | `TQ-QUERY-014` | [static/app/utils/discover/genericDiscoverQuery.tsx:406](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/discover/genericDiscoverQuery.tsx#L406) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 101 | `TQ-QUERY-014` | [static/app/utils/queryClient.tsx:149](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/queryClient.tsx#L149) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 102 | `TQ-QUERY-014` | [static/app/utils/useRelease.tsx:17](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useRelease.tsx#L17) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 103 | `TQ-QUERY-014` | [static/gsAdmin/views/billingPlans.tsx:51](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/gsAdmin/views/billingPlans.tsx#L51) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 104 | `TQ-QUERY-015` | [static/app/components/waitingForEvents.tsx:29](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/waitingForEvents.tsx#L29) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 105 | `TQ-QUERY-015` | [static/app/utils/api/apiOptions.spec.tsx:91](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L91) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 106 | `TQ-QUERY-015` | [static/app/utils/api/apiOptions.spec.tsx:114](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L114) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 107 | `TQ-QUERY-015` | [static/app/utils/discover/genericDiscoverQuery.tsx:406](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/discover/genericDiscoverQuery.tsx#L406) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 108 | `TQ-QUERY-015` | [static/app/utils/queryClient.tsx:149](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/queryClient.tsx#L149) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 109 | `TQ-QUERY-015` | [static/app/utils/useRelease.tsx:17](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useRelease.tsx#L17) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 110 | `TQ-QUERY-015` | [static/app/views/issueList/mutations/useCreateGroupSearchView.tsx:30](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/views/issueList/mutations/useCreateGroupSearchView.tsx#L30) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 111 | `TQ-QUERY-015` | [static/gsAdmin/views/billingPlans.tsx:51](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/gsAdmin/views/billingPlans.tsx#L51) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 112 | `TQ-QUERY-016` | [static/app/components/waitingForEvents.tsx:29](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/waitingForEvents.tsx#L29) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 113 | `TQ-QUERY-016` | [static/app/utils/api/apiOptions.spec.tsx:91](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L91) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 114 | `TQ-QUERY-016` | [static/app/utils/api/apiOptions.spec.tsx:114](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L114) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 115 | `TQ-QUERY-016` | [static/app/utils/discover/genericDiscoverQuery.tsx:406](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/discover/genericDiscoverQuery.tsx#L406) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 116 | `TQ-QUERY-016` | [static/app/utils/queryClient.tsx:149](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/queryClient.tsx#L149) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 117 | `TQ-QUERY-016` | [static/app/utils/useRelease.tsx:17](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useRelease.tsx#L17) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 118 | `TQ-QUERY-016` | [static/gsAdmin/views/billingPlans.tsx:51](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/gsAdmin/views/billingPlans.tsx#L51) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 119 | `TQ-QUERY-017` | [static/app/components/waitingForEvents.tsx:29](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/waitingForEvents.tsx#L29) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 120 | `TQ-QUERY-017` | [static/app/utils/api/apiOptions.spec.tsx:91](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L91) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 121 | `TQ-QUERY-017` | [static/app/utils/api/apiOptions.spec.tsx:114](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L114) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 122 | `TQ-QUERY-017` | [static/app/utils/discover/genericDiscoverQuery.tsx:406](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/discover/genericDiscoverQuery.tsx#L406) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 123 | `TQ-QUERY-017` | [static/app/utils/queryClient.tsx:149](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/queryClient.tsx#L149) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 124 | `TQ-QUERY-017` | [static/app/utils/useRelease.tsx:17](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useRelease.tsx#L17) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 125 | `TQ-QUERY-017` | [static/gsAdmin/views/billingPlans.tsx:51](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/gsAdmin/views/billingPlans.tsx#L51) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 126 | `TQ-QUERY-019` | [static/app/components/waitingForEvents.tsx:29](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/components/waitingForEvents.tsx#L29) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 127 | `TQ-QUERY-019` | [static/app/utils/api/apiOptions.spec.tsx:91](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L91) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 128 | `TQ-QUERY-019` | [static/app/utils/api/apiOptions.spec.tsx:114](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/api/apiOptions.spec.tsx#L114) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 129 | `TQ-QUERY-019` | [static/app/utils/discover/genericDiscoverQuery.tsx:406](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/discover/genericDiscoverQuery.tsx#L406) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 130 | `TQ-QUERY-019` | [static/app/utils/queryClient.tsx:149](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/queryClient.tsx#L149) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 131 | `TQ-QUERY-019` | [static/app/utils/useRelease.tsx:17](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/app/utils/useRelease.tsx#L17) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 132 | `TQ-QUERY-019` | [static/gsAdmin/views/billingPlans.tsx:51](https://github.com/COG-GTM/sentry-GHSL-2025-130/blob/3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e/static/gsAdmin/views/billingPlans.tsx#L51) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.1 | 0 | 11,591 | 7 | 0 |
| `react` | 19.2.3 | 0 | 7,131 | 44 | 0 |
| `@tanstack/react-query` | 5.85.0 | 0 | 55 | 59 | 0 |
| `@testing-library/react` | 16.2.0 | 0 | 29 | 7 | 8 |
| `react-dom` | 19.2.3 | 0 | 15 | 15 | 0 |
| `@sentry/node` | 10.27.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **18,821** | **132** | **8** |

<details>
<summary>Results by rule (58 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 5 | 11 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 28 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 147 | 3 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 30 | 8 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 3 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 10 | 7 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 3 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 2 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 991 | 2 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1,625 | 1 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4,286 | 2 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 2 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 12 | 14 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 8 | 1 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 1 | 0 | 0 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 8 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 8 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 1 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 8 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 0 | 1 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 5,055 | 7 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 636 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 317 | 0 | 0 |
| [`TLUE-004`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/pointer/index.ts#L36-L43) | 0 | 6 | 0 | 0 |
| [`TLUE-005`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 13 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 4,426 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 1,025 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 29 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 14 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 2 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 13 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 2 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 12 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 12 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 2 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 27 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 15 | 3 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 9 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 10 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 7 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 8 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 7 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 7 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 7 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sentry/node` 10.27.0 (rules cover 11.x).
- **No rule pack.** 221 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@amplitude/analytics-browser`, `@babel/core`, `@babel/preset-env`, `@babel/preset-react`, `@babel/preset-typescript`, `@codecov/webpack-plugin`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@emotion/babel-plugin`, `@emotion/cache`, `@emotion/css`, `@emotion/eslint-plugin`, `@emotion/is-prop-valid`, `@emotion/react`, `@emotion/styled`, `@eslint/js`, `@ianvs/prettier-plugin-sort-imports`, `@mdx-js/loader`, `@mdx-js/mdx`, `@popperjs/core`, `@prettier/plugin-oxc`, `@r4ai/remark-callout`, `@react-aria/button`, `@react-aria/combobox`, `@react-aria/disclosure`, `@react-aria/focus`, `@react-aria/gridlist`, `@react-aria/i18n`, `@react-aria/interactions`, `@react-aria/listbox`, `@react-aria/live-announcer`, `@react-aria/menu`, `@react-aria/numberfield`, `@react-aria/overlays`, `@react-aria/radio`, `@react-aria/selection`, `@react-aria/separator`, `@react-aria/slider`, `@react-aria/tabs`, `@react-aria/textfield`, `@react-aria/utils`, `@react-aria/visually-hidden`, `@react-google-maps/api`, `@react-stately/collections`, `@react-stately/combobox`, `@react-stately/disclosure`, `@react-stately/form`, `@react-stately/list`, `@react-stately/numberfield`, `@react-stately/overlays`, `@react-stately/radio`, `@react-stately/slider`, `@react-stately/tabs`, `@react-stately/tree`, `@react-types/shared`, `@remix-run/router`, `@rsdoctor/rspack-plugin`, `@rspack/cli`, `@rspack/core`, `@rspack/plugin-react-refresh`, `@sentry-internal/global-search`, `@sentry-internal/rrweb`, `@sentry-internal/rrweb-player`, `@sentry-internal/rrweb-snapshot`, `@sentry-internal/rrweb-types`, `@sentry/core`, `@sentry/jest-environment`, `@sentry/profiling-node`, `@sentry/react`, `@sentry/release-parser`, `@sentry/status-page-list`, `@sentry/toolbar`, `@sentry/webpack-plugin`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@styled/typescript-styled-plugin`, `@swc/plugin-emotion`, `@tanstack/eslint-plugin-query`, `@tanstack/query-async-storage-persister`, `@tanstack/react-pacer`, `@tanstack/react-query-devtools`, `@tanstack/react-query-persist-client`, `@tanstack/react-virtual`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/gettext-parser`, `@types/gtag.js`, `@types/history`, `@types/invariant`, `@types/jest`, `@types/js-beautify`, `@types/js-cookie`, `@types/js-yaml`, `@types/json-diff`, `@types/lodash`, `@types/node`, `@types/papaparse`, `@types/prismjs`, `@types/react`, `@types/react-date-range`, `@types/react-dom`, `@types/react-grid-layout`, `@types/react-lazyload`, `@types/react-mentions`, `@types/react-select`, `@types/react-virtualized`, `@types/reflux`, `@types/scroll-to-element`, `@types/webpack-env`, `ansi-to-react`, `babel-jest`, `base64-arraybuffer`, `buffer`, `cbor2`, `classnames`, `color`, `compression-webpack-plugin`, `conduit-client`, `core-js`, `cronstrue`, `css-loader`, `diff`, `dompurify`, `downsample`, `echarts`, `echarts-for-react`, `esbuild`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-boundaries`, `eslint-plugin-import`, `eslint-plugin-jest`, `eslint-plugin-jest-dom`, `eslint-plugin-mdx`, `eslint-plugin-no-relative-import-paths`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-you-might-not-need-an-effect`, `eslint-plugin-sentry`, `eslint-plugin-testing-library`, `eslint-plugin-typescript-sort-keys`, `eslint-plugin-unicorn`, `expect-type`, `focus-trap`, `framer-motion`, `fuse.js`, `gettext-parser`, `gl-matrix`, `globals`, `html-webpack-plugin`, `idb-keyval`, `invariant`, `jed`, `jest`, `jest-canvas-mock`, `jest-environment-jsdom`, `jest-fail-on-console`, `jest-fetch-mock`, `jest-junit`, `js-beautify`, `js-cookie`, `js-yaml`, `json-diff`, `json-refs`, `jsonrepair`, `knip`, `less`, `less-loader`, `lodash`, `marked`, `marked-highlight`, `mobx`, `mobx-react-lite`, `mockdate`, `moment-timezone`, `nuqs`, `openapi-examples-validator`, `papaparse`, `peggy`, `platformicons`, `po-catalog-loader`, `postcss-styled-syntax`, `prettier`, `prismjs`, `process`, `qrcode.react`, `query-string`, `react-date-range`, `react-docgen-typescript`, `react-grid-layout`, `react-lazyload`, `react-mentions`, `react-popper`, `react-refresh`, `react-router-dom`, `react-select`, `react-textarea-autosize`, `react-virtualized`, `reflux`, `rehype-expressive-code`, `remark-frontmatter`, `remark-gfm`, `remark-mdx-frontmatter`, `sane`, `screenfull`, `scroll-to-element`, `sprintf-js`, `style-loader`, `stylelint`, `stylelint-config-recommended`, `swc-plugin-component-annotate`, `terser`, `ts-checker-rspack-plugin`, `tslib`, `type-fest`, `typescript`, `typescript-eslint`, `zrender`, `zxcvbn`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/COG-GTM/sentry-GHSL-2025-130.git
cd sentry-GHSL-2025-130
git checkout 3949ee6afd098f20f1dcb82c4a00e77fe3ae5a7e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
