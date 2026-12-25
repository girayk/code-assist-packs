# Codennnn/Green-Wall

The scan reported no problems. 221 of the 1,744 checks stayed open.

| | |
|---|---|
| Project | [Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall), "GitHub contribution graph generator. Review all the contributions you've made to GitHub over the years." |
| Commit | [`0de07fe`](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 216 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,744 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 261 | The code follows the rule |
| Open | 221 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,262 | The rule does not concern this place or the installed version |
| **Total** | **1,744** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Codennnn__Green-Wall.csv](Codennnn__Green-Wall.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 84 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 82 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 28 | For example, a function builds the configuration. |
| An export or result cannot be read | 14 | Another function builds it. |
| The call cannot be followed | 9 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| **Total** | **221** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/next.config.ts#L1))

<details>
<summary>All 221 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/auth/index.ts:30](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/auth/index.ts#L30) | Cannot verify better-auth#betterAuth secret |
| 2 | `NEXT-APP-001` | [src/app/\[locale\]/\[...notFound\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/%5B...notFound%5D/page.tsx#L1) | - |
| 3 | `NEXT-APP-001` | [src/app/\[locale\]/about/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/about/page.tsx#L1) | - |
| 4 | `NEXT-APP-001` | [src/app/\[locale\]/auth/error/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/auth/error/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [src/app/\[locale\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [src/app/\[locale\]/repo/\[owner\]/\[repo\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/repo/%5Bowner%5D/%5Brepo%5D/page.tsx#L1) | - |
| 7 | `NEXT-APP-001` | [src/app/\[locale\]/share/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/share/%5Busername%5D/page.tsx#L1) | - |
| 8 | `NEXT-APP-001` | [src/app/\[locale\]/test/animations/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/test/animations/page.tsx#L1) | - |
| 9 | `NEXT-APP-001` | [src/app/\[locale\]/user/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/user/%5Busername%5D/page.tsx#L1) | - |
| 10 | `NEXT-APP-001` | [src/app/\[locale\]/year/\[year\]/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/year/%5Byear%5D/%5Busername%5D/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [src/app/\[locale\]/year/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/year/page.tsx#L1) | - |
| 12 | `NEXT-APP-001` | [src/app/api/ai/test-connection/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/test-connection/route.ts#L1) | - |
| 13 | `NEXT-APP-001` | [src/app/api/ai/yearly-report/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L1) | - |
| 14 | `NEXT-APP-001` | [src/app/api/auth/\[...all\]/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/auth/%5B...all%5D/route.ts#L1) | - |
| 15 | `NEXT-APP-001` | [src/app/api/contribution/\[username\]/day/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/contribution/%5Busername%5D/day/route.ts#L1) | - |
| 16 | `NEXT-APP-001` | [src/app/api/contribution/\[username\]/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/contribution/%5Busername%5D/route.ts#L1) | - |
| 17 | `NEXT-APP-001` | [src/app/api/issues/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/issues/route.ts#L1) | - |
| 18 | `NEXT-APP-001` | [src/app/api/og/share/\[username\]/route.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/og/share/%5Busername%5D/route.tsx#L1) | - |
| 19 | `NEXT-APP-001` | [src/app/api/repo-interactions/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repo-interactions/route.ts#L1) | - |
| 20 | `NEXT-APP-001` | [src/app/api/repo/\[owner\]/\[repo\]/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repo/%5Bowner%5D/%5Brepo%5D/route.ts#L1) | - |
| 21 | `NEXT-APP-001` | [src/app/api/repos/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repos/route.ts#L1) | - |
| 22 | `NEXT-CLIENT-001` | [src/app/\[locale\]/test/animations/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/test/animations/page.tsx#L1) | - |
| 23 | `NEXT-CLIENT-001` | [src/app/\[locale\]/test/animations/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/test/animations/page.tsx#L1) | - |
| 24 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 25 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/next.config.ts#L1) | Unresolved configuration field distDir |
| 26 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/next.config.ts#L1) | Unresolved configuration field basePath |
| 27 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/next.config.ts#L1) | Unresolved configuration combination |
| 28 | `NEXT-FETCH-001` | [src/app/\[locale\]/\[...notFound\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/%5B...notFound%5D/page.tsx#L1) | - |
| 29 | `NEXT-FETCH-001` | [src/app/\[locale\]/about/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/about/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-FETCH-001` | [src/app/\[locale\]/auth/error/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/auth/error/page.tsx#L1) | - |
| 31 | `NEXT-FETCH-001` | [src/app/\[locale\]/layout.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/layout.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-FETCH-001` | [src/app/\[locale\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/page.tsx#L1) | - |
| 33 | `NEXT-FETCH-001` | [src/app/\[locale\]/repo/\[owner\]/\[repo\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/repo/%5Bowner%5D/%5Brepo%5D/page.tsx#L1) | - |
| 34 | `NEXT-FETCH-001` | [src/app/\[locale\]/share/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/share/%5Busername%5D/page.tsx#L1) | - |
| 35 | `NEXT-FETCH-001` | [src/app/\[locale\]/user/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/user/%5Busername%5D/page.tsx#L1) | - |
| 36 | `NEXT-FETCH-001` | [src/app/\[locale\]/year/\[year\]/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/year/%5Byear%5D/%5Busername%5D/page.tsx#L1) | - |
| 37 | `NEXT-FETCH-001` | [src/app/\[locale\]/year/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/year/page.tsx#L1) | - |
| 38 | `NEXT-HANDLER-001` | [src/app/api/ai/test-connection/route.ts:18](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/test-connection/route.ts#L18) | Unresolved result flow for POST |
| 39 | `NEXT-HANDLER-001` | [src/app/api/ai/yearly-report/route.ts:85](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L85) | Unresolved result flow for POST |
| 40 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:14](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/auth/%5B...all%5D/route.ts#L14) | Unresolved entry GET |
| 41 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:14](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/auth/%5B...all%5D/route.ts#L14) | Unresolved entry POST |
| 42 | `NEXT-HANDLER-001` | [src/app/api/contribution/\[username\]/day/route.ts:28](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/contribution/%5Busername%5D/day/route.ts#L28) | Unresolved result flow for GET |
| 43 | `NEXT-HANDLER-001` | [src/app/api/contribution/\[username\]/route.ts:26](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/contribution/%5Busername%5D/route.ts#L26) | Unresolved result flow for GET |
| 44 | `NEXT-HANDLER-001` | [src/app/api/issues/route.ts:16](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/issues/route.ts#L16) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [src/app/api/og/share/\[username\]/route.tsx:11](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/og/share/%5Busername%5D/route.tsx#L11) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [src/app/api/repo-interactions/route.ts:16](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repo-interactions/route.ts#L16) | Unresolved result flow for GET |
| 47 | `NEXT-HANDLER-001` | [src/app/api/repo/\[owner\]/\[repo\]/route.ts:24](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repo/%5Bowner%5D/%5Brepo%5D/route.ts#L24) | Unresolved result flow for GET |
| 48 | `NEXT-HANDLER-001` | [src/app/api/repos/route.ts:19](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repos/route.ts#L19) | Unresolved result flow for GET |
| 49 | `NEXT-IMAGE-001` | [src/components/LanguageIcon.tsx:65](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/components/LanguageIcon.tsx#L65) | Cannot verify next/image#default width, height |
| 50 | `NEXT-ISR-001` | [src/app/api/ai/test-connection/route.ts:18](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/test-connection/route.ts#L18) | Unresolved invocation target |
| 51 | `NEXT-ISR-001` | [src/app/api/ai/yearly-report/route.ts:85](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L85) | Unsupported invocation path |
| 52 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:14](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/auth/%5B...all%5D/route.ts#L14) | Unresolved entry GET |
| 53 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:14](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/auth/%5B...all%5D/route.ts#L14) | Unresolved entry POST |
| 54 | `NEXT-ISR-001` | [src/app/api/contribution/\[username\]/day/route.ts:28](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/contribution/%5Busername%5D/day/route.ts#L28) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [src/app/api/contribution/\[username\]/route.ts:26](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/contribution/%5Busername%5D/route.ts#L26) | Unresolved invocation target |
| 56 | `NEXT-ISR-001` | [src/app/api/issues/route.ts:16](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/issues/route.ts#L16) | Unresolved invocation target |
| 57 | `NEXT-ISR-001` | [src/app/api/og/share/\[username\]/route.tsx:11](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/og/share/%5Busername%5D/route.tsx#L11) | Unresolved invocation target |
| 58 | `NEXT-ISR-001` | [src/app/api/repo-interactions/route.ts:16](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repo-interactions/route.ts#L16) | Unresolved invocation target |
| 59 | `NEXT-ISR-001` | [src/app/api/repo/\[owner\]/\[repo\]/route.ts:24](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repo/%5Bowner%5D/%5Brepo%5D/route.ts#L24) | Unresolved invocation target |
| 60 | `NEXT-ISR-001` | [src/app/api/repos/route.ts:19](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repos/route.ts#L19) | Unresolved invocation target |
| 61 | `NEXT-LAYOUT-001` | [src/app/\[locale\]/layout.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/layout.tsx#L1) | - |
| 62 | `NEXT-LINK-001` | [src/app/\[locale\]/auth/error/AuthErrorContent.tsx:104](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/auth/error/AuthErrorContent.tsx#L104) | Cannot verify next/link#default href, as |
| 63 | `NEXT-LINK-001` | [src/app/\[locale\]/share/\[username\]/SharePage.tsx:117](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/share/%5Busername%5D/SharePage.tsx#L117) | Cannot verify next/link#default href, as |
| 64 | `NEXT-LINK-001` | [src/components/ContributionsGraph/Graph.tsx:151](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/components/ContributionsGraph/Graph.tsx#L151) | Cannot verify next/link#default href, as |
| 65 | `NEXT-LINK-001` | [src/components/MainNav.tsx:53](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/components/MainNav.tsx#L53) | Cannot verify next/link#default href, as |
| 66 | `NEXT-LINK-001` | [src/components/MainNav.tsx:100](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/components/MainNav.tsx#L100) | Cannot verify next/link#default href, as |
| 67 | `NEXT-LINK-001` | [src/components/ShareButton.tsx:107](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/components/ShareButton.tsx#L107) | Cannot verify next/link#default href, as |
| 68 | `NEXT-LINK-001` | [src/components/TextLink.tsx:10](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/components/TextLink.tsx#L10) | Cannot verify next/link#default href, as |
| 69 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/next.config.ts#L1) | Unresolved configuration combination |
| 70 | `NEXT-META-001` | [src/app/\[locale\]/\[...notFound\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/%5B...notFound%5D/page.tsx#L1) | - |
| 71 | `NEXT-META-001` | [src/app/\[locale\]/about/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/about/page.tsx#L1) | - |
| 72 | `NEXT-META-001` | [src/app/\[locale\]/auth/error/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/auth/error/page.tsx#L1) | - |
| 73 | `NEXT-META-001` | [src/app/\[locale\]/layout.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/layout.tsx#L1) | - |
| 74 | `NEXT-META-001` | [src/app/\[locale\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/page.tsx#L1) | - |
| 75 | `NEXT-META-001` | [src/app/\[locale\]/repo/\[owner\]/\[repo\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/repo/%5Bowner%5D/%5Brepo%5D/page.tsx#L1) | - |
| 76 | `NEXT-META-001` | [src/app/\[locale\]/share/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/share/%5Busername%5D/page.tsx#L1) | - |
| 77 | `NEXT-META-001` | [src/app/\[locale\]/test/animations/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/test/animations/page.tsx#L1) | - |
| 78 | `NEXT-META-001` | [src/app/\[locale\]/user/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/user/%5Busername%5D/page.tsx#L1) | - |
| 79 | `NEXT-META-001` | [src/app/\[locale\]/year/\[year\]/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/year/%5Byear%5D/%5Busername%5D/page.tsx#L1) | - |
| 80 | `NEXT-META-001` | [src/app/\[locale\]/year/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/year/page.tsx#L1) | - |
| 81 | `NEXT-PROXY-001` | [src/proxy.ts:5](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/proxy.ts#L5) | - |
| 82 | `NEXT-PROXY-002` | [src/proxy.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/proxy.ts#L1) | - |
| 83 | `NEXT-RENDER-001` | [src/app/\[locale\]/layout.tsx:38](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/layout.tsx#L38) | Unresolved return for generateStaticParams |
| 84 | `NEXT-RSC-001` | [src/app/\[locale\]/\[...notFound\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/%5B...notFound%5D/page.tsx#L1) | - |
| 85 | `NEXT-RSC-001` | [src/app/\[locale\]/about/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/about/page.tsx#L1) | Unresolved nested view calls |
| 86 | `NEXT-RSC-001` | [src/app/\[locale\]/auth/error/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/auth/error/page.tsx#L1) | - |
| 87 | `NEXT-RSC-001` | [src/app/\[locale\]/layout.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/layout.tsx#L1) | Unresolved nested view calls |
| 88 | `NEXT-RSC-001` | [src/app/\[locale\]/not-found.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/not-found.tsx#L1) | - |
| 89 | `NEXT-RSC-001` | [src/app/\[locale\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/page.tsx#L1) | - |
| 90 | `NEXT-RSC-001` | [src/app/\[locale\]/repo/\[owner\]/\[repo\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/repo/%5Bowner%5D/%5Brepo%5D/page.tsx#L1) | - |
| 91 | `NEXT-RSC-001` | [src/app/\[locale\]/share/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/share/%5Busername%5D/page.tsx#L1) | - |
| 92 | `NEXT-RSC-001` | [src/app/\[locale\]/user/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/user/%5Busername%5D/page.tsx#L1) | - |
| 93 | `NEXT-RSC-001` | [src/app/\[locale\]/year/\[year\]/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/year/%5Byear%5D/%5Busername%5D/page.tsx#L1) | - |
| 94 | `NEXT-RSC-001` | [src/app/\[locale\]/year/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/year/page.tsx#L1) | - |
| 95 | `NEXT-RSC-001` | [src/app/api/ai/test-connection/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/test-connection/route.ts#L1) | - |
| 96 | `NEXT-RSC-001` | [src/app/api/ai/yearly-report/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L1) | - |
| 97 | `NEXT-RSC-001` | [src/app/api/auth/\[...all\]/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/auth/%5B...all%5D/route.ts#L1) | - |
| 98 | `NEXT-RSC-001` | [src/app/api/contribution/\[username\]/day/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/contribution/%5Busername%5D/day/route.ts#L1) | - |
| 99 | `NEXT-RSC-001` | [src/app/api/contribution/\[username\]/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/contribution/%5Busername%5D/route.ts#L1) | - |
| 100 | `NEXT-RSC-001` | [src/app/api/issues/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/issues/route.ts#L1) | - |
| 101 | `NEXT-RSC-001` | [src/app/api/og/share/\[username\]/route.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/og/share/%5Busername%5D/route.tsx#L1) | - |
| 102 | `NEXT-RSC-001` | [src/app/api/repo-interactions/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repo-interactions/route.ts#L1) | - |
| 103 | `NEXT-RSC-001` | [src/app/api/repo/\[owner\]/\[repo\]/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repo/%5Bowner%5D/%5Brepo%5D/route.ts#L1) | - |
| 104 | `NEXT-RSC-001` | [src/app/api/repos/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repos/route.ts#L1) | - |
| 105 | `NEXT-RSC-001` | [src/auth/index.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/auth/index.ts#L1) | - |
| 106 | `NEXT-RSC-001` | [src/components/GitHubButton.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/components/GitHubButton.tsx#L1) | - |
| 107 | `NEXT-RSC-001` | [src/components/TextLink.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/components/TextLink.tsx#L1) | - |
| 108 | `NEXT-RSC-001` | [src/components/icons.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/components/icons.tsx#L1) | - |
| 109 | `NEXT-RSC-001` | [src/components/ui/button.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/components/ui/button.tsx#L1) | - |
| 110 | `NEXT-RSC-001` | [src/config/site.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/config/site.ts#L1) | - |
| 111 | `NEXT-RSC-001` | [src/constants.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/constants.ts#L1) | - |
| 112 | `NEXT-RSC-001` | [src/enums.ts:2](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/enums.ts#L2) | - |
| 113 | `NEXT-RSC-001` | [src/helpers.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/helpers.ts#L1) | - |
| 114 | `NEXT-RSC-001` | [src/i18n/routing.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/i18n/routing.ts#L1) | - |
| 115 | `NEXT-RSC-001` | [src/lib/ai/provider.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/lib/ai/provider.ts#L1) | - |
| 116 | `NEXT-RSC-001` | [src/lib/ai/runtime-model.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/lib/ai/runtime-model.ts#L1) | - |
| 117 | `NEXT-RSC-001` | [src/lib/ai/stream-error.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/lib/ai/stream-error.ts#L1) | - |
| 118 | `NEXT-RSC-001` | [src/lib/security/safe-url.ts:2](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/lib/security/safe-url.ts#L2) | - |
| 119 | `NEXT-RSC-001` | [src/lib/utils.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/lib/utils.ts#L1) | - |
| 120 | `NEXT-RSC-001` | [src/lib/yearly-report/prompt.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/lib/yearly-report/prompt.ts#L1) | - |
| 121 | `NEXT-RSC-001` | [src/proxy.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/proxy.ts#L1) | - |
| 122 | `NEXT-RSC-001` | [src/server/auth/get-github-access-token.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/server/auth/get-github-access-token.ts#L1) | - |
| 123 | `NEXT-RSC-001` | [src/server/github/validation.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/server/github/validation.ts#L1) | - |
| 124 | `NEXT-RSC-001` | [src/services.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/services.ts#L1) | - |
| 125 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/\[...notFound\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/%5B...notFound%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 126 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/about/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/about/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 127 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/auth/error/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/auth/error/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 128 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/layout.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 129 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 130 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/repo/\[owner\]/\[repo\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/repo/%5Bowner%5D/%5Brepo%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 131 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/share/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/share/%5Busername%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 132 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/test/animations/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/test/animations/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 133 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/user/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/user/%5Busername%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 134 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/year/\[year\]/\[username\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/year/%5Byear%5D/%5Busername%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 135 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/year/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/year/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 136 | `NEXT-RUNTIME-002` | [src/app/api/ai/test-connection/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/test-connection/route.ts#L1) | Unresolved configuration field cacheComponents |
| 137 | `NEXT-RUNTIME-002` | [src/app/api/ai/yearly-report/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L1) | Unresolved configuration field cacheComponents |
| 138 | `NEXT-RUNTIME-002` | [src/app/api/auth/\[...all\]/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/auth/%5B...all%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 139 | `NEXT-RUNTIME-002` | [src/app/api/contribution/\[username\]/day/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/contribution/%5Busername%5D/day/route.ts#L1) | Unresolved configuration field cacheComponents |
| 140 | `NEXT-RUNTIME-002` | [src/app/api/contribution/\[username\]/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/contribution/%5Busername%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 141 | `NEXT-RUNTIME-002` | [src/app/api/issues/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/issues/route.ts#L1) | Unresolved configuration field cacheComponents |
| 142 | `NEXT-RUNTIME-002` | [src/app/api/og/share/\[username\]/route.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/og/share/%5Busername%5D/route.tsx#L1) | Unresolved configuration field cacheComponents |
| 143 | `NEXT-RUNTIME-002` | [src/app/api/repo-interactions/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repo-interactions/route.ts#L1) | Unresolved configuration field cacheComponents |
| 144 | `NEXT-RUNTIME-002` | [src/app/api/repo/\[owner\]/\[repo\]/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repo/%5Bowner%5D/%5Brepo%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 145 | `NEXT-RUNTIME-002` | [src/app/api/repos/route.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/repos/route.ts#L1) | Unresolved configuration field cacheComponents |
| 146 | `NEXT-SCRIPT-001` | [src/app/\[locale\]/\[...notFound\]/page.tsx:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/%5Blocale%5D/%5B...notFound%5D/page.tsx#L1) | - |
| 147 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/next.config.ts#L1) | Unresolved configuration field target |
| 148 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 149 | `TQ-QUERY-002` | [src/components/QueryProvider.tsx:35](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/components/QueryProvider.tsx#L35) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 150 | `TQ-QUERY-006` | [src/hooks/useQueries.tsx:52](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L52) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 151 | `TQ-QUERY-006` | [src/hooks/useQueries.tsx:80](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L80) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 152 | `TQ-QUERY-006` | [src/hooks/useQueries.tsx:101](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L101) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 153 | `TQ-QUERY-006` | [src/hooks/useQueries.tsx:121](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L121) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 154 | `TQ-QUERY-006` | [src/hooks/useQueries.tsx:144](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L144) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 155 | `TQ-QUERY-006` | [src/hooks/useQueries.tsx:271](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L271) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 156 | `TQ-QUERY-007` | [src/hooks/useQueries.tsx:227](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L227) | Cannot verify @tanstack/react-query#useQueries queries |
| 157 | `TQ-QUERY-012` | [src/hooks/useQueries.tsx:52](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L52) | Cannot verify @tanstack/react-query#useQuery enabled |
| 158 | `TQ-QUERY-012` | [src/hooks/useQueries.tsx:80](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L80) | Cannot verify @tanstack/react-query#useQuery enabled |
| 159 | `TQ-QUERY-012` | [src/hooks/useQueries.tsx:101](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L101) | Cannot verify @tanstack/react-query#useQuery enabled |
| 160 | `TQ-QUERY-012` | [src/hooks/useQueries.tsx:121](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L121) | Cannot verify @tanstack/react-query#useQuery enabled |
| 161 | `TQ-QUERY-012` | [src/hooks/useQueries.tsx:144](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L144) | Cannot verify @tanstack/react-query#useQuery enabled |
| 162 | `TQ-QUERY-012` | [src/hooks/useQueries.tsx:271](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L271) | Cannot verify @tanstack/react-query#useQuery enabled |
| 163 | `TQ-QUERY-014` | [src/hooks/useQueries.tsx:52](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L52) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 164 | `TQ-QUERY-014` | [src/hooks/useQueries.tsx:80](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L80) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 165 | `TQ-QUERY-014` | [src/hooks/useQueries.tsx:101](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L101) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 166 | `TQ-QUERY-014` | [src/hooks/useQueries.tsx:121](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L121) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 167 | `TQ-QUERY-014` | [src/hooks/useQueries.tsx:144](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L144) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 168 | `TQ-QUERY-014` | [src/hooks/useQueries.tsx:271](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L271) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 169 | `TQ-QUERY-015` | [src/hooks/useQueries.tsx:52](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L52) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 170 | `TQ-QUERY-015` | [src/hooks/useQueries.tsx:80](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L80) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 171 | `TQ-QUERY-015` | [src/hooks/useQueries.tsx:101](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L101) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 172 | `TQ-QUERY-015` | [src/hooks/useQueries.tsx:121](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L121) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 173 | `TQ-QUERY-015` | [src/hooks/useQueries.tsx:144](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L144) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 174 | `TQ-QUERY-015` | [src/hooks/useQueries.tsx:271](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L271) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 175 | `TQ-QUERY-016` | [src/hooks/useQueries.tsx:52](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L52) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 176 | `TQ-QUERY-016` | [src/hooks/useQueries.tsx:80](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L80) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 177 | `TQ-QUERY-016` | [src/hooks/useQueries.tsx:101](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L101) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 178 | `TQ-QUERY-016` | [src/hooks/useQueries.tsx:121](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L121) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 179 | `TQ-QUERY-016` | [src/hooks/useQueries.tsx:144](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L144) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 180 | `TQ-QUERY-016` | [src/hooks/useQueries.tsx:271](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L271) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 181 | `TQ-QUERY-017` | [src/hooks/useQueries.tsx:52](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L52) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 182 | `TQ-QUERY-017` | [src/hooks/useQueries.tsx:80](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L80) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 183 | `TQ-QUERY-017` | [src/hooks/useQueries.tsx:101](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L101) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 184 | `TQ-QUERY-017` | [src/hooks/useQueries.tsx:121](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L121) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 185 | `TQ-QUERY-017` | [src/hooks/useQueries.tsx:144](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L144) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 186 | `TQ-QUERY-017` | [src/hooks/useQueries.tsx:271](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L271) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 187 | `TQ-QUERY-019` | [src/hooks/useQueries.tsx:52](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L52) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 188 | `TQ-QUERY-019` | [src/hooks/useQueries.tsx:80](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L80) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 189 | `TQ-QUERY-019` | [src/hooks/useQueries.tsx:101](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L101) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 190 | `TQ-QUERY-019` | [src/hooks/useQueries.tsx:121](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L121) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 191 | `TQ-QUERY-019` | [src/hooks/useQueries.tsx:144](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L144) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 192 | `TQ-QUERY-019` | [src/hooks/useQueries.tsx:271](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/hooks/useQueries.tsx#L271) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 193 | `VALIBOT-006` | [src/app/api/ai/test-connection/route.ts:24](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/test-connection/route.ts#L24) | Cannot verify valibot#parse ~run |
| 194 | `VALIBOT-006` | [src/app/api/ai/yearly-report/route.ts:89](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L89) | Cannot verify valibot#parse ~run |
| 195 | `VALIBOT-015` | [src/app/api/ai/yearly-report/route.ts:61](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L61) | Cannot verify valibot#optional ~run |
| 196 | `VALIBOT-015` | [src/app/api/ai/yearly-report/route.ts:62](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L62) | Cannot verify valibot#optional ~run |
| 197 | `VALIBOT-015` | [src/app/api/ai/yearly-report/route.ts:63](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L63) | Cannot verify valibot#optional ~run |
| 198 | `VALIBOT-015` | [src/app/api/ai/yearly-report/route.ts:64](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L64) | Cannot verify valibot#optional ~run |
| 199 | `VALIBOT-015` | [src/app/api/ai/yearly-report/route.ts:65](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L65) | Cannot verify valibot#optional ~run |
| 200 | `VALIBOT-015` | [src/app/api/ai/yearly-report/route.ts:66](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L66) | Cannot verify valibot#optional ~run |
| 201 | `VALIBOT-015` | [src/app/api/ai/yearly-report/route.ts:67](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L67) | Cannot verify valibot#optional ~run |
| 202 | `VALIBOT-015` | [src/app/api/ai/yearly-report/route.ts:79](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L79) | Cannot verify valibot#optional ~run |
| 203 | `VALIBOT-015` | [src/app/api/ai/yearly-report/route.ts:81](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L81) | Cannot verify valibot#optional ~run |
| 204 | `VALIBOT-015` | [src/app/api/ai/yearly-report/route.ts:82](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/app/api/ai/yearly-report/route.ts#L82) | Cannot verify valibot#optional ~run |
| 205 | `VALIBOT-015` | [src/types.ts:146](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L146) | Cannot verify valibot#optional ~run |
| 206 | `VALIBOT-015` | [src/types.ts:152](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L152) | Cannot verify valibot#optional ~run |
| 207 | `VALIBOT-015` | [src/types.ts:153](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L153) | Cannot verify valibot#nullable ~run |
| 208 | `VALIBOT-015` | [src/types.ts:155](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L155) | Cannot verify valibot#optional ~run |
| 209 | `VALIBOT-015` | [src/types.ts:156](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L156) | Cannot verify valibot#nullable ~run |
| 210 | `VALIBOT-015` | [src/types.ts:158](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L158) | Cannot verify valibot#optional ~run |
| 211 | `VALIBOT-015` | [src/types.ts:159](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L159) | Cannot verify valibot#nullable ~run |
| 212 | `VALIBOT-015` | [src/types.ts:171](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L171) | Cannot verify valibot#optional ~run |
| 213 | `VALIBOT-015` | [src/types.ts:172](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L172) | Cannot verify valibot#nullable ~run |
| 214 | `VALIBOT-015` | [src/types.ts:175](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L175) | Cannot verify valibot#array ~run |
| 215 | `VALIBOT-015` | [src/types.ts:200](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L200) | Cannot verify valibot#array ~run |
| 216 | `VALIBOT-015` | [src/types.ts:205](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L205) | Cannot verify valibot#array ~run |
| 217 | `VALIBOT-015` | [src/types.ts:214](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L214) | Cannot verify valibot#optional ~run |
| 218 | `VALIBOT-015` | [src/types.ts:214](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L214) | Cannot verify valibot#nullable ~run |
| 219 | `VALIBOT-015` | [src/types.ts:216](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L216) | Cannot verify valibot#optional ~run |
| 220 | `VALIBOT-015` | [src/types.ts:218](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L218) | Cannot verify valibot#optional ~run |
| 221 | `VALIBOT-015` | [src/types.ts:237](https://github.com/Codennnn/Green-Wall/blob/0de07fee73c242a5e7b437bc7f766b0447f697db/src/types.ts#L237) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.5 | 0 | 8 | 147 | 1,261 |
| `react` | 19.3.1 | 0 | 218 | 0 | 0 |
| `@tanstack/react-query` | 5.105.3 | 0 | 9 | 44 | 0 |
| `valibot` | 1.5.0 | 0 | 21 | 29 | 0 |
| `ai` | 7.0.162 | 0 | 4 | 0 | 0 |
| `better-auth` | 1.7.18 | 0 | 1 | 1 | 1 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **261** | **221** | **1,262** |

<details>
<summary>Results by rule (60 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 1 | 0 | 0 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 1 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 2 | 0 | 0 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 607 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 20 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 607 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 2 | 20 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 10 | 1 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 11 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 3 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 11 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 8 | 7 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 11 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 41 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 11 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 21 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 9 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 2 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 47 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 48 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 103 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 6 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 27 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 21 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/openai-compatible`, `@babel/preset-react`, `@base-ui-components/react`, `@codennnn/tsconfig`, `@floating-ui/react`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tanstack/react-query-devtools`, `@types/greasemonkey`, `@types/node`, `@types/react`, `@typescript/native`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `framer-motion`, `html-to-image`, `lucide-react`, `markdown-it`, `next-intl`, `next-secure-headers`, `next-themes`, `npm-run-all`, `postcss`, `prefer-code-style`, `react-use-event-hook`, `recharts`, `stylelint`, `stylelint-config-clean-order`, `stylelint-config-standard`, `stylelint-config-tailwindcss`, `tailwind-merge`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Codennnn/Green-Wall.git
cd Green-Wall
git checkout 0de07fee73c242a5e7b437bc7f766b0447f697db
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
