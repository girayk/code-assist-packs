# NavasardianMichael/who-wants-to-be-a-millionaire

The scan reported no problems. 248 of the 1,940 checks stayed open.

| | |
|---|---|
| Project | [NavasardianMichael/who-wants-to-be-a-millionaire](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire) |
| Commit | [`07dfb41`](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/tree/07dfb41422ae4d0f4b78fe727446c4f9290052fe) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 353 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,940 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 553 | The code follows the rule |
| Open | 248 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,139 | The rule does not concern this place or the installed version |
| **Total** | **1,940** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [NavasardianMichael__who-wants-to-be-a-millionaire.csv](NavasardianMichael__who-wants-to-be-a-millionaire.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 142 | Usually a project-wide gap, listed below, keeps these checks open. |
| The rendered output cannot be read | 36 | It comes from other components or from a condition. |
| A configuration value cannot be read | 33 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 28 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **248** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/next.config.ts#L1))

<details>
<summary>All 248 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [server/src/app.ts:36](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/app.ts#L36) | Cannot verify cors#default origin |
| 2 | `EXPRESS-005` | [server/src/app.ts:39](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/app.ts#L39) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [server/src/app.ts:62](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/app.ts#L62) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [server/src/app.ts:63](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/app.ts#L63) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [server/src/app.ts:64](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/app.ts#L64) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [server/src/app.ts:65](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/app.ts#L65) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [server/src/app.ts:66](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/app.ts#L66) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [server/src/app.ts:67](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/app.ts#L67) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [server/src/app.ts:68](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/app.ts#L68) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [server/src/app.ts:69](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/app.ts#L69) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [server/src/app.ts:70](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/app.ts#L70) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-022` | [server/src/routes/classic.ts:62](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/routes/classic.ts#L62) | Unresolved argument of express#Router |
| 13 | `EXPRESS-022` | [server/src/routes/lifelines.ts:16](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/routes/lifelines.ts#L16) | Unresolved argument of express#Router |
| 14 | `EXPRESS-022` | [server/src/routes/profile.ts:97](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/routes/profile.ts#L97) | Unresolved argument of express#Router |
| 15 | `EXPRESS-022` | [server/src/routes/questions.ts:23](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/routes/questions.ts#L23) | Unresolved argument of express#Router |
| 16 | `EXPRESS-022` | [server/src/routes/questions.ts:61](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/routes/questions.ts#L61) | Unresolved argument of express#Router |
| 17 | `EXPRESS-022` | [server/src/routes/questions.ts:87](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/routes/questions.ts#L87) | Unresolved argument of express#Router |
| 18 | `EXPRESS-022` | [server/src/routes/questions.ts:102](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/routes/questions.ts#L102) | Unresolved argument of express#Router |
| 19 | `EXPRESS-022` | [server/src/routes/runs.ts:22](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/routes/runs.ts#L22) | Unresolved argument of express#Router |
| 20 | `EXPRESS-022` | [server/src/routes/runs.ts:44](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/routes/runs.ts#L44) | Unresolved argument of express#Router |
| 21 | `EXPRESS-022` | [server/src/routes/runs.ts:61](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/routes/runs.ts#L61) | Unresolved argument of express#Router |
| 22 | `JWT-002` | [server/src/lib/oauth-state.ts:57](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/lib/oauth-state.ts#L57) | Unresolved argument of jsonwebtoken#default.sign |
| 23 | `JWT-002` | [server/src/lib/session.ts:17](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/lib/session.ts#L17) | Unresolved argument of jsonwebtoken#default.sign |
| 24 | `JWT-003` | [server/src/lib/oauth-state.ts:80](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/lib/oauth-state.ts#L80) | Unresolved argument of jsonwebtoken#default.verify |
| 25 | `JWT-003` | [server/src/lib/session.ts:23](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/lib/session.ts#L23) | Unresolved argument of jsonwebtoken#default.verify |
| 26 | `JWT-004` | [server/src/lib/oauth-state.ts:80](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/lib/oauth-state.ts#L80) | Unresolved argument of jsonwebtoken#default.verify |
| 27 | `JWT-004` | [server/src/lib/session.ts:23](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/lib/session.ts#L23) | Unresolved argument of jsonwebtoken#default.verify |
| 28 | `MULTER-004` | [server/src/routes/profile.ts:33](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/server/src/routes/profile.ts#L33) | Cannot verify multer#default limits.fileSize |
| 29 | `NEXT-ACTION-001` | [src/i18n/actions.ts:26](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/i18n/actions.ts#L26) | - |
| 30 | `NEXT-APP-001` | [src/app/\[lang\]/about/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/about/page.tsx#L1) | - |
| 31 | `NEXT-APP-001` | [src/app/\[lang\]/badges/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/badges/page.tsx#L1) | - |
| 32 | `NEXT-APP-001` | [src/app/\[lang\]/categories/\[slug\]/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/categories/%5Bslug%5D/page.tsx#L1) | - |
| 33 | `NEXT-APP-001` | [src/app/\[lang\]/categories/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/categories/page.tsx#L1) | - |
| 34 | `NEXT-APP-001` | [src/app/\[lang\]/contact/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/contact/page.tsx#L1) | - |
| 35 | `NEXT-APP-001` | [src/app/\[lang\]/forgot-password/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/forgot-password/page.tsx#L1) | - |
| 36 | `NEXT-APP-001` | [src/app/\[lang\]/leaderboard/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/leaderboard/page.tsx#L1) | - |
| 37 | `NEXT-APP-001` | [src/app/\[lang\]/manifest.webmanifest/route.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/manifest.webmanifest/route.ts#L1) | - |
| 38 | `NEXT-APP-001` | [src/app/\[lang\]/marathon/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/marathon/page.tsx#L1) | - |
| 39 | `NEXT-APP-001` | [src/app/\[lang\]/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/page.tsx#L1) | - |
| 40 | `NEXT-APP-001` | [src/app/\[lang\]/play/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/play/page.tsx#L1) | - |
| 41 | `NEXT-APP-001` | [src/app/\[lang\]/privacy/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/privacy/page.tsx#L1) | - |
| 42 | `NEXT-APP-001` | [src/app/\[lang\]/profile/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/profile/page.tsx#L1) | - |
| 43 | `NEXT-APP-001` | [src/app/\[lang\]/reset-password/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/reset-password/page.tsx#L1) | - |
| 44 | `NEXT-APP-001` | [src/app/\[lang\]/rules/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/rules/page.tsx#L1) | - |
| 45 | `NEXT-APP-001` | [src/app/\[lang\]/settings/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/settings/page.tsx#L1) | - |
| 46 | `NEXT-APP-001` | [src/app/\[lang\]/sign-in/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/sign-in/page.tsx#L1) | - |
| 47 | `NEXT-APP-001` | [src/app/\[lang\]/sign-up/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/sign-up/page.tsx#L1) | - |
| 48 | `NEXT-APP-001` | [src/app/\[lang\]/terms/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/terms/page.tsx#L1) | - |
| 49 | `NEXT-APP-001` | [src/app/\[lang\]/time-attack/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/time-attack/page.tsx#L1) | - |
| 50 | `NEXT-APP-001` | [src/app/\[lang\]/verify-email/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/verify-email/page.tsx#L1) | - |
| 51 | `NEXT-APP-001` | [src/app/ads.txt/route.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/ads.txt/route.ts#L1) | - |
| 52 | `NEXT-APP-001` | [src/app/icon-maskable/route.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/icon-maskable/route.tsx#L1) | - |
| 53 | `NEXT-APP-001` | [src/app/llms.txt/route.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/llms.txt/route.ts#L1) | - |
| 54 | `NEXT-APP-001` | [src/app/sw.js/route.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/sw.js/route.ts#L1) | - |
| 55 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 56 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/next.config.ts#L1) | Unresolved configuration field distDir |
| 57 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/next.config.ts#L1) | Unresolved configuration field basePath |
| 58 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/next.config.ts#L1) | Unresolved configuration combination |
| 59 | `NEXT-FETCH-001` | [src/app/\[lang\]/about/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/about/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-FETCH-001` | [src/app/\[lang\]/badges/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/badges/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-FETCH-001` | [src/app/\[lang\]/categories/\[slug\]/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/categories/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-FETCH-001` | [src/app/\[lang\]/categories/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/categories/page.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-FETCH-001` | [src/app/\[lang\]/contact/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/contact/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-FETCH-001` | [src/app/\[lang\]/forgot-password/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/forgot-password/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-FETCH-001` | [src/app/\[lang\]/layout.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/layout.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-FETCH-001` | [src/app/\[lang\]/leaderboard/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/leaderboard/page.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXT-FETCH-001` | [src/app/\[lang\]/marathon/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/marathon/page.tsx#L1) | - |
| 68 | `NEXT-FETCH-001` | [src/app/\[lang\]/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/page.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-FETCH-001` | [src/app/\[lang\]/play/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/play/page.tsx#L1) | - |
| 70 | `NEXT-FETCH-001` | [src/app/\[lang\]/privacy/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/privacy/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXT-FETCH-001` | [src/app/\[lang\]/profile/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/profile/page.tsx#L1) | Unresolved nested view calls |
| 72 | `NEXT-FETCH-001` | [src/app/\[lang\]/reset-password/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/reset-password/page.tsx#L1) | Unresolved nested view calls |
| 73 | `NEXT-FETCH-001` | [src/app/\[lang\]/rules/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/rules/page.tsx#L1) | Unresolved nested view calls |
| 74 | `NEXT-FETCH-001` | [src/app/\[lang\]/settings/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/settings/page.tsx#L1) | Unresolved nested view calls |
| 75 | `NEXT-FETCH-001` | [src/app/\[lang\]/sign-in/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 76 | `NEXT-FETCH-001` | [src/app/\[lang\]/sign-up/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/sign-up/page.tsx#L1) | Unresolved nested view calls |
| 77 | `NEXT-FETCH-001` | [src/app/\[lang\]/terms/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/terms/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-FETCH-001` | [src/app/\[lang\]/time-attack/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/time-attack/page.tsx#L1) | - |
| 79 | `NEXT-FETCH-001` | [src/app/\[lang\]/verify-email/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/verify-email/page.tsx#L1) | Unresolved nested view calls |
| 80 | `NEXT-FILE-002` | [src/app/global-error.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/global-error.tsx#L1) | - |
| 81 | `NEXT-HANDLER-001` | [src/app/\[lang\]/manifest.webmanifest/route.ts:41](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/manifest.webmanifest/route.ts#L41) | Unresolved result flow for GET |
| 82 | `NEXT-HANDLER-001` | [src/app/ads.txt/route.ts:12](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/ads.txt/route.ts#L12) | Unresolved result for GET |
| 83 | `NEXT-HANDLER-001` | [src/app/icon-maskable/route.tsx:8](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/icon-maskable/route.tsx#L8) | Unresolved result for GET |
| 84 | `NEXT-HANDLER-001` | [src/app/llms.txt/route.ts:26](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/llms.txt/route.ts#L26) | Unresolved result flow for GET |
| 85 | `NEXT-HANDLER-001` | [src/app/sw.js/route.ts:12](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/sw.js/route.ts#L12) | Unresolved result flow for GET |
| 86 | `NEXT-ISR-001` | [src/app/\[lang\]/manifest.webmanifest/route.ts:41](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/manifest.webmanifest/route.ts#L41) | Unsupported invocation expression |
| 87 | `NEXT-ISR-001` | [src/app/ads.txt/route.ts:11](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/ads.txt/route.ts#L11) | - |
| 88 | `NEXT-ISR-001` | [src/app/icon-maskable/route.tsx:7](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/icon-maskable/route.tsx#L7) | - |
| 89 | `NEXT-ISR-001` | [src/app/llms.txt/route.ts:26](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/llms.txt/route.ts#L26) | Unresolved invocation target |
| 90 | `NEXT-ISR-001` | [src/app/sw.js/route.ts:12](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/sw.js/route.ts#L12) | Unsupported invocation expression |
| 91 | `NEXT-LAYOUT-001` | [src/app/\[lang\]/layout.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/layout.tsx#L1) | - |
| 92 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/next.config.ts#L1) | Unresolved configuration combination |
| 93 | `NEXT-META-001` | [src/app/\[lang\]/about/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/about/page.tsx#L1) | - |
| 94 | `NEXT-META-001` | [src/app/\[lang\]/badges/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/badges/page.tsx#L1) | - |
| 95 | `NEXT-META-001` | [src/app/\[lang\]/categories/\[slug\]/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/categories/%5Bslug%5D/page.tsx#L1) | - |
| 96 | `NEXT-META-001` | [src/app/\[lang\]/categories/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/categories/page.tsx#L1) | - |
| 97 | `NEXT-META-001` | [src/app/\[lang\]/contact/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/contact/page.tsx#L1) | - |
| 98 | `NEXT-META-001` | [src/app/\[lang\]/forgot-password/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/forgot-password/page.tsx#L1) | - |
| 99 | `NEXT-META-001` | [src/app/\[lang\]/layout.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/layout.tsx#L1) | - |
| 100 | `NEXT-META-001` | [src/app/\[lang\]/leaderboard/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/leaderboard/page.tsx#L1) | - |
| 101 | `NEXT-META-001` | [src/app/\[lang\]/marathon/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/marathon/page.tsx#L1) | - |
| 102 | `NEXT-META-001` | [src/app/\[lang\]/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/page.tsx#L1) | - |
| 103 | `NEXT-META-001` | [src/app/\[lang\]/play/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/play/page.tsx#L1) | - |
| 104 | `NEXT-META-001` | [src/app/\[lang\]/privacy/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/privacy/page.tsx#L1) | - |
| 105 | `NEXT-META-001` | [src/app/\[lang\]/profile/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/profile/page.tsx#L1) | - |
| 106 | `NEXT-META-001` | [src/app/\[lang\]/reset-password/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/reset-password/page.tsx#L1) | - |
| 107 | `NEXT-META-001` | [src/app/\[lang\]/rules/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/rules/page.tsx#L1) | - |
| 108 | `NEXT-META-001` | [src/app/\[lang\]/settings/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/settings/page.tsx#L1) | - |
| 109 | `NEXT-META-001` | [src/app/\[lang\]/sign-in/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/sign-in/page.tsx#L1) | - |
| 110 | `NEXT-META-001` | [src/app/\[lang\]/sign-up/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/sign-up/page.tsx#L1) | - |
| 111 | `NEXT-META-001` | [src/app/\[lang\]/terms/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/terms/page.tsx#L1) | - |
| 112 | `NEXT-META-001` | [src/app/\[lang\]/time-attack/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/time-attack/page.tsx#L1) | - |
| 113 | `NEXT-META-001` | [src/app/\[lang\]/verify-email/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/verify-email/page.tsx#L1) | - |
| 114 | `NEXT-PROXY-001` | [src/proxy.ts:49](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/proxy.ts#L49) | - |
| 115 | `NEXT-PROXY-002` | [src/proxy.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/proxy.ts#L1) | - |
| 116 | `NEXT-RENDER-001` | [src/app/\[lang\]/categories/\[slug\]/page.tsx:20](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/categories/%5Bslug%5D/page.tsx#L20) | - |
| 117 | `NEXT-RENDER-001` | [src/app/\[lang\]/layout.tsx:71](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/layout.tsx#L71) | Unresolved return for generateStaticParams |
| 118 | `NEXT-RSC-001` | [src/api/axiosInstance.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/api/axiosInstance.ts#L1) | - |
| 119 | `NEXT-RSC-001` | [src/api/leaderboards/endpoints.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/api/leaderboards/endpoints.ts#L1) | - |
| 120 | `NEXT-RSC-001` | [src/api/leaderboards/main.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/api/leaderboards/main.ts#L1) | - |
| 121 | `NEXT-RSC-001` | [src/api/leaderboards/processors.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/api/leaderboards/processors.ts#L1) | - |
| 122 | `NEXT-RSC-001` | [src/api/questions/endpoints.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/api/questions/endpoints.ts#L1) | - |
| 123 | `NEXT-RSC-001` | [src/api/questions/main.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/api/questions/main.ts#L1) | - |
| 124 | `NEXT-RSC-001` | [src/api/questions/processors.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/api/questions/processors.ts#L1) | - |
| 125 | `NEXT-RSC-001` | [src/api/unwrap.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/api/unwrap.ts#L1) | - |
| 126 | `NEXT-RSC-001` | [src/app/\[lang\]/about/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/about/page.tsx#L1) | Unresolved nested view calls |
| 127 | `NEXT-RSC-001` | [src/app/\[lang\]/badges/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/badges/page.tsx#L1) | Unresolved nested view calls |
| 128 | `NEXT-RSC-001` | [src/app/\[lang\]/categories/\[slug\]/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/categories/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 129 | `NEXT-RSC-001` | [src/app/\[lang\]/categories/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/categories/page.tsx#L1) | Unresolved nested view calls |
| 130 | `NEXT-RSC-001` | [src/app/\[lang\]/contact/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/contact/page.tsx#L1) | Unresolved nested view calls |
| 131 | `NEXT-RSC-001` | [src/app/\[lang\]/forgot-password/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/forgot-password/page.tsx#L1) | Unresolved nested view calls |
| 132 | `NEXT-RSC-001` | [src/app/\[lang\]/layout.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/layout.tsx#L1) | Unresolved nested view calls |
| 133 | `NEXT-RSC-001` | [src/app/\[lang\]/leaderboard/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/leaderboard/page.tsx#L1) | Unresolved nested view calls |
| 134 | `NEXT-RSC-001` | [src/app/\[lang\]/manifest.webmanifest/route.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/manifest.webmanifest/route.ts#L1) | - |
| 135 | `NEXT-RSC-001` | [src/app/\[lang\]/marathon/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/marathon/page.tsx#L1) | - |
| 136 | `NEXT-RSC-001` | [src/app/\[lang\]/not-found.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/not-found.tsx#L1) | - |
| 137 | `NEXT-RSC-001` | [src/app/\[lang\]/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/page.tsx#L1) | Unresolved nested view calls |
| 138 | `NEXT-RSC-001` | [src/app/\[lang\]/play/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/play/page.tsx#L1) | - |
| 139 | `NEXT-RSC-001` | [src/app/\[lang\]/privacy/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/privacy/page.tsx#L1) | Unresolved nested view calls |
| 140 | `NEXT-RSC-001` | [src/app/\[lang\]/profile/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/profile/page.tsx#L1) | Unresolved nested view calls |
| 141 | `NEXT-RSC-001` | [src/app/\[lang\]/reset-password/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/reset-password/page.tsx#L1) | Unresolved nested view calls |
| 142 | `NEXT-RSC-001` | [src/app/\[lang\]/rules/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/rules/page.tsx#L1) | Unresolved nested view calls |
| 143 | `NEXT-RSC-001` | [src/app/\[lang\]/settings/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/settings/page.tsx#L1) | Unresolved nested view calls |
| 144 | `NEXT-RSC-001` | [src/app/\[lang\]/sign-in/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 145 | `NEXT-RSC-001` | [src/app/\[lang\]/sign-up/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/sign-up/page.tsx#L1) | Unresolved nested view calls |
| 146 | `NEXT-RSC-001` | [src/app/\[lang\]/terms/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/terms/page.tsx#L1) | Unresolved nested view calls |
| 147 | `NEXT-RSC-001` | [src/app/\[lang\]/time-attack/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/time-attack/page.tsx#L1) | - |
| 148 | `NEXT-RSC-001` | [src/app/\[lang\]/verify-email/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/verify-email/page.tsx#L1) | Unresolved nested view calls |
| 149 | `NEXT-RSC-001` | [src/app/ads.txt/route.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/ads.txt/route.ts#L1) | - |
| 150 | `NEXT-RSC-001` | [src/app/apple-icon.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/apple-icon.tsx#L1) | - |
| 151 | `NEXT-RSC-001` | [src/app/icon-maskable/route.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/icon-maskable/route.tsx#L1) | - |
| 152 | `NEXT-RSC-001` | [src/app/icon.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/icon.tsx#L1) | - |
| 153 | `NEXT-RSC-001` | [src/app/llms.txt/route.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/llms.txt/route.ts#L1) | - |
| 154 | `NEXT-RSC-001` | [src/app/not-found.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/not-found.tsx#L1) | - |
| 155 | `NEXT-RSC-001` | [src/app/opengraph-image.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/opengraph-image.tsx#L1) | - |
| 156 | `NEXT-RSC-001` | [src/app/robots.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/robots.ts#L1) | - |
| 157 | `NEXT-RSC-001` | [src/app/sitemap.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/sitemap.ts#L1) | - |
| 158 | `NEXT-RSC-001` | [src/app/sw.js/route.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/sw.js/route.ts#L1) | - |
| 159 | `NEXT-RSC-001` | [src/components/App.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/App.tsx#L1) | - |
| 160 | `NEXT-RSC-001` | [src/components/badges/BadgeMedal.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/badges/BadgeMedal.tsx#L1) | - |
| 161 | `NEXT-RSC-001` | [src/components/brand/AppIcon.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/brand/AppIcon.tsx#L1) | - |
| 162 | `NEXT-RSC-001` | [src/components/brand/Emblem.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/brand/Emblem.tsx#L1) | - |
| 163 | `NEXT-RSC-001` | [src/components/brand/GoogleMark.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/brand/GoogleMark.tsx#L1) | - |
| 164 | `NEXT-RSC-001` | [src/components/brand/Logo.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/brand/Logo.tsx#L1) | - |
| 165 | `NEXT-RSC-001` | [src/components/categories/SampleQuestionCard.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/categories/SampleQuestionCard.tsx#L1) | - |
| 166 | `NEXT-RSC-001` | [src/components/game/PrizeLadder.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/game/PrizeLadder.tsx#L1) | - |
| 167 | `NEXT-RSC-001` | [src/components/layout/Footer.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/layout/Footer.tsx#L1) | - |
| 168 | `NEXT-RSC-001` | [src/components/layout/Header.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/layout/Header.tsx#L1) | - |
| 169 | `NEXT-RSC-001` | [src/components/layout/PreferredSourceBadge.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/layout/PreferredSourceBadge.tsx#L1) | - |
| 170 | `NEXT-RSC-001` | [src/components/layout/StudioBackdrop.tsx:6](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/layout/StudioBackdrop.tsx#L6) | - |
| 171 | `NEXT-RSC-001` | [src/components/marketing/CategoryGrid.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/marketing/CategoryGrid.tsx#L1) | - |
| 172 | `NEXT-RSC-001` | [src/components/marketing/FaqSection.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/marketing/FaqSection.tsx#L1) | - |
| 173 | `NEXT-RSC-001` | [src/components/marketing/HowToPlay.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/marketing/HowToPlay.tsx#L1) | - |
| 174 | `NEXT-RSC-001` | [src/components/marketing/LanguageGrid.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/marketing/LanguageGrid.tsx#L1) | - |
| 175 | `NEXT-RSC-001` | [src/components/marketing/LeaderboardTeaser.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/marketing/LeaderboardTeaser.tsx#L1) | - |
| 176 | `NEXT-RSC-001` | [src/components/marketing/LifelineShowcase.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/marketing/LifelineShowcase.tsx#L1) | - |
| 177 | `NEXT-RSC-001` | [src/components/marketing/ModeCards.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/marketing/ModeCards.tsx#L1) | - |
| 178 | `NEXT-RSC-001` | [src/components/marketing/ModePage.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/marketing/ModePage.tsx#L1) | - |
| 179 | `NEXT-RSC-001` | [src/components/marketing/StudioPreview.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/marketing/StudioPreview.tsx#L1) | - |
| 180 | `NEXT-RSC-001` | [src/components/seo/JsonLd.tsx:2](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/seo/JsonLd.tsx#L2) | - |
| 181 | `NEXT-RSC-001` | [src/components/ui/bare/AppLink.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/ui/bare/AppLink.tsx#L1) | - |
| 182 | `NEXT-RSC-001` | [src/components/ui/bare/Avatar.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/ui/bare/Avatar.tsx#L1) | - |
| 183 | `NEXT-RSC-001` | [src/components/ui/bare/Lozenge.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/ui/bare/Lozenge.tsx#L1) | - |
| 184 | `NEXT-RSC-001` | [src/components/ui/bare/buttonClassName.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/ui/bare/buttonClassName.ts#L1) | - |
| 185 | `NEXT-RSC-001` | [src/components/ui/layout/Card.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/ui/layout/Card.tsx#L1) | - |
| 186 | `NEXT-RSC-001` | [src/components/ui/layout/PageHeader.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/ui/layout/PageHeader.tsx#L1) | - |
| 187 | `NEXT-RSC-001` | [src/components/ui/layout/Prose.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/ui/layout/Prose.tsx#L1) | - |
| 188 | `NEXT-RSC-001` | [src/components/ui/layout/Section.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/components/ui/layout/Section.tsx#L1) | - |
| 189 | `NEXT-RSC-001` | [src/constants/ads.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/constants/ads.ts#L1) | - |
| 190 | `NEXT-RSC-001` | [src/constants/analytics.ts:5](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/constants/analytics.ts#L5) | - |
| 191 | `NEXT-RSC-001` | [src/constants/app.ts:5](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/constants/app.ts#L5) | - |
| 192 | `NEXT-RSC-001` | [src/constants/consent.ts:6](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/constants/consent.ts#L6) | - |
| 193 | `NEXT-RSC-001` | [src/constants/game.ts:12](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/constants/game.ts#L12) | - |
| 194 | `NEXT-RSC-001` | [src/constants/legal.ts:2](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/constants/legal.ts#L2) | - |
| 195 | `NEXT-RSC-001` | [src/constants/navigation.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/constants/navigation.ts#L1) | - |
| 196 | `NEXT-RSC-001` | [src/constants/network.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/constants/network.ts#L1) | - |
| 197 | `NEXT-RSC-001` | [src/constants/routes.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/constants/routes.ts#L1) | - |
| 198 | `NEXT-RSC-001` | [src/helpers/analytics.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/helpers/analytics.ts#L1) | - |
| 199 | `NEXT-RSC-001` | [src/helpers/audio/sounds.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/helpers/audio/sounds.ts#L1) | - |
| 200 | `NEXT-RSC-001` | [src/helpers/brand.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/helpers/brand.ts#L1) | - |
| 201 | `NEXT-RSC-001` | [src/helpers/cn.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/helpers/cn.ts#L1) | - |
| 202 | `NEXT-RSC-001` | [src/helpers/consent.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/helpers/consent.ts#L1) | - |
| 203 | `NEXT-RSC-001` | [src/helpers/money.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/helpers/money.ts#L1) | - |
| 204 | `NEXT-RSC-001` | [src/helpers/network.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/helpers/network.ts#L1) | - |
| 205 | `NEXT-RSC-001` | [src/helpers/pwa.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/helpers/pwa.ts#L1) | - |
| 206 | `NEXT-RSC-001` | [src/helpers/serverData.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/helpers/serverData.ts#L1) | - |
| 207 | `NEXT-RSC-001` | [src/helpers/url.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/helpers/url.ts#L1) | - |
| 208 | `NEXT-RSC-001` | [src/i18n/antdLocale.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/i18n/antdLocale.ts#L1) | - |
| 209 | `NEXT-RSC-001` | [src/i18n/config.ts:14](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/i18n/config.ts#L14) | - |
| 210 | `NEXT-RSC-001` | [src/i18n/languageNames.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/i18n/languageNames.ts#L1) | - |
| 211 | `NEXT-RSC-001` | [src/i18n/matchAcceptLanguage.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/i18n/matchAcceptLanguage.ts#L1) | - |
| 212 | `NEXT-RSC-001` | [src/i18n/metadata.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/i18n/metadata.ts#L1) | - |
| 213 | `NEXT-RSC-001` | [src/i18n/navigation.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/i18n/navigation.ts#L1) | - |
| 214 | `NEXT-RSC-001` | [src/i18n/numberFormats.ts:2](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/i18n/numberFormats.ts#L2) | - |
| 215 | `NEXT-RSC-001` | [src/i18n/pathname.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/i18n/pathname.ts#L1) | - |
| 216 | `NEXT-RSC-001` | [src/i18n/routing.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/i18n/routing.ts#L1) | - |
| 217 | `NEXT-RSC-001` | [src/linkedDataSchema/index.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/linkedDataSchema/index.ts#L1) | - |
| 218 | `NEXT-RSC-001` | [src/proxy.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/proxy.ts#L1) | - |
| 219 | `NEXT-RSC-001` | [src/styles/fonts.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/styles/fonts.ts#L1) | - |
| 220 | `NEXT-RSC-001` | [src/styles/tokens.ts:16](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/styles/tokens.ts#L16) | - |
| 221 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/about/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/about/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 222 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/badges/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/badges/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 223 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/categories/\[slug\]/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/categories/%5Bslug%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 224 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/categories/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/categories/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 225 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/contact/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/contact/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 226 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/forgot-password/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/forgot-password/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 227 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/layout.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 228 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/leaderboard/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/leaderboard/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 229 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/manifest.webmanifest/route.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/manifest.webmanifest/route.ts#L1) | Unresolved configuration field cacheComponents |
| 230 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/marathon/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/marathon/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 231 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 232 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/play/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/play/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 233 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/privacy/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/privacy/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 234 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/profile/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/profile/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 235 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/reset-password/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/reset-password/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 236 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/rules/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/rules/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 237 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/settings/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/settings/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 238 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/sign-in/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/sign-in/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 239 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/sign-up/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/sign-up/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 240 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/terms/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/terms/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 241 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/time-attack/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/time-attack/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 242 | `NEXT-RUNTIME-002` | [src/app/\[lang\]/verify-email/page.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/%5Blang%5D/verify-email/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 243 | `NEXT-RUNTIME-002` | [src/app/ads.txt/route.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/ads.txt/route.ts#L1) | Unresolved configuration field cacheComponents |
| 244 | `NEXT-RUNTIME-002` | [src/app/icon-maskable/route.tsx:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/icon-maskable/route.tsx#L1) | Unresolved configuration field cacheComponents |
| 245 | `NEXT-RUNTIME-002` | [src/app/llms.txt/route.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/llms.txt/route.ts#L1) | Unresolved configuration field cacheComponents |
| 246 | `NEXT-RUNTIME-002` | [src/app/sw.js/route.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/src/app/sw.js/route.ts#L1) | Unresolved configuration field cacheComponents |
| 247 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/next.config.ts#L1) | Unresolved configuration field target |
| 248 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire/blob/07dfb41422ae4d0f4b78fe727446c4f9290052fe/next.config.ts#L1) | Unresolved configuration field transpilePackages |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 1 | 220 | 1,091 |
| `supertest` | 7.3.1 | 0 | 351 | 0 | 0 |
| `react` | 19.3.1 | 0 | 84 | 0 | 0 |
| `express` | 5.3.0 | 0 | 34 | 20 | 2 |
| `axios` | 1.20.0 | 0 | 32 | 0 | 1 |
| `jsonwebtoken` | 9.0.3 | 0 | 16 | 6 | 10 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 21 |
| `zustand` | 5.0.16 | 0 | 19 | 0 | 0 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 14 |
| `multer` | 2.5.0 | 0 | 7 | 1 | 0 |
| `passport` | 0.7.0 | 0 | 8 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 1 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **553** | **248** | **1,139** |

<details>
<summary>Results by rule (95 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 30 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 9 | 10 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 22 | 10 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 1 | 510 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 25 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 511 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 42 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 21 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 21 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 2 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 103 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 26 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 20 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 2 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 1 | 0 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 2 | 0 | 0 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 2 | 0 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 33 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 37 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 70 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 210 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 70 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 15 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 9 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `cookie-parser`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ant-design/nextjs-registry`, `@google/genai`, `@next/eslint-plugin-next`, `@node-rs/argon2`, `@playwright/test`, `@sentry/nextjs`, `@tailwindcss/postcss`, `@types/canvas-confetti`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/passport`, `@types/passport-google-oauth20`, `@types/passport-oauth2`, `@types/react`, `@types/react-dom`, `@types/supertest`, `antd`, `antd-img-crop`, `canvas-confetti`, `clsx`, `concurrently`, `dotenv`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-security`, `eslint-plugin-simple-import-sort`, `globals`, `husky`, `idb`, `immer`, `lint-staged`, `lucide-react`, `motion`, `next-intl`, `passport-google-oauth20`, `prettier`, `prisma`, `schema-dts`, `sharp`, `tailwind-merge`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/NavasardianMichael/who-wants-to-be-a-millionaire.git
cd who-wants-to-be-a-millionaire
git checkout 07dfb41422ae4d0f4b78fe727446c4f9290052fe
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
