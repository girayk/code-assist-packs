# Amund211/prism

The scan reported no problems. 87 of the 300 checks stayed open.

| | |
|---|---|
| Project | [Amund211/prism](https://github.com/Amund211/prism) |
| Commit | [`97db4fb`](https://github.com/Amund211/prism/tree/97db4fb838a7754709d13012c83440ac158fcd24) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 157 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 300 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 211 | The code follows the rule |
| Open | 87 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **300** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Amund211__prism.csv](Amund211__prism.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 85 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **87** | |

<details>
<summary>All 87 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-007` | [rainbow/src/routes/\_\_root.tsx:10](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/__root.tsx#L10) | A condition decides whether react#default.lazy runs |
| 2 | `REACT-007` | [rainbow/src/routes/\_\_root.tsx:21](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/__root.tsx#L21) | A condition decides whether react#default.lazy runs |
| 3 | `REACT-013` | [rainbow/src/hooks/useLocalStorage.ts:82](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/hooks/useLocalStorage.ts#L82) | Unresolved argument of react#default.useSyncExternalStore |
| 4 | `REACT-013` | [rainbow/src/hooks/useNow.ts:111](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/hooks/useNow.ts#L111) | Unresolved argument of react#default.useSyncExternalStore |
| 5 | `REACT-014` | [rainbow/src/hooks/useLocalStorage.ts:82](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/hooks/useLocalStorage.ts#L82) | Unresolved argument of react#default.useSyncExternalStore |
| 6 | `REACT-014` | [rainbow/src/hooks/useNow.ts:111](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/hooks/useNow.ts#L111) | Unresolved argument of react#default.useSyncExternalStore |
| 7 | `TQ-QUERY-001` | [rainbow/src/charts/history/chart.tsx:379](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/charts/history/chart.tsx#L379) | Unresolved argument of @tanstack/react-query#useQuery |
| 8 | `TQ-QUERY-001` | [rainbow/src/components/AccountSettings.tsx:55](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L55) | Unresolved argument of @tanstack/react-query#useQuery |
| 9 | `TQ-QUERY-001` | [rainbow/src/routes/session/$uuid.tsx:192](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L192) | Unresolved argument of @tanstack/react-query#useQuery |
| 10 | `TQ-QUERY-001` | [rainbow/src/routes/session/$uuid.tsx:201](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L201) | Unresolved argument of @tanstack/react-query#useQuery |
| 11 | `TQ-QUERY-001` | [rainbow/src/routes/session/$uuid.tsx:677](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L677) | Unresolved argument of @tanstack/react-query#useQuery |
| 12 | `TQ-QUERY-001` | [rainbow/src/routes/session/$uuid.tsx:1086](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L1086) | Unresolved argument of @tanstack/react-query#useQuery |
| 13 | `TQ-QUERY-001` | [rainbow/src/routes/wrapped/$uuid.tsx:2027](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/wrapped/%24uuid.tsx#L2027) | Unresolved argument of @tanstack/react-query#useQuery |
| 14 | `TQ-QUERY-006` | [rainbow/src/charts/history/chart.tsx:379](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/charts/history/chart.tsx#L379) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 15 | `TQ-QUERY-006` | [rainbow/src/components/AccountSettings.tsx:41](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L41) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [rainbow/src/components/AccountSettings.tsx:55](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L55) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-006` | [rainbow/src/routes/session/$uuid.tsx:192](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L192) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [rainbow/src/routes/session/$uuid.tsx:201](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L201) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 19 | `TQ-QUERY-006` | [rainbow/src/routes/session/$uuid.tsx:677](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L677) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-006` | [rainbow/src/routes/session/$uuid.tsx:1086](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L1086) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 21 | `TQ-QUERY-006` | [rainbow/src/routes/session/$uuid\_.detail.tsx:2228](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid_.detail.tsx#L2228) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [rainbow/src/routes/wrapped/$uuid.tsx:2027](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/wrapped/%24uuid.tsx#L2027) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-007` | [rainbow/src/charts/history/chart.tsx:219](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/charts/history/chart.tsx#L219) | Cannot verify @tanstack/react-query#useQueries queries |
| 24 | `TQ-QUERY-007` | [rainbow/src/queries/username.ts:74](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/queries/username.ts#L74) | Cannot verify @tanstack/react-query#useQueries queries |
| 25 | `TQ-QUERY-012` | [rainbow/src/charts/history/chart.tsx:379](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/charts/history/chart.tsx#L379) | Cannot verify @tanstack/react-query#useQuery enabled |
| 26 | `TQ-QUERY-012` | [rainbow/src/components/AccountSettings.tsx:41](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-012` | [rainbow/src/components/AccountSettings.tsx:55](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L55) | Cannot verify @tanstack/react-query#useQuery enabled |
| 28 | `TQ-QUERY-012` | [rainbow/src/routes/session/$uuid.tsx:192](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L192) | Cannot verify @tanstack/react-query#useQuery enabled |
| 29 | `TQ-QUERY-012` | [rainbow/src/routes/session/$uuid.tsx:201](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L201) | Cannot verify @tanstack/react-query#useQuery enabled |
| 30 | `TQ-QUERY-012` | [rainbow/src/routes/session/$uuid.tsx:677](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L677) | Cannot verify @tanstack/react-query#useQuery enabled |
| 31 | `TQ-QUERY-012` | [rainbow/src/routes/session/$uuid.tsx:1086](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L1086) | Cannot verify @tanstack/react-query#useQuery enabled |
| 32 | `TQ-QUERY-012` | [rainbow/src/routes/session/$uuid\_.detail.tsx:2228](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid_.detail.tsx#L2228) | Cannot verify @tanstack/react-query#useQuery enabled |
| 33 | `TQ-QUERY-012` | [rainbow/src/routes/wrapped/$uuid.tsx:2027](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/wrapped/%24uuid.tsx#L2027) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-014` | [rainbow/src/charts/history/chart.tsx:379](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/charts/history/chart.tsx#L379) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 35 | `TQ-QUERY-014` | [rainbow/src/components/AccountSettings.tsx:41](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L41) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 36 | `TQ-QUERY-014` | [rainbow/src/components/AccountSettings.tsx:55](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L55) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 37 | `TQ-QUERY-014` | [rainbow/src/routes/session/$uuid.tsx:192](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L192) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 38 | `TQ-QUERY-014` | [rainbow/src/routes/session/$uuid.tsx:201](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L201) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 39 | `TQ-QUERY-014` | [rainbow/src/routes/session/$uuid.tsx:677](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L677) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 40 | `TQ-QUERY-014` | [rainbow/src/routes/session/$uuid.tsx:1086](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L1086) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 41 | `TQ-QUERY-014` | [rainbow/src/routes/session/$uuid\_.detail.tsx:2228](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid_.detail.tsx#L2228) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 42 | `TQ-QUERY-014` | [rainbow/src/routes/wrapped/$uuid.tsx:2027](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/wrapped/%24uuid.tsx#L2027) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 43 | `TQ-QUERY-015` | [rainbow/src/charts/history/chart.tsx:379](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/charts/history/chart.tsx#L379) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 44 | `TQ-QUERY-015` | [rainbow/src/components/AccountSettings.tsx:41](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L41) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 45 | `TQ-QUERY-015` | [rainbow/src/components/AccountSettings.tsx:55](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L55) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 46 | `TQ-QUERY-015` | [rainbow/src/routes/session/$uuid.tsx:192](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L192) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 47 | `TQ-QUERY-015` | [rainbow/src/routes/session/$uuid.tsx:201](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L201) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 48 | `TQ-QUERY-015` | [rainbow/src/routes/session/$uuid.tsx:677](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L677) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 49 | `TQ-QUERY-015` | [rainbow/src/routes/session/$uuid.tsx:1086](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L1086) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 50 | `TQ-QUERY-015` | [rainbow/src/routes/session/$uuid\_.detail.tsx:2228](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid_.detail.tsx#L2228) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 51 | `TQ-QUERY-015` | [rainbow/src/routes/wrapped/$uuid.tsx:2027](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/wrapped/%24uuid.tsx#L2027) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 52 | `TQ-QUERY-016` | [rainbow/src/charts/history/chart.tsx:379](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/charts/history/chart.tsx#L379) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 53 | `TQ-QUERY-016` | [rainbow/src/components/AccountSettings.tsx:41](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L41) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 54 | `TQ-QUERY-016` | [rainbow/src/components/AccountSettings.tsx:55](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L55) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 55 | `TQ-QUERY-016` | [rainbow/src/routes/session/$uuid.tsx:192](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L192) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 56 | `TQ-QUERY-016` | [rainbow/src/routes/session/$uuid.tsx:201](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L201) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 57 | `TQ-QUERY-016` | [rainbow/src/routes/session/$uuid.tsx:677](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L677) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 58 | `TQ-QUERY-016` | [rainbow/src/routes/session/$uuid.tsx:1086](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L1086) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 59 | `TQ-QUERY-016` | [rainbow/src/routes/session/$uuid\_.detail.tsx:2228](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid_.detail.tsx#L2228) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 60 | `TQ-QUERY-016` | [rainbow/src/routes/wrapped/$uuid.tsx:2027](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/wrapped/%24uuid.tsx#L2027) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 61 | `TQ-QUERY-017` | [rainbow/src/charts/history/chart.tsx:379](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/charts/history/chart.tsx#L379) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 62 | `TQ-QUERY-017` | [rainbow/src/components/AccountSettings.tsx:41](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L41) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 63 | `TQ-QUERY-017` | [rainbow/src/components/AccountSettings.tsx:55](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L55) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 64 | `TQ-QUERY-017` | [rainbow/src/routes/session/$uuid.tsx:192](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L192) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 65 | `TQ-QUERY-017` | [rainbow/src/routes/session/$uuid.tsx:201](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L201) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 66 | `TQ-QUERY-017` | [rainbow/src/routes/session/$uuid.tsx:677](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L677) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 67 | `TQ-QUERY-017` | [rainbow/src/routes/session/$uuid.tsx:1086](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L1086) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 68 | `TQ-QUERY-017` | [rainbow/src/routes/session/$uuid\_.detail.tsx:2228](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid_.detail.tsx#L2228) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 69 | `TQ-QUERY-017` | [rainbow/src/routes/wrapped/$uuid.tsx:2027](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/wrapped/%24uuid.tsx#L2027) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 70 | `TQ-QUERY-019` | [rainbow/src/charts/history/chart.tsx:379](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/charts/history/chart.tsx#L379) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 71 | `TQ-QUERY-019` | [rainbow/src/components/AccountSettings.tsx:41](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L41) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 72 | `TQ-QUERY-019` | [rainbow/src/components/AccountSettings.tsx:55](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/AccountSettings.tsx#L55) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 73 | `TQ-QUERY-019` | [rainbow/src/routes/session/$uuid.tsx:192](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L192) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 74 | `TQ-QUERY-019` | [rainbow/src/routes/session/$uuid.tsx:201](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L201) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 75 | `TQ-QUERY-019` | [rainbow/src/routes/session/$uuid.tsx:677](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L677) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 76 | `TQ-QUERY-019` | [rainbow/src/routes/session/$uuid.tsx:1086](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L1086) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 77 | `TQ-QUERY-019` | [rainbow/src/routes/session/$uuid\_.detail.tsx:2228](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid_.detail.tsx#L2228) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 78 | `TQ-QUERY-019` | [rainbow/src/routes/wrapped/$uuid.tsx:2027](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/wrapped/%24uuid.tsx#L2027) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 79 | `TQ-ROUTER-004` | [rainbow/src/createRouter.ts:7](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/createRouter.ts#L7) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 80 | `TQ-ROUTER-005` | [rainbow/src/App.tsx:39](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/App.tsx#L39) | Cannot verify @tanstack/react-router#RouterProvider router |
| 81 | `TQ-ROUTER-007` | [rainbow/src/components/Layout.tsx:42](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/components/Layout.tsx#L42) | Unresolved argument of @tanstack/react-router#createLink |
| 82 | `TQ-ROUTER-007` | [rainbow/src/routes/history.explore.tsx:82](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/history.explore.tsx#L82) | Unresolved argument of @tanstack/react-router#createLink |
| 83 | `TQ-ROUTER-007` | [rainbow/src/routes/history.explore.tsx:83](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/history.explore.tsx#L83) | Unresolved argument of @tanstack/react-router#createLink |
| 84 | `TQ-ROUTER-007` | [rainbow/src/routes/history.explore.tsx:84](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/history.explore.tsx#L84) | Unresolved argument of @tanstack/react-router#createLink |
| 85 | `TQ-ROUTER-007` | [rainbow/src/routes/index.tsx:15](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/index.tsx#L15) | Unresolved argument of @tanstack/react-router#createLink |
| 86 | `TQ-ROUTER-007` | [rainbow/src/routes/session/$uuid.tsx:130](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L130) | Unresolved argument of @tanstack/react-router#createLink |
| 87 | `TQ-ROUTER-007` | [rainbow/src/routes/session/$uuid.tsx:131](https://github.com/Amund211/prism/blob/97db4fb838a7754709d13012c83440ac158fcd24/rainbow/src/routes/session/%24uuid.tsx#L131) | Unresolved argument of @tanstack/react-router#createLink |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.108.7 | 0 | 60 | 72 | 0 |
| `react` | 19.3.1 | 0 | 70 | 6 | 0 |
| `vitest` | 5.1.2 | 0 | 29 | 0 | 0 |
| `@tanstack/react-router` | 1.171.0 | 0 | 18 | 9 | 0 |
| `zod` | 4.6.7 | 0 | 22 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 10 | 0 | 2 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| `playwright` | 1.65.1 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **211** | **87** | **2** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 4 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 2 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 12 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 14 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 36 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 4 | 7 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 8 | 9 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 9 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 9 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 9 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 9 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 9 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 9 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-007`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/link.tsx#L810-L827) | 0 | 1 | 7 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 14 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 7 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 12 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 3 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 7 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `playwright`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@emotion/react`, `@emotion/styled`, `@fontsource/roboto`, `@mui/icons-material`, `@mui/material`, `@mui/x-date-pickers`, `@rolldown/plugin-babel`, `@sentry/react`, `@sentry/vite-plugin`, `@tanstack/eslint-plugin-query`, `@tanstack/react-query-devtools`, `@tanstack/react-query-persist-client`, `@tanstack/react-router-devtools`, `@tanstack/router-plugin`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `babel-plugin-react-compiler`, `dayjs`, `html-to-image`, `idb-keyval`, `knip`, `msw`, `npm-run-all2`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `react-window`, `recharts`, `typescript`, `ua-parser-js`, `vite-plugin-react-click-to-component`, `vitest-browser-react`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Amund211/prism.git
cd prism
git checkout 97db4fb838a7754709d13012c83440ac158fcd24
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
