# aws/graph-explorer

The scan reported no problems. 107 of the 3,763 checks stayed open.

| | |
|---|---|
| Project | [aws/graph-explorer](https://github.com/aws/graph-explorer), "Graph Explorer" |
| Commit | [`9f24dad`](https://github.com/aws/graph-explorer/tree/9f24dadee35b68b54d775098a1851c4bada64993) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,096 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,763 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3,465 | The code follows the rule |
| Open | 107 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 191 | The rule does not concern this place or the installed version |
| **Total** | **3,763** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aws__graph-explorer.csv.gz](aws__graph-explorer.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 103 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **107** | |

<details>
<summary>All 107 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [packages/graph-explorer-proxy-server/src/app.ts:205](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.ts#L205) | A condition decides whether cors#default runs |
| 2 | `CORS-003` | [packages/graph-explorer-proxy-server/src/app.ts:205](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.ts#L205) | A condition decides whether cors#default runs |
| 3 | `DATEFNS-008` | [packages/graph-explorer/src/utils/formatDate.ts:4](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/utils/formatDate.ts#L4) | Unresolved argument of date-fns/format#format |
| 4 | `EXPRESS-005` | [packages/graph-explorer-proxy-server/src/app.ts:200](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.ts#L200) | A condition decides whether express#default runs |
| 5 | `EXPRESS-005` | [packages/graph-explorer-proxy-server/src/app.ts:204](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.ts#L204) | A condition decides whether express#default runs |
| 6 | `EXPRESS-005` | [packages/graph-explorer-proxy-server/src/app.ts:231](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.ts#L231) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [packages/graph-explorer-proxy-server/src/app.ts:256](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.ts#L256) | Unresolved condition argument of express#default |
| 8 | `REACT-013` | [packages/graph-explorer/src/core/StateProvider/persistence/usePersistenceStatus.ts:10](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/persistence/usePersistenceStatus.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-013` | [packages/graph-explorer/src/core/icons/useResolvedIcon.ts:8](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/icons/useResolvedIcon.ts#L8) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-014` | [packages/graph-explorer/src/core/StateProvider/persistence/usePersistenceStatus.ts:10](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/persistence/usePersistenceStatus.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 11 | `REACT-014` | [packages/graph-explorer/src/core/icons/useResolvedIcon.ts:8](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/icons/useResolvedIcon.ts#L8) | Unresolved argument of react#useSyncExternalStore |
| 12 | `SUPERTEST-001` | [packages/graph-explorer-proxy-server/src/app.test.ts:1017](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.test.ts#L1017) | Unresolved argument of supertest#default |
| 13 | `SUPERTEST-001` | [packages/graph-explorer-proxy-server/src/app.test.ts:1514](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.test.ts#L1514) | Unresolved argument of supertest#default |
| 14 | `SUPERTEST-001` | [packages/graph-explorer-proxy-server/src/app.test.ts:1998](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.test.ts#L1998) | Unresolved argument of supertest#default |
| 15 | `SUPERTEST-001` | [packages/graph-explorer-proxy-server/src/app.test.ts:2020](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.test.ts#L2020) | Unresolved argument of supertest#default |
| 16 | `SUPERTEST-001` | [packages/graph-explorer-proxy-server/src/app.test.ts:2050](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.test.ts#L2050) | Unresolved argument of supertest#default |
| 17 | `SUPERTEST-001` | [packages/graph-explorer-proxy-server/src/app.test.ts:2090](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.test.ts#L2090) | Unresolved argument of supertest#default |
| 18 | `SUPERTEST-001` | [packages/graph-explorer-proxy-server/src/app.test.ts:2125](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.test.ts#L2125) | Unresolved argument of supertest#default |
| 19 | `SUPERTEST-001` | [packages/graph-explorer-proxy-server/src/app.test.ts:2187](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer-proxy-server/src/app.test.ts#L2187) | Unresolved argument of supertest#default |
| 20 | `TLR-002` | [packages/graph-explorer/src/modules/GraphViewer/HighlightOnExpandSetting.test.tsx:35](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/GraphViewer/HighlightOnExpandSetting.test.tsx#L35) | Unresolved argument of @testing-library/react#renderHook |
| 21 | `TLR-006` | [packages/graph-explorer/src/modules/GraphViewer/HighlightOnExpandSetting.test.tsx:35](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/GraphViewer/HighlightOnExpandSetting.test.tsx#L35) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 22 | `TLR-008` | [packages/graph-explorer/src/modules/GraphViewer/HighlightOnExpandSetting.test.tsx:35](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/GraphViewer/HighlightOnExpandSetting.test.tsx#L35) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 23 | `TLR-015` | [packages/graph-explorer/src/modules/GraphViewer/HighlightOnExpandSetting.test.tsx:35](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/GraphViewer/HighlightOnExpandSetting.test.tsx#L35) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 24 | `TQ-FORM-006` | [packages/graph-explorer/src/components/form/useAppForm.ts:25](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/components/form/useAppForm.ts#L25) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 25 | `TQ-QUERY-001` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:69](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L69) | Unresolved argument of @tanstack/react-query#useQuery |
| 26 | `TQ-QUERY-001` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:104](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L104) | Unresolved argument of @tanstack/react-query#useQuery |
| 27 | `TQ-QUERY-001` | [packages/graph-explorer/src/core/StateProvider/nodes.ts:48](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/nodes.ts#L48) | Unresolved argument of @tanstack/react-query#useQuery |
| 28 | `TQ-QUERY-001` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:44](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L44) | Unresolved argument of @tanstack/react-query#useQuery |
| 29 | `TQ-QUERY-001` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:51](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L51) | Unresolved argument of @tanstack/react-query#useQuery |
| 30 | `TQ-QUERY-001` | [packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx:167](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx#L167) | Unresolved argument of @tanstack/react-query#useQuery |
| 31 | `TQ-QUERY-001` | [packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts:29](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts#L29) | Unresolved argument of @tanstack/react-query#useQuery |
| 32 | `TQ-QUERY-001` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:132](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L132) | Unresolved argument of @tanstack/react-query#useQuery |
| 33 | `TQ-QUERY-001` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:452](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L452) | Unresolved argument of @tanstack/react-query#useQuery |
| 34 | `TQ-QUERY-002` | [packages/graph-explorer/src/utils/testing/renderHookWithJotai.tsx:31](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/utils/testing/renderHookWithJotai.tsx#L31) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 35 | `TQ-QUERY-003` | [packages/graph-explorer/src/modules/NodeExpand/NodeExpandContent.tsx:55](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/NodeExpand/NodeExpandContent.tsx#L55) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 36 | `TQ-QUERY-006` | [packages/graph-explorer/src/connector/queries/schemaSyncQuery.ts:43](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/connector/queries/schemaSyncQuery.ts#L43) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 37 | `TQ-QUERY-006` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:69](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L69) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 38 | `TQ-QUERY-006` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:104](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L104) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 39 | `TQ-QUERY-006` | [packages/graph-explorer/src/core/StateProvider/nodes.ts:48](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/nodes.ts#L48) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 40 | `TQ-QUERY-006` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:44](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L44) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 41 | `TQ-QUERY-006` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:51](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L51) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 42 | `TQ-QUERY-006` | [packages/graph-explorer/src/modules/NodeExpand/NodeExpandContent.tsx:55](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/NodeExpand/NodeExpandContent.tsx#L55) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 43 | `TQ-QUERY-006` | [packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx:167](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx#L167) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 44 | `TQ-QUERY-006` | [packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts:29](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 45 | `TQ-QUERY-006` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:132](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L132) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 46 | `TQ-QUERY-006` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:452](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L452) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 47 | `TQ-QUERY-010` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:11](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L11) | Unresolved argument of @tanstack/react-query#useIsFetching |
| 48 | `TQ-QUERY-012` | [packages/graph-explorer/src/core/AppStatusLoader.tsx:33](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/AppStatusLoader.tsx#L33) | Cannot verify @tanstack/react-query#useQuery enabled |
| 49 | `TQ-QUERY-012` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:69](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L69) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:104](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L104) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [packages/graph-explorer/src/core/StateProvider/nodes.ts:48](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/nodes.ts#L48) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-012` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:44](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L44) | Cannot verify @tanstack/react-query#useQuery enabled |
| 53 | `TQ-QUERY-012` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:51](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L51) | Cannot verify @tanstack/react-query#useQuery enabled |
| 54 | `TQ-QUERY-012` | [packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx:167](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx#L167) | Cannot verify @tanstack/react-query#useQuery enabled |
| 55 | `TQ-QUERY-012` | [packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts:29](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 56 | `TQ-QUERY-012` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:132](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L132) | Cannot verify @tanstack/react-query#useQuery enabled |
| 57 | `TQ-QUERY-012` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:452](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L452) | Cannot verify @tanstack/react-query#useQuery enabled |
| 58 | `TQ-QUERY-013` | [packages/graph-explorer/src/components/VertexSymbol/VertexPreview.test.tsx:29](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/components/VertexSymbol/VertexPreview.test.tsx#L29) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 59 | `TQ-QUERY-014` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:69](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L69) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 60 | `TQ-QUERY-014` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:104](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L104) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 61 | `TQ-QUERY-014` | [packages/graph-explorer/src/core/StateProvider/nodes.ts:48](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/nodes.ts#L48) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 62 | `TQ-QUERY-014` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:44](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L44) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 63 | `TQ-QUERY-014` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:51](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L51) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 64 | `TQ-QUERY-014` | [packages/graph-explorer/src/modules/NodeExpand/NodeExpandContent.tsx:55](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/NodeExpand/NodeExpandContent.tsx#L55) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 65 | `TQ-QUERY-014` | [packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx:167](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx#L167) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 66 | `TQ-QUERY-014` | [packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts:29](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts#L29) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 67 | `TQ-QUERY-014` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:132](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L132) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 68 | `TQ-QUERY-014` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:452](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L452) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 69 | `TQ-QUERY-015` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:69](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L69) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 70 | `TQ-QUERY-015` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:104](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L104) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 71 | `TQ-QUERY-015` | [packages/graph-explorer/src/core/StateProvider/nodes.ts:48](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/nodes.ts#L48) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 72 | `TQ-QUERY-015` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:44](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L44) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 73 | `TQ-QUERY-015` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:51](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L51) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 74 | `TQ-QUERY-015` | [packages/graph-explorer/src/modules/NodeExpand/NodeExpandContent.tsx:55](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/NodeExpand/NodeExpandContent.tsx#L55) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 75 | `TQ-QUERY-015` | [packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx:167](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx#L167) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 76 | `TQ-QUERY-015` | [packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts:29](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts#L29) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 77 | `TQ-QUERY-015` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:132](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L132) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 78 | `TQ-QUERY-015` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:452](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L452) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 79 | `TQ-QUERY-016` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:69](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L69) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 80 | `TQ-QUERY-016` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:104](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L104) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 81 | `TQ-QUERY-016` | [packages/graph-explorer/src/core/StateProvider/nodes.ts:48](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/nodes.ts#L48) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 82 | `TQ-QUERY-016` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:44](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L44) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 83 | `TQ-QUERY-016` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:51](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L51) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 84 | `TQ-QUERY-016` | [packages/graph-explorer/src/modules/NodeExpand/NodeExpandContent.tsx:55](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/NodeExpand/NodeExpandContent.tsx#L55) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 85 | `TQ-QUERY-016` | [packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx:167](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx#L167) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 86 | `TQ-QUERY-016` | [packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts:29](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts#L29) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 87 | `TQ-QUERY-016` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:132](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L132) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 88 | `TQ-QUERY-016` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:452](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L452) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 89 | `TQ-QUERY-017` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:69](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L69) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 90 | `TQ-QUERY-017` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:104](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L104) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 91 | `TQ-QUERY-017` | [packages/graph-explorer/src/core/StateProvider/nodes.ts:48](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/nodes.ts#L48) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 92 | `TQ-QUERY-017` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:44](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L44) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 93 | `TQ-QUERY-017` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:51](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L51) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 94 | `TQ-QUERY-017` | [packages/graph-explorer/src/modules/NodeExpand/NodeExpandContent.tsx:55](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/NodeExpand/NodeExpandContent.tsx#L55) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 95 | `TQ-QUERY-017` | [packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx:167](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx#L167) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 96 | `TQ-QUERY-017` | [packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts:29](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts#L29) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 97 | `TQ-QUERY-017` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:132](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L132) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 98 | `TQ-QUERY-017` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:452](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L452) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 99 | `TQ-QUERY-019` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:69](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L69) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 100 | `TQ-QUERY-019` | [packages/graph-explorer/src/core/StateProvider/neighbors.ts:104](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/neighbors.ts#L104) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 101 | `TQ-QUERY-019` | [packages/graph-explorer/src/core/StateProvider/nodes.ts:48](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/core/StateProvider/nodes.ts#L48) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 102 | `TQ-QUERY-019` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:44](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L44) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 103 | `TQ-QUERY-019` | [packages/graph-explorer/src/hooks/useSchemaSync.ts:51](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/hooks/useSchemaSync.ts#L51) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 104 | `TQ-QUERY-019` | [packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx:167](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/QuerySearchTabContent.tsx#L167) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 105 | `TQ-QUERY-019` | [packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts:29](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/modules/SearchSidebar/useKeywordSearchQuery.ts#L29) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 106 | `TQ-QUERY-019` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:132](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L132) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 107 | `TQ-QUERY-019` | [packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx:452](https://github.com/aws/graph-explorer/blob/9f24dadee35b68b54d775098a1851c4bada64993/packages/graph-explorer/src/routes/DataExplorer/DataExplorer.tsx#L452) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.15 | 0 | 1,581 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 786 | 4 | 186 |
| `supertest` | 7.3.2 | 0 | 482 | 8 | 0 |
| `zod` | 4.6.7 | 0 | 318 | 0 | 0 |
| `@tanstack/react-query` | 5.108.9 | 0 | 107 | 83 | 0 |
| `react` | 19.3.1 | 0 | 137 | 4 | 0 |
| `express` | 5.3.0 | 0 | 25 | 4 | 1 |
| `@tanstack/react-form` | 1.33.6 | 0 | 12 | 1 | 0 |
| `pino` | 10.4.0 | 0 | 4 | 0 | 3 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `tailwindcss` | 4.3.5 | 0 | 4 | 0 | 0 |
| `astro` | 7.5.2 | 0 | 3 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 0 | 2 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `react-router` | 8.5.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3,465** | **107** | **191** |

<details>
<summary>Results by rule (103 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 6 | 4 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 5 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 11 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 1 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 3 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 41 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 64 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 5 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 108 | 8 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 266 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 108 | 0 | 0 |
| [`TAILWIND-001`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L827-L838) | 0 | 1 | 0 | 0 |
| [`TAILWIND-004`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L55-L76) | 0 | 1 | 0 | 0 |
| [`TAILWIND-005`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 1 | 0 | 0 |
| [`TAILWIND-006`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 163 | 0 | 18 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 12 | 1 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 181 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 12 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 18 | 0 | 163 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 7 | 1 | 5 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 140 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 60 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 181 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 12 | 1 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 6 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 6 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 369 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 227 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 60 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 28 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 23 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 1 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 19 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 60 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 23 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 205 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 205 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 60 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 256 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 10 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 23 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-010`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L46-L61) | 0 | 5 | 0 | 0 |
| [`TQ-FORM-011`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L53-L60) | 0 | 5 | 0 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 8 | 9 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 12 | 11 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 10 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 6 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 10 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 10 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 10 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 10 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 9 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 9 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 11 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 73 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 31 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 20 | 0 | 0 |
| [`ZOD-039`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2079-L2088) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 170 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-router` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 89 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/markdown-satteri`, `@astrojs/starlight`, `@aws-crypto/sha256-js`, `@aws-sdk/credential-providers`, `@babel/core`, `@base-ui/react`, `@fontsource/inter`, `@lucide/astro`, `@monaco-editor/react`, `@react-aria/textfield`, `@react-types/shared`, `@rolldown/plugin-babel`, `@smithy/protocol-http`, `@smithy/signature-v4`, `@tailwindcss/vite`, `@tanstack/eslint-plugin-query`, `@tanstack/react-pacer`, `@tanstack/react-virtual`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/body-parser`, `@types/color`, `@types/compression`, `@types/cors`, `@types/express`, `@types/file-saver`, `@types/lodash`, `@types/node`, `@types/papaparse`, `@types/react`, `@types/react-dom`, `@types/react-table`, `@types/supertest`, `@types/wicg-file-system-access`, `astro-vtbot`, `babel-plugin-react-compiler`, `body-parser`, `browserslist`, `clsx`, `color`, `compression`, `cva`, `cytoscape`, `cytoscape-canvas`, `cytoscape-d3-force`, `cytoscape-dagre`, `cytoscape-fcose`, `cytoscape-klay`, `dompurify`, `dotenv`, `eslint-plugin-baseline-js`, `eslint-plugin-es-x`, `eslint-plugin-react-hooks`, `fake-indexeddb`, `fast-check`, `file-saver`, `flat`, `happy-dom`, `jotai`, `jotai-family`, `jsdom`, `localforage`, `lodash`, `lucide-react`, `monaco-editor`, `motion`, `node-fetch`, `papaparse`, `pino-pretty`, `playwright-core`, `radix-ui`, `re-resizable`, `react-colorful`, `react-error-boundary`, `react-laag`, `react-table`, `react-virtuoso`, `rimraf`, `satteri`, `sharp`, `sonner`, `tailwind-merge`, `tw-animate-css`, `type-fest`, `typescript`, `use-deep-compare-effect`, `uuid`, `vite-plus`, `zod-validation-error`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aws/graph-explorer.git
cd graph-explorer
git checkout 9f24dadee35b68b54d775098a1851c4bada64993
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
