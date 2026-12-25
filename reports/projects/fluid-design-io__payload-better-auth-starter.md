# fluid-design-io/payload-better-auth-starter

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [fluid-design-io/payload-better-auth-starter](https://github.com/fluid-design-io/payload-better-auth-starter), "A blank template to get started with Payload 3.0" |
| Commit | [`94d5165`](https://github.com/fluid-design-io/payload-better-auth-starter/tree/94d51654849060800d65909e626bba611b590463) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 206 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,198 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 58 | The code follows the rule |
| Open | 240 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 899 | The rule does not concern this place or the installed version |
| **Total** | **1,198** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [fluid-design-io__payload-better-auth-starter.csv](fluid-design-io__payload-better-auth-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 1 place

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.5 |
| Review | Confirmed by a script |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The place</summary>

- [extra/blocks/form/component.tsx:132](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/extra/blocks/form/component.tsx#L132)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 164 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 27 | For example, a function builds the configuration. |
| An export or result cannot be read | 25 | Another function builds it. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| **Total** | **240** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.mjs:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/next.config.mjs#L1))

<details>
<summary>All 240 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/app/(frontend)/(public)/blog/\[slug\]/blog-header.tsx:34](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/%5Bslug%5D/blog-header.tsx#L34) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [src/app/(frontend)/(public)/blog/blog-posts.tsx:72](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/blog-posts.tsx#L72) | A condition decides whether date-fns#format runs |
| 3 | `NEXT-ACTION-001` | [src/collections/blog/hooks/populate-authors.ts:10](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/blog/hooks/populate-authors.ts#L10) | - |
| 4 | `NEXT-APP-001` | [src/app/(frontend)/(public)/(auth)/\[authView\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28auth%29/%5BauthView%5D/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [src/app/(frontend)/(public)/(auth)/account/\[accountView\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28auth%29/account/%5BaccountView%5D/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [src/app/(frontend)/(public)/(aux)/privacy/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28aux%29/privacy/page.tsx#L1) | - |
| 7 | `NEXT-APP-001` | [src/app/(frontend)/(public)/(aux)/terms/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28aux%29/terms/page.tsx#L1) | - |
| 8 | `NEXT-APP-001` | [src/app/(frontend)/(public)/about/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/about/page.tsx#L1) | - |
| 9 | `NEXT-APP-001` | [src/app/(frontend)/(public)/blog/\[slug\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/%5Bslug%5D/page.tsx#L1) | - |
| 10 | `NEXT-APP-001` | [src/app/(frontend)/(public)/blog/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [src/app/(frontend)/(public)/features/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/features/page.tsx#L1) | - |
| 12 | `NEXT-APP-001` | [src/app/(frontend)/(public)/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/page.tsx#L1) | - |
| 13 | `NEXT-APP-001` | [src/app/(frontend)/dashboard/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/dashboard/page.tsx#L1) | - |
| 14 | `NEXT-APP-001` | [src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 15 | `NEXT-APP-001` | [src/app/(payload)/api/\[...slug\]/route.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L1) | - |
| 16 | `NEXT-APP-001` | [src/app/(payload)/api/graphql-playground/route.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/graphql-playground/route.ts#L1) | - |
| 17 | `NEXT-APP-001` | [src/app/(payload)/api/graphql/route.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/graphql/route.ts#L1) | - |
| 18 | `NEXT-APP-001` | [src/app/api/auth/\[...all\]/route.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/api/auth/%5B...all%5D/route.ts#L1) | - |
| 19 | `NEXT-CACHE-001` | [src/app/(frontend)/(public)/blog/\[slug\]/page.tsx:79](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/%5Bslug%5D/page.tsx#L79) | Unresolved use cache contract |
| 20 | `NEXT-CACHE-001` | [src/app/(frontend)/(public)/blog/\[slug\]/page.tsx:130](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/%5Bslug%5D/page.tsx#L130) | Unresolved use cache contract |
| 21 | `NEXT-CACHE-001` | [src/lib/payload/get-cached-document.ts:18](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/get-cached-document.ts#L18) | Unresolved use cache contract |
| 22 | `NEXT-CACHE-001` | [src/lib/payload/get-globals.ts:10](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/get-globals.ts#L10) | Unresolved use cache contract |
| 23 | `NEXT-CONFIG-001` | [next.config.mjs:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 24 | `NEXT-CONFIG-002` | [next.config.mjs:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/next.config.mjs#L1) | Unresolved configuration field distDir |
| 25 | `NEXT-CONFIG-003` | [next.config.mjs:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/next.config.mjs#L1) | Unresolved configuration field basePath |
| 26 | `NEXT-EXPORT-001` | [next.config.mjs:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/next.config.mjs#L1) | Unresolved configuration combination |
| 27 | `NEXT-FETCH-001` | [src/app/(frontend)/(public)/(auth)/\[authView\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28auth%29/%5BauthView%5D/page.tsx#L1) | - |
| 28 | `NEXT-FETCH-001` | [src/app/(frontend)/(public)/(auth)/account/\[accountView\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28auth%29/account/%5BaccountView%5D/page.tsx#L1) | - |
| 29 | `NEXT-FETCH-001` | [src/app/(frontend)/(public)/(aux)/privacy/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28aux%29/privacy/page.tsx#L1) | - |
| 30 | `NEXT-FETCH-001` | [src/app/(frontend)/(public)/(aux)/terms/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28aux%29/terms/page.tsx#L1) | - |
| 31 | `NEXT-FETCH-001` | [src/app/(frontend)/(public)/about/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/about/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-FETCH-001` | [src/app/(frontend)/(public)/blog/\[slug\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/%5Bslug%5D/page.tsx#L1) | - |
| 33 | `NEXT-FETCH-001` | [src/app/(frontend)/(public)/blog/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/layout.tsx#L1) | - |
| 34 | `NEXT-FETCH-001` | [src/app/(frontend)/(public)/blog/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/page.tsx#L1) | - |
| 35 | `NEXT-FETCH-001` | [src/app/(frontend)/(public)/features/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/features/page.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-FETCH-001` | [src/app/(frontend)/(public)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/layout.tsx#L1) | - |
| 37 | `NEXT-FETCH-001` | [src/app/(frontend)/(public)/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/page.tsx#L1) | - |
| 38 | `NEXT-FETCH-001` | [src/app/(frontend)/dashboard/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/dashboard/layout.tsx#L1) | - |
| 39 | `NEXT-FETCH-001` | [src/app/(frontend)/dashboard/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/dashboard/page.tsx#L1) | - |
| 40 | `NEXT-FETCH-001` | [src/app/(frontend)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/layout.tsx#L1) | - |
| 41 | `NEXT-FETCH-001` | [src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 42 | `NEXT-FETCH-001` | [src/app/(payload)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/layout.tsx#L1) | - |
| 43 | `NEXT-GROUP-001` | [src/app/(frontend)/(public)/(aux)/privacy/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28aux%29/privacy/page.tsx#L1) | - |
| 44 | `NEXT-GROUP-001` | [src/app/(frontend)/(public)/(aux)/terms/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28aux%29/terms/page.tsx#L1) | - |
| 45 | `NEXT-GROUP-001` | [src/app/(frontend)/(public)/about/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/about/page.tsx#L1) | - |
| 46 | `NEXT-GROUP-001` | [src/app/(frontend)/(public)/blog/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/page.tsx#L1) | - |
| 47 | `NEXT-GROUP-001` | [src/app/(frontend)/(public)/features/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/features/page.tsx#L1) | - |
| 48 | `NEXT-GROUP-001` | [src/app/(frontend)/(public)/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/page.tsx#L1) | - |
| 49 | `NEXT-GROUP-001` | [src/app/(frontend)/dashboard/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/dashboard/page.tsx#L1) | - |
| 50 | `NEXT-GROUP-001` | [src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 51 | `NEXT-HANDLER-001` | [src/app/(payload)/api/\[...slug\]/route.ts:16](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L16) | Unresolved entry GET |
| 52 | `NEXT-HANDLER-001` | [src/app/(payload)/api/\[...slug\]/route.ts:17](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L17) | Unresolved entry POST |
| 53 | `NEXT-HANDLER-001` | [src/app/(payload)/api/\[...slug\]/route.ts:18](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L18) | Unresolved entry DELETE |
| 54 | `NEXT-HANDLER-001` | [src/app/(payload)/api/\[...slug\]/route.ts:19](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L19) | Unresolved entry PATCH |
| 55 | `NEXT-HANDLER-001` | [src/app/(payload)/api/\[...slug\]/route.ts:20](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L20) | Unresolved entry PUT |
| 56 | `NEXT-HANDLER-001` | [src/app/(payload)/api/\[...slug\]/route.ts:21](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L21) | Unresolved entry OPTIONS |
| 57 | `NEXT-HANDLER-001` | [src/app/(payload)/api/graphql-playground/route.ts:9](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/graphql-playground/route.ts#L9) | Unresolved entry GET |
| 58 | `NEXT-HANDLER-001` | [src/app/(payload)/api/graphql/route.ts:6](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/graphql/route.ts#L6) | Unresolved entry POST |
| 59 | `NEXT-HANDLER-001` | [src/app/(payload)/api/graphql/route.ts:8](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/graphql/route.ts#L8) | Unresolved entry OPTIONS |
| 60 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:7](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/api/auth/%5B...all%5D/route.ts#L7) | Unresolved entry GET |
| 61 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:7](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/api/auth/%5B...all%5D/route.ts#L7) | Unresolved entry POST |
| 62 | `NEXT-IMAGE-001` | [src/app/(frontend)/(public)/features/page.tsx:59](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/features/page.tsx#L59) | Cannot verify next/image#default width, height |
| 63 | `NEXT-IMAGE-001` | [src/components/core/image-zoom.tsx:48](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/core/image-zoom.tsx#L48) | Cannot verify next/image#default width, height |
| 64 | `NEXT-IMAGE-001` | [src/components/payload/media/image-media/index.tsx:72](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/payload/media/image-media/index.tsx#L72) | Cannot verify next/image#default width, height |
| 65 | `NEXT-ISR-001` | [src/app/(payload)/api/\[...slug\]/route.ts:16](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L16) | Unresolved entry GET |
| 66 | `NEXT-ISR-001` | [src/app/(payload)/api/\[...slug\]/route.ts:17](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L17) | Unresolved entry POST |
| 67 | `NEXT-ISR-001` | [src/app/(payload)/api/\[...slug\]/route.ts:18](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L18) | Unresolved entry DELETE |
| 68 | `NEXT-ISR-001` | [src/app/(payload)/api/\[...slug\]/route.ts:19](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L19) | Unresolved entry PATCH |
| 69 | `NEXT-ISR-001` | [src/app/(payload)/api/\[...slug\]/route.ts:20](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L20) | Unresolved entry PUT |
| 70 | `NEXT-ISR-001` | [src/app/(payload)/api/\[...slug\]/route.ts:21](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L21) | Unresolved entry OPTIONS |
| 71 | `NEXT-ISR-001` | [src/app/(payload)/api/graphql-playground/route.ts:9](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/graphql-playground/route.ts#L9) | Unresolved entry GET |
| 72 | `NEXT-ISR-001` | [src/app/(payload)/api/graphql/route.ts:6](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/graphql/route.ts#L6) | Unresolved entry POST |
| 73 | `NEXT-ISR-001` | [src/app/(payload)/api/graphql/route.ts:8](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/graphql/route.ts#L8) | Unresolved entry OPTIONS |
| 74 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:7](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/api/auth/%5B...all%5D/route.ts#L7) | Unresolved entry GET |
| 75 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:7](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/api/auth/%5B...all%5D/route.ts#L7) | Unresolved entry POST |
| 76 | `NEXT-LAYOUT-001` | [src/app/(frontend)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/layout.tsx#L1) | - |
| 77 | `NEXT-LAYOUT-001` | [src/app/(payload)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/layout.tsx#L1) | Opaque document markup |
| 78 | `NEXT-LINK-001` | [src/components/payload/cms-link.tsx:82](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/payload/cms-link.tsx#L82) | Cannot verify next/link#default href, as |
| 79 | `NEXT-LINK-001` | [src/components/payload/cms-link.tsx:91](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/payload/cms-link.tsx#L91) | Cannot verify next/link#default href, as |
| 80 | `NEXT-LINK-001` | [src/components/payload/collection-card.tsx:51](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/payload/collection-card.tsx#L51) | Cannot verify next/link#default href, as |
| 81 | `NEXT-LINK-001` | [src/components/shell/header.tsx:214](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/shell/header.tsx#L214) | Cannot verify next/link#default href, as |
| 82 | `NEXT-LINK-001` | [src/components/shell/header.tsx:265](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/shell/header.tsx#L265) | Cannot verify next/link#default href, as |
| 83 | `NEXT-LOCALE-001` | [next.config.mjs:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/next.config.mjs#L1) | Unresolved configuration combination |
| 84 | `NEXT-META-001` | [src/app/(frontend)/(public)/(auth)/\[authView\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28auth%29/%5BauthView%5D/page.tsx#L1) | - |
| 85 | `NEXT-META-001` | [src/app/(frontend)/(public)/(auth)/account/\[accountView\]/page.tsx:7](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28auth%29/account/%5BaccountView%5D/page.tsx#L7) | - |
| 86 | `NEXT-META-001` | [src/app/(frontend)/(public)/(aux)/privacy/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28aux%29/privacy/page.tsx#L1) | - |
| 87 | `NEXT-META-001` | [src/app/(frontend)/(public)/(aux)/terms/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28aux%29/terms/page.tsx#L1) | - |
| 88 | `NEXT-META-001` | [src/app/(frontend)/(public)/about/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/about/page.tsx#L1) | - |
| 89 | `NEXT-META-001` | [src/app/(frontend)/(public)/blog/\[slug\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/%5Bslug%5D/page.tsx#L1) | - |
| 90 | `NEXT-META-001` | [src/app/(frontend)/(public)/blog/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/layout.tsx#L1) | - |
| 91 | `NEXT-META-001` | [src/app/(frontend)/(public)/blog/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/page.tsx#L1) | - |
| 92 | `NEXT-META-001` | [src/app/(frontend)/(public)/features/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/features/page.tsx#L1) | - |
| 93 | `NEXT-META-001` | [src/app/(frontend)/(public)/layout.tsx:11](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/layout.tsx#L11) | - |
| 94 | `NEXT-META-001` | [src/app/(frontend)/(public)/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/page.tsx#L1) | - |
| 95 | `NEXT-META-001` | [src/app/(frontend)/dashboard/layout.tsx:12](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/dashboard/layout.tsx#L12) | - |
| 96 | `NEXT-META-001` | [src/app/(frontend)/dashboard/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/dashboard/page.tsx#L1) | - |
| 97 | `NEXT-META-001` | [src/app/(frontend)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/layout.tsx#L1) | - |
| 98 | `NEXT-META-001` | [src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 99 | `NEXT-META-001` | [src/app/(payload)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/layout.tsx#L1) | - |
| 100 | `NEXT-RENDER-001` | [src/app/(frontend)/(public)/(auth)/\[authView\]/page.tsx:25](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28auth%29/%5BauthView%5D/page.tsx#L25) | Unresolved return for generateStaticParams |
| 101 | `NEXT-RENDER-001` | [src/app/(frontend)/(public)/(auth)/account/\[accountView\]/page.tsx:12](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28auth%29/account/%5BaccountView%5D/page.tsx#L12) | Unresolved return for generateStaticParams |
| 102 | `NEXT-RENDER-001` | [src/app/(frontend)/(public)/blog/\[slug\]/page.tsx:18](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/%5Bslug%5D/page.tsx#L18) | Unresolved return for generateStaticParams |
| 103 | `NEXT-REVALIDATE-001` | [src/collections/blog/hooks/revalidate-post.ts:18](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/blog/hooks/revalidate-post.ts#L18) | A condition decides whether next/cache#revalidateTag runs |
| 104 | `NEXT-REVALIDATE-001` | [src/collections/blog/hooks/revalidate-post.ts:29](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/blog/hooks/revalidate-post.ts#L29) | A condition decides whether next/cache#revalidateTag runs |
| 105 | `NEXT-REVALIDATE-001` | [src/collections/blog/hooks/revalidate-post.ts:44](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/blog/hooks/revalidate-post.ts#L44) | A condition decides whether next/cache#revalidateTag runs |
| 106 | `NEXT-RSC-001` | [src/access/authenticated-or-published.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/access/authenticated-or-published.ts#L1) | - |
| 107 | `NEXT-RSC-001` | [src/access/authenticated.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/access/authenticated.ts#L1) | - |
| 108 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/(auth)/\[authView\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28auth%29/%5BauthView%5D/page.tsx#L1) | - |
| 109 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/(auth)/account/\[accountView\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28auth%29/account/%5BaccountView%5D/page.tsx#L1) | - |
| 110 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/(aux)/privacy/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28aux%29/privacy/page.tsx#L1) | - |
| 111 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/(aux)/terms/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28aux%29/terms/page.tsx#L1) | - |
| 112 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/about/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/about/page.tsx#L1) | Unresolved nested view calls |
| 113 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/blog/\[slug\]/blog-content.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/%5Bslug%5D/blog-content.tsx#L1) | - |
| 114 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/blog/\[slug\]/blog-header.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/%5Bslug%5D/blog-header.tsx#L1) | - |
| 115 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/blog/\[slug\]/blog-sidebar.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/%5Bslug%5D/blog-sidebar.tsx#L1) | - |
| 116 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/blog/\[slug\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/%5Bslug%5D/page.tsx#L1) | - |
| 117 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/blog/blog-posts.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/blog-posts.tsx#L1) | - |
| 118 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/blog/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/layout.tsx#L1) | - |
| 119 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/blog/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/page.tsx#L1) | - |
| 120 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/blog/search-params.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/search-params.ts#L1) | - |
| 121 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/features/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/features/page.tsx#L1) | Unresolved nested view calls |
| 122 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/layout.tsx#L1) | - |
| 123 | `NEXT-RSC-001` | [src/app/(frontend)/(public)/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/page.tsx#L1) | - |
| 124 | `NEXT-RSC-001` | [src/app/(frontend)/dashboard/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/dashboard/layout.tsx#L1) | - |
| 125 | `NEXT-RSC-001` | [src/app/(frontend)/dashboard/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/dashboard/page.tsx#L1) | - |
| 126 | `NEXT-RSC-001` | [src/app/(frontend)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/layout.tsx#L1) | - |
| 127 | `NEXT-RSC-001` | [src/app/(frontend)/not-found.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/not-found.tsx#L1) | - |
| 128 | `NEXT-RSC-001` | [src/app/(frontend)/providers.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/providers.tsx#L1) | - |
| 129 | `NEXT-RSC-001` | [src/app/(payload)/admin/\[\[...segments\]\]/not-found.tsx:3](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/not-found.tsx#L3) | - |
| 130 | `NEXT-RSC-001` | [src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 131 | `NEXT-RSC-001` | [src/app/(payload)/admin/importMap.js:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/admin/importMap.js#L1) | - |
| 132 | `NEXT-RSC-001` | [src/app/(payload)/api/\[...slug\]/route.ts:3](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L3) | - |
| 133 | `NEXT-RSC-001` | [src/app/(payload)/api/graphql-playground/route.ts:3](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/graphql-playground/route.ts#L3) | - |
| 134 | `NEXT-RSC-001` | [src/app/(payload)/api/graphql/route.ts:3](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/graphql/route.ts#L3) | - |
| 135 | `NEXT-RSC-001` | [src/app/(payload)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/layout.tsx#L1) | - |
| 136 | `NEXT-RSC-001` | [src/app/api/auth/\[...all\]/route.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/api/auth/%5B...all%5D/route.ts#L1) | - |
| 137 | `NEXT-RSC-001` | [src/app/sitemap.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/sitemap.ts#L1) | - |
| 138 | `NEXT-RSC-001` | [src/blocks/content-block/config.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/blocks/content-block/config.ts#L1) | - |
| 139 | `NEXT-RSC-001` | [src/blocks/copyright-inline-block/component.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/blocks/copyright-inline-block/component.tsx#L1) | - |
| 140 | `NEXT-RSC-001` | [src/blocks/copyright-inline-block/config.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/blocks/copyright-inline-block/config.ts#L1) | - |
| 141 | `NEXT-RSC-001` | [src/blocks/gallery-block/config.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/blocks/gallery-block/config.ts#L1) | - |
| 142 | `NEXT-RSC-001` | [src/blocks/media-block/component.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/blocks/media-block/component.tsx#L1) | - |
| 143 | `NEXT-RSC-001` | [src/blocks/media-block/config.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/blocks/media-block/config.ts#L1) | - |
| 144 | `NEXT-RSC-001` | [src/collections/blog/hooks/populate-authors.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/blog/hooks/populate-authors.ts#L1) | - |
| 145 | `NEXT-RSC-001` | [src/collections/blog/hooks/revalidate-post.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/blog/hooks/revalidate-post.ts#L1) | - |
| 146 | `NEXT-RSC-001` | [src/collections/blog/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/blog/index.ts#L1) | - |
| 147 | `NEXT-RSC-001` | [src/collections/global/footer/config.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/global/footer/config.ts#L1) | - |
| 148 | `NEXT-RSC-001` | [src/collections/global/hooks/revalidate-global.ts:3](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/global/hooks/revalidate-global.ts#L3) | - |
| 149 | `NEXT-RSC-001` | [src/collections/global/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/global/index.ts#L1) | - |
| 150 | `NEXT-RSC-001` | [src/collections/global/privacy/config.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/global/privacy/config.ts#L1) | - |
| 151 | `NEXT-RSC-001` | [src/collections/global/terms-of-use/config.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/global/terms-of-use/config.ts#L1) | - |
| 152 | `NEXT-RSC-001` | [src/collections/uploads/hooks/generate-blur-data-url.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/uploads/hooks/generate-blur-data-url.ts#L1) | - |
| 153 | `NEXT-RSC-001` | [src/collections/uploads/payload-uploads.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/uploads/payload-uploads.ts#L1) | - |
| 154 | `NEXT-RSC-001` | [src/collections/uploads/private-uploads.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/uploads/private-uploads.ts#L1) | - |
| 155 | `NEXT-RSC-001` | [src/collections/users.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/collections/users.ts#L1) | - |
| 156 | `NEXT-RSC-001` | [src/components/icons.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/icons.tsx#L1) | - |
| 157 | `NEXT-RSC-001` | [src/components/layout/container/container.styles.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/layout/container/container.styles.ts#L1) | - |
| 158 | `NEXT-RSC-001` | [src/components/layout/container/container.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/layout/container/container.tsx#L1) | - |
| 159 | `NEXT-RSC-001` | [src/components/layout/container/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/layout/container/index.ts#L1) | - |
| 160 | `NEXT-RSC-001` | [src/components/layout/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/layout/index.ts#L1) | - |
| 161 | `NEXT-RSC-001` | [src/components/layout/media-frame/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/layout/media-frame/index.ts#L1) | - |
| 162 | `NEXT-RSC-001` | [src/components/layout/media-frame/media-frame.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/layout/media-frame/media-frame.tsx#L1) | - |
| 163 | `NEXT-RSC-001` | [src/components/layout/section/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/layout/section/index.ts#L1) | - |
| 164 | `NEXT-RSC-001` | [src/components/layout/section/section.styles.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/layout/section/section.styles.ts#L1) | - |
| 165 | `NEXT-RSC-001` | [src/components/layout/section/section.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/layout/section/section.tsx#L1) | - |
| 166 | `NEXT-RSC-001` | [src/components/layout/vimeo-embed/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/layout/vimeo-embed/index.ts#L1) | - |
| 167 | `NEXT-RSC-001` | [src/components/layout/vimeo-embed/vimeo-embed.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/layout/vimeo-embed/vimeo-embed.tsx#L1) | - |
| 168 | `NEXT-RSC-001` | [src/components/motion-primitives/entrance/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/motion-primitives/entrance/index.ts#L1) | - |
| 169 | `NEXT-RSC-001` | [src/components/motion-primitives/glow-effect/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/motion-primitives/glow-effect/index.ts#L1) | - |
| 170 | `NEXT-RSC-001` | [src/components/motion-primitives/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/motion-primitives/index.ts#L1) | - |
| 171 | `NEXT-RSC-001` | [src/components/motion-primitives/text-effect/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/motion-primitives/text-effect/index.ts#L1) | - |
| 172 | `NEXT-RSC-001` | [src/components/payload/admin-icon.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/payload/admin-icon.tsx#L1) | - |
| 173 | `NEXT-RSC-001` | [src/components/payload/admin-logo.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/payload/admin-logo.tsx#L1) | - |
| 174 | `NEXT-RSC-001` | [src/components/payload/cms-link.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/payload/cms-link.tsx#L1) | - |
| 175 | `NEXT-RSC-001` | [src/components/payload/media/image-media/index.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/payload/media/image-media/index.tsx#L1) | - |
| 176 | `NEXT-RSC-001` | [src/components/payload/media/index.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/payload/media/index.tsx#L1) | - |
| 177 | `NEXT-RSC-001` | [src/components/payload/rich-text/index.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/payload/rich-text/index.tsx#L1) | - |
| 178 | `NEXT-RSC-001` | [src/components/screen/home/dev-tools.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/screen/home/dev-tools.tsx#L1) | - |
| 179 | `NEXT-RSC-001` | [src/components/screen/home/features.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/screen/home/features.tsx#L1) | - |
| 180 | `NEXT-RSC-001` | [src/components/screen/home/services.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/screen/home/services.tsx#L1) | - |
| 181 | `NEXT-RSC-001` | [src/components/screen/home/signed-in-content.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/screen/home/signed-in-content.tsx#L1) | - |
| 182 | `NEXT-RSC-001` | [src/components/screen/home/signed-out-content.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/screen/home/signed-out-content.tsx#L1) | - |
| 183 | `NEXT-RSC-001` | [src/components/screen/home/theme-colors.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/screen/home/theme-colors.tsx#L1) | - |
| 184 | `NEXT-RSC-001` | [src/components/screen/home/user-card.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/screen/home/user-card.tsx#L1) | - |
| 185 | `NEXT-RSC-001` | [src/components/shell/footer.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/shell/footer.tsx#L1) | - |
| 186 | `NEXT-RSC-001` | [src/components/shell/main.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/shell/main.tsx#L1) | - |
| 187 | `NEXT-RSC-001` | [src/components/ui/alert.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/ui/alert.tsx#L1) | - |
| 188 | `NEXT-RSC-001` | [src/components/ui/empty.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/ui/empty.tsx#L1) | - |
| 189 | `NEXT-RSC-001` | [src/components/ui/highlight-border.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/ui/highlight-border.tsx#L1) | - |
| 190 | `NEXT-RSC-001` | [src/components/ui/skeleton.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/ui/skeleton.tsx#L1) | - |
| 191 | `NEXT-RSC-001` | [src/components/ui/typography.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/components/ui/typography.tsx#L1) | - |
| 192 | `NEXT-RSC-001` | [src/fields/default-lexical.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/fields/default-lexical.ts#L1) | - |
| 193 | `NEXT-RSC-001` | [src/fields/link.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/fields/link.ts#L1) | - |
| 194 | `NEXT-RSC-001` | [src/lib/auth/context/get-context-props.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/auth/context/get-context-props.ts#L1) | - |
| 195 | `NEXT-RSC-001` | [src/lib/auth/email-templates.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/auth/email-templates.tsx#L1) | - |
| 196 | `NEXT-RSC-001` | [src/lib/auth/options.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/auth/options.ts#L1) | - |
| 197 | `NEXT-RSC-001` | [src/lib/email-adapter.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/email-adapter.ts#L1) | - |
| 198 | `NEXT-RSC-001` | [src/lib/email/components/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/email/components/layout.tsx#L1) | - |
| 199 | `NEXT-RSC-001` | [src/lib/email/constants.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/email/constants.ts#L1) | - |
| 200 | `NEXT-RSC-001` | [src/lib/email/email-template.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/email/email-template.tsx#L1) | - |
| 201 | `NEXT-RSC-001` | [src/lib/payload/can-use-dom.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/can-use-dom.ts#L1) | - |
| 202 | `NEXT-RSC-001` | [src/lib/payload/deep-merge.ts:9](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/deep-merge.ts#L9) | - |
| 203 | `NEXT-RSC-001` | [src/lib/payload/format-authors.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/format-authors.ts#L1) | - |
| 204 | `NEXT-RSC-001` | [src/lib/payload/generate-meta.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/generate-meta.ts#L1) | - |
| 205 | `NEXT-RSC-001` | [src/lib/payload/get-cached-document.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/get-cached-document.ts#L1) | - |
| 206 | `NEXT-RSC-001` | [src/lib/payload/get-globals.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/get-globals.ts#L1) | - |
| 207 | `NEXT-RSC-001` | [src/lib/payload/get-media-url.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/get-media-url.ts#L1) | - |
| 208 | `NEXT-RSC-001` | [src/lib/payload/get-payload.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/get-payload.ts#L1) | - |
| 209 | `NEXT-RSC-001` | [src/lib/payload/get-url.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/get-url.ts#L1) | - |
| 210 | `NEXT-RSC-001` | [src/lib/payload/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/index.ts#L1) | - |
| 211 | `NEXT-RSC-001` | [src/lib/payload/merge-open-graph.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/payload/merge-open-graph.ts#L1) | - |
| 212 | `NEXT-RSC-001` | [src/lib/utils.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/lib/utils.ts#L1) | - |
| 213 | `NEXT-RSC-001` | [src/payload.config.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/payload.config.ts#L1) | - |
| 214 | `NEXT-RSC-001` | [src/plugins/index.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/plugins/index.ts#L1) | - |
| 215 | `NEXT-RSC-001` | [src/plugins/s3-storage-plugin.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/plugins/s3-storage-plugin.ts#L1) | - |
| 216 | `NEXT-RSC-001` | [src/plugins/seo-plugin.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/plugins/seo-plugin.ts#L1) | - |
| 217 | `NEXT-RUNTIME-002` | [src/app/(frontend)/(public)/(auth)/\[authView\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28auth%29/%5BauthView%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 218 | `NEXT-RUNTIME-002` | [src/app/(frontend)/(public)/(auth)/account/\[accountView\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28auth%29/account/%5BaccountView%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 219 | `NEXT-RUNTIME-002` | [src/app/(frontend)/(public)/(aux)/privacy/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28aux%29/privacy/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 220 | `NEXT-RUNTIME-002` | [src/app/(frontend)/(public)/(aux)/terms/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/%28aux%29/terms/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 221 | `NEXT-RUNTIME-002` | [src/app/(frontend)/(public)/about/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/about/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 222 | `NEXT-RUNTIME-002` | [src/app/(frontend)/(public)/blog/\[slug\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/%5Bslug%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 223 | `NEXT-RUNTIME-002` | [src/app/(frontend)/(public)/blog/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 224 | `NEXT-RUNTIME-002` | [src/app/(frontend)/(public)/blog/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/blog/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 225 | `NEXT-RUNTIME-002` | [src/app/(frontend)/(public)/features/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/features/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 226 | `NEXT-RUNTIME-002` | [src/app/(frontend)/(public)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 227 | `NEXT-RUNTIME-002` | [src/app/(frontend)/(public)/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/%28public%29/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 228 | `NEXT-RUNTIME-002` | [src/app/(frontend)/dashboard/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/dashboard/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 229 | `NEXT-RUNTIME-002` | [src/app/(frontend)/dashboard/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/dashboard/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 230 | `NEXT-RUNTIME-002` | [src/app/(frontend)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28frontend%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 231 | `NEXT-RUNTIME-002` | [src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 232 | `NEXT-RUNTIME-002` | [src/app/(payload)/api/\[...slug\]/route.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 233 | `NEXT-RUNTIME-002` | [src/app/(payload)/api/graphql-playground/route.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/graphql-playground/route.ts#L1) | Unresolved configuration field cacheComponents |
| 234 | `NEXT-RUNTIME-002` | [src/app/(payload)/api/graphql/route.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/api/graphql/route.ts#L1) | Unresolved configuration field cacheComponents |
| 235 | `NEXT-RUNTIME-002` | [src/app/(payload)/layout.tsx:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/%28payload%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 236 | `NEXT-RUNTIME-002` | [src/app/api/auth/\[...all\]/route.ts:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/src/app/api/auth/%5B...all%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 237 | `NEXT-TARGET-001` | [next.config.mjs:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/next.config.mjs#L1) | Unresolved configuration field target |
| 238 | `NEXT-WORKSPACE-001` | [next.config.mjs:1](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 239 | `TQ-FORM-006` | [extra/blocks/form/index.tsx:36](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/extra/blocks/form/index.tsx#L36) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 240 | `TQ-FORM-006` | [extra/components/form/index.tsx:27](https://github.com/fluid-design-io/payload-better-auth-starter/blob/94d51654849060800d65909e626bba611b590463/extra/components/form/index.tsx#L27) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.5 | 0 | 26 | 236 | 898 |
| `react` | 19.3.0 | 0 | 27 | 0 | 0 |
| `@tanstack/react-form` | 1.33.5 | 1 | 4 | 2 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 2 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 1 |
| `resend` | 6.28.1 | 0 | 1 | 0 | 0 |
| `better-auth` | 1.7.5 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **58** | **240** | **899** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 1 | 418 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 15 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 4 | 420 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 32 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 16 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 8 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 11 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 11 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 2 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 21 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 16 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 3 | 0 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 4 | 3 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 111 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 11 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 20 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 14 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 12 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 2 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 1 | 0 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `graphql` 16.14.2 (rules cover 17.x).
- **No matching code.** The rules for `better-auth`, `react-dom`, `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@better-auth/passkey`, `@daveyplate/better-auth-ui`, `@payloadcms/db-postgres`, `@payloadcms/email-nodemailer`, `@payloadcms/email-resend`, `@payloadcms/live-preview-react`, `@payloadcms/next`, `@payloadcms/plugin-import-export`, `@payloadcms/plugin-seo`, `@payloadcms/richtext-lexical`, `@payloadcms/storage-s3`, `@payloadcms/ui`, `@react-email/components`, `@react-email/render`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `babel-plugin-react-compiler`, `better-auth-harmony`, `class-variance-authority`, `clsx`, `dotenv-cli`, `geist`, `lucide-react`, `motion`, `next-themes`, `nuqs`, `oxfmt`, `oxlint`, `payload`, `payload-auth`, `postcss`, `react-medium-image-zoom`, `sharp`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/fluid-design-io/payload-better-auth-starter.git
cd payload-better-auth-starter
git checkout 94d51654849060800d65909e626bba611b590463
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
