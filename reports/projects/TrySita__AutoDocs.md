# TrySita/AutoDocs

The scan reported no problems. 100 of the 846 checks stayed open.

| | |
|---|---|
| Project | [TrySita/AutoDocs](https://github.com/TrySita/AutoDocs) |
| Commit | [`795ff04`](https://github.com/TrySita/AutoDocs/tree/795ff04ddf6637cf044424f93c9fa807e08181cc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 110 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 846 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 166 | The code follows the rule |
| Open | 100 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 580 | The rule does not concern this place or the installed version |
| **Total** | **846** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TrySita__AutoDocs.csv](TrySita__AutoDocs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 83 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 10 | Another function builds it. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **100** | |

<details>
<summary>All 100 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [webview/apps/webapp/src/app/api/ingestion/docs/relevant/route.ts:5](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/api/ingestion/docs/relevant/route.ts#L5) | Unresolved result flow for POST |
| 2 | `NEXT-HANDLER-001` | [webview/apps/webapp/src/app/api/ingestion/docs/upload/route.ts:5](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/api/ingestion/docs/upload/route.ts#L5) | Unresolved result flow for POST |
| 3 | `NEXT-HANDLER-001` | [webview/apps/webapp/src/app/api/ingestion/start/route.ts:47](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/api/ingestion/start/route.ts#L47) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [webview/apps/webapp/src/app/api/mcp/route.ts:74](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/api/mcp/route.ts#L74) | Unresolved entry GET |
| 5 | `NEXT-HANDLER-001` | [webview/apps/webapp/src/app/api/mcp/route.ts:74](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/api/mcp/route.ts#L74) | Unresolved entry POST |
| 6 | `NEXT-HANDLER-001` | [webview/apps/webapp/src/app/api/messages/route.ts:18](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/api/messages/route.ts#L18) | Unresolved result flow for GET |
| 7 | `NEXT-HANDLER-001` | [webview/apps/webapp/src/app/api/trpc/\[trpc\]/route.ts:7](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/api/trpc/%5Btrpc%5D/route.ts#L7) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [webview/apps/webapp/src/app/api/trpc/\[trpc\]/route.ts:7](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/api/trpc/%5Btrpc%5D/route.ts#L7) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [webview/apps/webapp/src/app/api/webhooks/github/route.ts:88](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/api/webhooks/github/route.ts#L88) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [webview/apps/webapp/src/app/api/webhooks/github/route.ts:271](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/api/webhooks/github/route.ts#L271) | Unresolved result for GET |
| 11 | `NEXT-LINK-001` | [webview/apps/webapp/src/app/workspace/layout.tsx:42](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/workspace/layout.tsx#L42) | Cannot verify next/link#default href, as |
| 12 | `REACT-009` | [webview/apps/webapp/src/hooks/useChat.tsx:158](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useChat.tsx#L158) | A condition decides whether react#startTransition runs |
| 13 | `TQ-QUERY-001` | [webview/apps/webapp/src/app/workspace/page.tsx:51](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/workspace/page.tsx#L51) | Unresolved argument of @tanstack/react-query#useMutation |
| 14 | `TQ-QUERY-001` | [webview/apps/webapp/src/app/workspace/page.tsx:59](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/workspace/page.tsx#L59) | Unresolved argument of @tanstack/react-query#useMutation |
| 15 | `TQ-QUERY-001` | [webview/apps/webapp/src/app/workspace/page.tsx:275](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/workspace/page.tsx#L275) | Unresolved argument of @tanstack/react-query#useMutation |
| 16 | `TQ-QUERY-001` | [webview/apps/webapp/src/hooks/useApi.ts:140](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L140) | Unresolved argument of @tanstack/react-query#useQuery |
| 17 | `TQ-QUERY-001` | [webview/apps/webapp/src/hooks/useChat.tsx:104](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useChat.tsx#L104) | Unresolved argument of @tanstack/react-query#useMutation |
| 18 | `TQ-QUERY-001` | [webview/apps/webapp/src/hooks/usePublicProjects.ts:7](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/usePublicProjects.ts#L7) | Unresolved argument of @tanstack/react-query#useQuery |
| 19 | `TQ-QUERY-002` | [webview/apps/webapp/src/components/common/query-provider.tsx:76](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/components/common/query-provider.tsx#L76) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 20 | `TQ-QUERY-006` | [webview/apps/webapp/src/hooks/useApi.ts:46](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L46) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 21 | `TQ-QUERY-006` | [webview/apps/webapp/src/hooks/useApi.ts:77](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L77) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [webview/apps/webapp/src/hooks/useApi.ts:90](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L90) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-006` | [webview/apps/webapp/src/hooks/useApi.ts:104](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L104) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 24 | `TQ-QUERY-006` | [webview/apps/webapp/src/hooks/useApi.ts:117](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L117) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 25 | `TQ-QUERY-006` | [webview/apps/webapp/src/hooks/useApi.ts:130](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L130) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 26 | `TQ-QUERY-006` | [webview/apps/webapp/src/hooks/useApi.ts:140](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L140) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 27 | `TQ-QUERY-006` | [webview/apps/webapp/src/hooks/usePublicProjects.ts:7](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/usePublicProjects.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 28 | `TQ-QUERY-006` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:71](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L71) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-006` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:82](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L82) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-012` | [webview/apps/webapp/src/hooks/useApi.ts:46](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L46) | Cannot verify @tanstack/react-query#useQuery enabled |
| 31 | `TQ-QUERY-012` | [webview/apps/webapp/src/hooks/useApi.ts:77](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L77) | Cannot verify @tanstack/react-query#useQuery enabled |
| 32 | `TQ-QUERY-012` | [webview/apps/webapp/src/hooks/useApi.ts:90](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L90) | Cannot verify @tanstack/react-query#useQuery enabled |
| 33 | `TQ-QUERY-012` | [webview/apps/webapp/src/hooks/useApi.ts:104](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L104) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [webview/apps/webapp/src/hooks/useApi.ts:117](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L117) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [webview/apps/webapp/src/hooks/useApi.ts:130](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L130) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-012` | [webview/apps/webapp/src/hooks/useApi.ts:140](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L140) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [webview/apps/webapp/src/hooks/usePublicProjects.ts:7](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/usePublicProjects.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:71](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L71) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:82](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L82) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-014` | [webview/apps/webapp/src/hooks/useApi.ts:46](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L46) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 41 | `TQ-QUERY-014` | [webview/apps/webapp/src/hooks/useApi.ts:77](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L77) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 42 | `TQ-QUERY-014` | [webview/apps/webapp/src/hooks/useApi.ts:90](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L90) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 43 | `TQ-QUERY-014` | [webview/apps/webapp/src/hooks/useApi.ts:104](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L104) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 44 | `TQ-QUERY-014` | [webview/apps/webapp/src/hooks/useApi.ts:117](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L117) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 45 | `TQ-QUERY-014` | [webview/apps/webapp/src/hooks/useApi.ts:130](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L130) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 46 | `TQ-QUERY-014` | [webview/apps/webapp/src/hooks/useApi.ts:140](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L140) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 47 | `TQ-QUERY-014` | [webview/apps/webapp/src/hooks/usePublicProjects.ts:7](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/usePublicProjects.ts#L7) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 48 | `TQ-QUERY-014` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:71](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L71) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 49 | `TQ-QUERY-014` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:82](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L82) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 50 | `TQ-QUERY-015` | [webview/apps/webapp/src/app/workspace/page.tsx:51](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/workspace/page.tsx#L51) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 51 | `TQ-QUERY-015` | [webview/apps/webapp/src/app/workspace/page.tsx:59](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/workspace/page.tsx#L59) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 52 | `TQ-QUERY-015` | [webview/apps/webapp/src/app/workspace/page.tsx:275](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/app/workspace/page.tsx#L275) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 53 | `TQ-QUERY-015` | [webview/apps/webapp/src/hooks/useApi.ts:46](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L46) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 54 | `TQ-QUERY-015` | [webview/apps/webapp/src/hooks/useApi.ts:77](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L77) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 55 | `TQ-QUERY-015` | [webview/apps/webapp/src/hooks/useApi.ts:90](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L90) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 56 | `TQ-QUERY-015` | [webview/apps/webapp/src/hooks/useApi.ts:104](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L104) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 57 | `TQ-QUERY-015` | [webview/apps/webapp/src/hooks/useApi.ts:117](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L117) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 58 | `TQ-QUERY-015` | [webview/apps/webapp/src/hooks/useApi.ts:130](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L130) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 59 | `TQ-QUERY-015` | [webview/apps/webapp/src/hooks/useApi.ts:140](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L140) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 60 | `TQ-QUERY-015` | [webview/apps/webapp/src/hooks/useChat.tsx:104](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useChat.tsx#L104) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 61 | `TQ-QUERY-015` | [webview/apps/webapp/src/hooks/usePublicProjects.ts:7](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/usePublicProjects.ts#L7) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 62 | `TQ-QUERY-015` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:71](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L71) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 63 | `TQ-QUERY-015` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:82](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L82) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 64 | `TQ-QUERY-016` | [webview/apps/webapp/src/hooks/useApi.ts:46](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L46) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 65 | `TQ-QUERY-016` | [webview/apps/webapp/src/hooks/useApi.ts:77](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L77) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 66 | `TQ-QUERY-016` | [webview/apps/webapp/src/hooks/useApi.ts:90](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L90) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 67 | `TQ-QUERY-016` | [webview/apps/webapp/src/hooks/useApi.ts:104](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L104) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 68 | `TQ-QUERY-016` | [webview/apps/webapp/src/hooks/useApi.ts:117](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L117) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 69 | `TQ-QUERY-016` | [webview/apps/webapp/src/hooks/useApi.ts:130](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L130) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 70 | `TQ-QUERY-016` | [webview/apps/webapp/src/hooks/useApi.ts:140](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L140) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 71 | `TQ-QUERY-016` | [webview/apps/webapp/src/hooks/usePublicProjects.ts:7](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/usePublicProjects.ts#L7) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 72 | `TQ-QUERY-016` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:71](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L71) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 73 | `TQ-QUERY-016` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:82](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L82) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 74 | `TQ-QUERY-017` | [webview/apps/webapp/src/hooks/useApi.ts:46](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L46) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 75 | `TQ-QUERY-017` | [webview/apps/webapp/src/hooks/useApi.ts:77](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L77) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 76 | `TQ-QUERY-017` | [webview/apps/webapp/src/hooks/useApi.ts:90](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L90) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 77 | `TQ-QUERY-017` | [webview/apps/webapp/src/hooks/useApi.ts:104](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L104) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 78 | `TQ-QUERY-017` | [webview/apps/webapp/src/hooks/useApi.ts:117](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L117) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 79 | `TQ-QUERY-017` | [webview/apps/webapp/src/hooks/useApi.ts:130](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L130) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 80 | `TQ-QUERY-017` | [webview/apps/webapp/src/hooks/useApi.ts:140](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L140) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 81 | `TQ-QUERY-017` | [webview/apps/webapp/src/hooks/usePublicProjects.ts:7](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/usePublicProjects.ts#L7) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 82 | `TQ-QUERY-017` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:71](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L71) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 83 | `TQ-QUERY-017` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:82](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L82) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 84 | `TQ-QUERY-019` | [webview/apps/webapp/src/hooks/useApi.ts:46](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L46) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 85 | `TQ-QUERY-019` | [webview/apps/webapp/src/hooks/useApi.ts:77](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L77) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 86 | `TQ-QUERY-019` | [webview/apps/webapp/src/hooks/useApi.ts:90](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L90) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 87 | `TQ-QUERY-019` | [webview/apps/webapp/src/hooks/useApi.ts:104](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L104) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 88 | `TQ-QUERY-019` | [webview/apps/webapp/src/hooks/useApi.ts:117](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L117) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 89 | `TQ-QUERY-019` | [webview/apps/webapp/src/hooks/useApi.ts:130](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L130) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 90 | `TQ-QUERY-019` | [webview/apps/webapp/src/hooks/useApi.ts:140](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/useApi.ts#L140) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 91 | `TQ-QUERY-019` | [webview/apps/webapp/src/hooks/usePublicProjects.ts:7](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/hooks/usePublicProjects.ts#L7) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 92 | `TQ-QUERY-019` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:71](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L71) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 93 | `TQ-QUERY-019` | [webview/apps/webapp/src/pageComponents/UserWorkspace.tsx:82](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/pageComponents/UserWorkspace.tsx#L82) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 94 | `TRPC-009` | [webview/apps/webapp/src/lib/trpc/init.ts:12](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/lib/trpc/init.ts#L12) | Cannot verify @trpc/server#initTRPC.context transformer |
| 95 | `TRPC-010` | [webview/apps/webapp/src/lib/trpc/routes/chat.ts:69](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/lib/trpc/routes/chat.ts#L69) | A condition decides whether @trpc/server#TRPCError runs |
| 96 | `TRPC-010` | [webview/apps/webapp/src/lib/trpc/routes/ingestion.ts:27](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/lib/trpc/routes/ingestion.ts#L27) | A condition decides whether @trpc/server#TRPCError runs |
| 97 | `TRPC-011` | [webview/apps/webapp/src/lib/trpc/routes/chat.ts:69](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/lib/trpc/routes/chat.ts#L69) | A condition decides whether @trpc/server#TRPCError runs |
| 98 | `TRPC-011` | [webview/apps/webapp/src/lib/trpc/routes/ingestion.ts:27](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/lib/trpc/routes/ingestion.ts#L27) | A condition decides whether @trpc/server#TRPCError runs |
| 99 | `TRPC-012` | [webview/apps/webapp/src/lib/trpc/routes/chat.ts:69](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/lib/trpc/routes/chat.ts#L69) | A condition decides whether @trpc/server#TRPCError runs |
| 100 | `TRPC-012` | [webview/apps/webapp/src/lib/trpc/routes/ingestion.ts:27](https://github.com/TrySita/AutoDocs/blob/795ff04ddf6637cf044424f93c9fa807e08181cc/webview/apps/webapp/src/lib/trpc/routes/ingestion.ts#L27) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.4.5 | 0 | 65 | 11 | 408 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 122 |
| `@tanstack/react-query` | 5.85.5 | 0 | 18 | 81 | 0 |
| `react` | 19.1.1 | 0 | 80 | 1 | 0 |
| `drizzle-orm` | 0.44.5 | 0 | 0 | 0 | 48 |
| `@trpc/server` | 11.5.0 | 0 | 2 | 7 | 0 |
| `openai` | 5.16.0 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.1.1 | 0 | 1 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.876.0 | 0 | 0 | 0 | 0 |
| `i18next` | 25.4.2 | 0 | 0 | 0 | 0 |
| `jose` | 6.0.13 | 0 | 0 | 0 | 0 |
| `react-hook-form` | 7.62.0 | 0 | 0 | 0 | 0 |
| `react-i18next` | 15.7.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **166** | **100** | **580** |

<details>
<summary>Results by rule (58 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 18 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 8 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 22 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 170 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 12 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 170 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 14 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 0 | 7 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 1 | 10 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 11 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 1 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 8 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 23 | 0 | 7 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 11 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 15 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 2 | 0 | 5 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 1 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 26 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 41 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 9 | 6 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 10 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 10 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 10 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 14 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 10 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 10 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 10 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 0 | 2 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 0 | 2 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 0 | 2 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 35 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 3 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 7 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 77 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.44.5 (rules cover 0.x), `i18next` 25.4.2 (rules cover 27.x), `openai` 5.16.0 (rules cover 7.x), `react-i18next` 15.7.2 (rules cover 18.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `@aws-sdk/client-s3`, `jose`, `react-hook-form`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, so their rules did not run.
- **No rule pack.** 110 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-sqs`, `@aws-sdk/lib-storage`, `@eslint/eslintrc`, `@hookform/resolvers`, `@libsql/client`, `@modelcontextprotocol/sdk`, `@monaco-editor/react`, `@next/eslint-plugin-next`, `@opennextjs/cloudflare`, `@pinecone-database/pinecone`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/oxide-linux-arm64-gnu`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tanstack/react-query-devtools`, `@trpc/client`, `@trpc/tanstack-react-query`, `@types/archiver`, `@types/canvas-confetti`, `@types/dagre`, `@types/lodash.debounce`, `@types/mdast`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@xyflow/react`, `archiver`, `autoprefixer`, `canvas-confetti`, `class-variance-authority`, `cloudflare`, `clsx`, `cmdk`, `dagre`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `eslint-plugin-react-hooks`, `events`, `framer-motion`, `husky`, `i18next-browser-languagedetector`, `input-otp`, `jotai`, `jotai-tanstack-query`, `lightningcss-linux-arm64-gnu`, `lint-staged`, `lodash.debounce`, `lucide-react`, `mcp-handler`, `mdast-util-to-string`, `monaco-editor`, `next-themes`, `openapi-typescript`, `postcss`, `postgres`, `prettier`, `prettier-plugin-organize-imports`, `prettier-plugin-tailwindcss`, `react-accessible-treeview`, `react-draggable`, `react-markdown`, `react-resizable-panels`, `recharts`, `rehype-highlight`, `rehype-raw`, `rehype-sanitize`, `remark-breaks`, `remark-gfm`, `remark-math`, `sonner`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `turbo`, `tw-animate-css`, `typescript`, `unified`, `unist-util-visit`, `uuid`, `wrangler`, `zod-to-json-schema`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TrySita/AutoDocs.git
cd AutoDocs
git checkout 795ff04ddf6637cf044424f93c9fa807e08181cc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
