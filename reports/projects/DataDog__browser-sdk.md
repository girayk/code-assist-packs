# DataDog/browser-sdk

The scan reported no problems. 90 of the 1,144 checks stayed open.

| | |
|---|---|
| Project | [DataDog/browser-sdk](https://github.com/DataDog/browser-sdk), "browser SDK" |
| Commit | [`f36ed92`](https://github.com/DataDog/browser-sdk/tree/f36ed92dc972c2cc80ea6a642db5c32b1aac994c) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 1,284 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,144 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 939 | The code follows the rule |
| Open | 90 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 115 | The rule does not concern this place or the installed version |
| **Total** | **1,144** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DataDog__browser-sdk.csv](DataDog__browser-sdk.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 55 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 14 | Another function builds it. |
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| The code may not run | 2 | It depends on a condition that the source does not settle. |
| **Total** | **90** | |

The scan also recorded these project-wide gaps:

- No verified release binding for nuxt (missing lock evidence for nuxt)
- Cannot resolve configuration ([test/apps/nextjs/next.config.js:2](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/next.config.js#L2))

<details>
<summary>All 90 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [scripts/dev-server/lib/server.ts:58](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/scripts/dev-server/lib/server.ts#L58) | Unresolved condition argument of express#default |
| 2 | `NEXT-ACTION-001` | [test/apps/nextjs/app/hydration-marker.tsx:5](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/hydration-marker.tsx#L5) | Conditional module reachability |
| 3 | `NEXT-APP-001` | [test/apps/nextjs/app/@sidebar/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/guides/%5B...slug%5D/page.tsx#L1) | - |
| 4 | `NEXT-APP-001` | [test/apps/nextjs/app/@sidebar/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [test/apps/nextjs/app/@sidebar/user/\[id\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/user/%5Bid%5D/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [test/apps/nextjs/app/error-test/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/page.tsx#L1) | - |
| 7 | `NEXT-APP-001` | [test/apps/nextjs/app/error-test/server-error/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/server-error/page.tsx#L1) | - |
| 8 | `NEXT-APP-001` | [test/apps/nextjs/app/global-error-test/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/global-error-test/page.tsx#L1) | - |
| 9 | `NEXT-APP-001` | [test/apps/nextjs/app/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/guides/%5B...slug%5D/page.tsx#L1) | - |
| 10 | `NEXT-APP-001` | [test/apps/nextjs/app/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [test/apps/nextjs/app/user/\[id\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/user/%5Bid%5D/page.tsx#L1) | - |
| 12 | `NEXT-CACHE-001` | [test/apps/nextjs/app/hydration-marker.tsx:5](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/hydration-marker.tsx#L5) | Conditional module reachability |
| 13 | `NEXT-CLIENT-001` | [test/apps/nextjs/app/error-test/page.tsx:3](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/page.tsx#L3) | - |
| 14 | `NEXT-CLIENT-001` | [test/apps/nextjs/app/error-test/page.tsx:3](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/page.tsx#L3) | - |
| 15 | `NEXT-CONFIG-001` | [test/apps/nextjs/next.config.js:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 16 | `NEXT-CONFIG-002` | [test/apps/nextjs/next.config.js:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/next.config.js#L1) | Unresolved configuration field distDir |
| 17 | `NEXT-CONFIG-003` | [test/apps/nextjs/next.config.js:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/next.config.js#L1) | Unresolved configuration field basePath |
| 18 | `NEXT-DYN-001` | [test/apps/nextjs/pages/pages-router/guides/\[...slug\].tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/guides/%5B...slug%5D.tsx#L1) | - |
| 19 | `NEXT-DYN-001` | [test/apps/nextjs/pages/pages-router/user/\[id\].tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/user/%5Bid%5D.tsx#L1) | - |
| 20 | `NEXT-DYN-002` | [test/apps/nextjs/pages/pages-router/guides/\[...slug\].tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/guides/%5B...slug%5D.tsx#L1) | - |
| 21 | `NEXT-DYN-002` | [test/apps/nextjs/pages/pages-router/user/\[id\].tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/user/%5Bid%5D.tsx#L1) | - |
| 22 | `NEXT-DYN-003` | [test/apps/nextjs/pages/pages-router/guides/\[...slug\].tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/guides/%5B...slug%5D.tsx#L1) | - |
| 23 | `NEXT-DYN-003` | [test/apps/nextjs/pages/pages-router/user/\[id\].tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/user/%5Bid%5D.tsx#L1) | - |
| 24 | `NEXT-EXPORT-001` | [test/apps/nextjs/next.config.js:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/next.config.js#L1) | Unresolved configuration combination |
| 25 | `NEXT-EXPORT-SSR` | [test/apps/nextjs/pages/pages-router/error-test.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/error-test.tsx#L1) | Unresolved file contract |
| 26 | `NEXT-EXPORT-SSR` | [test/apps/nextjs/pages/pages-router/guides/\[...slug\].tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/guides/%5B...slug%5D.tsx#L1) | Unresolved file contract |
| 27 | `NEXT-EXPORT-SSR` | [test/apps/nextjs/pages/pages-router/index.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/index.tsx#L1) | Unresolved file contract |
| 28 | `NEXT-EXPORT-SSR` | [test/apps/nextjs/pages/pages-router/user/\[id\].tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/user/%5Bid%5D.tsx#L1) | Unresolved file contract |
| 29 | `NEXT-FETCH-001` | [test/apps/nextjs/app/@sidebar/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/guides/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-FETCH-001` | [test/apps/nextjs/app/@sidebar/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/page.tsx#L1) | - |
| 31 | `NEXT-FETCH-001` | [test/apps/nextjs/app/@sidebar/user/\[id\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/user/%5Bid%5D/page.tsx#L1) | - |
| 32 | `NEXT-FETCH-001` | [test/apps/nextjs/app/error-test/server-error/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/server-error/page.tsx#L1) | - |
| 33 | `NEXT-FETCH-001` | [test/apps/nextjs/app/global-error-test/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/global-error-test/page.tsx#L1) | - |
| 34 | `NEXT-FETCH-001` | [test/apps/nextjs/app/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/guides/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-FETCH-001` | [test/apps/nextjs/app/layout.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/layout.tsx#L1) | - |
| 36 | `NEXT-FETCH-001` | [test/apps/nextjs/app/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/page.tsx#L1) | - |
| 37 | `NEXT-FETCH-001` | [test/apps/nextjs/app/user/\[id\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/user/%5Bid%5D/page.tsx#L1) | - |
| 38 | `NEXT-FILE-002` | [test/apps/nextjs/app/global-error.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/global-error.tsx#L1) | - |
| 39 | `NEXT-GROUP-001` | [test/apps/nextjs/app/error-test/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/page.tsx#L1) | - |
| 40 | `NEXT-GROUP-001` | [test/apps/nextjs/app/error-test/server-error/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/server-error/page.tsx#L1) | - |
| 41 | `NEXT-GROUP-001` | [test/apps/nextjs/app/global-error-test/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/global-error-test/page.tsx#L1) | - |
| 42 | `NEXT-GROUP-001` | [test/apps/nextjs/app/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/page.tsx#L1) | - |
| 43 | `NEXT-LAYOUT-001` | [test/apps/nextjs/app/layout.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/layout.tsx#L1) | - |
| 44 | `NEXT-LOCALE-001` | [test/apps/nextjs/next.config.js:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/next.config.js#L1) | Unresolved configuration combination |
| 45 | `NEXT-META-001` | [test/apps/nextjs/app/@sidebar/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/guides/%5B...slug%5D/page.tsx#L1) | - |
| 46 | `NEXT-META-001` | [test/apps/nextjs/app/@sidebar/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/page.tsx#L1) | - |
| 47 | `NEXT-META-001` | [test/apps/nextjs/app/@sidebar/user/\[id\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/user/%5Bid%5D/page.tsx#L1) | - |
| 48 | `NEXT-META-001` | [test/apps/nextjs/app/error-test/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/page.tsx#L1) | - |
| 49 | `NEXT-META-001` | [test/apps/nextjs/app/error-test/server-error/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/server-error/page.tsx#L1) | - |
| 50 | `NEXT-META-001` | [test/apps/nextjs/app/global-error-test/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/global-error-test/page.tsx#L1) | - |
| 51 | `NEXT-META-001` | [test/apps/nextjs/app/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/guides/%5B...slug%5D/page.tsx#L1) | - |
| 52 | `NEXT-META-001` | [test/apps/nextjs/app/layout.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/layout.tsx#L1) | - |
| 53 | `NEXT-META-001` | [test/apps/nextjs/app/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/page.tsx#L1) | - |
| 54 | `NEXT-META-001` | [test/apps/nextjs/app/user/\[id\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/user/%5Bid%5D/page.tsx#L1) | - |
| 55 | `NEXT-PAGES-001` | [test/apps/nextjs/pages/pages-router/error-test.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/error-test.tsx#L1) | - |
| 56 | `NEXT-PAGES-001` | [test/apps/nextjs/pages/pages-router/guides/\[...slug\].tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/guides/%5B...slug%5D.tsx#L1) | - |
| 57 | `NEXT-PAGES-001` | [test/apps/nextjs/pages/pages-router/index.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/index.tsx#L1) | - |
| 58 | `NEXT-PAGES-001` | [test/apps/nextjs/pages/pages-router/user/\[id\].tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/pages/pages-router/user/%5Bid%5D.tsx#L1) | - |
| 59 | `NEXT-RSC-001` | [test/apps/nextjs/app/@sidebar/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/guides/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-RSC-001` | [test/apps/nextjs/app/@sidebar/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/page.tsx#L1) | - |
| 61 | `NEXT-RSC-001` | [test/apps/nextjs/app/@sidebar/user/\[id\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/user/%5Bid%5D/page.tsx#L1) | - |
| 62 | `NEXT-RSC-001` | [test/apps/nextjs/app/error-test/server-error/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/server-error/page.tsx#L1) | - |
| 63 | `NEXT-RSC-001` | [test/apps/nextjs/app/global-error-test/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/global-error-test/page.tsx#L1) | - |
| 64 | `NEXT-RSC-001` | [test/apps/nextjs/app/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/guides/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-RSC-001` | [test/apps/nextjs/app/layout.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/layout.tsx#L1) | - |
| 66 | `NEXT-RSC-001` | [test/apps/nextjs/app/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/page.tsx#L1) | - |
| 67 | `NEXT-RSC-001` | [test/apps/nextjs/app/user/\[id\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/user/%5Bid%5D/page.tsx#L1) | - |
| 68 | `NEXT-RUNTIME-002` | [test/apps/nextjs/app/@sidebar/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/guides/%5B...slug%5D/page.tsx#L1) | Unresolved file contract |
| 69 | `NEXT-RUNTIME-002` | [test/apps/nextjs/app/@sidebar/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/page.tsx#L1) | Unresolved file contract |
| 70 | `NEXT-RUNTIME-002` | [test/apps/nextjs/app/@sidebar/user/\[id\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/user/%5Bid%5D/page.tsx#L1) | Unresolved file contract |
| 71 | `NEXT-RUNTIME-002` | [test/apps/nextjs/app/error-test/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/page.tsx#L1) | Unresolved file contract |
| 72 | `NEXT-RUNTIME-002` | [test/apps/nextjs/app/error-test/server-error/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/server-error/page.tsx#L1) | Unresolved file contract |
| 73 | `NEXT-RUNTIME-002` | [test/apps/nextjs/app/global-error-test/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/global-error-test/page.tsx#L1) | Unresolved file contract |
| 74 | `NEXT-RUNTIME-002` | [test/apps/nextjs/app/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/guides/%5B...slug%5D/page.tsx#L1) | Unresolved file contract |
| 75 | `NEXT-RUNTIME-002` | [test/apps/nextjs/app/layout.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/layout.tsx#L1) | Unresolved file contract |
| 76 | `NEXT-RUNTIME-002` | [test/apps/nextjs/app/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/page.tsx#L1) | Unresolved file contract |
| 77 | `NEXT-RUNTIME-002` | [test/apps/nextjs/app/user/\[id\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/user/%5Bid%5D/page.tsx#L1) | Unresolved file contract |
| 78 | `NEXT-SCRIPT-001` | [test/apps/nextjs/app/@sidebar/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/page.tsx#L1) | - |
| 79 | `NEXT-SCRIPT-001` | [test/apps/nextjs/app/error-test/server-error/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/error-test/server-error/page.tsx#L1) | - |
| 80 | `NEXT-SCRIPT-001` | [test/apps/nextjs/app/global-error-test/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/global-error-test/page.tsx#L1) | - |
| 81 | `NEXT-SLOT-001` | [test/apps/nextjs/app/@sidebar/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/page.tsx#L1) | - |
| 82 | `NEXT-TARGET-001` | [test/apps/nextjs/next.config.js:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/next.config.js#L1) | Unresolved configuration field target |
| 83 | `NEXT-WORKSPACE-001` | [test/apps/nextjs/next.config.js:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 84 | `REACT-016` | [packages/browser-rum-react/src/domain/performance/reactComponentTracker.tsx:80](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/packages/browser-rum-react/src/domain/performance/reactComponentTracker.tsx#L80) | Unresolved argument of react#useLayoutEffect |
| 85 | `REACT-016` | [packages/browser-rum-react/src/domain/performance/reactComponentTracker.tsx:81](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/packages/browser-rum-react/src/domain/performance/reactComponentTracker.tsx#L81) | Unresolved argument of react#useEffect |
| 86 | `REACT-ROUTER-010` | [test/apps/react-router-app/app.tsx:177](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/react-router-app/app.tsx#L177) | Cannot verify react-router#RouterProvider router |
| 87 | `TQ-ROUTER-005` | [test/apps/tanstack-router-app/app.tsx:122](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/tanstack-router-app/app.tsx#L122) | Cannot verify @tanstack/react-router#RouterProvider router |
| 88 | `VITEST-001` | [packages/browser-core/test/consoleLog.ts:22](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/packages/browser-core/test/consoleLog.ts#L22) | Unresolved argument of vitest#vi.spyOn |
| 89 | `VUE-005` | [test/apps/vue-router-app/src/main.ts:38](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/vue-router-app/src/main.ts#L38) | Unresolved argument of vue#createApp |
| 90 | `VUE-007` | [test/apps/vue-router-app/src/main.ts:40](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/vue-router-app/src/main.ts#L40) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 670 | 1 | 0 |
| `next` | 16.5.1 | 0 | 23 | 82 | 108 |
| `react` | 19.3.1 | 0 | 172 | 2 | 0 |
| `@tanstack/react-router` | 1.171.0 | 0 | 36 | 1 | 0 |
| `express` | 5.3.0 | 0 | 15 | 1 | 3 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 10 | 0 | 2 |
| `react-dom` | 19.3.1 | 0 | 9 | 0 | 0 |
| `vue` | 3.5.47 | 0 | 2 | 2 | 0 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 2 |
| `react-router` | 8.5.4 | 0 | 1 | 1 | 0 |
| `nuxt` | 4.7.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2, 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **939** | **90** | **115** |

<details>
<summary>Results by rule (70 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 11 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 1 | 37 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 9 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 1 | 37 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 2 | 18 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 2 | 0 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 2 | 0 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 2 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 4 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 9 | 1 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 4 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 22 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 10 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 0 | 4 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 9 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 10 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 3 | 11 |
| [`NEXT-SLOT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/parallel-routes.mdx#L92-L114) | 0 | 0 | 1 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 34 | 2 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 19 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 98 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 9 | 0 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 9 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 284 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 383 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `nuxt`, so their rules did not run.
- **No rule pack.** 86 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/core-15`, `@angular/platform-browser`, `@angular/router`, `@datadog/rum-events-format`, `@datadog/webpack-plugin`, `@eslint/js`, `@mantine/core`, `@mantine/hooks`, `@microsoft/api-extractor`, `@module-federation/enhanced`, `@ngtools/webpack`, `@oxc-project/runtime`, `@playwright/test`, `@salesforce/cli`, `@shopify/web-pixels-extension`, `@tabler/icons-react`, `@types/busboy`, `@types/chrome`, `@types/cors`, `@types/express`, `@types/node`, `@types/node-forge`, `@types/react`, `@types/react-dom`, `@types/ws`, `@typescript-eslint/utils`, `@vitejs/plugin-vue`, `@vitest/browser`, `@vitest/browser-playwright`, `@vitest/browser-webdriverio`, `@vitest/coverage-istanbul`, `@vitest/ui`, `@vue/compiler-dom`, `@vue/test-utils`, `@wxt-dev/module-react`, `ajv`, `babel-loader`, `browserstack-local`, `busboy`, `chrome-webstore-upload`, `clsx`, `dd-trace`, `eslint`, `eslint-import-resolver-typescript`, `eslint-plugin-import-x`, `eslint-plugin-jsdoc`, `eslint-plugin-unicorn`, `fflate`, `globals`, `html-webpack-plugin`, `http-server`, `json-schema-to-typescript`, `minimatch`, `next-15-3`, `node-forge`, `nuxt-3`, `pako`, `prettier`, `puppeteer`, `react-is`, `react-router-dom`, `react-router-dom-6`, `react-window`, `recharts`, `release-please`, `terser-webpack-plugin`, `ts-loader`, `tsconfig-paths-webpack-plugin`, `tsdown`, `typedoc`, `typescript`, `typescript-eslint`, `undici`, `vue-router`, `vue-router-4`, `webdriverio`, `webpack`, `webpack-cli`, `webpack-dev-middleware`, `ws`, `wxt`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DataDog/browser-sdk.git
cd browser-sdk
git checkout f36ed92dc972c2cc80ea6a642db5c32b1aac994c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
