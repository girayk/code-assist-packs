# Rafiul001/Govt-Project-2-Demo

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [Rafiul001/Govt-Project-2-Demo](https://github.com/Rafiul001/Govt-Project-2-Demo) |
| Commit | [`7d6f8ed`](https://github.com/Rafiul001/Govt-Project-2-Demo/tree/7d6f8edbb214122b4b630190e9ab3271df2b0fe5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 227 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,083 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 470 | The code follows the rule |
| Open | 59 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 552 | The rule does not concern this place or the installed version |
| **Total** | **1,083** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Rafiul001__Govt-Project-2-Demo.csv](Rafiul001__Govt-Project-2-Demo.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 2 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.0 |
| Review | Confirmed by a script |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 2 places</summary>

- [src/client/src/components/pages/BranchEditPage.tsx:295](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/components/pages/BranchEditPage.tsx#L295)
- [src/client/src/components/pages/PageEditPage.tsx:291](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/components/pages/PageEditPage.tsx#L291)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 42 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 16 | It comes from other components or from a condition. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **59** | |

<details>
<summary>All 59 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/landing-page/app/\[menu\]/\[submenu\]/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/%5Bmenu%5D/%5Bsubmenu%5D/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/landing-page/app/\[menu\]/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/%5Bmenu%5D/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/landing-page/app/events/\[id\]/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/events/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/landing-page/app/events/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/events/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/landing-page/app/members/\[slug\]/\[id\]/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/members/%5Bslug%5D/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/landing-page/app/members/\[slug\]/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/members/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/landing-page/app/notices/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/notices/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/landing-page/app/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-IMAGE-001` | [src/landing-page/components/organisms/SiteFooter.tsx:36](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/components/organisms/SiteFooter.tsx#L36) | Cannot verify next/image#default width, height |
| 10 | `NEXT-IMAGE-001` | [src/landing-page/components/organisms/SiteHeader.tsx:73](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/components/organisms/SiteHeader.tsx#L73) | Cannot verify next/image#default width, height |
| 11 | `NEXT-LINK-001` | [src/landing-page/components/organisms/EventsArchive.tsx:391](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/components/organisms/EventsArchive.tsx#L391) | Cannot verify next/link#default href, as |
| 12 | `NEXT-LINK-001` | [src/landing-page/components/organisms/EventsArchive.tsx:408](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/components/organisms/EventsArchive.tsx#L408) | Cannot verify next/link#default href, as |
| 13 | `NEXT-LINK-001` | [src/landing-page/components/organisms/EventsArchive.tsx:423](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/components/organisms/EventsArchive.tsx#L423) | Cannot verify next/link#default href, as |
| 14 | `NEXT-LINK-001` | [src/landing-page/components/organisms/NavBar.tsx:51](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/components/organisms/NavBar.tsx#L51) | Cannot verify next/link#default href, as |
| 15 | `NEXT-LINK-001` | [src/landing-page/components/organisms/NavBar.tsx:141](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/components/organisms/NavBar.tsx#L141) | Cannot verify next/link#default href, as |
| 16 | `NEXT-RSC-001` | [src/landing-page/app/\[menu\]/\[submenu\]/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/%5Bmenu%5D/%5Bsubmenu%5D/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-RSC-001` | [src/landing-page/app/\[menu\]/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/%5Bmenu%5D/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-RSC-001` | [src/landing-page/app/events/\[id\]/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/events/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-RSC-001` | [src/landing-page/app/events/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/events/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-RSC-001` | [src/landing-page/app/members/\[slug\]/\[id\]/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/members/%5Bslug%5D/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-RSC-001` | [src/landing-page/app/members/\[slug\]/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/members/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-RSC-001` | [src/landing-page/app/notices/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/notices/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-RSC-001` | [src/landing-page/app/page.tsx:1](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/landing-page/app/page.tsx#L1) | Unresolved nested view calls |
| 24 | `PINO-007` | [src/shared/utils/pino-logger.ts:6](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/shared/utils/pino-logger.ts#L6) | Cannot verify pino#default transport.targets |
| 25 | `REACT-013` | [src/client/src/hooks/useMediaQuery.ts:32](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useMediaQuery.ts#L32) | Unresolved argument of react#useSyncExternalStore |
| 26 | `REACT-014` | [src/client/src/hooks/useMediaQuery.ts:32](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useMediaQuery.ts#L32) | Unresolved argument of react#useSyncExternalStore |
| 27 | `REACT-DOM-001` | [src/client/src/main.tsx:23](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/main.tsx#L23) | A condition decides whether react-dom/client#default.createRoot runs |
| 28 | `TQ-QUERY-006` | [src/client/src/hooks/useAdmins.ts:27](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useAdmins.ts#L27) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-006` | [src/client/src/hooks/useBanners.ts:23](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useBanners.ts#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-006` | [src/client/src/hooks/useBanners.ts:37](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useBanners.ts#L37) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-006` | [src/client/src/hooks/useBranches.ts:25](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useBranches.ts#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 32 | `TQ-QUERY-006` | [src/client/src/hooks/useBranches.ts:40](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useBranches.ts#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 33 | `TQ-QUERY-006` | [src/client/src/hooks/useEvents.ts:23](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useEvents.ts#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 34 | `TQ-QUERY-006` | [src/client/src/hooks/useEvents.ts:39](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useEvents.ts#L39) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 35 | `TQ-QUERY-006` | [src/client/src/hooks/useMemberCategories.ts:24](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useMemberCategories.ts#L24) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 36 | `TQ-QUERY-006` | [src/client/src/hooks/useMembers.ts:19](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useMembers.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 37 | `TQ-QUERY-006` | [src/client/src/hooks/useMembers.ts:35](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useMembers.ts#L35) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 38 | `TQ-QUERY-006` | [src/client/src/hooks/useMenus.ts:22](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useMenus.ts#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 39 | `TQ-QUERY-006` | [src/client/src/hooks/useMenus.ts:36](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useMenus.ts#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 40 | `TQ-QUERY-006` | [src/client/src/hooks/useNotices.ts:23](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useNotices.ts#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 41 | `TQ-QUERY-006` | [src/client/src/hooks/useNotices.ts:37](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useNotices.ts#L37) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 42 | `TQ-QUERY-006` | [src/client/src/hooks/usePages.ts:16](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/usePages.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 43 | `TQ-QUERY-006` | [src/client/src/hooks/usePages.ts:34](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/usePages.ts#L34) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 44 | `TQ-QUERY-006` | [src/client/src/hooks/useSubmenus.ts:22](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useSubmenus.ts#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 45 | `TQ-QUERY-006` | [src/client/src/hooks/useSubmenus.ts:38](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useSubmenus.ts#L38) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 46 | `TQ-QUERY-012` | [src/client/src/hooks/useAdmins.ts:27](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useAdmins.ts#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 47 | `TQ-QUERY-012` | [src/client/src/hooks/useBanners.ts:37](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useBanners.ts#L37) | Cannot verify @tanstack/react-query#useQuery enabled |
| 48 | `TQ-QUERY-012` | [src/client/src/hooks/useBranches.ts:25](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useBranches.ts#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 49 | `TQ-QUERY-012` | [src/client/src/hooks/useBranches.ts:40](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useBranches.ts#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [src/client/src/hooks/useEvents.ts:39](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useEvents.ts#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [src/client/src/hooks/useMemberCategories.ts:24](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useMemberCategories.ts#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-012` | [src/client/src/hooks/useMembers.ts:35](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useMembers.ts#L35) | Cannot verify @tanstack/react-query#useQuery enabled |
| 53 | `TQ-QUERY-012` | [src/client/src/hooks/useMenus.ts:36](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useMenus.ts#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 54 | `TQ-QUERY-012` | [src/client/src/hooks/useNotices.ts:37](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useNotices.ts#L37) | Cannot verify @tanstack/react-query#useQuery enabled |
| 55 | `TQ-QUERY-012` | [src/client/src/hooks/usePages.ts:16](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/usePages.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 56 | `TQ-QUERY-012` | [src/client/src/hooks/usePages.ts:34](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/usePages.ts#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 57 | `TQ-QUERY-012` | [src/client/src/hooks/useSubmenus.ts:38](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/hooks/useSubmenus.ts#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 58 | `TQ-ROUTER-004` | [src/client/src/main.tsx:11](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/main.tsx#L11) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 59 | `TQ-ROUTER-005` | [src/client/src/main.tsx:27](https://github.com/Rafiul001/Govt-Project-2-Demo/blob/7d6f8edbb214122b4b630190e9ab3271df2b0fe5/src/client/src/main.tsx#L27) | Cannot verify @tanstack/react-router#RouterProvider router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 1.0.0-rc.4 | 0 | 0 | 0 | 330 |
| `next` | 16.2.9 | 0 | 58 | 23 | 211 |
| `@tanstack/react-query` | 5.101.2 | 0 | 197 | 30 | 0 |
| `zod` | 4.4.3 | 0 | 109 | 0 | 0 |
| `react` | 19.2.4, 19.2.7 | 0 | 50 | 2 | 0 |
| `@tanstack/react-form` | 1.33.0 | 2 | 26 | 0 | 0 |
| `@tanstack/react-router` | 1.170.16 | 0 | 19 | 2 | 0 |
| `pino` | 10.3.1 | 0 | 3 | 1 | 3 |
| `@vitejs/plugin-react` | 6.0.3 | 0 | 4 | 0 | 2 |
| `hono` | 4.12.27 | 0 | 0 | 0 | 6 |
| `zustand` | 5.0.14 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.2.4, 19.2.7 | 0 | 0 | 1 | 0 |
| `pg` | 8.22.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.1, 4.3.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **470** | **59** | **552** |

<details>
<summary>Results by rule (77 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 10 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 12 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 294 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 13 |
| [`HONO-002`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L114-L116) | 0 | 0 | 0 | 2 |
| [`HONO-005`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jws.ts#L221-L222) | 0 | 0 | 0 | 2 |
| [`HONO-014`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L128-L130) | 0 | 0 | 0 | 2 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 75 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 10 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 75 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 20 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 8 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 5 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 10 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 23 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 11 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 3 | 8 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 11 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 28 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 13 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 13 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 2 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 55 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 18 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 7 | 12 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 55 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 10 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 101 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.4 (rules cover 0.x), `hono` 4.12.27 (rules cover 5.x).
- **No matching code.** The rules for `pg`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@eslint/js`, `@heroui/react`, `@heroui/styles`, `@hono/node-server`, `@hono/zod-validator`, `@ianvs/prettier-plugin-sort-imports`, `@mdxeditor/editor`, `@rolldown/plugin-babel`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@tanstack/react-router-devtools`, `@tanstack/router-plugin`, `@types/babel__core`, `@types/bun`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `argon2`, `babel-plugin-react-compiler`, `cloudinary`, `concurrently`, `dotenv`, `drizzle-kit`, `esbuild`, `eslint`, `eslint-config-next`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `ky`, `lucide-react`, `pino-pretty`, `prettier`, `react-markdown`, `rehype-raw`, `rehype-sanitize`, `remark-gfm`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Rafiul001/Govt-Project-2-Demo.git
cd Govt-Project-2-Demo
git checkout 7d6f8edbb214122b4b630190e9ab3271df2b0fe5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
