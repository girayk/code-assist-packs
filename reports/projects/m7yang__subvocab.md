# m7yang/subvocab

The scan reported no problems. 216 of the 1,316 checks stayed open.

| | |
|---|---|
| Project | [m7yang/subvocab](https://github.com/m7yang/subvocab), "description" |
| Commit | [`667c5fa`](https://github.com/m7yang/subvocab/tree/667c5fa45d485ea297f05f0b62c330139f8b7cb9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 213 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,316 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 173 | The code follows the rule |
| Open | 216 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 927 | The rule does not concern this place or the installed version |
| **Total** | **1,316** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [m7yang__subvocab.csv](m7yang__subvocab.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 115 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 42 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 34 | For example, a function builds the configuration. |
| The rendered output cannot be read | 13 | It comes from other components or from a condition. |
| The code may not run | 6 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 3 | Another function builds it. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **216** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([apps/ui/next.config.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/next.config.ts#L1))
- No verified release binding for vite (missing lock evidence for vite)

<details>
<summary>All 216 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [apps/backend/app.ts:64](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/backend/app.ts#L64) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [apps/backend/app.ts:66](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/backend/app.ts#L66) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-016` | [apps/backend/app.ts:64](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/backend/app.ts#L64) | Cannot verify fastify#default bodyLimit |
| 4 | `FASTIFY-016` | [apps/backend/app.ts:66](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/backend/app.ts#L66) | Cannot verify fastify#default bodyLimit |
| 5 | `FASTIFY-021` | [apps/backend/app.ts:64](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/backend/app.ts#L64) | Cannot verify fastify#default schema.body |
| 6 | `FASTIFY-021` | [apps/backend/app.ts:66](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/backend/app.ts#L66) | Cannot verify fastify#default schema.body |
| 7 | `NEXT-ACTION-001` | [apps/ui/app/\[locale\]/\_components/devtools-styles.tsx:5](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/_components/devtools-styles.tsx#L5) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [apps/ui/locales/en.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/locales/en.ts#L1) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [apps/ui/locales/zh.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/locales/zh.ts#L1) | Conditional module reachability |
| 10 | `NEXT-APP-001` | [apps/ui/app/\[locale\]/(auth)/login/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/login/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [apps/ui/app/\[locale\]/(auth)/register/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/register/page.tsx#L1) | - |
| 12 | `NEXT-APP-001` | [apps/ui/app/\[locale\]/(auth)/reset-password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/reset-password/page.tsx#L1) | - |
| 13 | `NEXT-APP-001` | [apps/ui/app/\[locale\]/(auth)/update-password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/update-password/page.tsx#L1) | - |
| 14 | `NEXT-APP-001` | [apps/ui/app/\[locale\]/(auth)/user/password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/password/page.tsx#L1) | - |
| 15 | `NEXT-APP-001` | [apps/ui/app/\[locale\]/(auth)/user/profile/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/profile/page.tsx#L1) | - |
| 16 | `NEXT-APP-001` | [apps/ui/app/\[locale\]/(vocabulary)/(index)/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/%28index%29/page.tsx#L1) | - |
| 17 | `NEXT-APP-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/chart/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/chart/page.tsx#L1) | - |
| 18 | `NEXT-APP-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/vocabulary/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/vocabulary/page.tsx#L1) | - |
| 19 | `NEXT-APP-001` | [apps/ui/app/\[locale\]/\[...not-found\]/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%5B...not-found%5D/page.tsx#L1) | - |
| 20 | `NEXT-APP-001` | [apps/ui/app/\[locale\]/about/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/about/page.tsx#L1) | - |
| 21 | `NEXT-APP-001` | [apps/ui/app/\[locale\]/subtitles/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L1) | - |
| 22 | `NEXT-APP-001` | [apps/ui/app/api/categories/route.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/categories/route.ts#L1) | - |
| 23 | `NEXT-APP-001` | [apps/ui/app/api/trpc/\[trpc\]/route.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/trpc/%5Btrpc%5D/route.ts#L1) | - |
| 24 | `NEXT-CACHE-001` | [apps/ui/app/\[locale\]/\_components/devtools-styles.tsx:5](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/_components/devtools-styles.tsx#L5) | Conditional module reachability |
| 25 | `NEXT-CACHE-001` | [apps/ui/locales/en.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/locales/en.ts#L1) | Conditional module reachability |
| 26 | `NEXT-CACHE-001` | [apps/ui/locales/zh.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/locales/zh.ts#L1) | Conditional module reachability |
| 27 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(auth)/login/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/login/page.tsx#L1) | - |
| 28 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(auth)/login/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/login/page.tsx#L1) | - |
| 29 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(auth)/register/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/register/page.tsx#L1) | - |
| 30 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(auth)/register/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/register/page.tsx#L1) | - |
| 31 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(auth)/reset-password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/reset-password/page.tsx#L1) | - |
| 32 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(auth)/reset-password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/reset-password/page.tsx#L1) | - |
| 33 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(auth)/update-password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/update-password/page.tsx#L1) | - |
| 34 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(auth)/update-password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/update-password/page.tsx#L1) | - |
| 35 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(auth)/user/password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/password/page.tsx#L1) | - |
| 36 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(auth)/user/password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/password/page.tsx#L1) | - |
| 37 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(auth)/user/profile/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/profile/page.tsx#L1) | - |
| 38 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(auth)/user/profile/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/profile/page.tsx#L1) | - |
| 39 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(vocabulary)/(index)/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/%28index%29/page.tsx#L1) | - |
| 40 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(vocabulary)/(index)/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/%28index%29/page.tsx#L1) | - |
| 41 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/chart/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/chart/page.tsx#L1) | - |
| 42 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/chart/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/chart/page.tsx#L1) | - |
| 43 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/vocabulary/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/vocabulary/page.tsx#L1) | - |
| 44 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/vocabulary/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/vocabulary/page.tsx#L1) | - |
| 45 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/subtitles/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L1) | - |
| 46 | `NEXT-CLIENT-001` | [apps/ui/app/\[locale\]/subtitles/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L1) | - |
| 47 | `NEXT-CONFIG-001` | [apps/ui/next.config.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 48 | `NEXT-CONFIG-002` | [apps/ui/next.config.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/next.config.ts#L1) | Unresolved configuration field distDir |
| 49 | `NEXT-CONFIG-003` | [apps/ui/next.config.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/next.config.ts#L1) | Unresolved configuration field basePath |
| 50 | `NEXT-EXPORT-001` | [apps/ui/next.config.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/next.config.ts#L1) | Unresolved configuration combination |
| 51 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/(auth)/login/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/login/layout.tsx#L1) | - |
| 52 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/(auth)/register/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/register/layout.tsx#L1) | - |
| 53 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/(auth)/reset-password/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/reset-password/layout.tsx#L1) | - |
| 54 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/(auth)/update-password/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/update-password/layout.tsx#L1) | - |
| 55 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/(auth)/user/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/layout.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/(vocabulary)/(index)/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/%28index%29/layout.tsx#L1) | - |
| 57 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/(vocabulary)/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/layout.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/chart/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/chart/layout.tsx#L1) | - |
| 59 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/layout.tsx#L1) | - |
| 60 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/vocabulary/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/vocabulary/layout.tsx#L1) | - |
| 61 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/\[...not-found\]/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%5B...not-found%5D/page.tsx#L1) | - |
| 62 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/about/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/about/page.tsx#L1) | - |
| 63 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/layout.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-FETCH-001` | [apps/ui/app/\[locale\]/subtitles/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/layout.tsx#L1) | - |
| 65 | `NEXT-HANDLER-001` | [apps/ui/app/api/categories/route.ts:8](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/categories/route.ts#L8) | Unresolved result flow for POST |
| 66 | `NEXT-HANDLER-001` | [apps/ui/app/api/trpc/\[trpc\]/route.ts:7](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/trpc/%5Btrpc%5D/route.ts#L7) | Unresolved result for GET |
| 67 | `NEXT-HANDLER-001` | [apps/ui/app/api/trpc/\[trpc\]/route.ts:7](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/trpc/%5Btrpc%5D/route.ts#L7) | Unresolved result for POST |
| 68 | `NEXT-INSTRUMENT-001` | [apps/ui/instrumentation.ts:3](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/instrumentation.ts#L3) | Unresolved configuration field output |
| 69 | `NEXT-ISR-001` | [apps/ui/app/api/categories/route.ts:8](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/categories/route.ts#L8) | Unsupported invocation expression |
| 70 | `NEXT-ISR-001` | [apps/ui/app/api/trpc/\[trpc\]/route.ts:13](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/trpc/%5Btrpc%5D/route.ts#L13) | - |
| 71 | `NEXT-ISR-001` | [apps/ui/app/api/trpc/\[trpc\]/route.ts:13](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/trpc/%5Btrpc%5D/route.ts#L13) | - |
| 72 | `NEXT-LAYOUT-001` | [apps/ui/app/\[locale\]/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/layout.tsx#L1) | Opaque document markup |
| 73 | `NEXT-LINK-001` | [apps/ui/components/nav-main.tsx:37](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/components/nav-main.tsx#L37) | Cannot verify next/link#default href, as |
| 74 | `NEXT-LINK-001` | [apps/ui/components/nav-secondary.tsx:43](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/components/nav-secondary.tsx#L43) | Cannot verify next/link#default href, as |
| 75 | `NEXT-LINK-001` | [apps/ui/components/side-nav.tsx:25](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/components/side-nav.tsx#L25) | Cannot verify next/link#default href, as |
| 76 | `NEXT-LINK-001` | [apps/ui/components/top-bar.tsx:36](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/components/top-bar.tsx#L36) | Cannot verify next/link#default href, as |
| 77 | `NEXT-LINK-001` | [apps/ui/components/top-bar.tsx:51](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/components/top-bar.tsx#L51) | Cannot verify next/link#default href, as |
| 78 | `NEXT-LOCALE-001` | [apps/ui/next.config.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/next.config.ts#L1) | Unresolved configuration combination |
| 79 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(auth)/login/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/login/layout.tsx#L1) | - |
| 80 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(auth)/login/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/login/page.tsx#L1) | - |
| 81 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(auth)/register/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/register/layout.tsx#L1) | - |
| 82 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(auth)/register/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/register/page.tsx#L1) | - |
| 83 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(auth)/reset-password/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/reset-password/layout.tsx#L1) | - |
| 84 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(auth)/reset-password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/reset-password/page.tsx#L1) | - |
| 85 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(auth)/update-password/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/update-password/layout.tsx#L1) | - |
| 86 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(auth)/update-password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/update-password/page.tsx#L1) | - |
| 87 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(auth)/user/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/layout.tsx#L1) | - |
| 88 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(auth)/user/password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/password/page.tsx#L1) | - |
| 89 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(auth)/user/profile/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/profile/page.tsx#L1) | - |
| 90 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(vocabulary)/(index)/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/%28index%29/layout.tsx#L1) | - |
| 91 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(vocabulary)/(index)/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/%28index%29/page.tsx#L1) | - |
| 92 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(vocabulary)/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/layout.tsx#L1) | - |
| 93 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/chart/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/chart/layout.tsx#L1) | - |
| 94 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/chart/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/chart/page.tsx#L1) | - |
| 95 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/layout.tsx#L1) | - |
| 96 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/vocabulary/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/vocabulary/layout.tsx#L1) | - |
| 97 | `NEXT-META-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/vocabulary/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/vocabulary/page.tsx#L1) | - |
| 98 | `NEXT-META-001` | [apps/ui/app/\[locale\]/\[...not-found\]/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%5B...not-found%5D/page.tsx#L1) | - |
| 99 | `NEXT-META-001` | [apps/ui/app/\[locale\]/about/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/about/page.tsx#L1) | - |
| 100 | `NEXT-META-001` | [apps/ui/app/\[locale\]/layout.tsx:25](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/layout.tsx#L25) | - |
| 101 | `NEXT-META-001` | [apps/ui/app/\[locale\]/subtitles/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/layout.tsx#L1) | - |
| 102 | `NEXT-META-001` | [apps/ui/app/\[locale\]/subtitles/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L1) | - |
| 103 | `NEXT-PROXY-001` | [apps/ui/proxy.ts:13](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/proxy.ts#L13) | - |
| 104 | `NEXT-PROXY-002` | [apps/ui/proxy.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/proxy.ts#L1) | - |
| 105 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(auth)/login/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/login/layout.tsx#L1) | - |
| 106 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(auth)/register/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/register/layout.tsx#L1) | - |
| 107 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(auth)/reset-password/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/reset-password/layout.tsx#L1) | - |
| 108 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(auth)/update-password/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/update-password/layout.tsx#L1) | - |
| 109 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(auth)/user/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/layout.tsx#L1) | Unresolved nested view calls |
| 110 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(vocabulary)/(index)/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/%28index%29/layout.tsx#L1) | - |
| 111 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(vocabulary)/\_api.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/_api.ts#L1) | - |
| 112 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(vocabulary)/\_atoms.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/_atoms.ts#L1) | - |
| 113 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(vocabulary)/\_lib/LexiconTrie.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/_lib/LexiconTrie.ts#L1) | - |
| 114 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(vocabulary)/\_lib/vocab.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/_lib/vocab.ts#L1) | - |
| 115 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(vocabulary)/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/layout.tsx#L1) | Unresolved nested view calls |
| 116 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/chart/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/chart/layout.tsx#L1) | - |
| 117 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/layout.tsx#L1) | - |
| 118 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/vocabulary/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/vocabulary/layout.tsx#L1) | - |
| 119 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/\[...not-found\]/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%5B...not-found%5D/page.tsx#L1) | - |
| 120 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/about/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/about/page.tsx#L1) | - |
| 121 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/layout.tsx#L1) | Unresolved nested view calls |
| 122 | `NEXT-RSC-001` | [apps/ui/app/\[locale\]/subtitles/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/layout.tsx#L1) | - |
| 123 | `NEXT-RSC-001` | [apps/ui/app/api/categories/route.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/categories/route.ts#L1) | - |
| 124 | `NEXT-RSC-001` | [apps/ui/app/api/categories/schema.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/categories/schema.ts#L1) | - |
| 125 | `NEXT-RSC-001` | [apps/ui/app/api/trpc/\[trpc\]/route.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/trpc/%5Btrpc%5D/route.ts#L1) | - |
| 126 | `NEXT-RSC-001` | [apps/ui/atoms/auth.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/atoms/auth.ts#L1) | - |
| 127 | `NEXT-RSC-001` | [apps/ui/components/content-root.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/components/content-root.tsx#L1) | - |
| 128 | `NEXT-RSC-001` | [apps/ui/components/ui/card.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/components/ui/card.tsx#L1) | - |
| 129 | `NEXT-RSC-001` | [apps/ui/components/ui/slot.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/components/ui/slot.tsx#L1) | - |
| 130 | `NEXT-RSC-001` | [apps/ui/components/ui/sonner.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/components/ui/sonner.tsx#L1) | - |
| 131 | `NEXT-RSC-001` | [apps/ui/constants/theme.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/constants/theme.ts#L1) | - |
| 132 | `NEXT-RSC-001` | [apps/ui/drizzle/schema.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/drizzle/schema.ts#L1) | - |
| 133 | `NEXT-RSC-001` | [apps/ui/env.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/env.ts#L1) | - |
| 134 | `NEXT-RSC-001` | [apps/ui/instrumentation.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/instrumentation.ts#L1) | - |
| 135 | `NEXT-RSC-001` | [apps/ui/lib/db.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/lib/db.ts#L1) | - |
| 136 | `NEXT-RSC-001` | [apps/ui/lib/supabase/client.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/lib/supabase/client.ts#L1) | - |
| 137 | `NEXT-RSC-001` | [apps/ui/lib/supabase/middleware.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/lib/supabase/middleware.ts#L1) | - |
| 138 | `NEXT-RSC-001` | [apps/ui/lib/supabase/server.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/lib/supabase/server.ts#L1) | - |
| 139 | `NEXT-RSC-001` | [apps/ui/lib/utils.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/lib/utils.ts#L1) | - |
| 140 | `NEXT-RSC-001` | [apps/ui/proxy.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/proxy.ts#L1) | - |
| 141 | `NEXT-RSC-001` | [apps/ui/sentry.edge.config.ts:6](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/sentry.edge.config.ts#L6) | - |
| 142 | `NEXT-RSC-001` | [apps/ui/sentry.server.config.ts:5](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/sentry.server.config.ts#L5) | - |
| 143 | `NEXT-RSC-001` | [apps/ui/trpc/init.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/trpc/init.ts#L1) | - |
| 144 | `NEXT-RSC-001` | [apps/ui/trpc/query-client.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/trpc/query-client.ts#L1) | - |
| 145 | `NEXT-RSC-001` | [apps/ui/trpc/routers/\_app.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/trpc/routers/_app.ts#L1) | - |
| 146 | `NEXT-RSC-001` | [apps/ui/trpc/routers/auth.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/trpc/routers/auth.ts#L1) | - |
| 147 | `NEXT-RSC-001` | [apps/ui/trpc/server.HydrateClient.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/trpc/server.HydrateClient.tsx#L1) | - |
| 148 | `NEXT-RSC-001` | [apps/ui/trpc/server.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/trpc/server.tsx#L1) | - |
| 149 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(auth)/login/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/login/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 150 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(auth)/login/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/login/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 151 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(auth)/register/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/register/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 152 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(auth)/register/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/register/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 153 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(auth)/reset-password/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/reset-password/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 154 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(auth)/reset-password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/reset-password/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 155 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(auth)/update-password/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/update-password/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 156 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(auth)/update-password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/update-password/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 157 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(auth)/user/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 158 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(auth)/user/password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/password/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 159 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(auth)/user/profile/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/profile/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 160 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(vocabulary)/(index)/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/%28index%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 161 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(vocabulary)/(index)/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/%28index%29/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 162 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(vocabulary)/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 163 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(vocabulary)/mine/chart/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/chart/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 164 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(vocabulary)/mine/chart/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/chart/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 165 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(vocabulary)/mine/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 166 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(vocabulary)/mine/vocabulary/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/vocabulary/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 167 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/(vocabulary)/mine/vocabulary/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/vocabulary/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 168 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/\[...not-found\]/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%5B...not-found%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 169 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/about/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/about/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 170 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 171 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/subtitles/layout.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 172 | `NEXT-RUNTIME-002` | [apps/ui/app/\[locale\]/subtitles/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 173 | `NEXT-RUNTIME-002` | [apps/ui/app/api/categories/route.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/categories/route.ts#L1) | Unresolved configuration field cacheComponents |
| 174 | `NEXT-RUNTIME-002` | [apps/ui/app/api/trpc/\[trpc\]/route.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/api/trpc/%5Btrpc%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 175 | `NEXT-SCRIPT-001` | [apps/ui/app/\[locale\]/(auth)/login/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/login/page.tsx#L1) | Unsupported view flow |
| 176 | `NEXT-SCRIPT-001` | [apps/ui/app/\[locale\]/(auth)/register/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/register/page.tsx#L1) | Unsupported view flow |
| 177 | `NEXT-SCRIPT-001` | [apps/ui/app/\[locale\]/(auth)/reset-password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/reset-password/page.tsx#L1) | Unsupported view flow |
| 178 | `NEXT-SCRIPT-001` | [apps/ui/app/\[locale\]/(auth)/update-password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/update-password/page.tsx#L1) | Unsupported view flow |
| 179 | `NEXT-SCRIPT-001` | [apps/ui/app/\[locale\]/(auth)/user/password/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/password/page.tsx#L1) | Unsupported view flow |
| 180 | `NEXT-SCRIPT-001` | [apps/ui/app/\[locale\]/(auth)/user/profile/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/user/profile/page.tsx#L1) | Unsupported view flow |
| 181 | `NEXT-SCRIPT-001` | [apps/ui/app/\[locale\]/(vocabulary)/mine/chart/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/mine/chart/page.tsx#L1) | Unsupported view flow |
| 182 | `NEXT-SCRIPT-001` | [apps/ui/app/\[locale\]/\[...not-found\]/page.tsx:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%5B...not-found%5D/page.tsx#L1) | - |
| 183 | `NEXT-TARGET-001` | [apps/ui/next.config.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/next.config.ts#L1) | Unresolved configuration field target |
| 184 | `NEXT-WORKSPACE-001` | [apps/ui/next.config.ts:1](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 185 | `REACT-006` | [apps/ui/app/\[locale\]/(vocabulary)/layout.tsx:14](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28vocabulary%29/layout.tsx#L14) | A condition decides whether react#use runs |
| 186 | `RHF-001` | [apps/ui/components/ui/form.tsx:36](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/components/ui/form.tsx#L36) | Cannot verify react-hook-form#Controller render |
| 187 | `RHF-010` | [apps/ui/components/ui/form.tsx:36](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/components/ui/form.tsx#L36) | Cannot verify react-hook-form#Controller name |
| 188 | `TQ-QUERY-001` | [apps/ui/app/\[locale\]/(auth)/login/\_api.ts:27](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/login/_api.ts#L27) | Unresolved argument of @tanstack/react-query#useMutation |
| 189 | `TQ-QUERY-001` | [apps/ui/app/\[locale\]/subtitles/\_components/tv.tsx:494](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/_components/tv.tsx#L494) | Unresolved argument of @tanstack/react-query#useQuery |
| 190 | `TQ-QUERY-001` | [apps/ui/app/\[locale\]/subtitles/page.tsx:398](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L398) | Unresolved argument of @tanstack/react-query#useQuery |
| 191 | `TQ-QUERY-001` | [apps/ui/app/\[locale\]/subtitles/page.tsx:413](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L413) | Unresolved argument of @tanstack/react-query#useQuery |
| 192 | `TQ-QUERY-002` | [apps/ui/trpc/client.tsx:56](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/trpc/client.tsx#L56) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 193 | `TQ-QUERY-006` | [apps/ui/app/\[locale\]/subtitles/\_components/tv.tsx:494](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/_components/tv.tsx#L494) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 194 | `TQ-QUERY-006` | [apps/ui/app/\[locale\]/subtitles/page.tsx:398](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L398) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 195 | `TQ-QUERY-006` | [apps/ui/app/\[locale\]/subtitles/page.tsx:413](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L413) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 196 | `TQ-QUERY-007` | [apps/ui/app/\[locale\]/subtitles/\_components/tv.tsx:513](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/_components/tv.tsx#L513) | Cannot verify @tanstack/react-query#useQueries queries |
| 197 | `TQ-QUERY-007` | [apps/ui/app/\[locale\]/subtitles/\_components/tv.tsx:539](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/_components/tv.tsx#L539) | Cannot verify @tanstack/react-query#useQueries queries |
| 198 | `TQ-QUERY-012` | [apps/ui/app/\[locale\]/subtitles/\_components/tv.tsx:494](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/_components/tv.tsx#L494) | Cannot verify @tanstack/react-query#useQuery enabled |
| 199 | `TQ-QUERY-012` | [apps/ui/app/\[locale\]/subtitles/page.tsx:398](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L398) | Cannot verify @tanstack/react-query#useQuery enabled |
| 200 | `TQ-QUERY-012` | [apps/ui/app/\[locale\]/subtitles/page.tsx:413](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L413) | Cannot verify @tanstack/react-query#useQuery enabled |
| 201 | `TQ-QUERY-014` | [apps/ui/app/\[locale\]/subtitles/\_components/tv.tsx:494](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/_components/tv.tsx#L494) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 202 | `TQ-QUERY-014` | [apps/ui/app/\[locale\]/subtitles/page.tsx:398](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L398) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 203 | `TQ-QUERY-014` | [apps/ui/app/\[locale\]/subtitles/page.tsx:413](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L413) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 204 | `TQ-QUERY-015` | [apps/ui/app/\[locale\]/(auth)/login/\_api.ts:27](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/%28auth%29/login/_api.ts#L27) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 205 | `TQ-QUERY-015` | [apps/ui/app/\[locale\]/subtitles/\_components/tv.tsx:494](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/_components/tv.tsx#L494) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 206 | `TQ-QUERY-015` | [apps/ui/app/\[locale\]/subtitles/page.tsx:398](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L398) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 207 | `TQ-QUERY-015` | [apps/ui/app/\[locale\]/subtitles/page.tsx:413](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L413) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 208 | `TQ-QUERY-016` | [apps/ui/app/\[locale\]/subtitles/\_components/tv.tsx:494](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/_components/tv.tsx#L494) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 209 | `TQ-QUERY-016` | [apps/ui/app/\[locale\]/subtitles/page.tsx:398](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L398) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 210 | `TQ-QUERY-016` | [apps/ui/app/\[locale\]/subtitles/page.tsx:413](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L413) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 211 | `TQ-QUERY-017` | [apps/ui/app/\[locale\]/subtitles/\_components/tv.tsx:494](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/_components/tv.tsx#L494) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 212 | `TQ-QUERY-017` | [apps/ui/app/\[locale\]/subtitles/page.tsx:398](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L398) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 213 | `TQ-QUERY-017` | [apps/ui/app/\[locale\]/subtitles/page.tsx:413](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L413) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 214 | `TQ-QUERY-019` | [apps/ui/app/\[locale\]/subtitles/\_components/tv.tsx:494](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/_components/tv.tsx#L494) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 215 | `TQ-QUERY-019` | [apps/ui/app/\[locale\]/subtitles/page.tsx:398](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L398) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 216 | `TQ-QUERY-019` | [apps/ui/app/\[locale\]/subtitles/page.tsx:413](https://github.com/m7yang/subvocab/blob/667c5fa45d485ea297f05f0b62c330139f8b7cb9/apps/ui/app/%5Blocale%5D/subtitles/page.tsx#L413) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.4 | 0 | 4 | 178 | 884 |
| `@tanstack/react-query` | 5.100.1 | 0 | 52 | 29 | 0 |
| `react-hook-form` | 7.73.1 | 0 | 40 | 2 | 0 |
| `react` | 19.2.5 | 0 | 34 | 1 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 30 |
| `drizzle-orm` | 0.45.1 | 0 | 20 | 0 | 0 |
| `fastify` | 5.8.5 | 0 | 1 | 6 | 4 |
| `openapi-react-query` | 0.5.4 | 0 | 10 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 2 | 0 | 6 |
| `@vitejs/plugin-react` | 6.0.1 | 0 | 4 | 0 | 2 |
| `@trpc/server` | 11.16.0 | 0 | 3 | 0 | 0 |
| `zod` | 4.3.6 | 0 | 3 | 0 | 0 |
| `ai` | 6.0.168 | 0 | 0 | 0 | 1 |
| `@supabase/supabase-js` | 2.104.1 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.5 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.4 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **173** | **216** | **927** |

<details>
<summary>Results by rule (85 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 15 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 3 | 408 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 14 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 3 | 408 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 20 | 28 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 14 | 10 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 3 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 3 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 4 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 24 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 44 | 10 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 26 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 8 | 15 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 2 | 0 | 0 |
| [`OPENAPI-RQ-001`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L195) | 0 | 2 | 0 | 0 |
| [`OPENAPI-RQ-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219) | 0 | 4 | 0 | 0 |
| [`OPENAPI-RQ-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219) | 0 | 4 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 10 | 1 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 5 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 8 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 8 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 8 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 8 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 8 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 8 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 12 | 4 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 3 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 3 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 4 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 3 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 3 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 3 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 5 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 25 |
| [`TRPC-004`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L35-L55) | 0 | 1 | 0 | 0 |
| [`TRPC-006`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-008`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `ai` 6.0.168 (rules cover 7.x), `vitest` 4.1.5 (rules cover 5.x).
- **No matching code.** The rules for `@supabase/supabase-js`, `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 133 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/google`, `@ai-sdk/react`, `@antfu/eslint-config`, `@babel/preset-react`, `@babel/preset-typescript`, `@base-ui/react`, `@date-fns/utc`, `@effect/language-service`, `@emotion/react`, `@emotion/styled`, `@eslint-react/eslint-plugin`, `@eslint/eslintrc`, `@eslint/js`, `@fastify/cors`, `@fastify/http-proxy`, `@hookform/resolvers`, `@iconify/json`, `@iconify/tailwind4`, `@mui/material`, `@next/bundle-analyzer`, `@next/eslint-plugin-next`, `@number-flow/react`, `@openrouter/ai-sdk-provider`, `@radix-ui/react-icons`, `@react-hookz/web`, `@sentry/nextjs`, `@stylistic/eslint-plugin`, `@supabase/ssr`, `@svgr/webpack`, `@swc-jotai/debug-label`, `@swc-jotai/react-refresh`, `@t3-oss/env-core`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@tanstack/eslint-plugin-query`, `@tanstack/query-async-storage-persister`, `@tanstack/query-core`, `@tanstack/react-query-devtools`, `@tanstack/react-query-persist-client`, `@total-typescript/ts-reset`, `@trpc/client`, `@trpc/tanstack-react-query`, `@tszen/trycatch`, `@types/chrome`, `@types/ms`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/textarea-caret`, `@vercel/analytics`, `@vercel/edge`, `@vercel/node`, `@vercel/speed-insights`, `@vitest/coverage-v8`, `@vitest/ui`, `babel-plugin-react-compiler`, `chart.js`, `class-variance-authority`, `client-only`, `clsx`, `cmdk`, `dotenv-cli`, `drizzle-kit`, `effect`, `es-toolkit`, `esbuild`, `eslint`, `eslint-config-next`, `eslint-plugin-command`, `eslint-plugin-de-morgan`, `eslint-plugin-jsonc`, `eslint-plugin-package-json`, `eslint-plugin-react-compiler`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-tailwindcss`, `eslint-typegen`, `file-type`, `foxact`, `immer`, `jotai`, `jotai-devtools`, `jotai-effect`, `jotai-family`, `jotai-immer`, `jotai-tanstack-query`, `jsdom`, `jsonc-eslint-parser`, `lucide-react`, `ms`, `next-international`, `nstr`, `nuqs`, `ofetch`, `openapi-typescript`, `p-queue`, `pathe`, `pdfjs-dist`, `postcss`, `postgres`, `prettier`, `prettier-plugin-tailwindcss`, `react-aria-components`, `react-chartjs-2`, `react-compiler-healthcheck`, `react-hotkeys-hook`, `react-lazily`, `react-resizable-panels`, `require-in-the-middle`, `server-only`, `sonner`, `style-observer`, `supabase`, `superjson`, `tailwind-merge`, `tailwindcss-3d`, `tailwindcss-signals`, `taze`, `textarea-caret`, `ts-node`, `ts-patch`, `ts-toolbelt`, `tsx`, `tw-animate-css`, `type-fest`, `typed-query-selector`, `typescript`, `url-loader`, `use-immer`, `use-memo-one`, `util`, `vaul`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/m7yang/subvocab.git
cd subvocab
git checkout 667c5fa45d485ea297f05f0b62c330139f8b7cb9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
