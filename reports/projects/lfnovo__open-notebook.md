# lfnovo/open-notebook

The scan reported no problems. 80 of the 3,317 checks stayed open.

| | |
|---|---|
| Project | [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) |
| Commit | [`f8a0c67`](https://github.com/lfnovo/open-notebook/tree/f8a0c6765345bfaf3fd29d48c6b357d961f94e15) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 298 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,317 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,036 | The code follows the rule |
| Open | 80 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,201 | The rule does not concern this place or the installed version |
| **Total** | **3,317** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lfnovo__open-notebook.csv.gz](lfnovo__open-notebook.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 68 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 5 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **80** | |

<details>
<summary>All 80 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [frontend/src/lib/utils/date-locale.ts:56](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/utils/date-locale.ts#L56) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-015` | [frontend/src/app/(dashboard)/notebooks/components/NotebookCard.tsx:120](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/%28dashboard%29/notebooks/components/NotebookCard.tsx#L120) | Unresolved argument of date-fns#formatDistanceToNow |
| 3 | `DATEFNS-015` | [frontend/src/app/(dashboard)/notebooks/components/NotebookHeader.tsx:116](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/%28dashboard%29/notebooks/components/NotebookHeader.tsx#L116) | Unresolved argument of date-fns#formatDistanceToNow |
| 4 | `DATEFNS-015` | [frontend/src/app/(dashboard)/notebooks/components/NotebookHeader.tsx:117](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/%28dashboard%29/notebooks/components/NotebookHeader.tsx#L117) | Unresolved argument of date-fns#formatDistanceToNow |
| 5 | `DATEFNS-015` | [frontend/src/app/(dashboard)/notebooks/components/NotebookRow.tsx:88](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/%28dashboard%29/notebooks/components/NotebookRow.tsx#L88) | Unresolved argument of date-fns#formatDistanceToNow |
| 6 | `DATEFNS-015` | [frontend/src/app/(dashboard)/notebooks/components/NotesColumn.tsx:183](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/%28dashboard%29/notebooks/components/NotesColumn.tsx#L183) | Unresolved argument of date-fns#formatDistanceToNow |
| 7 | `DATEFNS-015` | [frontend/src/app/(dashboard)/sources/page.tsx:404](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/%28dashboard%29/sources/page.tsx#L404) | Unresolved argument of date-fns#formatDistanceToNow |
| 8 | `DATEFNS-015` | [frontend/src/app/(dashboard)/sources/page.tsx:410](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/%28dashboard%29/sources/page.tsx#L410) | Unresolved argument of date-fns#formatDistanceToNow |
| 9 | `DATEFNS-015` | [frontend/src/components/podcasts/EpisodeCard.tsx:246](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/podcasts/EpisodeCard.tsx#L246) | A condition decides whether date-fns#formatDistanceToNow runs |
| 10 | `DATEFNS-015` | [frontend/src/components/sources/SessionManager.tsx:228](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/sources/SessionManager.tsx#L228) | A condition decides whether date-fns#formatDistanceToNow runs |
| 11 | `DATEFNS-015` | [frontend/src/components/sources/SourceDetailContent.tsx:811](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/sources/SourceDetailContent.tsx#L811) | Unresolved argument of date-fns#formatDistanceToNow |
| 12 | `DATEFNS-015` | [frontend/src/components/sources/SourceDetailContent.tsx:823](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/sources/SourceDetailContent.tsx#L823) | Unresolved argument of date-fns#formatDistanceToNow |
| 13 | `NEXT-HANDLER-001` | [frontend/src/app/api/chat/execute/stream/route.ts:8](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/api/chat/execute/stream/route.ts#L8) | Unresolved result for POST |
| 14 | `NEXT-HANDLER-001` | [frontend/src/app/api/frontend-proxy/route.ts:6](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/api/frontend-proxy/route.ts#L6) | Unresolved result for GET |
| 15 | `NEXT-HANDLER-001` | [frontend/src/app/api/search/ask/route.ts:8](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/api/search/ask/route.ts#L8) | Unresolved result for POST |
| 16 | `NEXT-HANDLER-001` | [frontend/src/app/api/sources/\[sourceId\]/chat/sessions/\[sessionId\]/messages/route.ts:7](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/api/sources/%5BsourceId%5D/chat/sessions/%5BsessionId%5D/messages/route.ts#L7) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [frontend/src/app/config/route.ts:63](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/config/route.ts#L63) | Unresolved result flow for GET |
| 18 | `NEXT-ISR-001` | [frontend/src/app/api/chat/execute/stream/route.ts:7](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/api/chat/execute/stream/route.ts#L7) | Unresolved invocation target |
| 19 | `NEXT-ISR-001` | [frontend/src/app/api/frontend-proxy/route.ts:5](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/api/frontend-proxy/route.ts#L5) | Unresolved invocation target |
| 20 | `NEXT-ISR-001` | [frontend/src/app/api/search/ask/route.ts:7](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/api/search/ask/route.ts#L7) | Unresolved invocation target |
| 21 | `NEXT-ISR-001` | [frontend/src/app/api/sources/\[sourceId\]/chat/sessions/\[sessionId\]/messages/route.ts:7](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/api/sources/%5BsourceId%5D/chat/sessions/%5BsessionId%5D/messages/route.ts#L7) | Unresolved invocation target |
| 22 | `NEXT-ISR-001` | [frontend/src/app/config/route.ts:63](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/config/route.ts#L63) | Unresolved invocation target |
| 23 | `NEXT-LINK-001` | [frontend/src/components/layout/AppSidebar.tsx:296](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/layout/AppSidebar.tsx#L296) | Cannot verify next/link#default href, as |
| 24 | `NEXT-LINK-001` | [frontend/src/components/layout/AppSidebar.tsx:306](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/layout/AppSidebar.tsx#L306) | Cannot verify next/link#default href, as |
| 25 | `REACT-I18NEXT-001` | [frontend/src/app/(dashboard)/notebooks/components/NotebookCard.test.tsx:53](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/%28dashboard%29/notebooks/components/NotebookCard.test.tsx#L53) | Cannot verify react-i18next#I18nextProvider i18n |
| 26 | `REACT-I18NEXT-001` | [frontend/src/components/providers/I18nProvider.hydration.test.tsx:34](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/providers/I18nProvider.hydration.test.tsx#L34) | Cannot verify react-i18next#I18nextProvider i18n |
| 27 | `REACT-I18NEXT-001` | [frontend/src/components/providers/I18nProvider.hydration.test.tsx:66](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/providers/I18nProvider.hydration.test.tsx#L66) | Cannot verify react-i18next#I18nextProvider i18n |
| 28 | `REACT-I18NEXT-001` | [frontend/src/components/providers/I18nProvider.hydration.test.tsx:83](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/providers/I18nProvider.hydration.test.tsx#L83) | Cannot verify react-i18next#I18nextProvider i18n |
| 29 | `RHF-010` | [frontend/src/components/podcasts/forms/SpeakerProfileFormDialog.tsx:316](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/podcasts/forms/SpeakerProfileFormDialog.tsx#L316) | Cannot verify react-hook-form#Controller name |
| 30 | `TQ-QUERY-002` | [frontend/src/app/(dashboard)/notebooks/components/NotebookCard.test.tsx:52](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/%28dashboard%29/notebooks/components/NotebookCard.test.tsx#L52) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 31 | `TQ-QUERY-002` | [frontend/src/app/(dashboard)/notebooks/components/SourcesColumn.test.tsx:61](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/%28dashboard%29/notebooks/components/SourcesColumn.test.tsx#L61) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 32 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-capabilities.ts:14](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-capabilities.ts#L14) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 33 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-credentials.ts:27](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-credentials.ts#L27) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 34 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-credentials.ts:37](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-credentials.ts#L37) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 35 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-credentials.ts:47](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-credentials.ts#L47) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 36 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-credentials.ts:58](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-credentials.ts#L58) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 37 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-credentials.ts:69](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-credentials.ts#L69) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 38 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-models.ts:17](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-models.ts#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 39 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-models.ts:24](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-models.ts#L24) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 40 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-models.ts:82](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-models.ts#L82) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 41 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-models.ts:116](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-models.ts#L116) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 42 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-notebook-chat.ts:80](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-notebook-chat.ts#L80) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 43 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-notebook-chat.ts:90](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-notebook-chat.ts#L90) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 44 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-notebooks.ts:17](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-notebooks.ts#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 45 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-notes.ts:10](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-notes.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 46 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-notes.ts:19](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-notes.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 47 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-podcasts.ts:26](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-podcasts.ts#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 48 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-podcasts.ts:51](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-podcasts.ts#L51) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 49 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-podcasts.ts:146](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-podcasts.ts#L146) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 50 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-podcasts.ts:267](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-podcasts.ts#L267) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 51 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-providers.ts:14](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-providers.ts#L14) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 52 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-settings.ts:10](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-settings.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 53 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-sources.ts:19](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-sources.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 54 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-sources.ts:35](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-sources.ts#L35) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 55 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-sources.ts:80](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-sources.ts#L80) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 56 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-transformations.ts:20](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-transformations.ts#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 57 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-transformations.ts:28](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-transformations.ts#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 58 | `TQ-QUERY-006` | [frontend/src/lib/hooks/use-transformations.ts:126](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-transformations.ts#L126) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 59 | `TQ-QUERY-007` | [frontend/src/components/podcasts/GeneratePodcastDialog.tsx:73](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/podcasts/GeneratePodcastDialog.tsx#L73) | Cannot verify @tanstack/react-query#useQueries queries |
| 60 | `TQ-QUERY-007` | [frontend/src/components/podcasts/GeneratePodcastDialog.tsx:83](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/podcasts/GeneratePodcastDialog.tsx#L83) | Cannot verify @tanstack/react-query#useQueries queries |
| 61 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-credentials.ts:58](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-credentials.ts#L58) | Cannot verify @tanstack/react-query#useQuery enabled |
| 62 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-credentials.ts:69](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-credentials.ts#L69) | Cannot verify @tanstack/react-query#useQuery enabled |
| 63 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-insights.ts:9](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-insights.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 64 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-models.ts:24](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-models.ts#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 65 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-notebook-chat.ts:80](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-notebook-chat.ts#L80) | Cannot verify @tanstack/react-query#useQuery enabled |
| 66 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-notebook-chat.ts:90](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-notebook-chat.ts#L90) | Cannot verify @tanstack/react-query#useQuery enabled |
| 67 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-notebooks.ts:17](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-notebooks.ts#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 68 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-notebooks.ts:75](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-notebooks.ts#L75) | Cannot verify @tanstack/react-query#useQuery enabled |
| 69 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-notes.ts:10](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-notes.ts#L10) | Cannot verify @tanstack/react-query#useQuery enabled |
| 70 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-notes.ts:19](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-notes.ts#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 71 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-source-chat.ts:45](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-source-chat.ts#L45) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-source-chat.ts:52](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-source-chat.ts#L52) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-sources.ts:19](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-sources.ts#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-sources.ts:35](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-sources.ts#L35) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 75 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-sources.ts:80](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-sources.ts#L80) | Cannot verify @tanstack/react-query#useQuery enabled |
| 76 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-sources.ts:235](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-sources.ts#L235) | Cannot verify @tanstack/react-query#useQuery enabled |
| 77 | `TQ-QUERY-012` | [frontend/src/lib/hooks/use-transformations.ts:28](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/lib/hooks/use-transformations.ts#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 78 | `TQ-QUERY-013` | [frontend/src/app/(dashboard)/transformations/components/TransformationEditorDialog.test.tsx:48](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/app/%28dashboard%29/transformations/components/TransformationEditorDialog.test.tsx#L48) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 79 | `VITEST-002` | [frontend/src/components/podcasts/ProfileMenus.test.tsx:59](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/podcasts/ProfileMenus.test.tsx#L59) | Unresolved argument of vitest#afterEach |
| 80 | `VITEST-002` | [frontend/src/components/ui/markdown-editor-direction.test.tsx:16](https://github.com/lfnovo/open-notebook/blob/f8a0c6765345bfaf3fd29d48c6b357d961f94e15/frontend/src/components/ui/markdown-editor-direction.test.tsx#L16) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.5 | 0 | 119 | 12 | 1,023 |
| `@testing-library/react` | 16.3.3 | 0 | 731 | 0 | 169 |
| `@tanstack/react-query` | 5.107.1 | 0 | 362 | 49 | 0 |
| `react` | 19.3.1 | 0 | 347 | 0 | 0 |
| `vitest` | 5.1.0 | 0 | 195 | 2 | 0 |
| `axios` | 1.21.0 | 0 | 104 | 0 | 1 |
| `react-hook-form` | 7.91.0 | 0 | 91 | 1 | 0 |
| `zod` | 4.6.7 | 0 | 56 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 2 | 12 | 0 |
| `zustand` | 5.1.0 | 0 | 13 | 0 | 0 |
| `react-i18next` | 18.0.1 | 0 | 6 | 4 | 0 |
| `i18next` | 27.1.1 | 0 | 9 | 0 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 7 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 7.3.7 | 0 | 0 | 0 | 1 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,036** | **80** | **1,201** |

<details>
<summary>Results by rule (104 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 102 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 11 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 1 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 6 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 472 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 19 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 472 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 24 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 0 | 12 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 11 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 5 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 16 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 33 | 0 | 12 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 21 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 2 | 0 | 13 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 8 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 73 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 57 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 205 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 4 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 5 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 22 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 9 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 9 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 9 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 9 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 9 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 21 | 1 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 155 | 0 | 6 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 35 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 161 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 35 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 6 | 0 | 155 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 27 | 0 | 8 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 80 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 34 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 161 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 35 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 86 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 8 | 2 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 7 | 27 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 17 | 17 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 9 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 34 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 86 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 34 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 34 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 34 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 16 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 54 | 2 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 10 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 109 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 40 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 6 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `vite` 7.3.7 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 50 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-direction`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@uiw/react-md-editor`, `@vitest/coverage-v8`, `@vitest/ui`, `class-variance-authority`, `clsx`, `cmdk`, `eslint`, `eslint-config-next`, `i18next-browser-languagedetector`, `jsdom`, `katex`, `lucide-react`, `mermaid`, `react-markdown`, `react-syntax-highlighter`, `rehype-katex`, `rehype-sanitize`, `remark-cjk-friendly`, `remark-gfm`, `remark-math`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `use-debounce`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lfnovo/open-notebook.git
cd open-notebook
git checkout f8a0c6765345bfaf3fd29d48c6b357d961f94e15
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
