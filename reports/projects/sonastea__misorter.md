# sonastea/misorter

The scan reported no problems. 230 of the 480 checks stayed open.

| | |
|---|---|
| Project | [sonastea/misorter](https://github.com/sonastea/misorter) |
| Commit | [`4068143`](https://github.com/sonastea/misorter/tree/406814315d0299b081cd7e0114ff2772db1ad0b7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 181 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 480 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 241 | The code follows the rule |
| Open | 230 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **480** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sonastea__misorter.csv](sonastea__misorter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 195 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 35 | It is added in a way that the source does not show completely. |
| **Total** | **230** | |

<details>
<summary>All 230 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-006` | [src/backend/auth.ts:167](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/auth.ts#L167) | Cannot verify jose#createLocalJWKSet keys |
| 2 | `REACT-DOM-001` | [src/client/main.tsx:37](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/client/main.tsx#L37) | A condition decides whether react-dom/client#createRoot runs |
| 3 | `TQ-QUERY-001` | [src/components/Sort.tsx:201](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/Sort.tsx#L201) | Unresolved argument of @tanstack/react-query#useMutation |
| 4 | `TQ-QUERY-001` | [src/components/admin/ActivityPanel.tsx:42](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/ActivityPanel.tsx#L42) | Unresolved argument of @tanstack/react-query#useQuery |
| 5 | `TQ-QUERY-001` | [src/components/admin/NoticeManager.tsx:121](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/NoticeManager.tsx#L121) | Unresolved argument of @tanstack/react-query#useMutation |
| 6 | `TQ-QUERY-001` | [src/components/admin/NoticeManager.tsx:125](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/NoticeManager.tsx#L125) | Unresolved argument of @tanstack/react-query#useMutation |
| 7 | `TQ-QUERY-001` | [src/components/admin/TrendingRefreshButton.tsx:72](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/TrendingRefreshButton.tsx#L72) | Unresolved argument of @tanstack/react-query#useMutation |
| 8 | `TQ-QUERY-001` | [src/routes/\_authenticated/\_admin/admin/dashboard.tsx:184](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/_authenticated/_admin/admin/dashboard.tsx#L184) | Unresolved argument of @tanstack/react-query#useMutation |
| 9 | `TQ-QUERY-001` | [src/routes/\_authenticated/\_admin/admin/dashboard.tsx:191](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/_authenticated/_admin/admin/dashboard.tsx#L191) | Unresolved argument of @tanstack/react-query#useMutation |
| 10 | `TQ-QUERY-001` | [src/routes/index.tsx:163](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L163) | Unresolved argument of @tanstack/react-query#useMutation |
| 11 | `TQ-QUERY-001` | [src/routes/index.tsx:177](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L177) | Unresolved argument of @tanstack/react-query#useMutation |
| 12 | `TQ-QUERY-002` | [src/client/main.tsx:40](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/client/main.tsx#L40) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 13 | `TQ-QUERY-006` | [src/components/NoticeBanner.tsx:73](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/NoticeBanner.tsx#L73) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-006` | [src/components/admin/ActivityPanel.tsx:42](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/ActivityPanel.tsx#L42) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 15 | `TQ-QUERY-006` | [src/components/admin/NoticeManager.tsx:307](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/NoticeManager.tsx#L307) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [src/components/admin/TrendingRefreshButton.tsx:68](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/TrendingRefreshButton.tsx#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-006` | [src/routes/\_authenticated/\_admin/admin/dashboard.tsx:148](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/_authenticated/_admin/admin/dashboard.tsx#L148) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [src/routes/index.tsx:150](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L150) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 19 | `TQ-QUERY-006` | [src/routes/index.tsx:157](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L157) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-012` | [src/components/NoticeBanner.tsx:73](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/NoticeBanner.tsx#L73) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-012` | [src/components/admin/ActivityPanel.tsx:42](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/ActivityPanel.tsx#L42) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [src/components/admin/NoticeManager.tsx:307](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/NoticeManager.tsx#L307) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [src/components/admin/TrendingRefreshButton.tsx:68](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/TrendingRefreshButton.tsx#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [src/routes/\_authenticated/\_admin/admin/dashboard.tsx:148](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/_authenticated/_admin/admin/dashboard.tsx#L148) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-012` | [src/routes/index.tsx:150](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L150) | Cannot verify @tanstack/react-query#useQuery enabled |
| 26 | `TQ-QUERY-012` | [src/routes/index.tsx:157](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L157) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-014` | [src/components/NoticeBanner.tsx:73](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/NoticeBanner.tsx#L73) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 28 | `TQ-QUERY-014` | [src/components/admin/ActivityPanel.tsx:42](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/ActivityPanel.tsx#L42) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 29 | `TQ-QUERY-014` | [src/components/admin/NoticeManager.tsx:307](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/NoticeManager.tsx#L307) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 30 | `TQ-QUERY-014` | [src/components/admin/TrendingRefreshButton.tsx:68](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/TrendingRefreshButton.tsx#L68) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 31 | `TQ-QUERY-014` | [src/routes/\_authenticated/\_admin/admin/dashboard.tsx:148](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/_authenticated/_admin/admin/dashboard.tsx#L148) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 32 | `TQ-QUERY-014` | [src/routes/index.tsx:150](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L150) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 33 | `TQ-QUERY-014` | [src/routes/index.tsx:157](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L157) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 34 | `TQ-QUERY-015` | [src/components/NoticeBanner.tsx:73](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/NoticeBanner.tsx#L73) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 35 | `TQ-QUERY-015` | [src/components/Sort.tsx:201](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/Sort.tsx#L201) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 36 | `TQ-QUERY-015` | [src/components/SupportFormContent.tsx:33](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/SupportFormContent.tsx#L33) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 37 | `TQ-QUERY-015` | [src/components/admin/ActivityPanel.tsx:42](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/ActivityPanel.tsx#L42) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 38 | `TQ-QUERY-015` | [src/components/admin/NoticeManager.tsx:121](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/NoticeManager.tsx#L121) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 39 | `TQ-QUERY-015` | [src/components/admin/NoticeManager.tsx:125](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/NoticeManager.tsx#L125) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 40 | `TQ-QUERY-015` | [src/components/admin/NoticeManager.tsx:307](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/NoticeManager.tsx#L307) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 41 | `TQ-QUERY-015` | [src/components/admin/TrendingRefreshButton.tsx:68](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/TrendingRefreshButton.tsx#L68) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 42 | `TQ-QUERY-015` | [src/components/admin/TrendingRefreshButton.tsx:72](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/TrendingRefreshButton.tsx#L72) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 43 | `TQ-QUERY-015` | [src/routes/\_authenticated/\_admin/admin/dashboard.tsx:148](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/_authenticated/_admin/admin/dashboard.tsx#L148) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 44 | `TQ-QUERY-015` | [src/routes/\_authenticated/\_admin/admin/dashboard.tsx:184](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/_authenticated/_admin/admin/dashboard.tsx#L184) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 45 | `TQ-QUERY-015` | [src/routes/\_authenticated/\_admin/admin/dashboard.tsx:191](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/_authenticated/_admin/admin/dashboard.tsx#L191) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 46 | `TQ-QUERY-015` | [src/routes/index.tsx:150](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L150) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 47 | `TQ-QUERY-015` | [src/routes/index.tsx:157](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L157) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 48 | `TQ-QUERY-015` | [src/routes/index.tsx:163](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L163) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 49 | `TQ-QUERY-015` | [src/routes/index.tsx:177](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L177) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 50 | `TQ-QUERY-016` | [src/components/NoticeBanner.tsx:73](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/NoticeBanner.tsx#L73) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 51 | `TQ-QUERY-016` | [src/components/admin/ActivityPanel.tsx:42](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/ActivityPanel.tsx#L42) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 52 | `TQ-QUERY-016` | [src/components/admin/NoticeManager.tsx:307](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/NoticeManager.tsx#L307) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 53 | `TQ-QUERY-016` | [src/components/admin/TrendingRefreshButton.tsx:68](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/TrendingRefreshButton.tsx#L68) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 54 | `TQ-QUERY-016` | [src/routes/\_authenticated/\_admin/admin/dashboard.tsx:148](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/_authenticated/_admin/admin/dashboard.tsx#L148) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 55 | `TQ-QUERY-016` | [src/routes/index.tsx:150](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L150) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 56 | `TQ-QUERY-016` | [src/routes/index.tsx:157](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L157) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 57 | `TQ-QUERY-017` | [src/components/NoticeBanner.tsx:73](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/NoticeBanner.tsx#L73) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 58 | `TQ-QUERY-017` | [src/components/admin/ActivityPanel.tsx:42](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/ActivityPanel.tsx#L42) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 59 | `TQ-QUERY-017` | [src/components/admin/NoticeManager.tsx:307](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/NoticeManager.tsx#L307) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 60 | `TQ-QUERY-017` | [src/components/admin/TrendingRefreshButton.tsx:68](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/TrendingRefreshButton.tsx#L68) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 61 | `TQ-QUERY-017` | [src/routes/\_authenticated/\_admin/admin/dashboard.tsx:148](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/_authenticated/_admin/admin/dashboard.tsx#L148) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 62 | `TQ-QUERY-017` | [src/routes/index.tsx:150](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L150) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 63 | `TQ-QUERY-017` | [src/routes/index.tsx:157](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L157) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 64 | `TQ-QUERY-019` | [src/components/NoticeBanner.tsx:73](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/NoticeBanner.tsx#L73) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 65 | `TQ-QUERY-019` | [src/components/admin/ActivityPanel.tsx:42](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/ActivityPanel.tsx#L42) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 66 | `TQ-QUERY-019` | [src/components/admin/NoticeManager.tsx:307](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/NoticeManager.tsx#L307) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 67 | `TQ-QUERY-019` | [src/components/admin/TrendingRefreshButton.tsx:68](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/admin/TrendingRefreshButton.tsx#L68) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 68 | `TQ-QUERY-019` | [src/routes/\_authenticated/\_admin/admin/dashboard.tsx:148](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/_authenticated/_admin/admin/dashboard.tsx#L148) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 69 | `TQ-QUERY-019` | [src/routes/index.tsx:150](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L150) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 70 | `TQ-QUERY-019` | [src/routes/index.tsx:157](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/routes/index.tsx#L157) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 71 | `TQ-ROUTER-004` | [src/client/main.tsx:14](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/client/main.tsx#L14) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 72 | `TQ-ROUTER-005` | [src/client/main.tsx:41](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/client/main.tsx#L41) | Cannot verify @tanstack/react-router#RouterProvider router |
| 73 | `TQ-ROUTER-018` | [src/client/main.tsx:14](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/client/main.tsx#L14) | Cannot verify @tanstack/react-router#createRouter parseSearch, stringifySearch |
| 74 | `TRPC-009` | [src/backend/trpc.ts:10](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/trpc.ts#L10) | Cannot verify @trpc/server#initTRPC.context transformer |
| 75 | `TRPC-010` | [src/backend/router/listing.ts:717](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L717) | A condition decides whether @trpc/server#TRPCError runs |
| 76 | `TRPC-010` | [src/backend/router/listing.ts:763](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L763) | A condition decides whether @trpc/server#TRPCError runs |
| 77 | `TRPC-010` | [src/backend/router/listing.ts:770](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L770) | A condition decides whether @trpc/server#TRPCError runs |
| 78 | `TRPC-010` | [src/backend/router/notice.ts:207](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L207) | A condition decides whether @trpc/server#TRPCError runs |
| 79 | `TRPC-010` | [src/backend/router/notice.ts:238](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L238) | A condition decides whether @trpc/server#TRPCError runs |
| 80 | `TRPC-010` | [src/backend/router/notice.ts:269](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L269) | A condition decides whether @trpc/server#TRPCError runs |
| 81 | `TRPC-010` | [src/backend/router/support.ts:146](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L146) | A condition decides whether @trpc/server#TRPCError runs |
| 82 | `TRPC-010` | [src/backend/router/support.ts:154](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L154) | A condition decides whether @trpc/server#TRPCError runs |
| 83 | `TRPC-010` | [src/backend/router/twitch.ts:18](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L18) | A condition decides whether @trpc/server#TRPCError runs |
| 84 | `TRPC-010` | [src/backend/router/twitch.ts:77](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L77) | A condition decides whether @trpc/server#TRPCError runs |
| 85 | `TRPC-010` | [src/backend/router/twitch.ts:86](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L86) | A condition decides whether @trpc/server#TRPCError runs |
| 86 | `TRPC-011` | [src/backend/router/listing.ts:717](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L717) | A condition decides whether @trpc/server#TRPCError runs |
| 87 | `TRPC-011` | [src/backend/router/listing.ts:763](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L763) | A condition decides whether @trpc/server#TRPCError runs |
| 88 | `TRPC-011` | [src/backend/router/listing.ts:770](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L770) | A condition decides whether @trpc/server#TRPCError runs |
| 89 | `TRPC-011` | [src/backend/router/notice.ts:207](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L207) | A condition decides whether @trpc/server#TRPCError runs |
| 90 | `TRPC-011` | [src/backend/router/notice.ts:238](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L238) | A condition decides whether @trpc/server#TRPCError runs |
| 91 | `TRPC-011` | [src/backend/router/notice.ts:269](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L269) | A condition decides whether @trpc/server#TRPCError runs |
| 92 | `TRPC-011` | [src/backend/router/support.ts:146](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L146) | A condition decides whether @trpc/server#TRPCError runs |
| 93 | `TRPC-011` | [src/backend/router/support.ts:154](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L154) | A condition decides whether @trpc/server#TRPCError runs |
| 94 | `TRPC-011` | [src/backend/router/twitch.ts:18](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L18) | A condition decides whether @trpc/server#TRPCError runs |
| 95 | `TRPC-011` | [src/backend/router/twitch.ts:77](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L77) | A condition decides whether @trpc/server#TRPCError runs |
| 96 | `TRPC-011` | [src/backend/router/twitch.ts:86](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L86) | A condition decides whether @trpc/server#TRPCError runs |
| 97 | `TRPC-012` | [src/backend/router/listing.ts:717](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L717) | A condition decides whether @trpc/server#TRPCError runs |
| 98 | `TRPC-012` | [src/backend/router/listing.ts:763](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L763) | A condition decides whether @trpc/server#TRPCError runs |
| 99 | `TRPC-012` | [src/backend/router/listing.ts:770](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L770) | A condition decides whether @trpc/server#TRPCError runs |
| 100 | `TRPC-012` | [src/backend/router/notice.ts:207](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L207) | A condition decides whether @trpc/server#TRPCError runs |
| 101 | `TRPC-012` | [src/backend/router/notice.ts:238](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L238) | A condition decides whether @trpc/server#TRPCError runs |
| 102 | `TRPC-012` | [src/backend/router/notice.ts:269](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L269) | A condition decides whether @trpc/server#TRPCError runs |
| 103 | `TRPC-012` | [src/backend/router/support.ts:146](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L146) | A condition decides whether @trpc/server#TRPCError runs |
| 104 | `TRPC-012` | [src/backend/router/support.ts:154](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L154) | A condition decides whether @trpc/server#TRPCError runs |
| 105 | `TRPC-012` | [src/backend/router/twitch.ts:18](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L18) | A condition decides whether @trpc/server#TRPCError runs |
| 106 | `TRPC-012` | [src/backend/router/twitch.ts:77](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L77) | A condition decides whether @trpc/server#TRPCError runs |
| 107 | `TRPC-012` | [src/backend/router/twitch.ts:86](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L86) | A condition decides whether @trpc/server#TRPCError runs |
| 108 | `VALIBOT-006` | [src/backend/admin-audit.ts:39](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/admin-audit.ts#L39) | Cannot verify valibot#safeParse ~run |
| 109 | `VALIBOT-006` | [src/backend/admin-audit.ts:82](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/admin-audit.ts#L82) | Cannot verify valibot#parse ~run |
| 110 | `VALIBOT-006` | [src/backend/router/listing.ts:189](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L189) | Cannot verify valibot#safeParse ~run |
| 111 | `VALIBOT-006` | [src/backend/router/listing.ts:196](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L196) | Cannot verify valibot#safeParse ~run |
| 112 | `VALIBOT-006` | [src/backend/router/listing.ts:560](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L560) | Cannot verify valibot#is ~run |
| 113 | `VALIBOT-006` | [src/backend/router/listing.ts:663](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L663) | Cannot verify valibot#safeParse ~run |
| 114 | `VALIBOT-006` | [src/backend/router/notice.ts:187](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L187) | A condition decides whether valibot#safeParse runs |
| 115 | `VALIBOT-006` | [src/backend/signoz.ts:35](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/signoz.ts#L35) | Cannot verify valibot#parse ~run |
| 116 | `VALIBOT-006` | [src/components/ListTitleEdit.tsx:29](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/ListTitleEdit.tsx#L29) | Cannot verify valibot#safeParse ~run |
| 117 | `VALIBOT-006` | [src/components/Setup.tsx:302](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/components/Setup.tsx#L302) | Cannot verify valibot#safeParse ~run |
| 118 | `VALIBOT-006` | [src/utils/ip.ts:5](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/ip.ts#L5) | Cannot verify valibot#is ~run |
| 119 | `VALIBOT-006` | [src/utils/list-transfer/parse.ts:57](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/parse.ts#L57) | Cannot verify valibot#safeParse ~run |
| 120 | `VALIBOT-006` | [src/utils/list-transfer/schema.ts:248](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L248) | Cannot verify valibot#safeParse ~run |
| 121 | `VALIBOT-006` | [src/utils/list-transfer/schema.ts:253](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L253) | Cannot verify valibot#safeParse ~run |
| 122 | `VALIBOT-006` | [src/utils/rate-limit.ts:17](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/rate-limit.ts#L17) | Cannot verify valibot#is ~run |
| 123 | `VALIBOT-006` | [tests/api/support.test.ts:122](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/tests/api/support.test.ts#L122) | Cannot verify valibot#parse ~run |
| 124 | `VALIBOT-006` | [tests/api/support.test.ts:142](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/tests/api/support.test.ts#L142) | Cannot verify valibot#safeParse ~run |
| 125 | `VALIBOT-006` | [tests/api/support.test.ts:146](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/tests/api/support.test.ts#L146) | Cannot verify valibot#parse ~run |
| 126 | `VALIBOT-006` | [tests/api/support.test.ts:168](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/tests/api/support.test.ts#L168) | Cannot verify valibot#safeParse ~run |
| 127 | `VALIBOT-006` | [tests/api/support.test.ts:171](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/tests/api/support.test.ts#L171) | Cannot verify valibot#safeParse ~run |
| 128 | `VALIBOT-006` | [tests/api/support.test.ts:180](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/tests/api/support.test.ts#L180) | Cannot verify valibot#safeParse ~run |
| 129 | `VALIBOT-006` | [tests/list-transfer/contract.test.ts:301](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/tests/list-transfer/contract.test.ts#L301) | Cannot verify valibot#safeParse ~run |
| 130 | `VALIBOT-006` | [tests/list-transfer/contract.test.ts:305](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/tests/list-transfer/contract.test.ts#L305) | Cannot verify valibot#safeParse ~run |
| 131 | `VALIBOT-006` | [tests/list-transfer/contract.test.ts:398](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/tests/list-transfer/contract.test.ts#L398) | Cannot verify valibot#safeParse ~run |
| 132 | `VALIBOT-007` | [src/backend/admin-audit.ts:10](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/admin-audit.ts#L10) | Cannot verify valibot#pipe ~run |
| 133 | `VALIBOT-007` | [src/backend/admin-audit.ts:11](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/admin-audit.ts#L11) | Cannot verify valibot#pipe ~run |
| 134 | `VALIBOT-007` | [src/backend/admin-audit.ts:13](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/admin-audit.ts#L13) | Cannot verify valibot#pipe ~run |
| 135 | `VALIBOT-007` | [src/backend/admin-audit.ts:39](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/admin-audit.ts#L39) | Cannot verify valibot#pipe ~run |
| 136 | `VALIBOT-007` | [src/backend/router/activity.ts:12](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/activity.ts#L12) | Cannot verify valibot#pipe ~run |
| 137 | `VALIBOT-007` | [src/backend/router/listing.ts:43](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L43) | Cannot verify valibot#pipe ~run |
| 138 | `VALIBOT-007` | [src/backend/router/listing.ts:90](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L90) | Cannot verify valibot#pipe ~run |
| 139 | `VALIBOT-007` | [src/backend/router/listing.ts:169](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L169) | Cannot verify valibot#pipe ~run |
| 140 | `VALIBOT-007` | [src/backend/router/listing.ts:170](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L170) | Cannot verify valibot#pipe ~run |
| 141 | `VALIBOT-007` | [src/backend/router/listing.ts:810](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L810) | Cannot verify valibot#pipe ~run |
| 142 | `VALIBOT-007` | [src/backend/router/listing.ts:814](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L814) | Cannot verify valibot#pipe ~run |
| 143 | `VALIBOT-007` | [src/backend/router/listing.ts:817](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L817) | Cannot verify valibot#pipe ~run |
| 144 | `VALIBOT-007` | [src/backend/router/listing.ts:979](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L979) | Cannot verify valibot#pipe ~run |
| 145 | `VALIBOT-007` | [src/backend/router/notice.ts:34](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L34) | Cannot verify valibot#pipe ~run |
| 146 | `VALIBOT-007` | [src/backend/router/notice.ts:47](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L47) | Cannot verify valibot#pipe ~run |
| 147 | `VALIBOT-007` | [src/backend/router/notice.ts:49](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L49) | Cannot verify valibot#pipe ~run |
| 148 | `VALIBOT-007` | [src/backend/router/support.ts:20](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L20) | Cannot verify valibot#pipe ~run |
| 149 | `VALIBOT-007` | [src/backend/router/support.ts:25](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L25) | Cannot verify valibot#pipe ~run |
| 150 | `VALIBOT-007` | [src/backend/router/support.ts:27](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L27) | Cannot verify valibot#pipe ~run |
| 151 | `VALIBOT-007` | [src/backend/router/twitch.ts:37](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L37) | Cannot verify valibot#pipe ~run |
| 152 | `VALIBOT-007` | [src/backend/router/twitch.ts:38](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L38) | Cannot verify valibot#pipe ~run |
| 153 | `VALIBOT-007` | [src/backend/signoz.ts:5](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/signoz.ts#L5) | Cannot verify valibot#pipe ~run |
| 154 | `VALIBOT-007` | [src/backend/signoz.ts:19](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/signoz.ts#L19) | Cannot verify valibot#pipe ~run |
| 155 | `VALIBOT-007` | [src/utils/ip.ts:5](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/ip.ts#L5) | Cannot verify valibot#pipe ~run |
| 156 | `VALIBOT-007` | [src/utils/list-transfer/schema.ts:52](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L52) | Cannot verify valibot#pipe ~run |
| 157 | `VALIBOT-007` | [src/utils/list-transfer/schema.ts:71](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L71) | Cannot verify valibot#pipe ~run |
| 158 | `VALIBOT-007` | [src/utils/list-transfer/schema.ts:169](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L169) | Cannot verify valibot#pipe ~run |
| 159 | `VALIBOT-007` | [src/utils/list-transfer/schema.ts:174](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L174) | Cannot verify valibot#pipe ~run |
| 160 | `VALIBOT-007` | [src/utils/list-transfer/schema.ts:176](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L176) | Cannot verify valibot#pipe ~run |
| 161 | `VALIBOT-007` | [src/utils/list-transfer/schema.ts:180](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L180) | Cannot verify valibot#pipe ~run |
| 162 | `VALIBOT-007` | [src/utils/list-transfer/schema.ts:203](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L203) | Cannot verify valibot#pipe ~run |
| 163 | `VALIBOT-007` | [src/utils/list-transfer/schema.ts:241](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L241) | Cannot verify valibot#pipe ~run |
| 164 | `VALIBOT-007` | [src/utils/rate-limit.ts:17](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/rate-limit.ts#L17) | Cannot verify valibot#pipe ~run |
| 165 | `VALIBOT-008` | [src/backend/admin-audit.ts:10](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/admin-audit.ts#L10) | Unresolved argument of valibot#pipe |
| 166 | `VALIBOT-008` | [src/backend/admin-audit.ts:11](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/admin-audit.ts#L11) | Unresolved argument of valibot#pipe |
| 167 | `VALIBOT-008` | [src/backend/admin-audit.ts:13](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/admin-audit.ts#L13) | Unresolved argument of valibot#pipe |
| 168 | `VALIBOT-008` | [src/backend/admin-audit.ts:39](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/admin-audit.ts#L39) | Unresolved argument of valibot#pipe |
| 169 | `VALIBOT-008` | [src/backend/router/activity.ts:12](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/activity.ts#L12) | Unresolved argument of valibot#pipe |
| 170 | `VALIBOT-008` | [src/backend/router/listing.ts:43](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L43) | Unresolved argument of valibot#pipe |
| 171 | `VALIBOT-008` | [src/backend/router/listing.ts:90](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L90) | Unresolved argument of valibot#pipe |
| 172 | `VALIBOT-008` | [src/backend/router/listing.ts:169](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L169) | Unresolved argument of valibot#pipe |
| 173 | `VALIBOT-008` | [src/backend/router/listing.ts:170](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L170) | Unresolved argument of valibot#pipe |
| 174 | `VALIBOT-008` | [src/backend/router/listing.ts:810](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L810) | Unresolved argument of valibot#pipe |
| 175 | `VALIBOT-008` | [src/backend/router/listing.ts:814](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L814) | Unresolved argument of valibot#pipe |
| 176 | `VALIBOT-008` | [src/backend/router/listing.ts:817](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L817) | Unresolved argument of valibot#pipe |
| 177 | `VALIBOT-008` | [src/backend/router/listing.ts:979](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L979) | Unresolved argument of valibot#pipe |
| 178 | `VALIBOT-008` | [src/backend/router/notice.ts:34](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L34) | Unresolved argument of valibot#pipe |
| 179 | `VALIBOT-008` | [src/backend/router/notice.ts:47](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L47) | Unresolved argument of valibot#pipe |
| 180 | `VALIBOT-008` | [src/backend/router/notice.ts:49](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L49) | Unresolved argument of valibot#pipe |
| 181 | `VALIBOT-008` | [src/backend/router/support.ts:20](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L20) | Unresolved argument of valibot#pipe |
| 182 | `VALIBOT-008` | [src/backend/router/support.ts:25](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L25) | Unresolved argument of valibot#pipe |
| 183 | `VALIBOT-008` | [src/backend/router/support.ts:27](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L27) | Unresolved argument of valibot#pipe |
| 184 | `VALIBOT-008` | [src/backend/router/twitch.ts:37](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L37) | Unresolved argument of valibot#pipe |
| 185 | `VALIBOT-008` | [src/backend/router/twitch.ts:38](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/twitch.ts#L38) | Unresolved argument of valibot#pipe |
| 186 | `VALIBOT-008` | [src/backend/signoz.ts:5](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/signoz.ts#L5) | Unresolved argument of valibot#pipe |
| 187 | `VALIBOT-008` | [src/backend/signoz.ts:19](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/signoz.ts#L19) | Unresolved argument of valibot#pipe |
| 188 | `VALIBOT-008` | [src/utils/ip.ts:5](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/ip.ts#L5) | Unresolved argument of valibot#pipe |
| 189 | `VALIBOT-008` | [src/utils/list-transfer/schema.ts:52](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L52) | Unresolved argument of valibot#pipe |
| 190 | `VALIBOT-008` | [src/utils/list-transfer/schema.ts:71](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L71) | Unresolved argument of valibot#pipe |
| 191 | `VALIBOT-008` | [src/utils/list-transfer/schema.ts:169](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L169) | Unresolved argument of valibot#pipe |
| 192 | `VALIBOT-008` | [src/utils/list-transfer/schema.ts:174](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L174) | Unresolved argument of valibot#pipe |
| 193 | `VALIBOT-008` | [src/utils/list-transfer/schema.ts:176](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L176) | Unresolved argument of valibot#pipe |
| 194 | `VALIBOT-008` | [src/utils/list-transfer/schema.ts:180](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L180) | Unresolved argument of valibot#pipe |
| 195 | `VALIBOT-008` | [src/utils/list-transfer/schema.ts:203](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L203) | Unresolved argument of valibot#pipe |
| 196 | `VALIBOT-008` | [src/utils/list-transfer/schema.ts:241](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L241) | Unresolved argument of valibot#pipe |
| 197 | `VALIBOT-008` | [src/utils/rate-limit.ts:17](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/rate-limit.ts#L17) | Unresolved argument of valibot#pipe |
| 198 | `VALIBOT-009` | [src/backend/admin-audit.ts:10](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/admin-audit.ts#L10) | Unresolved argument of valibot#regex |
| 199 | `VALIBOT-009` | [src/backend/signoz.ts:19](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/signoz.ts#L19) | Unresolved argument of valibot#regex |
| 200 | `VALIBOT-009` | [src/utils/list-transfer/schema.ts:174](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L174) | Unresolved argument of valibot#regex |
| 201 | `VALIBOT-009` | [src/utils/list-transfer/schema.ts:176](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L176) | Unresolved argument of valibot#regex |
| 202 | `VALIBOT-010` | [src/utils/list-transfer/schema.ts:74](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L74) | Unresolved argument of valibot#maxLength |
| 203 | `VALIBOT-010` | [src/utils/list-transfer/schema.ts:243](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L243) | Unresolved argument of valibot#maxLength |
| 204 | `VALIBOT-011` | [src/backend/router/notice.ts:39](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L39) | Unresolved argument of valibot#picklist |
| 205 | `VALIBOT-011` | [src/backend/router/notice.ts:58](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L58) | Unresolved argument of valibot#picklist |
| 206 | `VALIBOT-011` | [src/backend/router/support.ts:19](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L19) | Unresolved argument of valibot#picklist |
| 207 | `VALIBOT-015` | [src/backend/admin-audit.ts:12](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/admin-audit.ts#L12) | Cannot verify valibot#optional ~run |
| 208 | `VALIBOT-015` | [src/backend/router/activity.ts:11](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/activity.ts#L11) | Cannot verify valibot#optional ~run |
| 209 | `VALIBOT-015` | [src/backend/router/listing.ts:140](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L140) | Cannot verify valibot#optional ~run |
| 210 | `VALIBOT-015` | [src/backend/router/listing.ts:162](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L162) | Cannot verify valibot#array ~run |
| 211 | `VALIBOT-015` | [src/backend/router/listing.ts:165](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L165) | Cannot verify valibot#array ~run |
| 212 | `VALIBOT-015` | [src/backend/router/listing.ts:170](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L170) | Cannot verify valibot#array ~run |
| 213 | `VALIBOT-015` | [src/backend/router/listing.ts:788](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L788) | Cannot verify valibot#optional ~run |
| 214 | `VALIBOT-015` | [src/backend/router/listing.ts:809](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L809) | Cannot verify valibot#optional ~run |
| 215 | `VALIBOT-015` | [src/backend/router/listing.ts:813](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L813) | Cannot verify valibot#optional ~run |
| 216 | `VALIBOT-015` | [src/backend/router/listing.ts:817](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L817) | Cannot verify valibot#optional ~run |
| 217 | `VALIBOT-015` | [src/backend/router/listing.ts:818](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L818) | Cannot verify valibot#optional ~run |
| 218 | `VALIBOT-015` | [src/backend/router/listing.ts:980](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/listing.ts#L980) | Cannot verify valibot#array ~run |
| 219 | `VALIBOT-015` | [src/backend/router/notice.ts:35](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L35) | Cannot verify valibot#array ~run |
| 220 | `VALIBOT-015` | [src/backend/router/notice.ts:40](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L40) | Cannot verify valibot#nullable ~run |
| 221 | `VALIBOT-015` | [src/backend/router/notice.ts:41](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L41) | Cannot verify valibot#nullable ~run |
| 222 | `VALIBOT-015` | [src/backend/router/notice.ts:60](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L60) | Cannot verify valibot#nullable ~run |
| 223 | `VALIBOT-015` | [src/backend/router/notice.ts:62](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/notice.ts#L62) | Cannot verify valibot#nullable ~run |
| 224 | `VALIBOT-015` | [src/backend/router/support.ts:26](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L26) | Cannot verify valibot#optional ~run |
| 225 | `VALIBOT-015` | [src/backend/router/support.ts:27](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/backend/router/support.ts#L27) | Cannot verify valibot#nullable ~run |
| 226 | `VALIBOT-015` | [src/utils/list-transfer/schema.ts:72](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L72) | Cannot verify valibot#array ~run |
| 227 | `VALIBOT-015` | [src/utils/list-transfer/schema.ts:175](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L175) | Cannot verify valibot#optional ~run |
| 228 | `VALIBOT-015` | [src/utils/list-transfer/schema.ts:191](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L191) | Cannot verify valibot#optional ~run |
| 229 | `VALIBOT-015` | [src/utils/list-transfer/schema.ts:242](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L242) | Cannot verify valibot#array ~run |
| 230 | `VALIBOT-016` | [src/utils/list-transfer/schema.ts:170](https://github.com/sonastea/misorter/blob/406814315d0299b081cd7e0114ff2772db1ad0b7/src/utils/list-transfer/schema.ts#L170) | Unresolved argument of valibot#strictObject |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.6.0 | 0 | 47 | 123 | 0 |
| `react` | 19.3.1 | 0 | 137 | 0 | 0 |
| `@tanstack/react-query` | 5.108.9 | 0 | 9 | 68 | 0 |
| `@trpc/server` | 11.37.2 | 0 | 26 | 34 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 10 | 0 | 2 |
| `jose` | 6.3.1 | 0 | 9 | 1 | 0 |
| `drizzle-orm` | 1.0.0-rc.6 | 0 | 0 | 0 | 7 |
| `@tanstack/react-router` | 1.171.0 | 0 | 3 | 3 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **241** | **230** | **9** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 7 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 2 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 5 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 45 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 12 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 68 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 7 | 9 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 7 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 7 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 7 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 16 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 7 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 7 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 7 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 0 | 1 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 8 | 11 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 8 | 11 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 8 | 11 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 24 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 33 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 33 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 1 | 4 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 11 | 2 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 3 | 3 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 10 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 23 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 22 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.6 (rules cover 0.x).
- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@eslint-react/eslint-plugin`, `@eslint/js`, `@headlessui/react`, `@playwright/test`, `@tailwindcss/postcss`, `@tanstack/router-plugin`, `@trpc/client`, `@trpc/tanstack-react-query`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `ajv`, `concurrently`, `csv-parse`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react-hooks`, `html-to-image`, `nanoid`, `postcss`, `prettier`, `sonner`, `superjson`, `typescript`, `typescript-eslint`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sonastea/misorter.git
cd misorter
git checkout 406814315d0299b081cd7e0114ff2772db1ad0b7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
