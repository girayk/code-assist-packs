# n4mlz/sns-frontend

The scan reported 10 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [n4mlz/sns-frontend](https://github.com/n4mlz/sns-frontend) |
| Commit | [`7641774`](https://github.com/n4mlz/sns-frontend/tree/76417748e9beefa00ffc60d61f0c01336e2ac076) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 82 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 466 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 10 | Code Assist found that the code breaks the rule |
| Passed | 104 | The code follows the rule |
| Open | 117 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 235 | The rule does not concern this place or the installed version |
| **Total** | **466** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [n4mlz__sns-frontend.csv](n4mlz__sns-frontend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `OPENAPI-FETCH-004`, 10 places

| | |
|---|---|
| Rule | `OPENAPI-FETCH-004` ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312)) |
| Severity | Warning |
| Library | `openapi-fetch` 0.17.0 |
| Review | Confirmed by reading the code |

**Problem.** openapi-fetch request methods (GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS, TRACE) are async wrappers around coreFetch and resolve to { data, error, response }; a discarded call never observes the result.

**Fix.** await the call or keep the promise: const { data, error, response } = await api.GET('/path').

<details>
<summary>All 10 places</summary>

- [src/app/notifications/page.tsx:53](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/notifications/page.tsx#L53)
- [src/app/posts/\[postId\]/page-client.tsx:30](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/posts/%5BpostId%5D/page-client.tsx#L30)
- [src/app/posts/\[postId\]/page-client.tsx:35](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/posts/%5BpostId%5D/page-client.tsx#L35)
- [src/app/users/\[userName\]/page-client.tsx:96](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/users/%5BuserName%5D/page-client.tsx#L96)
- [src/app/users/\[userName\]/page-client.tsx:106](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/users/%5BuserName%5D/page-client.tsx#L106)
- [src/components/ui/post.tsx:33](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/components/ui/post.tsx#L33)
- [src/components/ui/post.tsx:38](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/components/ui/post.tsx#L38)
- [src/components/ui/user.tsx:29](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/components/ui/user.tsx#L29)
- [src/components/ui/user.tsx:35](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/components/ui/user.tsx#L35)
- [src/components/ui/user.tsx:41](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/components/ui/user.tsx#L41)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 87 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 25 | For example, a function builds the configuration. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **117** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.js:2](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/next.config.js#L2))

<details>
<summary>All 117 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/utils/time.ts:25](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/utils/time.ts#L25) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [src/utils/time.ts:29](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/utils/time.ts#L29) | A condition decides whether date-fns#format runs |
| 3 | `NEXT-APP-001` | [src/app/about/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/about/page.tsx#L1) | - |
| 4 | `NEXT-APP-001` | [src/app/announcements/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/announcements/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [src/app/home/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/home/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [src/app/notifications/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/notifications/page.tsx#L1) | - |
| 7 | `NEXT-APP-001` | [src/app/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/page.tsx#L1) | - |
| 8 | `NEXT-APP-001` | [src/app/posts/\[postId\]/likes/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/posts/%5BpostId%5D/likes/page.tsx#L1) | - |
| 9 | `NEXT-APP-001` | [src/app/posts/\[postId\]/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/posts/%5BpostId%5D/page.tsx#L1) | - |
| 10 | `NEXT-APP-001` | [src/app/privacy-policy/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/privacy-policy/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [src/app/requests/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/requests/page.tsx#L1) | - |
| 12 | `NEXT-APP-001` | [src/app/search/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/search/page.tsx#L1) | - |
| 13 | `NEXT-APP-001` | [src/app/settings/deleteAccount/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/deleteAccount/page.tsx#L1) | - |
| 14 | `NEXT-APP-001` | [src/app/settings/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/page.tsx#L1) | - |
| 15 | `NEXT-APP-001` | [src/app/settings/profile/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/profile/page.tsx#L1) | - |
| 16 | `NEXT-APP-001` | [src/app/settings/userName/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/userName/page.tsx#L1) | - |
| 17 | `NEXT-APP-001` | [src/app/terms-of-service/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/terms-of-service/page.tsx#L1) | - |
| 18 | `NEXT-APP-001` | [src/app/users/\[userName\]/mutuals/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/users/%5BuserName%5D/mutuals/page.tsx#L1) | - |
| 19 | `NEXT-APP-001` | [src/app/users/\[userName\]/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/users/%5BuserName%5D/page.tsx#L1) | - |
| 20 | `NEXT-CLIENT-001` | [src/app/about/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/about/page.tsx#L1) | - |
| 21 | `NEXT-CLIENT-001` | [src/app/about/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/about/page.tsx#L1) | - |
| 22 | `NEXT-CLIENT-001` | [src/app/home/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/home/page.tsx#L1) | - |
| 23 | `NEXT-CLIENT-001` | [src/app/home/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/home/page.tsx#L1) | - |
| 24 | `NEXT-CLIENT-001` | [src/app/notifications/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/notifications/page.tsx#L1) | - |
| 25 | `NEXT-CLIENT-001` | [src/app/notifications/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/notifications/page.tsx#L1) | - |
| 26 | `NEXT-CLIENT-001` | [src/app/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/page.tsx#L1) | - |
| 27 | `NEXT-CLIENT-001` | [src/app/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/page.tsx#L1) | - |
| 28 | `NEXT-CLIENT-001` | [src/app/requests/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/requests/page.tsx#L1) | - |
| 29 | `NEXT-CLIENT-001` | [src/app/requests/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/requests/page.tsx#L1) | - |
| 30 | `NEXT-CLIENT-001` | [src/app/search/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/search/page.tsx#L1) | - |
| 31 | `NEXT-CLIENT-001` | [src/app/search/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/search/page.tsx#L1) | - |
| 32 | `NEXT-CLIENT-001` | [src/app/settings/deleteAccount/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/deleteAccount/page.tsx#L1) | - |
| 33 | `NEXT-CLIENT-001` | [src/app/settings/deleteAccount/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/deleteAccount/page.tsx#L1) | - |
| 34 | `NEXT-CLIENT-001` | [src/app/settings/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/page.tsx#L1) | - |
| 35 | `NEXT-CLIENT-001` | [src/app/settings/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/page.tsx#L1) | - |
| 36 | `NEXT-CLIENT-001` | [src/app/settings/profile/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/profile/page.tsx#L1) | - |
| 37 | `NEXT-CLIENT-001` | [src/app/settings/profile/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/profile/page.tsx#L1) | - |
| 38 | `NEXT-CLIENT-001` | [src/app/settings/userName/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/userName/page.tsx#L1) | - |
| 39 | `NEXT-CLIENT-001` | [src/app/settings/userName/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/userName/page.tsx#L1) | - |
| 40 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 41 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/next.config.js#L1) | Unresolved configuration field distDir |
| 42 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/next.config.js#L1) | Unresolved configuration field basePath |
| 43 | `NEXT-EXPORT-001` | [next.config.js:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/next.config.js#L1) | Unresolved configuration combination |
| 44 | `NEXT-FETCH-001` | [src/app/announcements/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/announcements/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/layout.tsx#L1) | - |
| 46 | `NEXT-FETCH-001` | [src/app/posts/\[postId\]/likes/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/posts/%5BpostId%5D/likes/page.tsx#L1) | - |
| 47 | `NEXT-FETCH-001` | [src/app/posts/\[postId\]/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/posts/%5BpostId%5D/page.tsx#L1) | - |
| 48 | `NEXT-FETCH-001` | [src/app/privacy-policy/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/privacy-policy/page.tsx#L1) | - |
| 49 | `NEXT-FETCH-001` | [src/app/terms-of-service/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/terms-of-service/page.tsx#L1) | - |
| 50 | `NEXT-FETCH-001` | [src/app/users/\[userName\]/mutuals/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/users/%5BuserName%5D/mutuals/page.tsx#L1) | - |
| 51 | `NEXT-FETCH-001` | [src/app/users/\[userName\]/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/users/%5BuserName%5D/page.tsx#L1) | - |
| 52 | `NEXT-GROUP-001` | [src/app/about/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/about/page.tsx#L1) | - |
| 53 | `NEXT-GROUP-001` | [src/app/announcements/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/announcements/page.tsx#L1) | - |
| 54 | `NEXT-GROUP-001` | [src/app/home/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/home/page.tsx#L1) | - |
| 55 | `NEXT-GROUP-001` | [src/app/notifications/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/notifications/page.tsx#L1) | - |
| 56 | `NEXT-GROUP-001` | [src/app/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/page.tsx#L1) | - |
| 57 | `NEXT-GROUP-001` | [src/app/privacy-policy/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/privacy-policy/page.tsx#L1) | - |
| 58 | `NEXT-GROUP-001` | [src/app/requests/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/requests/page.tsx#L1) | - |
| 59 | `NEXT-GROUP-001` | [src/app/search/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/search/page.tsx#L1) | - |
| 60 | `NEXT-GROUP-001` | [src/app/settings/deleteAccount/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/deleteAccount/page.tsx#L1) | - |
| 61 | `NEXT-GROUP-001` | [src/app/settings/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/page.tsx#L1) | - |
| 62 | `NEXT-GROUP-001` | [src/app/settings/profile/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/profile/page.tsx#L1) | - |
| 63 | `NEXT-GROUP-001` | [src/app/settings/userName/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/userName/page.tsx#L1) | - |
| 64 | `NEXT-GROUP-001` | [src/app/terms-of-service/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/terms-of-service/page.tsx#L1) | - |
| 65 | `NEXT-LAYOUT-001` | [src/app/layout.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/layout.tsx#L1) | - |
| 66 | `NEXT-LINK-001` | [src/components/elements/customLinkify.tsx:37](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/components/elements/customLinkify.tsx#L37) | Cannot verify next/link#default href, as |
| 67 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/next.config.js#L1) | Unresolved configuration combination |
| 68 | `NEXT-META-001` | [src/app/about/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/about/page.tsx#L1) | - |
| 69 | `NEXT-META-001` | [src/app/announcements/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/announcements/page.tsx#L1) | - |
| 70 | `NEXT-META-001` | [src/app/home/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/home/page.tsx#L1) | - |
| 71 | `NEXT-META-001` | [src/app/layout.tsx:11](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/layout.tsx#L11) | - |
| 72 | `NEXT-META-001` | [src/app/notifications/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/notifications/page.tsx#L1) | - |
| 73 | `NEXT-META-001` | [src/app/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/page.tsx#L1) | - |
| 74 | `NEXT-META-001` | [src/app/posts/\[postId\]/likes/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/posts/%5BpostId%5D/likes/page.tsx#L1) | - |
| 75 | `NEXT-META-001` | [src/app/posts/\[postId\]/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/posts/%5BpostId%5D/page.tsx#L1) | - |
| 76 | `NEXT-META-001` | [src/app/privacy-policy/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/privacy-policy/page.tsx#L1) | - |
| 77 | `NEXT-META-001` | [src/app/requests/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/requests/page.tsx#L1) | - |
| 78 | `NEXT-META-001` | [src/app/search/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/search/page.tsx#L1) | - |
| 79 | `NEXT-META-001` | [src/app/settings/deleteAccount/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/deleteAccount/page.tsx#L1) | - |
| 80 | `NEXT-META-001` | [src/app/settings/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/page.tsx#L1) | - |
| 81 | `NEXT-META-001` | [src/app/settings/profile/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/profile/page.tsx#L1) | - |
| 82 | `NEXT-META-001` | [src/app/settings/userName/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/userName/page.tsx#L1) | - |
| 83 | `NEXT-META-001` | [src/app/terms-of-service/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/terms-of-service/page.tsx#L1) | - |
| 84 | `NEXT-META-001` | [src/app/users/\[userName\]/mutuals/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/users/%5BuserName%5D/mutuals/page.tsx#L1) | - |
| 85 | `NEXT-META-001` | [src/app/users/\[userName\]/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/users/%5BuserName%5D/page.tsx#L1) | - |
| 86 | `NEXT-RSC-001` | [src/app/announcements/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/announcements/page.tsx#L1) | Unresolved nested view calls |
| 87 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/layout.tsx#L1) | - |
| 88 | `NEXT-RSC-001` | [src/app/posts/\[postId\]/likes/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/posts/%5BpostId%5D/likes/page.tsx#L1) | - |
| 89 | `NEXT-RSC-001` | [src/app/posts/\[postId\]/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/posts/%5BpostId%5D/page.tsx#L1) | - |
| 90 | `NEXT-RSC-001` | [src/app/privacy-policy/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/privacy-policy/page.tsx#L1) | - |
| 91 | `NEXT-RSC-001` | [src/app/terms-of-service/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/terms-of-service/page.tsx#L1) | - |
| 92 | `NEXT-RSC-001` | [src/app/users/\[userName\]/mutuals/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/users/%5BuserName%5D/mutuals/page.tsx#L1) | - |
| 93 | `NEXT-RSC-001` | [src/app/users/\[userName\]/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/users/%5BuserName%5D/page.tsx#L1) | - |
| 94 | `NEXT-RSC-001` | [src/constants/announcement.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/constants/announcement.tsx#L1) | - |
| 95 | `NEXT-RSC-001` | [src/constants/env.ts:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/constants/env.ts#L1) | - |
| 96 | `NEXT-RSC-001` | [src/constants/metadata.ts:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/constants/metadata.ts#L1) | - |
| 97 | `NEXT-RSC-001` | [src/utils/time.ts:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/utils/time.ts#L1) | - |
| 98 | `NEXT-RUNTIME-002` | [src/app/about/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/about/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 99 | `NEXT-RUNTIME-002` | [src/app/announcements/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/announcements/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 100 | `NEXT-RUNTIME-002` | [src/app/home/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/home/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 101 | `NEXT-RUNTIME-002` | [src/app/layout.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 102 | `NEXT-RUNTIME-002` | [src/app/notifications/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/notifications/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 103 | `NEXT-RUNTIME-002` | [src/app/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 104 | `NEXT-RUNTIME-002` | [src/app/posts/\[postId\]/likes/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/posts/%5BpostId%5D/likes/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 105 | `NEXT-RUNTIME-002` | [src/app/posts/\[postId\]/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/posts/%5BpostId%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 106 | `NEXT-RUNTIME-002` | [src/app/privacy-policy/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/privacy-policy/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 107 | `NEXT-RUNTIME-002` | [src/app/requests/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/requests/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 108 | `NEXT-RUNTIME-002` | [src/app/search/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/search/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 109 | `NEXT-RUNTIME-002` | [src/app/settings/deleteAccount/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/deleteAccount/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 110 | `NEXT-RUNTIME-002` | [src/app/settings/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 111 | `NEXT-RUNTIME-002` | [src/app/settings/profile/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/profile/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 112 | `NEXT-RUNTIME-002` | [src/app/settings/userName/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/settings/userName/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 113 | `NEXT-RUNTIME-002` | [src/app/terms-of-service/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/terms-of-service/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 114 | `NEXT-RUNTIME-002` | [src/app/users/\[userName\]/mutuals/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/users/%5BuserName%5D/mutuals/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 115 | `NEXT-RUNTIME-002` | [src/app/users/\[userName\]/page.tsx:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/src/app/users/%5BuserName%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 116 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/next.config.js#L1) | Unresolved configuration field target |
| 117 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/n4mlz/sns-frontend/blob/76417748e9beefa00ffc60d61f0c01336e2ac076/next.config.js#L1) | Unresolved configuration field transpilePackages |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.2 | 0 | 1 | 115 | 232 |
| `react` | 19.3.0 | 0 | 35 | 0 | 0 |
| `react-hook-form` | 7.90.0 | 0 | 35 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 10 | 15 | 0 | 3 |
| `zod` | 4.6.5 | 0 | 17 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 1 | 2 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **10** | **104** | **117** | **235** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 89 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 17 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 89 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 20 | 16 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 8 | 10 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 13 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 18 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 12 | 10 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 18 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 17 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 10 | 13 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 17 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 7 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 7 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 7 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 7 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 7 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chakra-ui/icons`, `@chakra-ui/react`, `@chakra-ui/styled-system`, `@chakra-ui/theme-tools`, `@emotion/react`, `@emotion/styled`, `@hookform/resolvers`, `@serwist/cli`, `@serwist/next`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `embla-carousel-autoplay`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-import`, `firebase`, `linkify-react`, `linkifyjs`, `motion`, `normalize.css`, `openapi-typescript`, `prettier`, `react-easy-crop`, `react-icons`, `react-router-dom`, `rich-textarea`, `serwist`, `sharp`, `swr`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/n4mlz/sns-frontend.git
cd sns-frontend
git checkout 76417748e9beefa00ffc60d61f0c01336e2ac076
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
