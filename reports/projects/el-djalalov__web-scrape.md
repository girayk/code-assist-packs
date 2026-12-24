# el-djalalov/web-scrape

The scan reported 6 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [el-djalalov/web-scrape](https://github.com/el-djalalov/web-scrape) |
| Commit | [`2779a38`](https://github.com/el-djalalov/web-scrape/tree/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 217 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,505 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 6 | Code Assist found that the code breaks the rule |
| Passed | 485 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 997 | The rule does not concern this place or the installed version |
| **Total** | **1,505** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [el-djalalov__web-scrape.csv](el-djalalov__web-scrape.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `NEXT-REVALIDATE-001`, 6 places

| | |
|---|---|
| Rule | `NEXT-REVALIDATE-001` ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45)) |
| Severity | Warning |
| Library | `next` 15.3.8 |
| Review | Not reviewed |

**Problem.** revalidateTag requires a cacheLife profile as its second argument in Next.js 16; the single-argument form is deprecated and produces a TypeScript error.

**Fix.** Pass a profile, for example revalidateTag('posts', 'max'), or call updateTag(tag) inside a Server Action when the write must be visible immediately.

<details>
<summary>All 6 places</summary>

- [lib/cache/revalidate.ts:12](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/lib/cache/revalidate.ts#L12)
- [lib/cache/revalidate.ts:13](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/lib/cache/revalidate.ts#L13)
- [lib/cache/revalidate.ts:18](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/lib/cache/revalidate.ts#L18)
- [lib/cache/revalidate.ts:19](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/lib/cache/revalidate.ts#L19)
- [lib/cache/revalidate.ts:20](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/lib/cache/revalidate.ts#L20)
- [lib/cache/revalidate.ts:21](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/lib/cache/revalidate.ts#L21)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 6 | Another function builds it. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 5 | It comes from other components or from a condition. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [app/(dashboard)/(home)/page.tsx:1](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/app/%28dashboard%29/%28home%29/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/app/layout.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:2](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/app/api/auth/%5B...nextauth%5D/route.ts#L2) | Unresolved entry GET |
| 4 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:2](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/app/api/auth/%5B...nextauth%5D/route.ts#L2) | Unresolved entry POST |
| 5 | `NEXT-HANDLER-001` | [app/api/create-payment-intent/route.ts:4](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/app/api/create-payment-intent/route.ts#L4) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [app/api/revalidate/route.ts:4](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/app/api/revalidate/route.ts#L4) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [app/api/workflows/cron/route.ts:13](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/app/api/workflows/cron/route.ts#L13) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [app/api/workflows/execute/route.ts:26](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/app/api/workflows/execute/route.ts#L26) | Unresolved result flow for GET |
| 9 | `NEXT-LINK-001` | [components/Sidebar.tsx:60](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/components/Sidebar.tsx#L60) | Cannot verify next/link#default href, as |
| 10 | `NEXT-LINK-001` | [components/Sidebar.tsx:140](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/components/Sidebar.tsx#L140) | Cannot verify next/link#default href, as |
| 11 | `NEXT-RSC-001` | [app/(dashboard)/(home)/page.tsx:1](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/app/%28dashboard%29/%28home%29/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/app/layout.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-SCRIPT-001` | [app/(dashboard)/(home)/page.tsx:1](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/app/%28dashboard%29/%28home%29/page.tsx#L1) | Unsupported view flow |
| 14 | `RHF-001` | [components/ui/form.tsx:39](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/components/ui/form.tsx#L39) | Cannot verify react-hook-form#Controller render |
| 15 | `RHF-010` | [components/ui/form.tsx:39](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/components/ui/form.tsx#L39) | Cannot verify react-hook-form#Controller name |
| 16 | `TQ-QUERY-002` | [components/providers/AppProviders.tsx:14](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/components/providers/AppProviders.tsx#L14) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 17 | `TQ-QUERY-012` | [app/workflow/runs/\[workflowId\]/\[executionId\]/\_components/ExecutionViewer.tsx:64](https://github.com/el-djalalov/web-scrape/blob/2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293/app/workflow/runs/%5BworkflowId%5D/%5BexecutionId%5D/_components/ExecutionViewer.tsx#L64) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.3.8 | 6 | 162 | 13 | 971 |
| `react` | 19.1.0 | 0 | 224 | 0 | 0 |
| `@tanstack/react-query` | 5.81.5 | 0 | 67 | 2 | 0 |
| `react-hook-form` | 7.59.0 | 0 | 15 | 2 | 0 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 12 |
| `react-dom` | 19.1.0 | 0 | 10 | 0 | 0 |
| `zod` | 3.25.67 | 0 | 0 | 0 | 10 |
| `@prisma/client` | 7.0.0 | 0 | 7 | 0 | 0 |
| `next-auth` | 5.0.0-beta.29 | 0 | 0 | 0 | 2 |
| `stripe` | 17.7.0 | 0 | 0 | 0 | 2 |
| `openai` | 4.104.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.16.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| **Total** | | **6** | **485** | **17** | **997** |

<details>
<summary>Results by rule (72 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 5 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 0 | 2 |
| [`DATEFNS-013`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | 0 | 0 | 0 | 1 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 0 | 4 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 34 | 0 | 429 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 14 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 463 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 26 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 11 | 2 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 6 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 6 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 8 | 2 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 14 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 6 | 0 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 71 | 2 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 19 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 12 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 2 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 8 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 162 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 33 | 0 | 0 |
| [`REACT-DOM-013`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L24-L31) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-014`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L75) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L211-L230) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L211-L230) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-022`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L76) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-026`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L217-L228) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 3 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 3 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 3 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 3 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 3 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 1 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 18 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 18 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 3 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 7 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `date-fns` 3.6.0 (rules cover 4.x), `next-auth` 5.0.0-beta.29 (rules cover 4.x), `openai` 4.104.0 (rules cover 7.x), `stripe` 17.7.0 (rules cover 23.x), `tailwindcss` 3.4.17 (rules cover 4.x), `zod` 3.25.67 (rules cover 4.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 79 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/prisma-adapter`, `@eslint/config-array`, `@eslint/eslintrc`, `@eslint/js`, `@eslint/object-schema`, `@hookform/resolvers`, `@prisma/adapter-pg`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@sparticuz/chromium`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@tanstack/react-query-devtools`, `@types/bcryptjs`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@xyflow/react`, `bcrypt`, `bcryptjs`, `cheerio`, `class-variance-authority`, `clsx`, `cmdk`, `cron-parser`, `cronstrue`, `css-select`, `date-fns-tz`, `drawer`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `eslint-define-config`, `glob`, `input-otp`, `lucide-react`, `next-themes`, `nextjs-toploader`, `postcss`, `prisma`, `puppeteer`, `puppeteer-core`, `react-countup`, `react-day-picker`, `react-resizable-panels`, `recharts`, `rimraf`, `shadcn`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/el-djalalov/web-scrape.git
cd web-scrape
git checkout 2779a383a7ae9bb2ac10b339e1da7e4b6f1c6293
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
