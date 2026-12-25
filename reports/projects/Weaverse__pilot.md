# Weaverse/pilot

The scan reported no problems. 43 of the 268 checks stayed open.

| | |
|---|---|
| Project | [Weaverse/pilot](https://github.com/Weaverse/pilot), "A production-ready Shopify storefront built with Hydrogen and Weaverse" |
| Commit | [`dfc2a4e`](https://github.com/Weaverse/pilot/tree/dfc2a4ef2f7a05b716e61eec054205ba90627c19) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 398 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 268 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 225 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **268** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Weaverse__pilot.csv](Weaverse__pilot.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 27 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [app/components/pagination.tsx:157](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/components/pagination.tsx#L157) | A condition decides whether react#createElement runs |
| 2 | `REACT-001` | [app/components/pagination.tsx:174](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/components/pagination.tsx#L174) | A condition decides whether react#createElement runs |
| 3 | `REACT-009` | [app/entry.client.tsx:6](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/entry.client.tsx#L6) | A condition decides whether react#startTransition runs |
| 4 | `REACT-DOM-002` | [app/entry.client.tsx:7](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/entry.client.tsx#L7) | A condition decides whether react-dom/client#hydrateRoot runs |
| 5 | `REACT-DOM-015` | [app/components/product-media/media-item.tsx:88](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/components/product-media/media-item.tsx#L88) | A condition decides whether react-dom#preload runs |
| 6 | `REACT-DOM-016` | [app/components/product-media/media-item.tsx:88](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/components/product-media/media-item.tsx#L88) | A condition decides whether react-dom#preload runs |
| 7 | `REACT-DOM-025` | [app/components/product-media/media-item.tsx:88](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/components/product-media/media-item.tsx#L88) | A condition decides whether react-dom#preload runs |
| 8 | `REACT-ROUTER-006` | [tests/support/render-app.ts:178](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/tests/support/render-app.ts#L178) | Unresolved argument of react-router#createStaticHandler |
| 9 | `REACT-ROUTER-007` | [tests/support/render-app.ts:187](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/tests/support/render-app.ts#L187) | Unresolved argument of react-router#createStaticRouter |
| 10 | `REACT-ROUTER-008` | [app/.server/customer-account.ts:348](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/.server/customer-account.ts#L348) | Unresolved argument of react-router#redirectDocument |
| 11 | `REACT-ROUTER-008` | [app/.server/customer-account.ts:432](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/.server/customer-account.ts#L432) | A condition decides whether react-router#redirectDocument runs |
| 12 | `REACT-ROUTER-008` | [app/.server/customer-account.ts:455](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/.server/customer-account.ts#L455) | Unresolved argument of react-router#redirectDocument |
| 13 | `REACT-ROUTER-008` | [app/.server/redirect.ts:30](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/.server/redirect.ts#L30) | A condition decides whether react-router#redirect runs |
| 14 | `REACT-ROUTER-008` | [app/routes/account/address/index.tsx:59](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/account/address/index.tsx#L59) | A condition decides whether react-router#redirect runs |
| 15 | `REACT-ROUTER-008` | [app/routes/account/address/index.tsx:105](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/account/address/index.tsx#L105) | Unresolved argument of react-router#redirect |
| 16 | `REACT-ROUTER-008` | [app/routes/account/catch-all.ts:8](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/account/catch-all.ts#L8) | Unresolved argument of react-router#redirect |
| 17 | `REACT-ROUTER-008` | [app/routes/account/edit.tsx:83](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/account/edit.tsx#L83) | Unresolved argument of react-router#redirect |
| 18 | `REACT-ROUTER-008` | [app/routes/account/orders/order.tsx:22](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/account/orders/order.tsx#L22) | A condition decides whether react-router#redirect runs |
| 19 | `REACT-ROUTER-008` | [app/routes/blogs/article-redirect.tsx:56](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/blogs/article-redirect.tsx#L56) | A condition decides whether react-router#redirect runs |
| 20 | `REACT-ROUTER-008` | [app/routes/cart/checkout.tsx:29](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/cart/checkout.tsx#L29) | A condition decides whether react-router#redirect runs |
| 21 | `REACT-ROUTER-008` | [app/routes/cart/checkout.tsx:32](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/cart/checkout.tsx#L32) | Unresolved argument of react-router#redirect |
| 22 | `REACT-ROUTER-008` | [app/routes/cart/lines.tsx:87](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/cart/lines.tsx#L87) | A condition decides whether react-router#redirect runs |
| 23 | `REACT-ROUTER-008` | [app/routes/collections/collection.tsx:44](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/collections/collection.tsx#L44) | A condition decides whether react-router#redirect runs |
| 24 | `REACT-ROUTER-008` | [app/routes/collections/collection.tsx:89](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/collections/collection.tsx#L89) | A condition decides whether react-router#redirect runs |
| 25 | `REACT-ROUTER-008` | [app/routes/others/discount-code.tsx:55](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/others/discount-code.tsx#L55) | A condition decides whether react-router#redirect runs |
| 26 | `REACT-ROUTER-008` | [app/routes/others/discount-code.tsx:93](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/others/discount-code.tsx#L93) | Unresolved argument of react-router#redirectDocument |
| 27 | `REACT-ROUTER-008` | [app/routes/others/order-redirect.tsx:27](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/others/order-redirect.tsx#L27) | Unresolved argument of react-router#redirect |
| 28 | `REACT-ROUTER-008` | [app/routes/products/list.tsx:31](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/products/list.tsx#L31) | A condition decides whether react-router#redirect runs |
| 29 | `REACT-ROUTER-008` | [tests/unit/cart-redirect.test.ts:16](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/tests/unit/cart-redirect.test.ts#L16) | Unresolved argument of react-router#redirect |
| 30 | `REACT-ROUTER-008` | [tests/unit/cart-redirect.test.ts:117](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/tests/unit/cart-redirect.test.ts#L117) | Unresolved argument of react-router#redirect |
| 31 | `REACT-ROUTER-008` | [tests/unit/cart-redirect.test.ts:142](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/tests/unit/cart-redirect.test.ts#L142) | Unresolved argument of react-router#redirect |
| 32 | `REACT-ROUTER-008` | [tests/unit/cart-redirect.test.ts:165](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/tests/unit/cart-redirect.test.ts#L165) | Unresolved argument of react-router#redirect |
| 33 | `REACT-ROUTER-009` | [app/root.tsx:89](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/root.tsx#L89) | Unresolved argument of react-router#data |
| 34 | `REACT-ROUTER-009` | [app/routes/account/address/list.tsx:107](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/account/address/list.tsx#L107) | A condition decides whether react-router#data runs |
| 35 | `REACT-ROUTER-009` | [app/routes/account/address/list.tsx:159](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/account/address/list.tsx#L159) | A condition decides whether react-router#data runs |
| 36 | `REACT-ROUTER-009` | [app/routes/account/address/list.tsx:202](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/account/address/list.tsx#L202) | A condition decides whether react-router#data runs |
| 37 | `REACT-ROUTER-009` | [app/routes/account/address/list.tsx:229](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/account/address/list.tsx#L229) | A condition decides whether react-router#data runs |
| 38 | `REACT-ROUTER-009` | [app/routes/api/customer.ts:51](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/api/customer.ts#L51) | A condition decides whether react-router#data runs |
| 39 | `REACT-ROUTER-009` | [app/routes/api/customer.ts:61](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/api/customer.ts#L61) | A condition decides whether react-router#data runs |
| 40 | `REACT-ROUTER-009` | [app/routes/api/customer.ts:71](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/api/customer.ts#L71) | A condition decides whether react-router#data runs |
| 41 | `REACT-ROUTER-009` | [app/routes/api/klaviyo.ts:47](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/api/klaviyo.ts#L47) | A condition decides whether react-router#data runs |
| 42 | `REACT-ROUTER-009` | [app/routes/api/klaviyo.ts:49](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/api/klaviyo.ts#L49) | Unresolved argument of react-router#data |
| 43 | `REACT-ROUTER-009` | [app/routes/api/product.ts:37](https://github.com/Weaverse/pilot/blob/dfc2a4ef2f7a05b716e61eec054205ba90627c19/app/routes/api/product.ts#L37) | A condition decides whether react-router#data runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 167 | 3 | 0 |
| `react-router` | 8.5.3 | 0 | 46 | 36 | 0 |
| `zustand` | 5.1.0 | 0 | 11 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 4 | 0 |
| `graphql` | 17.1.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **225** | **43** | **0** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 25 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 2 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 0 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 60 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 67 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-025`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L96-L113) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-006`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L4393-L4396) | 0 | 1 | 1 | 0 |
| [`REACT-ROUTER-007`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/server.tsx#L364-L392) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 0 | 23 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 36 | 11 | 0 |
| [`REACT-ROUTER-014`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) | 0 | 8 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 5 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource-variable/cabin`, `@fontsource-variable/newsreader`, `@playwright/test`, `@radix-ui/react-accordion`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-slider`, `@radix-ui/react-tooltip`, `@radix-ui/react-visually-hidden`, `@react-router/dev`, `@shopify/cli`, `@shopify/hydrogen`, `@shopify/mini-oxygen`, `@shopify/oxygen-workers-types`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@total-typescript/ts-reset`, `@types/node`, `@types/react`, `@types/react-dom`, `@weaverse/hydrogen`, `class-variance-authority`, `clsx`, `colord`, `eslint`, `eslint-plugin-sonarjs`, `gql.tada`, `isbot`, `react-country-flag`, `react-intersection-observer`, `react-player`, `react-share`, `react-use`, `schema-dts`, `swiper`, `tailwind-merge`, `tiny-invariant`, `tsrs`, `typescript`, `vite-plus`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Weaverse/pilot.git
cd pilot
git checkout dfc2a4ef2f7a05b716e61eec054205ba90627c19
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
