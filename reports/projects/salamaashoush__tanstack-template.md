# salamaashoush/tanstack-template

The scan reported no problems. 91 of the 270 checks stayed open.

| | |
|---|---|
| Project | [salamaashoush/tanstack-template](https://github.com/salamaashoush/tanstack-template), "TanStack Template" |
| Commit | [`761ef22`](https://github.com/salamaashoush/tanstack-template/tree/761ef228bc04d6eb1c508e3437d1bb57b50831ac) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 96 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 270 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 165 | The code follows the rule |
| Open | 91 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **270** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [salamaashoush__tanstack-template.csv](salamaashoush__tanstack-template.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 89 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **91** | |

<details>
<summary>All 91 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-007` | [src/routes/\_\_root.tsx:31](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/__root.tsx#L31) | A condition decides whether react#lazy runs |
| 2 | `TLR-005` | [src/testUtils.tsx:30](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/testUtils.tsx#L30) | Cannot verify @testing-library/react#render onUncaughtError |
| 3 | `TLR-007` | [src/testUtils.tsx:30](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/testUtils.tsx#L30) | Cannot verify @testing-library/react#render legacyRoot |
| 4 | `TLR-014` | [src/testUtils.tsx:30](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/testUtils.tsx#L30) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 5 | `TQ-QUERY-001` | [src/hooks/useUserProfile.ts:6](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/hooks/useUserProfile.ts#L6) | Unresolved argument of @tanstack/react-query#useQuery |
| 6 | `TQ-QUERY-001` | [src/routes/\_authed/dashboard/activity.tsx:22](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/activity.tsx#L22) | Unresolved argument of @tanstack/react-query#useInfiniteQuery |
| 7 | `TQ-QUERY-001` | [src/routes/\_authed/dashboard/index.tsx:37](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L37) | Unresolved argument of @tanstack/react-query#useInfiniteQuery |
| 8 | `TQ-QUERY-001` | [src/routes/\_authed/dashboard/members/index.tsx:44](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/index.tsx#L44) | Unresolved argument of @tanstack/react-query#useQuery |
| 9 | `TQ-QUERY-003` | [src/routes/\_authed/dashboard/index.tsx:36](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L36) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 10 | `TQ-QUERY-003` | [src/routes/\_authed/dashboard/members/$memberId.tsx:50](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/%24memberId.tsx#L50) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 11 | `TQ-QUERY-006` | [src/hooks/useUserProfile.ts:6](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/hooks/useUserProfile.ts#L6) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-006` | [src/routes/\_authed/dashboard/activity.tsx:22](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/activity.tsx#L22) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 13 | `TQ-QUERY-006` | [src/routes/\_authed/dashboard/index.tsx:36](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L36) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 14 | `TQ-QUERY-006` | [src/routes/\_authed/dashboard/index.tsx:37](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L37) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 15 | `TQ-QUERY-006` | [src/routes/\_authed/dashboard/members/$memberId.tsx:50](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/%24memberId.tsx#L50) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 16 | `TQ-QUERY-006` | [src/routes/\_authed/dashboard/members/index.tsx:44](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/index.tsx#L44) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-008` | [src/routes/\_authed/dashboard/activity.tsx:22](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/activity.tsx#L22) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 18 | `TQ-QUERY-008` | [src/routes/\_authed/dashboard/index.tsx:37](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L37) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 19 | `TQ-QUERY-012` | [src/hooks/useUserProfile.ts:6](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/hooks/useUserProfile.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 20 | `TQ-QUERY-012` | [src/routes/\_authed/dashboard/activity.tsx:22](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/activity.tsx#L22) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 21 | `TQ-QUERY-012` | [src/routes/\_authed/dashboard/index.tsx:37](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L37) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 22 | `TQ-QUERY-012` | [src/routes/\_authed/dashboard/members/index.tsx:44](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/index.tsx#L44) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-014` | [src/hooks/useUserProfile.ts:6](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/hooks/useUserProfile.ts#L6) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 24 | `TQ-QUERY-014` | [src/routes/\_authed/dashboard/activity.tsx:22](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/activity.tsx#L22) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 25 | `TQ-QUERY-014` | [src/routes/\_authed/dashboard/index.tsx:36](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L36) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 26 | `TQ-QUERY-014` | [src/routes/\_authed/dashboard/index.tsx:37](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L37) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 27 | `TQ-QUERY-014` | [src/routes/\_authed/dashboard/members/$memberId.tsx:50](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/%24memberId.tsx#L50) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 28 | `TQ-QUERY-014` | [src/routes/\_authed/dashboard/members/index.tsx:44](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/index.tsx#L44) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 29 | `TQ-QUERY-015` | [src/hooks/useUserProfile.ts:6](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/hooks/useUserProfile.ts#L6) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 30 | `TQ-QUERY-015` | [src/routes/\_authed/dashboard/activity.tsx:22](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/activity.tsx#L22) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 31 | `TQ-QUERY-015` | [src/routes/\_authed/dashboard/index.tsx:36](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L36) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 32 | `TQ-QUERY-015` | [src/routes/\_authed/dashboard/index.tsx:37](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L37) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 33 | `TQ-QUERY-015` | [src/routes/\_authed/dashboard/members/$memberId.tsx:50](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/%24memberId.tsx#L50) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 34 | `TQ-QUERY-015` | [src/routes/\_authed/dashboard/members/index.tsx:44](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/index.tsx#L44) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 35 | `TQ-QUERY-016` | [src/hooks/useUserProfile.ts:6](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/hooks/useUserProfile.ts#L6) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 36 | `TQ-QUERY-016` | [src/routes/\_authed/dashboard/activity.tsx:22](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/activity.tsx#L22) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 37 | `TQ-QUERY-016` | [src/routes/\_authed/dashboard/index.tsx:36](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L36) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 38 | `TQ-QUERY-016` | [src/routes/\_authed/dashboard/index.tsx:37](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L37) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 39 | `TQ-QUERY-016` | [src/routes/\_authed/dashboard/members/$memberId.tsx:50](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/%24memberId.tsx#L50) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 40 | `TQ-QUERY-016` | [src/routes/\_authed/dashboard/members/index.tsx:44](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/index.tsx#L44) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 41 | `TQ-QUERY-017` | [src/hooks/useUserProfile.ts:6](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/hooks/useUserProfile.ts#L6) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 42 | `TQ-QUERY-017` | [src/routes/\_authed/dashboard/activity.tsx:22](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/activity.tsx#L22) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 43 | `TQ-QUERY-017` | [src/routes/\_authed/dashboard/index.tsx:36](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L36) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 44 | `TQ-QUERY-017` | [src/routes/\_authed/dashboard/index.tsx:37](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L37) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 45 | `TQ-QUERY-017` | [src/routes/\_authed/dashboard/members/$memberId.tsx:50](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/%24memberId.tsx#L50) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 46 | `TQ-QUERY-017` | [src/routes/\_authed/dashboard/members/index.tsx:44](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/index.tsx#L44) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 47 | `TQ-QUERY-019` | [src/hooks/useUserProfile.ts:6](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/hooks/useUserProfile.ts#L6) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 48 | `TQ-QUERY-019` | [src/routes/\_authed/dashboard/activity.tsx:22](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/activity.tsx#L22) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 49 | `TQ-QUERY-019` | [src/routes/\_authed/dashboard/index.tsx:37](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/index.tsx#L37) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 50 | `TQ-QUERY-019` | [src/routes/\_authed/dashboard/members/index.tsx:44](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/index.tsx#L44) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 51 | `TQ-ROUTER-004` | [src/router.tsx:19](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/router.tsx#L19) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 52 | `TQ-ROUTER-008` | [src/routes/\_authed.tsx:9](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed.tsx#L9) | A condition decides whether @tanstack/react-router#redirect runs |
| 53 | `VALIBOT-006` | [src/routes/\_authed/dashboard/members/index.tsx:34](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/routes/_authed/dashboard/members/index.tsx#L34) | Cannot verify valibot#parse ~run |
| 54 | `VALIBOT-006` | [src/schema/members.ts:36](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/members.ts#L36) | Cannot verify valibot#parse ~run |
| 55 | `VALIBOT-006` | [src/server/activity.ts:12](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/server/activity.ts#L12) | Cannot verify valibot#parse ~run |
| 56 | `VALIBOT-006` | [src/server/auth.ts:23](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/server/auth.ts#L23) | Cannot verify valibot#parse ~run |
| 57 | `VALIBOT-006` | [src/server/auth.ts:43](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/server/auth.ts#L43) | Cannot verify valibot#parse ~run |
| 58 | `VALIBOT-006` | [src/server/members.ts:10](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/server/members.ts#L10) | Cannot verify valibot#parse ~run |
| 59 | `VALIBOT-006` | [src/server/members.ts:26](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/server/members.ts#L26) | Cannot verify valibot#parse ~run |
| 60 | `VALIBOT-007` | [src/schema/auth.ts:25](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/auth.ts#L25) | Cannot verify valibot#pipe ~run |
| 61 | `VALIBOT-007` | [src/schema/common.ts:5](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/common.ts#L5) | Cannot verify valibot#pipe ~run |
| 62 | `VALIBOT-007` | [src/schema/common.ts:10](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/common.ts#L10) | Cannot verify valibot#pipe ~run |
| 63 | `VALIBOT-007` | [src/schema/common.ts:15](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/common.ts#L15) | Cannot verify valibot#pipe ~run |
| 64 | `VALIBOT-007` | [src/schema/common.ts:20](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/common.ts#L20) | Cannot verify valibot#pipe ~run |
| 65 | `VALIBOT-007` | [src/schema/common.ts:25](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/common.ts#L25) | Cannot verify valibot#pipe ~run |
| 66 | `VALIBOT-007` | [src/schema/common.ts:30](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/common.ts#L30) | Cannot verify valibot#pipe ~run |
| 67 | `VALIBOT-007` | [src/schema/members.ts:20](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/members.ts#L20) | Cannot verify valibot#pipe ~run |
| 68 | `VALIBOT-007` | [src/server/activity.ts:8](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/server/activity.ts#L8) | Cannot verify valibot#pipe ~run |
| 69 | `VALIBOT-008` | [src/schema/auth.ts:25](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/auth.ts#L25) | Unresolved argument of valibot#pipe |
| 70 | `VALIBOT-008` | [src/schema/common.ts:5](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/common.ts#L5) | Unresolved argument of valibot#pipe |
| 71 | `VALIBOT-008` | [src/schema/common.ts:10](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/common.ts#L10) | Unresolved argument of valibot#pipe |
| 72 | `VALIBOT-008` | [src/schema/common.ts:15](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/common.ts#L15) | Unresolved argument of valibot#pipe |
| 73 | `VALIBOT-008` | [src/schema/common.ts:20](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/common.ts#L20) | Unresolved argument of valibot#pipe |
| 74 | `VALIBOT-008` | [src/schema/common.ts:25](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/common.ts#L25) | Unresolved argument of valibot#pipe |
| 75 | `VALIBOT-008` | [src/schema/common.ts:30](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/common.ts#L30) | Unresolved argument of valibot#pipe |
| 76 | `VALIBOT-008` | [src/schema/members.ts:20](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/members.ts#L20) | Unresolved argument of valibot#pipe |
| 77 | `VALIBOT-008` | [src/server/activity.ts:8](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/server/activity.ts#L8) | Unresolved argument of valibot#pipe |
| 78 | `VALIBOT-015` | [src/env.ts:12](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/env.ts#L12) | Cannot verify valibot#optional ~run |
| 79 | `VALIBOT-015` | [src/env.ts:17](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/env.ts#L17) | Cannot verify valibot#optional ~run |
| 80 | `VALIBOT-015` | [src/env.ts:18](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/env.ts#L18) | Cannot verify valibot#optional ~run |
| 81 | `VALIBOT-015` | [src/env.ts:19](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/env.ts#L19) | Cannot verify valibot#optional ~run |
| 82 | `VALIBOT-015` | [src/env.ts:20](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/env.ts#L20) | Cannot verify valibot#optional ~run |
| 83 | `VALIBOT-015` | [src/env.ts:21](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/env.ts#L21) | Cannot verify valibot#optional ~run |
| 84 | `VALIBOT-015` | [src/schema/members.ts:20](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/members.ts#L20) | Cannot verify valibot#optional ~run |
| 85 | `VALIBOT-015` | [src/schema/members.ts:21](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/members.ts#L21) | Cannot verify valibot#optional ~run |
| 86 | `VALIBOT-015` | [src/schema/members.ts:22](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/members.ts#L22) | Cannot verify valibot#optional ~run |
| 87 | `VALIBOT-015` | [src/schema/members.ts:23](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/members.ts#L23) | Cannot verify valibot#optional ~run |
| 88 | `VALIBOT-015` | [src/schema/members.ts:24](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/members.ts#L24) | Cannot verify valibot#optional ~run |
| 89 | `VALIBOT-015` | [src/schema/members.ts:25](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/members.ts#L25) | Cannot verify valibot#optional ~run |
| 90 | `VALIBOT-015` | [src/schema/members.ts:26](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/schema/members.ts#L26) | Cannot verify valibot#optional ~run |
| 91 | `VALIBOT-015` | [src/server/activity.ts:8](https://github.com/salamaashoush/tanstack-template/blob/761ef228bc04d6eb1c508e3437d1bb57b50831ac/src/server/activity.ts#L8) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.101.2 | 0 | 38 | 46 | 0 |
| `valibot` | 1.4.2 | 0 | 17 | 39 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 54 | 0 | 0 |
| `react` | 19.2.7 | 0 | 20 | 1 | 0 |
| `@tanstack/react-router` | 1.170.17 | 0 | 14 | 2 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 10 | 3 | 1 |
| `@vitejs/plugin-react` | 6.0.3 | 0 | 8 | 0 | 4 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 7 |
| `@tanstack/react-form` | 1.33.1 | 0 | 4 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 2 |
| `playwright` | 1.61.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.1.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **165** | **91** | **14** |

<details>
<summary>Results by rule (54 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 13 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 8 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 1 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 21 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 12 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 9 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 12 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 2 | 4 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 5 | 6 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 6 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 6 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 6 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 6 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 4 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 3 | 1 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 7 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 1 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 7 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 9 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 9 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 5 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 6 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 14 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 6 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 3 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `vitest` 4.1.10 (rules cover 5.x).
- **No matching code.** The rules for `playwright`, `react-dom`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@inlang/paraglide-js`, `@playwright/test`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/react-devtools`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tanstack/react-virtual`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/browser`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `@vitest/ui`, `class-variance-authority`, `clsx`, `happy-dom`, `husky`, `lint-staged`, `lucide-react`, `next-themes`, `nitro`, `oxfmt`, `oxlint`, `oxlint-plugin-query`, `oxlint-plugin-router`, `oxlint-tsgolint`, `shadcn`, `sonner`, `superjson`, `tailwind-merge`, `tw-animate-css`, `typescript`, `valibot-env`, `vitest-browser-react`, `vitest-dom`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/salamaashoush/tanstack-template.git
cd tanstack-template
git checkout 761ef228bc04d6eb1c508e3437d1bb57b50831ac
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
