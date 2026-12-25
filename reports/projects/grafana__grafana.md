# grafana/grafana

The scan reported 57 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [grafana/grafana](https://github.com/grafana/grafana) |
| Commit | [`afa73bb`](https://github.com/grafana/grafana/tree/afa73bbc3b76b12563c8b900b10badc85c727e63) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 10,716 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 48,212 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 57 | Code Assist found that the code breaks the rule |
| Passed | 42,276 | The code follows the rule |
| Open | 686 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5,193 | The rule does not concern this place or the installed version |
| **Total** | **48,212** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [grafana__grafana.csv.gz](grafana__grafana.csv.gz).

## Findings

### 1. Warning: `RXJS-011`, 39 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 38, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 39 places</summary>

- [packages/grafana-data/src/events/EventBus.ts:3](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/events/EventBus.ts#L3)
- [packages/grafana-data/src/transformations/transformDataFrame.ts:3](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformDataFrame.ts#L3)
- [packages/grafana-data/src/transformations/transformers/calculateField.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/calculateField.ts#L2)
- [packages/grafana-data/src/transformations/transformers/concat.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/concat.ts#L1)
- [packages/grafana-data/src/transformations/transformers/convertFieldType.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/convertFieldType.ts#L1)
- [packages/grafana-data/src/transformations/transformers/convertFrameType.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/convertFrameType.ts#L1)
- [packages/grafana-data/src/transformations/transformers/ensureColumns.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/ensureColumns.ts#L1)
- [packages/grafana-data/src/transformations/transformers/filter.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/filter.ts#L1)
- [packages/grafana-data/src/transformations/transformers/filterByValue.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/filterByValue.ts#L2)
- [packages/grafana-data/src/transformations/transformers/formatString.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/formatString.ts#L1)
- [packages/grafana-data/src/transformations/transformers/formatTime.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/formatTime.ts#L1)
- [packages/grafana-data/src/transformations/transformers/groupBy.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/groupBy.ts#L1)
- [packages/grafana-data/src/transformations/transformers/groupToNestedTable.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/groupToNestedTable.ts#L1)
- [packages/grafana-data/src/transformations/transformers/groupingToMatrix.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/groupingToMatrix.ts#L1)
- [packages/grafana-data/src/transformations/transformers/histogram.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/histogram.ts#L1)
- [packages/grafana-data/src/transformations/transformers/joinByField.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/joinByField.ts#L1)
- [packages/grafana-data/src/transformations/transformers/labelsToFields.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/labelsToFields.ts#L1)
- [packages/grafana-data/src/transformations/transformers/limit.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/limit.ts#L1)
- [packages/grafana-data/src/transformations/transformers/merge.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/merge.ts#L2)
- [packages/grafana-data/src/transformations/transformers/order.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/order.ts#L2)
- [packages/grafana-data/src/transformations/transformers/reduce.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/reduce.ts#L1)
- [packages/grafana-data/src/transformations/transformers/rename.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/rename.ts#L1)
- [packages/grafana-data/src/transformations/transformers/renameByRegex.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/renameByRegex.ts#L1)
- [packages/grafana-data/src/transformations/transformers/seriesToRows.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/seriesToRows.ts#L2)
- [packages/grafana-data/src/transformations/transformers/sortBy.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/sortBy.ts#L1)
- [packages/grafana-data/src/transformations/transformers/transpose.ts:1](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/transformations/transformers/transpose.ts#L1)
- [packages/grafana-data/src/utils/withLoadingIndicator.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-data/src/utils/withLoadingIndicator.ts#L2)
- [packages/grafana-runtime/src/utils/DataSourceWithBackend.test.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-runtime/src/utils/DataSourceWithBackend.test.ts#L2)
- [packages/grafana-runtime/src/utils/DataSourceWithBackend.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-runtime/src/utils/DataSourceWithBackend.ts#L2)
- [packages/grafana-runtime/src/utils/chunkedQueryResponse.test.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-runtime/src/utils/chunkedQueryResponse.test.ts#L2)
- [packages/grafana-sql/src/SQLVariableSupport.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-sql/src/SQLVariableSupport.ts#L2)
- [packages/grafana-sql/src/datasource/SqlDatasource.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-sql/src/datasource/SqlDatasource.ts#L2)
- [packages/grafana-test-utils/src/matchers/toEmitValues.test.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-test-utils/src/matchers/toEmitValues.test.ts#L2)
- [packages/grafana-test-utils/src/matchers/toEmitValuesWith.test.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-test-utils/src/matchers/toEmitValuesWith.test.ts#L2)
- [packages/grafana-ui/src/components/SetInterval/SetInterval.tsx:4](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-ui/src/components/SetInterval/SetInterval.tsx#L4)
- [packages/grafana-ui/src/components/uPlot/plugins/EventBusPlugin.tsx:4](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-ui/src/components/uPlot/plugins/EventBusPlugin.tsx#L4)
- [packages/grafana-ui/src/graveyard/GraphNG/GraphNG.tsx:4](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-ui/src/graveyard/GraphNG/GraphNG.tsx#L4)
- [public/app/plugins/datasource/grafana-testdata-datasource/datasource.ts:2](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/plugins/datasource/grafana-testdata-datasource/datasource.ts#L2)
- [public/app/plugins/datasource/graphite/datasource.ts:3](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/plugins/datasource/graphite/datasource.ts#L3)

</details>

### 2. Warning: `TLR-009`, 11 places

| | |
|---|---|
| Rule | `TLR-009` ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371)) |
| Severity | Warning |
| Library | `@testing-library/react` 16.3.0 |
| Review | Confirmed by reading the code |

**Problem.** waitFor() is re-exported from @testing-library/dom and returns a promise that rejects when the callback never stops throwing; a bare call statement discards both the result and the rejection.

**Fix.** Await the call (await waitFor(() => expect(...).toBe(...))) or handle the returned promise with .then()/.catch().

<details>
<summary>All 11 places</summary>

- [packages/grafana-o11y-ds-frontend/src/TraceToProfiles/TraceToProfilesSettings.test.tsx:48](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-o11y-ds-frontend/src/TraceToProfiles/TraceToProfilesSettings.test.tsx#L48)
- [public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx:57](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx#L57)
- [public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx:85](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx#L85)
- [public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx:90](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx#L90)
- [public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx:171](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx#L171)
- [public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx:176](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx#L176)
- [public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx:236](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx#L236)
- [public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx:241](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx#L241)
- [public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx:277](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx#L277)
- [public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx:282](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/dashboard/components/GenAI/GenAIButton.test.tsx#L282)
- [public/app/features/logs/components/panel/LogLineDetails.test.tsx:226](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/logs/components/panel/LogLineDetails.test.tsx#L226)

</details>

### 3. Warning: `RXJS-008`, 6 places

| | |
|---|---|
| Rule | `RXJS-008` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by reading the code |

**Problem.** throwError() should receive an error factory; passing an error value is deprecated in RxJS 7.

**Fix.** Pass a factory such as () => new Error('message') so the error is created at subscription time.

<details>
<summary>All 6 places</summary>

- [packages/grafana-test-utils/src/matchers/toEmitValues.test.ts:129](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-test-utils/src/matchers/toEmitValues.test.ts#L129)
- [packages/grafana-test-utils/src/matchers/toEmitValuesWith.test.ts:140](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/packages/grafana-test-utils/src/matchers/toEmitValuesWith.test.ts#L140)
- [public/app/features/query/state/DashboardQueryRunner/AnnotationsQueryRunner.test.ts:118](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/query/state/DashboardQueryRunner/AnnotationsQueryRunner.test.ts#L118)
- [public/app/features/query/state/DashboardQueryRunner/AnnotationsQueryRunner.test.ts:133](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/query/state/DashboardQueryRunner/AnnotationsQueryRunner.test.ts#L133)
- [public/app/features/query/state/DashboardQueryRunner/AnnotationsWorker.test.ts:252](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/query/state/DashboardQueryRunner/AnnotationsWorker.test.ts#L252)
- [public/app/features/query/state/DashboardQueryRunner/AnnotationsWorker.test.ts:287](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/features/query/state/DashboardQueryRunner/AnnotationsWorker.test.ts#L287)

</details>

### 4. Warning: `TLUE-008`, 1 place

| | |
|---|---|
| Rule | `TLUE-008` ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98)) |
| Severity | Warning |
| Library | `@testing-library/user-event` 14.6.1 |
| Review | Confirmed by reading the code |

**Problem.** Direct user-event APIs return a Promise, so an unawaited statement drops the interaction result and any rejection.

**Fix.** Await or return the call, or chain .then/.catch that handles a rejection. void or an assignment that is never awaited leaves the rejection unhandled.

<details>
<summary>The place</summary>

- [public/app/plugins/panel/timeseries/plugins/AnnotationsPlugin.test.tsx:834](https://github.com/grafana/grafana/blob/afa73bbc3b76b12563c8b900b10badc85c727e63/public/app/plugins/panel/timeseries/plugins/AnnotationsPlugin.test.tsx#L834)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 575 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 111 | It is added in a way that the source does not show completely. |
| **Total** | **686** | |

To see all 686 open checks, filter [grafana__grafana.csv.gz](grafana__grafana.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.0 | 11 | 21,819 | 38 | 5,191 |
| `@testing-library/user-event` | 14.6.1 | 1 | 11,170 | 379 | 0 |
| `react` | 19.2.8, 19.3.1 | 0 | 7,793 | 78 | 0 |
| `react-hook-form` | 7.62.0 | 0 | 898 | 31 | 0 |
| `rxjs` | 7.8.1, 7.8.2 | 45 | 308 | 68 | 0 |
| `@reduxjs/toolkit` | 2.16.0 | 0 | 272 | 77 | 0 |
| `react-dom` | 19.2.8, 19.3.1 | 0 | 11 | 9 | 0 |
| `date-fns` | 4.4.0 | 0 | 1 | 4 | 0 |
| `react-i18next` | 18.0.3 | 0 | 1 | 2 | 0 |
| `i18next` | 27.2.12 | 0 | 2 | 0 | 0 |
| `playwright` | 1.65.2 | 0 | 1 | 0 | 0 |
| `react-router` | 5.3.4 | 0 | 0 | 0 | 1 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 1 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **57** | **42,276** | **686** | **5,193** |

<details>
<summary>Results by rule (105 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 2 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 0 | 0 |
| [`DATEFNS-013`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | 0 | 0 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 1 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 88 | 8 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 5 | 22 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 246 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 114 | 4 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 3 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 131 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 87 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 5 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 10 | 3 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 23 | 19 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 31 | 11 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1,173 | 6 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1,534 | 1 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4,330 | 2 | 0 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 1 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 1 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 8 | 9 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 2 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 1 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 127 | 0 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 6 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 11 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 126 | 2 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 128 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 128 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 128 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 128 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 100 | 27 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 9 | 2 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 6 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 20 | 2 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 22 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 22 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 33 | 0 | 0 |
| [`RTK-005`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createReducer.ts#L140-L146) | 0 | 7 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 31 | 2 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 2 | 31 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 32 | 1 | 0 |
| [`RTK-011`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591) | 0 | 9 | 7 | 0 |
| [`RTK-012`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728) | 0 | 15 | 1 | 0 |
| [`RTK-013`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527) | 0 | 34 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 22 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 21 | 1 | 0 |
| [`RTK-016`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738) | 0 | 2 | 32 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 5 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 5 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 72 | 1 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 165 | 6 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 6 | 61 | 11 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 39 | 0 | 50 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 4,190 | 4 | 23 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 1,570 | 1 | 0 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 4,211 | 6 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1,566 | 5 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 21 | 6 | 4,190 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 588 | 5 | 978 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 11 | 1,638 | 0 | 0 |
| [`TLR-010`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 6 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2,226 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 18 | 0 | 0 |
| [`TLR-013`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L234) | 0 | 6 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 4,211 | 6 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 1,566 | 5 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2,359 | 4 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 289 | 1 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 92 | 0 | 0 |
| [`TLUE-004`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/pointer/index.ts#L36-L43) | 0 | 4 | 0 | 0 |
| [`TLUE-005`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 2 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 1 | 2,072 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 471 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1,532 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 926 | 1 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 25 | 123 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 191 | 1 | 0 |
| [`TLUE-014`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/pointer/index.ts#L36-L43) | 0 | 28 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 3 | 0 | 0 |
| [`TLUE-018`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L14-L19) | 0 | 1 | 0 | 0 |
| [`TLUE-019`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L21-L26) | 0 | 1 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 62 | 0 | 0 |
| [`TLUE-021`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L8-L11) | 0 | 13 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 58 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 25 | 123 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 3 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 853 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 853 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 25 | 123 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 1,194 | 2 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 84 | 1 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react-router` 5.3.4 (rules cover 8.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 387 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@alwaysmeticulous/sdk-bundles-api`, `@arethetypeswrong/cli`, `@axe-core/playwright`, `@braintree/sanitize-url`, `@bsull/augurs`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-css`, `@codemirror/lang-go`, `@codemirror/lang-html`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/lang-sql`, `@codemirror/lang-xml`, `@codemirror/lang-yaml`, `@codemirror/language`, `@codemirror/legacy-modes`, `@codemirror/lint`, `@codemirror/merge`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@emotion/css`, `@emotion/eslint-plugin`, `@emotion/react`, `@emotion/serialize`, `@faker-js/faker`, `@fingerprintjs/fingerprintjs`, `@floating-ui/dom`, `@floating-ui/react`, `@formatjs/intl-durationformat`, `@grafana/assistant`, `@grafana/aws-sdk`, `@grafana/eslint-config`, `@grafana/faro-core`, `@grafana/faro-instrumentation-replay`, `@grafana/faro-web-sdk`, `@grafana/faro-web-tracing`, `@grafana/levitate`, `@grafana/lezer-logql`, `@grafana/llm`, `@grafana/plugin-docs-parser`, `@grafana/plugin-e2e`, `@grafana/plugin-ui`, `@grafana/prometheus`, `@grafana/react-data-grid`, `@grafana/scenes`, `@grafana/scenes-react`, `@grafana/tsconfig`, `@hello-pangea/dnd`, `@kusto/monaco-kusto`, `@leeoniya/ufuzzy`, `@lezer/common`, `@lezer/highlight`, `@lezer/lr`, `@lezer/markdown`, `@locker/near-membrane-dom`, `@locker/near-membrane-shared`, `@manypkg/get-packages`, `@monaco-editor/react`, `@msagl/core`, `@msagl/parser`, `@nx/devkit`, `@openfeature/core`, `@openfeature/localstorage-provider`, `@openfeature/ofrep-web-provider`, `@openfeature/react-sdk`, `@openfeature/web-sdk`, `@opentelemetry/api`, `@opentelemetry/exporter-collector`, `@playwright/test`, `@popperjs/core`, `@rc-component/cascader`, `@rc-component/drawer`, `@rc-component/slider`, `@rc-component/tooltip`, `@rc-component/tree`, `@react-aria/dialog`, `@react-aria/focus`, `@react-aria/overlays`, `@react-aria/utils`, `@react-awesome-query-builder/ui`, `@react-hookz/web`, `@react-types/shared`, `@rsbuild/core`, `@rsbuild/plugin-react`, `@rsdoctor/rspack-plugin`, `@rspack/cli`, `@rspack/core`, `@rspack/dev-server`, `@rspack/plugin-react-refresh`, `@rtk-query/codegen-openapi`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/react`, `@storybook/test-runner`, `@stylistic/eslint-plugin`, `@swc/core`, `@swc/helpers`, `@swc/jest`, `@tanstack/react-virtual`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/chance`, `@types/common-tags`, `@types/confusing-browser-globals`, `@types/d3`, `@types/d3-force`, `@types/d3-interpolate`, `@types/d3-random`, `@types/d3-scale`, `@types/d3-scale-chromatic`, `@types/debounce-promise`, `@types/eslint`, `@types/file-saver`, `@types/fs-extra`, `@types/gtag.js`, `@types/history`, `@types/hoist-non-react-statics`, `@types/ini`, `@types/is-hotkey`, `@types/jest`, `@types/jquery`, `@types/lodash`, `@types/logfmt`, `@types/luxon`, `@types/mdx`, `@types/node`, `@types/node-forge`, `@types/ol-ext`, `@types/papaparse`, `@types/pluralize`, `@types/prismjs`, `@types/react`, `@types/react-dom`, `@types/react-refresh`, `@types/react-router`, `@types/react-router-dom`, `@types/react-table`, `@types/react-transition-group`, `@types/react-window`, `@types/react-window-infinite-loader`, `@types/redux-mock-store`, `@types/semver`, `@types/slate`, `@types/slate-plain-serializer`, `@types/slate-react`, `@types/string-hash`, `@types/swagger-ui-react`, `@types/systemjs`, `@types/tinycolor2`, `@types/trusted-types`, `@types/webpack-bundle-analyzer`, `@types/webpack-env`, `@types/yargs`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript-eslint/utils`, `@typescript/native`, `@uiw/react-codemirror`, `@visx/event`, `@visx/gradient`, `@visx/group`, `@visx/shape`, `@visx/tooltip`, `@welldone-software/why-did-you-render`, `acorn`, `ansicolor`, `axe-core`, `blob-polyfill`, `calculate-size`, `centrifuge`, `chance`, `clsx`, `codemirror-json-schema`, `combokeys`, `comlink`, `common-tags`, `confusing-browser-globals`, `copy-webpack-plugin`, `core-js`, `croner`, `css-loader`, `csstype`, `d3`, `d3-force`, `d3-interpolate`, `d3-random`, `d3-scale`, `d3-scale-chromatic`, `dangerously-set-html-content`, `debounce-promise`, `dompurify`, `downsample`, `downshift`, `enquirer`, `esbuild`, `eslint`, `eslint-config-prettier`, `eslint-no-restricted`, `eslint-plugin-import`, `eslint-plugin-jest`, `eslint-plugin-jest-dom`, `eslint-plugin-jsdoc`, `eslint-plugin-jsx-a11y`, `eslint-plugin-lodash`, `eslint-plugin-no-barrel-files`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-prefer-function-component`, `eslint-plugin-testing-library`, `eslint-plugin-unicorn`, `eslint-rspack-plugin`, `eslint-webpack-plugin`, `eventemitter3`, `expose-loader`, `fake-indexeddb`, `fast-deep-equal`, `fast-json-patch`, `file-saver`, `fishery`, `fork-ts-checker-webpack-plugin`, `fs-extra`, `github-codeowners`, `grunt`, `grunt-assemble`, `grunt-cli`, `grunt-contrib-copy`, `grunt-contrib-watch`, `grunt-text-replace`, `handlebars`, `hast-util-to-jsx-runtime`, `history`, `hoist-non-react-statics`, `html-tags`, `html-to-image`, `i18next-browser-languagedetector`, `i18next-cli`, `i18next-pseudo`, `idb`, `identity-obj-proxy`, `ignore`, `immer`, `immutable`, `imports-loader`, `infinite-viewer`, `ini`, `is-hotkey`, `ix`, `jest`, `jest-canvas-mock`, `jest-canvas-mock-compare`, `jest-date-mock`, `jest-editor-support`, `jest-environment-jsdom`, `jest-fail-on-console`, `jest-junit`, `jest-matcher-utils`, `jest-monocart-coverage`, `jest-snapshot`, `jest-watch-typeahead`, `jimp`, `jquery`, `js-yaml`, `json-schema-library`, `json-schema-to-typescript`, `json-source-map`, `kbar`, `knip`, `known-css-properties`, `load-grunt-config`, `lodash`, `logfmt`, `lossless-json`, `lru-cache`, `madge`, `marked`, `marked-mangle`, `memfs`, `memoize-one`, `mermaid`, `micro-memoize`, `mjml`, `ml-regression-polynomial`, `ml-regression-simple-linear`, `moment`, `monaco-editor`, `monocart-coverage-reports`, `moveable`, `msw`, `msw-storybook-addon`, `mutationobserver-shim`, `nanoid`, `node-forge`, `nx`, `ol`, `ol-ext`, `ol-mapbox-style`, `open`, `openapi-types`, `ora`, `oxfmt`, `papaparse`, `pdf-parse`, `pluralize`, `pmtiles`, `prismjs`, `prom-client`, `publint`, `re-resizable`, `react-calendar`, `react-codemirror-merge`, `react-colorful`, `react-custom-scrollbars-2`, `react-draggable`, `react-dropzone`, `react-element-to-jsx-string`, `react-highlight-words`, `react-inlinesvg`, `react-loading-skeleton`, `react-moveable`, `react-redux`, `react-refresh`, `react-resizable`, `react-router-dom`, `react-router-dom-v5-compat`, `react-select`, `react-select-event`, `react-split-pane`, `react-table`, `react-transition-group`, `react-use`, `react-virtual`, `react-virtualized-auto-sizer`, `react-window`, `react-window-infinite-loader`, `reduce-reducers`, `redux`, `redux-mock-store`, `redux-thunk`, `replace-in-file-webpack-plugin`, `reselect`, `rimraf`, `rolldown`, `rolldown-plugin-dts`, `rollup-plugin-copy`, `rspack-manifest-plugin`, `sass`, `selecto`, `semver`, `slate`, `slate-plain-serializer`, `slate-react`, `sql-formatter-plus`, `storybook`, `storybook-react-rsbuild`, `string-hash`, `style-loader`, `supports-color`, `swagger-ui-react`, `swc-loader`, `systemjs`, `terser-webpack-plugin`, `testing-library-selector`, `tinycolor2`, `ts-checker-rspack-plugin`, `ts-morph`, `ts-node`, `tslib`, `tsx`, `type-fest`, `typescript`, `uplot`, `uwrap`, `vis-data`, `vis-network`, `wait-on`, `webpack`, `webpack-bundle-analyzer`, `webpack-cli`, `webpack-merge`, `webpack-virtual-modules`, `webpackbar`, `whatwg-fetch`, `xss`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/grafana/grafana.git
cd grafana
git checkout afa73bbc3b76b12563c8b900b10badc85c727e63
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
