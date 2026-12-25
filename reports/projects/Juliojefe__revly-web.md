# Juliojefe/revly-web

The scan reported no problems. 49 of the 551 checks stayed open.

| | |
|---|---|
| Project | [Juliojefe/revly-web](https://github.com/Juliojefe/revly-web) |
| Commit | [`88312bb`](https://github.com/Juliojefe/revly-web/tree/88312bbe07a83684e4765ec5e620fb4640f85301) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 49 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 551 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 301 | The code follows the rule |
| Open | 49 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 201 | The rule does not concern this place or the installed version |
| **Total** | **551** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Juliojefe__revly-web.csv](Juliojefe__revly-web.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 39 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **49** | |

<details>
<summary>All 49 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [app/(app)/explore/page.tsx:75](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/app/%28app%29/explore/page.tsx#L75) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 2 | `AXIOS-006` | [app/(app)/post/\[id\]/page.tsx:39](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/app/%28app%29/post/%5Bid%5D/page.tsx#L39) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 3 | `AXIOS-006` | [components/Post/Post.tsx:77](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L77) | A condition decides whether axios#default.delete runs |
| 4 | `AXIOS-006` | [components/Post/Post.tsx:104](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L104) | A condition decides whether axios#default.delete runs |
| 5 | `AXIOS-006` | [components/ProfilePage/ProfilePageClient.tsx:378](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ProfilePage/ProfilePageClient.tsx#L378) | A condition decides whether axios#default.delete runs |
| 6 | `AXIOS-006` | [components/UserCard/UserCard.tsx:73](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/UserCard/UserCard.tsx#L73) | A condition decides whether axios#default.delete runs |
| 7 | `AXIOS-007` | [components/Post/Post.tsx:74](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L74) | A condition decides whether axios#default.post runs |
| 8 | `AXIOS-007` | [components/Post/Post.tsx:100](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L100) | A condition decides whether axios#default.post runs |
| 9 | `AXIOS-007` | [components/ProfilePage/ProfilePageClient.tsx:382](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ProfilePage/ProfilePageClient.tsx#L382) | A condition decides whether axios#default.post runs |
| 10 | `AXIOS-007` | [components/ReportModal/ReportModal.tsx:146](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ReportModal/ReportModal.tsx#L146) | A condition decides whether axios#default.put runs |
| 11 | `AXIOS-007` | [components/ReportModal/ReportModal.tsx:152](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ReportModal/ReportModal.tsx#L152) | A condition decides whether axios#default.post runs |
| 12 | `AXIOS-007` | [components/UserCard/UserCard.tsx:75](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/UserCard/UserCard.tsx#L75) | A condition decides whether axios#default.post runs |
| 13 | `AXIOS-009` | [app/(app)/explore/page.tsx:75](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/app/%28app%29/explore/page.tsx#L75) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 14 | `AXIOS-009` | [app/(app)/post/\[id\]/page.tsx:39](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/app/%28app%29/post/%5Bid%5D/page.tsx#L39) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 15 | `AXIOS-009` | [components/Post/Post.tsx:77](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L77) | A condition decides whether axios#default.delete runs |
| 16 | `AXIOS-009` | [components/Post/Post.tsx:104](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L104) | A condition decides whether axios#default.delete runs |
| 17 | `AXIOS-009` | [components/ProfilePage/ProfilePageClient.tsx:378](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ProfilePage/ProfilePageClient.tsx#L378) | A condition decides whether axios#default.delete runs |
| 18 | `AXIOS-009` | [components/UserCard/UserCard.tsx:73](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/UserCard/UserCard.tsx#L73) | A condition decides whether axios#default.delete runs |
| 19 | `AXIOS-010` | [components/Post/Post.tsx:74](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L74) | A condition decides whether axios#default.post runs |
| 20 | `AXIOS-010` | [components/Post/Post.tsx:100](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L100) | A condition decides whether axios#default.post runs |
| 21 | `AXIOS-010` | [components/ProfilePage/ProfilePageClient.tsx:382](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ProfilePage/ProfilePageClient.tsx#L382) | A condition decides whether axios#default.post runs |
| 22 | `AXIOS-010` | [components/ReportModal/ReportModal.tsx:146](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ReportModal/ReportModal.tsx#L146) | A condition decides whether axios#default.put runs |
| 23 | `AXIOS-010` | [components/ReportModal/ReportModal.tsx:152](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ReportModal/ReportModal.tsx#L152) | A condition decides whether axios#default.post runs |
| 24 | `AXIOS-010` | [components/UserCard/UserCard.tsx:75](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/UserCard/UserCard.tsx#L75) | A condition decides whether axios#default.post runs |
| 25 | `AXIOS-012` | [app/(app)/explore/page.tsx:75](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/app/%28app%29/explore/page.tsx#L75) | Cannot verify axios#default.get validateStatus |
| 26 | `AXIOS-012` | [app/(app)/post/\[id\]/page.tsx:39](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/app/%28app%29/post/%5Bid%5D/page.tsx#L39) | Cannot verify axios#default.get validateStatus |
| 27 | `AXIOS-012` | [components/Post/Post.tsx:77](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L77) | A condition decides whether axios#default.delete runs |
| 28 | `AXIOS-012` | [components/Post/Post.tsx:104](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L104) | A condition decides whether axios#default.delete runs |
| 29 | `AXIOS-012` | [components/ProfilePage/ProfilePageClient.tsx:378](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ProfilePage/ProfilePageClient.tsx#L378) | A condition decides whether axios#default.delete runs |
| 30 | `AXIOS-012` | [components/UserCard/UserCard.tsx:73](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/UserCard/UserCard.tsx#L73) | A condition decides whether axios#default.delete runs |
| 31 | `AXIOS-013` | [components/Post/Post.tsx:74](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L74) | A condition decides whether axios#default.post runs |
| 32 | `AXIOS-013` | [components/Post/Post.tsx:100](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L100) | A condition decides whether axios#default.post runs |
| 33 | `AXIOS-013` | [components/ProfilePage/ProfilePageClient.tsx:382](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ProfilePage/ProfilePageClient.tsx#L382) | A condition decides whether axios#default.post runs |
| 34 | `AXIOS-013` | [components/ReportModal/ReportModal.tsx:146](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ReportModal/ReportModal.tsx#L146) | A condition decides whether axios#default.put runs |
| 35 | `AXIOS-013` | [components/ReportModal/ReportModal.tsx:152](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ReportModal/ReportModal.tsx#L152) | A condition decides whether axios#default.post runs |
| 36 | `AXIOS-013` | [components/UserCard/UserCard.tsx:75](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/UserCard/UserCard.tsx#L75) | A condition decides whether axios#default.post runs |
| 37 | `DATEFNS-015` | [components/Post/Post.tsx:212](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L212) | Unresolved argument of date-fns#formatDistanceToNow |
| 38 | `DATEFNS-015` | [components/PostModal/PostModal.tsx:182](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/PostModal/PostModal.tsx#L182) | Unresolved argument of date-fns#formatDistanceToNow |
| 39 | `DATEFNS-015` | [components/PostModal/PostModal.tsx:204](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/PostModal/PostModal.tsx#L204) | Unresolved argument of date-fns#formatDistanceToNow |
| 40 | `DATEFNS-015` | [components/ProfileReviews/ProfileReviews.tsx:619](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ProfileReviews/ProfileReviews.tsx#L619) | Unresolved argument of date-fns#formatDistanceToNow |
| 41 | `REACT-DOM-003` | [components/ChatListSidebar/ChatListSidebar.tsx:172](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ChatListSidebar/ChatListSidebar.tsx#L172) | A condition decides whether react-dom#createPortal runs |
| 42 | `REACT-DOM-003` | [components/ChatListSidebar/ChatListSidebar.tsx:218](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ChatListSidebar/ChatListSidebar.tsx#L218) | A condition decides whether react-dom#createPortal runs |
| 43 | `REACT-DOM-003` | [components/Navbar/Navbar.tsx:97](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Navbar/Navbar.tsx#L97) | A condition decides whether react-dom#createPortal runs |
| 44 | `REACT-DOM-003` | [components/Navbar/Navbar.tsx:103](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Navbar/Navbar.tsx#L103) | A condition decides whether react-dom#createPortal runs |
| 45 | `REACT-DOM-003` | [components/Post/Post.tsx:146](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L146) | A condition decides whether react-dom#createPortal runs |
| 46 | `REACT-DOM-003` | [components/Post/Post.tsx:164](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/Post/Post.tsx#L164) | A condition decides whether react-dom#createPortal runs |
| 47 | `REACT-DOM-003` | [components/ReportMenu/ReportMenu.tsx:59](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ReportMenu/ReportMenu.tsx#L59) | A condition decides whether react-dom#createPortal runs |
| 48 | `REACT-DOM-003` | [components/ReportMenu/ReportMenu.tsx:67](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/ReportMenu/ReportMenu.tsx#L67) | A condition decides whether react-dom#createPortal runs |
| 49 | `REACT-DOM-003` | [components/UserCard/UserCard.tsx:88](https://github.com/Juliojefe/revly-web/blob/88312bbe07a83684e4765ec5e620fb4640f85301/components/UserCard/UserCard.tsx#L88) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.3 | 0 | 87 | 0 | 163 |
| `axios` | 1.15.0 | 0 | 106 | 36 | 38 |
| `react` | 19.2.0 | 0 | 106 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 2 | 9 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 4 | 0 |
| `tailwindcss` | 4.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **301** | **49** | **201** |

<details>
<summary>Results by rule (35 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 45 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 18 | 6 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 15 | 6 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 14 | 6 | 4 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 14 | 6 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 6 | 18 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 6 | 15 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 4 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 44 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 15 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 44 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 28 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 0 | 14 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 11 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 7 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 17 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 3 | 0 | 14 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 17 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 16 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 42 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 55 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 9 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@stomp/stompjs`, `@tailwindcss/postcss`, `@types/leaflet`, `@types/node`, `@types/react`, `@types/react-dom`, `baseline-browser-mapping`, `bootstrap`, `eslint`, `eslint-config-next`, `leaflet`, `leaflet-defaulticon-compatibility`, `react-bootstrap`, `react-icons`, `react-leaflet`, `sockjs-client`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Juliojefe/revly-web.git
cd revly-web
git checkout 88312bbe07a83684e4765ec5e620fb4640f85301
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
