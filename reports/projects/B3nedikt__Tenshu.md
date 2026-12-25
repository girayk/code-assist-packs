# B3nedikt/Tenshu

The scan reported no problems. 88 of the 7,284 checks stayed open.

| | |
|---|---|
| Project | [B3nedikt/Tenshu](https://github.com/B3nedikt/Tenshu) |
| Commit | [`ad226ac`](https://github.com/B3nedikt/Tenshu/tree/ad226acff59c4f303d1c74b952d89914f33fb217) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,011 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7,284 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5,911 | The code follows the rule |
| Open | 88 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,285 | The rule does not concern this place or the installed version |
| **Total** | **7,284** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [B3nedikt__Tenshu.csv.gz](B3nedikt__Tenshu.csv.gz).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 85 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **88** | |

<details>
<summary>All 88 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-005` | [web/photos/src/lib/thumbnails.ts:112](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/lib/thumbnails.ts#L112) | Unresolved argument of react#useContext |
| 2 | `REACT-005` | [web/photos/src/lib/thumbnails.ts:179](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/lib/thumbnails.ts#L179) | Unresolved argument of react#useContext |
| 3 | `REACT-007` | [web/apex/src/App.tsx:19](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/apex/src/App.tsx#L19) | A condition decides whether react#lazy runs |
| 4 | `REACT-013` | [web/apex/src/control/apps/appRegistryContext.ts:37](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/apex/src/control/apps/appRegistryContext.ts#L37) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-013` | [web/apex/src/control/apps/appRegistryContext.ts:46](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/apex/src/control/apps/appRegistryContext.ts#L46) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-013` | [web/apex/src/control/apps/appRegistryContext.ts:56](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/apex/src/control/apps/appRegistryContext.ts#L56) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-013` | [web/photos/src/lib/feed.tsx:36](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/lib/feed.tsx#L36) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-014` | [web/photos/src/lib/feed.tsx:36](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/lib/feed.tsx#L36) | Unresolved argument of react#useSyncExternalStore |
| 9 | `TLUE-001` | [web/fit/src/components/ProfileView.test.tsx:24](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/fit/src/components/ProfileView.test.tsx#L24) | A condition decides whether @testing-library/user-event#default.type runs |
| 10 | `TLUE-002` | [web/fit/src/components/ProfileView.test.tsx:24](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/fit/src/components/ProfileView.test.tsx#L24) | A condition decides whether @testing-library/user-event#default.type runs |
| 11 | `TQ-QUERY-002` | [web/photos/src/test/render.tsx:21](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/test/render.tsx#L21) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 12 | `TQ-QUERY-006` | [web/app-kit/src/live.ts:33](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/app-kit/src/live.ts#L33) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 13 | `TQ-QUERY-006` | [web/calendar/src/lib/live.tsx:105](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/calendar/src/lib/live.tsx#L105) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-006` | [web/contacts/src/components/InvitesView.tsx:29](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/contacts/src/components/InvitesView.tsx#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 15 | `TQ-QUERY-006` | [web/contacts/src/components/InvitesView.tsx:34](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/contacts/src/components/InvitesView.tsx#L34) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [web/contacts/src/components/VerifyDialog.tsx:27](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/contacts/src/components/VerifyDialog.tsx#L27) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-006` | [web/drive/src/components/FileBrowser.tsx:171](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/FileBrowser.tsx#L171) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [web/drive/src/components/FileBrowser.tsx:179](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/FileBrowser.tsx#L179) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 19 | `TQ-QUERY-006` | [web/drive/src/components/FileBrowser.tsx:187](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/FileBrowser.tsx#L187) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-006` | [web/drive/src/components/FileBrowser.tsx:197](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/FileBrowser.tsx#L197) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 21 | `TQ-QUERY-006` | [web/drive/src/components/FileDetails.tsx:16](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/FileDetails.tsx#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [web/drive/src/components/FileDetails.tsx:20](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/FileDetails.tsx#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-006` | [web/drive/src/components/FileThumbnail.tsx:23](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/FileThumbnail.tsx#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 24 | `TQ-QUERY-006` | [web/drive/src/components/FileThumbnail.tsx:50](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/FileThumbnail.tsx#L50) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 25 | `TQ-QUERY-006` | [web/drive/src/components/HomeView.tsx:16](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/HomeView.tsx#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 26 | `TQ-QUERY-006` | [web/drive/src/components/InviteDialog.tsx:32](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/InviteDialog.tsx#L32) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 27 | `TQ-QUERY-006` | [web/drive/src/components/ManageAccessView.tsx:61](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/ManageAccessView.tsx#L61) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 28 | `TQ-QUERY-006` | [web/drive/src/components/ManageAccessView.tsx:70](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/ManageAccessView.tsx#L70) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-006` | [web/drive/src/components/ManageAccessView.tsx:75](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/ManageAccessView.tsx#L75) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-006` | [web/drive/src/components/ManageAccessView.tsx:80](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/ManageAccessView.tsx#L80) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-006` | [web/drive/src/components/MovePicker.tsx:28](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/MovePicker.tsx#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 32 | `TQ-QUERY-006` | [web/drive/src/components/OfflineDot.tsx:21](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/OfflineDot.tsx#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 33 | `TQ-QUERY-006` | [web/drive/src/components/SearchView.tsx:25](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SearchView.tsx#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 34 | `TQ-QUERY-006` | [web/drive/src/components/SearchView.tsx:120](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SearchView.tsx#L120) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 35 | `TQ-QUERY-006` | [web/drive/src/components/SettingsView.tsx:68](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SettingsView.tsx#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 36 | `TQ-QUERY-006` | [web/drive/src/components/SettingsView.tsx:95](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SettingsView.tsx#L95) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 37 | `TQ-QUERY-006` | [web/drive/src/components/SettingsView.tsx:96](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SettingsView.tsx#L96) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 38 | `TQ-QUERY-006` | [web/drive/src/components/ShareDialog.tsx:21](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/ShareDialog.tsx#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 39 | `TQ-QUERY-006` | [web/drive/src/components/ShareDialog.tsx:27](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/ShareDialog.tsx#L27) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 40 | `TQ-QUERY-006` | [web/drive/src/components/SharedFolderBrowser.tsx:49](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SharedFolderBrowser.tsx#L49) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 41 | `TQ-QUERY-006` | [web/drive/src/components/SharedFoldersView.tsx:18](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SharedFoldersView.tsx#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 42 | `TQ-QUERY-006` | [web/drive/src/components/SharedWithMeView.tsx:71](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SharedWithMeView.tsx#L71) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 43 | `TQ-QUERY-006` | [web/drive/src/components/SharedWithMeView.tsx:76](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SharedWithMeView.tsx#L76) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 44 | `TQ-QUERY-006` | [web/drive/src/components/SharedWithMeView.tsx:88](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SharedWithMeView.tsx#L88) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 45 | `TQ-QUERY-006` | [web/drive/src/components/SharedWithMeView.tsx:490](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SharedWithMeView.tsx#L490) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 46 | `TQ-QUERY-006` | [web/drive/src/components/SharesView.tsx:17](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SharesView.tsx#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 47 | `TQ-QUERY-006` | [web/drive/src/components/SyncBanner.tsx:68](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SyncBanner.tsx#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 48 | `TQ-QUERY-006` | [web/drive/src/components/SyncBanner.tsx:72](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SyncBanner.tsx#L72) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 49 | `TQ-QUERY-006` | [web/drive/src/lib/deviceSettings.ts:23](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/lib/deviceSettings.ts#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 50 | `TQ-QUERY-006` | [web/fit/src/components/Dashboard.tsx:262](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/fit/src/components/Dashboard.tsx#L262) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 51 | `TQ-QUERY-006` | [web/fit/src/components/WorkoutDetail.tsx:29](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/fit/src/components/WorkoutDetail.tsx#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 52 | `TQ-QUERY-006` | [web/fit/src/lib/history.ts:70](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/fit/src/lib/history.ts#L70) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 53 | `TQ-QUERY-006` | [web/home/src/lib/activity.ts:66](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/home/src/lib/activity.ts#L66) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 54 | `TQ-QUERY-006` | [web/maps/src/components/PlaceDetail.tsx:21](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/maps/src/components/PlaceDetail.tsx#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 55 | `TQ-QUERY-006` | [web/maps/src/components/PlaceDetail.tsx:106](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/maps/src/components/PlaceDetail.tsx#L106) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 56 | `TQ-QUERY-006` | [web/maps/src/components/PlacesView.tsx:105](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/maps/src/components/PlacesView.tsx#L105) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 57 | `TQ-QUERY-006` | [web/mia/src/components/Turns.tsx:19](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/mia/src/components/Turns.tsx#L19) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 58 | `TQ-QUERY-006` | [web/photos/src/App.tsx:90](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/App.tsx#L90) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 59 | `TQ-QUERY-006` | [web/photos/src/components/AlbumsView.tsx:101](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/components/AlbumsView.tsx#L101) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 60 | `TQ-QUERY-006` | [web/photos/src/components/PeopleView.tsx:86](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/components/PeopleView.tsx#L86) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 61 | `TQ-QUERY-006` | [web/photos/src/components/PhotoDetails.tsx:23](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/components/PhotoDetails.tsx#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 62 | `TQ-QUERY-006` | [web/photos/src/components/PhotoDetails.tsx:24](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/components/PhotoDetails.tsx#L24) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 63 | `TQ-QUERY-006` | [web/photos/src/components/SearchView.tsx:19](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/components/SearchView.tsx#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 64 | `TQ-QUERY-006` | [web/photos/src/components/Viewer.tsx:320](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/components/Viewer.tsx#L320) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 65 | `TQ-QUERY-006` | [web/photos/src/components/Viewer.tsx:381](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/components/Viewer.tsx#L381) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 66 | `TQ-QUERY-006` | [web/photos/src/lib/feed.tsx:37](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/lib/feed.tsx#L37) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 67 | `TQ-QUERY-006` | [web/timeline/src/components/MomentDetail.tsx:28](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/timeline/src/components/MomentDetail.tsx#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 68 | `TQ-QUERY-006` | [web/timeline/src/components/PlaceDetail.tsx:36](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/timeline/src/components/PlaceDetail.tsx#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 69 | `TQ-QUERY-006` | [web/timeline/src/components/RouteMap.tsx:22](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/timeline/src/components/RouteMap.tsx#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 70 | `TQ-QUERY-006` | [web/timeline/src/components/TripDetail.tsx:21](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/timeline/src/components/TripDetail.tsx#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 71 | `TQ-QUERY-012` | [web/drive/src/components/FileBrowser.tsx:187](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/FileBrowser.tsx#L187) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-012` | [web/drive/src/components/FileThumbnail.tsx:23](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/FileThumbnail.tsx#L23) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-012` | [web/drive/src/components/FileThumbnail.tsx:50](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/FileThumbnail.tsx#L50) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-012` | [web/drive/src/components/ManageAccessView.tsx:61](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/ManageAccessView.tsx#L61) | Cannot verify @tanstack/react-query#useQuery enabled |
| 75 | `TQ-QUERY-012` | [web/drive/src/components/ManageAccessView.tsx:70](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/ManageAccessView.tsx#L70) | Cannot verify @tanstack/react-query#useQuery enabled |
| 76 | `TQ-QUERY-012` | [web/drive/src/components/OfflineDot.tsx:21](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/OfflineDot.tsx#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 77 | `TQ-QUERY-012` | [web/drive/src/components/SearchView.tsx:25](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/SearchView.tsx#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 78 | `TQ-QUERY-012` | [web/drive/src/components/ShareDialog.tsx:27](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/ShareDialog.tsx#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 79 | `TQ-QUERY-012` | [web/maps/src/components/PlacesView.tsx:105](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/maps/src/components/PlacesView.tsx#L105) | Cannot verify @tanstack/react-query#useQuery enabled |
| 80 | `TQ-QUERY-012` | [web/photos/src/components/PhotoDetails.tsx:24](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/components/PhotoDetails.tsx#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 81 | `TQ-QUERY-012` | [web/photos/src/components/SearchView.tsx:19](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/components/SearchView.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 82 | `TQ-QUERY-012` | [web/photos/src/components/Viewer.tsx:320](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/photos/src/components/Viewer.tsx#L320) | Cannot verify @tanstack/react-query#useQuery enabled |
| 83 | `TQ-QUERY-012` | [web/timeline/src/components/RouteMap.tsx:22](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/timeline/src/components/RouteMap.tsx#L22) | Cannot verify @tanstack/react-query#useQuery enabled |
| 84 | `TQ-QUERY-013` | [web/apex/src/RuntimeLaziness.test.tsx:31](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/apex/src/RuntimeLaziness.test.tsx#L31) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 85 | `TQ-QUERY-013` | [web/drive/src/components/FileBrowser.test.tsx:261](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/drive/src/components/FileBrowser.test.tsx#L261) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 86 | `VITE-001` | [web/fit/vite.config.ts:14](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/fit/vite.config.ts#L14) | Unresolved argument of vite#mergeConfig |
| 87 | `VITE-001` | [web/maps/vite.config.ts:15](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/maps/vite.config.ts#L15) | Unresolved argument of vite#mergeConfig |
| 88 | `VITE-001` | [web/timeline/vite.config.ts:16](https://github.com/B3nedikt/Tenshu/blob/ad226acff59c4f303d1c74b952d89914f33fb217/web/timeline/vite.config.ts#L16) | Unresolved argument of vite#mergeConfig |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.7 | 0 | 2,633 | 2 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 2,156 | 0 | 220 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 630 |
| `@tanstack/react-query` | 5.103.1 | 0 | 524 | 75 | 0 |
| `react` | 19.3.0 | 0 | 571 | 8 | 0 |
| `react-i18next` | 17.0.14 | 0 | 0 | 0 | 421 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 20 | 0 | 10 |
| `vite` | 8.3.0 | 0 | 3 | 3 | 0 |
| `i18next` | 26.4.2 | 0 | 0 | 0 | 4 |
| `react-dom` | 19.3.0 | 0 | 4 | 0 | 0 |
| `react-router` | 8.4.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `zustand` | 5.0.15 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5,911** | **88** | **1,285** |

<details>
<summary>Results by rule (75 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 2 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 1 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 16 | 2 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 4 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 5 | 4 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 8 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 186 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 56 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 290 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 17 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 403 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 216 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 5 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 216 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 5 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 216 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 1 | 0 | 4 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 434 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1,034 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 24 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 216 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 5 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 661 | 1 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 49 | 1 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 30 | 0 | 0 |
| [`TLUE-005`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 5 | 0 | 0 |
| [`TLUE-006`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L55) | 0 | 12 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 612 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 81 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 272 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 187 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 71 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 6 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 1 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 1 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 4 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 71 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 1 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 151 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 151 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 71 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 193 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 68 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 31 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 2 | 59 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 48 | 13 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 28 | 2 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 61 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 68 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 61 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 61 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 32 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 61 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 3 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 5 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 66 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 225 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 18 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 306 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 15 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.4.2 (rules cover 27.x), `react-i18next` 17.0.14 (rules cover 18.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `react-router`, `tailwindcss`, `zustand` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@tailwindcss/node`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@types/node`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fake-indexeddb`, `globals`, `i18next-browser-languagedetector`, `i18next-icu`, `intl-messageformat`, `jsdom`, `jsqr`, `maplibre-gl`, `marked`, `playwright-core`, `pmtiles`, `qrcode`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/B3nedikt/Tenshu.git
cd Tenshu
git checkout ad226acff59c4f303d1c74b952d89914f33fb217
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
