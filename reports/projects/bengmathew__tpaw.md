# bengmathew/tpaw

The scan reported no problems. 146 of the 2,423 checks stayed open.

| | |
|---|---|
| Project | [bengmathew/tpaw](https://github.com/bengmathew/tpaw) |
| Commit | [`cd1614f`](https://github.com/bengmathew/tpaw/tree/cd1614fb74e744a52d4a5304168da557e544ae17) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 551 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,423 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 937 | The code follows the rule |
| Open | 146 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,340 | The rule does not concern this place or the installed version |
| **Total** | **2,423** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bengmathew__tpaw.csv](bengmathew__tpaw.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 48 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 35 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 32 | For example, a function builds the configuration. |
| The rendered output cannot be read | 24 | It comes from other components or from a condition. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **146** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([packages/web/next.config.js:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/next.config.js#L1))

<details>
<summary>All 146 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `APOLLO-008` | [packages/server/src/gql/serve.ts:89](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/server/src/gql/serve.ts#L89) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 2 | `DATEFNS-013` | [packages/web/src/Pages/PlanRoot/PlanServerImpl/PlanServerImplSyncState.tsx:115](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/PlanServerImpl/PlanServerImplSyncState.tsx#L115) | Cannot verify date-fns#intervalToDuration start, end |
| 3 | `EXPRESS-005` | [packages/printserver/src/HTTP/serve.ts:26](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/printserver/src/HTTP/serve.ts#L26) | A condition decides whether express#default runs |
| 4 | `EXPRESS-005` | [packages/server/src/gql/serve.ts:43](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/server/src/gql/serve.ts#L43) | A condition decides whether express#default runs |
| 5 | `EXPRESS-005` | [packages/server/src/gql/serve.ts:45](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/server/src/gql/serve.ts#L45) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-007` | [packages/printserver/src/HTTP/serve.ts:72](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/printserver/src/HTTP/serve.ts#L72) | A condition decides whether express#default runs |
| 7 | `EXPRESS-007` | [packages/server/src/gql/serve.ts:104](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/server/src/gql/serve.ts#L104) | A condition decides whether express#default runs |
| 8 | `EXPRESS-015` | [packages/printserver/src/HTTP/serve.ts:68](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/printserver/src/HTTP/serve.ts#L68) | Unresolved argument of express#default |
| 9 | `EXPRESS-022` | [packages/printserver/src/HTTP/serve.ts:66](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/printserver/src/HTTP/serve.ts#L66) | Unresolved argument of express#default |
| 10 | `GRAPHQL-023` | [packages/server/test/gql.test.mjs:91](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/server/test/gql.test.mjs#L91) | Cannot verify graphql#graphql schema, source |
| 11 | `GRAPHQL-023` | [packages/server/test/prisma-postgres.test.mjs:123](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/server/test/prisma-postgres.test.mjs#L123) | Cannot verify graphql#graphql schema, source |
| 12 | `NEXT-CONFIG-001` | [packages/web/next.config.js:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 13 | `NEXT-CONFIG-002` | [packages/web/next.config.js:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/next.config.js#L1) | Unresolved configuration field distDir |
| 14 | `NEXT-CONFIG-003` | [packages/web/next.config.js:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/next.config.js#L1) | Unresolved configuration field basePath |
| 15 | `NEXT-DYN-001` | [packages/web/pages/alt-plan/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/alt-plan/%5B%5B...section%5D%5D.tsx#L1) | - |
| 16 | `NEXT-DYN-001` | [packages/web/pages/file/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/file/%5B%5B...section%5D%5D.tsx#L1) | - |
| 17 | `NEXT-DYN-001` | [packages/web/pages/guest/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/guest/%5B%5B...section%5D%5D.tsx#L1) | - |
| 18 | `NEXT-DYN-001` | [packages/web/pages/learn/\[\[...slug\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/learn/%5B%5B...slug%5D%5D.tsx#L1) | - |
| 19 | `NEXT-DYN-001` | [packages/web/pages/link/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/link/%5B%5B...section%5D%5D.tsx#L1) | - |
| 20 | `NEXT-DYN-001` | [packages/web/pages/plan/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/plan/%5B%5B...section%5D%5D.tsx#L1) | - |
| 21 | `NEXT-DYN-002` | [packages/web/pages/alt-plan/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/alt-plan/%5B%5B...section%5D%5D.tsx#L1) | - |
| 22 | `NEXT-DYN-002` | [packages/web/pages/file/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/file/%5B%5B...section%5D%5D.tsx#L1) | - |
| 23 | `NEXT-DYN-002` | [packages/web/pages/guest/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/guest/%5B%5B...section%5D%5D.tsx#L1) | - |
| 24 | `NEXT-DYN-002` | [packages/web/pages/learn/\[\[...slug\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/learn/%5B%5B...slug%5D%5D.tsx#L1) | - |
| 25 | `NEXT-DYN-002` | [packages/web/pages/link/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/link/%5B%5B...section%5D%5D.tsx#L1) | - |
| 26 | `NEXT-DYN-002` | [packages/web/pages/plan/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/plan/%5B%5B...section%5D%5D.tsx#L1) | - |
| 27 | `NEXT-DYN-003` | [packages/web/pages/alt-plan/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/alt-plan/%5B%5B...section%5D%5D.tsx#L1) | - |
| 28 | `NEXT-DYN-003` | [packages/web/pages/file/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/file/%5B%5B...section%5D%5D.tsx#L1) | - |
| 29 | `NEXT-DYN-003` | [packages/web/pages/guest/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/guest/%5B%5B...section%5D%5D.tsx#L1) | - |
| 30 | `NEXT-DYN-003` | [packages/web/pages/learn/\[\[...slug\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/learn/%5B%5B...slug%5D%5D.tsx#L1) | - |
| 31 | `NEXT-DYN-003` | [packages/web/pages/link/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/link/%5B%5B...section%5D%5D.tsx#L1) | - |
| 32 | `NEXT-DYN-003` | [packages/web/pages/plan/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/plan/%5B%5B...section%5D%5D.tsx#L1) | - |
| 33 | `NEXT-EXPORT-001` | [packages/web/next.config.js:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/next.config.js#L1) | Unresolved configuration combination |
| 34 | `NEXT-EXPORT-API` | [packages/web/pages/api/hello.ts:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/api/hello.ts#L1) | Unresolved configuration field output |
| 35 | `NEXT-EXPORT-SSR` | [packages/web/pages/about.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/about.tsx#L1) | Unresolved configuration field output |
| 36 | `NEXT-EXPORT-SSR` | [packages/web/pages/account.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/account.tsx#L1) | Unresolved configuration field output |
| 37 | `NEXT-EXPORT-SSR` | [packages/web/pages/alt-plan/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/alt-plan/%5B%5B...section%5D%5D.tsx#L1) | Unresolved configuration field output |
| 38 | `NEXT-EXPORT-SSR` | [packages/web/pages/auth/email.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/auth/email.tsx#L1) | Unresolved configuration field output |
| 39 | `NEXT-EXPORT-SSR` | [packages/web/pages/convert-long-links.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/convert-long-links.tsx#L1) | Unresolved configuration field output |
| 40 | `NEXT-EXPORT-SSR` | [packages/web/pages/crash-on-click.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/crash-on-click.tsx#L1) | Unresolved configuration field output |
| 41 | `NEXT-EXPORT-SSR` | [packages/web/pages/crash.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/crash.tsx#L1) | Unresolved configuration field output |
| 42 | `NEXT-EXPORT-SSR` | [packages/web/pages/disclaimer.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/disclaimer.tsx#L1) | Unresolved configuration field output |
| 43 | `NEXT-EXPORT-SSR` | [packages/web/pages/file/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/file/%5B%5B...section%5D%5D.tsx#L1) | Unresolved configuration field output |
| 44 | `NEXT-EXPORT-SSR` | [packages/web/pages/guest/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/guest/%5B%5B...section%5D%5D.tsx#L1) | Unresolved configuration field output |
| 45 | `NEXT-EXPORT-SSR` | [packages/web/pages/index.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/index.tsx#L1) | Unresolved configuration field output |
| 46 | `NEXT-EXPORT-SSR` | [packages/web/pages/learn/\[\[...slug\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/learn/%5B%5B...slug%5D%5D.tsx#L1) | Unresolved configuration field output |
| 47 | `NEXT-EXPORT-SSR` | [packages/web/pages/license.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/license.tsx#L1) | Unresolved configuration field output |
| 48 | `NEXT-EXPORT-SSR` | [packages/web/pages/link/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/link/%5B%5B...section%5D%5D.tsx#L1) | Unresolved configuration field output |
| 49 | `NEXT-EXPORT-SSR` | [packages/web/pages/login.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/login.tsx#L1) | Unresolved configuration field output |
| 50 | `NEXT-EXPORT-SSR` | [packages/web/pages/logout.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/logout.tsx#L1) | Unresolved configuration field output |
| 51 | `NEXT-EXPORT-SSR` | [packages/web/pages/pdf-report.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/pdf-report.tsx#L1) | Unresolved configuration field output |
| 52 | `NEXT-EXPORT-SSR` | [packages/web/pages/plan/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/plan/%5B%5B...section%5D%5D.tsx#L1) | Unresolved configuration field output |
| 53 | `NEXT-EXPORT-SSR` | [packages/web/pages/plans.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/plans.tsx#L1) | Unresolved configuration field output |
| 54 | `NEXT-EXPORT-SSR` | [packages/web/pages/privacy.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/privacy.tsx#L1) | Unresolved configuration field output |
| 55 | `NEXT-EXPORT-SSR` | [packages/web/pages/relaytest.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/relaytest.tsx#L1) | Unresolved configuration field output |
| 56 | `NEXT-EXPORT-SSR` | [packages/web/pages/scratch.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/scratch.tsx#L1) | Unresolved configuration field output |
| 57 | `NEXT-EXPORT-SSR` | [packages/web/pages/server-side-print.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/server-side-print.tsx#L1) | Unresolved configuration field output |
| 58 | `NEXT-INSTRUMENT-001` | [packages/web/instrumentation.ts:3](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/instrumentation.ts#L3) | Unresolved configuration field output |
| 59 | `NEXT-LINK-001` | [packages/web/src/Pages/Account/Account.tsx:44](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/Account/Account.tsx#L44) | Cannot verify next/link#default href, as |
| 60 | `NEXT-LINK-001` | [packages/web/src/Pages/App/GlobalErrorBoundary.tsx:345](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/App/GlobalErrorBoundary.tsx#L345) | Cannot verify next/link#default href, as |
| 61 | `NEXT-LINK-001` | [packages/web/src/Pages/App/Header.tsx:94](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/App/Header.tsx#L94) | Cannot verify next/link#default href, as |
| 62 | `NEXT-LINK-001` | [packages/web/src/Pages/App/Header.tsx:136](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/App/Header.tsx#L136) | Cannot verify next/link#default href, as |
| 63 | `NEXT-LINK-001` | [packages/web/src/Pages/App/Header.tsx:171](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/App/Header.tsx#L171) | Cannot verify next/link#default href, as |
| 64 | `NEXT-LINK-001` | [packages/web/src/Pages/App/WithMergeToServer.tsx:264](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/App/WithMergeToServer.tsx#L264) | Cannot verify next/link#default href, as |
| 65 | `NEXT-LINK-001` | [packages/web/src/Pages/ConvertLongLinks.tsx:108](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/ConvertLongLinks.tsx#L108) | Cannot verify next/link#default href, as |
| 66 | `NEXT-LINK-001` | [packages/web/src/Pages/Learn/Learn.tsx:212](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/Learn/Learn.tsx#L212) | Cannot verify next/link#default href, as |
| 67 | `NEXT-LINK-001` | [packages/web/src/Pages/Learn/Learn.tsx:234](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/Learn/Learn.tsx#L234) | Cannot verify next/link#default href, as |
| 68 | `NEXT-LINK-001` | [packages/web/src/Pages/PlanRoot/Plan/PlanInput/PlanInputBody/PlanInputBodyHeader.tsx:51](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/Plan/PlanInput/PlanInputBody/PlanInputBodyHeader.tsx#L51) | Cannot verify next/link#default href, as |
| 69 | `NEXT-LINK-001` | [packages/web/src/Pages/PlanRoot/Plan/PlanMenu/PlanMenuActions/PlanMenuActionModals/PlanMenuActionModalCopyServer.tsx:133](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/Plan/PlanMenu/PlanMenuActions/PlanMenuActionModals/PlanMenuActionModalCopyServer.tsx#L133) | Cannot verify next/link#default href, as |
| 70 | `NEXT-LINK-001` | [packages/web/src/Pages/PlanRoot/Plan/PlanMenu/PlanMenuActions/PlanMenuActionModals/PlanMenuActionModalCopyServer.tsx:143](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/Plan/PlanMenu/PlanMenuActions/PlanMenuActionModals/PlanMenuActionModalCopyServer.tsx#L143) | Cannot verify next/link#default href, as |
| 71 | `NEXT-LINK-001` | [packages/web/src/Pages/PlanRoot/Plan/PlanMenu/PlanMenuLocalPlanSrc.tsx:85](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/Plan/PlanMenu/PlanMenuLocalPlanSrc.tsx#L85) | Cannot verify next/link#default href, as |
| 72 | `NEXT-LINK-001` | [packages/web/src/Pages/PlanRoot/Plan/PlanMenu/PlanMenuSection/PlanMenuSectionManagePlansLoggedIn.tsx:85](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/Plan/PlanMenu/PlanMenuSection/PlanMenuSectionManagePlansLoggedIn.tsx#L85) | Cannot verify next/link#default href, as |
| 73 | `NEXT-LINK-001` | [packages/web/src/Pages/PlanRoot/Plan/PlanMenu/PlanMenuSection/PlanMenuSectionManagePlansLoggedIn.tsx:95](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/Plan/PlanMenu/PlanMenuSection/PlanMenuSectionManagePlansLoggedIn.tsx#L95) | Cannot verify next/link#default href, as |
| 74 | `NEXT-LINK-001` | [packages/web/src/Pages/PlanRoot/Plan/PlanResults/PlanResultsChartCard/PlanResultsChartCardMenu.tsx:370](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/Plan/PlanResults/PlanResultsChartCard/PlanResultsChartCardMenu.tsx#L370) | Cannot verify next/link#default href, as |
| 75 | `NEXT-LINK-001` | [packages/web/src/Pages/PlanRoot/Plan/PlanResults/PlanResultsHelp.tsx:41](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/Plan/PlanResults/PlanResultsHelp.tsx#L41) | Cannot verify next/link#default href, as |
| 76 | `NEXT-LINK-001` | [packages/web/src/Pages/PlanRoot/Plan/PlanResults/PlanResultsSidePanel/PlanResultsSidePanelMenu/PlanResultsSidePanelMenuPDFReportItem.tsx:18](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/Plan/PlanResults/PlanResultsSidePanel/PlanResultsSidePanelMenu/PlanResultsSidePanelMenuPDFReportItem.tsx#L18) | Cannot verify next/link#default href, as |
| 77 | `NEXT-LINK-001` | [packages/web/src/Pages/PlanRoot/PlanRootHelpers/PlanPrintView/PlanPrintView.tsx:261](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/PlanRootHelpers/PlanPrintView/PlanPrintView.tsx#L261) | Cannot verify next/link#default href, as |
| 78 | `NEXT-LINK-001` | [packages/web/src/Pages/PlanRoot/PlanRootLoginOrLocal.tsx:13](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/PlanRootLoginOrLocal.tsx#L13) | Cannot verify next/link#default href, as |
| 79 | `NEXT-LINK-001` | [packages/web/src/Pages/PlanRoot/PlanRootLoginOrLocal.tsx:33](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/PlanRootLoginOrLocal.tsx#L33) | Cannot verify next/link#default href, as |
| 80 | `NEXT-LINK-001` | [packages/web/src/Pages/Plans/Plans.tsx:123](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/Plans/Plans.tsx#L123) | Cannot verify next/link#default href, as |
| 81 | `NEXT-LINK-001` | [packages/web/src/Utils/Contentful.tsx:317](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Utils/Contentful.tsx#L317) | Cannot verify next/link#default href, as |
| 82 | `NEXT-LOCALE-001` | [packages/web/next.config.js:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/next.config.js#L1) | Unresolved configuration combination |
| 83 | `NEXT-PAGES-001` | [packages/web/pages/about.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/about.tsx#L1) | - |
| 84 | `NEXT-PAGES-001` | [packages/web/pages/account.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/account.tsx#L1) | - |
| 85 | `NEXT-PAGES-001` | [packages/web/pages/alt-plan/\[\[...section\]\].tsx:29](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/alt-plan/%5B%5B...section%5D%5D.tsx#L29) | - |
| 86 | `NEXT-PAGES-001` | [packages/web/pages/auth/email.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/auth/email.tsx#L1) | - |
| 87 | `NEXT-PAGES-001` | [packages/web/pages/convert-long-links.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/convert-long-links.tsx#L1) | - |
| 88 | `NEXT-PAGES-001` | [packages/web/pages/crash-on-click.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/crash-on-click.tsx#L1) | - |
| 89 | `NEXT-PAGES-001` | [packages/web/pages/crash.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/crash.tsx#L1) | - |
| 90 | `NEXT-PAGES-001` | [packages/web/pages/disclaimer.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/disclaimer.tsx#L1) | - |
| 91 | `NEXT-PAGES-001` | [packages/web/pages/file/\[\[...section\]\].tsx:14](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/file/%5B%5B...section%5D%5D.tsx#L14) | - |
| 92 | `NEXT-PAGES-001` | [packages/web/pages/guest/\[\[...section\]\].tsx:17](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/guest/%5B%5B...section%5D%5D.tsx#L17) | - |
| 93 | `NEXT-PAGES-001` | [packages/web/pages/index.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/index.tsx#L1) | - |
| 94 | `NEXT-PAGES-001` | [packages/web/pages/learn/\[\[...slug\]\].tsx:11](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/learn/%5B%5B...slug%5D%5D.tsx#L11) | - |
| 95 | `NEXT-PAGES-001` | [packages/web/pages/license.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/license.tsx#L1) | - |
| 96 | `NEXT-PAGES-001` | [packages/web/pages/link/\[\[...section\]\].tsx:14](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/link/%5B%5B...section%5D%5D.tsx#L14) | - |
| 97 | `NEXT-PAGES-001` | [packages/web/pages/login.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/login.tsx#L1) | - |
| 98 | `NEXT-PAGES-001` | [packages/web/pages/logout.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/logout.tsx#L1) | - |
| 99 | `NEXT-PAGES-001` | [packages/web/pages/pdf-report.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/pdf-report.tsx#L1) | - |
| 100 | `NEXT-PAGES-001` | [packages/web/pages/plan/\[\[...section\]\].tsx:34](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/plan/%5B%5B...section%5D%5D.tsx#L34) | - |
| 101 | `NEXT-PAGES-001` | [packages/web/pages/plans.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/plans.tsx#L1) | - |
| 102 | `NEXT-PAGES-001` | [packages/web/pages/privacy.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/privacy.tsx#L1) | - |
| 103 | `NEXT-PAGES-001` | [packages/web/pages/relaytest.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/relaytest.tsx#L1) | - |
| 104 | `NEXT-PAGES-001` | [packages/web/pages/scratch.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/scratch.tsx#L1) | - |
| 105 | `NEXT-PAGES-001` | [packages/web/pages/server-side-print.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/server-side-print.tsx#L1) | - |
| 106 | `NEXT-PROXY-001` | [packages/web/proxy.ts:10](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/proxy.ts#L10) | - |
| 107 | `NEXT-PROXY-002` | [packages/web/proxy.ts:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/proxy.ts#L1) | - |
| 108 | `NEXT-RSC-001` | [packages/web/instrumentation.ts:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/instrumentation.ts#L1) | - |
| 109 | `NEXT-RSC-001` | [packages/web/proxy.ts:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/proxy.ts#L1) | - |
| 110 | `NEXT-RSC-001` | [packages/web/sentry.edge.config.ts:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/sentry.edge.config.ts#L1) | - |
| 111 | `NEXT-RSC-001` | [packages/web/sentry.server.config.ts:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/sentry.server.config.ts#L1) | - |
| 112 | `NEXT-RSC-001` | [packages/web/src/Utils/SentryOptions.ts:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Utils/SentryOptions.ts#L1) | - |
| 113 | `NEXT-SCRIPT-001` | [packages/web/pages/\_app.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/_app.tsx#L1) | Unresolved view entry |
| 114 | `NEXT-SCRIPT-001` | [packages/web/pages/about.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/about.tsx#L1) | Unresolved view entry |
| 115 | `NEXT-SCRIPT-001` | [packages/web/pages/account.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/account.tsx#L1) | Unresolved view entry |
| 116 | `NEXT-SCRIPT-001` | [packages/web/pages/alt-plan/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/alt-plan/%5B%5B...section%5D%5D.tsx#L1) | Unresolved view entry |
| 117 | `NEXT-SCRIPT-001` | [packages/web/pages/auth/email.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/auth/email.tsx#L1) | Unresolved view entry |
| 118 | `NEXT-SCRIPT-001` | [packages/web/pages/convert-long-links.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/convert-long-links.tsx#L1) | Unresolved view entry |
| 119 | `NEXT-SCRIPT-001` | [packages/web/pages/crash-on-click.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/crash-on-click.tsx#L1) | Unresolved view entry |
| 120 | `NEXT-SCRIPT-001` | [packages/web/pages/crash.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/crash.tsx#L1) | Unresolved view entry |
| 121 | `NEXT-SCRIPT-001` | [packages/web/pages/disclaimer.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/disclaimer.tsx#L1) | Unresolved view entry |
| 122 | `NEXT-SCRIPT-001` | [packages/web/pages/file/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/file/%5B%5B...section%5D%5D.tsx#L1) | Unresolved view entry |
| 123 | `NEXT-SCRIPT-001` | [packages/web/pages/guest/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/guest/%5B%5B...section%5D%5D.tsx#L1) | Unresolved view entry |
| 124 | `NEXT-SCRIPT-001` | [packages/web/pages/index.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/index.tsx#L1) | Unresolved view entry |
| 125 | `NEXT-SCRIPT-001` | [packages/web/pages/learn/\[\[...slug\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/learn/%5B%5B...slug%5D%5D.tsx#L1) | Unresolved view entry |
| 126 | `NEXT-SCRIPT-001` | [packages/web/pages/license.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/license.tsx#L1) | Unresolved view entry |
| 127 | `NEXT-SCRIPT-001` | [packages/web/pages/link/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/link/%5B%5B...section%5D%5D.tsx#L1) | Unresolved view entry |
| 128 | `NEXT-SCRIPT-001` | [packages/web/pages/login.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/login.tsx#L1) | Unresolved view entry |
| 129 | `NEXT-SCRIPT-001` | [packages/web/pages/logout.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/logout.tsx#L1) | Unresolved view entry |
| 130 | `NEXT-SCRIPT-001` | [packages/web/pages/pdf-report.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/pdf-report.tsx#L1) | Unresolved view entry |
| 131 | `NEXT-SCRIPT-001` | [packages/web/pages/plan/\[\[...section\]\].tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/plan/%5B%5B...section%5D%5D.tsx#L1) | Unresolved view entry |
| 132 | `NEXT-SCRIPT-001` | [packages/web/pages/plans.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/plans.tsx#L1) | Unresolved view entry |
| 133 | `NEXT-SCRIPT-001` | [packages/web/pages/privacy.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/privacy.tsx#L1) | Unresolved view entry |
| 134 | `NEXT-SCRIPT-001` | [packages/web/pages/relaytest.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/relaytest.tsx#L1) | Unresolved view entry |
| 135 | `NEXT-SCRIPT-001` | [packages/web/pages/scratch.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/scratch.tsx#L1) | Unresolved view entry |
| 136 | `NEXT-SCRIPT-001` | [packages/web/pages/server-side-print.tsx:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/pages/server-side-print.tsx#L1) | Unresolved view entry |
| 137 | `NEXT-TARGET-001` | [packages/web/next.config.js:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/next.config.js#L1) | Unresolved configuration field target |
| 138 | `NEXT-WORKSPACE-001` | [packages/web/next.config.js:1](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 139 | `PRISMA-011` | [packages/server/src/Clients.ts:13](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/server/src/Clients.ts#L13) | Unresolved argument of @prisma/client#PrismaClient |
| 140 | `REACT-002` | [packages/web/src/Utils/Contentful.tsx:424](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Utils/Contentful.tsx#L424) | A condition decides whether react#cloneElement runs |
| 141 | `REACT-016` | [packages/web/src/Pages/PlanRoot/PlanRootServer/PlanRootServer.tsx:71](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/PlanRoot/PlanRootServer/PlanRootServer.tsx#L71) | Unresolved argument of react#useEffect |
| 142 | `REACT-DOM-003` | [packages/web/src/Pages/App/Header.tsx:38](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/App/Header.tsx#L38) | A condition decides whether react-dom#default.createPortal runs |
| 143 | `REACT-DOM-003` | [packages/web/src/Pages/App/Header.tsx:56](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/App/Header.tsx#L56) | Unresolved argument of react-dom#default.createPortal |
| 144 | `REACT-DOM-003` | [packages/web/src/Pages/Common/Inputs/AmountInput.tsx:39](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/Common/Inputs/AmountInput.tsx#L39) | A condition decides whether react-dom#default.createPortal runs |
| 145 | `REACT-DOM-003` | [packages/web/src/Pages/Common/Modal/ContextModal.tsx:106](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/Common/Modal/ContextModal.tsx#L106) | Unresolved argument of react-dom#default.createPortal |
| 146 | `REACT-DOM-003` | [packages/web/src/Pages/Common/Modal/ModalListbox.tsx:146](https://github.com/bengmathew/tpaw/blob/cd1614fb74e744a52d4a5304168da557e544ae17/packages/web/src/Pages/Common/Modal/ModalListbox.tsx#L146) | Unresolved argument of react-dom#default.createPortal |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.3 | 0 | 18 | 127 | 1,337 |
| `react` | 19.3.1 | 0 | 818 | 2 | 0 |
| `zod` | 4.6.7 | 0 | 49 | 0 | 0 |
| `express` | 5.3.0 | 0 | 19 | 7 | 2 |
| `@apollo/server` | 6.0.0 | 0 | 17 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 5 | 5 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 6 | 1 | 0 |
| `graphql` | 17.1.0 | 0 | 2 | 2 | 0 |
| `@sentry/node` | 11.28.0 | 0 | 2 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 1 |
| `date-fns` | 4.4.0 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **937** | **146** | **1,340** |

<details>
<summary>Results by rule (76 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-004`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236) | 0 | 1 | 0 | 0 |
| [`APOLLO-008`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742) | 0 | 0 | 1 | 0 |
| [`APOLLO-009`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 1 | 0 | 0 |
| [`APOLLO-010`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 1 | 0 | 0 |
| [`APOLLO-011`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726) | 0 | 1 | 0 | 0 |
| [`APOLLO-012`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-013`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-014`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-015`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-016`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-017`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-018`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-019`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-020`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-021`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321) | 0 | 1 | 0 | 0 |
| [`APOLLO-022`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352) | 0 | 1 | 0 | 0 |
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 1 | 0 | 0 |
| [`APOLLO-027`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L382-L400) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`DATEFNS-013`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | 0 | 0 | 1 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 3 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 2 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 2 | 0 | 0 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 15 | 1 | 0 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 2 | 0 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 665 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 2 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 665 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 6 | 0 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 6 | 0 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 6 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 23 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 5 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 17 | 23 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 0 | 23 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 5 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 24 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 359 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 12 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 123 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 87 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 232 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 4 | 5 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 3 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 18 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 20 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 80 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@contentful/rich-text-react-renderer`, `@contentful/rich-text-types`, `@eslint/js`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/pro-duotone-svg-icons`, `@fortawesome/pro-light-svg-icons`, `@fortawesome/pro-regular-svg-icons`, `@fortawesome/pro-solid-svg-icons`, `@fortawesome/pro-thin-svg-icons`, `@fortawesome/react-fontawesome`, `@fortawesome/sharp-solid-svg-icons`, `@google-cloud/logging`, `@headlessui/react`, `@inquirer/confirm`, `@pothos/core`, `@pothos/plugin-prisma`, `@pothos/plugin-scope-auth`, `@prisma/adapter-pg`, `@sentry/nextjs`, `@stylistic/eslint-plugin`, `@tailwindcss/postcss`, `@types/compression`, `@types/cors`, `@types/express`, `@types/fs-extra`, `@types/jest`, `@types/lodash`, `@types/luxon`, `@types/morgan`, `@types/node`, `@types/react`, `@types/react-dom`, `chalk`, `clsx`, `commander`, `compression`, `contentful`, `dotenv`, `eslint`, `eslint-config-next`, `eslint-plugin-promise`, `fast-json-clone`, `fast-json-patch`, `firebase`, `firebase-admin`, `fs-extra`, `globals`, `gsap`, `is-mobile`, `jest`, `jest-environment-jsdom`, `json-guard`, `lodash`, `luxon`, `morgan`, `pako`, `postcss`, `postmark`, `prettier`, `prettier-plugin-prisma`, `prisma`, `puppeteer`, `react-number-format`, `react-relay`, `react-toastify`, `relay-compiler`, `relay-runtime`, `rimraf`, `slugify`, `source-map-support`, `table`, `ts-jest`, `ts-node`, `ts-proto`, `tsc-watch`, `typescript`, `typescript-eslint`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bengmathew/tpaw.git
cd tpaw
git checkout cd1614fb74e744a52d4a5304168da557e544ae17
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
