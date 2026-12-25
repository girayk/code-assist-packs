# MH-Shawon/rentzquip-frontend

The scan reported no problems. 20 of the 1,217 checks stayed open.

| | |
|---|---|
| Project | [MH-Shawon/rentzquip-frontend](https://github.com/MH-Shawon/rentzquip-frontend) |
| Commit | [`980b8a1`](https://github.com/MH-Shawon/rentzquip-frontend/tree/980b8a1010aba342ca02b9f8fac7ac117480b48f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 142 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,217 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 392 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 805 | The rule does not concern this place or the installed version |
| **Total** | **1,217** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MH-Shawon__rentzquip-frontend.csv](MH-Shawon__rentzquip-frontend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| An export or result cannot be read | 1 | Another function builds it. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/form/make-booking-form.tsx:88](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/form/make-booking-form.tsx#L88) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [src/components/form/make-booking-form.tsx:124](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/form/make-booking-form.tsx#L124) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [src/components/modules/admin-control/admin-control-review-sheet.tsx:111](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/modules/admin-control/admin-control-review-sheet.tsx#L111) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/components/modules/manage-equipment/manage-equipment-details.tsx:87](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/modules/manage-equipment/manage-equipment-details.tsx#L87) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [src/components/modules/provider-approval/provider-approval-review-sheet.tsx:100](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/modules/provider-approval/provider-approval-review-sheet.tsx#L100) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [src/components/modules/user-manage-rental/user-manage-rental-table.tsx:61](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/modules/user-manage-rental/user-manage-rental-table.tsx#L61) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [src/components/modules/user-manage-rental/user-manage-rental-table.tsx:62](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/modules/user-manage-rental/user-manage-rental-table.tsx#L62) | Unresolved argument of date-fns#format |
| 8 | `NEXT-FETCH-001` | [src/app/(public)/(marketing)/contact-us/page.tsx:1](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/app/%28public%29/%28marketing%29/contact-us/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-IMAGE-001` | [src/app/(public)/(marketing)/equipments/\[id\]/page.tsx:29](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/app/%28public%29/%28marketing%29/equipments/%5Bid%5D/page.tsx#L29) | Cannot verify next/image#default width, height |
| 11 | `NEXT-IMAGE-001` | [src/components/modules/equipments/equipment-grid.tsx:152](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/modules/equipments/equipment-grid.tsx#L152) | Cannot verify next/image#default width, height |
| 12 | `NEXT-IMAGE-001` | [src/components/modules/home-page/featured-equipments.tsx:106](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/modules/home-page/featured-equipments.tsx#L106) | Cannot verify next/image#default width, height |
| 13 | `NEXT-IMAGE-001` | [src/components/modules/provider-approval/provider-approval-table.tsx:62](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/modules/provider-approval/provider-approval-table.tsx#L62) | Cannot verify next/image#default width, height |
| 14 | `NEXT-LINK-001` | [src/components/dashboard/dashboard-sidebar.tsx:42](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/dashboard/dashboard-sidebar.tsx#L42) | Cannot verify next/link#default href, as |
| 15 | `NEXT-LINK-001` | [src/components/layout/public/Header.tsx:65](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/layout/public/Header.tsx#L65) | Cannot verify next/link#default href, as |
| 16 | `NEXT-LINK-001` | [src/components/layout/public/Header.tsx:74](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/components/layout/public/Header.tsx#L74) | Cannot verify next/link#default href, as |
| 17 | `NEXT-RENDER-001` | [src/app/(public)/(marketing)/equipments/\[id\]/page.tsx:6](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/app/%28public%29/%28marketing%29/equipments/%5Bid%5D/page.tsx#L6) | Unresolved return for generateStaticParams |
| 18 | `NEXT-RSC-001` | [src/app/(public)/(marketing)/contact-us/page.tsx:1](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/app/%28public%29/%28marketing%29/contact-us/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 20 | `TQ-QUERY-002` | [src/providers/query.provider.tsx:35](https://github.com/MH-Shawon/rentzquip-frontend/blob/980b8a1010aba342ca02b9f8fac7ac117480b48f/src/providers/query.provider.tsx#L35) | Cannot verify @tanstack/react-query#QueryClientProvider client |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.4 | 0 | 197 | 12 | 804 |
| `@tanstack/react-query` | 5.102.8 | 0 | 132 | 1 | 0 |
| `react` | 19.2.8 | 0 | 34 | 0 | 0 |
| `zod` | 4.5.4 | 0 | 19 | 0 | 1 |
| `@tanstack/react-form` | 1.33.5 | 0 | 10 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 7 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **392** | **20** | **805** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 7 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 341 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 22 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 341 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 8 | 0 | 48 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 22 | 2 | 4 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 21 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 4 | 4 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 38 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 28 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 53 | 2 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 28 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 27 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 10 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 17 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 5 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 26 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 27 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 4 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 13 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@biomejs/biome`, `@react-oauth/google`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `cn`, `input-otp`, `lucide-react`, `ofetch`, `react-day-picker`, `shadcn`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MH-Shawon/rentzquip-frontend.git
cd rentzquip-frontend
git checkout 980b8a1010aba342ca02b9f8fac7ac117480b48f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
