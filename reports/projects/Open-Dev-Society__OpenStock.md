# Open-Dev-Society/OpenStock

The scan reported no problems. 291 of the 1,880 checks stayed open.

| | |
|---|---|
| Project | [Open-Dev-Society/OpenStock](https://github.com/Open-Dev-Society/OpenStock) |
| Commit | [`56e5f31`](https://github.com/Open-Dev-Society/OpenStock/tree/56e5f31383455ed77e33c4ff3d94781aaf91090e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 278 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,880 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 184 | The code follows the rule |
| Open | 291 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,405 | The rule does not concern this place or the installed version |
| **Total** | **1,880** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Open-Dev-Society__OpenStock.csv](Open-Dev-Society__OpenStock.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 218 | Usually a project-wide gap, listed below, keeps these checks open. |
| The rendered output cannot be read | 44 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 11 | Another function builds it. |
| A configuration value cannot be read | 6 | For example, a function builds the configuration. |
| The code may not run | 1 | It depends on a condition that the source does not settle. |
| **Total** | **291** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/next.config.ts#L1))

<details>
<summary>All 291 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [lib/better-auth/auth.ts:27](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/better-auth/auth.ts#L27) | Cannot verify better-auth#betterAuth secret |
| 2 | `NEXT-ACTION-001` | [lib/actions/adanos.actions.ts:68](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/adanos.actions.ts#L68) | - |
| 3 | `NEXT-ACTION-001` | [lib/actions/alert.actions.ts:20](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/alert.actions.ts#L20) | - |
| 4 | `NEXT-ACTION-001` | [lib/actions/alert.actions.ts:75](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/alert.actions.ts#L75) | - |
| 5 | `NEXT-ACTION-001` | [lib/actions/alert.actions.ts:87](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/alert.actions.ts#L87) | - |
| 6 | `NEXT-ACTION-001` | [lib/actions/alphai.actions.ts:32](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/alphai.actions.ts#L32) | - |
| 7 | `NEXT-ACTION-001` | [lib/actions/auth.actions.ts:27](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/auth.actions.ts#L27) | - |
| 8 | `NEXT-ACTION-001` | [lib/actions/auth.actions.ts:67](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/auth.actions.ts#L67) | - |
| 9 | `NEXT-ACTION-001` | [lib/actions/auth.actions.ts:102](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/auth.actions.ts#L102) | - |
| 10 | `NEXT-ACTION-001` | [lib/actions/auth.actions.ts:116](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/auth.actions.ts#L116) | - |
| 11 | `NEXT-ACTION-001` | [lib/actions/auth.actions.ts:154](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/auth.actions.ts#L154) | - |
| 12 | `NEXT-ACTION-001` | [lib/actions/auth.actions.ts:173](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/auth.actions.ts#L173) | - |
| 13 | `NEXT-ACTION-001` | [lib/actions/finnhub.actions.ts:185](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/finnhub.actions.ts#L185) | - |
| 14 | `NEXT-ACTION-001` | [lib/actions/finnhub.actions.ts:197](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/finnhub.actions.ts#L197) | - |
| 15 | `NEXT-ACTION-001` | [lib/actions/finnhub.actions.ts:203](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/finnhub.actions.ts#L203) | - |
| 16 | `NEXT-ACTION-001` | [lib/actions/finnhub.actions.ts:241](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/finnhub.actions.ts#L241) | - |
| 17 | `NEXT-ACTION-001` | [lib/actions/finnhub.actions.ts:255](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/finnhub.actions.ts#L255) | - |
| 18 | `NEXT-ACTION-001` | [lib/actions/finnhub.actions.ts:267](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/finnhub.actions.ts#L267) | - |
| 19 | `NEXT-ACTION-001` | [lib/actions/finnhub.actions.ts:280](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/finnhub.actions.ts#L280) | - |
| 20 | `NEXT-ACTION-001` | [lib/actions/finnhub.actions.ts:312](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/finnhub.actions.ts#L312) | - |
| 21 | `NEXT-ACTION-001` | [lib/actions/finnhub.actions.ts:391](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/finnhub.actions.ts#L391) | Unresolved use server contract |
| 22 | `NEXT-ACTION-001` | [lib/actions/locale.actions.ts:8](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/locale.actions.ts#L8) | - |
| 23 | `NEXT-ACTION-001` | [lib/actions/profile.actions.ts:21](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/profile.actions.ts#L21) | - |
| 24 | `NEXT-ACTION-001` | [lib/actions/profile.actions.ts:51](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/profile.actions.ts#L51) | - |
| 25 | `NEXT-ACTION-001` | [lib/actions/watchlist-lists.actions.ts:47](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/watchlist-lists.actions.ts#L47) | - |
| 26 | `NEXT-ACTION-001` | [lib/actions/watchlist-lists.actions.ts:59](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/watchlist-lists.actions.ts#L59) | - |
| 27 | `NEXT-ACTION-001` | [lib/actions/watchlist-lists.actions.ts:103](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/watchlist-lists.actions.ts#L103) | - |
| 28 | `NEXT-ACTION-001` | [lib/actions/watchlist-lists.actions.ts:160](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/watchlist-lists.actions.ts#L160) | - |
| 29 | `NEXT-ACTION-001` | [lib/actions/watchlist-lists.actions.ts:186](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/watchlist-lists.actions.ts#L186) | - |
| 30 | `NEXT-ACTION-001` | [lib/actions/watchlist.actions.ts:16](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/watchlist.actions.ts#L16) | - |
| 31 | `NEXT-ACTION-001` | [lib/actions/watchlist.actions.ts:49](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/watchlist.actions.ts#L49) | - |
| 32 | `NEXT-ACTION-001` | [lib/actions/watchlist.actions.ts:61](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/watchlist.actions.ts#L61) | - |
| 33 | `NEXT-ACTION-001` | [lib/actions/watchlist.actions.ts:73](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/watchlist.actions.ts#L73) | - |
| 34 | `NEXT-ACTION-001` | [lib/actions/yahoo.actions.ts:9](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/yahoo.actions.ts#L9) | - |
| 35 | `NEXT-ACTION-001` | [lib/kit.ts:19](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/kit.ts#L19) | Conditional module reachability |
| 36 | `NEXT-APP-001` | [app/(auth)/forgot-password/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/forgot-password/page.tsx#L1) | - |
| 37 | `NEXT-APP-001` | [app/(auth)/reset-password/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/reset-password/page.tsx#L1) | - |
| 38 | `NEXT-APP-001` | [app/(auth)/sign-in/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/sign-in/page.tsx#L1) | - |
| 39 | `NEXT-APP-001` | [app/(auth)/sign-up/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/sign-up/page.tsx#L1) | - |
| 40 | `NEXT-APP-001` | [app/(marketing)/about/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/about/page.tsx#L1) | - |
| 41 | `NEXT-APP-001` | [app/(marketing)/api-docs/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/api-docs/page.tsx#L1) | - |
| 42 | `NEXT-APP-001` | [app/(marketing)/changelog/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/changelog/page.tsx#L1) | - |
| 43 | `NEXT-APP-001` | [app/(marketing)/compare/\[slug\]/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/compare/%5Bslug%5D/page.tsx#L1) | - |
| 44 | `NEXT-APP-001` | [app/(marketing)/compare/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/compare/page.tsx#L1) | - |
| 45 | `NEXT-APP-001` | [app/(marketing)/help/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/help/page.tsx#L1) | - |
| 46 | `NEXT-APP-001` | [app/(marketing)/love/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/love/page.tsx#L1) | - |
| 47 | `NEXT-APP-001` | [app/(marketing)/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/page.tsx#L1) | - |
| 48 | `NEXT-APP-001` | [app/(marketing)/s/\[ticker\]/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/s/%5Bticker%5D/page.tsx#L1) | - |
| 49 | `NEXT-APP-001` | [app/(marketing)/s/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/s/page.tsx#L1) | - |
| 50 | `NEXT-APP-001` | [app/(marketing)/sponsor/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/sponsor/page.tsx#L1) | - |
| 51 | `NEXT-APP-001` | [app/(marketing)/terms/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/terms/page.tsx#L1) | - |
| 52 | `NEXT-APP-001` | [app/(root)/dashboard/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/dashboard/page.tsx#L1) | - |
| 53 | `NEXT-APP-001` | [app/(root)/profile/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/profile/page.tsx#L1) | - |
| 54 | `NEXT-APP-001` | [app/(root)/stocks/\[symbol\]/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/stocks/%5Bsymbol%5D/page.tsx#L1) | - |
| 55 | `NEXT-APP-001` | [app/(root)/watchlist/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/watchlist/page.tsx#L1) | - |
| 56 | `NEXT-APP-001` | [app/api/auth/\[...all\]/route.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/auth/%5B...all%5D/route.ts#L1) | - |
| 57 | `NEXT-APP-001` | [app/api/inngest/route.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/inngest/route.ts#L1) | - |
| 58 | `NEXT-APP-001` | [app/api/quotes/route.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/quotes/route.ts#L1) | - |
| 59 | `NEXT-APP-001` | [app/api/sponsor-view/route.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/sponsor-view/route.ts#L1) | - |
| 60 | `NEXT-APP-001` | [app/go/\[slug\]/route.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/go/%5Bslug%5D/route.ts#L1) | - |
| 61 | `NEXT-APP-001` | [app/open/route.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/open/route.ts#L1) | - |
| 62 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 63 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/next.config.ts#L1) | Unresolved configuration field distDir |
| 64 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/next.config.ts#L1) | Unresolved configuration field basePath |
| 65 | `NEXT-FETCH-001` | [app/(auth)/forgot-password/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/forgot-password/page.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-FETCH-001` | [app/(auth)/layout.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/layout.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXT-FETCH-001` | [app/(auth)/reset-password/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/reset-password/page.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-FETCH-001` | [app/(auth)/sign-in/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-FETCH-001` | [app/(auth)/sign-up/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/sign-up/page.tsx#L1) | Unresolved nested view calls |
| 70 | `NEXT-FETCH-001` | [app/(marketing)/about/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/about/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXT-FETCH-001` | [app/(marketing)/api-docs/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/api-docs/page.tsx#L1) | Unresolved view entry |
| 72 | `NEXT-FETCH-001` | [app/(marketing)/changelog/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/changelog/page.tsx#L1) | Unresolved view entry |
| 73 | `NEXT-FETCH-001` | [app/(marketing)/compare/\[slug\]/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/compare/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 74 | `NEXT-FETCH-001` | [app/(marketing)/compare/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/compare/page.tsx#L1) | Unresolved nested view calls |
| 75 | `NEXT-FETCH-001` | [app/(marketing)/help/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/help/page.tsx#L1) | Unresolved view entry |
| 76 | `NEXT-FETCH-001` | [app/(marketing)/layout.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/layout.tsx#L1) | - |
| 77 | `NEXT-FETCH-001` | [app/(marketing)/love/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/love/page.tsx#L1) | - |
| 78 | `NEXT-FETCH-001` | [app/(marketing)/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/page.tsx#L1) | - |
| 79 | `NEXT-FETCH-001` | [app/(marketing)/s/\[ticker\]/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/s/%5Bticker%5D/page.tsx#L1) | Unresolved nested view calls |
| 80 | `NEXT-FETCH-001` | [app/(marketing)/s/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/s/page.tsx#L1) | Unresolved nested view calls |
| 81 | `NEXT-FETCH-001` | [app/(marketing)/sponsor/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/sponsor/page.tsx#L1) | Unresolved nested view calls |
| 82 | `NEXT-FETCH-001` | [app/(marketing)/terms/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/terms/page.tsx#L1) | Unresolved view entry |
| 83 | `NEXT-FETCH-001` | [app/(root)/dashboard/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 84 | `NEXT-FETCH-001` | [app/(root)/layout.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/layout.tsx#L1) | Unresolved nested view calls |
| 85 | `NEXT-FETCH-001` | [app/(root)/profile/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/profile/page.tsx#L1) | Unresolved nested view calls |
| 86 | `NEXT-FETCH-001` | [app/(root)/stocks/\[symbol\]/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/stocks/%5Bsymbol%5D/page.tsx#L1) | Unresolved nested view calls |
| 87 | `NEXT-FETCH-001` | [app/(root)/watchlist/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/watchlist/page.tsx#L1) | Unresolved nested view calls |
| 88 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/layout.tsx#L1) | - |
| 89 | `NEXT-GROUP-001` | [app/(auth)/forgot-password/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/forgot-password/page.tsx#L1) | - |
| 90 | `NEXT-GROUP-001` | [app/(auth)/reset-password/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/reset-password/page.tsx#L1) | - |
| 91 | `NEXT-GROUP-001` | [app/(auth)/sign-in/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/sign-in/page.tsx#L1) | - |
| 92 | `NEXT-GROUP-001` | [app/(auth)/sign-up/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/sign-up/page.tsx#L1) | - |
| 93 | `NEXT-GROUP-001` | [app/(marketing)/about/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/about/page.tsx#L1) | - |
| 94 | `NEXT-GROUP-001` | [app/(marketing)/api-docs/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/api-docs/page.tsx#L1) | - |
| 95 | `NEXT-GROUP-001` | [app/(marketing)/changelog/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/changelog/page.tsx#L1) | - |
| 96 | `NEXT-GROUP-001` | [app/(marketing)/compare/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/compare/page.tsx#L1) | - |
| 97 | `NEXT-GROUP-001` | [app/(marketing)/help/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/help/page.tsx#L1) | - |
| 98 | `NEXT-GROUP-001` | [app/(marketing)/love/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/love/page.tsx#L1) | - |
| 99 | `NEXT-GROUP-001` | [app/(marketing)/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/page.tsx#L1) | - |
| 100 | `NEXT-GROUP-001` | [app/(marketing)/s/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/s/page.tsx#L1) | - |
| 101 | `NEXT-GROUP-001` | [app/(marketing)/sponsor/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/sponsor/page.tsx#L1) | - |
| 102 | `NEXT-GROUP-001` | [app/(marketing)/terms/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/terms/page.tsx#L1) | - |
| 103 | `NEXT-GROUP-001` | [app/(root)/dashboard/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/dashboard/page.tsx#L1) | - |
| 104 | `NEXT-GROUP-001` | [app/(root)/profile/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/profile/page.tsx#L1) | - |
| 105 | `NEXT-GROUP-001` | [app/(root)/watchlist/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/watchlist/page.tsx#L1) | - |
| 106 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/auth/%5B...all%5D/route.ts#L5) | Unresolved entry GET |
| 107 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/auth/%5B...all%5D/route.ts#L5) | Unresolved entry POST |
| 108 | `NEXT-HANDLER-001` | [app/api/inngest/route.ts:6](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/inngest/route.ts#L6) | Unresolved entry GET |
| 109 | `NEXT-HANDLER-001` | [app/api/inngest/route.ts:6](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/inngest/route.ts#L6) | Unresolved entry POST |
| 110 | `NEXT-HANDLER-001` | [app/api/inngest/route.ts:6](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/inngest/route.ts#L6) | Unresolved entry PUT |
| 111 | `NEXT-HANDLER-001` | [app/api/quotes/route.ts:12](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/quotes/route.ts#L12) | Unresolved result flow for GET |
| 112 | `NEXT-HANDLER-001` | [app/api/sponsor-view/route.ts:27](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/sponsor-view/route.ts#L27) | Unresolved result flow for POST |
| 113 | `NEXT-HANDLER-001` | [app/go/\[slug\]/route.ts:13](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/go/%5Bslug%5D/route.ts#L13) | Unresolved result flow for GET |
| 114 | `NEXT-HANDLER-001` | [app/open/route.ts:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/open/route.ts#L5) | Unresolved result flow for GET |
| 115 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/layout.tsx#L1) | - |
| 116 | `NEXT-LINK-001` | [components/shell/AppFooter.tsx:20](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/shell/AppFooter.tsx#L20) | Cannot verify next/link#default href, as |
| 117 | `NEXT-LINK-001` | [components/shell/Sidebar.tsx:92](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/shell/Sidebar.tsx#L92) | Cannot verify next/link#default href, as |
| 118 | `NEXT-LINK-001` | [components/shell/TabBar.tsx:103](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/shell/TabBar.tsx#L103) | Cannot verify next/link#default href, as |
| 119 | `NEXT-LINK-001` | [components/site-pages/info/cells.tsx:10](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/info/cells.tsx#L10) | Cannot verify next/link#default href, as |
| 120 | `NEXT-LINK-001` | [components/site/SiteHeader.tsx:65](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site/SiteHeader.tsx#L65) | Cannot verify next/link#default href, as |
| 121 | `NEXT-LINK-001` | [components/site/SiteHeader.tsx:106](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site/SiteHeader.tsx#L106) | Cannot verify next/link#default href, as |
| 122 | `NEXT-LINK-001` | [components/site/controls.tsx:14](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site/controls.tsx#L14) | Cannot verify next/link#default href, as |
| 123 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/next.config.ts#L1) | Unresolved configuration combination |
| 124 | `NEXT-META-001` | [app/(auth)/forgot-password/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/forgot-password/page.tsx#L1) | - |
| 125 | `NEXT-META-001` | [app/(auth)/layout.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/layout.tsx#L1) | - |
| 126 | `NEXT-META-001` | [app/(auth)/reset-password/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/reset-password/page.tsx#L1) | - |
| 127 | `NEXT-META-001` | [app/(auth)/sign-in/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/sign-in/page.tsx#L1) | - |
| 128 | `NEXT-META-001` | [app/(auth)/sign-up/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/sign-up/page.tsx#L1) | - |
| 129 | `NEXT-META-001` | [app/(marketing)/about/page.tsx:14](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/about/page.tsx#L14) | - |
| 130 | `NEXT-META-001` | [app/(marketing)/api-docs/page.tsx:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/api-docs/page.tsx#L3) | - |
| 131 | `NEXT-META-001` | [app/(marketing)/changelog/page.tsx:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/changelog/page.tsx#L3) | - |
| 132 | `NEXT-META-001` | [app/(marketing)/compare/\[slug\]/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/compare/%5Bslug%5D/page.tsx#L1) | - |
| 133 | `NEXT-META-001` | [app/(marketing)/compare/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/compare/page.tsx#L1) | - |
| 134 | `NEXT-META-001` | [app/(marketing)/help/page.tsx:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/help/page.tsx#L4) | - |
| 135 | `NEXT-META-001` | [app/(marketing)/layout.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/layout.tsx#L1) | - |
| 136 | `NEXT-META-001` | [app/(marketing)/love/page.tsx:8](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/love/page.tsx#L8) | - |
| 137 | `NEXT-META-001` | [app/(marketing)/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/page.tsx#L1) | - |
| 138 | `NEXT-META-001` | [app/(marketing)/s/\[ticker\]/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/s/%5Bticker%5D/page.tsx#L1) | - |
| 139 | `NEXT-META-001` | [app/(marketing)/s/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/s/page.tsx#L1) | - |
| 140 | `NEXT-META-001` | [app/(marketing)/sponsor/page.tsx:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/sponsor/page.tsx#L4) | - |
| 141 | `NEXT-META-001` | [app/(marketing)/terms/page.tsx:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/terms/page.tsx#L4) | - |
| 142 | `NEXT-META-001` | [app/(root)/dashboard/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/dashboard/page.tsx#L1) | - |
| 143 | `NEXT-META-001` | [app/(root)/layout.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/layout.tsx#L1) | - |
| 144 | `NEXT-META-001` | [app/(root)/profile/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/profile/page.tsx#L1) | - |
| 145 | `NEXT-META-001` | [app/(root)/stocks/\[symbol\]/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/stocks/%5Bsymbol%5D/page.tsx#L1) | - |
| 146 | `NEXT-META-001` | [app/(root)/watchlist/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/watchlist/page.tsx#L1) | - |
| 147 | `NEXT-META-001` | [app/layout.tsx:17](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/layout.tsx#L17) | - |
| 148 | `NEXT-RENDER-001` | [app/(marketing)/compare/\[slug\]/page.tsx:25](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/compare/%5Bslug%5D/page.tsx#L25) | - |
| 149 | `NEXT-RENDER-001` | [app/(marketing)/s/\[ticker\]/page.tsx:27](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/s/%5Bticker%5D/page.tsx#L27) | Unresolved return for generateStaticParams |
| 150 | `NEXT-RSC-001` | [app/(auth)/forgot-password/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/forgot-password/page.tsx#L1) | Unresolved nested view calls |
| 151 | `NEXT-RSC-001` | [app/(auth)/layout.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/layout.tsx#L1) | Unresolved nested view calls |
| 152 | `NEXT-RSC-001` | [app/(auth)/reset-password/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/reset-password/page.tsx#L1) | Unresolved nested view calls |
| 153 | `NEXT-RSC-001` | [app/(auth)/sign-in/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 154 | `NEXT-RSC-001` | [app/(auth)/sign-up/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28auth%29/sign-up/page.tsx#L1) | Unresolved nested view calls |
| 155 | `NEXT-RSC-001` | [app/(marketing)/about/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/about/page.tsx#L1) | Unresolved nested view calls |
| 156 | `NEXT-RSC-001` | [app/(marketing)/api-docs/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/api-docs/page.tsx#L1) | Unresolved view entry |
| 157 | `NEXT-RSC-001` | [app/(marketing)/changelog/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/changelog/page.tsx#L1) | Unresolved view entry |
| 158 | `NEXT-RSC-001` | [app/(marketing)/compare/\[slug\]/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/compare/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 159 | `NEXT-RSC-001` | [app/(marketing)/compare/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/compare/page.tsx#L1) | Unresolved nested view calls |
| 160 | `NEXT-RSC-001` | [app/(marketing)/help/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/help/page.tsx#L1) | Unresolved view entry |
| 161 | `NEXT-RSC-001` | [app/(marketing)/layout.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/layout.tsx#L1) | - |
| 162 | `NEXT-RSC-001` | [app/(marketing)/love/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/love/page.tsx#L1) | - |
| 163 | `NEXT-RSC-001` | [app/(marketing)/not-found.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/not-found.tsx#L1) | - |
| 164 | `NEXT-RSC-001` | [app/(marketing)/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/page.tsx#L1) | - |
| 165 | `NEXT-RSC-001` | [app/(marketing)/s/\[ticker\]/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/s/%5Bticker%5D/page.tsx#L1) | Unresolved nested view calls |
| 166 | `NEXT-RSC-001` | [app/(marketing)/s/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/s/page.tsx#L1) | Unresolved nested view calls |
| 167 | `NEXT-RSC-001` | [app/(marketing)/sponsor/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/sponsor/page.tsx#L1) | Unresolved nested view calls |
| 168 | `NEXT-RSC-001` | [app/(marketing)/terms/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/terms/page.tsx#L1) | Unresolved view entry |
| 169 | `NEXT-RSC-001` | [app/(root)/dashboard/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 170 | `NEXT-RSC-001` | [app/(root)/layout.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/layout.tsx#L1) | Unresolved nested view calls |
| 171 | `NEXT-RSC-001` | [app/(root)/loading.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/loading.tsx#L1) | - |
| 172 | `NEXT-RSC-001` | [app/(root)/profile/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/profile/page.tsx#L1) | Unresolved nested view calls |
| 173 | `NEXT-RSC-001` | [app/(root)/stocks/\[symbol\]/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/stocks/%5Bsymbol%5D/page.tsx#L1) | Unresolved nested view calls |
| 174 | `NEXT-RSC-001` | [app/(root)/watchlist/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28root%29/watchlist/page.tsx#L1) | Unresolved nested view calls |
| 175 | `NEXT-RSC-001` | [app/api/auth/\[...all\]/route.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/auth/%5B...all%5D/route.ts#L1) | - |
| 176 | `NEXT-RSC-001` | [app/api/inngest/route.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/inngest/route.ts#L1) | - |
| 177 | `NEXT-RSC-001` | [app/api/quotes/route.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/quotes/route.ts#L1) | - |
| 178 | `NEXT-RSC-001` | [app/api/sponsor-view/route.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/api/sponsor-view/route.ts#L1) | - |
| 179 | `NEXT-RSC-001` | [app/go/\[slug\]/route.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/go/%5Bslug%5D/route.ts#L1) | - |
| 180 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/layout.tsx#L1) | - |
| 181 | `NEXT-RSC-001` | [app/not-found.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/not-found.tsx#L1) | - |
| 182 | `NEXT-RSC-001` | [app/open/route.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/open/route.ts#L1) | - |
| 183 | `NEXT-RSC-001` | [app/robots.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/robots.ts#L1) | - |
| 184 | `NEXT-RSC-001` | [app/sitemap.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/sitemap.ts#L1) | - |
| 185 | `NEXT-RSC-001` | [components/ChangePill.tsx:2](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/ChangePill.tsx#L2) | - |
| 186 | `NEXT-RSC-001` | [components/IndexPulse.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/IndexPulse.tsx#L1) | - |
| 187 | `NEXT-RSC-001` | [components/Panel.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/Panel.tsx#L1) | - |
| 188 | `NEXT-RSC-001` | [components/YahooPulseTile.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/YahooPulseTile.tsx#L1) | - |
| 189 | `NEXT-RSC-001` | [components/YahooQuotes.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/YahooQuotes.tsx#L1) | - |
| 190 | `NEXT-RSC-001` | [components/landing/Community.tsx:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/landing/Community.tsx#L4) | - |
| 191 | `NEXT-RSC-001` | [components/landing/SelfHost.tsx:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/landing/SelfHost.tsx#L5) | - |
| 192 | `NEXT-RSC-001` | [components/seo/JsonLd.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/seo/JsonLd.tsx#L1) | - |
| 193 | `NEXT-RSC-001` | [components/site-pages/NotFound.tsx:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/NotFound.tsx#L3) | - |
| 194 | `NEXT-RSC-001` | [components/site-pages/auth/AuthFrame.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/auth/AuthFrame.tsx#L1) | - |
| 195 | `NEXT-RSC-001` | [components/site-pages/auth/countries.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/auth/countries.ts#L1) | - |
| 196 | `NEXT-RSC-001` | [components/site-pages/community/sponsor.tsx:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/community/sponsor.tsx#L4) | - |
| 197 | `NEXT-RSC-001` | [components/site-pages/info/ApiDocsPage.tsx:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/info/ApiDocsPage.tsx#L4) | - |
| 198 | `NEXT-RSC-001` | [components/site-pages/info/ChangelogPage.tsx:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/info/ChangelogPage.tsx#L4) | - |
| 199 | `NEXT-RSC-001` | [components/site-pages/info/HelpPage.tsx:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/info/HelpPage.tsx#L4) | - |
| 200 | `NEXT-RSC-001` | [components/site-pages/info/TermsPage.tsx:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/info/TermsPage.tsx#L4) | - |
| 201 | `NEXT-RSC-001` | [components/site-pages/info/cells.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/info/cells.tsx#L1) | - |
| 202 | `NEXT-RSC-001` | [components/site-pages/info/guides.tsx:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/info/guides.tsx#L3) | - |
| 203 | `NEXT-RSC-001` | [components/site-pages/love/BackersWall.tsx:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/love/BackersWall.tsx#L4) | - |
| 204 | `NEXT-RSC-001` | [components/site-pages/love/PraiseCard.tsx:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/love/PraiseCard.tsx#L4) | - |
| 205 | `NEXT-RSC-001` | [components/site-pages/love/PraiseWall.tsx:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/love/PraiseWall.tsx#L3) | - |
| 206 | `NEXT-RSC-001` | [components/site-pages/love/TestimonialsSection.tsx:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/love/TestimonialsSection.tsx#L5) | - |
| 207 | `NEXT-RSC-001` | [components/site-pages/love/few.ts:2](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/love/few.ts#L2) | - |
| 208 | `NEXT-RSC-001` | [components/site-pages/love/share.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/love/share.ts#L1) | - |
| 209 | `NEXT-RSC-001` | [components/site/ReleaseRow.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site/ReleaseRow.tsx#L1) | - |
| 210 | `NEXT-RSC-001` | [components/site/SiteFooter.tsx:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site/SiteFooter.tsx#L4) | - |
| 211 | `NEXT-RSC-001` | [components/site/SiteRoot.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site/SiteRoot.tsx#L1) | - |
| 212 | `NEXT-RSC-001` | [components/site/fonts.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site/fonts.ts#L1) | - |
| 213 | `NEXT-RSC-001` | [components/site/frame.tsx:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site/frame.tsx#L3) | - |
| 214 | `NEXT-RSC-001` | [components/site/icons.tsx:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site/icons.tsx#L3) | - |
| 215 | `NEXT-RSC-001` | [components/site/links.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site/links.ts#L1) | - |
| 216 | `NEXT-RSC-001` | [components/site/page-head.tsx:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site/page-head.tsx#L3) | - |
| 217 | `NEXT-RSC-001` | [components/site/sponsor-bits.tsx:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site/sponsor-bits.tsx#L3) | - |
| 218 | `NEXT-RSC-001` | [components/stocks/AlphaiNewsCard.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/stocks/AlphaiNewsCard.tsx#L1) | - |
| 219 | `NEXT-RSC-001` | [components/stocks/CompanyLogo.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/stocks/CompanyLogo.tsx#L1) | - |
| 220 | `NEXT-RSC-001` | [components/stocks/StockHeader.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/stocks/StockHeader.tsx#L1) | - |
| 221 | `NEXT-RSC-001` | [components/stocks/StockSections.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/stocks/StockSections.tsx#L1) | - |
| 222 | `NEXT-RSC-001` | [components/stocks/StockSentimentCard.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/stocks/StockSentimentCard.tsx#L1) | - |
| 223 | `NEXT-RSC-001` | [components/watchlist/NamedListTable.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/watchlist/NamedListTable.tsx#L1) | - |
| 224 | `NEXT-RSC-001` | [components/watchlist/NewsList.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/watchlist/NewsList.tsx#L1) | - |
| 225 | `NEXT-RSC-001` | [database/models/alert.model.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/database/models/alert.model.ts#L1) | - |
| 226 | `NEXT-RSC-001` | [database/models/sponsor-stat.model.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/database/models/sponsor-stat.model.ts#L1) | - |
| 227 | `NEXT-RSC-001` | [database/models/watchlist-list.model.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/database/models/watchlist-list.model.ts#L1) | - |
| 228 | `NEXT-RSC-001` | [database/models/watchlist.model.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/database/models/watchlist.model.ts#L1) | - |
| 229 | `NEXT-RSC-001` | [database/mongoose.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/database/mongoose.ts#L1) | - |
| 230 | `NEXT-RSC-001` | [database/request-connection.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/database/request-connection.ts#L1) | - |
| 231 | `NEXT-RSC-001` | [i18n/config.ts:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/i18n/config.ts#L3) | - |
| 232 | `NEXT-RSC-001` | [i18n/errors.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/i18n/errors.ts#L1) | - |
| 233 | `NEXT-RSC-001` | [i18n/locale.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/i18n/locale.ts#L1) | - |
| 234 | `NEXT-RSC-001` | [lib/actions/adanos.actions.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/adanos.actions.ts#L1) | - |
| 235 | `NEXT-RSC-001` | [lib/actions/adanos.helpers.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/adanos.helpers.ts#L1) | - |
| 236 | `NEXT-RSC-001` | [lib/actions/alert.actions.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/alert.actions.ts#L1) | - |
| 237 | `NEXT-RSC-001` | [lib/actions/alphai.actions.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/alphai.actions.ts#L1) | - |
| 238 | `NEXT-RSC-001` | [lib/actions/alphai.helpers.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/alphai.helpers.ts#L1) | - |
| 239 | `NEXT-RSC-001` | [lib/actions/finnhub.actions.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/finnhub.actions.ts#L1) | - |
| 240 | `NEXT-RSC-001` | [lib/actions/watchlist-lists.actions.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/watchlist-lists.actions.ts#L1) | - |
| 241 | `NEXT-RSC-001` | [lib/actions/watchlist.actions.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/watchlist.actions.ts#L1) | - |
| 242 | `NEXT-RSC-001` | [lib/actions/yahoo.actions.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/actions/yahoo.actions.ts#L1) | - |
| 243 | `NEXT-RSC-001` | [lib/ai-provider.ts:12](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/ai-provider.ts#L12) | - |
| 244 | `NEXT-RSC-001` | [lib/better-auth/auth.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/better-auth/auth.ts#L1) | - |
| 245 | `NEXT-RSC-001` | [lib/changelog.ts:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/changelog.ts#L5) | - |
| 246 | `NEXT-RSC-001` | [lib/constants.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/constants.ts#L1) | - |
| 247 | `NEXT-RSC-001` | [lib/contributors.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/contributors.ts#L1) | - |
| 248 | `NEXT-RSC-001` | [lib/format-count.ts:2](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/format-count.ts#L2) | - |
| 249 | `NEXT-RSC-001` | [lib/github.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/github.ts#L1) | - |
| 250 | `NEXT-RSC-001` | [lib/inngest/client.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/inngest/client.ts#L1) | - |
| 251 | `NEXT-RSC-001` | [lib/inngest/functions.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/inngest/functions.ts#L1) | - |
| 252 | `NEXT-RSC-001` | [lib/inngest/prompts.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/inngest/prompts.ts#L1) | - |
| 253 | `NEXT-RSC-001` | [lib/kit.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/kit.ts#L1) | - |
| 254 | `NEXT-RSC-001` | [lib/market-data.ts:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/market-data.ts#L5) | - |
| 255 | `NEXT-RSC-001` | [lib/market-holidays.ts:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/market-holidays.ts#L4) | - |
| 256 | `NEXT-RSC-001` | [lib/market-session.ts:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/market-session.ts#L3) | - |
| 257 | `NEXT-RSC-001` | [lib/markets.ts:11](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/markets.ts#L11) | - |
| 258 | `NEXT-RSC-001` | [lib/next-path.ts:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/next-path.ts#L5) | - |
| 259 | `NEXT-RSC-001` | [lib/nodemailer/i18n.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/nodemailer/i18n.ts#L1) | - |
| 260 | `NEXT-RSC-001` | [lib/nodemailer/index.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/nodemailer/index.ts#L1) | - |
| 261 | `NEXT-RSC-001` | [lib/nodemailer/reset-password.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/nodemailer/reset-password.ts#L1) | - |
| 262 | `NEXT-RSC-001` | [lib/nodemailer/templates.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/nodemailer/templates.ts#L1) | - |
| 263 | `NEXT-RSC-001` | [lib/praise-cards.ts:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/praise-cards.ts#L3) | - |
| 264 | `NEXT-RSC-001` | [lib/praise.ts:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/praise.ts#L5) | - |
| 265 | `NEXT-RSC-001` | [lib/public-paths.ts:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/public-paths.ts#L3) | - |
| 266 | `NEXT-RSC-001` | [lib/rate-limit.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/rate-limit.ts#L1) | - |
| 267 | `NEXT-RSC-001` | [lib/seo/comparisons.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/seo/comparisons.ts#L1) | - |
| 268 | `NEXT-RSC-001` | [lib/seo/edgar.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/seo/edgar.ts#L1) | - |
| 269 | `NEXT-RSC-001` | [lib/seo/site.ts:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/seo/site.ts#L3) | - |
| 270 | `NEXT-RSC-001` | [lib/seo/sitemap.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/seo/sitemap.ts#L1) | - |
| 271 | `NEXT-RSC-001` | [lib/seo/tickers.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/seo/tickers.ts#L1) | - |
| 272 | `NEXT-RSC-001` | [lib/share-work.ts:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/share-work.ts#L5) | - |
| 273 | `NEXT-RSC-001` | [lib/sma.ts:4](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/sma.ts#L4) | - |
| 274 | `NEXT-RSC-001` | [lib/sponsor-stats.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/sponsor-stats.ts#L1) | - |
| 275 | `NEXT-RSC-001` | [lib/sponsor-tracking.ts:3](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/sponsor-tracking.ts#L3) | - |
| 276 | `NEXT-RSC-001` | [lib/sponsors.ts:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/sponsors.ts#L5) | - |
| 277 | `NEXT-RSC-001` | [lib/stock-metrics.ts:7](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/stock-metrics.ts#L7) | - |
| 278 | `NEXT-RSC-001` | [lib/utils.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/utils.ts#L1) | - |
| 279 | `NEXT-RSC-001` | [lib/watchlist-lists.ts:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/watchlist-lists.ts#L5) | - |
| 280 | `NEXT-RSC-001` | [lib/yahoo.ts:5](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/lib/yahoo.ts#L5) | - |
| 281 | `NEXT-RSC-001` | [middleware.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/middleware.ts#L1) | - |
| 282 | `NEXT-RSC-001` | [package.json:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/package.json#L1) | - |
| 283 | `NEXT-SCRIPT-001` | [app/(marketing)/api-docs/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/api-docs/page.tsx#L1) | Unresolved view entry |
| 284 | `NEXT-SCRIPT-001` | [app/(marketing)/changelog/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/changelog/page.tsx#L1) | Unresolved view entry |
| 285 | `NEXT-SCRIPT-001` | [app/(marketing)/help/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/help/page.tsx#L1) | Unresolved view entry |
| 286 | `NEXT-SCRIPT-001` | [app/(marketing)/terms/page.tsx:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/app/%28marketing%29/terms/page.tsx#L1) | Unresolved view entry |
| 287 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/next.config.ts#L1) | Unresolved configuration field target |
| 288 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 289 | `RHF-010` | [components/forms/ChoiceChips.tsx:24](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/forms/ChoiceChips.tsx#L24) | Cannot verify react-hook-form#Controller name |
| 290 | `RHF-010` | [components/forms/CountrySelectField.tsx:149](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/forms/CountrySelectField.tsx#L149) | Cannot verify react-hook-form#Controller name |
| 291 | `RHF-012` | [components/site-pages/auth/fields.tsx:84](https://github.com/Open-Dev-Society/OpenStock/blob/56e5f31383455ed77e33c4ff3d94781aaf91090e/components/site-pages/auth/fields.tsx#L84) | Cannot verify react-hook-form#useController name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.28 | 0 | 39 | 287 | 1,257 |
| `vitest` | 4.1.0 | 0 | 0 | 0 | 127 |
| `react` | 19.3.1 | 0 | 102 | 0 | 0 |
| `react-hook-form` | 7.63.0 | 0 | 33 | 3 | 0 |
| `mongoose` | 8.24.10 | 0 | 0 | 0 | 15 |
| `nodemailer` | 10.1.2 | 0 | 9 | 0 | 5 |
| `better-auth` | 1.7.10 | 0 | 1 | 1 | 1 |
| `@vitejs/plugin-react` | 6.2.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.13 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **184** | **291** | **1,405** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 6 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 0 | 0 | 3 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 6 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 34 | 550 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 26 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 584 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 48 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 24 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 17 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 9 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 4 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 9 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 39 | 7 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 24 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 2 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 133 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 9 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 30 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 4 | 19 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 1 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 2 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 38 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 43 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 2 | 0 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 6 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 6 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 6 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 6 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 6 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 2 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 37 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 43 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 40 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 6 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `mongoose` 8.24.10 (rules cover 9.x), `vitest` 4.1.0 (rules cover 5.x).
- **No matching code.** The rules for `@vitejs/plugin-react`, `react-dom`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/vite-plugin`, `@eslint/eslintrc`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-slot`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-select-country-list`, `@vinext/cloudflare`, `@vitejs/plugin-rsc`, `class-variance-authority`, `clsx`, `cmdk`, `dotenv`, `eslint`, `eslint-config-next`, `inngest`, `lucide-react`, `mongodb`, `next-intl`, `next-themes`, `react-select-country-list`, `react-server-dom-webpack`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `vinext`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Open-Dev-Society/OpenStock.git
cd OpenStock
git checkout 56e5f31383455ed77e33c4ff3d94781aaf91090e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
