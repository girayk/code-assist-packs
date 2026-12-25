# SamTV12345/PodFetch

The scan reported no problems. 43 of the 1,768 checks stayed open.

| | |
|---|---|
| Project | [SamTV12345/PodFetch](https://github.com/SamTV12345/PodFetch) |
| Commit | [`52b1e55`](https://github.com/SamTV12345/PodFetch/tree/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 579 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,768 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,626 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 99 | The rule does not concern this place or the installed version |
| **Total** | **1,768** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SamTV12345__PodFetch.csv](SamTV12345__PodFetch.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 42 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `OPENAPI-RQ-002` | [mobile/hooks/useTriage.ts:38](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useTriage.ts#L38) | Unresolved argument of openapi-react-query#default |
| 2 | `OPENAPI-RQ-002` | [ui/src/app/layout/useInboxCount.ts:4](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/app/layout/useInboxCount.ts#L4) | Unresolved argument of openapi-react-query#default |
| 3 | `OPENAPI-RQ-002` | [ui/src/features/discover/tabs.tsx:25](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/discover/tabs.tsx#L25) | Unresolved argument of openapi-react-query#default |
| 4 | `OPENAPI-RQ-002` | [ui/src/features/player/chapters.ts:11](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/player/chapters.ts#L11) | Unresolved argument of openapi-react-query#default |
| 5 | `OPENAPI-RQ-002` | [ui/src/features/playlists/SmartRulesEditor.tsx:57](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/playlists/SmartRulesEditor.tsx#L57) | Unresolved argument of openapi-react-query#default |
| 6 | `OPENAPI-RQ-002` | [ui/src/features/playlists/SmartRulesEditor.tsx:58](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/playlists/SmartRulesEditor.tsx#L58) | Unresolved argument of openapi-react-query#default |
| 7 | `OPENAPI-RQ-002` | [ui/src/features/playlists/SmartRulesEditor.tsx:257](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/playlists/SmartRulesEditor.tsx#L257) | Unresolved argument of openapi-react-query#default |
| 8 | `OPENAPI-RQ-002` | [ui/src/features/podcasts/PodcastCard.test.tsx:14](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/podcasts/PodcastCard.test.tsx#L14) | Unresolved argument of openapi-react-query#default |
| 9 | `OPENAPI-RQ-002` | [ui/src/features/podcasts/PodcastTagEditor.tsx:19](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/podcasts/PodcastTagEditor.tsx#L19) | Unresolved argument of openapi-react-query#default |
| 10 | `OPENAPI-RQ-002` | [ui/src/features/podcasts/PodcastsPage.tsx:112](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/podcasts/PodcastsPage.tsx#L112) | Unresolved argument of openapi-react-query#default |
| 11 | `OPENAPI-RQ-009` | [mobile/hooks/useTriage.ts:54](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useTriage.ts#L54) | Cannot verify openapi-react-query#default mutationKey, mutationFn |
| 12 | `REACT-016` | [mobile/test/router.ts:21](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/test/router.ts#L21) | Unresolved argument of react#useEffect |
| 13 | `REACT-DOM-001` | [ui/src/main.tsx:20](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/main.tsx#L20) | A condition decides whether react-dom/client#createRoot runs |
| 14 | `REACT-I18NEXT-001` | [ui/src/app/AppProviders.tsx:11](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/app/AppProviders.tsx#L11) | Cannot verify react-i18next#I18nextProvider i18n |
| 15 | `REACT-I18NEXT-001` | [ui/src/components/ErrorBoundary.test.tsx:23](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/components/ErrorBoundary.test.tsx#L23) | Cannot verify react-i18next#I18nextProvider i18n |
| 16 | `REACT-I18NEXT-001` | [ui/src/components/ErrorBoundary.test.tsx:52](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/components/ErrorBoundary.test.tsx#L52) | Cannot verify react-i18next#I18nextProvider i18n |
| 17 | `REACT-I18NEXT-001` | [ui/test/render.tsx:28](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/test/render.tsx#L28) | Cannot verify react-i18next#I18nextProvider i18n |
| 18 | `TLR-005` | [ui/test/render.tsx:35](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/test/render.tsx#L35) | Cannot verify @testing-library/react#render onUncaughtError |
| 19 | `TLR-007` | [ui/test/render.tsx:35](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/test/render.tsx#L35) | Cannot verify @testing-library/react#render legacyRoot |
| 20 | `TLR-014` | [ui/test/render.tsx:35](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/test/render.tsx#L35) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 21 | `TQ-QUERY-006` | [mobile/hooks/useCastSession.ts:24](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useCastSession.ts#L24) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [mobile/hooks/useDownloads.ts:47](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useDownloads.ts#L47) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-006` | [mobile/hooks/useDownloads.ts:86](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useDownloads.ts#L86) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 24 | `TQ-QUERY-006` | [mobile/hooks/useDownloads.ts:129](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useDownloads.ts#L129) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 25 | `TQ-QUERY-006` | [mobile/hooks/useNetworkStatus.ts:10](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useNetworkStatus.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 26 | `TQ-QUERY-006` | [mobile/hooks/useSync.ts:18](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useSync.ts#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 27 | `TQ-QUERY-006` | [mobile/hooks/useSync.ts:78](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useSync.ts#L78) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 28 | `TQ-QUERY-006` | [ui/src/features/episodes/api.ts:31](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/episodes/api.ts#L31) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 29 | `TQ-QUERY-006` | [ui/src/features/episodes/api.ts:63](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/episodes/api.ts#L63) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 30 | `TQ-QUERY-006` | [ui/src/features/player/queue.ts:35](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/player/queue.ts#L35) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-012` | [mobile/hooks/useCastSession.ts:24](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useCastSession.ts#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 32 | `TQ-QUERY-012` | [mobile/hooks/useDownloads.ts:119](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useDownloads.ts#L119) | Cannot verify @tanstack/react-query#useQuery enabled |
| 33 | `TQ-QUERY-012` | [mobile/hooks/usePlaybackUrl.ts:18](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/usePlaybackUrl.ts#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [mobile/hooks/useServerStatus.ts:16](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useServerStatus.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [mobile/hooks/useSync.ts:18](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useSync.ts#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-012` | [ui/src/features/episodes/api.ts:31](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/episodes/api.ts#L31) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 37 | `TQ-QUERY-012` | [ui/src/features/episodes/timeline.ts:15](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/src/features/episodes/timeline.ts#L15) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 38 | `TQ-QUERY-014` | [mobile/hooks/useCastSession.ts:24](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useCastSession.ts#L24) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 39 | `TQ-QUERY-015` | [mobile/hooks/useCastSession.ts:24](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useCastSession.ts#L24) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 40 | `TQ-QUERY-016` | [mobile/hooks/useCastSession.ts:24](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useCastSession.ts#L24) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 41 | `TQ-QUERY-017` | [mobile/hooks/useCastSession.ts:24](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useCastSession.ts#L24) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 42 | `TQ-QUERY-019` | [mobile/hooks/useCastSession.ts:24](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/mobile/hooks/useCastSession.ts#L24) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 43 | `VITE-REACT-005` | [ui/vite.config.ts:73](https://github.com/SamTV12345/PodFetch/blob/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73/ui/vite.config.ts#L73) | Cannot verify @vitejs/plugin-react#default compiler.logDiagnostics |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.15 | 0 | 460 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 283 | 3 | 15 |
| `openapi-react-query` | 0.5.4 | 0 | 257 | 11 | 0 |
| `react-i18next` | 17.1.13, 18.0.3 | 0 | 171 | 4 | 64 |
| `@tanstack/react-query` | 5.108.7 | 0 | 193 | 22 | 0 |
| `react` | 19.2.3, 19.3.1 | 0 | 139 | 1 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 44 | 0 | 18 |
| `vitest` | 5.1.2 | 0 | 58 | 0 | 0 |
| `zustand` | 5.1.0 | 0 | 16 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 3 | 1 | 1 |
| `i18next` | 26.7.2, 27.2.13 | 0 | 1 | 0 | 1 |
| `react-dom` | 19.2.3, 19.3.1 | 0 | 1 | 1 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,626** | **43** | **99** |

<details>
<summary>Results by rule (75 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 1 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 36 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 6 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 6 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 6 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 6 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 2 | 0 | 0 |
| [`OPENAPI-RQ-001`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L195) | 0 | 2 | 0 | 0 |
| [`OPENAPI-RQ-002`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L223-L224) | 0 | 86 | 10 | 0 |
| [`OPENAPI-RQ-003`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L225-L226) | 0 | 2 | 0 | 0 |
| [`OPENAPI-RQ-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L227-L229) | 0 | 1 | 0 | 0 |
| [`OPENAPI-RQ-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L260) | 0 | 70 | 0 | 0 |
| [`OPENAPI-RQ-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219) | 0 | 13 | 0 | 0 |
| [`OPENAPI-RQ-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L228-L228) | 0 | 1 | 0 | 0 |
| [`OPENAPI-RQ-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219) | 0 | 13 | 0 | 0 |
| [`OPENAPI-RQ-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L276) | 0 | 69 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 49 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 57 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 9 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 4 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 170 | 0 | 64 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 10 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 6 | 0 | 0 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 10 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 6 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 10 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 2 | 0 | 4 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 78 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 138 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 16 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 10 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 6 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 191 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 46 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 13 | 0 | 0 |
| [`TLUE-005`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 2 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 145 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 63 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 51 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 5 | 10 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 8 | 7 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 50 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 19 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 33 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 3 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 8 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.7.2 (rules cover 27.x), `react-i18next` 17.1.13 (rules cover 18.x).
- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 85 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@base-ui/react`, `@biomejs/biome`, `@expo-google-fonts/geist`, `@expo-google-fonts/source-serif-4`, `@expo/dom-webview`, `@expo/metro-runtime`, `@expo/vector-icons`, `@fontsource-variable/geist`, `@fontsource-variable/source-serif-4`, `@gorhom/bottom-sheet`, `@playwright/test`, `@react-native-community/slider`, `@react-native-masked-view/masked-view`, `@react-native/jest-preset`, `@tailwindcss/postcss`, `@tauri-apps/cli`, `@testing-library/dom`, `@testing-library/jest-dom`, `@testing-library/react-native`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `babel-plugin-react-compiler`, `babel-preset-expo`, `class-variance-authority`, `clsx`, `copy-text-to-clipboard`, `dompurify`, `expo`, `expo-asset`, `expo-audio`, `expo-blur`, `expo-clipboard`, `expo-constants`, `expo-crypto`, `expo-document-picker`, `expo-file-system`, `expo-font`, `expo-haptics`, `expo-linear-gradient`, `expo-linking`, `expo-localization`, `expo-network`, `expo-router`, `expo-splash-screen`, `expo-sqlite`, `expo-status-bar`, `expo-symbols`, `expo-system-ui`, `expo-video`, `expo-web-browser`, `i18next-browser-languagedetector`, `jest`, `jest-expo`, `jsdom`, `lucide-react`, `msw`, `openapi-typescript`, `oxc-transform-react`, `postcss`, `react-native`, `react-native-gesture-handler`, `react-native-progress`, `react-native-progress-circle`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-native-text-ticker`, `react-native-uuid`, `react-native-web`, `react-native-webview`, `react-native-worklets`, `react-router-dom`, `recharts`, `sharp`, `socket.io-client`, `sonner`, `tailwind-merge`, `test-renderer`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SamTV12345/PodFetch.git
cd PodFetch
git checkout 52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
