# usememos/memos

The scan reported no problems. 144 of the 6,030 checks stayed open.

| | |
|---|---|
| Project | [usememos/memos](https://github.com/usememos/memos) |
| Commit | [`b1a94e3`](https://github.com/usememos/memos/tree/b1a94e3808e486e2471346eb57c0b587d4a28d53) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 752 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,030 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5,319 | The code follows the rule |
| Open | 144 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 567 | The rule does not concern this place or the installed version |
| **Total** | **6,030** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [usememos__memos.csv.gz](usememos__memos.csv.gz).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 144 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **144** | |

<details>
<summary>All 144 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `I18NEXT-008` | [web/src/utils/i18n.ts:134](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/utils/i18n.ts#L134) | Unresolved callback argument of i18next#default.changeLanguage |
| 2 | `REACT-005` | [web/src/components/MemoView/MemoView.tsx:295](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/components/MemoView/MemoView.tsx#L295) | Unresolved argument of react#useContext |
| 3 | `REACT-005` | [web/src/contexts/MemoFilterContext.tsx:210](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/contexts/MemoFilterContext.tsx#L210) | Unresolved argument of react#useContext |
| 4 | `REACT-005` | [web/src/contexts/SpaceContext.tsx:119](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/contexts/SpaceContext.tsx#L119) | Unresolved argument of react#useContext |
| 5 | `REACT-013` | [web/src/components/MemoEditor/edit/state/context.tsx:74](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/components/MemoEditor/edit/state/context.tsx#L74) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-013` | [web/src/contexts/MemoBlurContext.tsx:66](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/contexts/MemoBlurContext.tsx#L66) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-013` | [web/src/hooks/useMemoQueries.ts:193](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L193) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-014` | [web/src/contexts/MemoBlurContext.tsx:66](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/contexts/MemoBlurContext.tsx#L66) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-014` | [web/src/hooks/useMemoQueries.ts:193](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L193) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-014` | [web/src/hooks/useOutbox.ts:34](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useOutbox.ts#L34) | Unresolved argument of react#useSyncExternalStore |
| 11 | `REACT-018` | [web/src/hooks/useAsyncEffect.ts:4](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useAsyncEffect.ts#L4) | Unresolved argument of react#useEffect |
| 12 | `REACT-022` | [web/src/components/DrawingSheet/DrawingViewer.tsx:44](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/components/DrawingSheet/DrawingViewer.tsx#L44) | Unresolved argument of react#useEffectEvent |
| 13 | `REACT-DOM-003` | [web/src/components/MemoMetadata/Attachment/AttachmentListEditor.tsx:629](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/components/MemoMetadata/Attachment/AttachmentListEditor.tsx#L629) | Unresolved argument of react-dom#createPortal |
| 14 | `REACT-DOM-003` | [web/src/components/MemoMetadata/Attachment/AttachmentListEditor.tsx:646](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/components/MemoMetadata/Attachment/AttachmentListEditor.tsx#L646) | Unresolved argument of react-dom#createPortal |
| 15 | `TQ-QUERY-001` | [web/src/hooks/useMemoQueries.ts:543](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L543) | Unresolved argument of @tanstack/react-query#useMutation |
| 16 | `TQ-QUERY-001` | [web/src/hooks/useMemoQueries.ts:656](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L656) | Unresolved argument of @tanstack/react-query#useMutation |
| 17 | `TQ-QUERY-002` | [web/tests/attachment-storage-usage.test.tsx:28](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/attachment-storage-usage.test.tsx#L28) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 18 | `TQ-QUERY-002` | [web/tests/instance-access-query.test.tsx:46](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/instance-access-query.test.tsx#L46) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 19 | `TQ-QUERY-002` | [web/tests/live-memo-refresh.test.tsx:164](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/live-memo-refresh.test.tsx#L164) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 20 | `TQ-QUERY-002` | [web/tests/map-memos.test.tsx:28](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/map-memos.test.tsx#L28) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 21 | `TQ-QUERY-002` | [web/tests/memo-access-transitions.test.tsx:16](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-access-transitions.test.tsx#L16) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 22 | `TQ-QUERY-002` | [web/tests/memo-blur.test.tsx:26](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-blur.test.tsx#L26) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 23 | `TQ-QUERY-002` | [web/tests/memo-detail-access.test.tsx:37](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-detail-access.test.tsx#L37) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 24 | `TQ-QUERY-002` | [web/tests/memo-lookup.test.tsx:17](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-lookup.test.tsx#L17) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 25 | `TQ-QUERY-002` | [web/tests/memo-record.test.tsx:33](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-record.test.tsx#L33) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 26 | `TQ-QUERY-002` | [web/tests/memo-record.test.tsx:404](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-record.test.tsx#L404) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 27 | `TQ-QUERY-002` | [web/tests/memo-selection.test.tsx:50](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-selection.test.tsx#L50) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 28 | `TQ-QUERY-002` | [web/tests/query-deduplication.test.tsx:41](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/query-deduplication.test.tsx#L41) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 29 | `TQ-QUERY-002` | [web/tests/space-queries.test.tsx:66](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/space-queries.test.tsx#L66) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 30 | `TQ-QUERY-006` | [web/src/hooks/useAIQueries.ts:26](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useAIQueries.ts#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-006` | [web/src/hooks/useAIQueries.ts:39](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useAIQueries.ts#L39) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 32 | `TQ-QUERY-006` | [web/src/hooks/useAIQueries.ts:54](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useAIQueries.ts#L54) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 33 | `TQ-QUERY-006` | [web/src/hooks/useAttachmentQueries.ts:33](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useAttachmentQueries.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 34 | `TQ-QUERY-006` | [web/src/hooks/useConfigurationQueries.ts:15](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useConfigurationQueries.ts#L15) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 35 | `TQ-QUERY-006` | [web/src/hooks/useInstanceQueries.ts:44](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useInstanceQueries.ts#L44) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 36 | `TQ-QUERY-006` | [web/src/hooks/useInstanceQueries.ts:58](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useInstanceQueries.ts#L58) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 37 | `TQ-QUERY-006` | [web/src/hooks/useMemoQueries.ts:55](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L55) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 38 | `TQ-QUERY-006` | [web/src/hooks/useMemoQueries.ts:203](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L203) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 39 | `TQ-QUERY-006` | [web/src/hooks/useMemoQueries.ts:276](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L276) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 40 | `TQ-QUERY-006` | [web/src/hooks/useMemoQueries.ts:350](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L350) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 41 | `TQ-QUERY-006` | [web/src/hooks/useMemoQueries.ts:363](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L363) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 42 | `TQ-QUERY-006` | [web/src/hooks/useMemoQueries.ts:373](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L373) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 43 | `TQ-QUERY-006` | [web/src/hooks/useMemoQueries.ts:399](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L399) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 44 | `TQ-QUERY-006` | [web/src/hooks/useMemoQueries.ts:416](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L416) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 45 | `TQ-QUERY-006` | [web/src/hooks/useMemoQueries.ts:435](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L435) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 46 | `TQ-QUERY-006` | [web/src/hooks/useMemoShareQueries.ts:25](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoShareQueries.ts#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 47 | `TQ-QUERY-006` | [web/src/hooks/useMemoShareQueries.ts:68](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoShareQueries.ts#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 48 | `TQ-QUERY-006` | [web/src/hooks/useSpaceQueries.ts:106](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useSpaceQueries.ts#L106) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 49 | `TQ-QUERY-006` | [web/src/hooks/useSpaceQueries.ts:135](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useSpaceQueries.ts#L135) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 50 | `TQ-QUERY-006` | [web/src/hooks/useSpaceQueries.ts:148](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useSpaceQueries.ts#L148) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 51 | `TQ-QUERY-006` | [web/src/hooks/useSpaceQueries.ts:171](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useSpaceQueries.ts#L171) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 52 | `TQ-QUERY-006` | [web/src/hooks/useSpaceQueries.ts:194](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useSpaceQueries.ts#L194) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 53 | `TQ-QUERY-006` | [web/src/hooks/useUserQueries.ts:48](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L48) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 54 | `TQ-QUERY-006` | [web/src/hooks/useUserQueries.ts:55](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L55) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 55 | `TQ-QUERY-006` | [web/src/hooks/useUserQueries.ts:62](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L62) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 56 | `TQ-QUERY-006` | [web/src/hooks/useUserQueries.ts:77](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L77) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 57 | `TQ-QUERY-006` | [web/src/hooks/useUserQueries.ts:84](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L84) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 58 | `TQ-QUERY-006` | [web/src/hooks/useUserQueries.ts:97](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L97) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 59 | `TQ-QUERY-006` | [web/src/hooks/useUserQueries.ts:110](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L110) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 60 | `TQ-QUERY-006` | [web/src/hooks/useUserQueries.ts:124](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L124) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 61 | `TQ-QUERY-006` | [web/src/hooks/useUserQueries.ts:205](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L205) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 62 | `TQ-QUERY-006` | [web/src/hooks/useUserQueries.ts:301](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L301) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 63 | `TQ-QUERY-006` | [web/src/hooks/useUserQueries.ts:378](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L378) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 64 | `TQ-QUERY-006` | [web/src/hooks/useUserQueries.ts:409](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L409) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 65 | `TQ-QUERY-007` | [web/src/components/MemoMetadata/Relation/useResolvedRelationMemos.ts:12](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/components/MemoMetadata/Relation/useResolvedRelationMemos.ts#L12) | Cannot verify @tanstack/react-query#useQueries queries |
| 66 | `TQ-QUERY-007` | [web/src/contexts/MentionResolutionContext.tsx:86](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/contexts/MentionResolutionContext.tsx#L86) | Cannot verify @tanstack/react-query#useQueries queries |
| 67 | `TQ-QUERY-007` | [web/src/contexts/MentionResolutionContext.tsx:95](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/contexts/MentionResolutionContext.tsx#L95) | Cannot verify @tanstack/react-query#useQueries queries |
| 68 | `TQ-QUERY-010` | [web/src/hooks/useReactionQueries.ts:14](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useReactionQueries.ts#L14) | Unresolved argument of @tanstack/react-query#useIsMutating |
| 69 | `TQ-QUERY-010` | [web/src/hooks/useTagSettings.ts:18](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useTagSettings.ts#L18) | Unresolved argument of @tanstack/react-query#useIsMutating |
| 70 | `TQ-QUERY-012` | [web/src/components/CalendarView/useMonthMemos.ts:48](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/components/CalendarView/useMonthMemos.ts#L48) | Cannot verify @tanstack/react-query#useQuery enabled |
| 71 | `TQ-QUERY-012` | [web/src/components/map/useReverseGeocoding.ts:10](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/components/map/useReverseGeocoding.ts#L10) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-012` | [web/src/hooks/useAIQueries.ts:26](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useAIQueries.ts#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-012` | [web/src/hooks/useAIQueries.ts:39](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useAIQueries.ts#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-012` | [web/src/hooks/useAIQueries.ts:54](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useAIQueries.ts#L54) | Cannot verify @tanstack/react-query#useQuery enabled |
| 75 | `TQ-QUERY-012` | [web/src/hooks/useAttachmentQueries.ts:33](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useAttachmentQueries.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 76 | `TQ-QUERY-012` | [web/src/hooks/useConfigurationQueries.ts:15](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useConfigurationQueries.ts#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 77 | `TQ-QUERY-012` | [web/src/hooks/useIdentityProviderQueries.ts:16](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useIdentityProviderQueries.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 78 | `TQ-QUERY-012` | [web/src/hooks/useMemoQueries.ts:203](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L203) | Cannot verify @tanstack/react-query#useQuery enabled |
| 79 | `TQ-QUERY-012` | [web/src/hooks/useMemoQueries.ts:350](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L350) | Cannot verify @tanstack/react-query#useQuery enabled |
| 80 | `TQ-QUERY-012` | [web/src/hooks/useMemoQueries.ts:373](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L373) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 81 | `TQ-QUERY-012` | [web/src/hooks/useMemoQueries.ts:399](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L399) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 82 | `TQ-QUERY-012` | [web/src/hooks/useMemoQueries.ts:416](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L416) | Cannot verify @tanstack/react-query#useQuery enabled |
| 83 | `TQ-QUERY-012` | [web/src/hooks/useMemoQueries.ts:435](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L435) | Cannot verify @tanstack/react-query#useQuery enabled |
| 84 | `TQ-QUERY-012` | [web/src/hooks/useMemoQueries.ts:721](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L721) | Cannot verify @tanstack/react-query#useQuery enabled |
| 85 | `TQ-QUERY-012` | [web/src/hooks/useMemoQueries.ts:741](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L741) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 86 | `TQ-QUERY-012` | [web/src/hooks/useMemoShareQueries.ts:25](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoShareQueries.ts#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 87 | `TQ-QUERY-012` | [web/src/hooks/useMemoShareQueries.ts:68](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoShareQueries.ts#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 88 | `TQ-QUERY-012` | [web/src/hooks/useSpaceQueries.ts:106](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useSpaceQueries.ts#L106) | Cannot verify @tanstack/react-query#useQuery enabled |
| 89 | `TQ-QUERY-012` | [web/src/hooks/useSpaceQueries.ts:135](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useSpaceQueries.ts#L135) | Cannot verify @tanstack/react-query#useQuery enabled |
| 90 | `TQ-QUERY-012` | [web/src/hooks/useSpaceQueries.ts:148](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useSpaceQueries.ts#L148) | Cannot verify @tanstack/react-query#useQuery enabled |
| 91 | `TQ-QUERY-012` | [web/src/hooks/useSpaceQueries.ts:171](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useSpaceQueries.ts#L171) | Cannot verify @tanstack/react-query#useQuery enabled |
| 92 | `TQ-QUERY-012` | [web/src/hooks/useSpaceQueries.ts:194](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useSpaceQueries.ts#L194) | Cannot verify @tanstack/react-query#useQuery enabled |
| 93 | `TQ-QUERY-012` | [web/src/hooks/useUserQueries.ts:55](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L55) | Cannot verify @tanstack/react-query#useQuery enabled |
| 94 | `TQ-QUERY-012` | [web/src/hooks/useUserQueries.ts:62](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L62) | Cannot verify @tanstack/react-query#useQuery enabled |
| 95 | `TQ-QUERY-012` | [web/src/hooks/useUserQueries.ts:84](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L84) | Cannot verify @tanstack/react-query#useQuery enabled |
| 96 | `TQ-QUERY-012` | [web/src/hooks/useUserQueries.ts:97](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L97) | Cannot verify @tanstack/react-query#useQuery enabled |
| 97 | `TQ-QUERY-012` | [web/src/hooks/useUserQueries.ts:110](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L110) | Cannot verify @tanstack/react-query#useQuery enabled |
| 98 | `TQ-QUERY-012` | [web/src/hooks/useUserQueries.ts:124](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L124) | Cannot verify @tanstack/react-query#useQuery enabled |
| 99 | `TQ-QUERY-012` | [web/src/hooks/useUserQueries.ts:205](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L205) | Cannot verify @tanstack/react-query#useQuery enabled |
| 100 | `TQ-QUERY-012` | [web/src/hooks/useUserQueries.ts:270](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L270) | Cannot verify @tanstack/react-query#useQuery enabled |
| 101 | `TQ-QUERY-012` | [web/src/hooks/useUserQueries.ts:378](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L378) | Cannot verify @tanstack/react-query#useQuery enabled |
| 102 | `TQ-QUERY-012` | [web/src/hooks/useUserQueries.ts:409](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L409) | Cannot verify @tanstack/react-query#useQuery enabled |
| 103 | `TQ-QUERY-013` | [web/tests/app-sidebar-logo.test.tsx:164](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/app-sidebar-logo.test.tsx#L164) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 104 | `TQ-QUERY-013` | [web/tests/auth-context-initialization.test.tsx:86](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/auth-context-initialization.test.tsx#L86) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 105 | `TQ-QUERY-013` | [web/tests/browser/drawing.tsx:155](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/browser/drawing.tsx#L155) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 106 | `TQ-QUERY-013` | [web/tests/edit-draft.test.tsx:171](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/edit-draft.test.tsx#L171) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 107 | `TQ-QUERY-013` | [web/tests/locale-aware-dates.test.tsx:43](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/locale-aware-dates.test.tsx#L43) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 108 | `TQ-QUERY-013` | [web/tests/memo-comment-list-collapse.test.tsx:57](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-comment-list-collapse.test.tsx#L57) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 109 | `TQ-QUERY-013` | [web/tests/memo-comments-pagination.test.tsx:17](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-comments-pagination.test.tsx#L17) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 110 | `TQ-QUERY-013` | [web/tests/memo-detail-sidebar.test.tsx:45](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-detail-sidebar.test.tsx#L45) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 111 | `TQ-QUERY-013` | [web/tests/memo-editor-source-mode.test.tsx:77](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-editor-source-mode.test.tsx#L77) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 112 | `TQ-QUERY-013` | [web/tests/memo-editor-starting-audience.test.tsx:204](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-editor-starting-audience.test.tsx#L204) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 113 | `TQ-QUERY-013` | [web/tests/memo-editor-starting-audience.test.tsx:231](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-editor-starting-audience.test.tsx#L231) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 114 | `TQ-QUERY-013` | [web/tests/memo-parent-strip.test.tsx:46](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-parent-strip.test.tsx#L46) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 115 | `TQ-QUERY-013` | [web/tests/memo-view-icons.test.tsx:27](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/memo-view-icons.test.tsx#L27) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 116 | `TQ-QUERY-013` | [web/tests/paged-memo-list.test.tsx:104](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/paged-memo-list.test.tsx#L104) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 117 | `TQ-QUERY-013` | [web/tests/paged-memo-list.test.tsx:304](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/paged-memo-list.test.tsx#L304) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 118 | `TQ-QUERY-013` | [web/tests/resource-stats-relative-time.test.tsx:18](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/resource-stats-relative-time.test.tsx#L18) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 119 | `TQ-QUERY-013` | [web/tests/settings-tag-rule-ime.test.tsx:23](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/settings-tag-rule-ime.test.tsx#L23) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 120 | `TQ-QUERY-013` | [web/tests/sidebar-row-state.test.tsx:73](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/sidebar-row-state.test.tsx#L73) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 121 | `TQ-QUERY-013` | [web/tests/usage-limits-settings.test.tsx:40](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/usage-limits-settings.test.tsx#L40) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 122 | `TQ-QUERY-014` | [web/src/hooks/useMemoQueries.ts:203](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L203) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 123 | `TQ-QUERY-014` | [web/src/hooks/useMemoQueries.ts:350](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L350) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 124 | `TQ-QUERY-014` | [web/src/hooks/useMemoQueries.ts:416](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L416) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 125 | `TQ-QUERY-014` | [web/src/hooks/useUserQueries.ts:55](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L55) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 126 | `TQ-QUERY-015` | [web/src/hooks/useMemoQueries.ts:203](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L203) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 127 | `TQ-QUERY-015` | [web/src/hooks/useMemoQueries.ts:350](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L350) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 128 | `TQ-QUERY-015` | [web/src/hooks/useMemoQueries.ts:416](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L416) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 129 | `TQ-QUERY-015` | [web/src/hooks/useMemoQueries.ts:543](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L543) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 130 | `TQ-QUERY-015` | [web/src/hooks/useMemoQueries.ts:656](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L656) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 131 | `TQ-QUERY-015` | [web/src/hooks/useUserQueries.ts:55](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L55) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 132 | `TQ-QUERY-016` | [web/src/hooks/useMemoQueries.ts:203](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L203) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 133 | `TQ-QUERY-016` | [web/src/hooks/useMemoQueries.ts:350](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L350) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 134 | `TQ-QUERY-016` | [web/src/hooks/useMemoQueries.ts:416](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L416) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 135 | `TQ-QUERY-016` | [web/src/hooks/useUserQueries.ts:55](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L55) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 136 | `TQ-QUERY-017` | [web/src/hooks/useMemoQueries.ts:203](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L203) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 137 | `TQ-QUERY-017` | [web/src/hooks/useMemoQueries.ts:350](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L350) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 138 | `TQ-QUERY-017` | [web/src/hooks/useMemoQueries.ts:416](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L416) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 139 | `TQ-QUERY-017` | [web/src/hooks/useUserQueries.ts:55](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L55) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 140 | `TQ-QUERY-019` | [web/src/hooks/useMemoQueries.ts:203](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L203) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 141 | `TQ-QUERY-019` | [web/src/hooks/useMemoQueries.ts:350](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L350) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 142 | `TQ-QUERY-019` | [web/src/hooks/useMemoQueries.ts:416](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useMemoQueries.ts#L416) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 143 | `TQ-QUERY-019` | [web/src/hooks/useUserQueries.ts:55](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/src/hooks/useUserQueries.ts#L55) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 144 | `VITEST-001` | [web/tests/media-metadata-service.test.ts:144](https://github.com/usememos/memos/blob/b1a94e3808e486e2471346eb57c0b587d4a28d53/web/tests/media-metadata-service.test.ts#L144) | Unresolved argument of vitest#vi.spyOn |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 2,776 | 0 | 565 |
| `vitest` | 5.1.2 | 0 | 1,072 | 1 | 0 |
| `react` | 19.3.1 | 0 | 920 | 11 | 0 |
| `@tanstack/react-query` | 5.108.4 | 0 | 500 | 129 | 0 |
| `i18next` | 27.2.9 | 0 | 23 | 1 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 11 | 0 | 2 |
| `react-i18next` | 18.0.3 | 0 | 11 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 5 | 2 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5,319** | **144** | **567** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 20 | 1 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 7 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 19 | 3 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 10 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 8 | 3 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 8 | 3 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 188 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 162 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 502 | 1 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 3 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 2 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 10 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 485 | 0 | 38 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 161 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 523 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 161 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 38 | 0 | 485 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 119 | 0 | 42 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 416 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 183 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 5 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 523 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 161 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 67 | 2 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 54 | 13 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 10 | 35 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 8 | 33 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 56 | 19 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 41 | 4 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 63 | 6 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 41 | 4 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 41 | 4 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 67 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 41 | 4 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 101 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 207 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 135 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 602 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 26 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@base-ui/react`, `@biomejs/biome`, `@bufbuild/protobuf`, `@connectrpc/connect`, `@connectrpc/connect-web`, `@github/relative-time-element`, `@maplibre/maplibre-gl-leaflet`, `@pierre/highlights`, `@playwright/test`, `@rolldown/plugin-babel`, `@tailwindcss/vite`, `@tanstack/react-query-devtools`, `@testing-library/jest-dom`, `@types/babel__core`, `@types/leaflet`, `@types/lodash-es`, `@types/node`, `@types/react`, `@types/react-dom`, `@usememos/canvas`, `@usememos/editor`, `@usememos/ui`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `copy-to-clipboard`, `dayjs`, `dompurify`, `exifr`, `fake-indexeddb`, `html-to-image`, `jsdom`, `katex`, `leaflet`, `leaflet.markercluster`, `lodash-es`, `lucide-react`, `maplibre-gl`, `pele`, `react-leaflet`, `react-leaflet-cluster`, `react-router-dom`, `tailwind-merge`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/usememos/memos.git
cd memos
git checkout b1a94e3808e486e2471346eb57c0b587d4a28d53
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
