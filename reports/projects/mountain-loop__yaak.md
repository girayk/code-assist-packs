# mountain-loop/yaak

The scan reported no problems. 56 of the 1,219 checks stayed open.

| | |
|---|---|
| Project | [mountain-loop/yaak](https://github.com/mountain-loop/yaak) |
| Commit | [`4be7e84`](https://github.com/mountain-loop/yaak/tree/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,074 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,219 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,149 | The code follows the rule |
| Open | 56 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **1,219** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mountain-loop__yaak.csv](mountain-loop__yaak.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 50 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **56** | |

<details>
<summary>All 56 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [apps/yaak-client/components/LicenseBadge.tsx:59](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/components/LicenseBadge.tsx#L59) | Unresolved argument of date-fns/format#format |
| 2 | `DATEFNS-008` | [apps/yaak-client/components/RecentGrpcConnectionsDropdown.tsx:48](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/components/RecentGrpcConnectionsDropdown.tsx#L48) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [apps/yaak-client/components/RecentHttpResponsesDropdown.tsx:69](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/components/RecentHttpResponsesDropdown.tsx#L69) | A condition decides whether date-fns#format runs |
| 4 | `DATEFNS-008` | [apps/yaak-client/components/RecentWebsocketConnectionsDropdown.tsx:47](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/components/RecentWebsocketConnectionsDropdown.tsx#L47) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [packages/ui/src/components/events/EventViewer.tsx:277](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/packages/ui/src/components/events/EventViewer.tsx#L277) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [packages/ui/src/components/events/EventViewerRow.tsx:49](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/packages/ui/src/components/events/EventViewerRow.tsx#L49) | A condition decides whether date-fns#format runs |
| 7 | `DATEFNS-008` | [packages/ui/src/components/events/streamEvents.ts:83](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/packages/ui/src/components/events/streamEvents.ts#L83) | A condition decides whether date-fns#format runs |
| 8 | `DATEFNS-008` | [packages/ui/src/components/http/ResponseHeaders.tsx:54](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/packages/ui/src/components/http/ResponseHeaders.tsx#L54) | Unresolved argument of date-fns#format |
| 9 | `DATEFNS-008` | [packages/ui/src/components/settings/SettingsLicense.tsx:177](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/packages/ui/src/components/settings/SettingsLicense.tsx#L177) | Unresolved argument of date-fns/format#format |
| 10 | `DATEFNS-008` | [plugins/template-function-timestamp/src/index.ts:186](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/plugins/template-function-timestamp/src/index.ts#L186) | Unresolved argument of date-fns#format |
| 11 | `DATEFNS-009` | [plugins/template-function-timestamp/src/index.ts:146](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/plugins/template-function-timestamp/src/index.ts#L146) | Unresolved argument of date-fns#parseISO |
| 12 | `DATEFNS-010` | [plugins/template-function-timestamp/src/index.ts:119](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/plugins/template-function-timestamp/src/index.ts#L119) | Unresolved argument of date-fns#addDays |
| 13 | `GRAPHQL-016` | [apps/yaak-client/lib/graphqlOperationNames.ts:11](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/lib/graphqlOperationNames.ts#L11) | Cannot verify graphql#parse maxTokens |
| 14 | `GRAPHQL-017` | [apps/yaak-client/lib/graphqlOperationNames.ts:11](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/lib/graphqlOperationNames.ts#L11) | Cannot verify graphql#parse noLocation |
| 15 | `GRAPHQL-018` | [apps/yaak-client/lib/graphqlOperationNames.ts:11](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/lib/graphqlOperationNames.ts#L11) | Cannot verify graphql#parse allowEmptySelectionSets |
| 16 | `JWT-002` | [plugins/auth-jwt/src/index.ts:132](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/plugins/auth-jwt/src/index.ts#L132) | Unresolved condition argument of jsonwebtoken#default.sign |
| 17 | `JWT-002` | [plugins/auth-oauth2/src/grants/clientCredentials.ts:94](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/plugins/auth-oauth2/src/grants/clientCredentials.ts#L94) | Unresolved condition argument of jsonwebtoken#default.sign |
| 18 | `JWT-008` | [plugins/auth-jwt/src/index.ts:132](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/plugins/auth-jwt/src/index.ts#L132) | Cannot verify jsonwebtoken#default.sign algorithm |
| 19 | `JWT-008` | [plugins/auth-oauth2/src/grants/clientCredentials.ts:94](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/plugins/auth-oauth2/src/grants/clientCredentials.ts#L94) | Cannot verify jsonwebtoken#default.sign algorithm |
| 20 | `JWT-015` | [plugins/auth-jwt/src/index.ts:132](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/plugins/auth-jwt/src/index.ts#L132) | Cannot verify jsonwebtoken#default.sign header |
| 21 | `JWT-015` | [plugins/auth-oauth2/src/grants/clientCredentials.ts:94](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/plugins/auth-oauth2/src/grants/clientCredentials.ts#L94) | Cannot verify jsonwebtoken#default.sign header |
| 22 | `REACT-018` | [apps/yaak-client/hooks/useFastMutation.ts:72](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/hooks/useFastMutation.ts#L72) | Unresolved argument of react#useMemo |
| 23 | `REACT-018` | [apps/yaak-client/hooks/useRequestEditor.tsx:15](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/hooks/useRequestEditor.tsx#L15) | Unresolved argument of react#useEffect |
| 24 | `TQ-QUERY-002` | [apps/yaak-client/hooks/useRequestVersion.test.tsx:63](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/hooks/useRequestVersion.test.tsx#L63) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 25 | `TQ-QUERY-002` | [apps/yaak-client/lib/requestReturnPoints.hook.test.tsx:35](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/lib/requestReturnPoints.hook.test.tsx#L35) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 26 | `TQ-QUERY-002` | [apps/yaak-client/lib/requestReturnPoints.hook.test.tsx:54](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/lib/requestReturnPoints.hook.test.tsx#L54) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 27 | `TQ-QUERY-006` | [apps/yaak-client/hooks/usePluginInfo.ts:17](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/hooks/usePluginInfo.ts#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 28 | `TQ-QUERY-006` | [apps/yaak-client/lib/requestReturnPoints.ts:21](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/lib/requestReturnPoints.ts#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-006` | [apps/yaak-proxy/components/FlowBodyViewer.tsx:54](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/components/FlowBodyViewer.tsx#L54) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-006` | [apps/yaak-proxy/hooks/useRpcQuery.ts:15](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/hooks/useRpcQuery.ts#L15) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-007` | [apps/yaak-client/hooks/usePluginInfo.ts:30](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/hooks/usePluginInfo.ts#L30) | Cannot verify @tanstack/react-query#useQueries queries |
| 32 | `TQ-QUERY-010` | [apps/yaak-proxy/hooks/useDecrypt.tsx:33](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/hooks/useDecrypt.tsx#L33) | Unresolved argument of @tanstack/react-query#useIsMutating |
| 33 | `TQ-QUERY-012` | [apps/yaak-client/hooks/useGrpc.ts:54](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/hooks/useGrpc.ts#L54) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [apps/yaak-client/hooks/useHttpRequestBody.ts:8](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/hooks/useHttpRequestBody.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [apps/yaak-client/hooks/useRenderTemplate.ts:26](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/hooks/useRenderTemplate.ts#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-012` | [apps/yaak-client/hooks/useRequestVersion.ts:29](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/hooks/useRequestVersion.ts#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [apps/yaak-client/hooks/useResponseBodySseSummary.ts:7](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/hooks/useResponseBodySseSummary.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [apps/yaak-client/hooks/useResponseBodyUrl.ts:18](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/hooks/useResponseBodyUrl.ts#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [apps/yaak-client/lib/requestReturnPoints.ts:21](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/lib/requestReturnPoints.ts#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-012` | [apps/yaak-proxy/components/FlowBodyViewer.tsx:54](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/components/FlowBodyViewer.tsx#L54) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [apps/yaak-proxy/hooks/useRpcQuery.ts:15](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/hooks/useRpcQuery.ts#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-013` | [apps/yaak-proxy/harness/main.tsx:24](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/harness/main.tsx#L24) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 43 | `TQ-QUERY-014` | [apps/yaak-proxy/components/FlowBodyViewer.tsx:54](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/components/FlowBodyViewer.tsx#L54) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 44 | `TQ-QUERY-014` | [apps/yaak-proxy/hooks/useRpcQuery.ts:15](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/hooks/useRpcQuery.ts#L15) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 45 | `TQ-QUERY-015` | [apps/yaak-proxy/components/FlowBodyViewer.tsx:54](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/components/FlowBodyViewer.tsx#L54) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 46 | `TQ-QUERY-015` | [apps/yaak-proxy/hooks/useRpcMutation.ts:16](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/hooks/useRpcMutation.ts#L16) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 47 | `TQ-QUERY-015` | [apps/yaak-proxy/hooks/useRpcQuery.ts:15](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/hooks/useRpcQuery.ts#L15) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 48 | `TQ-QUERY-016` | [apps/yaak-proxy/components/FlowBodyViewer.tsx:54](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/components/FlowBodyViewer.tsx#L54) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 49 | `TQ-QUERY-016` | [apps/yaak-proxy/hooks/useRpcQuery.ts:15](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/hooks/useRpcQuery.ts#L15) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 50 | `TQ-QUERY-017` | [apps/yaak-proxy/components/FlowBodyViewer.tsx:54](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/components/FlowBodyViewer.tsx#L54) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 51 | `TQ-QUERY-017` | [apps/yaak-proxy/hooks/useRpcQuery.ts:15](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/hooks/useRpcQuery.ts#L15) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 52 | `TQ-QUERY-019` | [apps/yaak-proxy/components/FlowBodyViewer.tsx:54](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/components/FlowBodyViewer.tsx#L54) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 53 | `TQ-QUERY-019` | [apps/yaak-proxy/hooks/useRpcQuery.ts:15](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-proxy/hooks/useRpcQuery.ts#L15) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 54 | `TQ-ROUTER-004` | [apps/yaak-client/lib/router.ts:5](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/lib/router.ts#L5) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 55 | `TQ-ROUTER-005` | [apps/yaak-client/main.tsx:46](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/main.tsx#L46) | Cannot verify @tanstack/react-router#RouterProvider router |
| 56 | `TQ-ROUTER-017` | [apps/yaak-client/components/core/Link.tsx:51](https://github.com/mountain-loop/yaak/blob/4be7e84886d7b550ffaf8a1dd061acd5932ae2d2/apps/yaak-client/components/core/Link.tsx#L51) | Cannot verify @tanstack/react-router#Link preload |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 757 | 2 | 0 |
| `@tanstack/react-query` | 5.107.1 | 0 | 284 | 30 | 0 |
| `zod` | 4.6.7 | 0 | 47 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 22 | 6 | 12 |
| `date-fns` | 4.4.0 | 0 | 7 | 12 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 10 | 3 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 10 | 0 | 2 |
| `react-dom` | 19.3.1 | 0 | 12 | 0 | 0 |
| `graphql` | 17.1.0 | 0 | 0 | 3 | 0 |
| `hono` | 4.13.18 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,149** | **56** | **14** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 7 | 10 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 0 | 1 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 5 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 3 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 5 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 5 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 2 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 3 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 3 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 2 | 3 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 16 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 8 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 111 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 154 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 455 | 2 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 43 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 3 | 3 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 30 | 4 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 24 | 9 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 8 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 32 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 40 | 3 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 32 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 32 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 32 | 2 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 7 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 39 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.18 (rules cover 5.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 117 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@1password/sdk`, `@codemirror/commands`, `@codemirror/lang-go`, `@codemirror/lang-java`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/lang-php`, `@codemirror/lang-python`, `@codemirror/lang-xml`, `@codemirror/lang-yaml`, `@codemirror/language`, `@codemirror/legacy-modes`, `@codemirror/merge`, `@codemirror/search`, `@date-fns/tz`, `@dnd-kit/core`, `@faker-js/faker`, `@gilbarbara/deep-equal`, `@hono/mcp`, `@hono/node-server`, `@lezer/generator`, `@lezer/highlight`, `@lezer/lr`, `@mjackson/multipart-parser`, `@modelcontextprotocol/sdk`, `@readme/httpsnippet`, `@replit/codemirror-emacs`, `@replit/codemirror-vim`, `@replit/codemirror-vscode-keymap`, `@rolldown/plugin-babel`, `@shopify/lang-jsonc`, `@tailwindcss/postcss`, `@tanstack/react-virtual`, `@tanstack/router-plugin`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-clipboard-manager`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-fs`, `@tauri-apps/plugin-log`, `@tauri-apps/plugin-opener`, `@tauri-apps/plugin-os`, `@tauri-apps/plugin-shell`, `@types/aws4`, `@types/babel__core`, `@types/jsonpath`, `@types/jsonwebtoken`, `@types/node`, `@types/papaparse`, `@types/parse-color`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@types/uuid`, `@types/whatwg-mimetype`, `@types/ws`, `@types/yauzl`, `@usebruno/filestore`, `@xmldom/xmldom`, `aws4`, `babel-plugin-react-compiler`, `buffer`, `classnames`, `cm6-graphql`, `codemirror-json-schema`, `cpy-cli`, `deep-equal`, `dotenv-cli`, `esbuild`, `eventemitter3`, `focus-trap-react`, `fuzzbunny`, `happy-dom`, `hexy`, `history`, `httpntlm`, `jotai`, `jotai-family`, `js-md5`, `jsonc-parser`, `jsonpath-plus`, `lucide-react`, `mime`, `motion`, `nanoid`, `nodejs-file-downloader`, `npm-run-all`, `oauth-1.0a`, `papaparse`, `parse-color`, `postcss`, `react-colorful`, `react-markdown`, `react-pdf`, `react-syntax-highlighter`, `react-use`, `rehype-stringify`, `remark-frontmatter`, `remark-gfm`, `rimraf`, `rollup`, `shlex`, `slugify`, `tar`, `tldts`, `typescript`, `uuid`, `vite-plugin-static-copy`, `vite-plugin-wasm`, `vite-plus`, `vkbeautify`, `whatwg-mimetype`, `ws`, `xpath`, `yaml`, `yauzl`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mountain-loop/yaak.git
cd yaak
git checkout 4be7e84886d7b550ffaf8a1dd061acd5932ae2d2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
