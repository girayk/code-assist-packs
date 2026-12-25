# tecmie/rettiwt

The scan reported no problems. 35 of the 726 checks stayed open.

| | |
|---|---|
| Project | [tecmie/rettiwt](https://github.com/tecmie/rettiwt) |
| Commit | [`6b7e63a`](https://github.com/tecmie/rettiwt/tree/6b7e63a46fbf97f1aefd34d76a2638ab631f804c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 129 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 726 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 159 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 532 | The rule does not concern this place or the installed version |
| **Total** | **726** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [tecmie__rettiwt.csv](tecmie__rettiwt.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 25 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 5 | It comes from other components or from a condition. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 1 | Another function builds it. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [app/api/chat/route.ts:32](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/app/api/chat/route.ts#L32) | Unresolved result flow for POST |
| 2 | `NEXT-LINK-001` | [src/layout/split-shell/Navigation.tsx:154](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/layout/split-shell/Navigation.tsx#L154) | Cannot verify next/link#default href, as |
| 3 | `NEXT-LINK-001` | [src/layout/split-shell/NavigationMobile.tsx:38](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/layout/split-shell/NavigationMobile.tsx#L38) | Cannot verify next/link#default href, as |
| 4 | `NEXT-LINK-001` | [src/layout/split-shell/NavigationMobile.tsx:55](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/layout/split-shell/NavigationMobile.tsx#L55) | Cannot verify next/link#default href, as |
| 5 | `NEXT-SCRIPT-001` | [src/pages/\_app.tsx:1](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/pages/_app.tsx#L1) | Unresolved view entry |
| 6 | `NEXT-SCRIPT-001` | [src/pages/home.tsx:1](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/pages/home.tsx#L1) | Unresolved view entry |
| 7 | `NEXT-SCRIPT-001` | [src/pages/index.tsx:1](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/pages/index.tsx#L1) | Unresolved view entry |
| 8 | `NEXT-SCRIPT-001` | [src/pages/sentiments.tsx:1](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/pages/sentiments.tsx#L1) | Unresolved view entry |
| 9 | `NEXT-SCRIPT-001` | [src/pages/status/\[id\].tsx:1](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/pages/status/%5Bid%5D.tsx#L1) | Unresolved view entry |
| 10 | `NEXTAUTH-002` | [src/pages/api/auth/\[...nextauth\].ts:4](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/pages/api/auth/%5B...nextauth%5D.ts#L4) | Cannot verify next-auth#default providers |
| 11 | `RHF-005` | [src/components/forms/hooks/use-form.tsx:125](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/hooks/use-form.tsx#L125) | Cannot verify react-hook-form#useForm mode |
| 12 | `RHF-005` | [src/components/forms/hooks/use-form.tsx:246](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/hooks/use-form.tsx#L246) | Cannot verify react-hook-form#useForm mode |
| 13 | `RHF-006` | [src/components/forms/hooks/use-form.tsx:125](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/hooks/use-form.tsx#L125) | Cannot verify react-hook-form#useForm reValidateMode |
| 14 | `RHF-006` | [src/components/forms/hooks/use-form.tsx:246](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/hooks/use-form.tsx#L246) | Cannot verify react-hook-form#useForm reValidateMode |
| 15 | `RHF-007` | [src/components/forms/hooks/use-form.tsx:125](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/hooks/use-form.tsx#L125) | Cannot verify react-hook-form#useForm criteriaMode |
| 16 | `RHF-007` | [src/components/forms/hooks/use-form.tsx:246](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/hooks/use-form.tsx#L246) | Cannot verify react-hook-form#useForm criteriaMode |
| 17 | `RHF-008` | [src/components/forms/hooks/use-form.tsx:125](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/hooks/use-form.tsx#L125) | Cannot verify react-hook-form#useForm mode, disabled, reValidateMode, defaultValues, values, errors, resetOptions, resolver, context, shouldFocusError, shouldUn |
| 18 | `RHF-008` | [src/components/forms/hooks/use-form.tsx:246](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/hooks/use-form.tsx#L246) | Cannot verify react-hook-form#useForm mode, disabled, reValidateMode, defaultValues, values, errors, resetOptions, resolver, context, shouldFocusError, shouldUn |
| 19 | `RHF-009` | [src/components/forms/hooks/use-form.tsx:125](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/hooks/use-form.tsx#L125) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 20 | `RHF-009` | [src/components/forms/hooks/use-form.tsx:246](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/hooks/use-form.tsx#L246) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 21 | `RHF-010` | [src/components/forms/components/AuthorRadioCard.tsx:56](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/components/AuthorRadioCard.tsx#L56) | Cannot verify react-hook-form#Controller name |
| 22 | `RHF-010` | [src/components/forms/components/FormCheckbox.tsx:31](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/components/FormCheckbox.tsx#L31) | Cannot verify react-hook-form#Controller name |
| 23 | `RHF-010` | [src/components/forms/components/FormNativeSelect.tsx:51](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/components/FormNativeSelect.tsx#L51) | Cannot verify react-hook-form#Controller name |
| 24 | `RHF-010` | [src/components/forms/components/FormRadio.tsx:49](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/components/FormRadio.tsx#L49) | Cannot verify react-hook-form#Controller name |
| 25 | `RHF-010` | [src/components/forms/components/FormRadioCard.tsx:58](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/components/FormRadioCard.tsx#L58) | Cannot verify react-hook-form#Controller name |
| 26 | `RHF-011` | [src/components/forms/components/FormInputArray.tsx:64](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/components/FormInputArray.tsx#L64) | Cannot verify react-hook-form#useFieldArray name |
| 27 | `RHF-012` | [src/components/forms/components/FormQuantityPicker.tsx:84](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/components/forms/components/FormQuantityPicker.tsx#L84) | Cannot verify react-hook-form#useController name |
| 28 | `TRPC-009` | [src/server/api/trpc.ts:72](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/server/api/trpc.ts#L72) | Cannot verify @trpc/server#initTRPC.context transformer |
| 29 | `ZOD-023` | [src/env.mjs:36](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/env.mjs#L36) | Unresolved argument of zod#z.preprocess |
| 30 | `ZOD-023` | [src/env.mjs:37](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/env.mjs#L37) | Unresolved argument of zod#z.preprocess |
| 31 | `ZOD-023` | [src/env.mjs:38](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/env.mjs#L38) | Unresolved argument of zod#z.preprocess |
| 32 | `ZOD-056` | [src/env.mjs:15](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/env.mjs#L15) | A condition decides whether zod#z.string runs |
| 33 | `ZOD-056` | [src/env.mjs:16](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/env.mjs#L16) | A condition decides whether zod#z.string runs |
| 34 | `ZOD-056` | [src/env.mjs:22](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/env.mjs#L22) | A condition decides whether zod#z.string runs |
| 35 | `ZOD-056` | [src/env.mjs:22](https://github.com/tecmie/rettiwt/blob/6b7e63a46fbf97f1aefd34d76a2638ab631f804c/src/env.mjs#L22) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.24 | 0 | 23 | 9 | 511 |
| `zod` | 4.4.3 | 0 | 90 | 7 | 0 |
| `react` | 19.1.1 | 0 | 31 | 0 | 0 |
| `react-hook-form` | 7.62.0 | 0 | 8 | 17 | 0 |
| `@prisma/client` | 6.14.0 | 0 | 0 | 0 | 19 |
| `@trpc/server` | 11.18.0 | 0 | 5 | 1 | 0 |
| `next-auth` | 4.24.15 | 0 | 1 | 1 | 0 |
| `nodemailer` | 9.0.6 | 0 | 0 | 0 | 1 |
| `openai` | 3.3.0 | 0 | 0 | 0 | 1 |
| `zustand` | 5.0.7 | 0 | 1 | 0 | 0 |
| `@tanstack/react-query` | 5.85.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.1.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **159** | **35** | **532** |

<details>
<summary>Results by rule (67 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 244 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 1 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 244 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 1 | 0 | 0 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 1 | 0 | 0 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 1 | 0 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 5 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 5 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 10 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 5 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 4 | 0 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 1 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 5 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 1 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 4 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 12 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 10 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 5 | 0 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 1 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 0 | 2 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 0 | 2 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 0 | 2 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 0 | 2 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 0 | 2 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 5 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 0 | 1 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 0 | 1 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 1 | 0 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 0 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 3 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 17 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 65 | 4 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.14.0 (rules cover 7.x), `nodemailer` 9.0.6 (rules cover 10.x), `openai` 3.3.0 (rules cover 7.x).
- **No matching code.** The rules for `@tanstack/react-query`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 53 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chakra-ui/next-js`, `@chakra-ui/react`, `@chakra-ui/theme-tools`, `@emotion/react`, `@emotion/styled`, `@hookform/devtools`, `@hookform/resolvers`, `@next-auth/prisma-adapter`, `@t3-oss/env-nextjs`, `@trpc/client`, `@trpc/next`, `@trpc/react-query`, `@types/archiver`, `@types/eslint`, `@types/needle`, `@types/node`, `@types/nprogress`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vercel/analytics`, `archiver`, `boring-avatars`, `csv-parser`, `eslint`, `eslint-config-next`, `eventemitter3`, `focus-visible`, `framer-motion`, `husky`, `immer`, `langchain`, `lodash`, `nanoid`, `needle`, `nextjs-google-analytics`, `nookies`, `npm-run-all`, `nprogress`, `prettier`, `pretty-quick`, `prisma`, `react-dropzone`, `react-icons`, `react-infinite-scroll-component`, `superjson`, `timeago.js`, `trpc-panel`, `ts-node`, `typescript`, `usehooks-ts`, `vectordb`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/tecmie/rettiwt.git
cd rettiwt
git checkout 6b7e63a46fbf97f1aefd34d76a2638ab631f804c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
