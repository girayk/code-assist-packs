# johanguse/cloudflare-fullstack-boilerplate

The scan reported no problems. 27 of the 390 checks stayed open.

| | |
|---|---|
| Project | [johanguse/cloudflare-fullstack-boilerplate](https://github.com/johanguse/cloudflare-fullstack-boilerplate) |
| Commit | [`1bc3ff1`](https://github.com/johanguse/cloudflare-fullstack-boilerplate/tree/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 162 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 390 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 348 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 15 | The rule does not concern this place or the installed version |
| **Total** | **390** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [johanguse__cloudflare-fullstack-boilerplate.csv](johanguse__cloudflare-fullstack-boilerplate.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/server/lib/auth.ts:54](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/lib/auth.ts#L54) | Cannot verify better-auth#betterAuth secret |
| 2 | `BETTER-AUTH-004` | [test/integration/auth-security.spec.ts:355](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/test/integration/auth-security.spec.ts#L355) | Cannot verify better-auth#betterAuth secret |
| 3 | `BETTER-AUTH-005` | [test/integration/auth-security.spec.ts:355](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/test/integration/auth-security.spec.ts#L355) | Cannot verify better-auth#betterAuth secrets |
| 4 | `DRIZZLE-006` | [src/server/workflows/nfse-generation.ts:175](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/workflows/nfse-generation.ts#L175) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 5 | `DRIZZLE-006` | [src/server/workflows/nfse-generation.ts:204](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/workflows/nfse-generation.ts#L204) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 6 | `DRIZZLE-006` | [src/server/workflows/nfse-generation.ts:254](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/workflows/nfse-generation.ts#L254) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 7 | `DRIZZLE-006` | [src/server/workflows/nfse-generation.ts:273](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/workflows/nfse-generation.ts#L273) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 8 | `RHF-001` | [src/client/components/ui/form.tsx:37](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/client/components/ui/form.tsx#L37) | Cannot verify react-hook-form#Controller render |
| 9 | `RHF-010` | [src/client/components/ui/form.tsx:37](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/client/components/ui/form.tsx#L37) | Cannot verify react-hook-form#Controller name |
| 10 | `STRIPE-002` | [src/server/services/billing.ts:79](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/services/billing.ts#L79) | Unresolved argument of stripe#default |
| 11 | `STRIPE-011` | [src/server/services/billing.ts:183](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/services/billing.ts#L183) | Unresolved argument of stripe#default |
| 12 | `STRIPE-012` | [src/server/services/billing.ts:183](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/services/billing.ts#L183) | Unresolved argument of stripe#default |
| 13 | `STRIPE-013` | [src/server/services/billing.ts:183](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/services/billing.ts#L183) | Unresolved argument of stripe#default |
| 14 | `TQ-ROUTER-004` | [src/client/main.tsx:31](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/client/main.tsx#L31) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 15 | `TQ-ROUTER-005` | [src/client/main.tsx:44](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/client/main.tsx#L44) | Cannot verify @tanstack/react-router#RouterProvider router |
| 16 | `TRPC-010` | [src/server/routers/trpc/nfse.ts:88](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/routers/trpc/nfse.ts#L88) | A condition decides whether @trpc/server#TRPCError runs |
| 17 | `TRPC-010` | [src/server/routers/trpc/referral.ts:34](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/routers/trpc/referral.ts#L34) | A condition decides whether @trpc/server#TRPCError runs |
| 18 | `TRPC-010` | [src/server/routers/trpc/referral.ts:40](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/routers/trpc/referral.ts#L40) | A condition decides whether @trpc/server#TRPCError runs |
| 19 | `TRPC-010` | [src/server/routers/trpc/user.ts:83](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/routers/trpc/user.ts#L83) | A condition decides whether @trpc/server#TRPCError runs |
| 20 | `TRPC-011` | [src/server/routers/trpc/nfse.ts:88](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/routers/trpc/nfse.ts#L88) | A condition decides whether @trpc/server#TRPCError runs |
| 21 | `TRPC-011` | [src/server/routers/trpc/referral.ts:34](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/routers/trpc/referral.ts#L34) | A condition decides whether @trpc/server#TRPCError runs |
| 22 | `TRPC-011` | [src/server/routers/trpc/referral.ts:40](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/routers/trpc/referral.ts#L40) | A condition decides whether @trpc/server#TRPCError runs |
| 23 | `TRPC-011` | [src/server/routers/trpc/user.ts:83](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/routers/trpc/user.ts#L83) | A condition decides whether @trpc/server#TRPCError runs |
| 24 | `TRPC-012` | [src/server/routers/trpc/nfse.ts:88](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/routers/trpc/nfse.ts#L88) | A condition decides whether @trpc/server#TRPCError runs |
| 25 | `TRPC-012` | [src/server/routers/trpc/referral.ts:34](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/routers/trpc/referral.ts#L34) | A condition decides whether @trpc/server#TRPCError runs |
| 26 | `TRPC-012` | [src/server/routers/trpc/referral.ts:40](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/routers/trpc/referral.ts#L40) | A condition decides whether @trpc/server#TRPCError runs |
| 27 | `TRPC-012` | [src/server/routers/trpc/user.ts:83](https://github.com/johanguse/cloudflare-fullstack-boilerplate/blob/1bc3ff1e70179480cddf6bae02d8cc356b50cdeb/src/server/routers/trpc/user.ts#L83) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 88 | 0 | 0 |
| `@trpc/server` | 11.31.3 | 0 | 68 | 12 | 1 |
| `drizzle-orm` | 0.45.4 | 0 | 41 | 4 | 0 |
| `react` | 19.1.0 | 0 | 45 | 0 | 0 |
| `react-i18next` | 18.0.3 | 0 | 41 | 0 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 37 | 2 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 10 | 2 | 0 |
| `stripe` | 23.2.0 | 0 | 7 | 4 | 1 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 9 |
| `@vitejs/plugin-react` | 6.0.3 | 0 | 4 | 0 | 2 |
| `better-auth` | 1.7.28 | 0 | 2 | 3 | 1 |
| `@tanstack/react-query` | 5.108.4 | 0 | 3 | 0 | 0 |
| `hono` | 4.13.22 | 0 | 0 | 0 | 1 |
| `i18next` | 27.2.9 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.1.0 | 0 | 1 | 0 | 0 |
| `@tanstack/react-form` | 1.33.5 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **348** | **27** | **15** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 2 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 2 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 1 | 1 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 18 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 3 | 4 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 20 | 0 | 0 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 0 | 1 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 20 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 41 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 2 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 2 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 2 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 2 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 2 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 0 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 3 | 0 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 33 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 1 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 22 | 4 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 22 | 4 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 22 | 4 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 6 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 3 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 32 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 52 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.22 (rules cover 5.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@tanstack/react-form`, `date-fns`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@better-auth/drizzle-adapter`, `@biomejs/biome`, `@cloudflare/vite-plugin`, `@cloudflare/vitest-pool-workers`, `@hono/swagger-ui`, `@hono/trpc-server`, `@hono/zod-openapi`, `@hono/zod-validator`, `@hookform/resolvers`, `@marsidev/react-turnstile`, `@scalar/hono-api-reference`, `@sentry/cloudflare`, `@sentry/hono`, `@sentry/react`, `@sentry/vite-plugin`, `@tailwindcss/vite`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/router-plugin`, `@trpc/client`, `@trpc/react-query`, `@trpc/tanstack-react-query`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/uuid`, `class-variance-authority`, `clsx`, `cmdk`, `drizzle-kit`, `i18next-browser-languagedetector`, `i18next-cli`, `input-otp`, `lucide-react`, `posthog-js`, `react-joyride`, `recharts`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `uuid`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/johanguse/cloudflare-fullstack-boilerplate.git
cd cloudflare-fullstack-boilerplate
git checkout 1bc3ff1e70179480cddf6bae02d8cc356b50cdeb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
