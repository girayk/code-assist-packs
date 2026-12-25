# nellavio/nellavio

The scan reported no problems. 145 of the 2,603 checks stayed open.

| | |
|---|---|
| Project | [nellavio/nellavio](https://github.com/nellavio/nellavio), "Open source dashboard starter built with Next.js 16, TypeScript and Tailwind 4" |
| Commit | [`7791160`](https://github.com/nellavio/nellavio/tree/779116050b96431e7783dc52de3717b30476597f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 460 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,603 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 823 | The code follows the rule |
| Open | 145 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,635 | The rule does not concern this place or the installed version |
| **Total** | **2,603** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nellavio__nellavio.csv](nellavio__nellavio.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 100 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 29 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| An export or result cannot be read | 2 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **145** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.js:3](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/next.config.js#L3))

<details>
<summary>All 145 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [src/app/\[locale\]/(auth)/error-401/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-401/page.tsx#L1) | - |
| 2 | `NEXT-APP-001` | [src/app/\[locale\]/(auth)/error-404/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-404/page.tsx#L1) | - |
| 3 | `NEXT-APP-001` | [src/app/\[locale\]/(auth)/error-500/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-500/page.tsx#L1) | - |
| 4 | `NEXT-APP-001` | [src/app/\[locale\]/(auth)/forgot-password/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/forgot-password/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [src/app/\[locale\]/(auth)/login/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/login/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [src/app/\[locale\]/(auth)/register/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/register/page.tsx#L1) | - |
| 7 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/\[...notFound\]/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/%5B...notFound%5D/page.tsx#L1) | - |
| 8 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/analytics/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/analytics/page.tsx#L1) | - |
| 9 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/calendar/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/calendar/page.tsx#L1) | - |
| 10 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/charts/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/charts/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/customers/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/customers/page.tsx#L1) | - |
| 12 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/forms/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/forms/page.tsx#L1) | - |
| 13 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/orders/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/orders/page.tsx#L1) | - |
| 14 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/page.tsx#L1) | - |
| 15 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/products/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/products/page.tsx#L1) | - |
| 16 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/profile/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/profile/page.tsx#L1) | - |
| 17 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/tables/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/tables/page.tsx#L1) | - |
| 18 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/ui-elements/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/ui-elements/page.tsx#L1) | - |
| 19 | `NEXT-APP-001` | [src/app/\[locale\]/(protected)/user-management/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/user-management/page.tsx#L1) | - |
| 20 | `NEXT-APP-001` | [src/app/api/notifications/route.ts:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/api/notifications/route.ts#L1) | - |
| 21 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 22 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/next.config.js#L1) | Unresolved configuration field distDir |
| 23 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/next.config.js#L1) | Unresolved configuration field basePath |
| 24 | `NEXT-EXPORT-001` | [next.config.js:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/next.config.js#L1) | Unresolved configuration combination |
| 25 | `NEXT-FETCH-001` | [src/app/\[locale\]/(auth)/error-401/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-401/page.tsx#L1) | - |
| 26 | `NEXT-FETCH-001` | [src/app/\[locale\]/(auth)/error-404/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-404/page.tsx#L1) | - |
| 27 | `NEXT-FETCH-001` | [src/app/\[locale\]/(auth)/error-500/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-500/page.tsx#L1) | - |
| 28 | `NEXT-FETCH-001` | [src/app/\[locale\]/(auth)/forgot-password/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/forgot-password/page.tsx#L1) | - |
| 29 | `NEXT-FETCH-001` | [src/app/\[locale\]/(auth)/login/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/login/page.tsx#L1) | - |
| 30 | `NEXT-FETCH-001` | [src/app/\[locale\]/(auth)/register/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/register/page.tsx#L1) | - |
| 31 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/\[...notFound\]/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/%5B...notFound%5D/page.tsx#L1) | - |
| 32 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/analytics/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/analytics/page.tsx#L1) | - |
| 33 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/calendar/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/calendar/page.tsx#L1) | - |
| 34 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/charts/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/charts/page.tsx#L1) | - |
| 35 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/customers/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/customers/page.tsx#L1) | - |
| 36 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/forms/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/forms/page.tsx#L1) | - |
| 37 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/layout.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/layout.tsx#L1) | - |
| 38 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/orders/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/orders/page.tsx#L1) | - |
| 39 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/page.tsx#L1) | - |
| 40 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/products/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/products/page.tsx#L1) | - |
| 41 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/profile/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/profile/page.tsx#L1) | - |
| 42 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/tables/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/tables/page.tsx#L1) | - |
| 43 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/ui-elements/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/ui-elements/page.tsx#L1) | - |
| 44 | `NEXT-FETCH-001` | [src/app/\[locale\]/(protected)/user-management/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/user-management/page.tsx#L1) | - |
| 45 | `NEXT-FETCH-001` | [src/app/\[locale\]/layout.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/layout.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-FILE-002` | [src/app/global-error.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/global-error.tsx#L1) | - |
| 47 | `NEXT-HANDLER-001` | [src/app/api/notifications/route.ts:14](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/api/notifications/route.ts#L14) | Unresolved result flow for GET |
| 48 | `NEXT-ISR-001` | [src/app/api/notifications/route.ts:14](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/api/notifications/route.ts#L14) | Unsupported invocation path |
| 49 | `NEXT-LAYOUT-001` | [src/app/\[locale\]/layout.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/layout.tsx#L1) | - |
| 50 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/next.config.js#L1) | Unresolved configuration combination |
| 51 | `NEXT-META-001` | [src/app/\[locale\]/(auth)/error-401/page.tsx:12](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-401/page.tsx#L12) | - |
| 52 | `NEXT-META-001` | [src/app/\[locale\]/(auth)/error-404/page.tsx:16](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-404/page.tsx#L16) | - |
| 53 | `NEXT-META-001` | [src/app/\[locale\]/(auth)/error-500/page.tsx:16](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-500/page.tsx#L16) | - |
| 54 | `NEXT-META-001` | [src/app/\[locale\]/(auth)/forgot-password/page.tsx:34](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/forgot-password/page.tsx#L34) | - |
| 55 | `NEXT-META-001` | [src/app/\[locale\]/(auth)/login/page.tsx:34](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/login/page.tsx#L34) | - |
| 56 | `NEXT-META-001` | [src/app/\[locale\]/(auth)/register/page.tsx:34](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/register/page.tsx#L34) | - |
| 57 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/\[...notFound\]/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/%5B...notFound%5D/page.tsx#L1) | - |
| 58 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/analytics/page.tsx:25](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/analytics/page.tsx#L25) | - |
| 59 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/calendar/page.tsx:25](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/calendar/page.tsx#L25) | - |
| 60 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/charts/page.tsx:14](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/charts/page.tsx#L14) | - |
| 61 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/customers/page.tsx:25](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/customers/page.tsx#L25) | - |
| 62 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/forms/page.tsx:14](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/forms/page.tsx#L14) | - |
| 63 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/layout.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/layout.tsx#L1) | - |
| 64 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/orders/page.tsx:22](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/orders/page.tsx#L22) | - |
| 65 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/page.tsx:21](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/page.tsx#L21) | - |
| 66 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/products/page.tsx:25](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/products/page.tsx#L25) | - |
| 67 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/profile/page.tsx:19](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/profile/page.tsx#L19) | - |
| 68 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/tables/page.tsx:14](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/tables/page.tsx#L14) | - |
| 69 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/ui-elements/page.tsx:14](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/ui-elements/page.tsx#L14) | - |
| 70 | `NEXT-META-001` | [src/app/\[locale\]/(protected)/user-management/page.tsx:22](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/user-management/page.tsx#L22) | - |
| 71 | `NEXT-META-001` | [src/app/\[locale\]/layout.tsx:48](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/layout.tsx#L48) | - |
| 72 | `NEXT-PROXY-001` | [src/proxy.ts:56](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/proxy.ts#L56) | - |
| 73 | `NEXT-PROXY-002` | [src/proxy.ts:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/proxy.ts#L1) | - |
| 74 | `NEXT-RENDER-001` | [src/app/\[locale\]/layout.tsx:101](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/layout.tsx#L101) | Unresolved return for generateStaticParams |
| 75 | `NEXT-RSC-001` | [src/app/\[locale\]/(auth)/error-401/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-401/page.tsx#L1) | - |
| 76 | `NEXT-RSC-001` | [src/app/\[locale\]/(auth)/error-404/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-404/page.tsx#L1) | - |
| 77 | `NEXT-RSC-001` | [src/app/\[locale\]/(auth)/error-500/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-500/page.tsx#L1) | - |
| 78 | `NEXT-RSC-001` | [src/app/\[locale\]/(auth)/forgot-password/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/forgot-password/page.tsx#L1) | - |
| 79 | `NEXT-RSC-001` | [src/app/\[locale\]/(auth)/login/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/login/page.tsx#L1) | - |
| 80 | `NEXT-RSC-001` | [src/app/\[locale\]/(auth)/register/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/register/page.tsx#L1) | - |
| 81 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/\[...notFound\]/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/%5B...notFound%5D/page.tsx#L1) | - |
| 82 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/analytics/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/analytics/page.tsx#L1) | - |
| 83 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/calendar/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/calendar/page.tsx#L1) | - |
| 84 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/charts/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/charts/page.tsx#L1) | - |
| 85 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/customers/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/customers/page.tsx#L1) | - |
| 86 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/forms/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/forms/page.tsx#L1) | - |
| 87 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/layout.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/layout.tsx#L1) | - |
| 88 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/orders/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/orders/page.tsx#L1) | - |
| 89 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/page.tsx#L1) | - |
| 90 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/products/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/products/page.tsx#L1) | - |
| 91 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/profile/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/profile/page.tsx#L1) | - |
| 92 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/tables/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/tables/page.tsx#L1) | - |
| 93 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/ui-elements/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/ui-elements/page.tsx#L1) | - |
| 94 | `NEXT-RSC-001` | [src/app/\[locale\]/(protected)/user-management/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/user-management/page.tsx#L1) | - |
| 95 | `NEXT-RSC-001` | [src/app/\[locale\]/layout.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/layout.tsx#L1) | Unresolved nested view calls |
| 96 | `NEXT-RSC-001` | [src/app/api/notifications/route.ts:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/api/notifications/route.ts#L1) | - |
| 97 | `NEXT-RSC-001` | [src/assets/icons/LogoIcon.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/assets/icons/LogoIcon.tsx#L1) | - |
| 98 | `NEXT-RSC-001` | [src/components/auth/AuthLogo.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/auth/AuthLogo.tsx#L1) | - |
| 99 | `NEXT-RSC-001` | [src/components/auth/AuthLogoMobile.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/auth/AuthLogoMobile.tsx#L1) | - |
| 100 | `NEXT-RSC-001` | [src/components/views/errorPages/icons/LockIcon.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/views/errorPages/icons/LockIcon.tsx#L1) | - |
| 101 | `NEXT-RSC-001` | [src/components/views/errorPages/icons/SearchXIcon.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/views/errorPages/icons/SearchXIcon.tsx#L1) | - |
| 102 | `NEXT-RSC-001` | [src/components/views/errorPages/icons/ServerCrashIcon.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/views/errorPages/icons/ServerCrashIcon.tsx#L1) | - |
| 103 | `NEXT-RSC-001` | [src/i18n/routing.ts:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/i18n/routing.ts#L1) | - |
| 104 | `NEXT-RSC-001` | [src/proxy.ts:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/proxy.ts#L1) | - |
| 105 | `NEXT-RSC-001` | [src/services/apiFetch.ts:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/services/apiFetch.ts#L1) | - |
| 106 | `NEXT-RSC-001` | [src/services/auth/auth-server.ts:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/services/auth/auth-server.ts#L1) | - |
| 107 | `NEXT-RSC-001` | [src/services/getData.ts:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/services/getData.ts#L1) | - |
| 108 | `NEXT-RSC-001` | [src/styles/fonts.ts:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/styles/fonts.ts#L1) | - |
| 109 | `NEXT-RSC-001` | [src/utils/presentationMode.ts:9](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/utils/presentationMode.ts#L9) | - |
| 110 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(auth)/error-401/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-401/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 111 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(auth)/error-404/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-404/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 112 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(auth)/error-500/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/error-500/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 113 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(auth)/forgot-password/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/forgot-password/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 114 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(auth)/login/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/login/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 115 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(auth)/register/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28auth%29/register/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 116 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/\[...notFound\]/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/%5B...notFound%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 117 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/analytics/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/analytics/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 118 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/calendar/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/calendar/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 119 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/charts/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/charts/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 120 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/customers/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/customers/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 121 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/forms/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/forms/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 122 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/layout.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 123 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/orders/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/orders/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 124 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 125 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/products/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/products/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 126 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/profile/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/profile/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 127 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/tables/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/tables/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 128 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/ui-elements/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/ui-elements/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 129 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/(protected)/user-management/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/user-management/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 130 | `NEXT-RUNTIME-002` | [src/app/\[locale\]/layout.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 131 | `NEXT-RUNTIME-002` | [src/app/api/notifications/route.ts:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/api/notifications/route.ts#L1) | Unresolved configuration field cacheComponents |
| 132 | `NEXT-SCRIPT-001` | [src/app/\[locale\]/(protected)/\[...notFound\]/page.tsx:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/app/%5Blocale%5D/%28protected%29/%5B...notFound%5D/page.tsx#L1) | - |
| 133 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/next.config.js#L1) | Unresolved configuration field target |
| 134 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 135 | `RHF-001` | [src/components/common/shadcn/form.tsx:77](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/common/shadcn/form.tsx#L77) | Cannot verify react-hook-form#Controller render |
| 136 | `RHF-010` | [src/components/common/shadcn/form.tsx:77](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/common/shadcn/form.tsx#L77) | Cannot verify react-hook-form#Controller name |
| 137 | `TLR-005` | [src/tests/utils/renderWithProviders.tsx:21](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/tests/utils/renderWithProviders.tsx#L21) | Cannot verify @testing-library/react#render onUncaughtError |
| 138 | `TLR-007` | [src/tests/utils/renderWithProviders.tsx:21](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/tests/utils/renderWithProviders.tsx#L21) | Cannot verify @testing-library/react#render legacyRoot |
| 139 | `TLR-014` | [src/tests/utils/renderWithProviders.tsx:21](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/tests/utils/renderWithProviders.tsx#L21) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 140 | `TQ-TABLE-002` | [src/components/views/customers/useCustomers.tsx:180](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/views/customers/useCustomers.tsx#L180) | Cannot verify @tanstack/react-table#useTable features |
| 141 | `TQ-TABLE-002` | [src/components/views/orders/useOrders.ts:192](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/views/orders/useOrders.ts#L192) | Cannot verify @tanstack/react-table#useTable features |
| 142 | `TQ-TABLE-002` | [src/components/views/tables/AdvancedTable.tsx:298](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/views/tables/AdvancedTable.tsx#L298) | Cannot verify @tanstack/react-table#useTable features |
| 143 | `TQ-TABLE-002` | [src/components/views/tables/BasicTable.tsx:217](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/views/tables/BasicTable.tsx#L217) | Cannot verify @tanstack/react-table#useTable features |
| 144 | `TQ-TABLE-002` | [src/components/views/tables/InventoryTable.tsx:372](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/views/tables/InventoryTable.tsx#L372) | Cannot verify @tanstack/react-table#useTable features |
| 145 | `TQ-TABLE-002` | [src/components/views/tables/UserTable.tsx:293](https://github.com/nellavio/nellavio/blob/779116050b96431e7783dc52de3717b30476597f/src/components/views/tables/UserTable.tsx#L293) | Cannot verify @tanstack/react-table#useTable features |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 12 | 134 | 1,501 |
| `@testing-library/react` | 16.3.3 | 0 | 429 | 3 | 133 |
| `react` | 19.3.1 | 0 | 194 | 0 | 0 |
| `@testing-library/user-event` | 14.6.9 | 0 | 97 | 0 | 0 |
| `react-hook-form` | 7.91.0 | 0 | 33 | 2 | 0 |
| `@tanstack/react-table` | 9.3.1 | 0 | 28 | 6 | 0 |
| `vitest` | 5.1.0 | 0 | 11 | 0 | 0 |
| `zustand` | 5.1.0 | 0 | 11 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 6 | 0 | 1 |
| `vite` | 8.3.7 | 0 | 1 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 1 | 0 | 0 |
| `better-auth` | 1.7.20 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **823** | **145** | **1,635** |

<details>
<summary>Results by rule (86 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 718 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 20 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 718 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 42 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 21 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 11 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 21 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 35 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 22 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 19 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 5 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 60 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 16 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 108 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 6 | 1 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 4 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 4 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 4 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 4 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 4 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 6 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 14 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 118 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 14 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 118 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 14 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 118 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 26 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 6 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 14 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 118 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 22 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 8 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 14 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 14 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 8 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 8 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 14 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 8 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 6 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 6 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 3 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 6 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 6 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 6 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 8 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`YUP-001`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Reference.ts#L32-L38) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 5 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `better-auth`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 63 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chromatic-com/storybook`, `@fontsource/outfit`, `@fullcalendar/react`, `@hookform/resolvers`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@react-pdf/renderer`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/nextjs-vite`, `@tailwindcss/postcss`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `dotenv`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-simple-import-sort`, `eslint-plugin-storybook`, `husky`, `jsdom`, `lint-staged`, `next-intl`, `next-themes`, `postcss`, `prettier`, `react-colorful`, `react-datepicker`, `react-simple-maps`, `recharts`, `storybook`, `tailwind-merge`, `temporal-polyfill`, `tsx`, `tw-animate-css`, `typescript`, `typescript-eslint`, `vaul`, `vite-tsconfig-paths`, `vitest-axe`, `xlsx`, `yet-another-react-lightbox`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nellavio/nellavio.git
cd nellavio
git checkout 779116050b96431e7783dc52de3717b30476597f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
