# jln13x/ui.jln.dev

The scan reported no problems. 143 of the 2,350 checks stayed open.

| | |
|---|---|
| Project | [jln13x/ui.jln.dev](https://github.com/jln13x/ui.jln.dev) |
| Commit | [`eeb859f`](https://github.com/jln13x/ui.jln.dev/tree/eeb859fe511f8f3893108e6079cc9097eb7a07dd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 292 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,350 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 357 | The code follows the rule |
| Open | 143 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,850 | The rule does not concern this place or the installed version |
| **Total** | **2,350** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [jln13x__ui.jln.dev.csv](jln13x__ui.jln.dev.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 94 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 21 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 7 | Another function builds it. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **143** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.js:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/next.config.js#L1))

<details>
<summary>All 143 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [src/app/(auth)/signin/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/signin/page.tsx#L1) | - |
| 2 | `NEXT-APP-001` | [src/app/(protected)/account/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28protected%29/account/page.tsx#L1) | - |
| 3 | `NEXT-APP-001` | [src/app/(theme)/(home)/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/%28home%29/page.tsx#L1) | - |
| 4 | `NEXT-APP-001` | [src/app/(theme)/theme/\[id\]/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/theme/%5Bid%5D/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | - |
| 6 | `NEXT-APP-001` | [src/app/api/trpc/\[trpc\]/route.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/trpc/%5Btrpc%5D/route.ts#L1) | - |
| 7 | `NEXT-APP-001` | [src/app/feedback-colors-generator-for-shadcn-ui/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/feedback-colors-generator-for-shadcn-ui/page.tsx#L1) | - |
| 8 | `NEXT-APP-001` | [src/app/legal/privacy-policy/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/privacy-policy/page.tsx#L1) | - |
| 9 | `NEXT-APP-001` | [src/app/legal/terms/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/terms/page.tsx#L1) | - |
| 10 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 11 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/next.config.js#L1) | Unresolved configuration field distDir |
| 12 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/next.config.js#L1) | Unresolved configuration field basePath |
| 13 | `NEXT-EXPORT-001` | [next.config.js:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/next.config.js#L1) | Unresolved configuration combination |
| 14 | `NEXT-FETCH-001` | [src/app/(auth)/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/layout.tsx#L1) | - |
| 15 | `NEXT-FETCH-001` | [src/app/(auth)/signin/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/signin/page.tsx#L1) | - |
| 16 | `NEXT-FETCH-001` | [src/app/(protected)/account/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28protected%29/account/page.tsx#L1) | - |
| 17 | `NEXT-FETCH-001` | [src/app/(protected)/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28protected%29/layout.tsx#L1) | - |
| 18 | `NEXT-FETCH-001` | [src/app/(theme)/(home)/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/%28home%29/page.tsx#L1) | - |
| 19 | `NEXT-FETCH-001` | [src/app/(theme)/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/layout.tsx#L1) | - |
| 20 | `NEXT-FETCH-001` | [src/app/(theme)/theme/\[id\]/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/theme/%5Bid%5D/page.tsx#L1) | - |
| 21 | `NEXT-FETCH-001` | [src/app/feedback-colors-generator-for-shadcn-ui/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/feedback-colors-generator-for-shadcn-ui/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/layout.tsx#L1) | - |
| 23 | `NEXT-FETCH-001` | [src/app/legal/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/layout.tsx#L1) | - |
| 24 | `NEXT-FETCH-001` | [src/app/legal/privacy-policy/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/privacy-policy/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-FETCH-001` | [src/app/legal/terms/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/terms/page.tsx#L1) | - |
| 26 | `NEXT-GROUP-001` | [src/app/(auth)/signin/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/signin/page.tsx#L1) | - |
| 27 | `NEXT-GROUP-001` | [src/app/(protected)/account/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28protected%29/account/page.tsx#L1) | - |
| 28 | `NEXT-GROUP-001` | [src/app/(theme)/(home)/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/%28home%29/page.tsx#L1) | - |
| 29 | `NEXT-GROUP-001` | [src/app/feedback-colors-generator-for-shadcn-ui/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/feedback-colors-generator-for-shadcn-ui/page.tsx#L1) | - |
| 30 | `NEXT-GROUP-001` | [src/app/legal/privacy-policy/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/privacy-policy/page.tsx#L1) | - |
| 31 | `NEXT-GROUP-001` | [src/app/legal/terms/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/terms/page.tsx#L1) | - |
| 32 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved entry GET |
| 33 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved entry POST |
| 34 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:16](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/trpc/%5Btrpc%5D/route.ts#L16) | Unresolved result for GET |
| 35 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:16](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/trpc/%5Btrpc%5D/route.ts#L16) | Unresolved result for POST |
| 36 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved entry GET |
| 37 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved entry POST |
| 38 | `NEXT-ISR-001` | [src/app/api/trpc/\[trpc\]/route.ts:31](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/trpc/%5Btrpc%5D/route.ts#L31) | - |
| 39 | `NEXT-ISR-001` | [src/app/api/trpc/\[trpc\]/route.ts:31](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/trpc/%5Btrpc%5D/route.ts#L31) | - |
| 40 | `NEXT-LAYOUT-001` | [src/app/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/layout.tsx#L1) | - |
| 41 | `NEXT-LINK-001` | [src/app/(auth)/signin/page.tsx:34](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/signin/page.tsx#L34) | Cannot verify next/link#default href, as |
| 42 | `NEXT-LINK-001` | [src/app/(auth)/signin/page.tsx:41](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/signin/page.tsx#L41) | Cannot verify next/link#default href, as |
| 43 | `NEXT-LINK-001` | [src/client/components/menu/account.tsx:53](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/menu/account.tsx#L53) | Cannot verify next/link#default href, as |
| 44 | `NEXT-LINK-001` | [src/client/components/menu/account.tsx:81](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/menu/account.tsx#L81) | Cannot verify next/link#default href, as |
| 45 | `NEXT-LINK-001` | [src/client/components/menu/save.tsx:69](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/menu/save.tsx#L69) | Cannot verify next/link#default href, as |
| 46 | `NEXT-LINK-001` | [src/client/components/menu/saved-themes.tsx:45](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/menu/saved-themes.tsx#L45) | Cannot verify next/link#default href, as |
| 47 | `NEXT-LINK-001` | [src/client/components/theme-page.tsx:75](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/theme-page.tsx#L75) | Cannot verify next/link#default href, as |
| 48 | `NEXT-LINK-001` | [src/client/components/theme-page.tsx:76](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/theme-page.tsx#L76) | Cannot verify next/link#default href, as |
| 49 | `NEXT-LOADING-001` | [src/app/(theme)/(home)/loading.tsx:11](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/%28home%29/loading.tsx#L11) | - |
| 50 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/next.config.js#L1) | Unresolved configuration combination |
| 51 | `NEXT-META-001` | [src/app/(auth)/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/layout.tsx#L1) | - |
| 52 | `NEXT-META-001` | [src/app/(auth)/signin/page.tsx:10](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/signin/page.tsx#L10) | - |
| 53 | `NEXT-META-001` | [src/app/(protected)/account/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28protected%29/account/page.tsx#L1) | - |
| 54 | `NEXT-META-001` | [src/app/(protected)/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28protected%29/layout.tsx#L1) | - |
| 55 | `NEXT-META-001` | [src/app/(theme)/(home)/page.tsx:8](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/%28home%29/page.tsx#L8) | - |
| 56 | `NEXT-META-001` | [src/app/(theme)/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/layout.tsx#L1) | - |
| 57 | `NEXT-META-001` | [src/app/(theme)/theme/\[id\]/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/theme/%5Bid%5D/page.tsx#L1) | - |
| 58 | `NEXT-META-001` | [src/app/feedback-colors-generator-for-shadcn-ui/page.tsx:20](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/feedback-colors-generator-for-shadcn-ui/page.tsx#L20) | - |
| 59 | `NEXT-META-001` | [src/app/layout.tsx:25](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/layout.tsx#L25) | - |
| 60 | `NEXT-META-001` | [src/app/legal/layout.tsx:4](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/layout.tsx#L4) | - |
| 61 | `NEXT-META-001` | [src/app/legal/privacy-policy/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/privacy-policy/page.tsx#L1) | - |
| 62 | `NEXT-META-001` | [src/app/legal/terms/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/terms/page.tsx#L1) | - |
| 63 | `NEXT-RENDER-001` | [src/app/(theme)/theme/\[id\]/page.tsx:21](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/theme/%5Bid%5D/page.tsx#L21) | Unresolved return for generateStaticParams |
| 64 | `NEXT-RSC-001` | [project.config.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/project.config.ts#L1) | - |
| 65 | `NEXT-RSC-001` | [src/app/(auth)/auth-providers.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/auth-providers.ts#L1) | - |
| 66 | `NEXT-RSC-001` | [src/app/(auth)/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/layout.tsx#L1) | - |
| 67 | `NEXT-RSC-001` | [src/app/(auth)/signin/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/signin/page.tsx#L1) | - |
| 68 | `NEXT-RSC-001` | [src/app/(protected)/account/connected-accounts.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28protected%29/account/connected-accounts.tsx#L1) | - |
| 69 | `NEXT-RSC-001` | [src/app/(protected)/account/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28protected%29/account/page.tsx#L1) | - |
| 70 | `NEXT-RSC-001` | [src/app/(protected)/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28protected%29/layout.tsx#L1) | - |
| 71 | `NEXT-RSC-001` | [src/app/(theme)/(home)/loading.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/%28home%29/loading.tsx#L1) | - |
| 72 | `NEXT-RSC-001` | [src/app/(theme)/(home)/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/%28home%29/page.tsx#L1) | - |
| 73 | `NEXT-RSC-001` | [src/app/(theme)/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/layout.tsx#L1) | - |
| 74 | `NEXT-RSC-001` | [src/app/(theme)/theme/\[id\]/opengraph-image.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/theme/%5Bid%5D/opengraph-image.tsx#L1) | - |
| 75 | `NEXT-RSC-001` | [src/app/(theme)/theme/\[id\]/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/theme/%5Bid%5D/page.tsx#L1) | - |
| 76 | `NEXT-RSC-001` | [src/app/(theme)/theme/\[id\]/theme-details.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/theme/%5Bid%5D/theme-details.tsx#L1) | - |
| 77 | `NEXT-RSC-001` | [src/app/(theme)/theme/\[id\]/twitter-image.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/theme/%5Bid%5D/twitter-image.tsx#L1) | - |
| 78 | `NEXT-RSC-001` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | - |
| 79 | `NEXT-RSC-001` | [src/app/api/trpc/\[trpc\]/route.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/trpc/%5Btrpc%5D/route.ts#L1) | - |
| 80 | `NEXT-RSC-001` | [src/app/feedback-colors-generator-for-shadcn-ui/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/feedback-colors-generator-for-shadcn-ui/page.tsx#L1) | Unresolved nested view calls |
| 81 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/layout.tsx#L1) | - |
| 82 | `NEXT-RSC-001` | [src/app/legal/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/layout.tsx#L1) | - |
| 83 | `NEXT-RSC-001` | [src/app/legal/legal-config.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/legal-config.ts#L1) | - |
| 84 | `NEXT-RSC-001` | [src/app/legal/privacy-policy/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/privacy-policy/page.tsx#L1) | Unresolved nested view calls |
| 85 | `NEXT-RSC-001` | [src/app/legal/terms/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/terms/page.tsx#L1) | - |
| 86 | `NEXT-RSC-001` | [src/app/robots.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/robots.ts#L1) | - |
| 87 | `NEXT-RSC-001` | [src/app/sitemap.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/sitemap.ts#L1) | - |
| 88 | `NEXT-RSC-001` | [src/client/components/hire-banner.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/hire-banner.tsx#L1) | - |
| 89 | `NEXT-RSC-001` | [src/client/components/icons.tsx:3](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/icons.tsx#L3) | - |
| 90 | `NEXT-RSC-001` | [src/client/components/logo.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/logo.tsx#L1) | - |
| 91 | `NEXT-RSC-001` | [src/client/components/ui/card.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/ui/card.tsx#L1) | - |
| 92 | `NEXT-RSC-001` | [src/client/components/ui/spinner.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/ui/spinner.tsx#L1) | - |
| 93 | `NEXT-RSC-001` | [src/client/components/umami.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/umami.tsx#L1) | - |
| 94 | `NEXT-RSC-001` | [src/client/components/vscode-themes.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/vscode-themes.tsx#L1) | - |
| 95 | `NEXT-RSC-001` | [src/client/lib/cn.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/lib/cn.ts#L1) | - |
| 96 | `NEXT-RSC-001` | [src/client/lib/hsl-to-variable-value.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/lib/hsl-to-variable-value.ts#L1) | - |
| 97 | `NEXT-RSC-001` | [src/env.js:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/env.js#L1) | - |
| 98 | `NEXT-RSC-001` | [src/middleware.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/middleware.ts#L1) | - |
| 99 | `NEXT-RSC-001` | [src/server/api/procedures/protected-procedure.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/api/procedures/protected-procedure.ts#L1) | - |
| 100 | `NEXT-RSC-001` | [src/server/api/root.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/api/root.ts#L1) | - |
| 101 | `NEXT-RSC-001` | [src/server/api/routers/theme.router.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/api/routers/theme.router.ts#L1) | - |
| 102 | `NEXT-RSC-001` | [src/server/api/routers/user.router.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/api/routers/user.router.ts#L1) | - |
| 103 | `NEXT-RSC-001` | [src/server/api/trpc.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/api/trpc.ts#L1) | - |
| 104 | `NEXT-RSC-001` | [src/server/auth/auth.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/auth/auth.ts#L1) | - |
| 105 | `NEXT-RSC-001` | [src/server/db/index.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/db/index.ts#L1) | - |
| 106 | `NEXT-RSC-001` | [src/server/db/schema.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/db/schema.ts#L1) | - |
| 107 | `NEXT-RSC-001` | [src/server/db/utils/create-id.ts:3](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/db/utils/create-id.ts#L3) | - |
| 108 | `NEXT-RSC-001` | [src/server/db/utils/delete-user.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/db/utils/delete-user.ts#L1) | - |
| 109 | `NEXT-RSC-001` | [src/server/get-more-themes.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/get-more-themes.ts#L1) | - |
| 110 | `NEXT-RSC-001` | [src/server/get-vscode-themes.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/get-vscode-themes.ts#L1) | - |
| 111 | `NEXT-RSC-001` | [src/server/ratelimit.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/ratelimit.ts#L1) | - |
| 112 | `NEXT-RSC-001` | [src/shared/create-theme-config.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/shared/create-theme-config.ts#L1) | - |
| 113 | `NEXT-RSC-001` | [src/shared/routes.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/shared/routes.ts#L1) | - |
| 114 | `NEXT-RSC-001` | [src/shared/save-theme-schema.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/shared/save-theme-schema.ts#L1) | - |
| 115 | `NEXT-RSC-001` | [src/shared/theme-config.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/shared/theme-config.ts#L1) | - |
| 116 | `NEXT-RSC-001` | [src/shared/theme-css.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/shared/theme-css.ts#L1) | - |
| 117 | `NEXT-RSC-001` | [src/shared/theme-insights.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/shared/theme-insights.ts#L1) | - |
| 118 | `NEXT-RSC-001` | [src/trpc/server.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/trpc/server.ts#L1) | - |
| 119 | `NEXT-RUNTIME-002` | [src/app/(auth)/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 120 | `NEXT-RUNTIME-002` | [src/app/(auth)/signin/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28auth%29/signin/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 121 | `NEXT-RUNTIME-002` | [src/app/(protected)/account/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28protected%29/account/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 122 | `NEXT-RUNTIME-002` | [src/app/(protected)/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28protected%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 123 | `NEXT-RUNTIME-002` | [src/app/(theme)/(home)/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/%28home%29/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 124 | `NEXT-RUNTIME-002` | [src/app/(theme)/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 125 | `NEXT-RUNTIME-002` | [src/app/(theme)/theme/\[id\]/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/%28theme%29/theme/%5Bid%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 126 | `NEXT-RUNTIME-002` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 127 | `NEXT-RUNTIME-002` | [src/app/api/trpc/\[trpc\]/route.ts:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/api/trpc/%5Btrpc%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 128 | `NEXT-RUNTIME-002` | [src/app/feedback-colors-generator-for-shadcn-ui/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/feedback-colors-generator-for-shadcn-ui/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 129 | `NEXT-RUNTIME-002` | [src/app/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 130 | `NEXT-RUNTIME-002` | [src/app/legal/layout.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 131 | `NEXT-RUNTIME-002` | [src/app/legal/privacy-policy/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/privacy-policy/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 132 | `NEXT-RUNTIME-002` | [src/app/legal/terms/page.tsx:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/app/legal/terms/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 133 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/next.config.js#L1) | Unresolved configuration field target |
| 134 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 135 | `RHF-001` | [src/client/components/customizable/form.tsx:38](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/customizable/form.tsx#L38) | Cannot verify react-hook-form#Controller render |
| 136 | `RHF-001` | [src/client/components/ui/form.tsx:38](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller render |
| 137 | `RHF-010` | [src/client/components/customizable/form.tsx:38](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/customizable/form.tsx#L38) | Cannot verify react-hook-form#Controller name |
| 138 | `RHF-010` | [src/client/components/ui/form.tsx:38](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/client/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller name |
| 139 | `TQ-QUERY-002` | [src/trpc/react.tsx:40](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/trpc/react.tsx#L40) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 140 | `TRPC-009` | [src/server/api/trpc.ts:18](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/api/trpc.ts#L18) | Cannot verify @trpc/server#initTRPC.context transformer |
| 141 | `TRPC-010` | [src/server/api/routers/theme.router.ts:316](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/api/routers/theme.router.ts#L316) | A condition decides whether @trpc/server#TRPCError runs |
| 142 | `TRPC-011` | [src/server/api/routers/theme.router.ts:316](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/api/routers/theme.router.ts#L316) | A condition decides whether @trpc/server#TRPCError runs |
| 143 | `TRPC-012` | [src/server/api/routers/theme.router.ts:316](https://github.com/jln13x/ui.jln.dev/blob/eeb859fe511f8f3893108e6079cc9097eb7a07dd/src/server/api/routers/theme.router.ts#L316) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.1 | 0 | 10 | 134 | 1,797 |
| `react` | 19.2.3 | 0 | 281 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 52 |
| `drizzle-orm` | 0.45.2 | 0 | 50 | 0 | 0 |
| `@trpc/server` | 11.0.0 | 0 | 14 | 4 | 0 |
| `react-hook-form` | 7.68.0 | 0 | 0 | 4 | 0 |
| `@tanstack/react-query` | 5.90.12 | 0 | 2 | 1 | 0 |
| `next-auth` | 5.0.0-beta.32 | 0 | 0 | 0 | 1 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.15.3 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `stripe` | 14.25.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **357** | **143** | **1,850** |

<details>
<summary>Results by rule (53 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 5 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 40 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 3 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 878 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 9 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 878 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 24 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 12 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 6 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 4 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 4 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 9 | 8 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 12 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 55 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 14 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 11 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 8 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 245 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 2 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 4 | 1 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 4 | 1 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 4 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 18 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 2 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 32 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `date-fns` 3.6.0 (rules cover 4.x), `next-auth` 5.0.0-beta.32 (rules cover 4.x), `stripe` 14.25.0 (rules cover 23.x), `tailwindcss` 3.4.18 (rules cover 4.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `mysql2`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 108 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/core`, `@auth/drizzle-adapter`, `@clack/prompts`, `@csstools/color-helpers`, `@date-fns/utc`, `@faker-js/faker`, `@hookform/devtools`, `@hookform/resolvers`, `@ianvs/prettier-plugin-sort-imports`, `@jlns/hooks`, `@jlns/utils`, `@jlns/zod`, `@libsql/client`, `@next/bundle-analyzer`, `@next/eslint-plugin-next`, `@planetscale/database`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-portal`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@t3-oss/env-nextjs`, `@tabler/icons-react`, `@tailwindcss/container-queries`, `@tailwindcss/typography`, `@tanstack/react-query-devtools`, `@trpc/client`, `@trpc/next`, `@trpc/react-query`, `@types/eslint`, `@types/nearest-color`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/umami`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@uiw/react-color`, `@uiw/react-color-chrome`, `@upstash/ratelimit`, `@upstash/redis`, `@vercel/analytics`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `colord`, `csv-parse`, `dotenv`, `dotenv-cli`, `drizzle-kit`, `embla-carousel-react`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `framer-motion`, `geist`, `jotai`, `lucide-react`, `nanoid`, `nearest-color`, `next-themes`, `ofetch`, `p-map`, `path-to-regexp`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `react-day-picker`, `react-remove-scroll`, `react-resizable-panels`, `recharts`, `remeda`, `server-only`, `sonner`, `superjson`, `tailwind-merge`, `tailwind-scrollbar`, `tailwindcss-animate`, `typescript`, `unique-names-generator`, `usehooks-ts`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jln13x/ui.jln.dev.git
cd ui.jln.dev
git checkout eeb859fe511f8f3893108e6079cc9097eb7a07dd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
